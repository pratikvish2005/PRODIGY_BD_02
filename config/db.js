const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.set('bufferCommands', false);

    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/basic-rest-api';

    await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.warn('Starting the API without an active MongoDB connection. Configure MONGODB_URI when a database is available.');
  }
};

module.exports = connectDB;
