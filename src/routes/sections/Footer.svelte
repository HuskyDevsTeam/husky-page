<script>
	import logo from '$lib/images/logo.svg';
	import logoInvert from '$lib/images/logo-invert.svg';
	import { dict } from '$lib/utils/dict';
	import { getHomeAnchor, getLocalizedRoute } from '$lib/utils/i18n';
	import { getContext } from 'svelte';
	import { LogoFacebook, LogoInstagram, LogoGithub } from 'svelte-ionicons';

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang, theme } = getContext('ui_context');

	$: glosary = dict[$lang];
	$: privacyHref = getLocalizedRoute('/privacy', $lang);
	$: termsHref = getLocalizedRoute('/terms', $lang);
	$: marmoteoHref = getLocalizedRoute('/marmoteo', $lang);
</script>

<footer class="flex flex-row items-center justify-center">
	<div class="py-12 px-4 w-full flex flex-col items-stretch justify-start gap-8 xl:max-w-[1288px]">
		<a href="#header" class="self-center" aria-label={glosary.layout.back_to_top_label}>
			<img
				class="w-[100px] h-[32px]"
				width="100"
				height="32"
				src={$theme === 'dark' ? logoInvert : logo}
				alt="Husky Devs"
			/>
		</a>
		<ul class="flex flex-col md:flex-row items-center justify-center gap-6">
			<li>
				<a href={getHomeAnchor($lang, 'work')} class="label-large-medium">
					{glosary.layout.nav_item_1}
				</a>
			</li>
			<li>
				<a href={getHomeAnchor($lang, 'achievements')} class="label-large-medium">
					{glosary.layout.nav_item_2}
				</a>
			</li>
			<li>
				<a href={getHomeAnchor($lang, 'services')} class="label-large-medium">
					{glosary.layout.nav_item_3}
				</a>
			</li>
			<li>
				<a href={getHomeAnchor($lang, 'tech')} class="label-large-medium">
					{glosary.layout.nav_item_4}
				</a>
			</li>
			<li>
				<a href={getHomeAnchor($lang, 'team')} class="label-large-medium">
					{glosary.layout.nav_item_5}
				</a>
			</li>
			<li>
				<a href={getHomeAnchor($lang, 'contact')} class="label-large-medium">
					{glosary.layout.nav_item_6}
				</a>
			</li>
			<li>
				<a href={marmoteoHref} class="label-large-medium text-color-brand">
					{glosary.layout.nav_marmoteo}
				</a>
			</li>
		</ul>
		<div class="flex flex-row gap-6 p-1 items-center justify-center">
			<a
				href="https://www.facebook.com/huskydevteam"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={glosary.layout.social_tooltip_1}
			>
				<LogoFacebook color={'var(--color-states-neutral-400)'} size={24} />
			</a>
			<a
				href="https://github.com/HuskyDevsTeam"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={glosary.layout.social_tooltip_2}
			>
				<LogoGithub color={'var(--color-states-neutral-400)'} size={24} />
			</a>
			<a
				href="https://www.instagram.com/huskydevteam?igsh=cGFoNHRyMTVmY3A5"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={glosary.layout.social_tooltip_3}
			>
				<LogoInstagram color={'var(--color-states-neutral-400)'} size={24} />
			</a>
		</div>
		<div
			class="flex flex-col md:flex-row items-center justify-between text-center text-color-secondary label-medium-regular md:pt-8 md:border-t md:border-color-primary gap-4"
		>
			<div class="flex flex-row gap-8 items-center justify-center">
				<a href={privacyHref} class="text-color-secondary hover:underline">
					{glosary.layout.privacy_policy}
				</a>
				<a href={termsHref} class="text-color-secondary hover:underline">
					{glosary.layout.terms_of_use}
				</a>
			</div>
			<span>{glosary.layout.rights}</span>
		</div>
	</div>
</footer>
