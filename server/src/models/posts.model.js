import { query } from '../config/db.js';

/**
 * Obtiene las publicaciones activas
 */
export async function getPosts(limit = 10) {
  return await query(
    `SELECT 
      p.id,
      p.category,
      p.title,
      p.slug,
      p.excerpt,
      p.views_count AS viewsCount,
      p.published_at AS publishedAt,
      u.name AS authorName
     FROM posts p
     INNER JOIN users u ON p.author_id = u.id
     WHERE p.status = 'published'
     ORDER BY p.published_at DESC
     LIMIT ?`,
    [Number(limit)]
  );
}

/**
 * Obtiene el detalle de una publicación por slug
 * @param {string} slug
 */
export async function getPostBySlug(slug) {
  const rows = await query(
    `SELECT 
      p.id,
      p.category,
      p.title,
      p.slug,
      p.excerpt,
      p.content,
      p.views_count AS viewsCount,
      p.published_at AS publishedAt,
      u.name AS authorName
     FROM posts p
     INNER JOIN users u ON p.author_id = u.id
     WHERE p.slug = ? AND p.status = 'published'
     LIMIT 1`,
    [slug]
  );
  return rows[0] || null;
}

/**
 * Obtiene los posts de redes sociales oficiales
 */
export async function getSocialPosts(limit = 10) {
  return await query(
    `SELECT id, network, post_url AS postUrl, content, published_at AS publishedAt
     FROM social_posts
     WHERE is_active = 1
     ORDER BY published_at DESC
     LIMIT ?`,
    [Number(limit)]
  );
}

