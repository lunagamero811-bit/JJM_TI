import { Router } from 'express';
import {
  submitContact,
  listMessages,
  updateStatus,
} from '../controllers/contact.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = Router();

router.post('/', submitContact);
router.get('/', authMiddleware, listMessages);
router.patch('/:id/status', authMiddleware, updateStatus);

export default router;

