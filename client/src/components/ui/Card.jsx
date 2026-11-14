import React from 'react';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';

/**
 * Componente Tarjeta Maestra de JJM con Glassmorphism Satinado
 * @param {'default'|'interactive'|'featured'|'stat'} variant - Estilo de tarjeta
 */
export function Card({ variant = 'default', className, children, ...props }) {
  const variantClass = presets.card[variant] || presets.card.default;

  return (
    <div className={cn(presets.card.base, variantClass, className)} {...props}>
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('p-6 pb-3', className)} {...props}>
      {children}
    </div>
  );
};

Card.Body = function CardBody({ className, children, ...props }) {
  return (
    <div className={cn('p-6 pt-0 flex-1', className)} {...props}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn('p-6 pt-3 border-t border-white/10 flex items-center justify-between', className)}
      {...props}
    >
      {children}
    </div>
  );
};
