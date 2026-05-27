const { createClient }  = require('redis');

const redisClient = createClient({
  username: "default",
  password: process.env.REDIS_PASS,
  socket: {
    host: "redis-17354.crce286.ap-south-1-1.ec2.cloud.redislabs.com",
    port: 17354,
  },
});

module.exports = redisClient;
