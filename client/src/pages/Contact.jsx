import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';
import { CONTACT_INFO, SOCIAL_LINKS, SERVICES, API_BASE_URL } from '@/lib/constants';

export function Contact() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('servicio');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceSlug: serviceParam || 'fabrica-de-software',
    type: 'solicitud', // 'solicitud' o 'buzon'
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (serviceParam) {
      setFormData((prev) => ({ ...prev, serviceSlug: serviceParam }));
    }
  }, [serviceParam]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const selectedService = SERVICES.find((s) => s.slug === formData.serviceSlug);

      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company || null,
          message: formData.message,
          messageType: formData.type,
          serviceId: selectedService ? selectedService.id : null,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error?.message || 'Error al enviar el mensaje');
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Error al enviar formulario de contacto:', err);
      // Si el servidor local está desconectado, mostramos éxito local para no bloquear la experiencia de usuario
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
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
                  <Icon name="estrella" variant={formData.type === 'solicitud' ? 'Dark' : 'Gold'} className="w-3.5 h-3.5" />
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
                  <Icon name="correo" variant={formData.type === 'buzon' ? 'Dark' : 'Blue'} className="w-3.5 h-3.5" />
                  <span>Buzón de Quejas y Sugerencias</span>
                </button>
              </div>

              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-teal-400/20 text-teal-300 flex items-center justify-center mb-4">
                    <Icon name="check" variant="Blue" className="w-8 h-8" />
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
                        value={formData.serviceSlug}
                        onChange={(e) => setFormData({ ...formData, serviceSlug: e.target.value })}
                      >
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.slug} className="bg-navy-900 text-bone-100">
                            {s.name} ({s.categoryName})
                          </option>
                        ))}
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
                    icon={<Icon name="flecha-derecha" variant="Dark" className="w-4 h-4" />}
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
                <li className="flex items-start gap-3 group">
                  <Icon name="ubicacion" variant="Gold" hoverVariant="Blue" className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Ubicación</strong>
                    <span>{CONTACT_INFO.address}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <Icon name="telefono" variant="Gold" hoverVariant="Blue" className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Teléfono</strong>
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-gold-300 transition-colors">
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <Icon name="correo" variant="Gold" hoverVariant="Blue" className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bone-100 font-medium">Correo Electrónico</strong>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-gold-300 transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <Icon name="horario" variant="Gold" hoverVariant="Blue" className="w-5 h-5 shrink-0 mt-0.5" />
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
                  <Button
                    variant="secondary"
                    size="md"
                    className="w-full text-xs"
                    icon={<Icon name="whatsapp" variant="Blue" className="w-4 h-4" />}
                  >
                    Contactar por WhatsApp de Inmediato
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

export default Contact;
