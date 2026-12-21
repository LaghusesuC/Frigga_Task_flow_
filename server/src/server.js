const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = require('./app');
const connectDatabase = require('./config/db');

const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
  console.log(`TaskFlow API listening on port ${port}.`);
});

server.on('error', (error) => {
  console.error(`Server failed to start: ${error.message}`);
  process.exitCode = 1;
});

connectDatabase().catch((error) => {
  const message =
    error.code === 'MONGODB_URI_MISSING' ? error.message : error.name;
  console.error(`MongoDB connection failed: ${message}`);
});

async function shutDown(signal) {
  console.log(`${signal} received. Shutting down gracefully.`);

  server.close(async (error) => {
    if (error) {
      console.error(`Server shutdown failed: ${error.message}`);
      process.exitCode = 1;
    }

    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error(
        `MongoDB shutdown failed: ${disconnectError.name}`,
      );
      process.exitCode = 1;
    }
  });
}

process.on('SIGINT', () => shutDown('SIGINT'));
process.on('SIGTERM', () => shutDown('SIGTERM'));
