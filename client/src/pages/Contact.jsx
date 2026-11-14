import React, { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { presets } from '@/styles/presets';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/lib/constants';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2, Sparkles } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'fabrica-de-software',
    type: 'solicitud', // 'solicitud' o 'buzon'
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // En Fase 3 se conecta a la API REST de Express 5
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        <SectionHeader
          eyebrow="Contacto y Cotizaciones"
          title="Iniciemos tu próximo proyecto"
          subtitle="Ponte en contacto con nuestros consultores expertos para recibir una propuesta a la medida de tu organización o emprendimiento."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Formulario (7 columnas) */}
          <div className="lg:col-span-7">
            <Card variant="featured" className="p-6 md:p-8">
              {/* Selector de modo: Solicitud de servicio vs Buzón de sugerencias */}
              <div className="flex rounded-xl bg-navy-950/80 p-1 mb-8 border border-white/10">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'solicitud' })}
                  className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    formData.type === 'solicitud'
                      ? 'bg-gold-400 text-navy-950 shadow-glow-gold'
                      : 'text-bone-300 hover:text-bone-50'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Solicitar Servicio</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'buzon' })}
                  className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    formData.type === 'buzon'
                      ? 'bg-teal-400 text-navy-950 shadow-glow-teal'
                      : 'text-bone-300 hover:text-bone-50'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Buzón de Quejas y Sugerencias</span>
                </button>
              </div>

              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-teal-400/20 text-teal-300 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-bone-50 mb-2">
                    ¡Mensaje recibido con éxito!
                  </h3>
                  <p className="text-sm text-bone-300 max-w-sm mx-auto mb-6">
                    Uno de nuestros consultores de JJM revisará tu solicitud y te contactará en menos de 24 horas hábiles.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Nombre completo *"
                      placeholder="Ej. Ing. Carlos Mendoza"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                      label="Correo electrónico *"
                      type="email"
                      placeholder="nombre@empresa.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Teléfono de contacto *"
                      type="tel"
                      placeholder="(55) 0000 0000"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <Input
                      label="Empresa u Organización"
                      placeholder="Nombre de tu empresa o negocio"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>

                  {formData.type === 'solicitud' && (
                    <div>
                      <label className={presets.form.label}>Servicio de interés</label>
                      <select
                        className={presets.form.select}
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option value="fabrica-de-software" className="bg-navy-900">Fábrica de Software a la Medida</option>
                        <option value="jaqueo-etico" className="bg-navy-900">Jaqueo Ético y Pentesting</option>
                        <option value="seguridad-informatica" className="bg-navy-900">Seguridad Informática y SOC</option>
                        <option value="gestion-procesos" className="bg-navy-900">Gestión de Procesos (BPM & Lean)</option>
                        <option value="gestion-proyectos" className="bg-navy-900">Gestión de Proyectos (PMO & Scrum)</option>
                        <option value="auditoria" className="bg-navy-900">Auditoría Integral (TI, Calidad, Legal)</option>
                        <option value="incubadoras-itn" className="bg-navy-900">Incubadoras ITN (Ideas, Talento y Negocio)</option>
                        <option value="evaluaciones-nom-035" className="bg-navy-900">Evaluaciones Psicológicas y NOM-035</option>
                        <option value="capacitacion-iso" className="bg-navy-900">Capacitación y Certificaciones ISO/CMMI</option>
                        <option value="licenciamiento" className="bg-navy-900">Licenciamiento de Software y Hardware</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className={presets.form.label}>
                      {formData.type === 'solicitud' ? 'Detalles de tu proyecto o solicitud *' : 'Mensaje, queja o sugerencia *'}
                    </label>
                    <textarea
                      className={presets.form.textarea}
                      placeholder={
                        formData.type === 'solicitud'
                          ? 'Cuéntanos brevemente sobre tus requerimientos, tiempos y alcance estimado...'
                          : 'Escribe aquí tu retroalimentación para ayudarnos a mejorar continuamente...'
                      }
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full mt-4"
                    icon={<Send className="w-4 h-4 text-navy-950" />}
                  >
                    {formData.type === 'solicitud' ? 'Enviar Solicitud de Cotización' : 'Enviar Sugerencia al Buzón'}
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Información y Canales Directos (5 columnas) */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="default" className="p-6 md:p-8">
              <h3 className="text-xl font-display font-bold text-bone-50 mb-4">
                Atención Corporativa Directa
              </h3>
              <ul className="space-y-4 text-sm text-bone-300">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Ubicación</strong>
                    <span>{CONTACT_INFO.address}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Teléfono</strong>
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-bone-50 transition-colors">
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Correo Electrónico</strong>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-bone-50 transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Horario de Atención</strong>
                    <span>{CONTACT_INFO.schedule}</span>
                  </div>
                </li>
              </ul>

              {/* Botón directo de WhatsApp */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button variant="secondary" size="md" className="w-full text-xs">
                    💬 Contactar por WhatsApp de Inmediato
                  </Button>
                </a>
              </div>
            </Card>

            {/* Mapa de Ubicación en Tiempo Real (Requerimiento oficial de Pestañas.docx) */}
            <Card variant="default" className="p-3 overflow-hidden">
              <iframe
                title="Ubicación JJM Tecnologías Innovadoras"
                src={CONTACT_INFO.locationMapEmbedUrl}
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl w-full"
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
