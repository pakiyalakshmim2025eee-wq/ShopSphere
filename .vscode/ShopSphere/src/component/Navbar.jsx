{/*import React from 'react'
import './Navbar.css'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
        <ul className='nav'>
            <p className='heading'>Frontend</p>
            <li className="list">
              <Link to="home">HOME</Link>
            </li>
            <li className="list">
               <Link to="about">ABOUT</Link>
            </li>
            <li className="list">
               <Link to="contact">CONTACT</Link>
            </li>
            <li className="list">
               <Link to="service">SERVICE</Link>
            </li>
            <li className="list">
              <Link to="state">State</Link>
            </li>
            <li className="list">
               <Link to="effect">Effect</Link>
            </li>
            <li className="list">
               <Link to="userdata">Fetch User</Link>
            </li>
            <li className="list">
               <Link to="props">Props</Link>
            </li>
            <li className="list">
               <Link to="reducer">Reducer</Link>
            </li>
             <li className="list">
               <Link to="user">User</Link>
            </li>
            <li className="list">
               <Link to="/">Login</Link>
            </li>
            <li className="list">
               <Link to="course">Course</Link>
            </li>
             <li className="list">
               <Link to="student">Student</Link>
            </li>

        </ul>
    </div>
  )
}

export default Navbar
*/}



import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiShoppingCart, FiSearch, FiMenu, FiX, FiUser } from 'react-icons/fi'
import { CartContext } from '../pages/CartContext'
import './Navbar.css'

const Navbar = () => {
  const { cart } = useContext(CartContext)
  const [menuOpen, setMenuOpen] = useState(false)

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <nav className="navbar">

      <div className="nav-logo">
        <Link to="/">
          Shop<span>Sphere</span>
        </Link>
      </div>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <a href="/#categories" onClick={() => setMenuOpen(false)}>Categories</a>
        <a href="/#products" onClick={() => setMenuOpen(false)}>Products</a>
        <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>

      <div className="nav-icons">

        <button className="nav-icon-btn" aria-label="Search">
          <FiSearch />
        </button>

        <button className="nav-icon-btn" aria-label="Account">
          <FiUser />
        </button>

        <Link to="/cart" className="cart-icon">
          <FiShoppingCart />
          <span className="cart-count">{cartCount}</span>
        </Link>

      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

    </nav>
  )
}

export default Navbar
