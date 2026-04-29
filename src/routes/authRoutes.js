import express from 'express';
import { signup, login } from '../controllers/authController.js';
import { validateSignup, validateLogin } from '../middleware/authValidation.js';
import { handleValidation } from '../middleware/handleValidation.js';

const router = express.Router();

router.post('/signup', validateSignup, handleValidation, signup);
router.post('/login', validateLogin, handleValidation, login);

export default router;