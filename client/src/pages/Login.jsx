import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';
import { API_BASE_URL } from '@/lib/constants';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error?.message || 'Credenciales incorrectas');
      }

      // Guardar token y datos del usuario en almacenamiento local
      if (data.data?.token) {
        localStorage.setItem('jjm_auth_token', data.data.token);
        localStorage.setItem('jjm_auth_user', JSON.stringify(data.data.user));
      }

      // Redirigir al panel ejecutivo de métricas
      navigate('/publicaciones/panel');
    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        setError('No se pudo establecer conexión con el servidor backend (puerto 3000). Asegúrate de que el servidor esté activo.');
      } else {
        setError(err.message || 'Credenciales incorrectas');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-[85vh] flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-4">
        {/* Cabecera */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-brand p-[1px] shadow-glow-gold mb-4">
            <div className="w-full h-full bg-navy-950 rounded-[15px] flex items-center justify-center">
              <Icon name="candado" variant="Gold" className="w-6 h-6" />
            </div>
          </div>
          <span className="block text-xs uppercase font-mono tracking-widest text-teal-300 mb-1">
            Portal Privado de Autoridad
          </span>
          <h1 className="font-display font-bold text-2xl text-bone-50">
            Acceso Administrativo
          </h1>
          <p className="text-xs text-bone-300 mt-2">
            Panel ejecutivo y métricas de desempeño de JJM Tecnologías Innovadoras.
          </p>
        </div>

        {/* Tarjeta de Login */}
        <Card variant="featured" className="p-6 sm:p-8">
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs animate-fade-up">
              <Icon name="alerta" variant="Light" className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={presets.form.label}>
                Correo Corporativo
              </label>
              <div className="relative">
                <Input
                  type="email"
                  name="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@empresa.com"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className={presets.form.label}>
                Contraseña
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  disabled={loading}
                  iconRight={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="p-1 rounded-lg text-teal-300 hover:text-gold-300 transition-colors focus:outline-none focus:ring-1 focus:ring-teal-400/40"
                      title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                    >
                      <Icon
                        name={showPassword ? 'ui-ojo-abierto' : 'ui-ojo-tachado'}
                        variant={showPassword ? 'Gold' : 'Blue'}
                        hoverVariant="Gold"
                        className="w-4 h-4"
                      />
                    </button>
                  }
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              disabled={loading}
              icon={loading ? null : <Icon name="categoria-seguridad" variant="Dark" className="w-4 h-4" />}
              iconRight={loading ? null : <Icon name="flecha-derecha" variant="Dark" className="w-4 h-4" />}
            >
              {loading ? 'Validando credenciales...' : 'Ingresar al panel'}
            </Button>
          </form>
        </Card>

        {/* Enlace de regreso */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-bone-400 hover:text-gold-300 transition-colors font-mono group"
          >
            <Icon name="flecha-izquierda" variant="Blue" hoverVariant="Gold" className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Volver al sitio público</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

