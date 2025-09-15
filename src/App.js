// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import NavBar from './components/NavBar/NavBar';
import HamburgerMenu from './components/HamburgerMenu/HamburgerMenu'; // Make sure this import is correct
import Home from './components/Home/Home';
import Products from './components/Products/Products';
import Customers from './components/Customers/Customers';
import Inventory from './components/Inventory/Inventory';
import Sales from './components/Sales/Sales';
import Reports from './components/Reports/Reports';
import Stock from './components/Stock/Stock';
import './App.css';

function App() {
  const [activeModule, setActiveModule] = useState('home');
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [sales, setSales] = useState([]);
  const [lowStockAlerts, setLowStockAlerts] = useState([]);

  // Load data from localStorage on initial render
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem('products')) || [];
    const savedCustomers = JSON.parse(localStorage.getItem('customers')) || [];
    const savedSales = JSON.parse(localStorage.getItem('sales')) || [];
    
    setProducts(savedProducts);
    setCustomers(savedCustomers);
    setSales(savedSales);
    
    // Check for low stock
    checkLowStock(savedProducts);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('customers', JSON.stringify(customers));
    localStorage.setItem('sales', JSON.stringify(sales));
    
    // Check for low stock whenever products change
    checkLowStock(products);
  }, [products, customers, sales]);

  const checkLowStock = (productsList) => {
    const alerts = productsList.filter(product => product.quantity <= 5);
    setLowStockAlerts(alerts);
  };

  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      ...product
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(product => 
      product.id === id ? {...updatedProduct, id} : product
    ));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const updateStock = (id, quantityChange, transactionType) => {
    setProducts(products.map(product => {
      if (product.id === id) {
        const newQuantity = transactionType === 'add' 
          ? product.quantity + quantityChange 
          : product.quantity - quantityChange;
        
        return {
          ...product,
          quantity: newQuantity
        };
      }
      return product;
    }));
  };

  const addCustomer = (customer) => {
    const newCustomer = {
      id: Date.now(),
      ...customer
    };
    setCustomers([...customers, newCustomer]);
  };

  const updateCustomer = (id, updatedCustomer) => {
    setCustomers(customers.map(customer => 
      customer.id === id ? {...updatedCustomer, id} : customer
    ));
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter(customer => customer.id !== id));
  };

  const recordSale = (sale) => {
    const newSale = {
      id: Date.now(),
      ...sale,
      date: new Date().toISOString()
    };
    setSales([...sales, newSale]);
    
    // Update stock levels
    sale.items.forEach(item => {
      updateStock(item.productId, item.quantity, 'deduct');
    });
  };

  // Define renderModule function before it's used
  const renderModule = () => {
    switch(activeModule) {
      case 'home':
        return <Home lowStockAlerts={lowStockAlerts} sales={sales} products={products} />;
      case 'products':
        return <Products 
          products={products} 
          addProduct={addProduct} 
          updateProduct={updateProduct} 
          deleteProduct={deleteProduct} 
        />;
      case 'customers':
        return <Customers 
          customers={customers} 
          addCustomer={addCustomer}
          updateCustomer={updateCustomer}
          deleteCustomer={deleteCustomer}
        />;
      case 'inventory':
        return <Inventory products={products} updateStock={updateStock} />;
      case 'sales':
        return <Sales 
          products={products} 
          customers={customers} 
          recordSale={recordSale} 
          sales={sales} 
        />;
      case 'reports':
        return <Reports products={products} sales={sales} customers={customers} />;
      case 'stock':
        return <Stock products={products} lowStockAlerts={lowStockAlerts} />;
      default:
        return <Home lowStockAlerts={lowStockAlerts} sales={sales} products={products} />;
    }
  };

  return (
    <div className="App">
      <Header />
      <HamburgerMenu 
        activeModule={activeModule} 
        setActiveModule={setActiveModule} 
        lowStockCount={lowStockAlerts.length} 
      />
      <div className="main-container">
        <NavBar activeModule={activeModule} setActiveModule={setActiveModule} lowStockCount={lowStockAlerts.length} />
        <div className="content">
          {renderModule()}
        </div>
      </div>
    </div>
  );
}

export default App;