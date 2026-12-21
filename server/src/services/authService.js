const bcrypt = require('bcryptjs');
const User = require('../models/User');
const httpError = require('../utils/httpError');
const { getJwtSecret, signAccessToken } = require('../utils/jwt');

async function register({ name, email, password }) {
  getJwtSecret();

  const user = await User.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  });

  return {
    user,
    token: signAccessToken(user._id.toString()),
  };
}

async function login({ email, password }) {
  getJwtSecret();

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
    '+password',
  );

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw httpError(401, 'Invalid email or password');
  }

  return {
    user,
    token: signAccessToken(user._id.toString()),
  };
}

async function getCurrentUser(userId) {
  const user = await User.findById(userId);

  if (!user) {
    throw httpError(401, 'User account is no longer available');
  }

  return user;
}

module.exports = { getCurrentUser, login, register };
