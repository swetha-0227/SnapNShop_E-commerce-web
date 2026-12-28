import React from "react";
import { Link } from "react-router-dom";
import { useApp } from '../context/AppContext';
import "./Electronics.css";

function Electronics() {
  const { state, addToCart } = useApp();
  const products = state.products.electronics || [];

  return (
    <section className="electronics">
      <h2>Best of Electronics</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.img} alt={product.name} onError={(e) => e.target.src = '/Images/placeholder.jpg'} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <small>{product.offer}</small>
            <Link to={`/electronics/${product.id}`} className="btn">Explore more</Link>
            <button className="btn" onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default React.memo(Electronics);
