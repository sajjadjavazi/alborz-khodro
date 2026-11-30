import { site } from '../data/site';
import { TODO } from '../data/types';
import { services } from '../data/services';

type Json = Record<string, unknown>;
const ok = <T>(v: T | typeof TODO): v is T => v !== TODO;
const dayMap: Record<string, string> = {
  شنبه: 'Saturday', یکشنبه: 'Sunday', دوشنبه: 'Monday', سه‌شنبه: 'Tuesday', چهارشنبه: 'Wednesday', پنجشنبه: 'Thursday', جمعه: 'Friday',
};

function e164(p: string): string {
  return '+98' + p.replace(/\D/g, '').replace(/^0+/, '');
}

/** AutoRepair — any field still TODO_CLIENT is omitted. */
export function autoRepairSchema(origin: string): Json {
  const o: Json = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${origin}/#business`,
    name: site.name,
    alternateName: site.nameEn,
    description: site.description,
    url: `${origin}/`,
    areaServed: site.region,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: 'IR',
      ...(ok(site.address) ? { streetAddress: site.address } : {}),
    },
  };
  const phone = ok(site.phone) ? site.phone : ok(site.mobile) ? site.mobile : null;
  if (phone) o.telephone = e164(phone);
  if (ok(site.email)) o.email = site.email;
  if (ok(site.geo)) o.geo = { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng };
  if (ok(site.mapUrl)) o.hasMap = site.mapUrl;
  if (ok(site.hours)) {
    const specs = site.hours
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[h.days] ?? h.days, opens: h.open, closes: h.close }))
      .filter((s) => typeof s.dayOfWeek === 'string');
    if (specs.length) o.openingHoursSpecification = specs;
  }
  const sameAs = Object.values(site.socials).filter(ok);
  if (sameAs.length) o.sameAs = sameAs;
  return o;
}

export function websiteSchema(origin: string): Json {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: site.name, alternateName: site.nameEn, inLanguage: 'fa-IR' };
}

export function breadcrumbSchema(origin: string, crumbs: { label: string; href: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: origin + c.href })),
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export function serviceSchema(origin: string, s: { title: string; short: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.short,
    provider: { '@id': `${origin}/#business` },
    areaServed: site.region,
  };
}

export const allServiceSchemas = (origin: string) => services.map((s) => serviceSchema(origin, s));
