require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Route files
const auth = require('./routes/auth');
const transactions = require('./routes/transactions');
const categories = require('./routes/categories');

// Middleware
app.use(express.json());
app.use(cors());

// Mount routers
app.use('/api/auth', auth);
app.use('/api/transactions', transactions);
app.use('/api/categories', categories);
app.use('/api/budget', require('./routes/budget'));

// Basic Route
app.get('/', (req, res) => {
  res.send('Personal Finance Tracker API is running...');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Server Error' });
});

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
