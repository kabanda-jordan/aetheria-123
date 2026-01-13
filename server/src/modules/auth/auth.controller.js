const asyncHandler = require('express-async-handler');
const authService = require('./auth.service');
const { setRefreshCookie } = require('../../utils/auth.utils');

// @desc    Register new user
// @route   POST /api/auth/register
const register = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please provide all required fields');
    }

    console.log(`[Register] Attempt for ${email}`);

    try {
        const { user, accessToken, refreshToken } = await authService.register(name, email, password, role);
        console.log(`[Register] Success for ${email}`);

        // Set Refresh Token in HttpOnly Cookie
        setRefreshCookie(res, refreshToken);

        res.status(201).json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            accessToken
        });
    } catch (err) {
        console.error(`[Register] Fail: ${err.message}`);
        throw err;
    }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const ipAddress = req.ip;

    if (!email || !password) {
        res.status(400);
        throw new Error('Please provide email and password');
    }

    const { user, accessToken, refreshToken } = await authService.login(email, password, ipAddress);

    setRefreshCookie(res, refreshToken);

    res.status(200).json({
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        accessToken
    });
});

// @desc    Refresh access token (Token Rotation)
// @route   POST /api/auth/refresh
const refresh = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refresh_token;
    const ipAddress = req.ip;

    if (!refreshToken) {
        res.status(401);
        throw new Error('No refresh token provided');
    }

    try {
        const { accessToken, refreshToken: newRefreshToken } = await authService.refresh(refreshToken, ipAddress);

        setRefreshCookie(res, newRefreshToken);

        res.json({ accessToken });
    } catch (error) {
        // If refresh fails (expired/reuse), clear cookie
        res.clearCookie('refresh_token');
        res.status(403);
        throw error;
    }
});

// @desc    Logout user / Clear cookie
// @route   POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refresh_token;

    if (refreshToken) {
        await authService.logout(refreshToken);
    }

    res.clearCookie('refresh_token');
    res.status(200).json({ message: 'Logged out successfully' });
});

// @desc    Get current user profile
// @route   GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
    // req.user is set by authMiddleware
    res.json(req.user);
});

// @desc    Handle Social Login Callback
// @route   GET /api/auth/google/callback
const socialCallback = asyncHandler(async (req, res) => {
    const user = req.user;

    // Generate tokens
    const { accessToken, refreshToken } = await authService.generateTokens(user, req.ip);

    // Set Refresh Token in Cookie
    setRefreshCookie(res, refreshToken);

    // Redirect to Frontend Dashboard
    // Passing accessToken in URL is unsafe, so we rely on the Refresh Token cookie.
    // The frontend will auto-refresh on dashboard load.
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5175';
    res.redirect(`${clientUrl}/dashboard`);
});

module.exports = {
    register,
    login,
    refresh,
    logout,
    getMe,
    socialCallback
};
