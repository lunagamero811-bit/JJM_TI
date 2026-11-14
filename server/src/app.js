import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import apiRoutes from './routes/index.js';
import { sendError } from './utils/response.js';

const app = express();

// Seguridad con Helmet
app.use(helmet());

// CORS para comunicación con el cliente React
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: [clientUrl, 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Parsers
app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// Rate limit global contra ataques de denegación de servicio
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 500, // máximo 500 peticiones por IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Demasiadas solicitudes desde esta IP, por favor intenta más tarde.',
    },
  },
});
app.use('/api/', limiter);

// Montaje de la API en /api/v1
app.use('/api/v1', apiRoutes);

// Manejador de rutas no encontradas (404)
app.use((req, res) => {
  return sendError(res, 'NOT_FOUND', `La ruta ${req.method} ${req.originalUrl} no existe`, null, 404);
});

// Manejador global de errores (Express 5 captura promesas rechazadas)
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  const status = err.statusCode || 500;
  const message = process.env.NODE_ENV === 'production' 
    ? 'Ha ocurrido un error inesperado en el servidor' 
    : err.message;
  return sendError(res, err.code || 'SERVER_ERROR', message, null, status);
});

export default app;

