// src/components/Home/Home.js
import React from 'react';
import './Home.css'; // Make sure this import is correct

const Home = ({ lowStockAlerts, sales, products }) => {
  const totalProducts = products.length;
  const totalSales = sales.length;
  const totalRevenue = sales.reduce((total, sale) => total + sale.totalAmount, 0);
  
  return (
    <div className="home">
      <h1>Wings Cafe Dashboard</h1>
      <p>Welcome to your stock inventory management system</p>
      
      {lowStockAlerts.length > 0 && (
        <div className="alert alert-warning">
          <strong>Low Stock Alert:</strong> {lowStockAlerts.length} product(s) are running low on stock.
        </div>
      )}
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Total Products</h3>
          <p className="stat-value">{totalProducts}</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Sales</h3>
          <p className="stat-value">{totalSales}</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="dashboard-card">
          <h3>Low Stock Items</h3>
          <p className="stat-value" style={{color: lowStockAlerts.length > 0 ? '#f44336' : '#4CAF50'}}>
            {lowStockAlerts.length}
          </p>
        </div>
      </div>
      
      <div className="recent-activity card">
        <div className="card-header">Recent Sales</div>
        {sales.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Sale ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {sales.slice(-5).reverse().map(sale => (
                <tr key={sale.id}>
                  <td>#{sale.id.toString().slice(-4)}</td>
                  <td>{sale.customerName}</td>
                  <td>${sale.totalAmount.toFixed(2)}</td>
                  <td>{new Date(sale.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No recent sales</p>
        )}
      </div>
    </div>
  );
};

export default Home;