import React, { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { presets } from '@/styles/presets';
import { SERVICE_CATEGORIES } from '@/lib/constants';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Services() {
  const [selectedCat, setSelectedCat] = useState('todos');

  // 14 servicios oficiales de JJM Tecnologías Innovadoras
  const servicesList = [
    { id: 1, name: 'Fábrica de Software a la Medida', cat: 'tecnologia', badge: 'CMMI DEV/5', desc: 'Desarrollo web, móvil y APIs cloud-native con arquitectura segura y pruebas automatizadas.' },
    { id: 2, name: 'Comercialización y Mantenimiento de HW/SW', cat: 'tecnologia', badge: 'Soporte', desc: 'Equipos, laptops, servidores y mantenimiento preventivo/correctivo especializado.' },
    { id: 3, name: 'Licenciamiento Corporativo y Gubernamental', cat: 'tecnologia', badge: 'Original', desc: 'Microsoft, Adobe, SAP, GRP gubernamentales y administración de contratos.' },
    { id: 4, name: 'Investigación y Desarrollo (I+D)', cat: 'tecnologia', badge: 'Innovación', desc: 'Prototipado rápido, IA aplicada, IoT y estudios de viabilidad de nuevas tecnologías.' },
    { id: 5, name: 'Jaqueo Ético y Seguridad Ofensiva (Pentesting)', cat: 'seguridad', badge: 'ISO 27001', desc: 'Simulación de ataques, análisis de vulnerabilidades e ingeniería social.' },
    { id: 6, name: 'Seguridad Informática y Vigilancia SOC', cat: 'seguridad', badge: '24/7', desc: 'Respuesta a incidentes, seguridad perimetral, firewalls y centros de operaciones.' },
    { id: 7, name: 'Gestión de Proyectos (PMO y Tecnología)', cat: 'consultoria-procesos', badge: 'PMI / Scrum', desc: 'Planeación estratégica, control de costos, cronogramas y gobernanza ágil.' },
    { id: 8, name: 'Gestión y Optimización de Procesos (BPM)', cat: 'consultoria-procesos', badge: 'Lean Six Sigma', desc: 'Mapeo BPMN, reingeniería, automatización con RPA y reducción de cuellos de botella.' },
    { id: 9, name: 'Auditoría Integral (TI, Calidad y Procesos)', cat: 'consultoria-procesos', badge: 'Auditoría', desc: 'Evaluación de cumplimiento normativo ISO, estados financieros e infraestructura.' },
    { id: 10, name: 'Mejora Continua e Innovación Empresarial', cat: 'consultoria-procesos', badge: 'Kaizen', desc: 'Diagnóstico organizacional, Design Thinking y validación de modelos de negocio.' },
    { id: 11, name: 'Incubadoras ITN (Ideas, Talento y Negocio)', cat: 'talento-negocio', badge: 'Startups', desc: 'Incubación de ideas, pitch comercial, mentoría, aceleración y registro de marca.' },
    { id: 12, name: 'Plan de Carrera (Desarrollo Individual y Empresarial)', cat: 'talento-negocio', badge: 'Talento', desc: 'Rutas de aprendizaje, planes de sucesión, academias internas y evaluación 360°.' },
    { id: 13, name: 'Evaluaciones Psicológicas y NOM-035', cat: 'talento-negocio', badge: 'NOM-035', desc: 'Pruebas psicométricas clínicas/laborales y prevención de riesgos psicosociales.' },
    { id: 14, name: 'Capacitación, Certificaciones y Coaching PNL', cat: 'capacitacion', badge: 'Certificaciones', desc: 'Cursos en normas ISO, CMMI, Scrum, PMI y Programación Neurolingüística ejecutiva.' },
  ];

  const filtered = selectedCat === 'todos'
    ? servicesList
    : servicesList.filter((s) => s.cat === selectedCat);

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        <SectionHeader
          eyebrow="Catálogo Oficial"
          title="Nuestras 14 Líneas de Soluciones"
          subtitle="Explora nuestras especialidades tecnológicas, consultoría estratégica y desarrollo de talento."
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
                  <span className="text-xs font-mono uppercase text-bone-400">{item.cat}</span>
                </div>
                <h3 className="text-lg font-display font-bold text-bone-50 mb-3">{item.name}</h3>
                <p className="text-sm text-bone-300 leading-relaxed mb-6">{item.desc}</p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  to={`/contacto?servicio=${item.id}`}
                  className="text-xs font-semibold text-gold-300 hover:text-gold-200 transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Cotizar servicio</span>
                </Link>
                <ArrowRight className="w-4 h-4 text-teal-300" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
