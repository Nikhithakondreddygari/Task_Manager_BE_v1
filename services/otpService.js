const crypto = require('crypto');
const bcrypt = require('bcrypt');
const { OtpCode } = require('../models');
const { sendMail } = require('../utils/mailer');
require('dotenv').config();

const OTP_LENGTH = 6;
const OTP_EXPIRE_MIN = parseInt(process.env.OTP_EXPIRE_MIN || '10', 10);

function generateOtpCode() {
  let otp = '';
  for (let i = 0; i < OTP_LENGTH; i++) otp += Math.floor(Math.random() * 10).toString();
  return otp;
}

async function createAndSendOtp(user) {
  const otp = generateOtpCode();
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(otp, salt);
  const expiresAt = new Date(Date.now() + OTP_EXPIRE_MIN * 60 * 1000);

  await OtpCode.create({ userId: user.id, otpHash: hash, expiresAt });

  await sendMail({
    to: user.email,
    subject: 'Your OTP Code',
    text: `Your OTP code is: ${otp}. It expires in ${OTP_EXPIRE_MIN} minutes.`,
  });

  return true;
}

async function validateOtp(userId, otp) {
  const codes = await OtpCode.findAll({ where: { userId, isUsed: false }, order: [['expiresAt', 'DESC']] });
  if (!codes || codes.length === 0) return false;

  const latest = codes[0];
  if (new Date(latest.expiresAt) < new Date()) return false;

  const match = await bcrypt.compare(otp, latest.otpHash);
  if (!match) return false;

  latest.isUsed = true;
  await latest.save();
  return true;
}

module.exports = { createAndSendOtp, validateOtp };
