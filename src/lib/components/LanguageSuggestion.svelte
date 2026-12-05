<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { CloseOutline } from 'svelte-ionicons';
	import { dict } from '$lib/utils/dict';
	import { getAlternatePaths, getLangFromPath } from '$lib/utils/i18n';
	import { getPreferredLanguage, saveLanguagePreference } from '$lib/utils/languagePreference';

	/**
	 * Suggests the alternate-language version of the page when the visitor's
	 * saved choice (or, without one, their browser language) differs from the
	 * URL's language. It never redirects, so crawlers always get the URL's
	 * language, and it only renders after mount to keep SSR output identical.
	 */

	let mounted = false;
	/** @type {'en' | 'es' | null} */
	let preferred = null;

	onMount(() => {
		preferred = getPreferredLanguage();
		mounted = true;
	});

	// Re-read on every navigation: the header's language selector saves a new choice.
	$: if (mounted && $page.url.pathname) preferred = getPreferredLanguage();
	$: currentLang = getLangFromPath($page.url.pathname);
	$: alternates = getAlternatePaths($page.url.pathname);
	$: visible = mounted && preferred !== null && preferred !== currentLang;
	/** @type {'en' | 'es'} */
	let suggestedLang;
	$: suggestedLang = currentLang === 'es' ? 'en' : 'es';
	$: copy = dict[suggestedLang].layout;
	$: suggestedHref = alternates[suggestedLang];

	const accept = () => {
		saveLanguagePreference(suggestedLang);
		preferred = suggestedLang;
	};

	const dismiss = () => {
		saveLanguagePreference(currentLang);
		preferred = currentLang;
	};
</script>

{#if visible}
	<aside
		lang={suggestedLang}
		aria-label={copy.language_suggestion_text}
		class="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[420px] z-40 p-4 rounded-xl bg-[var(--color-surface-primary)] border border-color-primary shadow-2xl flex flex-row items-start gap-3"
	>
		<div class="flex flex-col gap-3 grow">
			<p class="body-small-regular text-color-primary text-left">
				{copy.language_suggestion_text}
			</p>
			<div class="flex flex-row flex-wrap gap-3 items-center">
				<a
					href={suggestedHref}
					hreflang={suggestedLang}
					class="button button-active button-small"
					on:click={accept}
				>
					{copy.language_suggestion_action}
				</a>
				<button
					type="button"
					class="label-medium-regular text-color-secondary hover:underline"
					on:click={dismiss}
				>
					{copy.language_suggestion_dismiss}
				</button>
			</div>
		</div>
		<button
			type="button"
			class="shrink-0 p-1 rounded hover:opacity-80"
			aria-label={copy.language_suggestion_dismiss}
			on:click={dismiss}
		>
			<CloseOutline color="var(--color-icon-primary)" size={20} />
		</button>
	</aside>
{/if}
