const userModel=require("../models/userModel")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt");
const generateToken = require("../utilis/generateToken");


const register=async(req,res)=>{
      try{
 let {username,email,contact,password}=req.body;
     let user= await userModel.findOne({email})
  if(user) return res.status(400).json({
  success: false,
  message: "User already exists"
});

    bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt,async(err,hash)=>{
        const user=await userModel.create({
        username,
        email,
       contact,
        password:hash
    })
    let token = generateToken(user)
    res.cookie("token",token, {
         httpOnly: true,
  secure: false,
 
    })
 res.json({
  success: true,
  message: "User registered successfully"
});
    })
 })
  }
  catch(error){
     console.log("SERVER ERROR:", error);
    res.status(500).json({
        success:false,
        message:"server error"
    })
  }

}



const login=async(req,res)=>{
    let {email,password}=req.body;
    let user=await userModel.findOne({email:email})
    if(!user) return res.json({
        success:false,
          message:"something went wrong"
        })
    bcrypt.compare(password,user.password,(err,result)=>{
        if(result){
            let token = generateToken(user);
         res.json({
          success:true,
          message:"login succefully",
          token: token
        })}
        else res.json({success:false,message:"something went wrong"})
    })
}

module.exports={register,login};