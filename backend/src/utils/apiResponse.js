const success = (res, message, data = null, statusCode = 200, meta = null) => {
  const payload = { success: true, message, data };

  if (meta) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
};

const error = (res, message, statusCode = 500, details = null) => {
  const payload = { success: false, message };

  if (details) {
    payload.details = details;
  }

  return res.status(statusCode).json(payload);
};

module.exports = { success, error };
