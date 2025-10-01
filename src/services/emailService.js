const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'chukwunyemrobert@gmail.com', // Replace with your Gmail
    pass: 'vwum ujwl mpkh mbpl' // Replace with Gmail App Password (not regular password)
  }
});

// Function to send birthday email
async function sendBirthdayEmail(user) {
  const mailOptions = {
    from: 'chukwunyemrobert@gmail.com',
    to: user.email,
    subject: '🎉 Happy Birthday! 🎂',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 50px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 32px; }
          .content { padding: 40px; text-align: center; }
          .content h2 { color: #333; font-size: 24px; margin-bottom: 20px; }
          .content p { color: #666; font-size: 16px; line-height: 1.6; }
          .balloon { font-size: 50px; margin: 20px 0; }
          .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎊 Happy Birthday! 🎊</h1>
          </div>
          <div class="content">
            <div class="balloon">🎈🎂🎁</div>
            <h2>Dear ${user.username},</h2>
            <p>Wishing you a fantastic birthday filled with joy, laughter, and wonderful memories!</p>
            <p>May this special day bring you happiness and everything your heart desires.</p>
            <p>Thank you for being an amazing customer. We're grateful to have you!</p>
            <div class="balloon">🎉✨🥳</div>
          </div>
          <div class="footer">
            <p>Sent with love from XS bakery</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Birthday email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error(`Failed to send email to ${user.email}:`, error);
    return false;
  }
}

module.exports = { sendBirthdayEmail };
