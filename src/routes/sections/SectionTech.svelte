<script>
	import { dict } from '$lib/utils/dict';
	import { getContext } from 'svelte';
	import techMd from '$lib/images/tech_md.webp';
	import techSm from '$lib/images/tech_sm.webp';

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang } = getContext('ui_context');

	$: glosary = dict[$lang];

	const list1 = [
		'HTML & CSS',
		'SASS / Tailwind CSS',
		'JavaScript / TypeScript',
		'SvelteKit',
		'React',
		'Vue',
		'Angular',
		'Bootstrap'
	];
	const list2 = [
		'Node.js',
		'Python / Django',
		'PHP / Laravel',
		'PostgreSQL',
		'MySQL',
		'MongoDB',
		'REST APIs',
		'Docker'
	];
</script>

<section id="tech" class="relative">
	<div
		class="max-w-[1512px] w-screen h-full relative flex justify-center items-center overflow-hidden pt-16 md:py-20 xl:px-20 xl:pt-[96px]"
	>
		<div
			class="flex flex-col xl:flex-row xl:items-center xl:gap-[110px] h-full w-full max-w-[1288px] z-10"
		>
			<div class="xl:block hidden relative w-[632px] h-[752px] px-5 md:px-8">
				<div
					class="absolute bg-[var(--color-surface-brand)] rounded bottom-0 left-0 w-[500px] h-[670px]"
					aria-hidden="true"
				></div>
				<picture
					class="absolute top-0 right-0 w-[524px] h-[670px] z-10 overflow-hidden object-cover rounded"
				>
					<source media="(min-width:580px)" srcset={techMd} class="w-[524px] h-[670px]" />
					<img
						src={techSm}
						alt="Software engineer working with modern frontend and backend technologies"
						width="524"
						height="670"
						loading="lazy"
						decoding="async"
						class="relative top-0 right-0 w-[524px] h-[670px] rounded object-cover"
					/>
				</picture>
			</div>
			<article class="flex flex-col gap-10 items-center max-h-full">
				<div class="flex flex-col gap-6 items-center px-5 md:px-8">
					<h2
						class="md:display-small-extrabold headline-medium-bold text-color-primary text-center xl:text-left"
					>
						{glosary.section_4.article_title}
					</h2>
				</div>
				<div class="xl:hidden relative w-[320px] md:w-[620px] h-[380px] md:h-[736px] px-5 md:px-8">
					<div
						class="absolute bg-[var(--color-surface-brand)] rounded top-0 right-0 w-[254px] h-[340px] md:w-[493px] md:h-[657px]"
						aria-hidden="true"
					></div>
					<picture
						class="absolute bottom-0 left-0 w-[254px] h-[340px] md:w-[493px] md:h-[657px] z-10 overflow-hidden object-cover rounded"
					>
						<source media="(min-width:580px)" srcset={techMd} class="w-[254px] h-[340px]" />
						<img
							src={techSm}
							alt=""
							width="493"
							height="657"
							loading="lazy"
							decoding="async"
							class="relative bottom-0 left-0 w-[254px] h-[340px] md:w-[493px] md:h-[657px] rounded object-cover"
						/>
					</picture>
				</div>

				<div class="flex flex-col gap-12 items-stretch w-full px-5 md:px-8">
					<div class="flex flex-col gap-8 items-stretch w-full">
						<h3
							class="pb-5 text-left label-medium-regular text-color-secondary border-b border-color-primary w-full"
						>
							{glosary.section_4.list_title_1}
						</h3>
						<ul class="grid grid-cols-1 md:grid-cols-2 gap-y-5">
							{#each list1 as item}
								<li class="flex flex-row items-center gap-3">
									<div
										class="rounded-full bg-[var(--color-surface-brand)] w-2 h-2"
										aria-hidden="true"
									></div>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>
					<div class="flex flex-col gap-8 items-stretch w-full">
						<h3
							class="pb-5 text-left label-medium-regular text-color-secondary border-b border-color-primary w-full"
						>
							{glosary.section_4.list_title_2}
						</h3>
						<ul class="grid grid-cols-1 md:grid-cols-2 gap-y-5">
							{#each list2 as item}
								<li class="flex flex-row items-center gap-3">
									<div
										class="rounded-full bg-[var(--color-surface-brand)] w-2 h-2"
										aria-hidden="true"
									></div>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</article>
		</div>
	</div>
</section>
