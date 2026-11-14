import React, { useState, useEffect } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { presets } from '@/styles/presets';
import { SERVICE_CATEGORIES, SERVICES, API_BASE_URL } from '@/lib/constants';
import { ArrowRight, Sparkles, Laptop, ShieldCheck } from 'lucide-react';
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

        {/* Chips de Categoría */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={selectedCat === cat.id ? presets.chip.active : presets.chip.inactive}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid de Servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Card key={item.id} variant="interactive" className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="teal">{item.badge}</Badge>
                  <span className="text-[11px] font-mono uppercase text-teal-300/80">
                    {item.categoryName || item.category || item.categorySlug}
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-bone-50 mb-3 leading-snug">
                  {item.name}
                </h3>
                <p className="text-sm text-bone-300 leading-relaxed mb-6">
                  {item.summary || item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  to={`/servicios/${item.slug}`}
                  className="text-xs font-semibold text-teal-300 hover:text-teal-200 transition-colors flex items-center gap-1 group"
                >
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to={`/contacto?servicio=${item.slug}`}
                  className="text-xs font-semibold text-gold-300 hover:text-gold-200 transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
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
