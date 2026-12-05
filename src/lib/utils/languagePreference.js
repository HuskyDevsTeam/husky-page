const STORAGE_KEY = 'language';

/**
 * Persist the visitor's language choice ('ES' / 'EN', the format the site already used).
 * @param {'en' | 'es'} lang
 */
export function saveLanguagePreference(lang) {
	try {
		localStorage.setItem(STORAGE_KEY, lang === 'es' ? 'ES' : 'EN');
	} catch {
		// Storage blocked (private mode, disabled cookies): the suggestion just shows again.
	}
}

/**
 * Visitor's preferred language: the saved choice, or else the browser language.
 * Browser-only.
 * @returns {'en' | 'es'}
 */
export function getPreferredLanguage() {
	let saved = null;
	try {
		saved = localStorage.getItem(STORAGE_KEY);
	} catch {
		saved = null;
	}
	if (saved === 'ES') return 'es';
	if (saved === 'EN') return 'en';

	const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
	const first = (languages[0] || '').toLowerCase();
	return first.startsWith('es') ? 'es' : 'en';
}
