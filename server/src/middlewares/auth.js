import jwt from 'jsonwebtoken';
import { sendError } from '../utils/response.js';

export function authMiddleware(req, res, next) {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization?.startsWith('Bearer ')
        ? req.headers.authorization.split(' ')[1]
        : null);

    if (!token) {
      return sendError(res, 'UNAUTHORIZED', 'No has iniciado sesión o el token ha expirado', null, 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'jjm_secret_key');
    req.user = decoded;
    return next();
  } catch (error) {
    return sendError(res, 'INVALID_TOKEN', 'Token de autenticación no válido o expirado', null, 401);
  }
}

