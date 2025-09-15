// src/components/Customers/Customers.js
import React, { useState } from 'react';
import './Customers.css';

const Customers = ({ customers, addCustomer, updateCustomer, deleteCustomer }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentCustomer, setCurrentCustomer] = useState({});
  const [showForm, setShowForm] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      updateCustomer(currentCustomer.id, currentCustomer);
    } else {
      addCustomer(currentCustomer);
    }
    
    // Reset form
    setCurrentCustomer({});
    setIsEditing(false);
    setShowForm(false);
  };
  
  const handleEdit = (customer) => {
    setCurrentCustomer(customer);
    setIsEditing(true);
    setShowForm(true);
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentCustomer({
      ...currentCustomer,
      [name]: value
    });
  };
  
  return (
    <div className="customers">
      <div className="module-header">
        <h1>Customer Management</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add New Customer'}
        </button>
      </div>
      
      {showForm && (
        <div className="form-container">
          <h2>{isEditing ? 'Edit Customer' : 'Add New Customer'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                name="name"
                value={currentCustomer.name || ''}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={currentCustomer.email || ''}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={currentCustomer.phone || ''}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                value={currentCustomer.address || ''}
                onChange={handleInputChange}
              />
            </div>
            
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update Customer' : 'Add Customer'}
            </button>
          </form>
        </div>
      )}
      
      <div className="table-container">
        <h2>Customer List</h2>
        {customers.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(customer => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.address || 'N/A'}</td>
                  <td>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleEdit(customer)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this customer?')) {
                          deleteCustomer(customer.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No customers found. Add your first customer!</p>
        )}
      </div>
    </div>
  );
};

export default Customers;