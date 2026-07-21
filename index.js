const express = require('express');
const { pool } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Test the database connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('Error acquiring client', err.stack);
  } else {
    console.log('Successfully connected to PostgreSQL database');
  }
  if (client) release();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});