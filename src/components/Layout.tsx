import Head from 'next/head';
import type { ReactNode } from 'react';

import Arrow from '@/components/Arrow';
import { home } from '@/content/home';
import {
  BOOKING_URL,
  href,
  LINKS,
  type Locale,
  otherLocalePath,
  SITE_URL,
} from '@/lib/site';

interface Props {
  locale: Locale;
  /** The current path without the locale prefix, for the language switch and canonical. */
  path: string;
  title: string;
  description: string;
  image?: string | null;
  type?: 'website' | 'article';
  children: ReactNode;
}

const LinkedIn = () => (
  <svg
    className='ic ic-svg ic-24'
    aria-hidden='true'
    fill='currentColor'
    viewBox='0 0 256 256'
  >
    <path d='M218.1 218.1h-37.9v-59.4c0-14.2-.3-32.4-19.7-32.4-19.8 0-22.8 15.4-22.8 31.4v60.4H99.8V96h36.4v16.7h.5a39.9 39.9 0 0 1 35.9-19.7c38.4 0 45.5 25.3 45.5 58.2v67ZM57 79.3a22 22 0 1 1 0-44 22 22 0 0 1 0 44Zm19 138.8H37.9V96h38v122.1ZM237 0H18.9A18.7 18.7 0 0 0 0 18.5v219A18.7 18.7 0 0 0 18.9 256H237a18.7 18.7 0 0 0 19-18.5v-219A18.7 18.7 0 0 0 237 0Z' />
  </svg>
);

const YouTube = () => (
  <svg
    className='ic ic-svg ic-24 ic-land'
    aria-hidden='true'
    fill='currentColor'
    viewBox='-0.48 3.065 24.96 17.87'
  >
    <path d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' />
  </svg>
);

export default function Layout({
  locale,
  path,
  title,
  description,
  image,
  type = 'website',
  children,
}: Props) {
  const t = home[locale];
  const onHome = path === '/';
  // Section links work from every page: on the home page they stay in-page.
  const homeHref = href('/', locale);
  const at = (id: string) => (onHome ? `#${id}` : `${homeHref}#${id}`);
  const local = (target: string) =>
    target.startsWith('#')
      ? at(target.slice(1))
      : target.startsWith('/') && !target.startsWith('/cv')
        ? href(target, locale)
        : target;
  const canonical = `${SITE_URL}${href(path, locale) === '/' ? '' : href(path, locale)}`;
  const shareImage = image || `${SITE_URL}/share.jpg`;
  const year = new Date().getFullYear();

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1, viewport-fit=cover'
        />
        <meta name='description' content={description} />
        <link rel='canonical' href={canonical} />
        <link
          rel='alternate'
          hrefLang='en'
          href={`${SITE_URL}${path === '/' ? '' : path}`}
        />
        <link
          rel='alternate'
          hrefLang='es'
          href={`${SITE_URL}${href(path, 'es')}`}
        />
        <meta property='og:type' content={type} />
        <meta property='og:title' content={title} />
        <meta property='og:description' content={description} />
        <meta property='og:url' content={canonical} />
        <meta property='og:image' content={shareImage} />
        <meta name='twitter:card' content='summary_large_image' />
      </Head>

      <header className='nav nav--split'>
        <div className='wrap nav__bar'>
          <a className='skip-link' href='#top'>
            {t.nav.skip}
          </a>
          <nav
            className='nav__links'
            aria-label={locale === 'es' ? 'Principal' : 'Main'}
          >
            <div className='nav__item'>
              <a className='nav__link' href={at('services')}>
                {t.nav.services}
              </a>
            </div>
            <div className='nav__item'>
              <a className='nav__link' href={at('work')}>
                {t.nav.work}
              </a>
            </div>
            <div className='nav__item'>
              <a className='nav__link' href={at('process')}>
                {t.nav.process}
              </a>
            </div>
            <div className='nav__item'>
              <a
                className='nav__link'
                href={href('/blog', locale)}
                aria-current={path.startsWith('/blog') ? 'page' : undefined}
              >
                {t.nav.blog}
              </a>
            </div>
          </nav>
          <a className='nav__logo' href={onHome ? '#top' : homeHref}>
            <span className='mark' data-mark='arc' aria-hidden='true' />
            Luis Andrade
          </a>
          <div className='nav__actions'>
            <a
              className='nav__link'
              href={otherLocalePath(href(path, locale), locale)}
              hrefLang={locale === 'en' ? 'es' : 'en'}
              data-track='lang-switch'
              aria-label={t.nav.otherLabel}
            >
              {t.nav.other}
            </a>
            <a className='btn btn--primary' href={BOOKING_URL}>
              {t.book}
            </a>
          </div>
          <button
            className='nav__toggle'
            type='button'
            aria-expanded='false'
            aria-label={t.nav.menu}
          >
            <svg width='18' height='18' viewBox='0 0 18 18' aria-hidden='true'>
              <path
                d='M2 5h14M2 13h14'
                stroke='currentColor'
                strokeWidth='1.6'
                strokeLinecap='round'
              />
            </svg>
          </button>
        </div>
      </header>

      <main id='top'>{children}</main>

      <footer
        className='footer closing footer--dark ground-inverse g2m'
        id='contact'
        aria-labelledby='close-h'
      >
        <div className='wrap'>
          <div className='closing__cta close--type'>
            <div className='section-head'>
              <h2 id='close-h'>{t.close.h2}</h2>
              <p>{t.close.line}</p>
            </div>
            <a
              className='btn btn--primary btn--xl btn--wide'
              href={BOOKING_URL}
            >
              {t.book}
              <Arrow />
            </a>
          </div>
          <div className='closing__links'>
            <div className='grid'>
              <div className='span-4 stack-4'>
                <a className='nav__logo' href={onHome ? '#top' : homeHref}>
                  <span className='mark' data-mark='arc' aria-hidden='true' />
                  Luis Andrade
                </a>
                <p className='footer__lede'>{t.footer.lede}</p>
              </div>
              {t.footer.cols.map((col) => (
                <div key={col.title} className='span-2 footer__col'>
                  <h3>{col.title}</h3>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={local(l.href)}
                          data-track={`footer-${l.label}`}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className='footer__legal'>
              <span>
                &copy; {year} {t.footer.legal}. {t.footer.marks}.
              </span>
              <div className='socials'>
                <a href={LINKS.linkedin} aria-label='LinkedIn'>
                  <LinkedIn />
                </a>
                <a href={LINKS.youtube} aria-label='YouTube'>
                  <YouTube />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
