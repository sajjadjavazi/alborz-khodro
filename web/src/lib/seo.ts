import { site } from '../data/site';

/** «<page> | البرز خودرو», page part trimmed so the full title stays ≤ 60 chars. */
export function buildTitle(page?: string): string {
  const suffix = ` | ${site.name}`;
  if (!page) return `${site.name} | ${site.tagline}`;
  const max = 60 - suffix.length;
  return (page.length > max ? page.slice(0, max - 1).trimEnd() + '…' : page) + suffix;
}

/** Meta description ≤ 155 chars. */
export function buildDescription(desc?: string): string {
  const d = (desc ?? site.description).trim();
  return d.length > 155 ? d.slice(0, 154).trimEnd() + '…' : d;
}

/** Absolute URL from a site-relative path, using astro `site`. */
export function absoluteUrl(path: string, base: URL | string | undefined): string {
  return new URL(path, base ?? 'https://alborz-khodro.example').toString();
}
