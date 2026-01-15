require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');

const problemRoutes = require('./routes/problemRoutes');
const executeRoutes = require('./routes/executeRoutes');
const aiFeaturesRoutes = require('./routes/aiFeaturesRoutes');
const achieveRoutes = require('./routes/achieveRoutes');

// Initialize App
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(helmet()); // Security headers
app.use(cors({ origin: "http://localhost:3000", credentials: true })); // Allow frontend access
app.use(morgan('dev')); // Logger
app.use(express.json()); // Parse JSON bodies

// Database Connection (Phase 5)
// const connectDB = require('./config/db');
// connectDB(); // Uncomment when Mongo URI is ready

// Routes (Placeholder)
app.get('/', (req, res) => {
  res.json({ 
    status: 'active', 
    service: 'AlgoMaster Backend', 
    version: '1.0.0' 
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

// MOVED ROUTES HERE (After middleware so req.body works)
app.use('/api/problems', problemRoutes);
app.use('/api/execute', executeRoutes);
app.use('/api/ai-features', aiFeaturesRoutes); // The new AI route
app.use('/api/achievements', achieveRoutes); // Alias for AI features
// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});