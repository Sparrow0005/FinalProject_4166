import express from 'express';
import {
  createMessage,
  getMessages,
  getMessage,
  updateMessage,
  deleteMessage
} from '../controllers/messageController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import {
  validateCreateMessage,
  validateMessageId
} from '../middleware/messageValidation.js';
import { handleValidation } from '../middleware/handleValidation.js';

const router = express.Router();

router.use(requireAuth);

router.post('/', validateCreateMessage, handleValidation, createMessage);
router.get('/', getMessages);
router.get('/:id', validateMessageId, handleValidation, getMessage);
router.put('/:id', validateMessageId, handleValidation, updateMessage);
router.delete('/:id', validateMessageId, handleValidation, deleteMessage);

export default router;