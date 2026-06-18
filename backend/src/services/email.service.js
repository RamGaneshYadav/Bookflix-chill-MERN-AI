const nodemailer = require('nodemailer');

const isEmailConfigured = () => {
  return (
    process.env.EMAIL_HOST &&
    process.env.EMAIL_PORT &&
    process.env.EMAIL_USERNAME &&
    process.env.EMAIL_PASSWORD &&
    process.env.EMAIL_HOST !== 'Ramganeshyadav5315427@gmail.com'
  );
};

const transport = isEmailConfigured()
  ? nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    })
  : null;

const sendEmail = async ({ to, subject, text, html }) => {
  if (!transport) {
    console.warn('[WARN] Email transport not configured. Skipping email send.', {
      to,
      subject,
    });
    return false;
  }

  try {
    await transport.sendMail({
      from: process.env.EMAIL_USERNAME,
      to,
      subject,
      text,
      html,
    });
    return true;
  } catch (error) {
    console.error('[ERROR] Failed to send email:', error);
    if (process.env.NODE_ENV === 'production') {
      throw error;
    }
    return false;
  }
};

module.exports = sendEmail;
