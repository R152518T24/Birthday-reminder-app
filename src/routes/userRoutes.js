const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const cronService = require('../services/cronService');

// User routes
router.post('/users', userController.addUser);
router.get('/users', userController.getAllUsers);
router.delete('/users/:id', userController.deleteUser);

// Manual birthday check (for testing)
router.post('/check-birthdays', (req, res) => {
  cronService.checkAndSendBirthdayEmails();
  res.json({ message: 'Birthday check triggered manually' });
});

module.exports = router;