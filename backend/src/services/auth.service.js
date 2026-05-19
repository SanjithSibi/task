const { User } = require('../models');
const { signToken } = require('../utils/token');

const login = async ({ email, password }) => {
  const user = await User.scope('withPassword').findOne({ where: { email, isActive: true } });

  if (!user) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const token = signToken(user);
  const userJson = user.toJSON();
  delete userJson.passwordHash;

  return { token, user: userJson };
};

module.exports = { login };
