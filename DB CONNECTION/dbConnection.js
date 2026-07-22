const mongoose = require('mongoose');

function connectDB(){
    mongoose.connect(process.env.URL).then(()=>{
        console.log("The DB has been connected")
    }).catch(err=>{
        console.log("Error", err);
    })
};

module.exports = connectDB;