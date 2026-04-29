import express from 'express';
import {
  createGroup,
  getGroups,
  getGroup,
  updateGroup,
  deleteGroup
} from '../controllers/groupController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import {
  validateCreateGroup,
  validateUpdateGroup,
  validateGroupId
} from '../middleware/groupValidation.js';
import { handleValidation } from '../middleware/handleValidation.js';

const router = express.Router();

router.use(requireAuth);

router.post('/', validateCreateGroup, handleValidation, createGroup);
router.get('/', getGroups);
router.get('/:id', validateGroupId, handleValidation, getGroup);
router.put('/:id', validateGroupId, validateUpdateGroup, handleValidation, updateGroup);
router.delete('/:id', validateGroupId, handleValidation, deleteGroup);

export default router;