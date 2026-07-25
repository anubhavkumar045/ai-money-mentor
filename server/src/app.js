const express = require('express');
const cors = require('cors');
const auditRoutes = require('./routes/auditRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Express Configuration & Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', auditRoutes);

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'Page Pulse API', timestamp: new Date() });
});

// Central Error Handling Middleware
app.use(errorHandler);

module.exports = app;
