const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Set bufferCommands to false so Mongoose won't hang for 10 seconds if MongoDB is offline
    mongoose.set('bufferCommands', false);

    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restauranthub', {
      serverSelectionTimeoutMS: 2000 // Quick 2s timeout fallback
    });
    console.log(`[MongoDB Connected]: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[MongoDB Connection Warning]: Local/Cloud MongoDB not connected (${error.message}).`);
    console.log(`[RestaurantHub Backend]: Running with active In-Memory DB Mode for instant demonstration!`);
  }
};

module.exports = connectDB;
