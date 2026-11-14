import { query } from '../config/db.js';

/**
 * Registra una nueva solicitud de servicio o mensaje en el buzón
 * @param {Object} data
 */
export async function createContactMessage({
  serviceId = null,
  messageType = 'solicitud',
  fullName,
  email,
  phone,
  company = null,
  message,
}) {
  const result = await query(
    `INSERT INTO contact_messages 
      (service_id, message_type, full_name, email, phone, company, message, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'nuevo')`,
    [serviceId, messageType, fullName, email, phone, company, message]
  );
  return result.insertId;
}

/**
 * Obtiene el listado de solicitudes para el panel administrativo
 * @param {Object} options
 * @param {string} [options.status]
 * @param {number} [options.limit]
 */
export async function getContactMessages({ status, limit = 20 } = {}) {
  let sql = `
    SELECT 
      m.id,
      m.message_type AS messageType,
      m.full_name AS fullName,
      m.email,
      m.phone,
      m.company,
      m.message,
      m.status,
      m.created_at AS createdAt,
      s.name AS serviceName,
      s.slug AS serviceSlug
    FROM contact_messages m
    LEFT JOIN services s ON m.service_id = s.id
  `;
  const params = [];

  if (status) {
    sql += ` WHERE m.status = ?`;
    params.push(status);
  }

  sql += ` ORDER BY m.created_at DESC LIMIT ?`;
  params.push(Number(limit));

  return await query(sql, params);
}

/**
 * Actualiza el estado de una solicitud
 * @param {number} id
 * @param {string} status - nuevo | en_proceso | atendido | descartado
 */
export async function updateContactStatus(id, status) {
  const result = await query(
    `UPDATE contact_messages SET status = ? WHERE id = ?`,
    [status, id]
  );
  return result.affectedRows > 0;
}

