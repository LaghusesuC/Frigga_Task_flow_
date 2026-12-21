const httpError = require('../utils/httpError');

function validateRequest(validator) {
  return function requestValidation(req, _res, next) {
    const message = validator(req);

    if (message) {
      return next(httpError(400, message));
    }

    return next();
  };
}

module.exports = { validateRequest };
