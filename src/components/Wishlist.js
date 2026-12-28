import React from 'react';
import { useApp } from '../context/AppContext';
import './Wishlist.css';

function Wishlist() {
  const { state, removeFromWishlist, addToCart } = useApp();

  return (
    <div className="wishlist">
      <h2>Your Wishlist</h2>
      {state.wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-items">
          {state.wishlist.map((item) => (
            <div className="wishlist-item" key={item.id}>
              <img src={item.img} alt={item.name} onError={(e) => e.target.src = '/Images/placeholder.jpg'} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <div className="wishlist-actions">
                  <button onClick={() => addToCart(item)}>Add to Cart</button>
                  <button className="remove-btn" onClick={() => removeFromWishlist(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;