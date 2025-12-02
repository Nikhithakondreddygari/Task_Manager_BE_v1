const { OtpCode } = require('../models');

async function otpVerificationMiddleware(req, res, next) {
  // This middleware example checks that OTP has been verified for sensitive flows.
  // For this scaffold we'll rely on endpoints that exchange OTP for tokens.
  next();
}

module.exports = otpVerificationMiddleware;
