import { SITE_URL } from './i18n';

/**
 * Shared Organization / ProfessionalService schema for Husky Devs.
 * @param {'en' | 'es'} lang
 * @returns {Record<string, unknown>}
 */
export function buildOrganizationSchema(lang) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		name: 'Husky Devs',
		url: lang === 'es' ? `${SITE_URL}/es` : SITE_URL,
		logo: `${SITE_URL}/favicon.svg`,
		image: `${SITE_URL}/images/og-cover.jpg`,
		email: 'huskydevsteam@gmail.com',
		telephone: '+584120819758',
		description:
			lang === 'es'
				? 'Agencia de desarrollo de software a medida, aplicaciones web, tiendas online, APIs y apps móviles para empresas.'
				: 'Custom software development agency specializing in web applications, e-commerce platforms, APIs, and mobile apps.',
		availableLanguage: ['Spanish', 'English'],
		areaServed: ['Venezuela', 'Latin America', 'United States', 'Europe'],
		sameAs: [
			'https://www.facebook.com/huskydevteam',
			'https://github.com/HuskyDevsTeam',
			'https://www.instagram.com/huskydevteam'
		],
		contactPoint: {
			'@type': 'ContactPoint',
			telephone: '+584120819758',
			contactType: 'sales',
			availableLanguage: ['Spanish', 'English']
		}
	};
}

/**
 * Build BreadcrumbList JSON-LD schema.
 * @param {Array<{name: string, path: string}>} items
 * @returns {Record<string, unknown>}
 */
export function buildBreadcrumbSchema(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, idx) => ({
			'@type': 'ListItem',
			position: idx + 1,
			name: item.name,
			item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`
		}))
	};
}

/**
 * Build Service + FAQPage JSON-LD schemas for a service landing page.
 * @param {Object} params
 * @param {'en' | 'es'} params.lang
 * @param {string} params.serviceName
 * @param {string} params.description
 * @param {string} params.path
 * @param {Array<{question: string, answer: string}>} params.faqs
 * @returns {Array<Record<string, unknown>>}
 */
export function buildServiceSchemas({ lang, serviceName, description, path, faqs }) {
	const homePath = lang === 'es' ? '/es' : '/';
	const homeLabel = lang === 'es' ? 'Inicio' : 'Home';

	/** @type {Array<Record<string, unknown>>} */
	const schemas = [
		{
			'@context': 'https://schema.org',
			'@type': 'Service',
			name: serviceName,
			description,
			url: `${SITE_URL}${path}`,
			provider: {
				'@type': 'Organization',
				name: 'Husky Devs',
				url: SITE_URL
			},
			areaServed: ['Venezuela', 'Latin America', 'United States', 'Europe']
		},
		buildBreadcrumbSchema([
			{ name: homeLabel, path: homePath },
			{ name: serviceName, path }
		])
	];

	if (faqs && faqs.length > 0) {
		schemas.push({
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: faqs.map((faq) => ({
				'@type': 'Question',
				name: faq.question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: faq.answer
				}
			}))
		});
	}

	return schemas;
}
