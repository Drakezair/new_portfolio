import type { GetServerSideProps } from 'next';

import Layout from '@/components/Layout';
import { home } from '@/content/home';
import { getPosts, getTags, type Post } from '@/lib/notion';
import { href, type Locale } from '@/lib/site';

export const config = { unstable_runtimeJS: false };

interface Props {
  locale: Locale;
  posts: Post[];
  tags: string[];
  q: string;
  tag: string;
}

const one = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v[0] : (v ?? '')).slice(0, 80);

// Search and tags are plain query parameters (?q=, ?tag=): they work without
// JavaScript and every filtered view has its own link.
export const getServerSideProps: GetServerSideProps<Props> = async ({
  locale,
  query,
  res,
}) => {
  const q = one(query.q).trim();
  const tag = one(query.tag).trim();
  const [posts, tags] = await Promise.all([getPosts({ q, tag }), getTags()]);
  // Short CDN cache; Notion's signed cover URLs last an hour.
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=600, stale-while-revalidate=1200',
  );
  return {
    props: {
      locale: locale === 'es' ? 'es' : 'en',
      posts,
      tags: tags.filter((t) => t !== 'New'),
      q,
      tag,
    },
  };
};

export default function BlogPage({ locale, posts, tags, q, tag }: Props) {
  const t = home[locale].blog;
  const base = href('/blog', locale);
  const tagLink = (name?: string) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (name) params.set('tag', name);
    const s = params.toString();
    return s ? `${base}?${s}` : base;
  };

  return (
    <Layout
      locale={locale}
      path='/blog'
      title={t.title}
      description={t.description}
    >
      <div className='page'>
        <div className='wrap'>
          <h1>{t.h1}</h1>
          <p className='page__lead'>{t.lead}</p>

          <div className='blog-tools'>
            <form
              className='blog-search'
              action={base}
              method='get'
              role='search'
            >
              <div className='field'>
                <label htmlFor='blog-q'>{t.search}</label>
                <input
                  id='blog-q'
                  name='q'
                  type='search'
                  defaultValue={q}
                  autoComplete='off'
                />
              </div>
              {tag ? <input type='hidden' name='tag' value={tag} /> : null}
              <button className='btn btn--secondary' type='submit'>
                {t.searchButton}
              </button>
            </form>
            {tags.length > 0 ? (
              <nav aria-label={t.tagsLabel}>
                <ul className='blog-tags'>
                  <li>
                    <a href={tagLink()} aria-current={tag ? undefined : 'page'}>
                      {t.all}
                    </a>
                  </li>
                  {tags.map((name) => (
                    <li key={name}>
                      <a
                        href={tagLink(name)}
                        aria-current={tag === name ? 'page' : undefined}
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>

          {posts.length > 0 ? (
            <>
              <p className='blog-count' role='status'>
                {t.count(posts.length)}
              </p>
              <div className='grid blog-grid'>
                {posts.map((post) => (
                  <a
                    key={post.id}
                    className='card card--row card--open span-4 post-card'
                    href={href(`/blog/${post.id}`, locale)}
                    lang='es'
                  >
                    <h2 className='t-card'>{post.title}</h2>
                    <p>{post.description}</p>
                    <div className='panel'>
                      {post.image ? (
                        <img
                          className='frame__img'
                          src={post.image}
                          alt=''
                          loading='lazy'
                        />
                      ) : null}
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : (
            <div className='blog-empty stack-4'>
              <p role='status'>{t.none}</p>
              <p>
                <a className='link' href={base}>
                  {t.clear}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
