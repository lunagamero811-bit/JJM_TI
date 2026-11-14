import { Router } from 'express';
import { trackPageView, getDashboardSummary } from '../controllers/metrics.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = Router();

// Registro público de visita con protección de IP
router.post('/track', trackPageView);

// Panel ejecutivo privado (Protegido bajo autenticación de administrador)
router.get('/summary', authMiddleware, getDashboardSummary);

export default router;

