const authService = require('../services/auth.service');
const { success } = require('../utils/apiResponse');

const login = async (req, res, next) => {
  try {
    const data = await authService.login(req.body);
    return success(res, 'Login successful', data);
  } catch (err) {
    return next(err);
  }
};

module.exports = { login };
