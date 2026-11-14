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

// Aliases convenientes para resolución directa por slug de BD, categoría o nombres cortos
const ALIASES = {
  // Slugs de servicios y categorías
  'fabrica-de-software': 'fabrica-software',
  'comercializacion-mantenimiento': 'mantenimiento-hardware',
  'seguridad-informatica': 'seguridad-soc',
  'evaluaciones-psicologicas': 'evaluaciones-nom035',
  'tecnologia': 'categoria-tecnologia',
  'seguridad': 'categoria-seguridad',
  'consultoria-procesos': 'categoria-consultoria',
  'talento-negocio': 'categoria-talento',
  'capacitacion': 'categoria-capacitacion',

  // Contacto
  'correo': 'contacto-correo',
  'email': 'contacto-correo',
  'mail': 'contacto-correo',
  'telefono': 'contacto-telefono',
  'phone': 'contacto-telefono',
  'ubicacion': 'contacto-ubicacion',
  'location': 'contacto-ubicacion',
  'map-pin': 'contacto-ubicacion',
  'horario': 'contacto-horario',
  'clock': 'contacto-horario',

  // UI
  'home': 'ui-home',
  'inicio': 'ui-home',
  'check': 'ui-check',
  'check-circle': 'ui-check',
  'estrella': 'ui-estrella',
  'star': 'ui-estrella',
  'sparkles': 'ui-estrella',
  'alerta': 'ui-alerta',
  'alert': 'ui-alerta',
  'menu': 'ui-menu',
  'cerrar': 'ui-cerrar',
  'close': 'ui-cerrar',
  'flecha-derecha': 'ui-flecha-derecha',
  'arrow-right': 'ui-flecha-derecha',
  'flecha-izquierda': 'ui-flecha-izquierda',
  'arrow-left': 'ui-flecha-izquierda',
  'flecha-diagonal': 'ui-flecha-diagonal',
  'arrow-up-right': 'ui-flecha-diagonal',
  'logout': 'ui-logout',
  'refresh': 'ui-refresh',
  'buscar': 'ui-buscar',
  'search': 'ui-buscar',
  'ojo-abierto': 'ui-ojo-abierto',
  'ojo-tachado': 'ui-ojo-tachado',
  'eye-off': 'ui-ojo-tachado',
  'candado-cerrado': 'ui-candado-cerrado',
  'candado-abierto': 'ui-candado-abierto',
  'chevron-abajo': 'ui-chevron-abajo',
  'chevron-down': 'ui-chevron-abajo',
  'chevron-arriba': 'ui-chevron-arriba',
  'chevron-up': 'ui-chevron-arriba',
  'chevron-derecha': 'ui-chevron-derecha',
  'chevron-right': 'ui-chevron-derecha',
  'chevron-izquierda': 'ui-chevron-izquierda',
  'chevron-left': 'ui-chevron-izquierda',
  'filtro': 'ui-filtro',
  'filter': 'ui-filtro',
  'calendario': 'ui-calendario',
  'calendar': 'ui-calendario',
  'descargar': 'ui-descargar',
  'download': 'ui-descargar',
  'subir': 'ui-subir',
  'upload': 'ui-subir',
  'copiar': 'ui-copiar',
  'copy': 'ui-copiar',
  'compartir': 'ui-compartir',
  'share': 'ui-compartir',
  'usuario': 'ui-usuario',
  'user': 'ui-usuario',
  'info': 'ui-info',
  'editar': 'ui-editar',
  'edit': 'ui-editar',
  'basura': 'ui-basura',
  'trash': 'ui-basura',
  'campana': 'ui-campana',
  'bell': 'ui-campana',
  'engrane': 'ui-engrane',
  'gear': 'ui-engrane',
  'settings': 'ui-engrane',
  'ajustes': 'ui-engrane',

  // Redes
  'twitter': 'x',

  // Contacto adicional
  'buzon': 'contacto-buzon',
  'chat': 'contacto-chat',

  // Métricas adicional
  'mapa': 'metricas-mapa',
  'paginas': 'metricas-paginas',
  'navegador': 'metricas-navegador',

  // Certificaciones
  'cmmi': 'cert-cmmi',
  'iso': 'cert-iso',
  'scrum': 'cert-scrum',
  'pmi': 'cert-pmi',

  // Métricas y Seguridad
  'candado': 'candado-privado',
  'lock': 'candado-privado',
  'visitas': 'metricas-visitas',
  'eye': 'ui-ojo-abierto',
  'ojo': 'ui-ojo-abierto',
  'usuarios': 'metricas-usuarios',
  'users': 'metricas-usuarios',
  'interaccion': 'metricas-interaccion',
  'engagement': 'metricas-interaccion',
  'tiempo': 'metricas-tiempo',
  'dispositivos': 'metricas-dispositivos',
  'dispositivo-movil': 'dispositivo-movil',
  'movil': 'dispositivo-movil',
  'mobile': 'dispositivo-movil',
  'dispositivo-escritorio': 'dispositivo-escritorio',
  'escritorio': 'dispositivo-escritorio',
  'desktop': 'dispositivo-escritorio',
  'dispositivo-tablet': 'dispositivo-tablet',
  'tablet': 'dispositivo-tablet',
};

/**
 * Obtiene la URL de un icono de forma segura con fallback a variante 'gold'
 * Variantes disponibles:
 * - 'Gold'     (#F8D879 - Dorado satinado corporativo)
 * - 'Blue'     (#2DD4BF - Deep Teal / Azul tecnológico)
 * - 'Light'    (#FAF8F3 - Blanco hueso para fondos oscuros)
 * - 'Dark'     (#0B1120 - Navy petróleo fuerte para fondos claros/amarillos)
 * - 'BlueDark' (#102B30 - Teal petróleo fuerte para contraste en claros)
 * - 'GoldDark' (#966D35 - Dorado/bronce fuerte para contraste en claros)
 * 
 * @param {string} name - Nombre del icono (ej. 'facebook', 'fabrica-software', 'contacto-telefono')
 * @param {'Gold'|'Blue'|'Light'|'Dark'|'BlueDark'|'GoldDark'|string} [variant='Gold'] - Variante de color
 * @returns {string} URL pública del asset optimizado por Vite
 */
export function getIcon(name, variant = 'Gold') {
  const resolvedName = ALIASES[name] || name;
  let normVariant = (variant || 'Gold').toLowerCase();
  
  // Normalización de sinónimos de variantes
  if (normVariant === 'navy' || normVariant === 'navydark') normVariant = 'dark';
  if (normVariant === 'tealdark') normVariant = 'bluedark';
  if (normVariant === 'teal') normVariant = 'blue';
  if (normVariant === 'white') normVariant = 'light';

  const icon = ICON_MAP[resolvedName] || ICON_MAP[name];

  if (!icon) {
    return '';
  }

  return (
    icon[normVariant] ||
    icon.gold ||
    icon.dark ||
    icon.blue ||
    icon.light ||
    Object.values(icon)[0] ||
    ''
  );
}

export default ICONS;

