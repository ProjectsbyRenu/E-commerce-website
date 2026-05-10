const mongoose=require("mongoose")

const userSchema= new mongoose.Schema({
    username :String,
    email: String,
    contact: Number,
    password: String,
 
  
})

module.exports=mongoose.model("user",userSchema)