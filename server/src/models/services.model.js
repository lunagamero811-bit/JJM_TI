import { query } from '../config/db.js';

/**
 * Obtiene todas las categorías de servicios activas
 */
export async function getServiceCategories() {
  return await query(
    `SELECT id, name, slug, description, icon, sort_order
     FROM service_categories
     WHERE is_active = 1
     ORDER BY sort_order ASC, name ASC`
  );
}

/**
 * Obtiene el catálogo de servicios con filtros opcionales
 * @param {Object} filters
 * @param {string} [filters.category] - Slug de categoría
 * @param {string} [filters.q] - Término de búsqueda
 * @param {boolean} [filters.featured] - Solo destacados
 */
export async function getServices({ category, q, featured } = {}) {
  let sql = `
    SELECT 
      s.id,
      s.name,
      s.slug,
      s.badge,
      s.summary,
      s.description,
      s.modality,
      s.is_featured AS isFeatured,
      s.sort_order AS sortOrder,
      c.id AS categoryId,
      c.name AS categoryName,
      c.slug AS categorySlug,
      c.icon AS categoryIcon
    FROM services s
    INNER JOIN service_categories c ON s.category_id = c.id
    WHERE s.is_active = 1
  `;
  const params = [];

  if (category) {
    sql += ` AND c.slug = ?`;
    params.push(category);
  }

  if (featured) {
    sql += ` AND s.is_featured = 1`;
  }

  if (q) {
    sql += ` AND (s.name LIKE ? OR s.summary LIKE ? OR s.description LIKE ?)`;
    const searchPattern = `%${q}%`;
    params.push(searchPattern, searchPattern, searchPattern);
  }

  sql += ` ORDER BY s.sort_order ASC, s.name ASC`;

  const services = await query(sql, params);
  return services;
}

/**
 * Obtiene el detalle completo de un servicio por su slug, incluyendo sus características
 * @param {string} slug
 */
export async function getServiceBySlug(slug) {
  const rows = await query(
    `SELECT 
      s.id,
      s.name,
      s.slug,
      s.badge,
      s.summary,
      s.description,
      s.modality,
      s.is_featured AS isFeatured,
      c.id AS categoryId,
      c.name AS categoryName,
      c.slug AS categorySlug,
      c.icon AS categoryIcon
    FROM services s
    INNER JOIN service_categories c ON s.category_id = c.id
    WHERE s.slug = ? AND s.is_active = 1
    LIMIT 1`,
    [slug]
  );

  if (!rows.length) return null;
  const service = rows[0];

  // Obtener características, beneficios y alcances en 3NF
  const features = await query(
    `SELECT feature_type AS featureType, title, description, sort_order AS sortOrder
     FROM service_features
     WHERE service_id = ?
     ORDER BY feature_type ASC, sort_order ASC`,
    [service.id]
  );

  service.benefits = features.filter((f) => f.featureType === 'benefit');
  service.deliverables = features.filter((f) => f.featureType === 'deliverable');
  service.scope = features.filter((f) => f.featureType === 'scope');

  return service;
}

