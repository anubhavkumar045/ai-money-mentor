require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`⚡ Page Pulse API Server running on port ${PORT}`);
  console.log(`🔗 Health check available at http://localhost:${PORT}/health`);
});
