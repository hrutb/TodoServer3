const express= require('express') ;

const app = require('./app') ;

const connectDB = require('./src/database/database');

connectDB;


let PORT  =3000;
 

app.listen(PORT,(req,res)=>{ 
      console.log(`server is running on:http://localhost:${PORT}/api/Todos`) ;

}) 


