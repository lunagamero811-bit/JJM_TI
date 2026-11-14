import { query } from '../config/db.js';

/**
 * Busca un usuario por correo electrónico
 * @param {string} email
 * @returns {Promise<Object|null>}
 */
export async function findUserByEmail(email) {
  const rows = await query(
    `SELECT u.id, u.role_id, u.name, u.email, u.password_hash, u.is_active, r.name as role_name
     FROM users u
     INNER JOIN roles r ON u.role_id = r.id
     WHERE u.email = ? AND u.is_active = 1
     LIMIT 1`,
    [email]
  );
  return rows[0] || null;
}

/**
 * Busca un usuario por ID
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
export async function findUserById(id) {
  const rows = await query(
    `SELECT u.id, u.role_id, u.name, u.email, u.is_active, r.name as role_name, u.last_login_at
     FROM users u
     INNER JOIN roles r ON u.role_id = r.id
     WHERE u.id = ? AND u.is_active = 1
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

/**
 * Actualiza la fecha del último inicio de sesión
 * @param {number} id
 */
export async function updateLastLogin(id) {
  await query(
    `UPDATE users SET last_login_at = NOW() WHERE id = ?`,
    [id]
  );
}

