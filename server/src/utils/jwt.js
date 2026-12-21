const jwt = require('jsonwebtoken');

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret === 'your_secure_random_secret') {
    throw new Error('JWT_SECRET is not configured');
  }

  return secret;
}

function signAccessToken(userId) {
  return jwt.sign({ sub: userId }, getJwtSecret(), { expiresIn: '1d' });
}

function verifyAccessToken(token) {
  return jwt.verify(token, getJwtSecret());
}

module.exports = { getJwtSecret, signAccessToken, verifyAccessToken };
