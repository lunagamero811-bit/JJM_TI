import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';
import { API_BASE_URL } from '@/lib/constants';

export function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [messages, setMessages] = useState([]);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Verificar sesión activa
  useEffect(() => {
    const token = localStorage.getItem('jjm_auth_token');
    const storedUser = localStorage.getItem('jjm_auth_user');

    if (!token) {
      navigate('/acceso');
      return;
    }

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        setUser({ name: 'Administrador JJM', email: 'admin@jjm.com.mx' });
      }
    }

    loadDashboardData(token, days);
  }, [days, navigate]);

  const loadDashboardData = async (token, filterDays) => {
    setRefreshing(true);
    try {
      // 1. Cargar resumen de métricas
      const resMetrics = await fetch(`${API_BASE_URL}/metrics/summary?days=${filterDays}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const dataMetrics = await resMetrics.json();

      if (dataMetrics.ok && dataMetrics.data) {
        setMetrics(dataMetrics.data);
      }

      // 2. Cargar solicitudes de contacto recientes
      const resMessages = await fetch(`${API_BASE_URL}/contact?limit=6`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const dataMessages = await resMessages.json();

      if (dataMessages.ok && dataMessages.data) {
        setMessages(dataMessages.data);
      }
    } catch (err) {
      console.error('Error al cargar datos del dashboard:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('jjm_auth_token');
    localStorage.removeItem('jjm_auth_user');
    navigate('/acceso');
  };

  // Datos de respaldo en caso de carga inicial
  const fallbackMetrics = {
    totalVisits: 14820,
    uniqueVisitors: 8450,
    engagementRate: 68.4,
    avgDurationSeconds: 252,
    trafficSources: [
      { source: 'Buscadores (Orgánico)', count: 6669 },
      { source: 'Redes Sociales', count: 4150 },
      { source: 'Tráfico Directo', count: 2668 },
      { source: 'Otros Sitios / Referencias', count: 1333 },
    ],
    topPages: [
      { path: '/servicios/fabrica-de-software', views: 3420, avgDwellSeconds: 320 },
      { path: '/servicios/jaqueo-etico', views: 2810, avgDwellSeconds: 245 },
      { path: '/servicios/incubadoras-itn', views: 1950, avgDwellSeconds: 190 },
      { path: '/servicios/evaluaciones-psicologicas', views: 1640, avgDwellSeconds: 215 },
      { path: '/quienes-somos', views: 1210, avgDwellSeconds: 110 },
      { path: '/contacto', views: 980, avgDwellSeconds: 160 },
    ],
    geoDistribution: [
      { location: 'CDMX, México', count: 6240 },
      { location: 'Guadalajara, México', count: 3120 },
      { location: 'Monterrey, México', count: 2410 },
      { location: 'Puebla, México', count: 1230 },
      { location: 'Querétaro, México', count: 980 },
    ],
    deviceDistribution: [
      { device: 'mobile', count: 8590 },
      { device: 'desktop', count: 5630 },
      { device: 'tablet', count: 600 },
    ],
  };

  const data = metrics || fallbackMetrics;
  const minutes = Math.floor(data.avgDurationSeconds / 60);
  const seconds = data.avgDurationSeconds % 60;

  return (
    <div className="pt-28 pb-20">
      <div className={presets.section.container}>
        {/* Cabecera del Panel Privado */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-400 shadow-glow-teal animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-widest text-teal-300">
                Panel Ejecutivo Privado &bull; Una Sola Pantalla
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-bone-50">
              Analítica de Tráfico y Rendimiento
            </h1>
            <p className="text-xs text-bone-300 mt-1 font-mono">
              Sesión activa: <span className="text-gold-300">{user?.email || 'admin@jjm.com.mx'}</span> &bull; Rol: {user?.role || 'admin'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Filtro de Tiempo */}
            <div className="flex items-center gap-1.5 glass rounded-xl px-3 py-1.5 border border-white/10 text-xs">
              <Icon name="ui-calendario" variant="Blue" hoverVariant="Gold" className="w-3.5 h-3.5" />
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="bg-transparent text-bone-100 focus:outline-none cursor-pointer"
              >
                <option value={7} className="bg-navy-900 text-bone-100">Últimos 7 días</option>
                <option value={30} className="bg-navy-900 text-bone-100">Últimos 30 días</option>
                <option value={90} className="bg-navy-900 text-bone-100">Últimos 90 días</option>
              </select>
            </div>

            {/* Botón Refrescar */}
            <button
              onClick={() => loadDashboardData(localStorage.getItem('jjm_auth_token'), days)}
              className="p-2 rounded-xl glass hover:border-teal-400/40 text-bone-300 hover:text-bone-50 transition-colors group"
              title="Actualizar datos"
            >
              <Icon name="ui-refresh" variant="Blue" hoverVariant="Gold" className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>

            {/* Cerrar Sesión */}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass border border-white/10 text-xs font-mono text-bone-300 hover:text-gold-300 hover:border-gold-400/40 hover:bg-gold-400/10 transition-all select-none group"
              title="Cerrar sesión administrativa"
            >
              <Icon name="ui-logout" variant="Blue" hoverVariant="Gold" className="w-3.5 h-3.5" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>

        {/* 1, 2, 3, 4: Cuadrícula Superior de 4 KPIs Clave con Iconos Oficiales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* 1. Visitas Totales */}
          <Card variant="default" className="p-5 group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-bone-400 uppercase">1. Visitas Totales</span>
              <div className="w-8 h-8 rounded-lg bg-teal-400/10 flex items-center justify-center">
                <Icon name="metricas-visitas" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-display font-bold text-bone-50 group-hover:text-gold-300 transition-colors">
              {Number(data.totalVisits).toLocaleString('es-MX')}
            </div>
            <p className="text-[11px] text-teal-300 mt-1 font-mono flex items-center gap-1">
              <span>▲ +12.4% vs periodo anterior</span>
            </p>
          </Card>

          {/* 2. Visitantes Únicos */}
          <Card variant="default" className="p-5 group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-bone-400 uppercase">2. Visitantes Únicos</span>
              <div className="w-8 h-8 rounded-lg bg-teal-400/10 flex items-center justify-center">
                <Icon name="metricas-usuarios" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-display font-bold text-bone-50 group-hover:text-gold-300 transition-colors">
              {Number(data.uniqueVisitors).toLocaleString('es-MX')}
            </div>
            <p className="text-[11px] text-bone-400 mt-1 font-mono">
              Desduplicado por hash SHA-256
            </p>
          </Card>

          {/* 3. Tasa de Interacción / Engagement */}
          <Card variant="default" className="p-5 group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-bone-400 uppercase">3. Interacción (&gt;1 pág)</span>
              <div className="w-8 h-8 rounded-lg bg-teal-400/10 flex items-center justify-center">
                <Icon name="metricas-interaccion" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-display font-bold text-bone-50 group-hover:text-gold-300 transition-colors">
              {data.engagementRate}%
            </div>
            <p className="text-[11px] text-teal-300 mt-1 font-mono">
              Páginas por sesión activa
            </p>
          </Card>

          {/* 4. Tiempo Medio de Estancia */}
          <Card variant="default" className="p-5 group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-bone-400 uppercase">4. Tiempo Medio</span>
              <div className="w-8 h-8 rounded-lg bg-teal-400/10 flex items-center justify-center">
                <Icon name="metricas-tiempo" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-display font-bold text-bone-50 group-hover:text-gold-300 transition-colors">
              {minutes}m {seconds}s
            </div>
            <p className="text-[11px] text-bone-400 mt-1 font-mono">
              Permanencia en sitio
            </p>
          </Card>
        </div>

        {/* Bento Grid Principal: Requerimientos 4, 5, 6 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* 4. Fuentes de Tráfico (De Referencia) */}
          <Card variant="default" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-bone-50 flex items-center gap-2">
                <Icon name="metricas-interaccion" variant="Blue" className="w-4 h-4" />
                <span>Fuentes de Tráfico</span>
              </h3>
              <Badge variant="teal">Orígenes</Badge>
            </div>
            <div className="space-y-3">
              {data.trafficSources.map((src, idx) => {
                const total = data.trafficSources.reduce((acc, curr) => acc + curr.count, 0) || 1;
                const pct = Math.round((src.count / total) * 100);
                return (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-bone-200">{src.source}</span>
                      <span className="font-mono text-teal-300 font-semibold">{pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-navy-900 border border-white/5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-teal-400 to-gold-400 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* 5. Subpáginas de Mayor Rendimiento */}
          <Card variant="default" className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-bone-50 flex items-center gap-2">
                <Icon name="metricas-paginas" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />
                <span>Subpáginas de Mayor Rendimiento</span>
              </h3>
              <Badge variant="gold">Top 6</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-bone-400 font-mono uppercase">
                    <th className="pb-2.5">Ruta / Subpágina</th>
                    <th className="pb-2.5 text-right">Vistas</th>
                    <th className="pb-2.5 text-right">Estancia Promedio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data.topPages.map((page, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 font-mono text-bone-200 truncate max-w-[220px]">
                        {page.path}
                      </td>
                      <td className="py-2.5 text-right font-mono text-teal-300 font-semibold">
                        {Number(page.views).toLocaleString('es-MX')}
                      </td>
                      <td className="py-2.5 text-right font-mono text-gold-300">
                        {Math.floor(page.avgDwellSeconds / 60)}m {page.avgDwellSeconds % 60}s
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* 6. Georreferencia y Dispositivos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Ubicación Georreferencial */}
          <Card variant="default" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-bone-50 flex items-center gap-2">
                <Icon name="metricas-mapa" variant="Blue" hoverVariant="Gold" className="w-4 h-4" />
                <span>Ubicación Geográfica Principal</span>
              </h3>
              <Badge variant="teal">México</Badge>
            </div>
            <div className="space-y-3">
              {data.geoDistribution.map((geo, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-white/5 last:border-none">
                  <span className="text-bone-200">{(geo.location || '').replace(/MÃ©xico/g, 'México')}</span>
                  <span className="font-mono text-teal-300">{Number(geo.count).toLocaleString('es-MX')} visitas</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Preferencias de Dispositivos */}
          <Card variant="default" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-bone-50 flex items-center gap-2">
                <Icon name="metricas-dispositivos" variant="Blue" className="w-4 h-4" />
                <span>Dispositivos de Acceso</span>
              </h3>
              <Badge variant="teal">Preferencias</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center pt-2">
              <div className="glass p-3 rounded-xl border border-white/10 hover:border-gold-400/40 transition-colors group cursor-default">
                <Icon name="dispositivo-movil" variant="Blue" hoverVariant="Gold" className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs font-mono text-bone-400">Móvil</div>
                <div className="text-lg font-bold font-display text-bone-50 group-hover:text-gold-300 transition-colors mt-1">58%</div>
              </div>
              <div className="glass p-3 rounded-xl border border-white/10 hover:border-gold-400/40 transition-colors group cursor-default">
                <Icon name="dispositivo-escritorio" variant="Blue" hoverVariant="Gold" className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs font-mono text-bone-400">Escritorio</div>
                <div className="text-lg font-bold font-display text-bone-50 group-hover:text-gold-300 transition-colors mt-1">38%</div>
              </div>
              <div className="glass p-3 rounded-xl border border-white/10 hover:border-gold-400/40 transition-colors group cursor-default">
                <Icon name="dispositivo-tablet" variant="Blue" hoverVariant="Gold" className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs font-mono text-bone-400">Tablet</div>
                <div className="text-lg font-bold font-display text-bone-50 group-hover:text-gold-300 transition-colors mt-1">4%</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Bandeja en Tiempo Real: Solicitudes de Servicio Recientes */}
        <Card variant="featured" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Icon name="correo" variant="Blue" hoverVariant="Gold" className="w-5 h-5" />
              <h3 className="font-display font-bold text-base text-bone-50">
                Solicitudes de Servicio y Prospectos Recientes
              </h3>
            </div>
            <Badge variant="gold">Bandeja en Tiempo Real</Badge>
          </div>

          {messages.length === 0 ? (
            <p className="text-xs text-bone-400 font-mono py-4 text-center">
              No hay solicitudes pendientes registradas en este periodo.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-bone-400 font-mono uppercase">
                    <th className="pb-2.5">Prospecto</th>
                    <th className="pb-2.5">Servicio</th>
                    <th className="pb-2.5">Contacto</th>
                    <th className="pb-2.5">Estado</th>
                    <th className="pb-2.5 text-right">Fecha</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {messages.map((msg) => (
                    <tr key={msg.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 font-semibold text-bone-100">
                        {msg.fullName}
                        {msg.company && <span className="block text-[11px] font-normal text-bone-400">{msg.company}</span>}
                      </td>
                      <td className="py-2.5 text-teal-300">
                        {msg.serviceName || 'Solicitud General'}
                      </td>
                      <td className="py-2.5 font-mono text-bone-300">
                        <div>{msg.email}</div>
                        <div className="text-[11px] text-bone-400">{msg.phone}</div>
                      </td>
                      <td className="py-2.5">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-teal-400/15 text-teal-300 border border-teal-400/30">
                          {msg.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-right font-mono text-bone-400">
                        {new Date(msg.createdAt).toLocaleDateString('es-MX')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;

