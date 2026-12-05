<script>
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import { dict } from '$lib/utils/dict';
	import { buildServiceSchemas } from '$lib/utils/seo';
	import { getLocalizedRoute } from '$lib/utils/i18n';
	import { getMarmoteoUrl } from '$lib/utils/marmoteo';
	import {
		CheckmarkCircleOutline,
		LogoWhatsapp,
		MailOutline,
		ArrowForwardOutline,
		OpenOutline
	} from 'svelte-ionicons';
	import serviceWebImg from '$lib/images/service_web.jpg';
	import serviceEcommerceImg from '$lib/images/service_ecommerce.jpg';
	import serviceApiImg from '$lib/images/service_api.jpg';
	import serviceMobileImg from '$lib/images/service_mobile.jpg';
	import work04 from '$lib/images/work_04.webp';
	import work10 from '$lib/images/work_10.webp';
	import work11 from '$lib/images/work_11.webp';
	import work12 from '$lib/images/work_12.webp';
	import work13 from '$lib/images/work_13.webp';

	/** @type {'en' | 'es'} */
	export let lang = 'en';
	/** @type {'webDevelopment' | 'ecommerce' | 'apisBackend' | 'mobileApps'} */
	export let serviceKey;

	const SERVICE_IMAGES = {
		webDevelopment: serviceWebImg,
		ecommerce: serviceEcommerceImg,
		apisBackend: serviceApiImg,
		mobileApps: serviceMobileImg
	};

	$: glosary = dict[lang];
	$: common = glosary.servicePages.common;
	$: service = glosary.servicePages[serviceKey];
	$: heroImage = SERVICE_IMAGES[serviceKey];
	$: homeHref = lang === 'es' ? '/es' : '/';
	$: homeLabel = lang === 'es' ? 'Inicio' : 'Home';
	$: whatsappMessage = encodeURIComponent(
		lang === 'es'
			? `Hola Husky Devs, me interesa su servicio de ${service.overline}.`
			: `Hello Husky Devs, I am interested in your ${service.overline}.`
	);
	$: whatsappUrl = `https://wa.me/584120819758?text=${whatsappMessage}`;

	/** @type {Record<string, { title: string, description: string, image: string, live_demo: string }>} */
	$: projectCatalog = {
		contractor2000: {
			title: glosary.section_1.card_title_11,
			description: glosary.section_1.card_description_11,
			image: work11,
			live_demo: 'https://contractor2000.com/'
		},
		libling: {
			title: glosary.section_1.card_title_4,
			description: glosary.section_1.card_description_4,
			image: work04,
			live_demo: 'https://libling.lu/'
		},
		monstergarage: {
			title: glosary.section_1.card_title_10,
			description: glosary.section_1.card_description_10,
			image: work10,
			live_demo: 'https://monstergaragevzla.com/'
		},
		jojostore: {
			title: glosary.section_1.card_title_12,
			description: glosary.section_1.card_description_12,
			image: work12,
			live_demo: 'https://jojo-store.marmoteo.com/'
		},
		tonito: {
			title: glosary.section_1.card_title_13,
			description: glosary.section_1.card_description_13,
			image: work13,
			live_demo: 'https://game.huskydevs.com/'
		}
	};

	$: featuredProjects = (service.relatedProjects || [])
		.map((key) => projectCatalog[key])
		.filter(Boolean);

	$: allServices = [
		{
			key: 'webDevelopment',
			title: glosary.section_3.card_title_2,
			description: glosary.section_3.card_description_2,
			href: getLocalizedRoute('/services/web-development', lang),
			image: serviceWebImg
		},
		{
			key: 'ecommerce',
			title: glosary.section_3.card_title_4,
			description: glosary.section_3.card_description_4,
			href: getLocalizedRoute('/services/ecommerce', lang),
			image: serviceEcommerceImg
		},
		{
			key: 'apisBackend',
			title: glosary.section_3.card_title_1,
			description: glosary.section_3.card_description_1,
			href: getLocalizedRoute('/services/apis-backend', lang),
			image: serviceApiImg
		},
		{
			key: 'mobileApps',
			title: glosary.section_3.card_title_3,
			description: glosary.section_3.card_description_3,
			href: getLocalizedRoute('/services/mobile-apps', lang),
			image: serviceMobileImg
		}
	];

	$: otherServices = allServices.filter((item) => item.key !== serviceKey);
	$: marmoteoCalloutHref = getMarmoteoUrl('ecommerce_callout');
	$: marmoteoLandingHref = getLocalizedRoute('/marmoteo', lang);
	$: schemas = buildServiceSchemas({
		lang,
		serviceName: service.h1,
		description: service.metaDescription,
		path: service.slug,
		faqs: service.faqs
	});
