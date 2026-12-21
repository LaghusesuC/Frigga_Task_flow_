const Task = require('../models/Task');
const httpError = require('../utils/httpError');

const taskFields = ['title', 'description', 'priority', 'status', 'dueDate'];

function selectTaskFields(fields) {
  return taskFields.reduce((selected, field) => {
    if (fields[field] !== undefined) {
      selected[field] = fields[field];
    }
    return selected;
  }, {});
}

async function findUserTask(taskId, userId) {
  const task = await Task.findOne({ _id: taskId, user: userId });

  if (!task) {
    throw httpError(404, 'Task not found');
  }

  return task;
}

async function createTask(fields, userId) {
  return Task.create({
    ...selectTaskFields(fields),
    user: userId,
  });
}

async function getTasks(userId) {
  return Task.find({ user: userId }).sort({ createdAt: -1 });
}

async function getTask(taskId, userId) {
  return findUserTask(taskId, userId);
}

async function updateTask(taskId, fields, userId) {
  const task = await findUserTask(taskId, userId);
  Object.assign(task, selectTaskFields(fields));
  await task.save();
  return task;
}

async function deleteTask(taskId, userId) {
  const task = await findUserTask(taskId, userId);
  await task.deleteOne();
  return task;
}

module.exports = {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask,
};
