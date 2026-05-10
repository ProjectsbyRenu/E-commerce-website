import { useState } from "react";
import "./AddProduct.css";
import Footer from "./Footer";

const AddProduct = () => {
  const [formData, setformData] = useState({
    productname: "",
    productprice: "",
    productdiscount: "",
    productcategory: "",
    productimage: null
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { id, value, files } = e.target;

    if (id === "productimage") {
      setformData({ ...formData, productimage: files[0] });
    } else {
      setformData({ ...formData, [id]: value });
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
try{

  let data = new FormData();

  data.append("productname", formData.productname)
  data.append("productprice", formData.productprice)
  data.append("productimage", formData.productimage)
  data.append("productdiscount", formData.productdiscount)
  data.append("productcategory", formData.productcategory)

  let res= await fetch("http://localhost:3001/product/addproduct",{
    method: "POST",
    body : data
  })
  
  let result = await res.json();
    if (result.success) {
        setMessage("Product added successfully ✅");
      } else {
        setMessage("Something went wrong ❌");
      }
}
catch(err){

      setMessage(err.message);

}

  };

  return (
    <>
      <div className="add-product-page">
        <form className="add-product-container" onSubmit={handleSubmit} >

          <div className="add-product-header">Create New Product</div>

          <div className="input-group">
            <input
              type="file"
              id="productimage"
              className="file-input"
              onChange={handleChange}
            />

          </div>

          <div className="row">
            <div className="input-group">
              <input
                type="text"
                id="productname"
                className="input-field"
                placeholder="Product Name"
                onChange={handleChange}
              />
              {/* <label htmlFor="username" className="label">
                Username
              </label> */}
            </div>

            <div className="input-group">
              <input
                type="number"
                id="productprice"
                className="input-field"
                placeholder="Product Price"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group">
            <input
              type="number"
              id="productdiscount"
              className="input-field"
              placeholder="Discount Price"
              onChange={handleChange}
            />
          </div>



          <div className="input-group">
            <select
              id="productcategory"
              className="input-field"
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="kids">Kids</option>
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Create New Product
          </button>

          {message && <p className="success-msg">{message}</p>}
        </form>
      </div>

      <Footer />
    </>
  );
};

export default AddProduct;