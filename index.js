const express = require('express');
const { pool } = require('./db');
const userRoutes = require('./routers/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Mount the user routes
// Any route in userRoutes.js will automatically be prefixed with /api/users
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});