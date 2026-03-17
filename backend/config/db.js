const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error('❌ ERROR: MONGO_URI is not defined in .env');
      process.exit(1);
    }
    mongoose.set('bufferCommands', false);
    await mongoose.connect(uri);
    console.log('====================================');
    console.log('✅ MongoDB connected successfully');
    console.log(`   Database: ${mongoose.connection.name}`);
    console.log('====================================');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
