import React, { useEffect, useState } from 'react';
import './Men.css'
import Footer from './Footer';
import { CartContext } from './CartContext';
import { useContext} from 'react';





const Men = () => {const [products,setproducts] = useState([])
    const { addToCart, cartItems} = useContext(CartContext);
    const [showAlert, setShowAlert] = useState(false);
   
    useEffect(() => {
        fetch("http://localhost:3000/product/category/men")
          .then((res) => res.json())
          .then((data) => setproducts(data.products))
        // if (data.success)
        //   {
        //     }
    
        // .catch((err)=>{
        //   console.log(err)
        // })
    
    
      }, [])

 const handleAddToCart = async (product) => {

  try {

    const response = await fetch(
      "http://localhost:3000/cart/addtocart",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        credentials: "include",

        body: JSON.stringify({
          productId: product._id
        })
      }
    );

    const data = await response.json();

    console.log(data);

  } catch (error) {

    console.log(error);
  }
};

  return (
    <>
      


     
      <div data-aos="fade-up"
        data-aos-anchor-placement="top-bottom">
     
      <div style={{ padding: '20px' }}>
        {/* Hero Section */}
       

        {/* Categories Section */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            marginTop: '30px',
          }}
        > 
          <a href='#jeans'>
           
          <img
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }} src='https://i.pinimg.com/236x/42/79/f1/4279f18509cb452609aeb9ed1290e279.jpg'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Jeans</label>
          </a>

         
          <a href='#jacket'>
          <img
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }} src='https://i.pinimg.com/236x/26/5a/7a/265a7add90f5682fc56ad7ccb656fd01.jpg'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Jacket</label>
          </a>

          
          <a href='#tshirts'>
          <img
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }} src='https://i.pinimg.com/236x/5c/70/a4/5c70a4926f0ea515a78b0c76639f91bc.jpg'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Men t-Shirts</label>
          </a>

          <a href='#shirts'>
          <img
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }} src='https://i.pinimg.com/236x/73/04/2d/73042de63f8b034dd254edfe9a62ab88.jpg'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Men Shirt</label>
          </a>

          <a href='#boots'>
          <img
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }} src='https://i.pinimg.com/236x/0e/be/b3/0ebeb3a6b859819e23a92a5f54c9f3b2.jpg'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Footwear</label>
          </a>
          <a href='#must'>
          <img
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }} src='https://i.pinimg.com/474x/d3/db/81/d3db8159e6405c0d75aed0c334787dfe.jpg'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Must have</label>
          </a>
        </div>
      </div>
      </div>
      <div data-aos="fade-up"
        data-aos-anchor-placement="center-bottom">
      
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: 'url("https://i.pinimg.com/736x/59/d3/25/59d3256f96d86022c542d053faa8740d.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
        }}
      />
      </div>

{/*     
      card */}


      {/* jeaNS */}
      
      <div style={{ textAlign: "center" }}><h1 id='jeans'>Men Jeans</h1></div>
     
      <div className="card-men-sec" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", padding: "20px" }}>
        {products.map((product) => {

  const isInCart = cartItems?.some(item => item._id === product._id);

  return (
         <div className="card" key={product._id}>
      <img
        src={`http://localhost:3000/images/${product.productimage}`}
        style={{ width: "18rem", height: "300px", objectFit: "cover" }}
        className="card-img-top"
        alt={product.productname}
      />
      <div className="card-body">
        <h5 className="card-title">{product.productname}</h5>
        <p className="card-text">{product.productprice}</p>
          
              <button
  onClick={() => handleAddToCart(product)}
  className="btn"
  style={{
    backgroundColor: isInCart ? "gray" : "#dc3545",
    color: "white",
    border: "none"
  }}
>
  {isInCart ? "Added" : "Add to Cart"}
</button>


            </div>
          </div>
        )
      })};
      </div>
          
           


        
      <Footer></Footer>
      

      </>
  );
};

export default Men;
