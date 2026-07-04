const validator = require("validator");

function validUser(data){
        
    const mandatoryField = ["firstname", "age", "emailId", "password"];

    const isAllowed =  mandatoryField.every((k)=>Object.keys(data).includes(k)) ;

    if(!isAllowed){
        throw new Error("Mandatory Fields are missing");
    }
    if(!validator.isEmail(data.emailId))
        throw new Error("Invalid Email");

    if(!validator.isStrongPassword(data.password))
        throw new Error ("weak Password");

    if(!data.firstname.lenght>=3 )
        throw new Error ("firstname should be atleast of 3 char.");

    
}

module.exports = validUser ;