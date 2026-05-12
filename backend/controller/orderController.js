const Order = require("../models/orderModel");
const Cart = require("../models/CartModel");

const placeOrder = async (req, res) => {

  try {

    const userId = req.user._id;

    const { address } = req.body;

    const cart = await Cart.findOne({
      userId
    }).populate("cartProducts.productId");

    if (!cart) {

      return res.json({
        success: false,
        message: "Cart empty"
      });
    }

    const products = cart.cartProducts.map(
      (item) => ({
        productId: item.productId._id,

        quantity: item.quantity,

        price: item.productId.productprice
      })
    );

    const totalAmount =
      cart.cartProducts.reduce(
        (total, item) => {

          return total +
            item.productId.productprice *
            item.quantity;

        }, 0
      );

    const order = await Order.create({

      userId,

      products,

      totalAmount,

      address

    });

    // CLEAR CART
    cart.cartProducts = [];

    await cart.save();

    res.json({
      success: true,
      order
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

module.exports = {
  placeOrder
};