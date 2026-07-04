const jwt = require('jsonwebtoken');
const User = require("../Models/user");
const redisClient = require("../config/redis");


const userAuth = async (req,res,next)=>{
    try{
        const {token} = req.cookies ;
        if(!token){
            throw new Error("Invalid token doesn't exist");
        }

        
        const payload = jwt.verify(token,process.env.SECRET_KEY);

        const {_id} = payload ;
        if(!_id){
            throw new Error("Invalid id");
        }
        const result = await User.findById(_id);

        if(!result){
            throw new Error("User Doesn't exist");
        }

        const isBlocked = await redisClient.exists(`token:${token}`);
        if(isBlocked){
            throw new Error("Token is Blocked");
        }
        req.result = result ;

        next() ;
    }
    catch(err){
        res.send("Error "+err.message);
    }
}

module.exports = userAuth ;