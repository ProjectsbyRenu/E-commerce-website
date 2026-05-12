import './Women.css';
import Footer from './Footer';
import 'aos/dist/aos.css';
import { CartContext } from './CartContext';
import { useContext, useState , useEffect} from 'react';
import AOS from 'aos';






const Women = () => {
   const [products,setproducts] = useState([])
    const { addToCart, cartItems} = useContext(CartContext);
    const [showAlert, setShowAlert] = useState(false);
   
    useEffect(() => {
        fetch("http://localhost:3000/product/category/women")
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
        data-aos-anchor-placement="center-bottom">
    
      <div style={{ padding: '20px' }}>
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
              }} src='https://levi.in/cdn/shop/collections/Jeans.jpg?v=1724060472'></img>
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
              }} src='https://levi.in/cdn/shop/collections/women_jacket.jpg?v=1724060568'></img>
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
              }} src='https://levi.in/cdn/shop/collections/womens_top.jpg?v=1710416531'></img>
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
              }} src='https://levi.in/cdn/shop/collections/women_t_shirt.jpg?v=1724060619'></img>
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
              }} src='https://levi.in/cdn/shop/collections/footwear_2_d2837be0-07ec-4084-af41-d9a6092623a6.jpg?v=1724060538'></img>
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
              }} src='https://levi.in/cdn/shop/collections/musthaves_b6a2eda7-fea1-43bd-ba45-1ea1f6db6597.jpg?v=1724060590'></img>
            <label style={{ padding: '10px', fontWeight: 'bold' }}>Must have</label>
          </a>

        </div>
      </div>
      </div>
      {/* Women Section */}
      
      <div data-aos="fade-up"
        data-aos-anchor-placement="center-bottom">
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: 'url("https://i.pinimg.com/736x/ac/b7/b3/acb7b323d89bec6e18e84b68590405b6.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
        }}
        />
      </div>

      {/* card */}


      {/* jeaNS */}
    
     
    
    
     
      <div style={{ textAlign: "center" }}><h1 id='jeans'>Women Jeans</h1></div>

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
      })}
        </div>

     

      <Footer />
    </>
  );
};

export default Women;