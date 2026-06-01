export function notFound(_request, response, next) {
  const error = new Error('Route not found');
  error.statusCode = 404;
  next(error);
}

export function errorHandler(error, _request, response, _next) {
  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) {
    console.error(error);
  }

  const message = statusCode >= 500 ? 'Unable to create account right now. Please try again later.' : (error.message || 'Internal server error');

  response.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== 'production' && { stack: error.stack }),
  });
}
