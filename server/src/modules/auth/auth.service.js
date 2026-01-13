const User = require('../users/user.model');
const RefreshToken = require('./refreshToken.model');
const {
    generateAccessToken,
    generateRefreshToken,
    hashToken,
    validatePasswordStrength
} = require('../../utils/auth.utils');

class AuthService {

    // --- Register ---
    async register(name, email, password, role = 'USER') {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new Error('Email already registered');
        }

        const passwordError = validatePasswordStrength(password);
        if (passwordError) {
            throw new Error(passwordError);
        }

        const safeRole = role === 'ADMIN' ? 'USER' : role;

        // Mongoose handles hasing via pre-save hook
        const user = await User.create({
            name,
            email,
            password,
            role: safeRole
        });

        const { accessToken, refreshToken } = await this.generateTokens(user, null);

        return { user, accessToken, refreshToken };
    }

    // --- Login ---
    async login(email, password, ipAddress) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Use model method to check password
        const isValid = await user.matchPassword(password);
        if (!isValid) {
            throw new Error('Invalid credentials');
        }

        const { accessToken, refreshToken } = await this.generateTokens(user, ipAddress);

        return { user, accessToken, refreshToken };
    }

    // --- Refresh ---
    async refresh(rawToken, ipAddress) {
        if (!rawToken) throw new Error('Token required');

        const tokenHash = hashToken(rawToken);

        const storedToken = await RefreshToken.findOne({ tokenHash }).populate('user');

        if (!storedToken) {
            throw new Error('Invalid refresh token');
        }

        if (storedToken.revoked) {
            // Revoke all tokens for this user (Reuse detection)
            await RefreshToken.updateMany({ user: storedToken.user._id }, { revoked: true });
            throw new Error('Security alert: Token reuse detected. Please sign in again.');
        }

        if (new Date() > storedToken.expiresAt) {
            throw new Error('Session expired. Please sign in again.');
        }

        // Rotate Token
        const newRefreshTokenRaw = generateRefreshToken();
        const newRefreshTokenHash = hashToken(newRefreshTokenRaw);

        // Revoke old
        storedToken.revoked = true;
        storedToken.replacedByToken = newRefreshTokenHash;
        await storedToken.save();

        // Create new
        await RefreshToken.create({
            user: storedToken.user._id,
            tokenHash: newRefreshTokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            ipAddress
        });

        const accessToken = generateAccessToken(storedToken.user);

        return {
            accessToken,
            refreshToken: newRefreshTokenRaw
        };
    }

    // --- Logout ---
    async logout(rawToken) {
        if (!rawToken) return;
        const tokenHash = hashToken(rawToken);
        await RefreshToken.updateMany({ tokenHash }, { revoked: true });
    }

    // --- Helper for Social & Regular Auth ---
    async generateTokens(user, ipAddress) {
        // Ensure user object is plain for JWT payload if needed, 
        // but generateAccessToken usually extracts id/role.
        // Mongoose document has ._id, Prisma has .id. 
        // We should ensure generateAccessToken handles _id.
        // Let's coerce user to have 'id' property or Update util.
        const payloadUser = {
            id: user._id,
            role: user.role,
            name: user.name,
            email: user.email
        };

        const accessToken = generateAccessToken(payloadUser);
        const refreshTokenRaw = generateRefreshToken();
        const refreshTokenHash = hashToken(refreshTokenRaw);

        await RefreshToken.create({
            user: user._id,
            tokenHash: refreshTokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            ipAddress
        });

        return { accessToken, refreshToken: refreshTokenRaw };
    }
}

module.exports = new AuthService();
