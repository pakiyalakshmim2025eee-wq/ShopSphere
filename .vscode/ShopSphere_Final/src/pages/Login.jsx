
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShoppingBag } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Please fill all the fields!');
      return;
    }

    alert('Login form submitted successfully!');
    navigate('/');
  };

  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-logo">
          <ShoppingBag size={40} />
          <h1>ShopSphere</h1>
        </div>

        <h2>Welcome Back!</h2>
        <p className="login-description">
          Login to continue shopping with us.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <div className="login-input">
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
          <div className="login-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

        </form>

        <p className="signup-text">
          Don't have an account?{' '}
          <Link to="/signup">Sign Up</Link>
        </p>

      </div>

    </div>
  );
};

export default Login;
