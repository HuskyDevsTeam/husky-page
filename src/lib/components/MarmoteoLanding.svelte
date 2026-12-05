<script>
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import { dict } from '$lib/utils/dict';
	import { buildMarmoteoSchemas } from '$lib/utils/seo';
	import { getLocalizedRoute } from '$lib/utils/i18n';
	import { getMarmoteoUrl, MARMOTEO_DEMO_STORE_URL } from '$lib/utils/marmoteo';
	import {
		CheckmarkCircleOutline,
		LogoWhatsapp,
		OpenOutline,
		ArrowForwardOutline
	} from 'svelte-ionicons';
	import marmoteoAdminImg from '$lib/images/marmoteo_admin.webp';
	import marmoteoCheckoutDarkImg from '$lib/images/marmoteo_checkout_dark.webp';
	import marmoteoIsotipo from '$lib/images/marmoteo_isotipo.svg';
	import work12 from '$lib/images/work_12.webp';
	import { getContext } from 'svelte';

	/** @type {'en' | 'es'} */
	export let lang = 'en';

	/** @type {import('$lib/utils/types').DataContext} */
	const { theme } = getContext('ui_context');

	/** @type {'admin' | 'checkout' | null} */
	let selectedTab = null;

	$: glosary = dict[lang];
	$: m = glosary.marmoteo;
	$: homeHref = lang === 'es' ? '/es' : '/';
	$: homeLabel = lang === 'es' ? 'Inicio' : 'Home';
	$: ecomServiceHref = getLocalizedRoute('/services/ecommerce', lang);
	$: appHeroHref = getMarmoteoUrl('marmoteo_landing_hero');
	$: appRequestHref = getMarmoteoUrl('marmoteo_landing_wizard', '/license-wizard');
	$: appFooterHref = getMarmoteoUrl('marmoteo_landing_footer');
	$: whatsappUrl = `https://wa.me/584120819758?text=${encodeURIComponent(m.whatsappText)}`;
	$: activeTab = selectedTab ?? ($theme === 'dark' ? 'checkout' : 'admin');
	$: activeImg = activeTab === 'checkout' ? marmoteoCheckoutDarkImg : marmoteoAdminImg;
	$: schemas = buildMarmoteoSchemas({
		lang,
		name: 'Marmoteo',
		description: m.metaDescription,
		path: m.slug,
		faqs: m.faqs
	});
</script>

<SeoHead title={m.metaTitle} description={m.metaDescription} {schemas} />

<section
	class="w-full bg-[url('/images/section_hero_background.webp')] bg-bottom md:bg-center bg-cover"
