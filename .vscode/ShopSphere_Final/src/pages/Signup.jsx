
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  ShoppingBag
} from 'lucide-react';

import './Signup.css';

const Signup = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Account created successfully!');
    navigate('/login');
  };

  return (
    <div className="signup-page">

      <div className="signup-container">

        <div className="signup-logo">
          <ShoppingBag size={40} />
          <h1>ShopSphere</h1>
        </div>

        <h2>Create Account</h2>

        <p className="signup-description">
          Join ShopSphere and start shopping!
        </p>

        <form onSubmit={handleSignup}>

          <label>Full Name</label>
          <div className="signup-input">
            <User size={19} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="signup-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="signup-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>

          <label>Confirm Password</label>
          <div className="signup-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="signup-button">
            Create Account
          </button>

        </form>

        <p className="login-text">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>

      </div>

    </div>
  );
};

export default Signup;
