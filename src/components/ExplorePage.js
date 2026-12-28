
import React from "react";
import { useParams } from "react-router-dom";
import { useApp } from '../context/AppContext';
import "./ExplorePage.css";

function ExplorePage() {
  const { category } = useParams();
  const { state, addToCart } = useApp();
  const products = state.products[category] || [];

  return (
    <div className="category-page">
      <h2>{category ? category.toUpperCase() : 'ELECTRONICS'} Collection</h2>
      <div className="category-grid">
        {products.map((product) => (
          <div className="category-card" key={product.id}>
            <img src={product.img} alt={product.name} onError={(e) => e.target.src = '/Images/placeholder.jpg'} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button className="btn" onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExplorePage;