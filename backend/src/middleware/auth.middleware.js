const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { User } = require('../models');
const { error } = require('../utils/apiResponse');

const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      return error(res, 'Authentication token is required', 401);
    }

    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findOne({ where: { id: decoded.sub, isActive: true } });

    if (!user) {
      return error(res, 'Authenticated user not found or inactive', 401);
    }

    req.user = user;
    return next();
  } catch (err) {
    return error(res, 'Invalid or expired authentication token', 401);
  }
};

module.exports = { authenticate };
