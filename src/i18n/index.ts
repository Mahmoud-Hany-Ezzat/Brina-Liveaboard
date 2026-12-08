import en, { type Dict } from './en';
import it from './it';
import ru from './ru';
import de from './de';
import { lurl } from '../lib/url';

export const langs = ['en', 'it', 'ru', 'de'] as const;
export type Lang = (typeof langs)[number];
export type { Dict };

export const dicts: Record<Lang, Dict> = { en, it, ru, de };

/** Short codes shown in the switcher. */
export const langCodes: Record<Lang, string> = { en: 'EN', it: 'IT', ru: 'RU', de: 'DE' };

/** getStaticPaths for pages under src/pages/[...lang]/: English at the root, the rest in folders. */
export const langPaths = () => langs.map((l) => ({ params: { lang: l === 'en' ? undefined : l } }));

/** Language of the page being rendered, from the [...lang] route param. */
export function useLang(params: Record<string, string | undefined>) {
  const lang = (langs as readonly string[]).includes(params.lang ?? '') ? (params.lang as Lang) : 'en';
  return { lang, t: dicts[lang], l: (path: string) => lurl(lang, path) };
}

/** The route without base path or language folder, e.g. "/boat/". Used by the switcher and hreflang. */
export function routeOf(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const m = p.match(/^\/(it|ru|de)(\/|$)/);
  if (m) p = p.slice(m[1].length + 1);
  return p.startsWith('/') ? p : `/${p}`;
}
