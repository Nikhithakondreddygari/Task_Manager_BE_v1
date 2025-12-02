const authService = require('../services/authService');

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const resp = await authService.loginStart(email, password);
    return res.json(resp);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function verifyOtp(req, res) {
  try {
    const { userId, otp } = req.body;
    const tokens = await authService.verifyOtpAndIssue(userId, otp);
    return res.json(tokens);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function refresh(req, res) {
  try {
    const { refreshToken } = req.body;
    const tokens = await authService.refreshToken(refreshToken);
    return res.json(tokens);
  } catch (err) {
    return res.status(401).json({ error: err.message });
  }
}

async function logout(req, res) {
  try {
    const { refreshToken } = req.body;
    // revoke refresh token if present
    const { RefreshToken } = require('../models');
    if (refreshToken) {
      const rt = await RefreshToken.findOne({ where: { token: refreshToken } });
      if (rt) {
        rt.revoked = true;
        await rt.save();
      }
    }
    return res.json({ message: 'Logged out' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function forgotPassword(req, res) {
  try {
    const { email } = req.body;
    const resp = await authService.forgotPassword(email);
    return res.json(resp);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function resetPassword(req, res) {
  try {
    const { userId, otp, newPassword } = req.body;
    const resp = await authService.resetPassword(userId, otp, newPassword);
    return res.json(resp);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

module.exports = { login, verifyOtp, refresh, logout, forgotPassword, resetPassword };
