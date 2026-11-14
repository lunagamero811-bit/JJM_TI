/**
 * Catálogo Centralizado de Iconografía Oficial de JJM Tecnologías Innovadoras
 * 
 * Regla de Oro: Cero rutas relativas complejas ni magic strings.
 * Toda vista o componente importa desde `@/lib/icons`.
 * 
 * Variantes de color disponibles para cada icono:
 * - Gold  (#F8D879 - Dorado satinado corporativo)
 * - Blue  (#2DD4BF - Deep Teal / Azul tecnológico)
 * - Light (#FAF8F3 - Blanco hueso para fondos oscuros)
 */

// Carga eagerly todos los PNGs procesados por Vite
const iconModules = import.meta.glob('../assets/icons/*/*.png', {
  eager: true,
  import: 'default',
});

/**
 * Mapa estructurado por carpetas y variantes
 * Formato: ICONS[categoria][nombre][variante]
 * Ejemplo: ICONS.social.facebook.gold
 */
export const ICONS = {
  social: {},
  categories: {},
  services: {},
  contact: {},
  metrics: {},
  ui: {},
};

// Mapa plano para búsqueda instantánea por nombre base
// Ejemplo: ICON_FLAT['facebook_Gold'] o ICON_FLAT['facebook']['gold']
export const ICON_MAP = {};

// Población automática del catálogo a partir de los módulos de Vite
for (const [path, url] of Object.entries(iconModules)) {
  // Extrae: carpeta ('social'), nombre ('facebook'), variante ('Gold')
  // path ej: '../assets/icons/social/facebook_Gold.png'
  const match = path.match(/\/icons\/([^/]+)\/([^_]+)_([A-Za-z]+)\.png$/);
  if (!match) continue;

  const [, folder, name, variant] = match;
  const variantLower = variant.toLowerCase(); // 'gold', 'blue', 'light'

  // Estructura anidada
  if (!ICONS[folder]) ICONS[folder] = {};
  if (!ICONS[folder][name]) ICONS[folder][name] = {};
  ICONS[folder][name][variantLower] = url;
  ICONS[folder][name][variant] = url;

  // Estructura plana por nombre
  if (!ICON_MAP[name]) ICON_MAP[name] = {};
  ICON_MAP[name][variantLower] = url;
  ICON_MAP[name][variant] = url;
  ICON_MAP[`${name}_${variant}`] = url;
  ICON_MAP[`${name}_${variantLower}`] = url;
}

/**
 * Obtiene la URL de un icono de forma segura con fallback a variante 'gold'
 * @param {string} name - Nombre del icono (ej. 'facebook', 'fabrica-software', 'contacto-telefono')
 * @param {'Gold'|'Blue'|'Light'|'gold'|'blue'|'light'} [variant='Gold'] - Variante de color
 * @returns {string} URL pública del asset optimizado por Vite
 */
export function getIcon(name, variant = 'Gold') {
  const normVariant = variant.toLowerCase();
  const icon = ICON_MAP[name];

  if (!icon) {
    console.warn(`[JJM Icons] No se encontró el icono "${name}".`);
    return '';
  }

  return icon[normVariant] || icon.gold || Object.values(icon)[0] || '';
}

export default ICONS;

