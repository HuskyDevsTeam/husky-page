import { ROUTE_PAIRS, SITE_URL } from '$lib/utils/i18n';

export const prerender = true;

/**
 * Determine priority and changefreq by route path.
 * @param {string} path
 * @returns {{ priority: string, changefreq: string }}
 */
function getMeta(path) {
	if (path === '/' || path === '/es') {
		return { priority: '1.0', changefreq: 'weekly' };
	}
	if (path.startsWith('/services/') || path.startsWith('/es/servicios/')) {
		return { priority: '0.9', changefreq: 'monthly' };
	}
	return { priority: '0.4', changefreq: 'yearly' };
}

/**
 * @param {string} path
 * @returns {string}
 */
function fullUrl(path) {
	return `${SITE_URL}${path === '/' ? '/' : path}`;
}

/** @type {import('./$types').RequestHandler} */
export async function GET() {
	// Fecha del build: el endpoint se prerenderiza en cada build.
	const today = new Date().toISOString().slice(0, 10);
	const entries = ROUTE_PAIRS.flatMap((pair) => {
		const enHref = fullUrl(pair.en);
		const esHref = fullUrl(pair.es);

		return [pair.en, pair.es].map((path) => {
			const { priority, changefreq } = getMeta(path);
			return `  <url>
    <loc>${fullUrl(path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="es" href="${esHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />
  </url>`;
		});
	}).join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'content-type': 'application/xml; charset=utf-8'
		}
	});
}
