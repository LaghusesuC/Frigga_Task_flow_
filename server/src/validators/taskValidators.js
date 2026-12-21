const allowedFields = new Set([
  'title',
  'description',
  'priority',
  'status',
  'dueDate',
]);
const priorities = new Set(['Low', 'Medium', 'High']);
const statuses = new Set(['Pending', 'In Progress', 'Completed']);

function validateTaskId({ params }) {
  if (!/^[a-f\d]{24}$/i.test(params.id)) {
    return 'Invalid task ID';
  }
}

function validateTaskFields({ body = {} }, partial) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object';
  }

  const fields = Object.keys(body);
  const unsupportedField = fields.find((field) => !allowedFields.has(field));

  if (unsupportedField) {
    return `Unsupported task field: ${unsupportedField}`;
  }

  if (partial && fields.length === 0) {
    return 'At least one task field is required';
  }

  if (
    (!partial || body.title !== undefined) &&
    (typeof body.title !== 'string' || !body.title.trim())
  ) {
    return 'Task title is required';
  }

  if (typeof body.title === 'string' && body.title.trim().length > 200) {
    return 'Task title must be 200 characters or fewer';
  }

  if (body.description !== undefined && typeof body.description !== 'string') {
    return 'Task description must be a string';
  }

  if (body.priority !== undefined && !priorities.has(body.priority)) {
    return 'Priority must be Low, Medium, or High';
  }

  if (body.status !== undefined && !statuses.has(body.status)) {
    return 'Status must be Pending, In Progress, or Completed';
  }

  if (
    body.dueDate !== undefined &&
    body.dueDate !== null &&
    (typeof body.dueDate !== 'string' ||
      !Number.isFinite(Date.parse(body.dueDate)))
  ) {
    return 'Due date must be a valid date string or null';
  }
}

function validateCreateTask(req) {
  return validateTaskFields(req, false);
}

function validateUpdateTask(req) {
  return validateTaskFields(req, true);
}

module.exports = {
  validateCreateTask,
  validateTaskId,
  validateUpdateTask,
};
