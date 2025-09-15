// src/components/HamburgerMenu/HamburgerMenu.js
import React, { useState } from 'react';
import './HamburgerMenu.css';

const HamburgerMenu = ({ activeModule, setActiveModule, lowStockCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  const modules = [
    { id: 'home', name: 'Dashboard' },
    { id: 'products', name: 'Products' },
    { id: 'customers', name: 'Customers' },
    { id: 'inventory', name: 'Inventory' },
    { id: 'sales', name: 'Sales' },
    { id: 'reports', name: 'Reports' },
    { id: 'stock', name: 'Stock Alerts', alert: lowStockCount > 0 }
  ];

  const handleMenuToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuItemClick = (moduleId) => {
    setActiveModule(moduleId);
    setIsOpen(false);
  };

  return (
    <div className="hamburger-menu">
      <button 
        className={`hamburger-button ${isOpen ? 'open' : ''}`}
        onClick={handleMenuToggle}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`menu-overlay ${isOpen ? 'open' : ''}`} onClick={handleMenuToggle}></div>

      <nav className={`menu-nav ${isOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h2>Wings Cafe Menu</h2>
        </div>
        <ul>
          {modules.map(module => (
            <li key={module.id}>
              <button 
                className={activeModule === module.id ? 'active' : ''}
                onClick={() => handleMenuItemClick(module.id)}
              >
                {module.name}
                {module.alert && <span className="nav-alert"></span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default HamburgerMenu;