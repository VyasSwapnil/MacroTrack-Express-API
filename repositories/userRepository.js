const { pool } = require('../db');

const createUser = async (name) => {
  const query = 'INSERT INTO users (name) VALUES ($1) RETURNING *';
  const result = await pool.query(query, [name]);
  return result.rows[0];
};

const getAllUsersWithWeights = async () => {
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
  return result.rows;
};

const upsertUserWeight = async (userId, weightKg, loggedOn) => {
  const query = `
    INSERT INTO user_weights (user_id, weight_kg, logged_on) 
    VALUES ($1, $2, $3) 
    ON CONFLICT (user_id, logged_on) 
    DO UPDATE SET weight_kg = EXCLUDED.weight_kg 
    RETURNING *;
  `;
  const result = await pool.query(query, [userId, weightKg, loggedOn]);
  return result.rows[0];
};

module.exports = {
  createUser,
  getAllUsersWithWeights,
  upsertUserWeight
};