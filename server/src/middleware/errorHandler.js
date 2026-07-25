/**
 * Centralized Error Handling Middleware.
 * Prevents raw stack traces from leaking to the client while returning user-friendly messages.
 */
const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error('[Audit API Error]:', err.stack || err.message || err);
  }

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  let userFriendlyMessage = err.message || 'An unexpected error occurred while analyzing the website.';
  
  if (userFriendlyMessage.includes('ECONNREFUSED') || userFriendlyMessage.includes('ENOTFOUND')) {
    userFriendlyMessage = 'Unable to connect to the target domain. Please verify that the domain exists and is online.';
  } else if (userFriendlyMessage.includes('ETIMEDOUT') || userFriendlyMessage.includes('timed out')) {
    userFriendlyMessage = 'The website took too long to respond. It may be offline or experiencing high traffic.';
  }

  res.status(statusCode).json({
    error: 'Audit Failed',
    message: userFriendlyMessage,
    timestamp: new Date().toISOString()
  });
};

module.exports = errorHandler;
