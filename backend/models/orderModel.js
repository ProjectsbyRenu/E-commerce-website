const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"
  },

  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
      },

      quantity: Number,

      price: Number
    }
  ],

  totalAmount: Number,

  address: {
    fullname: String,
    phone: String,
    address: String,
    city: String,
    pincode: String
  },

  orderStatus: {
    type: String,
    default: "Placed"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model(
  "Order",
  orderSchema
);