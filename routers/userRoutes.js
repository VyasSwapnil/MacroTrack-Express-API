const express = require("express");
const { pool } = require("../db"); // Adjust the path to go up one directory

const router = express.Router();

// POST: Create a new user
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const query = "INSERT INTO users (name) VALUES ($1) RETURNING *";
    const result = await pool.query(query, [name]);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating user:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET: Fetch all users along with their weight history
router.get("/", async (req, res) => {
  try {
    const query = `
      SELECT 
        u.id, 
        u.name, 
        u.created_at, 
        u.updated_at,
        COALESCE(
          json_agg(
            json_build_object(
              'weight_kg', uw.weight_kg, 
              'logged_on', uw.logged_on
            ) ORDER BY uw.logged_on DESC
          ) FILTER (WHERE uw.id IS NOT NULL), 
          '[]'
        ) AS weight_history
      FROM users u
      LEFT JOIN user_weights uw ON u.id = uw.user_id
      GROUP BY u.id
      ORDER BY u.created_at DESC;
    `;

    const result = await pool.query(query);

    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error fetching users:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST: Save or update a daily weight entry
router.post("/weights", async (req, res) => {
  try {
    // Extract everything, including user_id, from the JSON payload
    const { user_id, weight_kg, logged_on } = req.body;

    // Basic validation
    if (!user_id || !weight_kg || !logged_on) {
      return res.status(400).json({ error: "user_id, weight_kg, and logged_on are required" });
    }

    const query = `
      INSERT INTO user_weights (user_id, weight_kg, logged_on) 
      VALUES ($1, $2, $3) 
      ON CONFLICT (user_id, logged_on) 
      DO UPDATE SET weight_kg = EXCLUDED.weight_kg 
      RETURNING *;
    `;

    const values = [user_id, weight_kg, logged_on];
    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error saving weight entry:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
