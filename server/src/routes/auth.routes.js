import { Router } from 'express';
import { login, logout, me } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = Router();

router.post('/login', login);
router.post('/logout', logout);
router.get('/me', authMiddleware, me);

export default router;

