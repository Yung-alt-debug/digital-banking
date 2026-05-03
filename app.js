require('dotenv').config();

const express = require('express');

const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const customerRoutes = require('./routes/customerRoutes');
const accountRoutes = require('./routes/accountRoutes');

const app = express(); 
app.use(express.json());

// Connect to MongoDB
require('./config/database')();


// Use routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/customers', require('./routes/customerRoutes'));
app.use('/api/accounts', require('./routes/accountRoutes'));

app.listen(process.env.PORT, () => {
    console.log(`server running on port ${process.env.PORT}`);
});
