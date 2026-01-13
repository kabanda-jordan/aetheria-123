const express = require('express');
const router = express.Router();
const passport = require('passport');
const {
    register,
    login,
    refresh,
    logout,
    getMe,
    socialCallback
} = require('./auth.controller');
const { protect } = require('../../middlewares/auth.middleware');

// Public Routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);

// Social Auth Routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), socialCallback);

router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/github/callback', passport.authenticate('github', { session: false }), socialCallback);

// Protected Routes
router.get('/me', protect, getMe);

module.exports = router;
