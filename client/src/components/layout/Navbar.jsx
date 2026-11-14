import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar menú móvil al cambiar de ruta
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'glass-nav py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent py-5'
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo de la empresa */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-brand p-[1px]
                           shadow-glow-gold transition-transform duration-300 group-hover:scale-105"
              >
                <div className="w-full h-full bg-navy-950 rounded-[11px] flex items-center justify-center">
                  <span className="font-display font-bold text-base sm:text-lg text-gradient-brand">
                    JJM
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm sm:text-base tracking-tight text-bone-50 leading-none">
                  JJM
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-teal-300 mt-1">
                  Tecnologías Innovadoras
                </span>
              </div>
            </Link>

            {/* Enlaces Desktop con Iconos Homologados y Ajuste Perfecto a Pantalla */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-white/[0.04] border border-white/10 rounded-full p-1.5 backdrop-blur-xl shadow-lg">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      'px-3 xl:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all select-none flex items-center gap-1.5 whitespace-nowrap group',
                      isActive
                        ? 'bg-teal-400/15 text-teal-300 font-semibold shadow-[0_0_12px_rgba(45,212,191,0.25)]'
                        : 'text-bone-300 hover:text-gold-300 hover:bg-gold-400/10'
                    )}
                  >
                    <Icon
                      name={link.icon}
                      variant={isActive ? 'Blue' : 'Light'}
                      hoverVariant="Gold"
                      className="w-3.5 h-3.5 shrink-0"
                    />
                    <span className="whitespace-nowrap hidden 2xl:inline">{link.label}</span>
                    <span className="whitespace-nowrap inline 2xl:hidden">{link.shortLabel || link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* CTA Principal Desktop con Iconos en Formato Dark (#0B1120) */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link to="/contacto">
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Icon name="ui-estrella" variant="Dark" className="w-3.5 h-3.5" />}
                  iconRight={<Icon name="ui-flecha-diagonal" variant="Dark" className="w-3 h-3" />}
                >
                  Solicitar servicio
                </Button>
              </Link>
            </div>

            {/* Botón Hamburguesa Móvil */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-bone-100 hover:text-bone-50 hover:border-teal-400/40 transition-colors group"
                aria-label="Abrir menú de navegación"
              >
                {isMobileOpen ? (
                  <Icon name="ui-cerrar" variant="Gold" hoverVariant="Blue" className="w-5 h-5" />
                ) : (
                  <Icon name="ui-menu" variant="Gold" hoverVariant="Blue" className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menú Móvil Full-Screen Satin Glass */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/95 backdrop-blur-2xl lg:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto animate-fade-up"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col gap-2 my-auto">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'px-4 py-3.5 rounded-xl font-display text-lg transition-all flex items-center justify-between group',
                    isActive
                      ? 'bg-teal-400/15 text-teal-300 font-bold border border-teal-400/30'
                      : 'text-bone-200 hover:text-gold-300 hover:bg-gold-400/10'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      name={link.icon}
                      variant={isActive ? 'Blue' : 'Light'}
                      hoverVariant="Gold"
                      className="w-5 h-5 shrink-0"
                    />
                    <span>{link.label}</span>
                  </div>
                  {isActive && <div className="w-2 h-2 rounded-full bg-teal-400 shadow-glow-teal" />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
            <Link to="/contacto" className="w-full">
              <Button
                variant="primary"
                size="lg"
                className="w-full text-base"
                icon={<Icon name="ui-estrella" variant="Dark" className="w-4 h-4" />}
                iconRight={<Icon name="ui-flecha-diagonal" variant="Dark" className="w-4 h-4" />}
              >
                Solicitar servicio
              </Button>
            </Link>
            <p className="text-center text-xs text-bone-400 font-mono mt-2">
              JJM Tecnologías Innovadoras S.A. de C.V.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
