import type { Money } from './types';

/** Formata um valor em euros no formato português (ex.: 1 234,50 €). */
export function formatPrice(m: Money): string {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: m.currency }).format(m.amount / 100);
}
