import {
  getServiceCategories,
  getServices,
  getServiceBySlug,
} from '../models/services.model.js';
import { sendSuccess, sendError } from '../utils/response.js';

export async function listCategories(req, res) {
  try {
    const categories = await getServiceCategories();
    return sendSuccess(res, categories);
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al obtener categorías de servicios', null, 500);
  }
}

export async function listServices(req, res) {
  try {
    const { category, q, featured } = req.query;
    const services = await getServices({
      category: category || null,
      q: q || null,
      featured: featured === 'true' || featured === '1',
    });
    return sendSuccess(res, services, { total: services.length }, 200);
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al consultar catálogo de servicios', null, 500);
  }
}

export async function getService(req, res) {
  try {
    const { slug } = req.params;
    const service = await getServiceBySlug(slug);

    if (!service) {
      return sendError(res, 'NOT_FOUND', `El servicio "${slug}" no fue encontrado`, null, 404);
    }

    return sendSuccess(res, service);
  } catch (error) {
    console.error('Error al obtener detalle de servicio:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al obtener detalle del servicio', null, 500);
  }
}
