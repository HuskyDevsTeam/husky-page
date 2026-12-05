<script>
	import { getContext } from 'svelte';
	import { MoonOutline, SunnyOutline } from 'svelte-ionicons';
	import { dict } from '$lib/utils/dict';

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang, theme } = getContext('ui_context');

	$: glosary = dict[$lang];

	const toggleTheme = () => {
		if ($theme === 'dark') {
			$theme = 'light';
		} else {
			$theme = 'dark';
		}
		localStorage.setItem('theme', $theme === 'dark' ? 'dark' : 'light');

		$theme === 'dark'
			? document.documentElement.classList.add('dark')
			: document.documentElement.classList.remove('dark');
	};
</script>

<button
	type="button"
	class="cursor-pointer flex items-center justify-center p-1"
	aria-label={glosary.layout.toggle_theme_label}
	on:click={toggleTheme}
>
	{#if $theme === 'dark'}
		<SunnyOutline color={'var(--color-icon-primary)'} size={24} />
	{:else}
		<MoonOutline color={'var(--color-icon-primary)'} size={24} />
	{/if}
</button>
