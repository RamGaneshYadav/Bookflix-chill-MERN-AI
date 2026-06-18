const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI ;
  if (!uri) {
    throw new Error('MONGO_URI must be defined in environment');
  }

  await mongoose.connect(uri, {
    autoIndex: true,
    maxPoolSize: 20,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });

  return mongoose.connection;
};

module.exports = connectDB;
