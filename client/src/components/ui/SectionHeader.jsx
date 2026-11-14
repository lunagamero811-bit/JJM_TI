import React from 'react';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';

/**
 * Encabezado de Sección Maestro de JJM (Eyebrow, Título Display, Subtítulo)
 * @param {'left'|'center'} align - Alineación de texto
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  titleClassName,
}) {
  return (
    <div
      className={cn(
        presets.section.headerWrapper,
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && <span className={presets.section.eyebrow}>{eyebrow}</span>}
      {title && (
        <h2 className={cn(presets.section.title, titleClassName)}>{title}</h2>
      )}
      {subtitle && <p className={presets.section.subtitle}>{subtitle}</p>}
    </div>
  );
}
