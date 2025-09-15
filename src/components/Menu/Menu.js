// src/components/Menu/Menu.js
import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [menuItems, setMenuItems] = useState({
    wings: [
      { id: 1, name: 'Buffalo Wings', description: 'Sticky buffalo winner', price: 89.99, active: true, category: 'wings' },
      { id: 2, name: 'BBCa Wings', description: 'Sweet BBCa source', price: 89.99, active: true, category: 'wings' },
      { id: 3, name: 'Garlic Parmesan Wings', description: 'Garlic and Parmesan', price: 89.99, active: true, category: 'wings' },
      { id: 4, name: 'Plain Wings', description: 'No source', price: 79.99, active: true, category: 'wings' }
    ],
    sides: [
      { id: 5, name: 'French Fries', description: 'Clancy goulter hair', price: 29.99, active: true, category: 'sides' },
      { id: 6, name: 'Onion Rings', description: 'Crispy onion rings', price: 35.99, active: true, category: 'sides' },
      { id: 7, name: 'Celery Sticks', description: 'Fresh celery sticks', price: 19.99, active: true, category: 'sides' },
      { id: 8, name: 'Carrot Sticks', description: 'Fresh carrot sticks', price: 19.99, active: true, category: 'sides' }
    ]
  });

  const toggleActive = (category, id) => {
    setMenuItems(prev => ({
      ...prev,
      [category]: prev[category].map(item =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    }));
  };

  const deleteItem = (category, id) => {
    setMenuItems(prev => ({
      ...prev,
      [category]: prev[category].filter(item => item.id !== id)
    }));
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>Wing Cafe Inventory</h1>
        <h2>Menu Management</h2>
      </div>

      {/* Wings Section */}
      <div className="menu-section">
        <h3 className="section-title">Wings</h3>
        <div className="menu-items">
          {menuItems.wings.map(item => (
            <div key={item.id} className="menu-item">
              <div className="item-header">
                <h4 className="item-name">{item.name}</h4>
                <span className="item-price">R{item.price.toFixed(2)}</span>
              </div>
              <p className="item-description">{item.description}</p>
              <div className="item-actions">
                <div className="active-status">
                  <span className={`status ${item.active ? 'active' : 'inactive'}`}>
                    {item.active ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    className="toggle-btn"
                    onClick={() => toggleActive('wings', item.id)}
                  >
                    {item.active ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
                <div className="action-buttons">
                  <button className="edit-btn">Edit</button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteItem('wings', item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sides Section */}
      <div className="menu-section">
        <h3 className="section-title">Sides</h3>
        <div className="menu-items">
          {menuItems.sides.map(item => (
            <div key={item.id} className="menu-item">
              <div className="item-header">
                <h4 className="item-name">{item.name}</h4>
                <span className="item-price">R{item.price.toFixed(2)}</span>
              </div>
              <p className="item-description">{item.description}</p>
              <div className="item-actions">
                <div className="active-status">
                  <span className={`status ${item.active ? 'active' : 'inactive'}`}>
                    {item.active ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    className="toggle-btn"
                    onClick={() => toggleActive('sides', item.id)}
                  >
                    {item.active ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
                <div className="action-buttons">
                  <button className="edit-btn">Edit</button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteItem('sides', item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Item Button */}
      <div className="add-item-section">
        <button className="add-item-btn">+ Add New Menu Item</button>
      </div>
    </div>
  );
};

export default Menu;