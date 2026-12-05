<script>
	import { page } from '$app/stores';
	import { SITE_URL, getAlternatePaths, getLangFromPath } from '$lib/utils/i18n';

	/** @type {string} */
	export let title;
	/** @type {string} */
	export let description;
	/** @type {string} */
	export let ogImage = `${SITE_URL}/images/og-cover.jpg`;
	/** @type {string} */
	export let ogType = 'website';
	/** @type {Array<Record<string, unknown>>} */
	export let schemas = [];

	$: alternates = getAlternatePaths($page.url.pathname);
	$: lang = getLangFromPath($page.url.pathname);
	$: canonicalUrl = `${SITE_URL}${alternates.current === '/' ? '/' : alternates.current}`;
	$: enUrl = `${SITE_URL}${alternates.en === '/' ? '/' : alternates.en}`;
	$: esUrl = `${SITE_URL}${alternates.es}`;
	$: ogLocale = lang === 'es' ? 'es_ES' : 'en_US';
	$: ogAlternateLocale = lang === 'es' ? 'en_US' : 'es_ES';

	/**
	 * Serialize JSON-LD scripts safely for svelte:head.
	 * @param {Array<Record<string, unknown>>} items
	 * @returns {string}
	 */
	function buildJsonLd(items) {
		if (!items || items.length === 0) return '';
		return items
			.map((item) => {
				const safeJson = JSON.stringify(item).replace(/</g, '\\u003c');
				return `<script type="application/ld+json">${safeJson}</scr` + `ipt>`;
			})
			.join('\n');
	}

	$: jsonLdHtml = buildJsonLd(schemas);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />
	<link rel="alternate" hreflang="en" href={enUrl} />
	<link rel="alternate" hreflang="es" href={esUrl} />
	<link rel="alternate" hreflang="x-default" href={enUrl} />

	<!-- Open Graph -->
	<meta property="og:type" content={ogType} />
	<meta property="og:site_name" content="Husky Devs" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content={ogLocale} />
	<meta property="og:locale:alternate" content={ogAlternateLocale} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={title} />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />

	{#if jsonLdHtml}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html jsonLdHtml}
	{/if}
</svelte:head>
