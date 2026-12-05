<script>
	import Header from './sections/Header.svelte';
	import Footer from './sections/Footer.svelte';
	import SnowEffect from '$lib/components/SnowEffect.svelte';
	import LanguageSuggestion from '$lib/components/LanguageSuggestion.svelte';
	import '../app.css';
	import { setContext } from 'svelte';
	import { writable } from 'svelte/store';
	import { page } from '$app/stores';
	import { themesEnum } from '$lib/utils/types';
	import { getLangFromPath } from '$lib/utils/i18n';
	import { dict } from '$lib/utils/dict';
	import { browser } from '$app/environment';

	let darkMode = true;
	if (browser) {
		if (
			localStorage.theme === 'dark' ||
			(!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
		) {
			document.documentElement.classList.add('dark');
			darkMode = true;
		} else {
			document.documentElement.classList.remove('dark');
			darkMode = false;
		}
	}

	/** @type {import("svelte/store").Writable<"es"|"en">} */
	const lang = writable(getLangFromPath($page.url.pathname));

	/** @type {import("svelte/store").Writable<import("$lib/utils/types").themesEnum>} */
	const theme = writable(darkMode ? themesEnum.DARK : themesEnum.LIGHT);

	$: activeLang = getLangFromPath($page.url.pathname);
	$: {
		lang.set(activeLang);
		if (browser) {
			document.documentElement.lang = activeLang;
		}
	}
	$: glosary = dict[activeLang];

	setContext('ui_context', { lang, theme });
</script>

<div class="app bg-[var(--color-surface-secondary)]">
	<a
		href="#main-content"
		class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:bg-[var(--color-surface-brand)] focus:text-[var(--color-text-primary-invert)]"
	>
		{glosary.layout.skip_to_content}
	</a>
	<SnowEffect />
	<Header />

	<main id="main-content" tabindex="-1">
		<slot />
	</main>

	<Footer />
	<LanguageSuggestion />
</div>

<style>
	main {
		margin: 0 auto;
		box-sizing: border-box;
		width: 100vw;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
</style>
