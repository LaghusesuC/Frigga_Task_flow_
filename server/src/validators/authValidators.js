const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegistration({ body }) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object';
  }

  const { name, email, password } = body;

  if (typeof name !== 'string' || !name.trim()) {
    return 'Name is required';
  }

  if (name.trim().length > 100) {
    return 'Name must be 100 characters or fewer';
  }

  if (typeof email !== 'string' || !emailPattern.test(email.trim())) {
    return 'A valid email address is required';
  }

  if (email.trim().length > 254) {
    return 'Email must be 254 characters or fewer';
  }

  if (typeof password !== 'string' || password.length < 8) {
    return 'Password must be at least 8 characters';
  }

  if (Buffer.byteLength(password, 'utf8') > 72) {
    return 'Password must be 72 bytes or fewer';
  }
}

function validateLogin({ body }) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object';
  }

  if (typeof body.email !== 'string' || !body.email.trim()) {
    return 'Email is required';
  }

  if (typeof body.password !== 'string' || !body.password) {
    return 'Password is required';
  }
}

module.exports = { validateLogin, validateRegistration };
