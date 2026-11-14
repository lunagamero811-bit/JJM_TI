import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combina condicionalmente clases de Tailwind resolviendo conflictos de especificidad
 * @param {...any} inputs - Clases, condiciones u objetos
 * @returns {string} Cadena optimizada de clases
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
