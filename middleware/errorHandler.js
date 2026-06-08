const errorHandler = (err, req, res, next) => {
  console.error('Unhandled error:', err.message);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error.';
  let details = err.details;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    details = Object.values(err.errors).map((item) => item.message);
    message = 'Validation failed.';
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = 'A user with this email already exists.';
  }

  const response = { success: false, message };

  if (details) {
    response.errors = details;
  }

  if (process.env.NODE_ENV === 'development' && err.stack) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
