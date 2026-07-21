const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    // Mongoose requires a single connection string (URI) 
    // Example: mongodb://localhost:27017/macrotrack_db
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`Successfully connected to MongoDB database: ${conn.connection.host}`);
  } catch (err) {
    console.error('Error connecting to MongoDB:', err.message);
    // Exit the process with failure if the database connection fails
    process.exit(1); 
  }
};

module.exports = connectDB;