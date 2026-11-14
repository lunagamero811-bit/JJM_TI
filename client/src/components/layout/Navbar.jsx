import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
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
          <div className="flex items-center justify-between">
            {/* Logo de la empresa */}
            <Link to="/" className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 rounded-xl bg-gradient-brand p-[1px]
                           shadow-glow-gold transition-transform duration-300 group-hover:scale-105"
              >
                <div className="w-full h-full bg-navy-950 rounded-[11px] flex items-center justify-center">
                  <span className="font-display font-bold text-lg text-gradient-brand">
                    JJM
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base md:text-lg tracking-tight text-bone-50 leading-none">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-teal-300 mt-1">
                  Tecnologías Innovadoras
                </span>
              </div>
            </Link>

            {/* Enlaces Desktop */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      'px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors select-none',
                      isActive
                        ? 'bg-teal-400/15 text-teal-300 font-semibold shadow-[0_0_12px_rgba(45,212,191,0.25)]'
                        : 'text-bone-300 hover:text-bone-50 hover:bg-white/5'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Principal Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/contacto">
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Sparkles className="w-3.5 h-3.5 text-navy-950" />}
                  iconRight={<ArrowUpRight className="w-3.5 h-3.5" />}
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
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-bone-100 hover:text-bone-50 hover:border-teal-400/40 transition-colors"
                aria-label="Abrir menú de navegación"
              >
                {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
                    'px-4 py-3.5 rounded-xl font-display text-xl transition-all flex items-center justify-between',
                    isActive
                      ? 'bg-teal-400/15 text-teal-300 font-bold border border-teal-400/30'
                      : 'text-bone-200 hover:text-bone-50 hover:bg-white/5'
                  )}
                >
                  <span>{link.label}</span>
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
                icon={<Sparkles className="w-4 h-4 text-navy-950" />}
                iconRight={<ArrowUpRight className="w-4 h-4" />}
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
