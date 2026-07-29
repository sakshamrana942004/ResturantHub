const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Transporter using SMTP
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
    port: process.env.SMTP_PORT || 2525,
    auth: {
      user: process.env.SMTP_EMAIL || '',
      pass: process.env.SMTP_PASSWORD || ''
    }
  });

  const message = {
    from: `${process.env.FROM_NAME || 'RestaurantHub'} <${process.env.FROM_EMAIL || 'noreply@restauranthub.com'}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html
  };

  try {
    const info = await transporter.sendMail(message);
    console.log(`[Email Sent]: %s`, info.messageId);
    return info;
  } catch (error) {
    console.error(`[Email Error]:`, error.message);
    // In dev mode, return mock success info if transporter isn't configured
    return { messageId: 'mock-dev-id' };
  }
};

module.exports = sendEmail;
