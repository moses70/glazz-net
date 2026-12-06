export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const SITE = {
  name: 'glazz.net',
  title: 'glazz.net',
  description:
    'glazz.net — Minimalistische, sachliche Webpräsenz auf Basis von Astro.',
  lang: 'de',
  domain: 'glazz.net',
  repositoryUrl: 'https://github.com/moses70/glazz-net',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Start', href: '/' },
  { label: 'Über', href: '/ueber/' },
  { label: 'Kontakt', href: '/kontakt/' },
] as const;
