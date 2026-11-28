const mongoose = require('mongoose') ;


const todoSchema = new mongoose.Schema({ 
     
          title:{ 
            type:String,  
              maxlength:[200,'minimum 200 characters required...!'] ,
              minlength:[4,'Up to the 4 characters required'],
              trim:true,
              required:true
          },  

          content:{
            type:String, 
              maxlength:[200,'minimum 200 characters required...!'] ,
              minlength:[4,'Up to the 4 characters required'],
              trim:true,
              required:true
          },
          completed:{ 
             type:Boolean,
             required:true
          }

},

 { 
     timestamps:true
 }
)



module.exports=mongoose.model('Todos',todoSchema);