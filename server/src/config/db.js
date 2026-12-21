const mongoose = require('mongoose');

async function connectDatabase() {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    const error = new Error('MONGODB_URI is not configured.');
    error.code = 'MONGODB_URI_MISSING';
    throw error;
  }

  await mongoose.connect(MONGODB_URI);
  console.log('MongoDB connected successfully.');
}

mongoose.connection.on('error', (error) => {
  console.error(`MongoDB connection error: ${error.name}`);
});

module.exports = connectDatabase;
