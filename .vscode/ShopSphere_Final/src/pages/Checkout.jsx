
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {

  const {
    cartItems,
    totalPrice,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    alert('Your order has been placed successfully!');

    clearCart();

    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <ShoppingBag size={55} />

        <h2>Your cart is empty!</h2>

        <p>Please add products before checkout.</p>

        <Link to="/products">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <p className="checkout-description">
        Complete your details to place your order.
      </p>

      <div className="checkout-layout">

        {/* Delivery Form */}
        <form
          className="checkout-form"
          onSubmit={handleOrder}
        >

          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={customer.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={customer.phone}
            onChange={handleChange}
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            placeholder="Enter your full address"
            value={customer.address}
            onChange={handleChange}
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            placeholder="Enter your city"
            value={customer.city}
            onChange={handleChange}
            required
          />

          <label>PIN Code</label>
          <input
            type="text"
            name="pincode"
            placeholder="Enter PIN code"
            value={customer.pincode}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Place Order - ₹{totalPrice}
          </button>

        </form>

        {/* Order Summary */}
        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div
              className="checkout-item"
              key={item.id}
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>
                ₹{item.price * item.quantity}
              </strong>
            </div>
          ))}

          <hr />

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{totalPrice}</strong>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;
