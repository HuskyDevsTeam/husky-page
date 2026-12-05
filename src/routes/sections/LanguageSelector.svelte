<script>
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { dict } from '$lib/utils/dict';
	import { getAlternatePaths } from '$lib/utils/i18n';
	import { saveLanguagePreference } from '$lib/utils/languagePreference';
	import { getContext } from 'svelte';
	import { ChevronDown, ChevronUp, CheckmarkOutline } from 'svelte-ionicons';
	import FLAG_EN from '$lib/images/flag_en.svg';
	import FLAG_ES from '$lib/images/flag.svg';

	/**
	 * @typedef {Object} LanguageList
	 * @property {"es"|"en"} key - language code.
	 * @property {string} value - display label.
	 * @property {string} flag - flag asset path.
	 * @property {string} href - localized path.
	 */
	/** @type {import('$lib/utils/types').DataContext} */
	const { lang } = getContext('ui_context');

	let open = false;
	/** @type {HTMLDivElement | undefined} */
	let containerEl;
	/** @type {HTMLButtonElement | undefined} */
	let triggerEl;

	const toggleOpen = () => {
		open = !open;
	};
	const closeMenu = () => {
		open = false;
	};

	/**
	 * Close the dropdown when clicking/tapping anywhere outside it.
	 * @param {PointerEvent} event
	 */
	const handleOutsidePointerDown = (event) => {
		if (!open || !containerEl) return;
		const target = event.target;
		if (target instanceof Node && !containerEl.contains(target)) {
			open = false;
		}
	};

	/**
	 * Close the dropdown on Escape and return focus to the trigger button.
	 * @param {KeyboardEvent} event
	 */
	const handleKeyDown = (event) => {
		if (!open) return;
		if (event.key === 'Escape') {
			open = false;
			triggerEl?.focus();
		}
	};

	afterNavigate(() => {
		open = false;
	});

	/**
	 * Persist user language selection.
	 * @param {"es"|"en"} newLanguage
	 */
	const saveLanguage = (newLanguage) => {
		saveLanguagePreference(newLanguage);
		open = false;
	};

	$: glosary = dict[$lang];
	$: alternates = getAlternatePaths($page.url.pathname);
	/** @type {LanguageList[]} */
	$: languageList = [
		{
			key: 'en',
			value: 'English (US)',
			flag: FLAG_EN,
			href: alternates.en
		},
		{
			key: 'es',
			value: 'Español (ES)',
			flag: FLAG_ES,
			href: alternates.es
		}
	];
</script>

<svelte:window on:pointerdown={handleOutsidePointerDown} on:keydown={handleKeyDown} />

<div bind:this={containerEl} class="relative flex flex-col items-center">
	<button
		bind:this={triggerEl}
		type="button"
		class="flex md:flex-row flex-col gap-1 justify-center items-center cursor-pointer py-1 px-1"
		aria-expanded={open}
		aria-haspopup="menu"
		aria-label={glosary.layout.select_language_label}
		on:click={toggleOpen}
	>
		{#if $lang === 'es'}
			<img src={FLAG_ES} alt="Español" width="24" height="18" class="w-[24px] h-[18px]" />
		{:else}
			<img src={FLAG_EN} alt="English" width="24" height="18" class="w-[24px] h-[18px]" />
		{/if}
		<div class="md:block hidden">
			{#if open}
				<ChevronUp color={'var(--color-icon-primary)'} size={20} />
			{:else}
				<ChevronDown color={'var(--color-icon-primary)'} size={20} />
			{/if}
		</div>
	</button>

	{#if open}
		<div
			class="md:dropdown mt-2 md:mt-0 rounded-lg bg-[var(--color-surface-primary)] md:bg-[var(--color-surface-contrast)] p-2 shadow-md flex flex-col gap-1 z-30"
			role="menu"
		>
			{#each languageList as languageItem}
				{@const isCurrent = languageItem.key === $lang}
				<a
					href={languageItem.href}
					hreflang={languageItem.key}
					role="menuitem"
					aria-current={isCurrent ? 'page' : undefined}
					class="py-2.5 px-3 rounded-md flex flex-row items-center justify-between gap-3 hover:bg-[var(--color-surface-secondary)] whitespace-nowrap transition-colors {isCurrent
						? 'bg-[var(--color-surface-secondary)]'
						: ''}"
					on:click={() => {
						saveLanguage(languageItem.key);
						closeMenu();
					}}
				>
					<span class="flex flex-row items-center gap-2.5">
						<img
							src={languageItem.flag}
							alt=""
							width="24"
							height="18"
							class="w-[24px] h-[18px] shrink-0"
						/>
						<span class="label-large-regular text-color-primary">{languageItem.value}</span>
					</span>
					{#if isCurrent}
						<CheckmarkOutline color="var(--color-icon-brand)" size={16} />
					{/if}
				</a>
			{/each}
		</div>
	{/if}
</div>
