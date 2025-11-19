const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: "redis-17296.c301.ap-south-1-1.ec2.redns.redis-cloud.com",
        port: 17296,
        connectTimeout: 30000, // 30 seconds timeout
        reconnectStrategy: (retries) => {
            // Exponential backoff for reconnection
            return Math.min(retries * 100, 3000);
        }
    }
});

// Error handling
redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
});

redisClient.on('connect', () => {
    console.log('Connecting to Redis...');
});

redisClient.on('ready', () => {
    console.log('Redis client connected and ready');
});

redisClient.on('end', () => {
    console.log('Redis connection closed');
});

redisClient.on('reconnecting', () => {
    console.log('Redis client reconnecting...');
});

// Handle process termination
process.on('SIGINT', async () => {
    await redisClient.quit();
    process.exit(0);
});

module.exports = redisClient;