import { body, param } from 'express-validator';

export const validateGroupId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Group ID must be a positive integer')
    .toInt()
];

export const validateCreateGroup = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Group name is required')
    .isLength({ min: 2, max: 80 })
    .withMessage('Group name must be between 2 and 80 characters'),

  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),

  body('visibility')
    .optional()
    .isIn(['PUBLIC', 'PRIVATE'])
    .withMessage('Visibility must be PUBLIC or PRIVATE')
];

export const validateUpdateGroup = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Group name cannot be empty')
    .isLength({ min: 2, max: 80 })
    .withMessage('Group name must be between 2 and 80 characters'),

  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),

  body('visibility')
    .optional()
    .isIn(['PUBLIC', 'PRIVATE'])
    .withMessage('Visibility must be PUBLIC or PRIVATE')
];