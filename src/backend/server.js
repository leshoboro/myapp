// backend/server.js
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Mock database (replace with real database like MongoDB/MySQL)
let inventory = [
  { id: 1, name: 'Laptop', category: 'Electronics', quantity: 15, price: 999.99 },
  { id: 2, name: 'Desk Chair', category: 'Furniture', quantity: 8, price: 199.99 },
  { id: 3, name: 'Wireless Mouse', category: 'Electronics', quantity: 0, price: 29.99 },
];

// Routes
// GET all inventory
app.get('/api/inventory', (req, res) => {
  res.json(inventory);
});

// POST import inventory from CSV
app.post('/api/inventory/import', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', () => {
      // Process the CSV data and add to inventory
      results.forEach((item, index) => {
        inventory.push({
          id: inventory.length + index + 1,
          name: item.ProductName,
          category: item.Category,
          quantity: parseInt(item.Quantity),
          price: parseFloat(item.Price)
        });
      });

      // Clean up uploaded file
      fs.unlinkSync(req.file.path);

      res.json({ message: 'File imported successfully', count: results.length });
    });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});