const express            = require('express');
const router             = express.Router();
const User               = require('../models/User');
const OTP                = require('../models/OTP');
const { generateOTP, sendOTPEmail } = require('../services/otpEmailService');

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Generate OTP and send to user's registered email address
 * @access  Public
 */
router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, error: 'Email address is required.' });
    }

    // Check the user exists in DB
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, error: 'No account found with this email address.' });
    }

    // Generate OTP
    const otp = generateOTP();
    const expiryTime = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Upsert OTP record for this email
    await OTP.findOneAndUpdate(
      { email: email.toLowerCase() },
      { otp, expiryTime },
      { upsert: true, new: true }
    );

    // Send OTP via Gmail
    await sendOTPEmail(email, otp);

    return res.status(200).json({
      success: true,
      message: `OTP sent to ${email}. Please check your inbox.`,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   POST /api/auth/verify-otp
 * @desc    Verify the OTP entered by the user
 * @access  Public
 */
router.post('/verify-otp', async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, error: 'Email and OTP are required.' });
    }

    const record = await OTP.findOne({ email: email.toLowerCase(), otp });

    if (!record) {
      return res.status(400).json({ success: false, error: 'Invalid OTP. Please try again.' });
    }

    if (new Date() > record.expiryTime) {
      await OTP.deleteOne({ _id: record._id });
      return res.status(400).json({ success: false, error: 'OTP has expired. Please request a new one.' });
    }

    // OTP is valid – delete it so it can't be reused
    await OTP.deleteOne({ _id: record._id });

    return res.status(200).json({
      success: true,
      message: 'OTP verified successfully ✅',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
