const path = require('path');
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

// Serve Static Frontend Assets (Production & Render Deployment)
const clientDistPath = path.join(__dirname, '../../client/dist');
app.use(express.static(clientDistPath));

// SPA Fallback: Return index.html for non-API route requests
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(clientDistPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(200).send('<h1>Page Pulse API is active.</h1><p>Frontend is building or running separately.</p>');
    }
  });
});

// Central Error Handling Middleware
app.use(errorHandler);

module.exports = app;
