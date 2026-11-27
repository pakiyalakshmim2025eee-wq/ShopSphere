
import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMail
} from 'react-icons/fi'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Shop<span>Sphere.</span></h2>
          <p>
            Your one-stop destination for
            everything you love. Discover
            quality products at amazing prices.
          </p>

          <div className="social-icons">
            <FiInstagram />
            <FiFacebook />
            <FiTwitter />
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/login">My Account</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Service</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">About Us</Link>
          <a href="#shipping">Shipping Policy</a>
          <a href="#returns">Return Policy</a>
        </div>

        <div className="footer-contact">
          <h3>Stay Connected</h3>
          <p><FiMail /> support@shopsphere.com</p>
          <p>Get the latest offers and updates!</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopSphere. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer
