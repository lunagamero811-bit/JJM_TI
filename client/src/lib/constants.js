/**
 * Constantes y variables globales oficiales de JJM Tecnologías Innovadoras S.A. de C.V.
 * Fuente única de la verdad: cero strings mágicos dispersos en vistas.
 */

export const SITE_CONFIG = {
  name: 'JJM Tecnologías Innovadoras',
  legalName: 'JJM Tecnologías Innovadoras, S.A. de C.V.',
  tagline: 'Impulsamos tus ideas con tecnología',
  description:
    'Soluciones tecnológicas avanzadas, desarrollo a la medida, ciberseguridad, gestión de procesos y consultoría integral para personas y empresas.',
  foundedYear: 2024,
  country: 'México',
};

export const CONTACT_INFO = {
  email: 'contacto@jjm.com.mx',
  phone: '+52 (55) 1234-5678',
  phoneDisplay: '(55) 1234 5678',
  whatsapp: '+525512345678',
  whatsappUrl: 'https://wa.me/525512345678?text=Hola,%20quisiera%20solicitar%20información%20sobre%20sus%20servicios%20de%20JJM',
  address: 'Insurgentes Sur, Ciudad de México, CDMX, México',
  schedule: 'Lunes a Viernes: 09:00 - 18:00 hrs (Hora del Centro)',
  locationMapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120443.3292419515!2d-99.222049!3d19.378942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sCiudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses-419!2smx!4v1700000000000',
};

export const SOCIAL_LINKS = {
  facebook: {
    name: 'Facebook',
    url: 'https://facebook.com/JJM.Tecnologias',
    handle: '@JJM.Tecnologias',
  },
  linkedin: {
    name: 'LinkedIn',
    url: 'https://linkedin.com/company/jjm-tecnologias-innovadoras',
    handle: 'jjm-tecnologias-innovadoras',
  },
  instagram: {
    name: 'Instagram',
    url: 'https://instagram.com/jjm_tecnologias',
    handle: '@jjm_tecnologias',
  },
  youtube: {
    name: 'YouTube',
    url: 'https://youtube.com/@JJM_Tecnologias',
    handle: '@JJM_Tecnologias',
  },
  tiktok: {
    name: 'TikTok',
    url: 'https://tiktok.com/@jjm_tecnologias',
    handle: '@jjm_tecnologias',
  },
  wechat: {
    name: 'WeChat',
    url: '#wechat-modal',
    handle: 'JJM_Tecnologias_MX',
  },
  whatsapp: {
    name: 'WhatsApp',
    url: CONTACT_INFO.whatsappUrl,
    handle: '+52 55 1234 5678',
  },
};

export const SERVICE_CATEGORIES = [
  { id: 'todos', name: 'Todos', slug: '' },
  { id: 'tecnologia', name: 'Tecnología', slug: 'tecnologia', icon: 'Code2' },
  { id: 'seguridad', name: 'Seguridad', slug: 'seguridad', icon: 'ShieldAlert' },
  { id: 'consultoria-procesos', name: 'Consultoría y Procesos', slug: 'consultoria-procesos', icon: 'Workflow' },
  { id: 'talento-negocio', name: 'Talento y Negocio', slug: 'talento-negocio', icon: 'Rocket' },
  { id: 'capacitacion', name: 'Capacitación', slug: 'capacitacion', icon: 'GraduationCap' },
];

export const NAV_LINKS = [
  { label: 'Inicio', path: '/' },
  { label: 'Quiénes somos', path: '/quienes-somos' },
  { label: 'Productos y servicios', path: '/servicios' },
  { label: 'Clientes y alianzas', path: '/clientes' },
  { label: 'Publicaciones', path: '/publicaciones' },
  { label: 'Contacto', path: '/contacto' },
];

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || '/api/v1',
};
