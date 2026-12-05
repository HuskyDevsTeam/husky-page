<script>
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import { dict } from '$lib/utils/dict';
	import { buildServiceSchemas } from '$lib/utils/seo';
	import { getLocalizedRoute } from '$lib/utils/i18n';
	import {
		CheckmarkCircleOutline,
		LogoWhatsapp,
		MailOutline,
		ArrowForwardOutline
	} from 'svelte-ionicons';

	/** @type {'en' | 'es'} */
	export let lang = 'en';
	/** @type {'webDevelopment' | 'ecommerce' | 'apisBackend' | 'mobileApps'} */
	export let serviceKey;

	$: glosary = dict[lang];
	$: common = glosary.servicePages.common;
	$: service = glosary.servicePages[serviceKey];
	$: homeHref = lang === 'es' ? '/es' : '/';
	$: homeLabel = lang === 'es' ? 'Inicio' : 'Home';
	$: whatsappMessage = encodeURIComponent(
		lang === 'es'
			? `Hola Husky Devs, me interesa su servicio de ${service.overline}.`
			: `Hello Husky Devs, I am interested in your ${service.overline}.`
	);
	$: whatsappUrl = `https://wa.me/584120819758?text=${whatsappMessage}`;

	$: allServices = [
		{
			key: 'webDevelopment',
			title: glosary.section_3.card_title_2,
			description: glosary.section_3.card_description_2,
			href: getLocalizedRoute('/services/web-development', lang)
		},
		{
			key: 'ecommerce',
			title: glosary.section_3.card_title_4,
			description: glosary.section_3.card_description_4,
			href: getLocalizedRoute('/services/ecommerce', lang)
		},
		{
			key: 'apisBackend',
			title: glosary.section_3.card_title_1,
			description: glosary.section_3.card_description_1,
			href: getLocalizedRoute('/services/apis-backend', lang)
		},
		{
			key: 'mobileApps',
			title: glosary.section_3.card_title_3,
			description: glosary.section_3.card_description_3,
			href: getLocalizedRoute('/services/mobile-apps', lang)
		}
	];

	$: otherServices = allServices.filter((item) => item.key !== serviceKey);
	$: schemas = buildServiceSchemas({
		lang,
		serviceName: service.h1,
		description: service.metaDescription,
		path: service.slug,
		faqs: service.faqs
	});
</script>

<SeoHead title={service.metaTitle} description={service.metaDescription} {schemas} />

