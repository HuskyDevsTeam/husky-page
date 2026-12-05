import { getLangFromPath } from '$lib/utils/i18n';

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const lang = getLangFromPath(event.url.pathname);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('<html lang="en">', `<html lang="${lang}">`)
	});
}
