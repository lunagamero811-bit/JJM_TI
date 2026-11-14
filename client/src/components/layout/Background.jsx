import React from 'react';

/**
 * Fondo Ambiental Oficial de JJM Tecnologías Innovadoras
 * Combina auroras satinadas en teal y dorado con patrón de circuitos sutiles.
 */
export function Background() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Patrón de circuitos sutiles */}
      <div className="absolute inset-0 circuit-grid opacity-40" />

      {/* Aurora Teal Superior Izquierda */}
      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full
                   bg-teal-500/10 blur-[130px] animate-pulse-glow"
      />

      {/* Aurora Dorada Superior Derecha */}
      <div
        className="absolute -top-32 -right-32 w-[650px] h-[650px] rounded-full
                   bg-gold-400/10 blur-[150px] animate-pulse-glow"
        style={{ animationDelay: '3s' }}
      />

      {/* Aurora Central Inferior de Profundidad */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full
                   bg-navy-800/40 blur-[160px]"
      />
    </div>
  );
}