>
	<div class="w-full bg-[var(--color-mask-primary)] flex justify-center">
		<div class="w-full max-w-[1288px] px-5 md:px-8 pt-[104px] pb-14 md:pb-20 flex flex-col gap-8">
			<Breadcrumbs {homeHref} {homeLabel} routes={[{ name: 'Marmoteo', url: m.slug }]} />

			<div class="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-center">
				<header class="xl:col-span-6 flex flex-col gap-5 items-start text-left">
					<div class="flex items-center gap-2.5">
						<img src={marmoteoIsotipo} alt="Marmoteo" width="24" height="20" class="h-5 w-auto" />
						<p class="body-overline-medium text-color-brand whitespace-nowrap">{m.overline}</p>
					</div>

					<h1 class="text-left md:display-small-extrabold headline-medium-bold text-color-primary">
						{m.landingH1}
					</h1>

					<p
						class="text-left body-medium-regular text-color-secondary leading-relaxed max-w-[620px]"
					>
						{m.landingIntro}
					</p>

					<div class="flex flex-col sm:flex-row gap-3 pt-1 w-full sm:w-auto">
						<a
							href={appHeroHref}
							target="_blank"
							rel="noopener noreferrer"
							class="button button-active button-large w-full sm:w-auto sm:min-w-[230px] whitespace-nowrap"
						>
							<span>{m.heroPrimaryCta}</span>
							<OpenOutline color="var(--color-icon-primary-invert)" size={20} />
						</a>
						<a
							href="#compare"
							class="button button-outline button-large w-full sm:w-auto sm:min-w-[210px] whitespace-nowrap !bg-[var(--color-surface-primary)]"
						>
							<span>{m.landingSecondaryCta}</span>
						</a>
					</div>
				</header>

				<div class="xl:col-span-6">
					<div
						class="rounded-xl overflow-hidden border border-color-primary shadow-xl bg-[var(--color-surface-secondary)] flex flex-col"
					>
						<div
							class="px-4 py-3 bg-[var(--color-surface-primary)] border-b border-color-primary flex flex-wrap items-center justify-between gap-2"
						>
							<span class="label-medium-semibold text-color-primary">app.marmoteo.com</span>
							<div class="flex items-center gap-1.5">
								<button
									type="button"
									class={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
										activeTab === 'checkout'
											? 'bg-[var(--color-surface-brand)] text-[var(--color-text-primary-invert)] border-color-brand'
											: 'bg-[var(--color-surface-secondary)] text-color-secondary border-color-primary'
									}`}
									on:click={() => {
										selectedTab = 'checkout';
									}}
								>
									{m.showcaseToggleCheckout}
								</button>
								<button
									type="button"
									class={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
										activeTab === 'admin'
											? 'bg-[var(--color-surface-brand)] text-[var(--color-text-primary-invert)] border-color-brand'
											: 'bg-[var(--color-surface-secondary)] text-color-secondary border-color-primary'
									}`}
									on:click={() => {
										selectedTab = 'admin';
									}}
								>
									{m.showcaseToggleAdmin}
								</button>
							</div>
						</div>

						<img
							src={activeImg}
							alt="Marmoteo app interface"
							width="1200"
							height="834"
							fetchpriority="high"
							decoding="async"
							class="w-full aspect-[1200/834] object-cover object-top"
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<article class="w-full max-w-[1288px] px-5 md:px-8 py-14 md:py-20 flex flex-col gap-16">
	<section class="flex flex-col gap-8">
		<div class="flex flex-col gap-2">
			<p class="body-overline-medium text-color-brand">{m.modulesOverline}</p>
			<h2 class="headline-medium-bold text-color-primary">{m.modulesTitle}</h2>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each m.modules as mod}
				<div
					class="p-6 md:p-8 rounded-xl bg-[var(--color-surface-secondary)] border-t-2 border-color-brand shadow-md flex flex-col gap-3"
				>
					<h3 class="title-large-semibold text-color-primary">{mod.title}</h3>
					<p class="body-small-regular text-color-secondary leading-relaxed">{mod.description}</p>
				</div>
			{/each}
		</div>
	</section>

	<section
		class="p-6 md:p-10 rounded-xl bg-[var(--color-surface-secondary)] border border-color-primary flex flex-col lg:flex-row lg:items-center justify-between gap-8"
	>
		<div class="flex flex-col gap-3 max-w-[680px]">
			<h2 class="headline-small-bold text-color-primary">{m.customTitle}</h2>
			<p class="body-medium-regular text-color-secondary">{m.customDescription}</p>
		</div>
		<div class="flex flex-col sm:flex-row gap-3 shrink-0">
			<a
				href={appRequestHref}
				target="_blank"
				rel="noopener noreferrer"
				class="button button-active button-large"
			>
				<span>{m.requestSystemCta}</span>
				<OpenOutline color="var(--color-icon-primary-invert)" size={18} />
			</a>
			<a
				href={whatsappUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="button button-outline button-large !bg-[var(--color-surface-primary)]"
			>
				<LogoWhatsapp color="var(--color-icon-brand)" size={20} />
				<span>{m.talkTeamCta}</span>
			</a>
		</div>
	</section>

	<section class="flex flex-col gap-6">
		<h2 class="headline-small-semibold text-color-primary">{m.liveProofOverline}</h2>
		<div
			class="rounded-xl overflow-hidden bg-[var(--color-surface-secondary)] shadow-md flex flex-col sm:flex-row border border-color-primary max-w-[820px]"
		>
			<img
				src={work12}
				alt={m.liveProofTitle}
				width="1024"
				height="578"
				loading="lazy"
				decoding="async"
				class="w-full sm:w-[240px] aspect-[1080/610] sm:aspect-auto object-cover shrink-0"
			/>
			<div class="p-6 flex flex-col justify-between gap-4 grow">
				<div class="flex flex-col gap-2">
					<h3 class="title-large-semibold text-color-primary">{m.liveProofTitle}</h3>
					<p class="body-small-regular text-color-secondary">{m.liveProofDescription}</p>
				</div>
				<a
					href={MARMOTEO_DEMO_STORE_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 label-medium-medium text-color-brand hover:underline self-start"
				>
					<span>{m.liveProofButton}</span>
					<OpenOutline color="var(--color-icon-brand)" size={16} />
				</a>
			</div>
		</div>
	</section>

	<section id="compare" class="flex flex-col gap-6">
		<div class="flex flex-col gap-2">
			<p class="body-overline-medium text-color-brand">{m.compareOverline}</p>
			<h2 class="headline-medium-bold text-color-primary">{m.compareTitle}</h2>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
			{#each m.compareCards as card}
				<div
					class={`p-6 md:p-8 rounded-xl bg-[var(--color-surface-secondary)] border flex flex-col justify-between gap-6 ${
						card.featured ? 'border-color-brand' : 'border-color-primary'
					}`}
				>
					<div class="flex flex-col gap-4">
						<div class="flex flex-col gap-2">
							<p
								class={`body-overline-small ${
									card.featured ? 'text-color-brand' : 'text-color-secondary'
								}`}
							>
								{card.overline}
							</p>
							<h3 class="title-large-semibold text-color-primary">{card.title}</h3>
							<p class="body-small-regular text-color-secondary">{card.description}</p>
						</div>

						<ul class="flex flex-col gap-3">
							{#each card.items as item}
								<li class="flex flex-row items-start gap-2.5">
									<span class="mt-0.5 shrink-0">
										<CheckmarkCircleOutline color="var(--color-icon-brand)" size={18} />
									</span>
									<span class="body-small-regular text-color-primary">{item}</span>
								</li>
							{/each}
						</ul>
					</div>

					<div>
						{#if card.featured}
							<a
								href={appFooterHref}
								target="_blank"
								rel="noopener noreferrer"
								class="button button-active button-medium w-full sm:w-auto"
							>
								<span>{m.heroPrimaryCta}</span>
								<OpenOutline color="var(--color-icon-primary-invert)" size={16} />
							</a>
						{:else}
							<a
								href={ecomServiceHref}
								class="button button-outline button-medium w-full sm:w-auto !bg-[var(--color-surface-primary)]"
							>
								<span>{glosary.section_3.card_title_4}</span>
								<ArrowForwardOutline color="var(--color-icon-brand)" size={16} />
							</a>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section class="flex flex-col gap-6">
		<h2 class="headline-small-semibold text-color-primary">{m.faqsTitle}</h2>
		<div class="flex flex-col gap-4">
			{#each m.faqs as faq}
				<details
					class="group p-6 rounded-xl bg-[var(--color-surface-secondary)] border border-color-primary"
				>
					<summary
						class="title-medium-semibold text-color-primary cursor-pointer list-none flex items-center justify-between gap-4"
					>
						<span>{faq.question}</span>
						<span
							class="text-color-brand text-xl font-normal group-open:rotate-45 transition-transform"
						>
							+
						</span>
					</summary>
					<p class="body-small-regular text-color-secondary pt-4 leading-relaxed">
						{faq.answer}
					</p>
				</details>
			{/each}
		</div>
	</section>
</article>
