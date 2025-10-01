const cron = require('node-cron');
const db = require('../config/database');          // <- points to src/config/database.js
const { sendBirthdayEmail } = require('./emailService');

function checkBirthdays() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const todayMD = `${month}-${day}`;

  db.all(
    `SELECT * FROM users WHERE substr(date_of_birth, 6, 5) = ?`,
    [todayMD],
    (err, rows) => {
      if (err) {
        console.error('Error checking birthdays:', err);
        return;
      }

      if (rows.length > 0) {
        console.log(`Found ${rows.length} birthday(s) today!`);
        rows.forEach(user => {
          sendBirthdayEmail(user);
        });
      } else {
        console.log('No birthdays today.');
      }
    }
  );
}

// Cron job - runs every day at 7:00 AM
cron.schedule('0 7 * * *', () => {
  console.log('Running birthday check at 7:00 AM...');
  checkBirthdays();
});

module.exports = { checkBirthdays };
