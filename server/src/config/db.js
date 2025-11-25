const mongoose = require('mongoose');

const connectDb = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/healthsync';
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log('Mongo connected');
};

module.exports = { connectDb };
