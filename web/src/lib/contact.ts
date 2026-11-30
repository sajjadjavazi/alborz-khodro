import { site, primaryPhone } from '../data/site';
import { TODO } from '../data/types';
import { faNum } from './faNum';

/** `tel:` href for a local Iranian number (0912… → +98912…), or null while TODO. */
export function telHref(p: string | typeof TODO = primaryPhone): string | null {
  if (p === TODO) return null;
  const digits = p.replace(/\D/g, '').replace(/^0+/, '');
  return `tel:+98${digits}`;
}

/** Persian-digit display of a phone number, or null while TODO. */
export function phoneDisplay(p: string | typeof TODO = primaryPhone): string | null {
  return p === TODO ? null : faNum(p);
}

export const hasPhone = primaryPhone !== TODO;
export { site };
