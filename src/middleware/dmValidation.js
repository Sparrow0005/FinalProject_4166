import { body, param } from 'express-validator';

export const validateDmId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('DM ID must be a positive integer')
    .toInt()
];

export const validateCreateDm = [
  body('targetUserId')
    .isInt({ min: 1 })
    .withMessage('Target user ID must be a positive integer')
    .toInt()
];