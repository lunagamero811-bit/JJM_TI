import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Key, ShieldCheck, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { presets } from '@/styles/presets';
import { API_BASE_URL } from '@/lib/constants';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Relleno rápido para pruebas del equipo
  const fillDemoCredentials = () => {
    setEmail('admin@jjm.com.mx');
    setPassword('Admin123!*');
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({ email, password }),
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
      setError(err.message || 'No se pudo conectar con el servidor');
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
              <Lock className="w-5 h-5 text-gold-400" />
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
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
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
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@jjm.com.mx"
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
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  disabled={loading}
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              disabled={loading}
              icon={loading ? null : <ShieldCheck className="w-4 h-4 text-navy-950" />}
              iconRight={loading ? null : <ArrowRight className="w-4 h-4" />}
            >
              {loading ? 'Validando credenciales...' : 'Ingresar al panel'}
            </Button>
          </form>

          {/* Acceso Rápido para Pruebas Internas */}
          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="inline-flex items-center gap-1.5 text-xs text-teal-300/80 hover:text-teal-300 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-gold-400" />
              <span>Autocompletar credenciales de prueba</span>
            </button>
          </div>
        </Card>

        {/* Enlace de regreso */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-xs text-bone-400 hover:text-bone-200 transition-colors font-mono"
          >
            &larr; Volver al sitio público
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

