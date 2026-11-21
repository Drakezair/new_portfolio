export type Locale = 'en' | 'es';

export const SITE_URL = 'https://luisandrade.me';

/**
 * Where every "Book a call" button goes: the 15-minute Calendly event.
 * NEXT_PUBLIC_BOOKING_URL overrides it.
 */
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL || 'https://calendly.com/ownlab/15min';

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/luisandrademe',
  youtube: 'https://www.youtube.com/@luisandrademe',
  cv: '/cv/luis-andrade-ai-engineer.pdf',
};

/** The path of the same page in the other language. */
export function otherLocalePath(path: string, locale: Locale): string {
  const clean = path.replace(/^\/es(?=\/|$)/, '') || '/';
  return locale === 'en' ? (clean === '/' ? '/es' : `/es${clean}`) : clean;
}

/** A link inside the site, in the given language. */
export function href(path: string, locale: Locale): string {
  if (locale === 'en') return path;
  return path === '/' ? '/es' : `/es${path}`;
}
