import type { GetStaticProps } from 'next';

import Layout from '@/components/Layout';
import { href, type Locale } from '@/lib/site';

export const config = { unstable_runtimeJS: false };

export const getStaticProps: GetStaticProps<{ locale: Locale }> = async ({
  locale,
}) => ({
  props: { locale: locale === 'es' ? 'es' : 'en' },
});

const copy = {
  en: {
    title: 'Page not found: Luis Andrade',
    h1: 'This page does not exist',
    line: 'The link may be old, or the post may have moved.',
    blog: 'Read the blog',
    home: 'Go to the home page',
  },
  es: {
    title: 'Página no encontrada: Luis Andrade',
    h1: 'Esta página no existe',
    line: 'El enlace puede ser viejo o el post pudo cambiar de lugar.',
    blog: 'Leer el blog',
    home: 'Ir al inicio',
  },
};

export default function NotFound({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <Layout locale={locale} path='/404' title={t.title} description={t.line}>
      <div className='page'>
        <div className='wrap stack-4'>
          <h1>{t.h1}</h1>
          <p className='page__lead'>{t.line}</p>
          <p>
            <a className='link' href={href('/blog', locale)}>
              {t.blog}
            </a>
            {' · '}
            <a className='link' href={href('/', locale)}>
              {t.home}
            </a>
          </p>
        </div>
      </div>
    </Layout>
  );
}
