import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
    <div>
        <ul className='nav'>
            <p className='heading'>Frontend</p>
            <li className="list">HOME</li>
            <li className="list">ABOUT</li>
            <li className="list">CONTACT</li>
            <li className="list">SERVICE</li>
        </ul>
    </div>
  )
}

export default Navbar