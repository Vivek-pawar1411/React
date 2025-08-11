import React from 'react';
import '../Style/LeftNavbar.css';

const LeftNavbar = () => {
  const navItems = ['Cricket', 'Casino', 'Tennis', 'Soccer', 'Horse Racing', 'Lottery'];

  return (
    <div className="left-navbar">
      <h3 className="left-navbar-title">Sports</h3>
      <ul className="left-navbar-list">
        {navItems.map((item, index) => (
          <li key={index} className="left-navbar-item">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftNavbar;
