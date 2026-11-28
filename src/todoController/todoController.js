const todo = require('../todoModel/todoModel') ;

 


async function sendTodos(req,res){ 
      try{ 
        const Todos = await todo.find() ;
         
        res.status(200).json({ 
             message:"Todos fetched successfully..!",
             data:Todos,
             success:true
        }) 

  
      }catch(err){ 
              res.status(500).json({ 
                 messsage:'Internal server error...!',
                 success:false
              })   
      } 
}



async function sendTodoById(req,res){ 

     try{ 
        let Todo = await todo.findById(req.params.id) ;
         
         if(!Todo){ 
              res.status(404).json({ 
                 success:false,
                 meesage:'Todo with this id is not found..!'

              })
         } 
 

          res.status(200).json({ 
                 success:true,
                 meesage:'todo with this id',
                 data:Todo
              })


        
     }catch(err){ 
          if(err.name === "CastError"){ 
               res.status(400).json({ 
                 message:'Cast Error occured...!',
                 error:Object.values(err.errors).map(error=>error.message)
               })
           } 
            res.status(500).json({ 
                 success:true,
                 meesage:'Internal server error'
              })
     }
} 




async function deleteTodo(req,res){ 
        try{ 
           let deleteTodo =await todo.findByIdAndDelete(req.params.id) ;

             if(!deleteTodo){ 
                res.status(404).json({ 
                    message:"Todo with this id is not found...!",
                    success:false 
                })   
             } 
 
             res.status(200).json({ 
                    message:'Todo with this id is deleted',
                    data:todo,
                    success:true
             })
          
            }catch(err){ 
                   if(err.name==="CastError"){ 
                        res.status(400).json({ 
                               message:"Cast error occured",
                               success:false
                        })
                    }  

               res.status(500).json({ 
                    message:"Internal server error....!",
                    success:false 
                })     
           }
} 




async function  updateTodo(req,res){ 
       try{ 
          let updateTodo =await todo.findByIdAndUpdate(req.params.id, req.body);

           if(!updateTodo){  
                 res.status(404).json({ 
                      success:false,
                      message:"todo update id is not found"
                 })
           } 
           
            res.status(200).json({ 
                    success:true,
                    message:'Todo updated successfully..!',
                    data:updateTodo
            })
        
        }catch(err){ 
             if(err.name==="CastError"){ 
                        res.status(400).json({ 
                               message:"Cast error occured",
                               success:false,
                               error:Object.values(err.errors).map(error=>error.message)
                        })
             }
            res.status(500).json({ 
                 success:false,
                 message:"Internal server Error"
            })
        }
} 



async function createTodo(req,res){ 
          
     try{ 
         let createTodo = await todo.create(req.body) ;
           
          res.status(201).json({ 
             success:true,
              data: createTodo,
             message:'new Todo created successfully...!',
          })
          
     }catch(err){ 
            if(err.name==='ValidationError'){ 
                        res.status(400).json({ 
                            success:false,
                            message:"Validation error occured...!",
                            error:Object.values(err.errors).map(error=>error.message)
                        })
            } 
            res.status(500).json({ 
                 success:false,
                 message:"Internal server Error"
            })
     }
}




module.exports= {sendTodos, sendTodoById, deleteTodo,updateTodo,createTodo};