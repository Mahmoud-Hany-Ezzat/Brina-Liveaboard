const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site path with the deploy base path. */
export const url = (path: string) => `${base}${path}`;

/** Prefix a site path with the base path and the language folder (English lives at the root). */
export const lurl = (lang: string, path: string) => url(`${lang === 'en' ? '' : `/${lang}`}${path}`);
