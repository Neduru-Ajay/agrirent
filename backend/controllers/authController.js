const User                           = require('../models/User');
const OTP                            = require('../models/OTP');
const { sendEmail }                  = require('../services/emailService');
const { generateOTP, sendOTPEmail }  = require('../services/otpEmailService');

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/auth/send-register-otp
// Step 1: check email not taken, generate + email OTP
// ─────────────────────────────────────────────────────────────────────────────
const sendRegisterOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, error: 'Email is required.' });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ success: false, error: 'Email is already registered.' });

    const otp = generateOTP();
    const expiryTime = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    await OTP.findOneAndUpdate(
      { email: email.toLowerCase() },
      { otp, expiryTime },
      { upsert: true, new: true }
    );

    await sendOTPEmail(email, otp);

    return res.status(200).json({ success: true, message: `OTP sent to ${email}. Please check your inbox.` });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/auth/register
// Step 2: verify OTP → create user → send welcome email
// Field names match the User model: fullName, phoneNumber (not fullname/phone)
// ─────────────────────────────────────────────────────────────────────────────
const register = async (req, res, next) => {
  try {
    const { fullname, email, phone, password, role, otp } = req.body;

    if (!fullname || !email || !phone || !password || !role || !otp) {
      return res.status(400).json({ success: false, error: 'All fields are required: fullname, email, phone, password, role, otp.' });
    }
    if (!['farmer', 'owner'].includes(role)) {
      return res.status(400).json({ success: false, error: 'Role must be "farmer" or "owner".' });
    }

    // Verify OTP
    const record = await OTP.findOne({ email: email.toLowerCase(), otp: otp.toString() });
    if (!record) return res.status(400).json({ success: false, error: 'Invalid OTP. Please try again.' });
    if (new Date() > record.expiryTime) {
      await OTP.deleteOne({ _id: record._id });
      return res.status(400).json({ success: false, error: 'OTP has expired. Please request a new one.' });
    }
    await OTP.deleteOne({ _id: record._id });

    // Race-condition guard
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ success: false, error: 'Email address is already registered.' });

    // Save user — use existing model field names: fullName, phoneNumber
    const newUser = new User({
      fullName:    fullname,
      email:       email.toLowerCase(),
      phoneNumber: phone,
      password,
      role,
    });
    await newUser.save();

    // Welcome email
    await sendEmail(
      email,
      'AGRIRENT Registration – Welcome! 🌾',
      `Dear ${fullname},\n\nYou have registered in AGRIRENT SUCCESSFULLY!\n\nYour account details:\n  Role   : ${role.charAt(0).toUpperCase() + role.slice(1)}\n  Email  : ${email}\n  Phone  : ${phone}\n\nStart exploring equipment and fertilizers at AGRIRENT.\n\n– AGRIRENT Team`
    );

    return res.status(201).json({
      success: true,
      message: `${role.charAt(0).toUpperCase() + role.slice(1)} registered successfully.`,
      user: { id: newUser._id, fullName: newUser.fullName, email: newUser.email, phoneNumber: newUser.phoneNumber, role: newUser.role },
    });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/auth/login
// ─────────────────────────────────────────────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, error: 'Email and password are required.' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user)               return res.status(404).json({ success: false, error: 'No account found with this email.' });
    if (user.password !== password) return res.status(401).json({ success: false, error: 'Incorrect password.' });

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      user: { id: user._id, fullName: user.fullName, email: user.email, phoneNumber: user.phoneNumber, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { sendRegisterOtp, register, login };
