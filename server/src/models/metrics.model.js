import { query } from '../config/db.js';

/**
 * Registra una visualización de página optimizada
 * @param {Object} data
 */
export async function recordPageView({
  path,
  referrer = null,
  device = 'desktop',
  sessionHash,
  country = 'México',
  city = 'CDMX',
  durationSeconds = 0,
}) {
  await query(
    `INSERT INTO page_views 
      (path, referrer, device, session_hash, country, city, duration_seconds)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [path, referrer, device, sessionHash, country, city, durationSeconds]
  );
}

/**
 * Genera el resumen consolidado de las 7 métricas oficiales de Pestañas.docx en una sola consulta
 * @param {number} [days=30]
 */
export async function getMetricsSummary(days = 30) {
  // 1. Visitas totales y 2. Visitantes únicos
  const [trafficTotals] = await query(
    `SELECT 
      COUNT(*) AS totalVisits,
      COUNT(DISTINCT session_hash) AS uniqueVisitors,
      AVG(duration_seconds) AS avgDurationSeconds
     FROM page_views
     WHERE created_at >= NOW() - INTERVAL ? DAY`,
    [days]
  );

  // 3. Tasa de interacción (Sesiones con más de 1 página vista)
  const sessionEngagement = await query(
    `SELECT 
      COUNT(*) as totalSessions,
      SUM(CASE WHEN page_count > 1 THEN 1 ELSE 0 END) as engagedSessions
     FROM (
       SELECT session_hash, COUNT(*) as page_count
       FROM page_views
       WHERE created_at >= NOW() - INTERVAL ? DAY
       GROUP BY session_hash
     ) as s`,
    [days]
  );

  const totalSessions = sessionEngagement[0]?.totalSessions || 0;
  const engagedSessions = sessionEngagement[0]?.engagedSessions || 0;
  const engagementRate = totalSessions > 0 ? ((engagedSessions / totalSessions) * 100).toFixed(1) : '0.0';

  // 4. Fuentes de Tráfico (Clasificación de Referrer)
  const referrers = await query(
    `SELECT 
      CASE 
        WHEN referrer IS NULL OR referrer = '' THEN 'Tráfico Directo'
        WHEN referrer LIKE '%google%' OR referrer LIKE '%bing%' THEN 'Buscadores (Orgánico)'
        WHEN referrer LIKE '%linkedin%' OR referrer LIKE '%facebook%' OR referrer LIKE '%instagram%' OR referrer LIKE '%tiktok%' THEN 'Redes Sociales'
        ELSE 'Otros Sitios / Referencias'
      END AS source,
      COUNT(*) AS count
     FROM page_views
     WHERE created_at >= NOW() - INTERVAL ? DAY
     GROUP BY source
     ORDER BY count DESC`,
    [days]
  );

  // 5. Subpáginas de mayor rendimiento
  const topPages = await query(
    `SELECT 
      path,
      COUNT(*) AS views,
      ROUND(AVG(duration_seconds)) AS avgDwellSeconds
     FROM page_views
     WHERE created_at >= NOW() - INTERVAL ? DAY
     GROUP BY path
     ORDER BY views DESC
     LIMIT 8`,
    [days]
  );

  // 6. Georreferencia y Preferencias (Ciudades y Dispositivos)
  const geoDistribution = await query(
    `SELECT 
      CONCAT(city, ', ', country) AS location,
      city,
      country,
      COUNT(*) AS count
     FROM page_views
     WHERE created_at >= NOW() - INTERVAL ? DAY
     GROUP BY city, country
     ORDER BY count DESC
     LIMIT 5`,
    [days]
  );

  const deviceDistribution = await query(
    `SELECT 
      device,
      COUNT(*) AS count
     FROM page_views
     WHERE created_at >= NOW() - INTERVAL ? DAY
     GROUP BY device
     ORDER BY count DESC`,
    [days]
  );

  // Flujo diario para la gráfica temporal (últimos 7 o 14 puntos)
  const dailyFlow = await query(
    `SELECT 
      DATE_FORMAT(created_at, '%d/%m') AS dateLabel,
      COUNT(*) AS visits,
      COUNT(DISTINCT session_hash) AS visitors
     FROM page_views
     WHERE created_at >= NOW() - INTERVAL ? DAY
     GROUP BY dateLabel
     ORDER BY MIN(created_at) ASC`,
    [days]
  );

  return {
    totalVisits: trafficTotals?.totalVisits || 0,
    uniqueVisitors: trafficTotals?.uniqueVisitors || 0,
    avgDurationSeconds: Math.round(trafficTotals?.avgDurationSeconds || 0),
    engagementRate: Number(engagementRate),
    trafficSources: referrers,
    topPages,
    geoDistribution,
    deviceDistribution,
    dailyFlow,
  };
}