</script>

<SeoHead title={service.metaTitle} description={service.metaDescription} {schemas} />

<section
	class="w-full bg-[url('/images/section_hero_background.webp')] bg-bottom md:bg-center bg-cover"
>
	<div class="w-full bg-[var(--color-mask-primary)] flex justify-center">
		<div class="w-full max-w-[1288px] px-5 md:px-8 pt-[104px] pb-14 md:pb-20 flex flex-col gap-8">
			<Breadcrumbs
				{homeHref}
				{homeLabel}
				routes={[{ name: service.overline, url: service.slug }]}
			/>

			<div class="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-center">
				<header class="xl:col-span-7 flex flex-col gap-5 items-start text-left">
					<span
						class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#07B0B1]/15 border border-[#07B0B1]/35 body-overline-small md:body-overline-medium whitespace-nowrap text-color-brand"
					>
						<span class="w-2 h-2 rounded-full bg-[#07B0B1]" aria-hidden="true"></span>
						<span>{service.overline}</span>
					</span>
					<h1 class="text-left md:display-small-extrabold headline-medium-bold text-color-primary">
						{service.h1}
					</h1>
					<p
						class="text-left body-medium-regular text-color-secondary leading-relaxed max-w-[660px]"
					>
						{service.intro}
					</p>
					<div class="flex flex-col sm:flex-row gap-4 pt-1 w-full sm:w-auto">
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
							class="button button-outline button-large sm:min-w-[210px] !bg-[var(--color-surface-primary)]"
						>
							<MailOutline color="var(--color-icon-brand)" size={20} />
							<span>{glosary.section_6.email_button}</span>
						</a>
					</div>
					<ul class="flex flex-wrap gap-x-6 gap-y-2 pt-2">
						{#each common.highlights as highlight}
							<li class="inline-flex items-center gap-2 label-medium-regular text-color-secondary">
								<CheckmarkCircleOutline color="var(--color-icon-brand)" size={18} />
								<span>{highlight}</span>
							</li>
						{/each}
					</ul>
				</header>

				<div class="xl:col-span-5 relative">
					<div
						class="rounded-2xl overflow-hidden border border-[#07B0B1]/30 shadow-2xl bg-[#102233] flex flex-col"
					>
						<img
							src={heroImage}
							alt={service.imageAlt}
							width="960"
							height="640"
							fetchpriority="high"
							decoding="async"
							class="w-full aspect-[3/2] object-cover object-center"
						/>
						<div
							class="p-4 md:p-5 bg-[var(--color-surface-primary)] border-t border-color-primary flex flex-col gap-3"
						>
							<span class="body-overline-medium text-color-brand">{common.techStackTitle}</span>
							<div class="flex flex-wrap gap-2">
								{#each service.techStack as tech}
									<span
										class="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-surface-secondary)] text-color-primary border border-color-primary"
									>
										{tech}
									</span>
								{/each}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<article class="w-full max-w-[1288px] px-5 md:px-8 py-14 md:py-20 flex flex-col gap-14">
	<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
		<section
			class="p-6 md:p-8 rounded-xl bg-[var(--color-surface-primary)] shadow-md border-t-2 border-color-brand flex flex-col gap-5"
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
			class="p-6 md:p-8 rounded-xl bg-[var(--color-surface-primary)] shadow-md border-t-2 border-color-brand flex flex-col gap-5"
		>
			<h2 class="headline-small-semibold text-color-primary">{common.idealForTitle}</h2>
			<ul class="flex flex-col gap-4">
				{#each service.idealFor as item}
					<li class="flex flex-row items-start gap-3">
						<span
							class="w-2.5 h-2.5 rounded-full bg-[var(--color-surface-brand)] mt-2 shrink-0"
							aria-hidden="true"
						></span>
						<span class="body-small-regular text-color-secondary">{item}</span>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	{#if featuredProjects.length > 0}
		<section class="flex flex-col gap-6">
			<h2 class="headline-small-semibold text-color-primary">{common.relatedProjectsTitle}</h2>
			<div
				class={featuredProjects.length === 1
					? 'grid grid-cols-1 max-w-[760px]'
					: 'grid grid-cols-1 md:grid-cols-2 gap-6'}
			>
				{#each featuredProjects as project}
					<div
						class="rounded-xl overflow-hidden bg-[var(--color-surface-primary)] shadow-md flex flex-col sm:flex-row border border-color-primary"
					>
						<img
							src={project.image}
							alt={lang === 'es'
								? `Captura del proyecto ${project.title}`
								: `${project.title} project screenshot`}
							width="1024"
							height="578"
							loading="lazy"
							decoding="async"
							class="w-full sm:w-[220px] md:w-[240px] aspect-[1080/610] sm:aspect-auto object-cover shrink-0"
						/>
						<div class="p-5 flex flex-col justify-between gap-4 grow">
							<div class="flex flex-col gap-2">
								<h3 class="title-large-semibold text-color-primary">{project.title}</h3>
								<p class="body-small-regular text-color-secondary">{project.description}</p>
							</div>
							<a
								href={project.live_demo}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 label-medium-semibold text-color-brand hover:underline"
							>
								<span>{glosary.section_1.card_button_2}</span>
								<OpenOutline color="var(--color-icon-brand)" size={16} />
							</a>
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/if}

	{#if serviceKey === 'ecommerce'}
		<section
			class="p-6 md:p-8 rounded-xl bg-[var(--color-surface-secondary)] border border-color-primary flex flex-col lg:flex-row lg:items-center justify-between gap-6"
		>
			<div class="flex flex-col gap-2 max-w-[680px]">
				<p class="body-overline-medium text-color-brand">
					{glosary.marmoteo.ecomCalloutOverline}
				</p>
				<h2 class="headline-small-semibold text-color-primary">
					{glosary.marmoteo.ecomCalloutTitle}
				</h2>
				<p class="body-small-regular text-color-secondary leading-relaxed">
					{glosary.marmoteo.ecomCalloutDescription}
				</p>
			</div>
			<div class="flex flex-col sm:flex-row gap-3 shrink-0">
				<a
					href={marmoteoCalloutHref}
					target="_blank"
					rel="noopener noreferrer"
					class="button button-active button-large"
				>
					<span>{glosary.marmoteo.ecomCalloutPrimary}</span>
					<OpenOutline color="var(--color-icon-primary-invert)" size={18} />
				</a>
				<a
					href={marmoteoLandingHref}
					class="button button-outline button-large !bg-[var(--color-surface-primary)]"
				>
					<span>{glosary.marmoteo.ecomCalloutSecondary}</span>
					<ArrowForwardOutline color="var(--color-icon-brand)" size={16} />
				</a>
			</div>
		</section>
	{/if}

	<section class="flex flex-col gap-6">
		<h2 class="headline-small-semibold text-color-primary">{common.processTitle}</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
			{#each common.processSteps as step}
				<div
					class="p-6 rounded-xl bg-[var(--color-surface-primary)] shadow-md flex flex-col gap-3 border border-color-primary"
				>
					<span
						class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#07B0B1]/15 text-color-brand label-large-semibold"
					>
						{step.step}
					</span>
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
				<details
					class="p-5 rounded-xl bg-[var(--color-surface-primary)] shadow-md border border-color-primary group"
				>
					<summary
						class="cursor-pointer label-large-semibold text-color-primary list-none flex items-center justify-between gap-4"
					>
						<span>{faq.question}</span>
						<span
							class="text-color-brand text-2xl leading-none transition-transform group-open:rotate-45 shrink-0"
							aria-hidden="true"
						>
							+
						</span>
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
					class="rounded-xl overflow-hidden bg-[var(--color-surface-primary)] shadow-md flex flex-col justify-between border border-color-primary hover:border-color-brand transition-colors"
				>
					<img
						src={other.image}
						alt={other.title}
						width="960"
						height="640"
						loading="lazy"
						decoding="async"
						class="w-full aspect-[3/2] object-cover object-center"
					/>
					<div class="p-5 flex flex-col justify-between gap-4 grow">
						<div class="flex flex-col gap-2">
							<h3 class="title-large-semibold text-color-brand">{other.title}</h3>
							<p class="body-small-regular text-color-secondary">{other.description}</p>
						</div>
						<span class="inline-flex items-center gap-2 label-medium-semibold text-color-primary">
							<span>{glosary.section_3.card_cta}</span>
							<ArrowForwardOutline color="var(--color-icon-brand)" size={18} />
						</span>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<section
		class="p-8 rounded-xl bg-[var(--color-surface-primary)] shadow-md border border-[#07B0B1]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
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
