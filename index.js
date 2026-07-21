const express = require('express');
const connectDB = require('./db');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize the MongoDB connection
connectDB();

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Mount the user routes
// Any route in userRoutes.js will automatically be prefixed with /api/users
app.use('/api/users', userRoutes);

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});