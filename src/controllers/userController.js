const db = require('../config/database');
const { validateEmail } = require('../utils/validation');

// Add new user
exports.addUser = (req, res) => {
  const { username, email, date_of_birth } = req.body;

  // Validation
  if (!username || !email || !date_of_birth) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Insert into database
  db.run(
    'INSERT INTO users (username, email, date_of_birth) VALUES (?, ?, ?)',
    [username.trim(), email.trim().toLowerCase(), date_of_birth],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Email already exists' });
        }
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({
        message: 'User added successfully',
        id: this.lastID
      });
    }
  );
};

// Get all users
exports.getAllUsers = (req, res) => {
  db.all('SELECT * FROM users ORDER BY date_of_birth', (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
};

// Delete user
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  });
};

// Get users with birthdays today
exports.getBirthdaysToday = (callback) => {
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
        callback(err, null);
      } else {
        callback(null, rows);
      }
    }
  );
};