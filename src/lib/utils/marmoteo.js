export const MARMOTEO_APP_URL = 'https://app.marmoteo.com';
export const MARMOTEO_DEMO_STORE_URL = 'https://jojo-store.marmoteo.com/';

/**
 * Build an attributed link targeting app.marmoteo.com.
 * @param {string} contentTag
 * @param {string} [path]
 * @returns {string}
 */
export function getMarmoteoUrl(contentTag, path = '') {
	const url = new URL(path || '/', MARMOTEO_APP_URL);
	url.searchParams.set('utm_source', 'huskydevs');
	url.searchParams.set('utm_medium', 'referral');
	url.searchParams.set('utm_campaign', 'marmoteo_launch');
	url.searchParams.set('utm_content', contentTag);
	return url.toString();
}
