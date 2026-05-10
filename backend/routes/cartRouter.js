const express=require("express")
const router =express.Router()
const isLoggedin = require("../middleware/isLoggedin")
const {addToCart,cart, increaseQuantity,
  decreaseQuantity,
  removeProduct} = require ('../controller/cartController')



router.post("/addtocart",isLoggedin,addToCart)
 router.get("/getcart", isLoggedin,cart)
 router.put("/increase", isLoggedin,increaseQuantity)
 router.put("/decrease", isLoggedin,decreaseQuantity)
 router.delete("/remove", isLoggedin,removeProduct)

module.exports = router;