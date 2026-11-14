import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';

export function About() {
  const principles = [
    { num: '01', title: 'Innovación Continua', desc: 'Fomentamos la creatividad y la búsqueda constante de nuevas soluciones tecnológicas.' },
    { num: '02', title: 'Calidad y Excelencia', desc: 'Nos comprometemos a ofrecer servicios y productos de la más alta calidad.' },
    { num: '03', title: 'Transparencia', desc: 'Actuamos con honestidad y claridad en todas nuestras interacciones.' },
    { num: '04', title: 'Responsabilidad Social', desc: 'Contribuimos al desarrollo sostenible y al bienestar de la comunidad.' },
    { num: '05', title: 'Orientación al Cliente', desc: 'Ponemos las necesidades y expectativas de nuestros clientes en el centro de nuestras decisiones.' },
    { num: '06', title: 'Ética Profesional', desc: 'Mantenemos altos estándares éticos en todas nuestras acciones.' },
    { num: '07', title: 'Trabajo en Equipo', desc: 'Fomentamos la colaboración y el trabajo en equipo para alcanzar objetivos comunes.' },
    { num: '08', title: 'Mejora Continua', desc: 'Buscamos constantemente mejorar nuestros procesos y servicios.' },
    { num: '09', title: 'Compromiso con la Sostenibilidad', desc: 'Promovemos prácticas sostenibles y responsables con el medio ambiente.' },
    { num: '10', title: 'Adaptabilidad', desc: 'Nos adaptamos a los cambios del mercado y las necesidades de nuestros clientes.' },
  ];

  const values = [
    { name: 'Integridad', icon: 'categoria-seguridad' },
    { name: 'Compromiso', icon: 'ui-check-circle' },
    { name: 'Colaboración', icon: 'metricas-usuarios' },
    { name: 'Innovación', icon: 'incubadoras-itn' },
    { name: 'Excelencia', icon: 'capacitacion-certificaciones' },
    { name: 'Respeto', icon: 'evaluaciones-nom035' },
    { name: 'Responsabilidad', icon: 'auditoria-integral' },
    { name: 'Pasión', icon: 'categoria-talento' },
    { name: 'Confianza', icon: 'cert-iso' },
    { name: 'Diversidad', icon: 'metricas-mapa' },
  ];

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        <SectionHeader
          eyebrow="Quiénes Somos"
          title="Transformación digital con excelencia y sello mexicano"
          subtitle="JJM Tecnologías Innovadoras S.A. de C.V. es una empresa 100% mexicana dedicada a ofrecer soluciones tecnológicas avanzadas y consultoría estratégica."
        />

        {/* Misión y Visión con Iconos Oficiales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <Card variant="featured" className="p-8 group">
            <div className="w-12 h-12 rounded-xl bg-teal-400/10 group-hover:bg-gold-400/10 border border-white/10 group-hover:border-gold-400/30 flex items-center justify-center mb-6 transition-colors">
              <Icon name="estrella" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-bold text-bone-50 mb-4 group-hover:text-gold-300 transition-colors">Misión</h3>
            <p className="text-bone-200 leading-relaxed">
              Implementar soluciones tecnológicas innovadoras y de alta calidad que permitan a nuestros clientes alcanzar sus objetivos estratégicos, mejorar su eficiencia operativa y mantenerse competitivos en un entorno en constante cambio.
            </p>
          </Card>

          <Card variant="default" className="p-8 group hover:border-teal-400/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-teal-400/10 group-hover:bg-gold-400/10 border border-white/10 group-hover:border-gold-400/30 flex items-center justify-center mb-6 transition-colors">
              <Icon name="metricas-visitas" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-bold text-bone-50 mb-4 group-hover:text-gold-300 transition-colors">Visión</h3>
            <p className="text-bone-200 leading-relaxed">
              Ser reconocidos como líderes en el sector de tecnologías innovadoras, destacándonos por nuestra capacidad de adaptación, nuestra excelencia en el servicio y nuestro compromiso con el éxito de nuestros clientes.
            </p>
          </Card>
        </div>

        {/* 10 Principios */}
        <div className="mb-16">
          <SectionHeader
            eyebrow="Marco Institucional"
            title="Nuestros 10 Principios Rectores"
            align="left"
            className="mb-8"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {principles.map((p) => (
              <Card key={p.num} variant="interactive" className="p-5 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-gold-400 font-bold block mb-2">{p.num}</span>
                  <h4 className="font-display font-bold text-bone-50 text-sm mb-2">{p.title}</h4>
                </div>
                <p className="text-xs text-bone-300 leading-relaxed">{p.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* 10 Valores Fundamentales con Iconos Propios y Cuadrícula Equilibrada */}
        <div className="mb-16">
          <SectionHeader
            eyebrow="Cultura"
            title="Nuestros 10 Valores Fundamentales"
            align="left"
            className="mb-8"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 lg:gap-5">
            {values.map((item) => (
              <div
                key={item.name}
                className="glass p-4 rounded-2xl border border-white/10 hover:border-gold-400/40 hover:bg-gold-400/5 transition-all duration-300 flex items-center gap-3.5 group select-none cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-950/80 border border-white/10 group-hover:border-gold-400/40 flex items-center justify-center shrink-0 transition-colors shadow-sm">
                  <Icon
                    name={item.icon}
                    variant="Blue"
                    hoverVariant="Gold"
                    className="w-5 h-5 transition-transform group-hover:scale-110"
                  />
                </div>
                <span className="text-sm font-display font-medium text-bone-100 group-hover:text-gold-300 transition-colors">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
