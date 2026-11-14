import React from 'react';
import { getIcon } from '@/lib/icons';
import { cn } from '@/lib/cn';

/**
 * Componente atómico para renderizar cualquier icono oficial de JJM
 * 
 * @param {Object} props
 * @param {string} props.name - Identificador del icono (ej. 'facebook', 'fabrica-software')
 * @param {'Gold'|'Blue'|'Light'|'gold'|'blue'|'light'} [props.variant='Gold'] - Variante de color oficial
 * @param {'Gold'|'Blue'|'Light'|'gold'|'blue'|'light'} [props.hoverVariant] - Variante al hacer hover
 * @param {string} [props.className] - Clases de Tailwind (ej. 'w-5 h-5')
 * @param {string} [props.alt] - Texto alternativo
 */
export function Icon({
  name,
  variant = 'Gold',
  hoverVariant,
  className = 'w-5 h-5',
  alt,
  ...rest
}) {
  const normVariant = variant || 'Gold';
  const normHoverVariant = hoverVariant || '';

  const baseSrc = getIcon(name, normVariant);
  const hoverSrc = normHoverVariant ? getIcon(name, normHoverVariant) : null;

  if (!baseSrc) {
    return <span className={cn('inline-block bg-white/10 rounded', className)} aria-hidden="true" />;
  }

  // Si no se especificó hoverVariant o es la misma variante
  if (!hoverSrc || normHoverVariant.toLowerCase() === normVariant.toLowerCase()) {
    return (
      <img
        src={baseSrc}
        alt={alt || name}
        className={cn(
          'inline-block object-contain shrink-0 select-none transition-all duration-300',
          className
        )}
        loading="lazy"
        draggable={false}
        {...rest}
      />
    );
  }

  // Con hoverVariant: renderiza ambas variantes con transición suave de opacidad por CSS
  return (
    <span className={cn('relative inline-flex items-center justify-center shrink-0 select-none group/icon', className)}>
      <img
        src={baseSrc}
        alt={alt || name}
        className={cn(
          'w-full h-full object-contain transition-opacity duration-300',
          'group-hover:opacity-0 group-hover/icon:opacity-0'
        )}
        loading="lazy"
        draggable={false}
        {...rest}
      />
      <img
        src={hoverSrc}
        alt={alt || name}
        className={cn(
          'absolute inset-0 w-full h-full object-contain transition-opacity duration-300 opacity-0 pointer-events-none',
          'group-hover:opacity-100 group-hover/icon:opacity-100'
        )}
        loading="lazy"
        draggable={false}
        aria-hidden="true"
      />
    </span>
  );
}

export default Icon;

