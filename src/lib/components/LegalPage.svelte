<script>
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import { dict } from '$lib/utils/dict';
	import { buildBreadcrumbSchema } from '$lib/utils/seo';

	/** @type {'en' | 'es'} */
	export let lang = 'en';
	/** @type {'terms' | 'privacy'} */
	export let type = 'terms';

	$: glosary = dict[lang];
	$: homeHref = lang === 'es' ? '/es' : '/';
	$: homeLabel = lang === 'es' ? 'Inicio' : 'Home';
	$: currentPath =
		type === 'terms'
			? lang === 'es'
				? '/es/terminos'
				: '/terms'
			: lang === 'es'
				? '/es/privacidad'
				: '/privacy';

	$: pageTitle = type === 'terms' ? glosary.seo.termsTitle : glosary.seo.privacyTitle;
	$: pageDescription =
		type === 'terms' ? glosary.seo.termsDescription : glosary.seo.privacyDescription;
	$: doc = type === 'terms' ? glosary.terms : glosary.privacy;
	$: schemas = [
		buildBreadcrumbSchema([
			{ name: homeLabel, path: homeHref },
			{ name: doc.title, path: currentPath }
		])
	];
</script>

<SeoHead title={pageTitle} description={pageDescription} {schemas} />

<section id={type} class="relative mb-0 xl:mb-20">
	<div
		class="max-w-[850px] w-screen h-full relative flex flex-col md:gap-12 gap-10 justify-start items-start pt-[100px] px-5 md:px-8"
	>
		<Breadcrumbs {homeHref} {homeLabel} routes={[{ name: doc.title, url: currentPath }]} />
		<div class="flex flex-col md:gap-8 gap-6 items-start justify-start w-full pb-8">
			<div class="flex flex-col gap-2">
				<h1 class="headline-small-semibold text-color-primary text-left">{doc.title}</h1>
				<p class="label-medium-regular text-color-secondary text-left">{doc.update}</p>
			</div>
			{#if type === 'terms'}
				<div
					class="p-4 md:p-8 bg-[var(--color-surface-primary)] rounded-lg w-full pb-8 flex flex-col gap-6 text-color-secondary"
				>
					<h2 class="headline-small-medium text-color-primary">
						{glosary.terms.section_title_1}
					</h2>
					<p>{glosary.terms.paragraph_1}</p>
					<p>{glosary.terms.paragraph_2}</p>
					<h2 class="headline-small-medium text-color-primary">
						{glosary.terms.section_title_2}
					</h2>
					<p>{glosary.terms.paragraph_3}</p>
					<p>{glosary.terms.paragraph_4}</p>
					<h2 class="headline-small-medium text-color-primary">
						{glosary.terms.section_title_3}
					</h2>
					<p>{glosary.terms.paragraph_5}</p>
					<p>
						{glosary.terms.paragraph_6}
						<a href="mailto:{glosary.terms.paragraph_7_mailto}" class="text-color-brand underline">
							{glosary.terms.paragraph_7_mailto}
						</a>
					</p>
				</div>
			{:else}
				<div
					class="p-4 md:p-8 bg-[var(--color-surface-primary)] rounded-lg w-full pb-8 flex flex-col gap-6 text-color-secondary"
				>
					<h2 class="headline-small-medium text-color-primary">
						{glosary.privacy.section_title_1}
					</h2>
					<p>{glosary.privacy.paragraph_1}</p>
					<h2 class="headline-small-medium text-color-primary">
						{glosary.privacy.section_title_2}
					</h2>
					<p>{glosary.privacy.paragraph_2}</p>
					<p>{glosary.privacy.paragraph_3}</p>
					<h2 class="headline-small-medium text-color-primary">
						{glosary.privacy.section_title_3}
					</h2>
					<p>
						{glosary.privacy.paragraph_4}
						<a href="mailto:{glosary.privacy.paragraph_mailto}" class="text-color-brand underline">
							{glosary.privacy.paragraph_mailto}
						</a>
					</p>
				</div>
			{/if}
		</div>
	</div>
</section>
