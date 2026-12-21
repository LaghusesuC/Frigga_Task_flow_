const authService = require('../services/authService');

async function register(req, res) {
  const result = await authService.register(req.body);

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: result,
  });
}

async function login(req, res) {
  const result = await authService.login(req.body);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result,
  });
}

async function getCurrentUser(req, res) {
  const user = await authService.getCurrentUser(req.user.id);

  res.status(200).json({
    success: true,
    data: { user },
  });
}

module.exports = { getCurrentUser, login, register };
