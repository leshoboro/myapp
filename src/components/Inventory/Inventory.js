// src/components/Inventory/Inventory.js
import React, { useState } from 'react';
import './Inventory.css';

const Inventory = ({ products, updateStock }) => {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [transactionType, setTransactionType] = useState('add');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedProduct || !quantity) return;
    
    updateStock(
      parseInt(selectedProduct), 
      parseInt(quantity), 
      transactionType
    );
    
    // Reset form
    setQuantity('');
  };

  return (
    <div className="inventory">
      <h1>Inventory Management</h1>
      
      <div className="form-container">
        <h2>Stock Transaction</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product</label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              required
            >
              <option value="">Select Product</option>
              {products.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} (Current: {product.quantity})
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Transaction Type</label>
            <select
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
              required
            >
              <option value="add">Add Stock</option>
              <option value="deduct">Deduct Stock</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              min="1"
            />
          </div>
          
          <button type="submit" className="btn btn-primary">
            Process Transaction
          </button>
        </form>
      </div>
      
      <div className="table-container">
        <h2>Current Inventory</h2>
        {products.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className={product.quantity <= 5 ? 'low-stock-row' : ''}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.quantity}</td>
                  <td>
                    {product.quantity <= 5 ? (
                      <span className="low-stock">Low Stock</span>
                    ) : (
                      <span className="in-stock">In Stock</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No products in inventory</p>
        )}
      </div>
    </div>
  );
};

export default Inventory;