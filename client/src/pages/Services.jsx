import React, { useState, useEffect } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';
import { SERVICE_CATEGORIES, SERVICES, API_BASE_URL } from '@/lib/constants';
import { Link } from 'react-router-dom';

export function Services() {
  const [selectedCat, setSelectedCat] = useState('todos');
  const [servicesList, setServicesList] = useState(SERVICES);

  // Intentar sincronizar con backend MySQL si está activo
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/services`);
        const data = await res.json();
        if (data.ok && Array.isArray(data.data) && data.data.length > 0) {
          setServicesList(data.data);
        }
      } catch (e) {
        // Fallback silencioso al catálogo centralizado
      }
    };
    fetchServices();
  }, []);

  const filtered = selectedCat === 'todos'
    ? servicesList
    : servicesList.filter((s) => (s.category || s.categorySlug) === selectedCat);

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        <SectionHeader
          eyebrow="Catálogo Oficial"
          title="Nuestras 14 Líneas de Soluciones"
          subtitle="Explora nuestras especialidades tecnológicas, ciberseguridad, consultoría estratégica y desarrollo de talento."
        />

        {/* Chips de Categoría con Iconos Físicos Oficiales */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={cn(
                selectedCat === cat.id ? presets.chip.active : presets.chip.inactive,
                'inline-flex items-center gap-1.5 group'
              )}
            >
              {cat.id !== 'todos' && (
                <Icon
                  name={cat.id}
                  variant={selectedCat === cat.id ? 'Blue' : 'Light'}
                  hoverVariant="Gold"
                  className="w-3.5 h-3.5"
                />
              )}
              <span className="transition-colors group-hover:text-gold-300">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Grid de Servicios con Iconos de Servicio Oficiales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Card key={item.id} variant="interactive" className="p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-950/80 border border-white/10 group-hover:border-gold-400/40 flex items-center justify-center transition-colors">
                    <Icon name={item.slug} variant="Blue" hoverVariant="Gold" className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="teal">{item.badge}</Badge>
                    <span className="text-[11px] font-mono uppercase text-teal-300/80 group-hover:text-gold-300/90 transition-colors">
                      {item.categoryName || item.category || item.categorySlug}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-display font-bold text-bone-50 mb-3 leading-snug group-hover:text-gold-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-bone-300 leading-relaxed mb-6">
                  {item.summary || item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  to={`/servicios/${item.slug}`}
                  className="text-xs font-semibold text-teal-300 group-hover:text-gold-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Ver detalle</span>
                  <Icon name="flecha-derecha" variant="Blue" hoverVariant="Gold" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to={`/contacto?servicio=${item.slug}`}
                  className="text-xs font-semibold text-teal-300 group-hover:text-gold-300 transition-colors flex items-center gap-1.5"
                >
                  <Icon name="estrella" variant="Blue" hoverVariant="Gold" className="w-3.5 h-3.5" />
                  <span>Cotizar</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
