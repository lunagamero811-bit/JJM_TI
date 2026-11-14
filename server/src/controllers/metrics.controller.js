import crypto from 'crypto';
import { recordPageView, getMetricsSummary } from '../models/metrics.model.js';
import { sendSuccess, sendError } from '../utils/response.js';

export async function trackPageView(req, res) {
  try {
    const { path, referrer, device, durationSeconds = 0 } = req.body;

    if (!path) {
      return sendError(res, 'VALIDATION_ERROR', 'El campo path es obligatorio', null, 400);
    }

    // Hash criptográfico de sesión/IP para preservar privacidad absoluta (sin almacenar IP en claro)
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const sessionSalt = process.env.JWT_SECRET || 'jjm_salt';
    const sessionHash = crypto
      .createHash('sha256')
      .update(`${ip}-${userAgent}-${sessionSalt}`)
      .digest('hex');

    // Detección simplificada de dispositivo
    let detectedDevice = device || 'desktop';
    if (/mobile/i.test(userAgent)) detectedDevice = 'mobile';
    else if (/tablet|ipad/i.test(userAgent)) detectedDevice = 'tablet';

    await recordPageView({
      path,
      referrer,
      device: detectedDevice,
      sessionHash,
      country: 'México',
      city: 'CDMX',
      durationSeconds: Number(durationSeconds) || 0,
    });

    return sendSuccess(res, { tracked: true }, { message: 'Visita registrada' }, 201);
  } catch (error) {
    console.error('Error al registrar analítica:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al procesar métrica', null, 500);
  }
}

export async function getDashboardSummary(req, res) {
  try {
    const days = Number(req.query.days) || 30;
    const summary = await getMetricsSummary(days);
    return sendSuccess(res, summary, 'Resumen de analítica obtenido con éxito');
  } catch (error) {
    console.error('Error al generar resumen de métricas:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al calcular métricas del dashboard', null, 500);
  }
}
