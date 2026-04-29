import express from 'express';
import {
  createDm,
  getDms,
  getDm,
  updateDm,
  deleteDm
} from '../controllers/dmController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import {
  validateCreateDm,
  validateDmId
} from '../middleware/dmValidation.js';
import { handleValidation } from '../middleware/handleValidation.js';

const router = express.Router();

router.use(requireAuth);

router.post('/', validateCreateDm, handleValidation, createDm);
router.get('/', getDms);
router.get('/:id', validateDmId, handleValidation, getDm);
router.put('/:id', validateDmId, handleValidation, updateDm);
router.delete('/:id', validateDmId, handleValidation, deleteDm);

export default router;