const express = require('express');
const authController = require('../controllers/authController');
const { requireAuth } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  validateLogin,
  validateRegistration,
} = require('../validators/authValidators');

const router = express.Router();

router.post(
  '/register',
  validateRequest(validateRegistration),
  authController.register,
);
router.post('/login', validateRequest(validateLogin), authController.login);
router.get('/me', requireAuth, authController.getCurrentUser);

module.exports = router;
