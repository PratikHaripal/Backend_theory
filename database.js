const mongoose = require('mongoose');
// const { Schema } = mongoose ;
// connection with MongoDB

async function connectDB(){
  await mongoose.connect(process.env.DB_CONNECT_KEY);

 
}



module.exports = connectDB;