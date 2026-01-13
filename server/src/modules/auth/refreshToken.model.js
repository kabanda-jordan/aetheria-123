const mongoose = require('mongoose');

const refreshTokenSchema = mongoose.Schema({
    tokenHash: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    revoked: { type: Boolean, default: false },
    replacedByToken: { type: String },
    ipAddress: { type: String },
    expiresAt: { type: Date, required: true }
}, {
    timestamps: true
});

const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);
module.exports = RefreshToken;
