const userRepository = require('../repositories/userRepository');
const { validationResult, matchedData } = require('express-validator');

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
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { user_id, weight_kg, logged_on } = matchedData(req);
  const newWeight = await userRepository.upsertUserWeight(user_id, weight_kg, logged_on);
  res.status(201).json(newWeight);
};

module.exports = {
  createUser,
  getUsers,
  saveWeight
};