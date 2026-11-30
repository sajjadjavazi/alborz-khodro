import type { ImageMetadata } from 'astro';
import chery from '../assets/brands/chery.svg?raw';
import geely from '../assets/brands/geely.svg?raw';
import jac from '../assets/brands/jac.svg?raw';
import haval from '../assets/brands/haval.svg?raw';
import exeed from '../assets/brands/exeed.svg?raw';
import dongfeng from '../assets/brands/dongfeng.svg?raw';
import baic from '../assets/brands/baic.svg?raw';
// Fownix: official logo not found; falls back to a text wordmark (see assets/brands/SOURCES.md). Add fownix.svg + import to replace.

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/cars/*.{webp,jpg,png}', { eager: true });
const car = (slug: string): ImageMetadata | undefined =>
  Object.entries(photos).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === slug)?.[1].default;

export interface Model { slug: string; nameFa: string; nameEn: string; image?: ImageMetadata }
export interface Brand {
  slug: string; nameFa: string; nameEn: string;
  logo?: string; /* raw single-color SVG (currentColor) */ logoScale?: number;
  models: Model[];
}
const m = (slug: string, nameFa: string, nameEn: string): Model => ({ slug, nameFa, nameEn, image: car(slug) });

// logoScale: optical balance inside equal-height tiles (1 = fit height).
export const brands: Brand[] = [
  { slug: 'chery', nameFa: 'چری', nameEn: 'Chery', logo: chery, logoScale: 1.15, models: [m('chery-tiggo-8-pro', 'تیگو ۸ پرو', 'Tiggo 8 Pro')] },
  { slug: 'geely', nameFa: 'جیلی', nameEn: 'Geely', logo: geely, logoScale: 0.9, models: [m('geely-monjaro', 'مونجارو', 'Monjaro')] },
  { slug: 'jac', nameFa: 'جک', nameEn: 'JAC', logo: jac, logoScale: 1.5, models: [m('jac-j7', 'جی ۷', 'J7')] },
  { slug: 'haval', nameFa: 'هاوال', nameEn: 'Haval', logo: haval, logoScale: 0.85, models: [m('haval-h6', 'اچ ۶', 'H6')] },
  { slug: 'exeed', nameFa: 'اکسید', nameEn: 'Exeed', logo: exeed, logoScale: 0.85, models: [m('exeed-txl', 'تی‌ایکس‌ال', 'TXL')] },
  { slug: 'dongfeng', nameFa: 'دانگ‌فنگ', nameEn: 'Dongfeng', logo: dongfeng, logoScale: 1.1, models: [m('dongfeng-aeolus-ax7', 'آئولوس ای‌ایکس ۷', 'Aeolus AX7')] },
  { slug: 'fownix', nameFa: 'فونیکس', nameEn: 'Fownix', models: [m('fownix-fx', 'اف‌ایکس', 'FX')] },
  { slug: 'baic', nameFa: 'بایک', nameEn: 'BAIC', logo: baic, logoScale: 0.9, models: [m('baic-x55', 'ایکس ۵۵', 'X55')] },
];
