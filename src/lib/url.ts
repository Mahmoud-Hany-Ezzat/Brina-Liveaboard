// Prefix a root-relative path with the deploy base, so links work both at the
// domain root and under a sub-path such as GitHub Pages' /Brina-Liveaboard/.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}${path}`;
