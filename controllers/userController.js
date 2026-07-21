const userRepository = require('../repositories/userRepository');

const createUser = async (req, res) => {
  const { name } = req.body;
  if (!name) {
    // We still handle client errors (400) manually
    return res.status(400).json({ error: 'Name is required' }); 
  }
  const newUser = await userRepository.createUser(name);
  res.status(201).json(newUser);
};

const getUsers = async (req, res) => {
  const users = await userRepository.getAllUsersWithWeights();
  res.status(200).json(users);
};

const saveWeight = async (req, res) => {
  const { user_id, weight_kg, logged_on } = req.body;
  
  if (!user_id || !weight_kg || !logged_on) {
    return res.status(400).json({ error: 'user_id, weight_kg, and logged_on are required' });
  }
  const newWeight = await userRepository.upsertUserWeight(user_id, weight_kg, logged_on);
  res.status(201).json(newWeight);
};

module.exports = {
  createUser,
  getUsers,
  saveWeight
};