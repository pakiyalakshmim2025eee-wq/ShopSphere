
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  User,
  Heart
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="nav-logo">
        <Link to="/">ShopSphere</Link>
      </div>

      {/* Search Bar */}
      <div className="nav-search">
        <input
          type="text"
          placeholder="Search products..."
        />

        <button>
          <Search size={20} />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* Navigation Icons */}
      <div className="nav-icons">

        <button aria-label="Wishlist">
          <Heart size={22} />
        </button>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={23} />
          <span className="cart-count">
            {cartCount}
          </span>
        </Link>

        <Link to="/login">
          <User size={23} />
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;
