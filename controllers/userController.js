const userRepository = require('../repositories/userRepository');

const createUser = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const newUser = await userRepository.createUser(name);
    res.status(201).json(newUser);
  } catch (err) {
    console.error('Error creating user:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await userRepository.getAllUsersWithWeights();
    res.status(200).json(users);
  } catch (err) {
    console.error('Error fetching users:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const saveWeight = async (req, res) => {
  try {
    const { user_id, weight_kg, logged_on } = req.body;
    
    if (!user_id || !weight_kg || !logged_on) {
      return res.status(400).json({ error: 'user_id, weight_kg, and logged_on are required' });
    }

    const newWeight = await userRepository.upsertUserWeight(user_id, weight_kg, logged_on);
    res.status(201).json(newWeight);
  } catch (err) {
    console.error('Error saving weight entry:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  createUser,
  getUsers,
  saveWeight
};