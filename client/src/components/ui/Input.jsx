import React from 'react';
import { presets } from '@/styles/presets';
import { cn } from '@/lib/cn';

/**
 * Componente Input Maestro de JJM
 * Cumple con altura táctil mínima de 44px y tipografía anti-zoom para iOS (text-base).
 */
export const Input = React.forwardRef(function Input(
  { label, error, helper, icon, iconRight, className, id, ...props },
  ref
) {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className={presets.form.label}>
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3.5 text-bone-400 pointer-events-none shrink-0">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            presets.form.input,
            icon && 'pl-11',
            iconRight && 'pr-11',
            error && 'border-red-400/60 focus:border-red-400 focus:ring-red-400/20',
            className
          )}
          {...props}
        />
        {iconRight && (
          <div className="absolute right-3.5 flex items-center shrink-0">
            {iconRight}
          </div>
        )}
      </div>
      {error && <p className={presets.form.error}>{error}</p>}
      {helper && !error && <p className={presets.form.helper}>{helper}</p>}
    </div>
  );
});
