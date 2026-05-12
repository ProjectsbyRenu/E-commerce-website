import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";




const Cart = () => {

  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  // FETCH CART
  const fetchCart = async () => {

    try {

      const response = await fetch(
        "http://localhost:3000/cart/getcart",
        {
          method: "GET",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (data.success) {

        setCartItems(data.cartProducts);
      }

    } catch (error) {

      console.log(error);
    }
  };

  // LOAD CART
  useEffect(() => {

    fetchCart();

  }, []);

  // INCREASE QTY
  const increaseQty = async (productId) => {

    try {

      await fetch(
        "http://localhost:3000/cart/increase",
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          credentials: "include",

          body: JSON.stringify({
            productId
          })
        }
      );

      await fetchCart();

    } catch (error) {

      console.log(error);
    }
  };

  // DECREASE QTY
  const decreaseQty = async (productId) => {

    try {

      await fetch(
        "http://localhost:3000/cart/decrease",
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          credentials: "include",

          body: JSON.stringify({
            productId
          })
        }
      );

      await fetchCart();

    } catch (error) {

      console.log(error);
    }
  };

  // REMOVE ITEM
  const removeItem = async (productId) => {

    try {

      await fetch(
        "http://localhost:3000/cart/remove",
        {
          method: "DELETE",

          headers: {
            "Content-Type": "application/json"
          },

          credentials: "include",

          body: JSON.stringify({
            productId
          })
        }
      );

      await fetchCart();

    } catch (error) {

      console.log(error);
    }
  };

  // TOTAL MRP
  const totalAmount = cartItems.reduce((total, item) => {

    return (
      total +
      item.productId.productprice * item.quantity
    );

  }, 0);

  // TOTAL DISCOUNT
  const discount = cartItems.reduce((total, item) => {

    const price =
      item.productId.productprice;

    const productDiscount =
      item.productId.productdiscount;

    const quantity =
      item.quantity;

    const discountAmount =
      (price * productDiscount / 100)
      * quantity;

    return total + discountAmount;

  }, 0);

  // FINAL AMOUNT
  const finalAmount =
    totalAmount - discount + 20;

  return (

    <div
      style={{
        backgroundColor: "#f2f2f2",
        minHeight: "100vh",
        padding: "30px"
      }}
    >

      <h1
        style={{
          marginBottom: "30px"
        }}
      >
        Your Cart
      </h1>

      {cartItems.length === 0 ? (

        <h2>No items in cart</h2>

      ) : (

        <div
          style={{
            display: "flex",
            gap: "30px",
            alignItems: "flex-start",
            flexWrap: "wrap"
          }}
        >

          {/* LEFT SIDE */}
          <div style={{ flex: 2 }}>

            {cartItems.map((item) => {

              // DISCOUNTED PRICE
              const discountedPrice =
                item.productId.productprice -
                (
                  item.productId.productprice *
                  item.productId.productdiscount
                ) / 100;

              return (

                <div
                  key={item.productId._id}
                  style={{
                    background: "white",
                    borderRadius: "20px",
                    padding: "20px",
                    marginBottom: "20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "30px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                  }}
                >

                  {/* IMAGE */}
                  <img
                    src={`http://localhost:3000/images/${item.productId.productimage}`}
                    alt={item.productId.productname}
                    style={{
                      width: "250px",
                      height: "220px",
                      objectFit: "cover",
                      borderRadius: "15px"
                    }}
                  />

                  {/* PRODUCT INFO */}
                  <div>

                    <h2>
                      {item.productId.productname}
                    </h2>

                    {/* ORIGINAL PRICE */}
                    <p
                      style={{
                        textDecoration: "line-through",
                        color: "gray",
                        marginTop: "10px"
                      }}
                    >
                      ₹ {item.productId.productprice}
                    </p>

                    {/* DISCOUNTED PRICE */}
                    <h3
                      style={{
                        color: "green",
                        marginTop: "5px"
                      }}
                    >
                      ₹ {discountedPrice}
                    </h3>

                    {/* DISCOUNT PERCENT */}
                    <p
                      style={{
                        color: "red",
                        fontWeight: "bold"
                      }}
                    >
                      {item.productId.productdiscount}% OFF
                    </p>

                    {/* QUANTITY */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        marginTop: "20px"
                      }}
                    >

                      {/* DECREASE */}
                      <button
                        onClick={() =>
                          decreaseQty(item.productId._id)
                        }
                        style={{
                          width: "40px",
                          height: "40px",
                          border: "none",
                          borderRadius: "5px",
                          fontSize: "20px",
                          cursor: "pointer"
                        }}
                      >
                        -
                      </button>

                      {/* QTY */}
                      <span
                        style={{
                          fontSize: "22px",
                          fontWeight: "bold"
                        }}
                      >
                        {item.quantity}
                      </span>

                      {/* INCREASE */}
                      <button
                        onClick={() =>
                          increaseQty(item.productId._id)
                        }
                        style={{
                          width: "40px",
                          height: "40px",
                          border: "none",
                          borderRadius: "5px",
                          fontSize: "20px",
                          cursor: "pointer"
                        }}
                      >
                        +
                      </button>

                      {/* REMOVE */}
                      <button
                        onClick={() =>
                          removeItem(item.productId._id)
                        }
                        style={{
                          padding: "10px 25px",
                          backgroundColor: "#ff2d55",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontWeight: "bold",
                          marginLeft: "10px"
                        }}
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              );
            })}

          </div>

          {/* RIGHT SIDE */}
          <div
            style={{
              flex: 1,
              background: "white",
              borderRadius: "20px",
              padding: "30px",
              minWidth: "300px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
          >

            <h2
              style={{
                marginBottom: "30px"
              }}
            >
              Price Breakdown
            </h2>

            {/* TOTAL */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px"
              }}
            >
              <span>Total MRP</span>
              <span>₹ {totalAmount}</span>
            </div>

            {/* DISCOUNT */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px"
              }}
            >
              <span>Discount</span>

              <span style={{ color: "green" }}>
                - ₹ {discount}
              </span>
            </div>

            {/* PLATFORM FEE */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px"
              }}
            >
              <span>Platform Fee</span>
              <span>₹ 20</span>
            </div>

            {/* SHIPPING */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px"
              }}
            >
              <span>Shipping</span>

              <span
                style={{
                  color: "green",
                  fontWeight: "bold"
                }}
              >
                FREE
              </span>
            </div>

            <hr />

            {/* FINAL */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "25px",
                marginBottom: "30px",
                fontSize: "28px",
                fontWeight: "bold"
              }}
            >
              <span>Total Amount</span>

              <span
                style={{
                  color: "green"
                }}
              >
                ₹ {finalAmount}
              </span>

            </div>

            {/* BUTTON */}
            <button
  onClick={() => navigate("/checkout")}
  style={{
    width: "100%",
    padding: "15px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "20px",
    cursor: "pointer"
  }}
>
  Checkout
</button>

          </div>

        </div>

      )}

    </div>
  );
};

export default Cart;