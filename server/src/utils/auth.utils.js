const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

// --- Hashing ---

const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(12); // Production standard: 12 rounds
    return await bcrypt.hash(password, salt);
};

const verifyPassword = async (password, hash) => {
    return await bcrypt.compare(password, hash);
};

const hashToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex');
};

// --- Tokens ---

const generateAccessToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '15m' } // Short-lived
    );
};

const generateRefreshToken = () => {
    // Cryptographically secure random string
    return crypto.randomBytes(40).toString('hex');
};

// --- Cookies ---

const setRefreshCookie = (res, token) => {
    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'lax' : 'lax', // 'lax' is usually fine for auth
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    };
    res.cookie('refresh_token', token, cookieOptions);
};

// --- Validation ---

const validatePasswordStrength = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) return 'Password must be at least 8 characters long';
    if (!hasUpperCase) return 'Password must contain at least one uppercase letter';
    if (!hasLowerCase) return 'Password must contain at least one lowercase letter';
    if (!hasNumbers) return 'Password must contain at least one number';
    if (!hasSpecialChar) return 'Password must contain at least one special character';

    return null; // Valid
};

module.exports = {
    hashPassword,
    verifyPassword,
    hashToken,
    generateAccessToken,
    generateRefreshToken,
    setRefreshCookie,
    validatePasswordStrength
};
