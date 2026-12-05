<script>
	import { dict } from '$lib/utils/dict';
	import { getContext } from 'svelte';
	import { LogoWhatsapp, MailOutline } from 'svelte-ionicons';
	import huskyCall from '$lib/images/husky_call.webp';
	import videoPoster from '$lib/images/contact_banner_poster.jpg';
	import videoBanner from '$lib/videos/contact_banner_video.webm';

	/** @type {import('$lib/utils/types').DataContext} */
	const { lang } = getContext('ui_context');

	$: glosary = dict[$lang];
	$: whatsappUrl = `https://wa.me/584120819758?text=${encodeURIComponent(glosary.section_0.whatsapp_text)}`;
</script>

<section id="contact" class="relative xl:h-[684px] md:min-h-[1040px] min-h-[780px] overflow-hidden">
	<div
		class="absolute inset-0 overflow-hidden w-full h-full"
		id="videoContainer"
		aria-hidden="true"
	>
		<video
			id="backgroundVideo"
			autoplay
			muted
			loop
			playsinline
			preload="none"
			poster={videoPoster}
			width="1280"
			height="720"
			class="object-cover object-center h-full w-full"
		>
			<source src={videoBanner} type="video/webm" />
		</video>
	</div>
	<div
		class="max-w-[1512px] w-screen h-full relative flex justify-center items-center bg-[var(--color-mask-primary)] overflow-hidden py-16 md:py-20 xl:px-20"
	>
		<div
			class="flex flex-col xl:flex-row xl:items-center xl:gap-[110px] h-full w-full max-w-[1288px] z-10"
		>
			<article class="flex flex-col gap-6 items-center xl:items-start px-5 md:px-8 max-h-full">
				<div class="flex flex-col gap-6 items-center xl:items-start">
					<div class="flex flex-col gap-3 items-center xl:items-start">
						<p class="body-overline-medium text-color-brand">
							{glosary.section_6.section_title}
						</p>
						<h2
							class="md:display-small-extrabold xl:text-left text-center headline-medium-bold text-color-primary"
						>
							{glosary.section_6.article_title}
						</h2>
					</div>
					<a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
						<img
							src={huskyCall}
							alt={glosary.section_6.article_image}
							width="524"
							height="524"
							loading="lazy"
							decoding="async"
							class="xl:hidden max-w-[260px] max-h-[260px] md:max-w-[460px] md:max-h-[460px] my-2"
						/>
					</a>
					<p class="text-center body-medium-regular text-color-secondary xl:text-left">
						{glosary.section_6.article_text}
					</p>
				</div>
				<div class="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
					<a
						href={whatsappUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="button button-active button-large w-full sm:w-auto sm:min-w-[260px]"
					>
						<LogoWhatsapp color="var(--color-icon-primary-invert)" size={24} />
						<span>{glosary.section_6.article_button}</span>
					</a>
					<a
						href="mailto:huskydevsteam@gmail.com"
						class="button button-outline button-large w-full sm:w-auto sm:min-w-[200px] !bg-[var(--color-surface-primary)]"
					>
						<MailOutline color="var(--color-icon-brand)" size={22} />
						<span>{glosary.section_6.email_button}</span>
					</a>
				</div>
			</article>
			<div class="hidden xl:flex shrink-0">
				<a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
					<img
						src={huskyCall}
						alt={glosary.section_6.article_image}
						width="524"
						height="524"
						loading="lazy"
						decoding="async"
						class="max-w-[524px] max-h-[524px]"
					/>
				</a>
			</div>
		</div>
	</div>
</section>
