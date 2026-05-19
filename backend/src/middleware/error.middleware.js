const { ValidationError, UniqueConstraintError, ForeignKeyConstraintError } = require('sequelize');
const { error } = require('../utils/apiResponse');

const notFound = (req, res) => error(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof UniqueConstraintError) {
    return error(res, 'Duplicate value found', 409, err.errors.map((item) => item.message));
  }

  if (err instanceof ValidationError) {
    return error(res, 'Validation failed', 422, err.errors.map((item) => item.message));
  }

  if (err instanceof ForeignKeyConstraintError) {
    return error(res, 'Related record does not exist', 400);
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? 'Internal server error' : err.message;

  return error(res, message, statusCode);
};

module.exports = { notFound, errorHandler };
