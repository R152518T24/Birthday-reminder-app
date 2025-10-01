const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./birthdays.db', (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      date_of_birth TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Database table initialized');

      console.log('Checking birthdays on server start (testing mode)...');
      setTimeout(() => {
        const { checkBirthdays } = require('../services/cronService');
        checkBirthdays();
      }, 1000);
    }
  });
}

module.exports = db;
