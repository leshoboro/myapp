// src/components/NavBar/NavBar.js
import React from 'react';
import './NavBar.css';

const NavBar = ({ activeModule, setActiveModule, lowStockCount }) => {
  const modules = [
    { id: 'home', name: 'Dashboard' },
    { id: 'products', name: 'Products' },
    { id: 'customers', name: 'Customers' },
    { id: 'inventory', name: 'Inventory' },
    { id: 'sales', name: 'Sales' },
    { id: 'reports', name: 'Reports' },
    { id: 'stock', name: 'Stock Alerts', alert: lowStockCount > 0 }
  ];

  return (
    <nav className="navbar">
      <ul>
        {modules.map(module => (
          <li key={module.id}>
            <button 
              className={activeModule === module.id ? 'active' : ''}
              onClick={() => setActiveModule(module.id)}
            >
              {module.name}
              {module.alert && <span className="nav-alert"></span>}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;