const redisClient = require('../config/redis');

    const WindowSize = 3600;
    const maxRequest = 10;

const rateLimiter = async (req,res, next)=>{
    try{
        const key = `IP:${req.ip}` ;
        const current_time = Date.now()/1000;
        const window_time = current_time - WindowSize ;

        await redisClient.zRemRangeByScore(key,0,window_time);
        const numberOfRequest = await redisClient.zCard(key);
        console.log(numberOfRequest);
        

        if(numberOfRequest> maxRequest){
            throw new Error("no of request Exhausted");
        }
        
        await redisClient.zAdd(key,[{score:current_time, value:`S{current_time}:${Math.random()}` }])
        // redis me key,value pair add ho gya.

        

       
        

        await redisClient.expire(key, 3600);
        next() ;


    }
    catch(err){
        console.log("ERROR "+ err);
    }
}


module.exports = rateLimiter ;