import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { SITE_CONFIG, CONTACT_INFO, SOCIAL_LINKS, NAV_LINKS, SERVICE_CATEGORIES } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-950 border-t border-white/10 pt-16 pb-12 overflow-hidden z-10">
      {/* Resplandor decorativo superior */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px]
                   bg-gradient-to-r from-transparent via-teal-400/40 to-transparent"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Columna 1: Identidad Corporativa */}
          <div className="flex flex-col">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-brand p-[1px] shadow-glow-gold">
                <div className="w-full h-full bg-navy-950 rounded-[11px] flex items-center justify-center">
                  <span className="font-display font-bold text-sm text-gradient-brand">
                    JJM
                  </span>
                </div>
              </div>
              <span className="font-display font-bold text-base text-bone-50">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-bone-300 leading-relaxed mb-6">
              {SITE_CONFIG.tagline}. Soluciones tecnológicas de vanguardia, consultoría y transformación digital con sello 100% mexicano.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl glass text-xs text-teal-300 border-teal-400/30">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span>Certificaciones CMMI 5 &bull; ISO &bull; SCRUM</span>
            </div>
          </div>

          {/* Columna 2: Soluciones y Categorías */}
          <div>
            <h4 className="font-display font-semibold text-sm text-bone-100 uppercase tracking-wider mb-4">
              Soluciones
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.filter((c) => c.id !== 'todos').map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/servicios?categoria=${cat.slug}`}
                    className="text-bone-300 hover:text-teal-300 transition-colors flex items-center gap-1.5 group"
                  >
                    <span>{cat.name}</span>
                    <Icon name="ui-flecha-diagonal" variant="Blue" className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Navegación Institucional */}
          <div>
            <h4 className="font-display font-semibold text-sm text-bone-100 uppercase tracking-wider mb-4">
              Empresa
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-bone-300 hover:text-teal-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contacto y Canales Oficiales */}
          <div>
            <h4 className="font-display font-semibold text-sm text-bone-100 uppercase tracking-wider mb-4">
              Contacto y Redes
            </h4>
            <ul className="space-y-3 text-sm text-bone-300">
              <li className="flex items-start gap-2.5">
                <Icon name="contacto-ubicacion" variant="Gold" hoverVariant="Blue" className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="contacto-telefono" variant="Gold" hoverVariant="Blue" className="w-4 h-4 shrink-0" />
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="hover:text-bone-50 transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="contacto-correo" variant="Gold" hoverVariant="Blue" className="w-4 h-4 shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-bone-50 transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-bone-400">
                <Icon name="contacto-horario" variant="Gold" hoverVariant="Blue" className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.schedule}</span>
              </li>
            </ul>

            {/* Iconos Físicos de Redes Sociales con Hover a Dorado */}
            <div className="flex flex-wrap items-center gap-2 mt-5">
              {Object.entries(SOCIAL_LINKS).map(([key, social]) => (
                <a
                  key={key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-bone-300 hover:border-gold-400/40 hover:bg-gold-400/10 transition-all group"
                  title={social.name}
                  aria-label={social.name}
                >
                  <Icon name={key} variant="Light" hoverVariant="Gold" className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-bone-400 font-mono">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/quienes-somos" className="hover:text-bone-200 transition-colors">
              Política de Calidad
            </Link>
            <span>&bull;</span>
            <Link to="/contacto" className="hover:text-bone-200 transition-colors">
              Buzón de sugerencias
            </Link>
            <span>&bull;</span>
            <Link to="/acceso" className="hover:text-gold-300 transition-colors flex items-center gap-1.5">
              <Icon name="candado-privado" variant="Gold" className="w-3.5 h-3.5" />
              <span>Panel Métricas</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
