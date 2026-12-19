import logger from '../config/logger.js';

const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;
  const errorCode = error.errorCode || 'INTERNAL_SERVER_ERROR';

  if (statusCode >= 500) {
    logger.error(
      {
        correlationId: req.id,
        error: error.message,
        stack: error.stack,
        method: req.method,
        url: req.originalUrl,
      },
      'Unhandled application error'
    );
  }

  const message =
    statusCode === 500
      ? 'Internal server error'
      : error.message;

  return res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message,
    },
  });
};

export default errorHandler;