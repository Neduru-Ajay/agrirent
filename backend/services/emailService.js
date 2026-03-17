const nodemailer = require('nodemailer');

/**
 * emailService – All outgoing emails for AGRIRENT use Gmail via Nodemailer.
 * Env vars: GMAIL_USER, GMAIL_PASS
 */

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

/**
 * sendEmail
 * @param {string} to      – recipient address
 * @param {string} subject – email subject
 * @param {string} text    – plain text body
 * @param {string} [html]  – optional HTML body
 */
const sendEmail = async (to, subject, text, html) => {
  const from = process.env.GMAIL_USER;

  if (!from) {
    console.log('[EmailService] ⚠️  GMAIL_USER not set – email skipped');
    return;
  }

  const mailOptions = {
    from: `"AGRIRENT" <${from}>`,
    to,
    subject,
    text,
    html: html || `<div style="font-family:sans-serif;max-width:560px;margin:auto;padding:32px;background:#f9fafb;border-radius:12px">
      <div style="text-align:center;margin-bottom:24px">
        <span style="font-size:36px">🌾</span>
        <h2 style="color:#1a4d2e;margin:8px 0 0">${subject}</h2>
      </div>
      <div style="background:#fff;padding:24px;border-radius:10px;border:1px solid #e5e7eb;white-space:pre-line;color:#374151;line-height:1.7">
${text}
      </div>
      <p style="text-align:center;color:#9ca3af;font-size:12px;margin-top:24px">– AGRIRENT Team</p>
    </div>`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent → ${to} | ${info.messageId}`);
  } catch (err) {
    console.error(`❌ Email failed → ${to} | ${err.message}`);
    // Do NOT throw – don't let email failure crash the API
  }
};

module.exports = { sendEmail };
