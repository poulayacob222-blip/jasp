/* --- BACKEND: AUTHENTICATION ROUTES --- */
/* --- (Handles Register, Login, Profile, and Admin User management) --- */
const express = require('express');
const { body, validationResult } = require('express-validator');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { register, login, updateProfilePic, getMe, getAllUsers, changePassword, updateProfile } = require('../controllers/authController');

const router = express.Router();

// Middleware to handle validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  validate
], register);

router.post('/login', [
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').exists().withMessage('Password is required'),
  validate
], login);

router.get('/me', protect, getMe);
router.put('/profile-pic', protect, updateProfilePic);
router.put('/profile', protect, updateProfile);
router.post('/change-password', protect, changePassword);
router.get('/users', protect, adminOnly, getAllUsers);

module.exports = router;
