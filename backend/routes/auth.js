const express = require('express');
const router  = express.Router();
const { sendRegisterOtp, register, login } = require('../controllers/authController');

// Step 1 – send OTP to email before registration
router.post('/send-register-otp', sendRegisterOtp);

// Step 2 – verify OTP + create account + send welcome email
router.post('/register', register);

// Login
router.post('/login', login);

module.exports = router;
