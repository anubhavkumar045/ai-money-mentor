const express = require('express');
const router = express.Router();
const { runAudit } = require('../controllers/auditController');
const validateUrlMiddleware = require('../middleware/validateUrl');

/**
 * POST /api/audit
 * Analyzes target website and returns comprehensive health JSON report.
 */
router.post('/audit', validateUrlMiddleware, runAudit);

module.exports = router;
