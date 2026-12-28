/* eslint-disable unicode-bom */
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useApp } from '../context/AppContext';
import "./CategoryPage.css";

function CategoryPage() {
  const { categoryId } = useParams();
  const { state } = useApp();
  const brands = state.products[categoryId] || [];

  return (
    <div className="category-page">
      <h2>{categoryId.replace("-", " ").toUpperCase()} Brands</h2>
      <div className="brand-grid">
        {brands.map((brand) => (
          <div className="brand-card" key={brand.id}>
            <img src={brand.img} alt={brand.name} onError={(e) => e.target.src = "/Images/placeholder.jpg"} />
            <h3>{brand.name}</h3>
            <p>₹{brand.price}</p>
            <Link to={`/product/${brand.id}`} state={{ product: brand }}>
              <button>View Product</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;