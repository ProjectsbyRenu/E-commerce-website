const mongoose=require("mongoose")
const productSchema= new mongoose.Schema({
    productname:String,
    productprice:Number,
    productimage:String,
    productdiscount:{
        type:Number,
        default:0
    },
  productcategory: String
})
module.exports=mongoose.model("product",productSchema)