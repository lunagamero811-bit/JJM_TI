import React from 'react';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';

/**
 * Componente Botón Maestro de JJM
 * @param {'primary'|'secondary'|'ghost'|'danger'} variant - Estilo visual
 * @param {'sm'|'md'|'lg'} size - Tamaño del botón
 * @param {React.ReactNode} icon - Ícono opcional a la izquierda
 * @param {React.ReactNode} iconRight - Ícono opcional a la derecha
 * @param {boolean} isLoading - Muestra spinner de carga
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  isLoading = false,
  className,
  children,
  disabled,
  as: Component = 'button',
  ...props
}) {
  const variantClass = presets.button[variant] || presets.button.primary;
  const sizeClass = presets.button.size[size] || presets.button.size.md;

  return (
    <Component
      className={cn(presets.button.base, variantClass, sizeClass, 'group', className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      <span>{children}</span>
      {iconRight && !isLoading && <span className="shrink-0">{iconRight}</span>}
    </Component>
  );
}
