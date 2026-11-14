import React from 'react';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';

/**
 * Insignia / Badge Maestro de JJM
 * @param {'teal'|'gold'|'neutral'|'success'|'warning'|'danger'} variant
 */
export function Badge({ variant = 'teal', icon, className, children, ...props }) {
  const variantClass = presets.badge[variant] || presets.badge.teal;

  return (
    <span className={cn(presets.badge.base, variantClass, className)} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
