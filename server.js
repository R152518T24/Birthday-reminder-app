require('dotenv').config();
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const nodemailer = require('nodemailer');
const cron = require('node-cron');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Important: point to the database module in src/config
const db = require('./src/config/database');
const { checkBirthdays } = require('./src/services/cronService');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// API Routes

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Birthday Reminder App is running',
    timestamp: new Date().toISOString()
  });
});

// Add new user
app.post('/api/users', (req, res) => {
  const { username, email, date_of_birth } = req.body;

  if (!username || !email || !date_of_birth) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  db.run(
    'INSERT INTO users (username, email, date_of_birth) VALUES (?, ?, ?)',
    [username, email, date_of_birth],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Email already exists' });
        }
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({
        message: 'User added successfully',
        id: this.lastID
      });
    }
  );
});

// Get all users
app.get('/api/users', (req, res) => {
  db.all('SELECT * FROM users ORDER BY date_of_birth', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
  db.run('DELETE FROM users WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ message: 'User deleted successfully' });
  });
});

// Manual birthday check (for testing)
app.post('/api/check-birthdays', (req, res) => {
  checkBirthdays();
  res.json({ message: 'Birthday check triggered' });
});

// Serve frontend - This should be LAST
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Birthday Reminder App running on http://localhost:${PORT}`);
  console.log(`Cron job scheduled: Daily at 7:00 AM`);
});
