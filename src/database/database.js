


const mongoose = require('mongoose') 


async function connectDB(req,res){ 
       try{ 
          
           await mongoose.connect('mongodb+srv://hrutwikbaraskar_db_user:yflMHBIMl9Dj4R74@cluster0.zor0khv.mongodb.net/')
             console.log('MongoDB is connected successfully...!')
            }catch(err){ 
                res.status(500).json({ 
                    message:"Internal server Error...!",
                    success:false ,
                    error:err.error 
                })   
                
                process.exit(1);
               
            }
} 


module.exports = connectDB() ;
