import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './SearchResults.css';

function SearchResults() {
  const { getFilteredProducts, addToCart } = useApp();
  const results = getFilteredProducts();

  return (
    <div className="search-results">
      <h2>Search Results</h2>
      {results.length === 0 ? (
        <p>No products found matching your search.</p>
      ) : (
        <div className="results-grid">
          {results.map((product) => (
            <div className="result-card" key={product.id}>
              <img src={product.img} alt={product.name} onError={(e) => e.target.src = '/Images/placeholder.jpg'} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <div className="result-actions">
                <Link to={`/product/${product.id}`} state={{ product }}>
                  <button>View Details</button>
                </Link>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;