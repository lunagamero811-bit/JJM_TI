import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4">
      <div className="glass p-8 md:p-12 rounded-3xl max-w-lg text-center">
        <span className="font-mono text-5xl md:text-6xl font-bold text-gradient-brand block mb-4">
          404
        </span>
        <h1 className="text-2xl font-display font-bold text-bone-50 mb-3">
          Página no encontrada
        </h1>
        <p className="text-sm text-bone-300 leading-relaxed mb-8">
          La ruta a la que intentas acceder no existe o fue reubicada en el nuevo diseño de la plataforma.
        </p>
        <Link to="/">
          <Button variant="primary" size="md" icon={<Icon name="flecha-izquierda" variant="Dark" className="w-4 h-4" />}>
            Volver a la Página Principal
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
