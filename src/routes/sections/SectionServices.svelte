<script>
	import { dict } from '$lib/utils/dict';
	import { getLocalizedRoute } from '$lib/utils/i18n';
	import { getContext } from 'svelte';
	import {
		ServerOutline,
		DesktopOutline,
		PhonePortraitOutline,
		CartOutline,
		ShieldCheckmarkOutline,
		ArrowForwardOutline
	} from 'svelte-ionicons';
	import huskySm from '$lib/images/husky_sm.webp';

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang } = getContext('ui_context');

	$: glosary = dict[$lang];

	$: list = [
		{
			title: glosary.section_3.card_title_2,
			description: glosary.section_3.card_description_2,
			href: getLocalizedRoute('/services/web-development', $lang),
			Icon: DesktopOutline
		},
		{
			title: glosary.section_3.card_title_4,
			description: glosary.section_3.card_description_4,
			href: getLocalizedRoute('/services/ecommerce', $lang),
			Icon: CartOutline
		},
		{
			title: glosary.section_3.card_title_1,
			description: glosary.section_3.card_description_1,
			href: getLocalizedRoute('/services/apis-backend', $lang),
			Icon: ServerOutline
		},
		{
			title: glosary.section_3.card_title_3,
			description: glosary.section_3.card_description_3,
			href: getLocalizedRoute('/services/mobile-apps', $lang),
			Icon: PhonePortraitOutline
		}
	];
</script>

<section id="services" class="relative bg-[var(--color-surface-secondary)] mb-0">
	<div
		class="max-w-[1512px] w-screen h-full relative flex justify-center items-center pt-8 pb-12 md:pt-18 md:pb-20 xl:pt-9 xl:pb-12"
	>
		<div class="relative flex flex-col h-full w-full max-w-[1288px] z-10">
			<article class="flex flex-col gap-12 items-center justify-center max-h-full">
				<div class="flex flex-col xl:flex-row items-center justify-between gap-8 w-full">
					<div class="flex flex-col gap-6 items-center md:items-start px-5 md:px-8 max-w-[680px]">
						<div class="flex flex-col gap-3 items-center md:items-start">
							<p class="body-overline-medium text-color-brand">
								{glosary.section_3.section_title}
							</p>
							<h2
								class="md:display-small-extrabold headline-medium-bold text-color-primary text-center md:text-left"
							>
								{glosary.section_3.article_title}
							</h2>
						</div>
						<p class="text-center body-medium-regular text-color-secondary md:text-left">
							{glosary.section_3.article_text}
						</p>
						<div class="flex flex-row gap-2.5 items-center">
							<ShieldCheckmarkOutline color={'var(--color-icon-brand)'} size={22} />
							<span class="label-medium-semibold text-color-brand text-left">
								{glosary.section_3.article_extra}
							</span>
						</div>
					</div>
					<img
						src={huskySm}
						alt="Husky Devs mascot illustration"
						width="475"
						height="475"
						loading="lazy"
						decoding="async"
						class="px-5 max-w-[440px] xl:max-w-[420px] w-full flex md:hidden xl:flex"
					/>
				</div>

				<div
					class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 px-5 md:px-8 gap-y-16 gap-x-6 w-full pt-4"
				>
					{#each list as { Icon, description, title, href }}
						<a
							{href}
							class="relative pt-14 pb-7 px-5 flex flex-col justify-between gap-4 shadow-md radius-rounded bg-[var(--color-surface-primary)] xl:dark:border-color-primary xl:dark:border hover:border-color-brand hover:border transition-colors"
						>
							<div
								class="absolute flex justify-center items-center rounded-full bg-[var(--color-surface-brand)] w-16 h-16 left-5 -top-8"
							>
								<Icon color={'var(--color-icon-primary-invert)'} size={24} />
							</div>
							<div class="flex flex-col gap-3">
								<h3 class="title-large-semibold text-color-brand">{title}</h3>
								<p class="body-small-regular text-color-secondary">{description}</p>
							</div>
							<span class="inline-flex items-center gap-2 label-medium-semibold text-color-primary">
								<span>{glosary.section_3.card_cta}</span>
								<ArrowForwardOutline color="var(--color-icon-brand)" size={18} />
							</span>
						</a>
					{/each}
				</div>
			</article>
		</div>
	</div>
</section>
