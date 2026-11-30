import type { APIRoute } from 'astro';
// robots.txt generated so the Sitemap line always uses the build-time SITE_URL.
export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://alborz-khodro.example')).origin;
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /dev/', 'Disallow: /api/', '', `Sitemap: ${base}/sitemap-index.xml`, ''];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
