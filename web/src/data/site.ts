import { TODO, type Todo } from './types';

export interface Hours { days: string; open: string; close: string }

/** Single source of truth for NAP + global flags. Change values HERE only. */
export const site = {
  name: 'البرز خودرو',
  nameEn: 'ALBORZ AUTO',
  tagline: 'تعمیرگاه تخصصی خودروهای چینی',
  description: 'تعمیرگاه تخصصی خودروهای چینی در البرز، فردیس؛ مجهز به دستگاه‌های پیشرفته و مدرن عیب‌یابی و سرویس.',
  locality: 'فردیس',
  locationLine: 'البرز، فردیس', // address format used in copy: «البرز، فردیس»
  region: 'استان البرز',
  phone: TODO as Todo<string>,        // TODO_CLIENT: e.g. '026XXXXXXXX'
  mobile: TODO as Todo<string>,       // TODO_CLIENT
  whatsapp: TODO as Todo<string>,     // TODO_CLIENT
  address: TODO as Todo<string>,      // TODO_CLIENT
  geo: TODO as Todo<{ lat: number; lng: number }>, // TODO_CLIENT
  mapUrl: TODO as Todo<string>,       // TODO_CLIENT
  hours: TODO as Todo<Hours[]>,       // TODO_CLIENT
  email: TODO as Todo<string>,        // TODO_CLIENT
  socials: {
    instagram: TODO as Todo<string>,  // TODO_CLIENT
    telegram: TODO as Todo<string>,   // TODO_CLIENT
    eitaa: TODO as Todo<string>,      // TODO_CLIENT
    bale: TODO as Todo<string>,       // TODO_CLIENT
  },
  openingSoon: true,
  foundedYear: TODO as Todo<number>,  // TODO_CLIENT
};

/** Best phone number to dial (landline first, then mobile), or TODO. */
export const primaryPhone: Todo<string> = site.phone !== TODO ? site.phone : site.mobile;
