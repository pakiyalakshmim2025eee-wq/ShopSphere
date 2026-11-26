
import React from "react";
import "./ShopNavbar.css";

function ShopNavbar() {
  return (
    <nav className="shop-navbar">

      {/* Logo */}
      <div className="navbar-logo">
        <span className="logo-icon">🛍️</span>
        <h2>ShopSphere</h2>
      </div>

      {/* Navigation Links */}
      <div className="navbar-links">
        <a href="#">Dashboard</a>
        <a href="#">Products</a>
        <a href="#">Orders</a>
        <a href="#">Customers</a>
      </div>

      {/* Admin Profile */}
      <div className="navbar-profile">
        <span className="profile-icon">👤</span>
        <span>Admin</span>
      </div>

    </nav>
  );
}

export default ShopNavbar;
