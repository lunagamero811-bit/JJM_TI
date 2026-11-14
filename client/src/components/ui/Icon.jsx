import React from 'react';
import { getIcon } from '@/lib/icons';
import { cn } from '@/lib/cn';

/**
 * Componente atómico para renderizar cualquier icono oficial de JJM
 * 
 * @param {Object} props
 * @param {string} props.name - Identificador del icono (ej. 'facebook', 'fabrica-software')
 * @param {'Gold'|'Blue'|'Light'|'gold'|'blue'|'light'} [props.variant='Gold'] - Variante de color
 * @param {string} [props.className] - Clases de Tailwind (ej. 'w-5 h-5')
 * @param {string} [props.alt] - Texto alternativo
 */
export function Icon({ name, variant = 'Gold', className = 'w-5 h-5', alt, ...rest }) {
  const src = getIcon(name, variant);

  if (!src) {
    return <span className={cn('inline-block bg-white/10 rounded', className)} aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={alt || name}
      className={cn('inline-block object-contain shrink-0 select-none', className)}
      loading="lazy"
      draggable={false}
      {...rest}
    />
  );
}

export default Icon;

