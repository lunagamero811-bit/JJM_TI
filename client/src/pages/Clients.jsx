import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';

export function Clients() {
  const sectors = [
    { name: 'Sector Gubernamental & Público', desc: 'Implementación de sistemas GRP, digitalización de trámites y seguridad.' },
    { name: 'Sector Financiero & Bancario', desc: 'Pentesting, auditorías normativas ISO 27001 y automatización de procesos.' },
    { name: 'Educación & Universidades', desc: 'Plataformas educativas a la medida, academias de talento y certificaciones.' },
    { name: 'Manufactura e Industria 4.0', desc: 'Optimización de procesos BPM, Lean Six Sigma e integración de software.' },
    { name: 'PyMEs y Startups', desc: 'Incubadoras ITN, planes de negocio, licencias originales y desarrollo ágil.' },
  ];

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        <SectionHeader
          eyebrow="Clientes y Alianzas"
          title="Confianza que genera resultados tangibles"
          subtitle="Trabajamos con organizaciones de los sectores público y privado para materializar proyectos de alto impacto tecnológico."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {sectors.map((s, idx) => (
            <Card key={idx} variant="interactive" className="p-6 group">
              <div className="w-10 h-10 rounded-xl bg-teal-400/10 group-hover:bg-gold-400/10 flex items-center justify-center mb-4 transition-colors">
                <Icon name="categoria-consultoria" variant="Blue" hoverVariant="Gold" className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-bone-50 mb-2 group-hover:text-gold-300 transition-colors">{s.name}</h3>
              <p className="text-sm text-bone-300 leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>

        <Card variant="featured" className="p-8 text-center max-w-3xl mx-auto">
          <Badge variant="gold" icon={<Icon name="categoria-seguridad" variant="Gold" className="w-3.5 h-3.5" />} className="mb-4">
            Alianzas y Socios Tecnológicos
          </Badge>
          <h3 className="text-2xl font-display font-bold text-bone-50 mb-3">
            Ecosistema de Colaboración Global
          </h3>
          <p className="text-sm text-bone-200 leading-relaxed">
            Mantenemos alianzas estratégicas con proveedores líderes de infraestructura en la nube, organismos de certificación internacional (ISO, CMMI) y fabricantes de software de primer nivel.
          </p>
        </Card>
      </div>
    </div>
  );
}

export default Clients;
