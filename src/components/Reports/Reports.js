// src/components/Reports/Reports.js
import React from 'react';
import './Reports.css';

const Reports = ({ products, sales, customers }) => {
  // Calculate various reports
  const totalRevenue = sales.reduce((total, sale) => total + sale.totalAmount, 0);
  const totalProducts = products.length;
  const totalCustomers = customers.length;
  const totalSales = sales.length;
  
  // Calculate monthly revenue
  const monthlyRevenue = {};
  sales.forEach(sale => {
    const date = new Date(sale.date);
    const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
    
    if (!monthlyRevenue[monthYear]) {
      monthlyRevenue[monthYear] = 0;
    }
    
    monthlyRevenue[monthYear] += sale.totalAmount;
  });
  
  // Top selling products
  const productSales = {};
  sales.forEach(sale => {
    sale.items.forEach(item => {
      if (!productSales[item.productId]) {
        productSales[item.productId] = 0;
      }
      productSales[item.productId] += item.quantity;
    });
  });
  
  const topProducts = Object.entries(productSales)
    .map(([productId, quantity]) => {
      const product = products.find(p => p.id === parseInt(productId));
      return {
        name: product ? product.name : 'Unknown',
        quantity: quantity
      };
    })
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  return (
    <div className="reports">
      <h1>Reports & Analytics</h1>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Products</h3>
          <p className="stat-value">{totalProducts}</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Customers</h3>
          <p className="stat-value">{totalCustomers}</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Sales</h3>
          <p className="stat-value">{totalSales}</p>
        </div>
      </div>
      
      <div className="report-section card">
        <div className="card-header">Top Selling Products</div>
        {topProducts.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Units Sold</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={index}>
                  <td>{product.name}</td>
                  <td>{product.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No sales data available</p>
        )}
      </div>
      
      <div className="report-section card">
        <div className="card-header">Monthly Revenue</div>
        {Object.keys(monthlyRevenue).length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(monthlyRevenue).map(([month, revenue]) => (
                <tr key={month}>
                  <td>{month}</td>
                  <td>${revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No revenue data available</p>
        )}
      </div>
    </div>
  );
};

export default Reports;