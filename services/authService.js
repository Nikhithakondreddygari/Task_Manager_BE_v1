const bcrypt = require('bcrypt');
const { User, Role } = require('../models');
const { createAndSendOtp, validateOtp } = require('./otpService');
const { signAccess, signRefresh, verifyRefresh } = require('../utils/jwtService');
const { RefreshToken } = require('../models');
const { Op } = require('sequelize');

const MAX_OTP_ATTEMPTS = 5;
const otpAttemptMap = new Map(); // { userId -> attempts }

async function findUserByEmail(email) {
  return User.findOne({ where: { email } });
}

async function verifyCredentials(email, password) {
  const user = await findUserByEmail(email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  return user;
}

async function loginStart(email, password) {
  const user = await verifyCredentials(email, password);
  if (!user) throw new Error('Invalid credentials');

  if (!user.isActive) throw new Error('User inactive');

  await createAndSendOtp(user);
  return { message: 'OTP sent to your email', userId: user.id };
}

async function verifyOtpAndIssue(userId, otp) {
  const attempts = otpAttemptMap.get(userId) || 0;
  if (attempts >= MAX_OTP_ATTEMPTS) throw new Error('Too many attempts');

  const ok = await validateOtp(userId, otp);
  if (!ok) {
    otpAttemptMap.set(userId, attempts + 1);
    throw new Error('Invalid OTP');
  }
  otpAttemptMap.delete(userId);

  const user = await User.findByPk(userId, { include: [Role] });
  if (!user) throw new Error('User not found');

  const payload = { id: user.id, email: user.email, role: user.Role ? user.Role.name : null, tenantId: user.tenantId };
  const access = signAccess(payload);
  const refresh = signRefresh({ id: user.id });

  // Store refresh token
  const decoded = require('jsonwebtoken').decode(refresh);
  let expiresAt = null;
  if (decoded && decoded.exp) expiresAt = new Date(decoded.exp * 1000);
  await RefreshToken.create({ userId: user.id, token: refresh, expiresAt });
  return { access, refresh };
}

async function refreshToken(oldRefresh) {
  try {
    const data = verifyRefresh(oldRefresh);
    // Validate refresh token exists and not revoked
    const stored = await RefreshToken.findOne({ where: { token: oldRefresh, userId: data.id, revoked: false } });
    if (!stored) throw new Error('Refresh token revoked or not found');
    const user = await User.findByPk(data.id, { include: [Role] });
    if (!user) throw new Error('Invalid refresh token');
    const payload = { id: user.id, email: user.email, role: user.Role ? user.Role.name : null, tenantId: user.tenantId };
    const newAccess = signAccess(payload);
    const newRefresh = signRefresh({ id: user.id });

    // Revoke old and store new
    stored.revoked = true;
    await stored.save();
    const decoded = require('jsonwebtoken').decode(newRefresh);
    let expiresAt = null;
    if (decoded && decoded.exp) expiresAt = new Date(decoded.exp * 1000);
    await RefreshToken.create({ userId: user.id, token: newRefresh, expiresAt });

    return { access: newAccess, refresh: newRefresh };
  } catch (err) {
    throw new Error('Invalid refresh token');
  }
}

async function forgotPassword(email) {
  const user = await findUserByEmail(email);
  if (!user) return { ok: true };
  // Create OTP and email (reuse OTP service)
  await createAndSendOtp(user);
  return { message: 'OTP sent to email for password reset' };
}

async function resetPassword(userId, otp, newPassword) {
  const ok = await validateOtp(userId, otp);
  if (!ok) throw new Error('Invalid OTP');
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found');
  const salt = await bcrypt.genSalt(10);
  user.passwordHash = await bcrypt.hash(newPassword, salt);
  await user.save();
  return { message: 'Password updated' };
}

module.exports = { loginStart, verifyOtpAndIssue, refreshToken, forgotPassword, resetPassword };
