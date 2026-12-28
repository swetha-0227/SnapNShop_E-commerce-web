import React from "react";
import { useParams, useLocation } from "react-router-dom";
import { useApp } from '../context/AppContext';
import "./ProductPage.css";

function ProductPage() {
  const { id } = useParams();
  const location = useLocation();
  const { state, addToCart } = useApp();

  // Try to get product from state first, then from products data
  let product = location.state?.product;
  if (!product) {
    const allProducts = Object.values(state.products).flat();
    product = allProducts.find(p => p.id === parseInt(id));
  }

  if (!product) {
    return (
      <div className="product-page">
        <h2>Product not found!</h2>
        <p>The product you're looking for doesn't exist.</p>
        <a href="/">Go back to Home</a>
      </div>
    );
  }

  return (
    <div className="product-page">
      <img src={product.img} alt={product.name} onError={(e) => e.target.src = '/Images/placeholder.jpg'} />
      <div className="product-details">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>₹{product.price}</h3>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductPage;
