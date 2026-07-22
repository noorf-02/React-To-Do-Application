const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT;
const connectDB = require('./DB CONNECTION/dbConnection');
connectDB();

app.get('/', (req,res)=>{
    res.send("This is the homepage");
})

app.all("/*path",(req,res)=>{
    res.send(`This path does not exist on ${port}`)
})

app.listen(port, ()=>{
    console.log(`The app is up and running on ${port}`);
});




