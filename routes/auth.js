const express = require("express") ;
const authRouter = express.Router() ;

const User = require("../Models/user");
const bcrypt = require("bcrypt");

const userAuth = require("../Middlewear/userAuth");
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const redisClient = require("../config/redis");

authRouter.post("/register", async (req,res)=>{

    try{

        // Validate kya uske andar firstName
        validUser(req.body);
        
        //  converting password into hashing
       req.body.password = await bcrypt.hash(req.body.password,10);

        await User.create(req.body);
        res.send("User Registered Successfully");
    }
    catch(err){
        res.send("Error "+ err.message);
    }
})



authRouter.post("/login", async(req,res)=>{

    try{

        // validate karna
        
        const people = await User.findOne({emailId:req.body.emailId});
        
        

        const IsAllowed = people.verifyPassword(req.body.password) ;

        if(!IsAllowed)
            throw new Error("Invalid Password");

        const token = people.GetJWT() ;
        res.cookie("token", token);
        
        res.send("Login Successfully");

    }
    catch(err){
        res.send("Error: "+err.message);
    }
})

//Logout

authRouter.post("/logout",userAuth, async (req,res)=>{
    try{
        const {token} = req.cookies ;
        // console.log(token);

        // token
        // eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWZiNDQzYmExYjY0YzUxY2I4ZTc2YjMiLCJlbWFpbElkIjoicHJhdHV1QGdtYWlsLmNvbSIsImlhdCI6MTc3ODY4MTc2N30.t-pQBSpvsNrhAX0xpT-FfeILVzYrUECPnuF_VBzJBqQ
        
        const payload = jwt.decode(token) ;
        // console.log(payload);  

        // Payload
        // _id: '69fb443ba1b64c51cb8e76b3',
        // emailId: 'pratuu@gmail.com',
        //iat: 1778683529,
        // exp: 1778687129,
        
        await redisClient.set(`token:${token}`, "Blocked");
        // await redisClient.expire(`token: ${token}`, 3600);
        await redisClient.expireAt(`token: ${token}`, payload.exp) ;


        res.cookie("token",null, {expires: new Date(Date.now())});
        res.send("LoggedOut Sucessfully");
        
    }
    catch(err){
        res.send("Error: "+err.message);
    }
})

module.exports = authRouter 





