const mongoose = require('mongoose');
const { Schema } = mongoose ;
const jwt = require('jsonwebtoken');
const bcrypt = require("bcrypt");

const userSchema = new Schema({

    firstname:{
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20
    },
    Lastname:{
        type: String,
        minLength: 3,
        maxLength: 20

    },
    age:{
        type: Number,
        required: true,
        min: 17,
        max: 70
    },
    gender:{
        type: String,
        // enum: ["male", "female", "others"],
        validate(value){
            if(!["male", "female", "others"].include(value)){
                throw new Error("Invalid Gender");
            }
        }
    },
    emailId:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        immutable: true,
        trim: true

    },
    password:{
        type: String
    },
    photo:{
        type: String,
        default: "This is the default photo"
    },
    
},{ timestamps: true })

userSchema.methods.GetJWT = function(){
    const ans = jwt.sign({_id:this._id, emailId:this.emailId}, process.env.SECRET_KEY,{expiresIn: "1h"}) ;
    return ans ;
}

userSchema.methods.verifyPassword = async function(user_given_password){
    const ans =  await bcrypt.compare(user_given_password, this.password);
}

const user = mongoose.model("user", userSchema);

module.exports = user ;