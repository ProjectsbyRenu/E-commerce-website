import React from 'react'
import './Kids.css'
import Footer from './Footer'
import { CartContext } from './CartContext';
import { useContext,useState, useEffect} from 'react';



const Kids = () => {const [products,setproducts] = useState([])
    const { addToCart, cartItems} = useContext(CartContext);
    const [showAlert, setShowAlert] = useState(false);
   
    useEffect(() => {
        fetch("http://localhost:3000/product/category/kids")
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
            <div className='kids'>
            <div className='kidswintwinter'>
                    <a href='#winter'> <img src='https://static.hopscotch.in/fstatic/product/202412/e79f7b02-3f39-4899-844e-712d518b2a6a_full.jpg?version=1733911502211&tr=f-webp,w-480,c-at_max,dpr-2,n-medium'></img></a>
                </div>
                <div className='party'>
                    <a href='#party'><img src='https://static.hopscotch.in/fstatic/product/202412/85208fd1-0412-43b1-98a2-1f8f554c63c0_full.jpg?version=1734155698190&tr=f-webp,w-480,c-at_max,dpr-2,n-medium'></img></a> 
                </div>
                <div className='winter'>
                  <a href='#combo'><img src='https://static.hopscotch.in/fstatic/product/202412/8883b423-af5b-400e-b822-d6449071de77_full.gif?version=1733215324446&tr=f-webp,w-480,c-at_max,dpr-2,n-medium'></img></a>
                </div>
                <div className='chillready'>
                    <div className='chill1'>
                  
                    <img src='https://static.hopscotch.in/fstatic/product/202412/1b033769-2190-4b7b-9702-4afcc66e0821_full.jpg?version=1734004701222&tr=f-webp,w-480,c-at_max,dpr-2,n-medium'>
                        </img>
                        <h3>Chill-Ready Trends</h3>
                    </div>
                </div>
            </div>
            <div className='kidsvc'>
                <img src='https://static.hopscotch.in/fstatic/product/202412/96d1d762-b787-45ab-bfb6-c6f2083df72a_full.gif?version=1733404794872&tr=f-webp,w-480,c-at_max,dpr-2,n-medium'></img>

            </div>

            <div className='Winter-cl'>
               <h1 id="winter">Winter clothes</h1>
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
        <p className="card-text">{product.price}</p>
          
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

            </div>


            
            <Footer></Footer>
        </>
  )
}

export default Kids