const redis = require('redis') ;
const redisClient = redis.createClient({
    username: 'default',
    password: 'AqPMa24YBl7OKNY7K331I9rwamJIlNq4',
    socket: {
        host: 'redis-18496.crce217.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 18496
    }
});

// const connectRedis = async ()=>{
//     await redisClient.connect() ;
//     console.log("Connected to Redis");
    
// }

// connectRedis() ;

module.exports = redisClient ;