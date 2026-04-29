import { validationResult } from 'express-validator';
import { appError } from '../utils/appError.js';

export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    throw appError('Validation failed', 400, errors.array());
  }

  next();
};