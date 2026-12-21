const httpError = require('../utils/httpError');
const { verifyAccessToken } = require('../utils/jwt');

function requireAuth(req, _res, next) {
  const authorization = req.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return next(httpError(401, 'Authentication token is required'));
  }

  try {
    const payload = verifyAccessToken(match[1]);

    if (
      !payload ||
      typeof payload !== 'object' ||
      typeof payload.sub !== 'string' ||
      !/^[a-f\d]{24}$/i.test(payload.sub)
    ) {
      return next(httpError(401, 'Invalid or expired authentication token'));
    }

    req.user = { id: payload.sub };
    return next();
  } catch (error) {
    if (
      ['JsonWebTokenError', 'TokenExpiredError', 'NotBeforeError'].includes(
        error.name,
      )
    ) {
      return next(httpError(401, 'Invalid or expired authentication token'));
    }

    return next(error);
  }
}

module.exports = { requireAuth };
