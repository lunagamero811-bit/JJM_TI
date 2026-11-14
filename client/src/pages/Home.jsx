import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';

export function Home() {
  const bentoItems = [
    {
      title: 'Fábrica de Software a la Medida',
      category: 'Tecnología',
      description:
        'Desarrollo de aplicaciones web, móviles y empresariales cloud-native bajo estándares OWASP y CMMI Nivel 5.',
      icon: <Icon name="fabrica-software" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />,
      link: '/servicios?categoria=tecnologia',
      badge: 'CMMI DEV/5',
      featured: true,
      colSpan: 'md:col-span-8',
    },
    {
      title: 'Jaqueo Ético y Ciberseguridad',
      category: 'Seguridad',
      description:
        'Pentesting web y móvil, simulaciones Red/Blue Team y auditorías de vulnerabilidades antes de que ataquen.',
      icon: <Icon name="jaqueo-etico" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />,
      link: '/servicios?categoria=seguridad',
      badge: 'ISO 27001',
      featured: false,
      colSpan: 'md:col-span-4',
    },
    {
      title: 'Incubadoras ITN (Ideas, Talento y Negocio)',
      category: 'Talento y Negocio',
      description:
        'Acompañamiento integral: prototipado rápido MVP, modelos de negocio, asesoría fiscal, registro de marca y capital.',
      icon: <Icon name="incubadoras-itn" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />,
      link: '/servicios?categoria=talento-negocio',
      badge: 'Startups & PyMEs',
      featured: false,
      colSpan: 'md:col-span-4',
    },
    {
      title: 'Evaluaciones Psicológicas y NOM-035',
      category: 'Talento y Negocio',
      description:
        'Pruebas psicométricas clínicas y empresariales, prevención de riesgos psicosociales NOM-035 y desarrollo directivo.',
      icon: <Icon name="evaluaciones-nom035" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />,
      link: '/servicios?categoria=talento-negocio',
      badge: 'Normativa Oficial',
      featured: false,
      colSpan: 'md:col-span-4',
    },
    {
      title: 'Capacitación, Certificaciones y Coaching PNL',
      category: 'Capacitación',
      description:
        'Preparación en normas ISO, marcos ágiles Scrum/PMI y Programación Neurolingüística para equipos de alto desempeño.',
      icon: <Icon name="capacitacion-certificaciones" variant="Blue" hoverVariant="Gold" className="w-6 h-6" />,
      link: '/servicios?categoria=capacitacion',
      badge: 'ISO & Scrum',
      featured: false,
      colSpan: 'md:col-span-4',
    },
  ];

  const trustMetrics = [
    { label: 'Nivel CMMI Acreditado', value: 'Nivel 5', detail: 'Ver. 1.3 Desarrollo' },
    { label: 'Especialidades Activas', value: '15+', detail: 'En 5 categorías' },
    { label: 'Sistemas de Gestión', value: '4 ISOs', detail: 'Calidad, Seguridad y Ambiente' },
    { label: 'Compromiso de Calidad', value: '100%', detail: 'Empresa Mexicana' },
  ];

  return (
    <div className="relative pt-24 pb-16">
      {/* ========================================================
          HERO SECTION (Patrón Vercel & Linear)
          ======================================================== */}
      <section className="relative min-h-[calc(100svh-6rem)] flex items-center justify-center py-12 md:py-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Badge superior */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass mb-6 border-gold-400/30 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-xs font-mono font-medium text-bone-100 uppercase tracking-widest">
              Consultoría &bull; Transformación Digital &bull; Capacitación
            </span>
          </div>

          {/* H1 Principal con Eslogan Oficial */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-bone-50 leading-[1.1] max-w-5xl mx-auto mb-6">
            Impulsamos tus ideas con{' '}
            <span className="text-gradient-brand">tecnología</span>
          </h1>

          {/* Subtítulo Oficial */}
          <p className="text-base sm:text-lg md:text-xl text-bone-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
            En <strong className="text-bone-100 font-medium">{SITE_CONFIG.name}</strong>{' '}
            diseñamos e implementamos soluciones digitales de alta gama, jaqueo ético,
            sistemas de gestión y desarrollo de talento para empresas y emprendedores.
          </p>

          {/* Acciones de Conversión */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <Link to="/contacto" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full text-base"
                icon={<Icon name="estrella" variant="Dark" className="w-4 h-4" />}
                iconRight={<Icon name="flecha-derecha" variant="Dark" className="w-4 h-4" />}
              >
                Solicitar servicio
              </Button>
            </Link>
            <Link to="/servicios" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                className="w-full text-base"
                iconRight={<Icon name="flecha-diagonal" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />}
              >
                Ver catálogo
              </Button>
            </Link>
          </div>

          {/* Barra de Confianza y Cifras Clave */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {trustMetrics.map((item, idx) => (
              <div
                key={idx}
                className="glass p-4 rounded-xl text-left border-white/5 hover:border-teal-400/30 transition-colors"
              >
                <span className="block font-mono text-2xl md:text-3xl font-bold text-bone-50 mb-1">
                  {item.value}
                </span>
                <span className="block text-xs font-semibold text-teal-300 uppercase tracking-wider mb-0.5">
                  {item.label}
                </span>
                <span className="block text-[11px] text-bone-400 font-mono">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          BENTO GRID DE SOLUCIONES (Patrón Stripe)
          ======================================================== */}
      <section className={presets.section.wrapper}>
        <div className={presets.section.container}>
          <SectionHeader
            eyebrow="Ecosistema de Soluciones"
            title="Capacidades integrales para cada reto"
            subtitle="Desde desarrollo seguro de software y pentesting hasta evaluaciones psicológicas y aceleración de negocios."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            {bentoItems.map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className={cn(
                  'group block h-full',
                  item.colSpan
                )}
              >
                <Card
                  variant={item.featured ? 'featured' : 'interactive'}
                  className="h-full flex flex-col justify-between p-6 md:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-navy-950/80 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <Badge variant={item.featured ? 'gold' : 'teal'}>
                        {item.badge}
                      </Badge>
                    </div>

                    <span className="text-xs uppercase font-mono tracking-wider text-bone-400 mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-bone-50 mb-3 group-hover:text-gold-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-bone-300 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center text-xs md:text-sm font-semibold text-teal-300 group-hover:text-gold-300 transition-colors">
                    <span>Explorar especialidades</span>
                    <Icon name="flecha-derecha" variant="Blue" hoverVariant="Gold" className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/servicios">
              <Button
                variant="secondary"
                size="md"
                iconRight={<Icon name="flecha-derecha" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />}
              >
                Ver los 14 servicios oficiales en catálogo completo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          POLÍTICA DE CALIDAD Y CERTIFICACIONES (Patrón IBM/Accenture)
          ======================================================== */}
      <section className="py-16 relative">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-gold p-8 md:p-12 rounded-3xl border-gold-400/40 relative overflow-hidden">
            <div className="max-w-3xl relative z-10">
              <Badge variant="gold" icon={<Icon name="estrella" variant="Gold" className="w-3.5 h-3.5" />} className="mb-4">
                Sistemas de Gestión de Calidad Oficial
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-bone-50 mb-4">
                Excelencia avalada por estándares internacionales
              </h2>
              <p className="text-base text-bone-200 leading-relaxed mb-8">
                En JJM Tecnologías Innovadoras implementamos un sistema de gestión de calidad basado en la mejora continua, la satisfacción del cliente y el cumplimiento normativo en cada entrega.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-bone-100 font-medium">
                <div className="flex items-center gap-2">
                  <Icon name="cert-cmmi" variant="Gold" className="w-4 h-4 shrink-0" />
                  <span>CMMI DEV / 5 (Nivel 5 Ver. 1.3)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="cert-iso" variant="Gold" className="w-4 h-4 shrink-0" />
                  <span>ISO 9001:2015 Gestión de Calidad</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="cert-iso" variant="Gold" className="w-4 h-4 shrink-0" />
                  <span>ISO 27001 Seguridad de la Información</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="cert-scrum" variant="Gold" className="w-4 h-4 shrink-0" />
                  <span>Metodologías Ágiles SCRUM & PMI</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/quienes-somos">
                  <Button variant="primary" size="md" iconRight={<Icon name="flecha-derecha" variant="Blue" className="w-4 h-4" />}>
                    Conocer nuestros 10 Principios y Valores
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
