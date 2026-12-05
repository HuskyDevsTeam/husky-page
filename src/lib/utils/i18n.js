export const SITE_URL = 'https://huskydevs.com';

/**
 * Pairs of localized routes between English and Spanish.
 * @type {Array<{en: string, es: string}>}
 */
export const ROUTE_PAIRS = [
	{ en: '/', es: '/es' },
	{ en: '/marmoteo', es: '/es/marmoteo' },
	{ en: '/services/web-development', es: '/es/servicios/desarrollo-web' },
	{ en: '/services/ecommerce', es: '/es/servicios/tiendas-online' },
	{ en: '/services/apis-backend', es: '/es/servicios/apis-y-software-a-medida' },
	{ en: '/services/mobile-apps', es: '/es/servicios/aplicaciones-moviles' },
	{ en: '/terms', es: '/es/terminos' },
	{ en: '/privacy', es: '/es/privacidad' }
];

/**
 * Normalize pathname by removing trailing slash (except root).
 * @param {string} pathname
 * @returns {string}
 */
export function normalizePath(pathname) {
	if (!pathname || pathname === '/') return '/';
	return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

/**
 * Detect active language from URL pathname.
 * @param {string} pathname
 * @returns {'en' | 'es'}
 */
export function getLangFromPath(pathname) {
	const clean = normalizePath(pathname);
	return clean === '/es' || clean.startsWith('/es/') ? 'es' : 'en';
}

/**
 * Return English and Spanish alternate paths for a given pathname.
 * @param {string} pathname
 * @returns {{ en: string, es: string, current: string }}
 */
export function getAlternatePaths(pathname) {
	const clean = normalizePath(pathname);
	const pair = ROUTE_PAIRS.find((item) => item.en === clean || item.es === clean);
	if (pair) {
		return {
			en: pair.en,
			es: pair.es,
			current: clean
		};
	}
	return {
		en: '/',
		es: '/es',
		current: clean
	};
}

/**
 * Resolve a route in the target language given its English path.
 * @param {string} enPath
 * @param {'en' | 'es'} lang
 * @returns {string}
 */
export function getLocalizedRoute(enPath, lang) {
	const clean = normalizePath(enPath);
	const pair = ROUTE_PAIRS.find((item) => item.en === clean || item.es === clean);
	return pair ? pair[lang] : lang === 'es' ? '/es' : '/';
}

/**
 * Return localized home section anchor link.
 * @param {'en' | 'es'} lang
 * @param {string} sectionId
 * @returns {string}
 */
export function getHomeAnchor(lang, sectionId) {
	return lang === 'es' ? `/es#${sectionId}` : `/#${sectionId}`;
}
