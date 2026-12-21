const { getHealthStatus } = require('../services/healthService');

function getHealth(_req, res) {
  res.status(200).json({
    success: true,
    message: 'TaskFlow API is running',
    database: getHealthStatus(),
  });
}

module.exports = { getHealth };
