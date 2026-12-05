<script>
	import { dict } from '$lib/utils/dict';
	import { getLocalizedRoute } from '$lib/utils/i18n';
	import { getMarmoteoUrl, MARMOTEO_DEMO_STORE_URL } from '$lib/utils/marmoteo';
	import { getContext } from 'svelte';
	import { ArrowForwardOutline, OpenOutline } from 'svelte-ionicons';
	import marmoteoAdminImg from '$lib/images/marmoteo_admin.webp';
	import marmoteoCheckoutDarkImg from '$lib/images/marmoteo_checkout_dark.webp';
	import marmoteoIsotipo from '$lib/images/marmoteo_isotipo.svg';
	import work12 from '$lib/images/work_12.webp';

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang, theme } = getContext('ui_context');

	/** @type {'admin' | 'checkout' | null} */
	let selectedTab = null;

	$: glosary = dict[$lang];
	$: marmoteo = glosary.marmoteo;
	$: landingHref = getLocalizedRoute('/marmoteo', $lang);
	$: appHref = getMarmoteoUrl('home_spotlight');
	$: activeTab = selectedTab ?? ($theme === 'dark' ? 'checkout' : 'admin');
	$: activePreviewImg = activeTab === 'checkout' ? marmoteoCheckoutDarkImg : marmoteoAdminImg;
	$: activePreviewAlt =
		activeTab === 'checkout'
			? `${marmoteo.showcaseToggleCheckout} — Marmoteo`
			: `${marmoteo.showcaseToggleAdmin} — Marmoteo`;
</script>

<section
	id="marmoteo"
	class="relative w-full bg-[var(--color-surface-primary)] border-t border-b border-color-primary"
>
	<div class="w-full flex justify-center py-16 md:py-20 px-5 md:px-8">
		<div
			class="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-12 xl:gap-16 w-full max-w-[1288px]"
		>
			<article class="flex flex-col gap-8 items-start w-full xl:max-w-[590px]">
				<div class="flex flex-col gap-3 items-start">
					<p class="body-overline-medium text-color-brand">{marmoteo.overline}</p>
					<h2 class="md:display-small-extrabold headline-medium-bold text-color-primary text-left">
						{marmoteo.homeTitle}
					</h2>
				</div>

				<p class="body-medium-regular text-color-secondary text-left">
					{marmoteo.homeDescription}
				</p>

				<ul class="flex flex-col w-full">
					{#each marmoteo.homeSegments as segment}
						<li class="flex flex-col gap-1 py-3.5 border-b border-color-primary">
							<span class="label-medium-semibold text-color-primary">{segment.title}</span>
							<span class="body-small-regular text-color-secondary">{segment.description}</span>
						</li>
					{/each}
				</ul>

				<div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-1">
					<a
						href={appHref}
						target="_blank"
						rel="noopener noreferrer"
						class="button button-active button-large w-full sm:w-auto sm:min-w-[240px]"
					>
						<span>{marmoteo.heroPrimaryCta}</span>
						<OpenOutline color="var(--color-icon-primary-invert)" size={20} />
					</a>
					<a
						href={landingHref}
						class="button button-outline button-large w-full sm:w-auto sm:min-w-[220px] !bg-[var(--color-surface-primary)]"
					>
						<span>{marmoteo.heroSecondaryCta}</span>
						<ArrowForwardOutline color="var(--color-icon-brand)" size={18} />
					</a>
				</div>
			</article>

			<div class="relative w-full xl:max-w-[600px] pb-4 pl-0 sm:pl-5 md:pl-6">
				<div
					class="hidden sm:block absolute bottom-0 left-0 right-5 top-5 bg-[var(--color-surface-brand)] rounded"
					aria-hidden="true"
				></div>

				<div
					class="relative z-10 rounded overflow-hidden bg-[var(--color-surface-secondary)] border border-color-primary shadow-md flex flex-col"
				>
					<div
						class="px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-[var(--color-surface-primary)] border-b border-color-primary"
					>
						<div class="flex items-center gap-2">
							<img src={marmoteoIsotipo} alt="Marmoteo" width="20" height="17" class="h-4 w-auto" />
							<span class="label-medium-semibold text-color-primary">app.marmoteo.com</span>
						</div>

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
								{marmoteo.showcaseToggleCheckout}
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
								{marmoteo.showcaseToggleAdmin}
							</button>
						</div>
					</div>

					<div class="w-full overflow-hidden bg-[var(--color-surface-secondary)]">
						<img
							src={activePreviewImg}
							alt={activePreviewAlt}
							width="1200"
							height="844"
							loading="lazy"
							decoding="async"
							class="w-full aspect-[1200/834] object-cover object-top"
						/>
					</div>

					<a
						href={MARMOTEO_DEMO_STORE_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="p-4 flex flex-row items-center justify-between gap-4 bg-[var(--color-surface-primary)] border-t border-color-primary hover:bg-[var(--color-surface-secondary)] transition-colors"
					>
						<div class="flex flex-row items-center gap-3.5 min-w-0">
							<img
								src={work12}
								alt={marmoteo.liveProofTitle}
								width="1024"
								height="578"
								loading="lazy"
								decoding="async"
								class="w-20 h-14 object-cover rounded border border-color-primary shrink-0"
							/>
							<div class="flex flex-col gap-0.5 min-w-0">
								<span class="body-overline-small text-color-brand">
									{marmoteo.liveProofOverline}
								</span>
								<span class="title-medium-semibold text-color-primary">
									{marmoteo.liveProofTitle}
								</span>
								<span class="body-small-regular text-color-secondary truncate">
									{marmoteo.liveProofDescription}
								</span>
							</div>
						</div>
						<span
							class="hidden sm:inline-flex items-center gap-1 label-medium-medium text-color-brand shrink-0"
						>
							<span>{marmoteo.liveProofButton}</span>
							<OpenOutline color="var(--color-icon-brand)" size={16} />
						</span>
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
