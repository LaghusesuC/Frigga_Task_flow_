const mongoose = require('mongoose');

function getHealthStatus() {
  return {
    connected: mongoose.connection.readyState === 1,
  };
}

module.exports = { getHealthStatus };
