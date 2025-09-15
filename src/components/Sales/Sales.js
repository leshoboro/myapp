// src/components/Sales/Sales.js
import React, { useState } from 'react';
import './Sales.css';

const Sales = ({ products, customers, recordSale, sales }) => {
  const [saleItems, setSaleItems] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  const addItemToSale = () => {
    if (!selectedProduct || quantity < 1) return;
    
    const product = products.find(p => p.id === parseInt(selectedProduct));
    if (!product) return;
    
    // Check if there's enough stock
    if (product.quantity < quantity) {
      alert(`Not enough stock! Only ${product.quantity} available.`);
      return;
    }
    
    const existingItemIndex = saleItems.findIndex(
      item => item.productId === parseInt(selectedProduct)
    );
    
    if (existingItemIndex >= 0) {
      // Update quantity if product already in sale
      const updatedItems = [...saleItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setSaleItems(updatedItems);
    } else {
      // Add new item to sale
      setSaleItems([
        ...saleItems,
        {
          productId: product.id,
          productName: product.name,
          price: product.price,
          quantity: quantity
        }
      ]);
    }
    
    // Reset product selection
    setSelectedProduct('');
    setQuantity(1);
  };

  const removeItemFromSale = (productId) => {
    setSaleItems(saleItems.filter(item => item.productId !== productId));
  };

  const getTotalAmount = () => {
    return saleItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const processSale = () => {
    if (saleItems.length === 0 || !selectedCustomer) {
      alert('Please select a customer and add items to the sale.');
      return;
    }
    
    const customer = customers.find(c => c.id === parseInt(selectedCustomer));
    if (!customer) return;
    
    recordSale({
      customerId: customer.id,
      customerName: customer.name,
      items: saleItems,
      totalAmount: getTotalAmount()
    });
    
    // Reset form
    setSaleItems([]);
    setSelectedCustomer('');
    alert('Sale recorded successfully!');
  };

  return (
    <div className="sales">
      <h1>Sales Management</h1>
      
      <div className="sales-container">
        <div className="form-container">
          <h2>New Sale</h2>
          
          <div className="form-group">
            <label>Customer</label>
            <select
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              required
            >
              <option value="">Select Customer</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="sale-item-form">
            <div className="form-group">
              <label>Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
              >
                <option value="">Select Product</option>
                {products.filter(p => p.quantity > 0).map(product => (
                  <option key={product.id} value={product.id}>
                    {product.name} (${product.price}, Stock: {product.quantity})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                min="1"
              />
            </div>
            
            <button 
              type="button" 
              className="btn btn-primary"
              onClick={addItemToSale}
            >
              Add Item
            </button>
          </div>
          
          {saleItems.length > 0 && (
            <div className="sale-items">
              <h3>Sale Items</h3>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {saleItems.map(item => (
                    <tr key={item.productId}>
                      <td>{item.productName}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>{item.quantity}</td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button 
                          className="btn btn-danger"
                          onClick={() => removeItemFromSale(item.productId)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="3" style={{textAlign: 'right', fontWeight: 'bold'}}>Total:</td>
                    <td colSpan="2" style={{fontWeight: 'bold'}}>
                      ${getTotalAmount().toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
              
              <button 
                className="btn btn-primary"
                onClick={processSale}
                disabled={!selectedCustomer}
              >
                Process Sale
              </button>
            </div>
          )}
        </div>
        
        <div className="table-container">
          <h2>Sales History</h2>
          {sales.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Sale ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {sales.slice().reverse().map(sale => (
                  <tr key={sale.id}>
                    <td>#{sale.id.toString().slice(-4)}</td>
                    <td>{sale.customerName}</td>
                    <td>
                      {sale.items.map(item => (
                        <div key={item.productId}>
                          {item.productName} (x{item.quantity})
                        </div>
                      ))}
                    </td>
                    <td>${sale.totalAmount.toFixed(2)}</td>
                    <td>{new Date(sale.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No sales recorded yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sales;