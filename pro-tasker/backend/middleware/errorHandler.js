// Handle unexpected Express middleware errors
const errorHandler = (error, req, res, next) => {
  // Allow Express to finish an already-started response
  if (res.headersSent) {
    return next(error);
  }

  // Handle malformed JSON
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request body',
    });
  }

  // Handle oversized request bodies
  if (error.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      message: 'Request body is too large',
    });
  }

  // Avoid exposing internal error details
  console.error('Application error:', error.name);

  return res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred',
  });
};

export default errorHandler;