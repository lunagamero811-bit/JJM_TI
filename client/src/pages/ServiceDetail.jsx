import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';
import { SERVICES, API_BASE_URL } from '@/lib/constants';

export function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/services/${slug}`);
        const data = await res.json();
        if (data.ok && data.data) {
          setService(data.data);
          return;
        }
      } catch (err) {
        console.warn('Backend no disponible, usando catálogo local:', err);
      }

      // Fallback a catálogo en constants.js
      const local = SERVICES.find((s) => s.slug === slug);
      setService(local || null);
      setLoading(false);
    };

    fetchService();
  }, [slug]);

  if (loading && !service) {
    return (
      <div className="pt-32 pb-20 text-center">
        <p className="text-bone-400 font-mono text-sm">Cargando información del servicio...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-bold font-display text-bone-50 mb-2">Servicio no encontrado</h2>
        <p className="text-bone-300 text-sm mb-6">El servicio solicitado no existe en nuestro catálogo.</p>
        <Link to="/servicios">
          <Button variant="primary">Ver todos los servicios</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        {/* Enlace de regreso */}
        <div className="mb-6">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 text-xs font-mono text-teal-300 hover:text-gold-300 transition-colors group"
          >
            <Icon name="flecha-izquierda" variant="Blue" hoverVariant="Gold" className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Volver al catálogo completo</span>
          </Link>
        </div>

        {/* Cabecera del Servicio */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-navy-950/80 border border-gold-400/30 flex items-center justify-center shrink-0">
                <Icon name={service.slug} variant="Gold" hoverVariant="Blue" className="w-8 h-8" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="teal">{service.categoryName || service.category || 'Servicio Especializado'}</Badge>
                  {service.badge && <Badge variant="gold">{service.badge}</Badge>}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-bone-300 glass border border-white/10">
                    <Icon name="categoria-tecnologia" variant="Blue" className="w-3 h-3" />
                    <span className="capitalize">{service.modality || 'Remoto / Híbrido'}</span>
                  </span>
                </div>
                <h1 className="font-display font-bold text-3xl sm:text-4xl text-bone-50 leading-tight">
                  {service.name}
                </h1>
              </div>
            </div>

            <p className="text-lg text-bone-200 leading-relaxed mt-4">
              {service.summary}
            </p>
          </div>

          {/* Tarjeta de Conversión Lateral */}
          <div className="lg:col-span-1">
            <Card variant="featured" className="p-6 sticky top-24">
              <div className="flex items-center gap-2 text-gold-400 text-xs font-mono uppercase tracking-wider mb-2">
                <Icon name="estrella" variant="Gold" className="w-4 h-4" />
                <span>Atención Personalizada</span>
              </div>
              <h3 className="font-display font-bold text-xl text-bone-50 mb-2">
                ¿Te interesa este servicio?
              </h3>
              <p className="text-xs text-bone-300 mb-6 leading-relaxed">
                Nuestros consultores y arquitectos analizarán tu caso y estructurarán una propuesta técnico-económica a la medida.
              </p>

              <Link to={`/contacto?servicio=${service.slug}`} className="w-full">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full text-sm font-semibold"
                  iconRight={<Icon name="flecha-diagonal" variant="Dark" className="w-4 h-4" />}
                >
                  Solicitar cotización
                </Button>
              </Link>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-bone-400 font-mono">
                <span>Tiempo de respuesta:</span>
                <span className="text-teal-300 font-semibold">&lt; 24 horas</span>
              </div>
            </Card>
          </div>
        </div>

        {/* Descripción Detallada */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <Card variant="default" className="p-8">
              <h2 className="font-display font-bold text-xl text-bone-50 mb-4 flex items-center gap-2">
                <Icon name="categoria-seguridad" variant="Blue" className="w-5 h-5" />
                <span>Alcance y Metodología</span>
              </h2>
              <div className="text-bone-300 text-sm leading-relaxed space-y-4">
                <p>{service.description}</p>
                <p>
                  Todos nuestros proyectos se ejecutan bajo marcos ágiles, mejores prácticas de ingeniería y estrictos estándares internacionales de aseguramiento de calidad y seguridad de la información.
                </p>
              </div>
            </Card>

            {/* Beneficios */}
            <Card variant="default" className="p-8">
              <h3 className="font-display font-bold text-lg text-bone-50 mb-4 flex items-center gap-2">
                <Icon name="check" variant="Gold" className="w-5 h-5" />
                <span>Beneficios Clave para tu Organización</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-bone-200">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                  <span>Reducción de riesgos operativos y brechas de seguridad.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                  <span>Alineación estricta a normativas nacionales e internacionales.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                  <span>Optimización de costos y aceleración del tiempo a producción.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                  <span>Acompañamiento por consultores certificados CMMI, ISO y PMI.</span>
                </li>
              </ul>
            </Card>
          </div>

          {/* Garantías y Entregables */}
          <div className="lg:col-span-1 space-y-6">
            <Card variant="default" className="p-6">
              <div className="flex items-center gap-2 text-teal-300 text-xs font-mono uppercase mb-3">
                <Icon name="check" variant="Blue" className="w-4 h-4" />
                <span>Entregables Formales</span>
              </div>
              <ul className="space-y-2.5 text-xs text-bone-300">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                  <span>Dictamen técnico y memorias de cálculo.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                  <span>Repositorio de código, documentación y manuales.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                  <span>Póliza de garantía y soporte post-implementación.</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetail;

