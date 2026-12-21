
import mongoose from 'mongoose';

/**
 * Mongoose Database Connection Configuration
 */
const connectDB = async () => {
  try {
    // Check MongoDB URI
    if (!process.env.MONGO_URI) {
      throw new Error(
        'MONGO_URI is missing. Please configure it in Render Environment Variables.'
      );
    }

    // Connect to MongoDB Atlas
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.MONGO_DATABASE || 'resumely',
      serverSelectionTimeoutMS: 15000
    });

    console.log(
      `MongoDB connected successfully: ${conn.connection.host}`
    );

    return conn;

  } catch (error) {
    console.error('MongoDB connection failed:', error.message);

    // Important: propagate error to index.js
    throw error;
  }
};

export default connectDB;
