import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Background } from '@/components/layout/Background';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { API_BASE_URL } from '@/lib/constants';

// Vistas con Lazy Loading obligatorio para máximo rendimiento (Regla 10)
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const Clients = lazy(() => import('@/pages/Clients'));
const Publications = lazy(() => import('@/pages/Publications'));
const Contact = lazy(() => import('@/pages/Contact'));
const Login = lazy(() => import('@/pages/Login'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const NotFound = lazy(() => import('@/pages/NotFound'));

/**
 * Desplaza la ventana hacia la parte superior y registra métricas de navegación de forma no intrusiva
 */
function RouteObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Registro de página vista para el panel de analítica oficial (Requerimientos 1, 2, 5 de Pestañas.docx)
    try {
      fetch(`${API_BASE_URL}/metrics/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: pathname,
          referrer: document.referrer || null,
          device: window.innerWidth < 768 ? 'mobile' : 'desktop',
          durationSeconds: 15,
        }),
      }).catch(() => {});
    } catch (e) {
      // Ignorar errores de métricas en offline
    }
  }, [pathname]);

  return null;
}

/**
 * Fallback de carga con diseño satinado
 */
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-teal-400 border-t-transparent animate-spin" />
      <span className="text-xs font-mono text-bone-400 uppercase tracking-widest">
        Cargando experiencia...
      </span>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <RouteObserver />
      <div className="relative min-h-screen bg-navy-950 text-bone-50 flex flex-col overflow-x-hidden selection:bg-gold-400 selection:text-navy-950">
        {/* Fondo con Auroras y Circuitos Oficiales */}
        <Background />

        {/* Barra de Navegación Principal */}
        <Navbar />

        {/* Contenido Principal con Suspense */}
        <main className="flex-1 relative z-10">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quienes-somos" element={<About />} />
              <Route path="/servicios" element={<Services />} />
              <Route path="/servicios/:slug" element={<ServiceDetail />} />
              <Route path="/clientes" element={<Clients />} />
              <Route path="/publicaciones" element={<Publications />} />
              <Route path="/publicaciones/panel" element={<Dashboard />} />
              <Route path="/acceso" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        {/* Pie de Página Corporativo */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