<article class="w-full max-w-[1288px] px-5 md:px-8 pt-[108px] pb-16 md:pb-24 flex flex-col gap-14">
	<div class="flex flex-col gap-6">
		<Breadcrumbs {homeHref} {homeLabel} routes={[{ name: service.overline, url: service.slug }]} />
		<header class="flex flex-col gap-5 max-w-[860px]">
			<p class="body-overline-medium text-color-brand">{service.overline}</p>
			<h1 class="md:display-small-extrabold headline-medium-bold text-color-primary">
				{service.h1}
			</h1>
			<p class="body-medium-regular text-color-secondary leading-relaxed">
				{service.intro}
			</p>
			<div class="flex flex-col sm:flex-row gap-4 pt-2">
				<a
					href={whatsappUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="button button-active button-large sm:min-w-[260px]"
				>
					<LogoWhatsapp color="var(--color-icon-primary-invert)" size={22} />
					<span>{common.ctaButton}</span>
				</a>
				<a
					href="mailto:huskydevsteam@gmail.com"
					class="button button-outline button-large sm:min-w-[210px]"
				>
					<MailOutline color="var(--color-icon-brand)" size={20} />
					<span>{glosary.section_6.email_button}</span>
				</a>
			</div>
		</header>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
		<section
			class="p-6 md:p-8 rounded-xl bg-[var(--color-surface-primary)] shadow-md flex flex-col gap-5"
		>
			<h2 class="headline-small-semibold text-color-primary">{common.deliverablesTitle}</h2>
			<ul class="flex flex-col gap-4">
				{#each service.deliverables as item}
					<li class="flex flex-row items-start gap-3">
						<span class="mt-0.5 shrink-0">
							<CheckmarkCircleOutline color="var(--color-icon-brand)" size={22} />
						</span>
						<span class="body-small-regular text-color-secondary">{item}</span>
					</li>
				{/each}
			</ul>
		</section>

		<section
			class="p-6 md:p-8 rounded-xl bg-[var(--color-surface-primary)] shadow-md flex flex-col gap-5"
		>
			<h2 class="headline-small-semibold text-color-primary">{common.idealForTitle}</h2>
			<ul class="flex flex-col gap-4">
				{#each service.idealFor as item}
					<li class="flex flex-row items-start gap-3">
						<span class="w-2.5 h-2.5 rounded-full bg-[var(--color-surface-brand)] mt-2 shrink-0"
						></span>
						<span class="body-small-regular text-color-secondary">{item}</span>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	<section class="flex flex-col gap-6">
		<h2 class="headline-small-semibold text-color-primary">{common.processTitle}</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
			{#each common.processSteps as step}
				<div class="p-6 rounded-xl bg-[var(--color-surface-primary)] shadow-md flex flex-col gap-3">
					<span class="label-large-semibold text-color-brand">{step.step}</span>
					<h3 class="title-large-medium text-color-primary">{step.title}</h3>
					<p class="body-small-regular text-color-secondary">{step.description}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="flex flex-col gap-6" aria-label={common.faqTitle}>
		<h2 class="headline-small-semibold text-color-primary">{common.faqTitle}</h2>
		<div class="flex flex-col gap-4">
			{#each service.faqs as faq}
				<details class="p-5 rounded-xl bg-[var(--color-surface-primary)] shadow-md group">
					<summary
						class="cursor-pointer label-large-semibold text-color-primary list-none flex items-center justify-between gap-4"
					>
						<span>{faq.question}</span>
						<span class="text-color-brand text-xl leading-none" aria-hidden="true">+</span>
					</summary>
					<p class="pt-3 body-small-regular text-color-secondary leading-relaxed">
						{faq.answer}
					</p>
				</details>
			{/each}
		</div>
	</section>

	<section class="flex flex-col gap-6">
		<h2 class="headline-small-semibold text-color-primary">{common.otherServicesTitle}</h2>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			{#each otherServices as other}
				<a
					href={other.href}
					class="p-6 rounded-xl bg-[var(--color-surface-primary)] shadow-md flex flex-col justify-between gap-4 hover:border hover:border-color-brand transition-colors"
				>
					<div class="flex flex-col gap-2">
						<h3 class="title-large-semibold text-color-brand">{other.title}</h3>
						<p class="body-small-regular text-color-secondary">{other.description}</p>
					</div>
					<span class="inline-flex items-center gap-2 label-medium-semibold text-color-primary">
						<span>{glosary.section_3.card_cta}</span>
						<ArrowForwardOutline color="var(--color-icon-brand)" size={18} />
					</span>
				</a>
			{/each}
		</div>
	</section>

	<section
		class="p-8 rounded-xl bg-[var(--color-surface-primary)] shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
	>
		<div class="flex flex-col gap-2 max-w-[640px]">
			<h2 class="headline-small-semibold text-color-primary">{common.ctaTitle}</h2>
			<p class="body-medium-regular text-color-secondary">{common.ctaText}</p>
		</div>
		<div class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
			<a
				href={whatsappUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="button button-active button-large"
			>
				<LogoWhatsapp color="var(--color-icon-primary-invert)" size={22} />
				<span>{common.ctaButton}</span>
			</a>
			<a href={homeHref} class="button button-outline button-large">
				<span>{common.backHome}</span>
			</a>
		</div>
	</section>
</article>
