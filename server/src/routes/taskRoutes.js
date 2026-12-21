const express = require('express');
const taskController = require('../controllers/taskController');
const { requireAuth } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  validateCreateTask,
  validateTaskId,
  validateUpdateTask,
} = require('../validators/taskValidators');

const router = express.Router();

router.use(requireAuth);
router.post('/', validateRequest(validateCreateTask), taskController.createTask);
router.get('/', taskController.getTasks);
router.get(
  '/:id',
  validateRequest(validateTaskId),
  taskController.getTask,
);
router.put(
  '/:id',
  validateRequest(validateTaskId),
  validateRequest(validateUpdateTask),
  taskController.updateTask,
);
router.delete(
  '/:id',
  validateRequest(validateTaskId),
  taskController.deleteTask,
);

module.exports = router;
