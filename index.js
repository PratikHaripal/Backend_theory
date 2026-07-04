const express = require("express");
const app = express();
const main = require("./database");
const User = require("./Models/user");
const validUser = require("./utils/validateuser");
const bcrypt = require("bcrypt");
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const userAuth = require("./Middlewear/userAuth");
require('dotenv').config() ;

const authRouter = require("./routes/auth");
const userRouter = require("./routes/user") ;

const redisClient = require("./config/redis");
const rateLimiter = require("./Middlewear/rateLimiter");

app.use(express.json());
app.use(cookieParser());

app.use(rateLimiter) ;


app.use("/auth",authRouter);
app.use("/user", userRouter) ;


const initializeConnection = async ()=>{
    try{
        await redisClient.connect()
        console.log("redis connected");

        await main()
        console.log("DB Connected");

        // await Promise.all([redisClient.connect(),main()]);
        // console.log("DB connected");
        

        app.listen(process.env.PORT_NO, ()=>{
        console.log("Listening at port 3000");

        })
        
    }
    catch(err){
        console.log("ERROR: "+ err);
        
    }
}

initializeConnection() ; // phle redis and DB connect honaa jarurii hai . uskee baad hi server ko connect krnaa hai yaa phir chalaana hai.









