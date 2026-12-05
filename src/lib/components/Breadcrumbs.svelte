<script>
	import IconHome from '../../components/icons/IconHome.svelte';

	/** @type {import('$lib/utils/types').RouteLink[]} */
	export let routes = [];
	/** @type {string} */
	export let homeHref = '/';
	/** @type {string} */
	export let homeLabel = 'Home';
</script>

<nav aria-label="Breadcrumb" class="flex flex-row gap-1 items-center justify-start flex-wrap">
	<a href={homeHref} aria-label={homeLabel} class="flex items-center">
		<IconHome color="var(--color-icon-brand)" />
	</a>
	{#each routes as route}
		<span class="text-color-secondary w-6 h-6 flex items-center justify-center" aria-hidden="true"
			>/</span
		>
		<a href={route.url} class="text-color-secondary label-medium-regular hover:underline">
			{route.name}
		</a>
	{/each}
</nav>
