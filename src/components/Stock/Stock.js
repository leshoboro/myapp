// src/components/Stock/Stock.js
import React from 'react';
import './Stock.css';

const Stock = ({ products, lowStockAlerts }) => {
  return (
    <div className="stock">
      <h1>Stock Overview</h1>
      
      {lowStockAlerts.length > 0 && (
        <div className="alert alert-warning">
          <h2>Low Stock Alerts</h2>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Current Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {lowStockAlerts.map(product => (
                <tr key={product.id} className="low-stock-row">
                  <td>{product.name}</td>
                  <td>{product.quantity}</td>
                  <td className="low-stock">Low Stock - Please Reorder</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      <div className="table-container">
        <h2>Complete Stock Status</h2>
        {products.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Product</th>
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
                    ) : product.quantity <= 10 ? (
                      <span style={{color: '#ff9800'}}>Moderate Stock</span>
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

export default Stock;