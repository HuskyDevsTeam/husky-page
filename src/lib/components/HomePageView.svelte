<script>
	import SeoHead from '$lib/components/SeoHead.svelte';
	import { dict } from '$lib/utils/dict';
	import { buildOrganizationSchema } from '$lib/utils/seo';
	import SectionHero from '../../routes/sections/SectionHero.svelte';
	import SectionMarmoteo from '../../routes/sections/SectionMarmoteo.svelte';
	import SectionWork from '../../routes/sections/SectionWork.svelte';
	import SectionAchievements from '../../routes/sections/SectionAchievements.svelte';
	import SectionServices from '../../routes/sections/SectionServices.svelte';
	import SectionTech from '../../routes/sections/SectionTech.svelte';
	import SectionTeam from '../../routes/sections/SectionTeam.svelte';
	import SectionContact from '../../routes/sections/SectionContact.svelte';

	/** @type {'en' | 'es'} */
	export let lang = 'en';

	$: glosary = dict[lang];
	$: schemas = [buildOrganizationSchema(lang)];
</script>

<SeoHead title={glosary.seo.homeTitle} description={glosary.seo.homeDescription} {schemas} />

<SectionHero />
<SectionMarmoteo />
<SectionWork />
<SectionAchievements />
<SectionServices />
<SectionTech />
<SectionTeam />
<SectionContact />
