<script>
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import logo from '$lib/images/logo.svg';
	import logoInvert from '$lib/images/logo-invert.svg';
	import { dict } from '$lib/utils/dict';
	import { getHomeAnchor, getLocalizedRoute, normalizePath } from '$lib/utils/i18n';
	import { getContext } from 'svelte';
	import LanguageSelector from './LanguageSelector.svelte';
	import ThemeSelector from './ThemeSelector.svelte';
	import { LogoFacebook, LogoInstagram, LogoGithub, MenuOutline, ArrowUp } from 'svelte-ionicons';

	let openMenu = false;

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang, theme } = getContext('ui_context');

	$: glosary = dict[$lang];
	$: homeHref = $lang === 'es' ? '/es' : '/';
	$: marmoteoHref = getLocalizedRoute('/marmoteo', $lang);
	$: isMarmoteoActive = normalizePath($page.url.pathname) === marmoteoHref;
	$: menuMobileClass = openMenu ? 'menu-mobile' : 'menu-mobile-hidden';

	const toggleMenu = () => {
		openMenu = !openMenu;
	};

	const handleWindowKeyDown = (/** @type {KeyboardEvent} */ event) => {
		if (openMenu && event.key === 'Escape') {
			openMenu = false;
		}
	};

	afterNavigate(() => {
		openMenu = false;
	});
</script>

<svelte:window on:keydown={handleWindowKeyDown} />

<header
	id="header"
	class="xl:header-normal flex flex-row items-center justify-center absolute left-0 right-0 top-0 z-20"
>
	<nav
		aria-label="Primary"
		class="px-5 md:px-8 flex flex-row-reverse md:flex-row items-center justify-between text-base leading-6 tracking-wide h-[68px] xl:max-w-[1288px] grow gap-6"
	>
		<div class="xl:hidden {menuMobileClass} overflow-y-scroll">
			<button type="button" aria-label={glosary.layout.close_menu_label} on:click={toggleMenu}>
				<ArrowUp color={'var(--color-icon-primary)'} size={24} />
			</button>
			<a href={marmoteoHref} class="text-color-brand font-semibold" on:click={toggleMenu}>
				{glosary.layout.nav_marmoteo}
			</a>
			<a href={getHomeAnchor($lang, 'work')} on:click={toggleMenu}>{glosary.layout.nav_item_1}</a>
			<a href={getHomeAnchor($lang, 'achievements')} on:click={toggleMenu}>
				{glosary.layout.nav_item_2}
			</a>
			<a href={getHomeAnchor($lang, 'services')} on:click={toggleMenu}>
				{glosary.layout.nav_item_3}
			</a>
			<a href={getHomeAnchor($lang, 'team')} on:click={toggleMenu}>{glosary.layout.nav_item_5}</a>
			<a href={getHomeAnchor($lang, 'contact')} on:click={toggleMenu}>
				{glosary.layout.nav_item_6}
			</a>
			<div class="md:hidden flex">
				<ThemeSelector />
			</div>
			<div class="md:hidden flex">
				<LanguageSelector />
			</div>
		</div>
		<!-- hamburger menu -->
		<button
			type="button"
			class="button-active button-small xl:hidden"
			aria-label={glosary.layout.toggle_menu_label}
			aria-expanded={openMenu}
			on:click={toggleMenu}
		>
			<MenuOutline color={'var(--color-icon-primary-invert)'} size={20} />
		</button>
		<!-- real navbar -->
		<div class="flex flex-row gap-8 xl:gap-10 items-center md:grow">
			<a href={homeHref} aria-label="Husky Devs" class="shrink-0">
				<img
					class="w-[100px] h-[32px]"
					width="100"
					height="32"
					src={$theme === 'dark' ? logoInvert : logo}
					alt="Husky Devs"
				/>
			</a>
			<ul class="xl:flex flex-row hidden items-center whitespace-nowrap">
				<li class="px-4 py-6">
					<a href={getHomeAnchor($lang, 'work')}>{glosary.layout.nav_item_1}</a>
				</li>
				<li class="px-4 py-6">
					<a href={getHomeAnchor($lang, 'achievements')}>{glosary.layout.nav_item_2}</a>
				</li>
				<li class="px-4 py-6">
					<a href={getHomeAnchor($lang, 'services')}>{glosary.layout.nav_item_3}</a>
				</li>
				<li class="px-4 py-6">
					<a href={getHomeAnchor($lang, 'team')}>{glosary.layout.nav_item_5}</a>
				</li>
				<li class="px-4 py-6">
					<a href={getHomeAnchor($lang, 'contact')}>{glosary.layout.nav_item_6}</a>
				</li>
				<li class="px-4 py-6">
					<a
						href={marmoteoHref}
						class="text-color-brand font-semibold pb-0.5 border-b border-color-brand"
						aria-current={isMarmoteoActive ? 'page' : undefined}
					>
						{glosary.layout.nav_marmoteo}
					</a>
				</li>
			</ul>
		</div>
		<!-- social list and functions -->
		<div class="md:flex hidden flex-row gap-8 xl:gap-10 p-1 items-center justify-center shrink-0">
			<ThemeSelector />
			<LanguageSelector />
			<a
				href="https://www.facebook.com/huskydevteam"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={glosary.layout.social_tooltip_1}
			>
				<LogoFacebook color={'var(--color-icon-primary)'} size={24} />
			</a>
			<a
				href="https://github.com/HuskyDevsTeam"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={glosary.layout.social_tooltip_2}
			>
				<LogoGithub color={'var(--color-icon-primary)'} size={24} />
			</a>
			<a
				href="https://www.instagram.com/huskydevteam?igsh=cGFoNHRyMTVmY3A5"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={glosary.layout.social_tooltip_3}
			>
				<LogoInstagram color={'var(--color-icon-primary)'} size={24} />
			</a>
		</div>
	</nav>
</header>
