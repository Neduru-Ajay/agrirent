const mongoose = require('mongoose');

/**
 * OTP Model
 * Stores one-time passwords for email-based password reset.
 * Records expire automatically after 10 minutes (TTL index).
 */
const OTPSchema = new mongoose.Schema(
  {
    email:      { type: String, required: true, lowercase: true, trim: true },
    otp:        { type: String, required: true },
    expiryTime: { type: Date,   required: true },
  },
  { timestamps: true, collection: 'otp' }
);

// Auto-delete document once expiryTime is reached (MongoDB TTL index)
OTPSchema.index({ expiryTime: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('OTP', OTPSchema);
