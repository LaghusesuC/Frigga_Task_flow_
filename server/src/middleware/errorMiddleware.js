const databaseErrorNames = new Set([
  'MongoNetworkError',
  'MongoServerSelectionError',
  'MongooseServerSelectionError',
]);

function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
}

function errorHandler(error, _req, res, _next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request body',
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A record with that unique value already exists',
    });
  }

  if (
    error.code === 'MONGODB_URI_MISSING' ||
    databaseErrorNames.has(error.name)
  ) {
    return res.status(503).json({
      success: false,
      message: 'Database unavailable',
    });
  }

  const requestedStatus = Number(error.statusCode || error.status);
  const statusCode =
    error.name === 'ValidationError' || error.name === 'CastError'
      ? 400
      : Number.isInteger(requestedStatus) &&
          requestedStatus >= 400 &&
          requestedStatus < 500
        ? requestedStatus
        : 500;

  if (statusCode === 500) {
    console.error(`Request failed: ${error.name || 'Error'}`);
  }

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? 'Internal server error'
        : error.message || 'Request failed',
  });
}

module.exports = { errorHandler, notFound };
