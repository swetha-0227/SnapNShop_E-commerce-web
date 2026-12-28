
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Header.css';

function Header() {
  const { state } = useApp();
  const cartCount = state.cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <h1><Link to="/">E-Commerce Store</Link></h1>
      <nav>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/electronics" className="nav-link">Products</Link>
        <Link to="/cart" className="nav-link">Cart ({cartCount})</Link>
        <Link to="/wishlist" className="nav-link">Wishlist ({state.wishlist.length})</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>
    </header>
  );
}

export default React.memo(Header);