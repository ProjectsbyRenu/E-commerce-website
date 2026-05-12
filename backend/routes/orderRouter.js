const express = require("express")
const router = express.Router()
const {placeOrder} = require("../controller/orderController")
const isLoggedin = require("../middleware/isLoggedin")

router.post("/placeorder",isLoggedin,placeOrder
);

module.exports = router;