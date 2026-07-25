const { auditWebsite } = require('../services/auditService');

/**
 * Audit Controller handling POST /api/audit
 * Receives URL, invokes service layer, and returns JSON report.
 */
const runAudit = async (req, res, next) => {
  try {
    const { url } = req.body;
    const auditData = await auditWebsite(url);
    return res.status(200).json(auditData);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  runAudit
};
