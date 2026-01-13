const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../modules/users/user.model');

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || "PLACEHOLDER_ID";
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || "PLACEHOLDER_SECRET";
const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID || "PLACEHOLDER_ID";
const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET || "PLACEHOLDER_SECRET";
const API_URL = process.env.API_URL || "http://localhost:5000";

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (err) {
        done(err, null);
    }
});

// GOOGLE STRATEGY
passport.use(new GoogleStrategy({
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: `${API_URL}/api/auth/google/callback`
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails[0].value;
        const name = profile.displayName;
        const googleId = profile.id;
        const avatar = profile.photos?.[0]?.value;

        // 1. Check by Google ID
        let user = await User.findOne({ googleId });
        if (user) return done(null, user);

        // 2. Check by Email
        user = await User.findOne({ email });
        if (user) {
            user.googleId = googleId;
            user.avatar = user.avatar || avatar;
            await user.save();
            return done(null, user);
        }

        // 3. Create
        user = await User.create({
            name,
            email,
            googleId,
            avatar
        });
        done(null, user);

    } catch (err) {
        done(err, null);
    }
}));

// GITHUB STRATEGY
passport.use(new GitHubStrategy({
    clientID: GITHUB_CLIENT_ID,
    clientSecret: GITHUB_CLIENT_SECRET,
    callbackURL: `${API_URL}/api/auth/github/callback`,
    scope: ['user:email']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails?.[0]?.value;
        const name = profile.displayName || profile.username;
        const githubId = profile.id;
        const avatar = profile.photos?.[0]?.value;

        if (!email) return done(new Error("No email public on GitHub"), null);

        let user = await User.findOne({ githubId });
        if (user) return done(null, user);

        user = await User.findOne({ email });
        if (user) {
            user.githubId = githubId;
            user.avatar = user.avatar || avatar;
            await user.save();
            return done(null, user);
        }

        user = await User.create({
            name,
            email,
            githubId,
            avatar
        });
        done(null, user);
    } catch (err) {
        done(err, null);
    }
}));

module.exports = passport;
