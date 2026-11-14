import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { presets } from '@/styles/presets';
import { SOCIAL_LINKS } from '@/lib/constants';
import { Lock, BarChart3, ArrowUpRight, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Publications() {
  const articles = [
    {
      title: 'La importancia de CMMI Nivel 5 en la Fábrica de Software Moderna',
      cat: 'Tecnología',
      date: '10 Nov 2024',
      excerpt: 'Cómo los modelos de madurez de procesos aseguran entregas de software sin errores, predecibles y de alta calidad.',
    },
    {
      title: 'Jaqueo Ético: ¿Por qué esperar a sufrir un ciberataque?',
      cat: 'Seguridad',
      date: '04 Nov 2024',
      excerpt: 'El valor estratégico de realizar pruebas de penetración continuas en infraestructura crítica empresarial.',
    },
    {
      title: 'Cumplimiento de la NOM-035: Más allá de una obligación laboral',
      cat: 'Talento',
      date: '28 Oct 2024',
      excerpt: 'Evaluación y mitigación de factores de riesgo psicosocial en equipos de trabajo para elevar la productividad.',
    },
  ];

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className={presets.section.eyebrow}>Centro de Publicaciones</span>
            <h1 className={presets.section.title}>Artículos, Novedades y Canales</h1>
            <p className={presets.section.subtitle}>
              Conocimiento tecnológico, tendencias del sector y contenido corporativo de JJM.
            </p>
          </div>

          {/* Acceso Privado al Panel de Métricas */}
          <div className="shrink-0">
            <Link to="/acceso">
              <Button
                variant="secondary"
                size="sm"
                icon={<Lock className="w-3.5 h-3.5 text-gold-400" />}
                className="text-xs"
              >
                Acceso a Métricas Privadas
              </Button>
            </Link>
          </div>
        </div>

        {/* Feed de Artículos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {articles.map((item, idx) => (
            <Card key={idx} variant="interactive" className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs text-bone-400">
                  <Badge variant="teal">{item.cat}</Badge>
                  <span className="font-mono">{item.date}</span>
                </div>
                <h3 className="text-lg font-display font-bold text-bone-50 mb-2">{item.title}</h3>
                <p className="text-sm text-bone-300 leading-relaxed mb-6">{item.excerpt}</p>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-teal-300">
                <span>Leer artículo completo</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Card>
          ))}
        </div>

        {/* Redes Sociales Oficiales */}
        <Card variant="featured" className="p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Share2 className="w-5 h-5 text-gold-400" />
                <h3 className="text-xl font-display font-bold text-bone-50">
                  Canales y Redes Sociales Oficiales
                </h3>
              </div>
              <p className="text-sm text-bone-200">
                Síguenos en nuestros canales para transmisiones en vivo, tutoriales y noticias del sector.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(SOCIAL_LINKS).map(([k, s]) => (
                <a
                  key={k}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl glass text-xs font-semibold text-bone-100 hover:text-gold-300 hover:border-gold-400/40 transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Publications;
