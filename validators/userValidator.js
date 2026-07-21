const { body } = require('express-validator');

const validateWeightInput = [
  body('user_id').isUUID().withMessage('user_id must be a valid UUID'),
  body('weight_kg').isFloat({ gt: 0 }).withMessage('weight_kg must be a positive number'),
  body('logged_on').isISO8601().withMessage('logged_on must be a valid date in ISO 8601 format')
];

module.exports = {
  validateWeightInput
};