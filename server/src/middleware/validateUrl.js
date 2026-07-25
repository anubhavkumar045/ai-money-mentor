const { isValidUrlFormat } = require('../utils/urlHelper');

/**
 * Middleware validating input URL in audit request body.
 */
const validateUrlMiddleware = (req, res, next) => {
  const { url } = req.body;

  if (!url || typeof url !== 'string' || url.trim() === '') {
    return res.status(400).json({
      error: 'URL is required',
      message: 'Please provide a valid website URL to analyze.'
    });
  }

  if (!isValidUrlFormat(url)) {
    return res.status(400).json({
      error: 'Invalid URL Format',
      message: 'The URL provided appears invalid. Example valid format: https://example.com'
    });
  }

  next();
};

module.exports = validateUrlMiddleware;
