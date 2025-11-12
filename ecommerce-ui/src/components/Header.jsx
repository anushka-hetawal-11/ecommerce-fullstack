import React from 'react';
import './Header.css';
import { FaShoppingCart, FaBell, FaUserCircle } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const cartItems = useSelector((state) => state.cart.items);
  const count = cartItems.reduce((s, it) => s + it.quantity, 0);
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left" onClick={() => navigate('/')}>
        <img src="https://www.shutterstock.com/image-illustration/vibrant-shopping-logo-featuring-elements-600nw-2514693367.jpg" alt="logo" className="logo-img" />
        <h1 className="logo">Shopify</h1>
      </div>

      <div className="header-right">
        <Link to="/cart" className="icon-wrap">
          <FaShoppingCart className="icon" title="Cart" />
          {count > 0 && <span className="badge">{count}</span>}
        </Link>

        <div className="icon-wrap">
          <FaBell className="icon" title="Notifications" />
        </div>

        <div className="icon-wrap profile-wrap">
          <Link to="/profile">
            <FaUserCircle className="icon" title="Profile" />
          </Link>
        </div>
      </div>
    </header>
  );
}
