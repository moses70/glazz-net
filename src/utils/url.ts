/**
 * Prefixes an internal absolute path with Astro's configured BASE_URL
 * so links and static assets work both at root (https://glazz.net/)
 * and under a repository subpath (https://<user>.github.io/<repo>/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

/**
 * Checks whether a navigation href matches the current request pathname.
 */
export function isActivePath(currentPathname: string, href: string): boolean {
  const target = withBase(href).replace(/\/$/, '') || '/';
  const current = currentPathname.replace(/\/$/, '') || '/';
  return current === target;
}
