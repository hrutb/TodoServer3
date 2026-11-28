const express = require('express') ;

const routes = express.Router(); 
   
const {sendTodos,sendTodoById,deleteTodo,updateTodo,createTodo} = require('../todoController/todoController')

routes.get('/', sendTodos) ;
routes.get('/:id',sendTodoById);  
routes.post('/',createTodo) ;
routes.delete('/:id',deleteTodo) ;
routes.patch('/:id',updateTodo) ;

module.exports= routes; 

