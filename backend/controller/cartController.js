const express=require("express")
const router =express.Router()
const cartModel = require("../models/CartModel")
const productModel = require("../models/productModel")
const userModel =  require("../models/userModel")


const addToCart = async (req,res)=>{
    try{
  const userId = req.user._id;
  const {productId} =  req.body;

    let cart =await cartModel.findOne({userId})
    
    if(!cart){
       let  cart = await cartModel.create({
            userId,
            cartProducts:[
              {
       productId,
       quantity:1}
            ]
          }) 
    
          return res.json({
            success: true,
            message: "Product added to cart",
            cart
          })
        }
        const existingProduct = cart.cartProducts.find(item => item.productId.toString() === productId )
   
    if(existingProduct){
        existingProduct.quantity += 1;
    }
    else{
        cart.cartProducts.push({productId,quantity:1})
    }
    
    await cart.save();
    res.status(200).json({
        success:true,
        message: "cart updated",
        cart
    })
}catch(err){
  console.log(err)
     res.status(500).json({
        success:false,
        message:"server error"
    })
}
}

const cart = async(req,res)=>{
   
 try {

    const userId = req.user._id;

    const cart = await cartModel.findOne({
      userId
    }).populate("cartProducts.productId");

    // if no cart
    if (!cart) {

      return res.json({
        success: true,
        cartProducts: []
      });
    }

    res.json({
      success: true,
      cartProducts: cart.cartProducts
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }

}


const increaseQuantity = async (req, res) => {

  try {

    const userId = req.user._id;

    const { productId } = req.body;

    const cart = await cartModel.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    const product = cart.cartProducts.find(
      item => item.productId.toString() === productId
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    product.quantity += 1;

    await cart.save();

    res.json({
      success: true,
      message: "Quantity increased",
      cart
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

const decreaseQuantity = async (req, res) => {

  try {

    const userId = req.user._id;

    const { productId } = req.body;

    const cart = await cartModel.findOne({ userId });

    const product = cart.cartProducts.find(
      item => item.productId.toString() === productId
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // REMOVE IF QTY = 1
    if (product.quantity === 1) {

      cart.cartProducts = cart.cartProducts.filter(
        item => item.productId.toString() !== productId
      );

    } else {

      product.quantity -= 1;
    }

    await cart.save();

    res.json({
      success: true,
      message: "Quantity decreased",
      cart
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

const removeProduct = async (req, res) => {

  try {

    const userId = req.user._id;

    const { productId } = req.body;

    const cart = await cartModel.findOne({ userId });

    cart.cartProducts = cart.cartProducts.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();

    res.json({
      success: true,
      message: "Product removed",
      cart
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = {addToCart,cart, increaseQuantity,
  decreaseQuantity,
  removeProduct};