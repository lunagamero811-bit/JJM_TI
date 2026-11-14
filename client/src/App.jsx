import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Background } from '@/components/layout/Background';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

// Vistas
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Services } from '@/pages/Services';
import { Clients } from '@/pages/Clients';
import { Publications } from '@/pages/Publications';
import { Contact } from '@/pages/Contact';
import { NotFound } from '@/pages/NotFound';

/**
 * Desplaza la ventana hacia la parte superior al cambiar de ruta
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen bg-navy-950 text-bone-50 flex flex-col overflow-x-hidden selection:bg-gold-400 selection:text-navy-950">
        {/* Fondo con Auroras y Circuitos Oficiales */}
        <Background />

        {/* Barra de Navegación Principal */}
        <Navbar />

        {/* Contenido Principal */}
        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<About />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/clientes" element={<Clients />} />
            <Route path="/publicaciones" element={<Publications />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Pie de Página Corporativo */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
