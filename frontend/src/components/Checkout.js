import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const placeOrder = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:3000/order/placeorder",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          credentials: "include",

          body: JSON.stringify({
            address: formData
          })
        }
      );

      const data = await response.json();

      console.log(data);

      if (data.success) {

        alert("Order Placed Successfully");

        navigate("/");
      }

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="checkout-page">

      <div className="checkout-container">

        <h1 className="checkout-title">
          Checkout
        </h1>

        <form onSubmit={placeOrder}>

          {/* FULL NAME */}
          <div className="input-group-box">

            <label>Full Name</label>

            <input
              type="text"
              name="fullname"
           
              value={formData.fullname}
              onChange={handleChange}
              required
            />

          </div>

          {/* PHONE */}
          <div className="input-group-box">

            <label>Phone Number</label>

            <input
              type="text"
              name="phone"
           
              value={formData.phone}
              onChange={handleChange}
              required
            />

          </div>

          {/* ADDRESS */}
          <div className="input-group-box">

            <label>Address</label>

            <textarea
              name="address"
             
              value={formData.address}
              onChange={handleChange}
              required
            />

          </div>

          {/* CITY */}
          <div className="input-group-box">

            <label>City</label>

            <input
              type="text"
              name="city"
            
              value={formData.city}
              onChange={handleChange}
              required
            />

          </div>

          {/* PINCODE */}
          <div className="input-group-box">

            <label>Pincode</label>

            <input
              type="text"
              name="pincode"
             
              value={formData.pincode}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="checkout-btn"
          >
            Place Order
          </button>

        </form>

      </div>

    </div>
  );
};

export default Checkout;