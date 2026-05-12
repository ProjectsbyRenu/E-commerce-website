const express =require("express")
const app=express()
const bcrypt=require("bcrypt")
const jwt =require("jsonwebtoken")
const path=require("path")
const userModel=require("./models/userModel")
const cors= require("cors")
const userRouter=require("./routes/userRouter")
const productRouter = require("./routes/productRouter")
const cartRouter = require("./routes/cartRouter")
const orderRouter = require ("./routes/orderRouter")

require("dotenv").config();

const db =require("./config/connect")


const cookieParser = require("cookie-parser")
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:3001",
  credentials: true
}));
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))

app.use("/cart",cartRouter)
app.use("/order",orderRouter)
app.use("/user",userRouter)
app.use("/product",productRouter)


app.listen(3000,()=>{
    console.log("server start")
})