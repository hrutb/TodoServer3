const express = require('express') ;
 
const app = express() ; 
 
const cors = require('cors') ;

const todoRoute = require('./src/todoRoutes/todoRoutes');


app.use(cors({
   origin:'*'
})) 

app.use(express.json()) ;

app.use('/api/Todos',todoRoute) ;


module.exports = app; 