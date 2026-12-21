const taskService = require('../services/taskService');

async function createTask(req, res) {
  const task = await taskService.createTask(req.body, req.user.id);

  res.status(201).json({
    success: true,
    message: 'Task created',
    data: { task },
  });
}

async function getTasks(req, res) {
  const tasks = await taskService.getTasks(req.user.id);

  res.status(200).json({
    success: true,
    data: { tasks },
  });
}

async function getTask(req, res) {
  const task = await taskService.getTask(req.params.id, req.user.id);

  res.status(200).json({
    success: true,
    data: { task },
  });
}

async function updateTask(req, res) {
  const task = await taskService.updateTask(
    req.params.id,
    req.body,
    req.user.id,
  );

  res.status(200).json({
    success: true,
    message: 'Task updated',
    data: { task },
  });
}

async function deleteTask(req, res) {
  const task = await taskService.deleteTask(req.params.id, req.user.id);

  res.status(200).json({
    success: true,
    message: 'Task deleted',
    data: { task },
  });
}

module.exports = { createTask, deleteTask, getTask, getTasks, updateTask };
