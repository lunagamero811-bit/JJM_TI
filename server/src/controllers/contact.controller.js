import { z } from 'zod';
import {
  createContactMessage,
  getContactMessages,
  updateContactStatus,
} from '../models/contact.model.js';
import { sendSuccess, sendError } from '../utils/response.js';

const contactSchema = z.object({
  fullName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(150),
  email: z.string().email('Correo electrónico no válido'),
  phone: z.string().min(7, 'El teléfono debe tener al menos 7 dígitos').max(30),
  company: z.string().max(150).optional().nullable(),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres').max(2000),
  serviceId: z.number().int().positive().optional().nullable(),
  messageType: z.enum(['solicitud', 'buzon']).default('solicitud'),
});

export async function submitContact(req, res) {
  try {
    const parseResult = contactSchema.safeParse(req.body);
    if (!parseResult.success) {
      return sendError(
        res,
        'VALIDATION_ERROR',
        'Por favor revisa los campos del formulario',
        parseResult.error.errors,
        422
      );
    }

    const newId = await createContactMessage(parseResult.data);
    return sendSuccess(
      res,
      { id: newId },
      { message: 'Tu mensaje ha sido recibido con éxito. Un consultor se comunicará contigo a la brevedad.' },
      201
    );
  } catch (error) {
    console.error('Error al registrar mensaje de contacto:', error);
    return sendError(res, 'SERVER_ERROR', 'No fue posible registrar tu mensaje en este momento', null, 500);
  }
}

export async function listMessages(req, res) {
  try {
    const { status, limit } = req.query;
    const messages = await getContactMessages({ status, limit });
    return sendSuccess(res, messages, { total: messages.length }, 200);
  } catch (error) {
    console.error('Error al listar mensajes:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al obtener solicitudes de contacto', null, 500);
  }
}

export async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['nuevo', 'en_proceso', 'atendido', 'descartado'];
    if (!validStatuses.includes(status)) {
      return sendError(res, 'INVALID_STATUS', 'El estado especificado no es válido', null, 400);
    }

    const updated = await updateContactStatus(id, status);
    if (!updated) {
      return sendError(res, 'NOT_FOUND', 'Solicitud no encontrada', null, 404);
    }

    return sendSuccess(res, { id, status }, 'Estado actualizado correctamente');
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al actualizar estado del mensaje', null, 500);
  }
}
