const express = require("express")
const router = express.Router()
const productModel = require("../models/productModel")
const upload = require("../config/multer")


router.post("/addproduct", upload.single("productimage"), async (req, res) => {
  try {
    let { productname, productprice, productdiscount, productcategory } = req.body;

    let product = await productModel.create({
      productname,
      productprice,
      productdiscount,
      productcategory,
      productimage: req.file.filename
    });

    res.json({ success: true, product });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/category/:category",async (req,res)=>{
  try{

    const {category} = req.params;
  
    let products = await productModel.find({productcategory:category })
  
  
    res.json({
      success:true,
      products
    })
  }
  catch(err){
    res.json({success:false,message: err.message})

  }
})

module.exports = router;