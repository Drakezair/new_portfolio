import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import { NotionAPI } from 'notion-client';
import type { CodeBlock, ExtendedRecordMap } from 'notion-types';
import { NotionRenderer } from 'react-notion-x';

import Layout from '@/components/Layout';
import NotionCode from '@/components/NotionCode';
import { home } from '@/content/home';
import { getPost, normaliseId, type Post } from '@/lib/notion';
import { href, type Locale } from '@/lib/site';

export const config = { unstable_runtimeJS: false };

interface Props {
  locale: Locale;
  post: Post;
  recordMap: ExtendedRecordMap;
}

// Posts render on first visit and refresh every 30 minutes, inside the hour
// that Notion's signed image URLs stay valid.
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [],
  fallback: 'blocking',
});

export const getStaticProps: GetStaticProps<Props> = async ({
  params,
  locale,
}) => {
  const id = normaliseId(String(params?.id ?? ''));
  if (!id) return { notFound: true, revalidate: 60 };

  const post = await getPost(id);
  if (!post) return { notFound: true, revalidate: 60 };

  try {
    const recordMap = await new NotionAPI().getPage(id);
    return {
      props: { locale: locale === 'es' ? 'es' : 'en', post, recordMap },
      revalidate: 1800,
    };
  } catch (err) {
    console.error(err); // eslint-disable-line no-console
    return { notFound: true, revalidate: 60 };
  }
};

export default function BlogPost({ locale, post, recordMap }: Props) {
  const t = home[locale].blog;
  return (
    <Layout
      locale={locale}
      path={`/blog/${post.id}`}
      title={`${post.title}: Luis Andrade`}
      description={post.description || post.title}
      image={post.image}
      type='article'
    >
      <Head>
        {/* Notion's own styles only where Notion renders (they reset focus outlines page-wide) */}
        <link rel='stylesheet' href='/assets/notion/notion.css' />
        <link rel='stylesheet' href='/assets/notion/prism.css' />
      </Head>
      <article className='post' lang='es'>
        <div className='wrap'>
          <header className='post__head'>
            <a
              className='link post__back'
              href={href('/blog', locale)}
              lang={locale}
            >
              {t.back}
            </a>
            <h1 className='page-title'>{post.title}</h1>
            {post.description ? (
              <p className='page__lead'>{post.description}</p>
            ) : null}
            {post.tags.length ? (
              <p className='post__tags'>
                {post.tags
                  .filter((tag) => tag !== 'New')
                  .map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
              </p>
            ) : null}
          </header>
          {post.image ? (
            <figure className='post__cover'>
              <img src={post.image} alt='' />
            </figure>
          ) : null}
          <NotionRenderer
            recordMap={recordMap}
            fullPage={false}
            darkMode={false}
            disableHeader
            components={{
              Code: ({ block }: { block: CodeBlock }) => (
                <NotionCode block={block} recordMap={recordMap} />
              ),
            }}
          />
        </div>
      </article>
    </Layout>
  );
}
