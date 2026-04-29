import { body, param } from 'express-validator';

export const validateMessageId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Message ID must be a positive integer')
    .toInt()
];

export const validateCreateMessage = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Message content is required'),

  body('groupId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('groupId must be a positive integer')
    .toInt(),

  body('threadId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('threadId must be a positive integer')
    .toInt()
];