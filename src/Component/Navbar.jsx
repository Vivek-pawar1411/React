import React from 'react'
import '../Style/NavbarStyle.css'


const Navbar = () => {
  return (
    <div className='navbar'>
      <ul className='navbar-list'>
        <li className='navbar-item'>Home</li>
        <li className='navbar-item'>Tennis</li>
        <li className='navbar-item'>Soccer</li>
        <li className='navbar-item'>Lottery</li>
        <li className='navbar-item'>Cricket</li>
        <li className='navbar-item'>Live Casino</li>
        <li className='navbar-item'>Contact Us</li>
      </ul>
    </div>
  )
}

export default Navbar;
