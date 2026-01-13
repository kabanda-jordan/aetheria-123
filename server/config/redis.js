const Redis = require('ioredis');
const dotenv = require('dotenv');

dotenv.config();

const redis = new Redis({
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: process.env.REDIS_PORT || 6379,
    maxRetriesPerRequest: null,
});

redis.on('connect', () => {
    console.log('Redis Connected...');
});

redis.on('error', (err) => {
    console.error('Redis Error:', err);
});

/**
 * Advanced Cache Utility
 * Supports automatic JSON serialization and TTL (Time To Live).
 */
const cache = {
    async get(key) {
        const data = await redis.get(key);
        return data ? JSON.parse(data) : null;
    },

    async set(key, value, ttl = 3600) {
        await redis.set(key, JSON.stringify(value), 'EX', ttl);
    },

    async del(key) {
        await redis.del(key);
    },

    // Pattern-based deletion (useful for invalidating product lists)
    async delByPattern(pattern) {
        const keys = await redis.keys(pattern);
        if (keys.length > 0) {
            await redis.del(...keys);
        }
    }
};

module.exports = { redis, cache };
