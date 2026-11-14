import { Router } from 'express';
import authRoutes from './auth.routes.js';
import servicesRoutes from './services.routes.js';
import contactRoutes from './contact.routes.js';
import metricsRoutes from './metrics.routes.js';
import postsRoutes from './posts.routes.js';
import { query } from '../config/db.js';
import { sendSuccess, sendError } from '../utils/response.js';

const router = Router();

// Health check con ping a MySQL
router.get('/health', async (req, res) => {
  try {
    const [result] = await query('SELECT 1 as ping');
    return sendSuccess(res, {
      status: 'UP',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      database: result.ping === 1 ? 'connected' : 'unknown',
    }, 'Servidor de JJM Tecnologías Innovadoras operativo');
  } catch (error) {
    return sendError(res, 'DB_UNAVAILABLE', 'Base de datos no disponible', error.message, 503);
  }
});

// Montaje de módulos
router.use('/auth', authRoutes);
router.use('/services', servicesRoutes);
router.use('/contact', contactRoutes);
router.use('/metrics', metricsRoutes);
router.use('/', postsRoutes);

export default router;

