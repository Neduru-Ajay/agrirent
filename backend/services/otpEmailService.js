const nodemailer = require('nodemailer');

/**
 * otpEmailService – Sends OTP emails via Gmail using Nodemailer.
 *
 * Required env vars:
 *   GMAIL_USER – your Gmail address  (e.g. ajaynedhuru@gmail.com)
 *   GMAIL_PASS – Gmail App Password  (16-char, no spaces)
 */

// Create reusable transporter (created once at module load)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

/**
 * Generate a random 6-digit OTP
 * @returns {string}
 */
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * sendOTPEmail – Sends a 6-digit OTP to the given email address.
 * @param {string} toEmail  – recipient email
 * @param {string} otp      – OTP to send
 */
const sendOTPEmail = async (toEmail, otp) => {
  const mailOptions = {
    from: `"AGRIRENT Support" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: 'Your OTP Code – AGRIRENT Password Reset',
    text: `Your OTP is: ${otp}\n\nThis OTP is valid for 10 minutes.\nDo not share it with anyone.\n\n– AGRIRENT Team`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:auto;padding:32px;border-radius:12px;background:#f9fafb;border:1px solid #e5e7eb;">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:40px;">🌾</span>
          <h2 style="color:#1a4d2e;font-size:22px;margin:8px 0 4px;">AGRIRENT Password Reset</h2>
          <p style="color:#6b7280;font-size:14px;margin:0;">Use the OTP below to reset your password</p>
        </div>
        <div style="background:#1a4d2e;color:#fff;text-align:center;padding:24px;border-radius:12px;letter-spacing:12px;font-size:36px;font-weight:bold;margin-bottom:24px;">
          ${otp}
        </div>
        <p style="color:#6b7280;font-size:13px;text-align:center;">This OTP expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;"/>
        <p style="color:#9ca3af;font-size:12px;text-align:center;">– AGRIRENT Team</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ OTP email sent to ${toEmail} | Message ID: ${info.messageId}`);
  } catch (err) {
    console.error(`❌ Failed to send OTP email to ${toEmail}:`, err.message);
    throw new Error('Failed to send OTP email. Please try again.');
  }
};

module.exports = { generateOTP, sendOTPEmail };
