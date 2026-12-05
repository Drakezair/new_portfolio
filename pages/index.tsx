import type { GetStaticProps } from 'next';

import Arrow from '@/components/Arrow';
import Layout from '@/components/Layout';
import { home } from '@/content/home';
import { getPosts, type Post } from '@/lib/notion';
import { BOOKING_URL, href, LINKS, type Locale } from '@/lib/site';

export const config = { unstable_runtimeJS: false };

interface Props {
  locale: Locale;
  posts: Post[];
}

// Notion's file covers are signed URLs that expire after an hour: rebuild well inside that.
export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => ({
  props: {
    locale: locale === 'es' ? 'es' : 'en',
    posts: await getPosts({ limit: 3 }),
  },
  revalidate: 1800,
});

const check = (
  <span className='ui-file__check'>
    <svg viewBox='0 0 16 16' aria-hidden='true'>
      <path
        d='m4.5 8.2 2.3 2.3 4.7-5'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  </span>
);

const fileIcons: Record<string, string> = {
  'Google Sheets': '/assets/icons/google-sheets.svg',
  'Google Docs': '/assets/icons/google-docs.svg',
  Notion: '/assets/icons/notion.svg',
  PostgreSQL: '/assets/icons/postgres.svg',
  Markdown: '/assets/icons/markdown.svg',
};

/** One short line under a post's title: its first sentence when it is short, else its tags. */
function cardLine(post: Post): string {
  const first = post.description.split(/(?<=[.!?])\s/)[0]?.trim() ?? '';
  if (first && first.length <= 100) return first;
  return post.tags.filter((t) => t !== 'New').join(' · ');
}

function PostCard({ post, locale }: { post: Post; locale: Locale }) {
  return (
    <a
      className='card card--row card--open post-card'
      href={href(`/blog/${post.id}`, locale)}
      data-track='post-open'
      lang='es'
    >
      <h3>{post.title}</h3>
      <p>{cardLine(post)}</p>
      <div className='panel'>
        {post.image ? (
          <img
            className='frame__img'
            src={post.image}
            alt=''
            loading='lazy'
            data-source='client'
            data-subject='blog cover'
          />
        ) : null}
      </div>
    </a>
  );
}

const WAVE = [
  4, 7, 12, 9, 16, 11, 20, 14, 8, 17, 12, 6, 10, 18, 13, 7, 15, 9, 5, 11, 7, 4,
];

export default function HomePage({ locale, posts }: Props) {
  const t = home[locale];
  const p = t.process;
  const c = t.work.calendar;

  return (
    <Layout
      locale={locale}
      path='/'
      title={t.meta.title}
      description={t.meta.description}
    >
      {/* HERO: split, the agent's own chat on the brand's yellow, one live fact */}
      <section
        className='hero hero--split'
        data-enter=''
        aria-labelledby='hero-h'
      >
        <div className='wrap'>
          <div className='hero-text grid hero__grid'>
            <div className='hero__text span-5'>
              <h1 id='hero-h'>{t.hero.h1}</h1>
              <p className='hero__lead'>{t.hero.lead}</p>
              <div className='btn-row'>
                <a className='btn btn--primary' href={BOOKING_URL}>
                  {t.book}
                  <Arrow />
                </a>
                <a
                  className='btn btn--secondary'
                  href='#work'
                  data-track='see-work'
                >
                  {t.hero.second}
                </a>
              </div>
            </div>
            <div
              className='hero__media hero__ui frame span-6 start-7'
              data-visual=''
              role='img'
              aria-label={t.hero.label}
            >
              <div className='stage'>
                <div
                  className='at-rise fit hero__chat'
                  style={
                    {
                      '--fit-max': '420px',
                      '--ax': 'max(24px, 50% - 210px)',
                      '--ay': 'max(24px, 50% - 204px)',
                      '--ay-sm': '24px',
                    } as React.CSSProperties
                  }
                >
                  <div className='ui ui-panel ui-chat' data-ui='chat'>
                    <div className='ui-head'>
                      <span className='ui-agent' aria-hidden='true' />
                      <div className='ui-title'>{t.work.chat.agent}</div>
                      <span className='ui-chat__online'>
                        {t.work.chat.online}
                      </span>
                      <span className='ui-spacer' />
                    </div>
                    <div className='ui-chat__body'>
                      <div className='ui-chat__day'>{t.work.chat.day}</div>
                      <div className='ui-msg ui-msg--me' data-chat-q=''>
                        <span className='ui-msg__text'>{t.work.chat.q}</span>
                      </div>
                      <div className='ui-msg ui-msg--bot' data-chat-a=''>
                        <span
                          className='ui-agent ui-msg__av'
                          aria-hidden='true'
                        />
                        <span className='ui-msg__col'>
                          <span className='ui-chat__answer'>
                            {t.work.chat.a} <b>{t.work.chat.aBold}</b>
                          </span>
                          <span className='ui-chat__srcs'>
                            {[t.work.chat.src1, t.work.chat.src2].map((s) => (
                              <span key={s} className='ui-chat__src'>
                                <svg className='ui-icon' viewBox='0 0 16 16'>
                                  <path d='M4 2.5h5l3 3v8H4z' />
                                  <path d='M9 2.5v3h3' />
                                </svg>
                                {s}
                              </span>
                            ))}
                          </span>
                        </span>
                      </div>
                      <div className='ui-msg ui-msg--me'>
                        <span className='ui-msg__text'>
                          {t.work.chat.reply}
                        </span>
                      </div>
                      <div className='ui-msg ui-msg--bot'>
                        <span
                          className='ui-agent ui-msg__av'
                          aria-hidden='true'
                        />
                        <span className='ui-msg__col'>
                          <span className='ui-chat__answer'>
                            {t.work.chat.done}
                          </span>
                        </span>
                      </div>
                      <div className='ui-msg ui-msg--me'>
                        <span className='ui-msg__text'>
                          {t.work.chat.thanks}
                        </span>
                      </div>
                    </div>
                    <div className='ui-chat__input'>
                      <span className='ui-chat__ph'>{t.work.chat.input}</span>
                      <span className='ui-chat__send' aria-hidden='true'>
                        <svg viewBox='0 0 16 16' width='14' height='14'>
                          <path
                            d='M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='1.7'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES: services-list beside the one still diagram */}
      <section
        className='section g2m'
        id='services'
        aria-labelledby='services-h'
      >
        <div className='wrap'>
          <div className='grid grid--top'>
            <div className='span-5 split-col'>
              <div className='section-head'>
                <h2 id='services-h'>{t.services.h2}</h2>
                <p>{t.services.line}</p>
              </div>
              <ul className='rows'>
                {t.services.rows.map((r) => (
                  <li key={r.name}>
                    <span className='rows__name'>{r.name}</span>
                    <p>{r.line}</p>
                    <span className='rows__value'>{r.value}</span>
                  </li>
                ))}
              </ul>
              <p className='split-col__end'>
                <a className='link' href='#process' data-track='see-process'>
                  {t.services.link}
                </a>
              </p>
            </div>
            <div
              className='frame span-6 start-7 services__diagram'
              data-visual=''
            >
              <div className='dg' data-diagram=''>
                <script
                  type='application/json'
                  dangerouslySetInnerHTML={{
                    __html: JSON.stringify(t.services.diagram),
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK: the medical center's agent (client not named), two cards with its interfaces */}
      <section className='section g2m' id='work' aria-labelledby='work-h'>
        <div className='wrap split2'>
          <div className='split2__first'>
            <div className='section-head'>
              <h2 id='work-h'>{t.work.h2}</h2>
              <p>{t.work.line}</p>
            </div>
            <article className='card card--row card--open m-nolift w-a'>
              <h3>{t.work.voice.title}</h3>
              <p>{t.work.voice.line}</p>
              <div className='panel'>
                <div className='stage stage--fade-b'>
                  <div
                    className='at-rise to-edge fit'
                    style={
                      {
                        '--fit-max': '264px',
                        '--ax': 'max(24px, 50% - 132px)',
                        '--ay': '32px',
                        '--ay-sm': '24px',
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className='ui ui-panel ui-voice'
                      data-ui='voice'
                      role='img'
                      aria-label={t.work.voice.label}
                    >
                      <div className='ui-voice__top'>
                        <span className='ui-chip ui-chip--ink'>
                          {t.work.voice.status}
                        </span>
                        <span className='ui-spacer' />
                        <span className='ui-voice__time' data-voice-time=''>
                          01:12
                        </span>
                      </div>
                      <div className='ui-voice__orb' data-voice-orb='' />
                      <div className='ui-voice__who'>
                        <span className='ui-voice__name'>
                          {t.work.voice.agent}
                        </span>
                        <span className='ui-voice__with'>
                          {t.work.voice.with}
                        </span>
                      </div>
                      <div className='ui-voice__cap' data-voice-cap=''>
                        {t.work.voice.caption}
                      </div>
                      <div className='ui-voice__bar'>
                        <span className='ui-voice__btn' aria-hidden='true'>
                          <svg className='ui-icon' viewBox='0 0 16 16'>
                            <rect x='6' y='2' width='4' height='8' rx='2' />
                            <path d='M3.5 8a4.5 4.5 0 0 0 9 0M8 12.5V14' />
                          </svg>
                        </span>
                        <span className='ui-voice__wave' aria-hidden='true'>
                          {WAVE.map((h, i) => (
                            <i
                              key={i}
                              style={{ '--h': h } as React.CSSProperties}
                            />
                          ))}
                        </span>
                        <span
                          className='ui-voice__btn ui-voice__end'
                          aria-hidden='true'
                        >
                          <svg className='ui-icon' viewBox='0 0 16 16'>
                            <path d='M2.2 9.6c3.4-2.6 8.2-2.6 11.6 0l-1.1 1.9-2.5-.9V8.9a7.5 7.5 0 0 0-4.4 0v1.7l-2.5.9z' />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <article className='card card--row card--open m-nolift w-b'>
            <h3>{c.title}</h3>
            <p>{c.line}</p>
            <div className='panel'>
              <div className='stage stage--fade-b'>
                <div
                  className='at-rise to-edge fit'
                  style={
                    {
                      '--fit-max': '400px',
                      '--ax': 'max(24px, 50% - 200px)',
                      '--ay': '32px',
                      '--ay-sm': '24px',
                    } as React.CSSProperties
                  }
                  role='img'
                  aria-label={c.label}
                >
                  <div
                    className='ui ui-panel ui-calendar'
                    data-ui='calendar'
                    data-start='16'
                    data-end='20'
                    data-month={c.month.slice(0, 3)}
                  >
                    <div className='ui-cal__head'>
                      <div className='ui-cal__month'>
                        {c.month} <span>{c.year}</span>
                      </div>
                      <span className='ui-spacer' />
                      <span
                        className='ui-chip ui-chip--plain ui-chip--ink'
                        data-cal-range=''
                      >
                        {c.range}
                      </span>
                    </div>
                    <div className='ui-cal__dow' aria-hidden='true'>
                      {c.dow.map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                    <div className='ui-cal__days'>
                      {/* November 2026 starts on a Sunday */}
                      {[26, 27, 28, 29, 30, 31].map((d) => (
                        <span key={`p${d}`} className='ui-cal__d is-out'>
                          <b>{d}</b>
                        </span>
                      ))}
                      {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                        <span
                          key={d}
                          className={`ui-cal__d${d === 16 ? ' is-start' : d === 20 ? ' is-end' : d > 16 && d < 20 ? ' is-in' : d === 18 ? ' is-today' : ''}`}
                          data-d={d}
                        >
                          <b>{d}</b>
                        </span>
                      ))}
                    </div>
                    <div className='ui-cal__events'>
                      {c.ev.map((ev) => (
                        <div
                          key={ev.name}
                          className='ui-cal__ev'
                          data-ev={ev.value}
                        >
                          <span className='ui-cal__date'>
                            <b>{ev.value}</b>
                            <i>{c.month.slice(0, 3)}</i>
                          </span>
                          <span className='ui-cal__evtext'>
                            <span className='ui-cal__evtitle'>{ev.name}</span>
                            <span className='ui-cal__evsub'>{ev.line}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* PROCESS: pinned-chapters, the dealt moment; each step shows the interface it produces */}
      <section
        className='section'
        id='process'
        style={{ '--h': 2 } as React.CSSProperties}
        data-moment='pinned-chapters'
        aria-labelledby='process-h'
      >
        <div className='wrap mo-pc__grid'>
          <div className='mo-pc__text'>
            <h2 id='process-h'>{p.h2}</h2>
            <ol className='mo-pc__steps'>
              <li className='mo-pc__step'>
                <h3>{p.steps[0].title}</h3>
                <p>{p.steps[0].line}</p>
                <figure
                  className='mo-pc__visual mo-pc__visual--lit'
                  role='img'
                  aria-label={p.checklist.label}
                >
                  <div className='ui ui-panel ui-checks' data-ui='checklist'>
                    <div className='ui-checks__head'>
                      <div className='ui-title'>{p.checklist.title}</div>
                      <span className='ui-spacer' />
                      <div className='ui-meta' data-checks-count=''>
                        {p.checklist.count}
                      </div>
                    </div>
                    <div className='ui-checks__bar'>
                      <i
                        data-checks-bar=''
                        style={{ '--k': 0.6 } as React.CSSProperties}
                      />
                    </div>
                    <ul className='ui-checks__list'>
                      {p.checklist.items.map((item, i) => (
                        <li
                          key={item}
                          className={`ui-check${i < 3 ? ' is-done' : ''}`}
                        >
                          <span className='ui-check__box'>
                            <svg viewBox='0 0 16 16'>
                              <path d='m4.5 8.2 2.3 2.3 4.7-5' />
                            </svg>
                          </span>
                          <span className='ui-check__label'>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </figure>
              </li>
              <li className='mo-pc__step'>
                <h3>{p.steps[1].title}</h3>
                <p>{p.steps[1].line}</p>
                <figure
                  className='mo-pc__visual mo-pc__visual--lit'
                  role='img'
                  aria-label={p.files.label}
                >
                  <div
                    className='ui ui-files'
                    data-ui='files'
                    data-reading={p.files.reading}
                  >
                    <div className='ui-files__status'>
                      <span className='ui-dot' />
                      <span data-files-status=''>{p.files.status}</span>
                    </div>
                    <ul className='ui-files__grid'>
                      {p.files.items.map((f) => (
                        <li key={f.name} className='ui-file is-done'>
                          <span className='ui-file__icon'>
                            <img src={fileIcons[f.kind]} alt='' />
                          </span>
                          <span className='ui-file__name'>{f.name}</span>
                          <span className='ui-file__kind'>{f.kind}</span>
                          <span className='ui-file__bar'>
                            <i />
                          </span>
                          {check}
                        </li>
                      ))}
                    </ul>
                  </div>
                </figure>
              </li>
              <li className='mo-pc__step'>
                <h3>{p.steps[2].title}</h3>
                <p>{p.steps[2].line}</p>
                <figure
                  className='mo-pc__visual mo-pc__visual--lit'
                  role='img'
                  aria-label={p.term.label}
                >
                  <div className='ui ui-panel ui-term' data-ui='terminal-run'>
                    <div className='ui-term__head'>
                      <span className='ui-dots' aria-hidden='true'>
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className='ui-term__title'>clinic/agent</span>
                      <span className='ui-meta'>zsh</span>
                      <span className='ui-spacer' />
                    </div>
                    <div className='ui-term__screen' data-term-screen=''>
                      <div className='ui-term__track' data-term-track=''>
                        <div className='ui-term__ln ui-term__cmd'>
                          <span className='ui-term__cwd'>
                            ~/<span className='ui-term__up'>clinic/</span>agent
                          </span>
                          <span className='ui-term__sig'>$</span>
                          <span className='ui-term__typed' data-term-cmd=''>
                            pytest evals
                          </span>
                        </div>
                        <div
                          className='ui-term__ln ui-term__meter'
                          data-term-out=''
                          data-term-meter=''
                        >
                          <span
                            className='ui-term__bar'
                            style={{ '--p': 1 } as React.CSSProperties}
                          >
                            <i />
                          </span>
                          <span className='ui-term__count' data-term-count=''>
                            {p.term.files}
                          </span>
                        </div>
                        {[
                          ['evals/booking.py', '64', '8.4s'],
                          ['evals/reschedule.py', '41', '6.1s'],
                          ['evals/catalog_rag.py', '52', '7.9s'],
                          ['evals/voice_calls.py', '38', '11.2s'],
                        ].map(([file, n, time]) => (
                          <div
                            key={file}
                            className='ui-term__ln ui-term__log'
                            data-term-out=''
                            data-term-step=''
                          >
                            <svg
                              className='ui-term__tick'
                              viewBox='0 0 16 16'
                              aria-hidden='true'
                            >
                              <path d='m3.5 8.4 2.8 2.8 6.2-6.4' />
                            </svg>
                            <span className='ui-term__path'>{file}</span>
                            <span className='ui-term__n'>{n}</span>
                            <span className='ui-term__t'>{time}</span>
                          </div>
                        ))}
                        <div
                          className='ui-term__ln ui-term__gap'
                          data-term-out=''
                          aria-hidden='true'
                        />
                        <div
                          className='ui-term__ln ui-term__sum'
                          data-term-out=''
                        >
                          <span className='ui-term__key'>{p.term.tests}</span>
                          <span className='ui-term__val'>
                            195 {p.term.passed}
                          </span>
                          <span className='ui-term__dim'>(195)</span>
                        </div>
                        <div
                          className='ui-term__ln ui-term__done'
                          data-term-out=''
                          data-term-done=''
                        >
                          <span className='ui-term__ok'>
                            <svg viewBox='0 0 16 16' aria-hidden='true'>
                              <path d='m4.5 8.3 2.4 2.4 4.6-5' />
                            </svg>
                          </span>
                          <b>{p.term.done}</b>
                          <span className='ui-term__dim'>33.6s</span>
                        </div>
                        <div
                          className='ui-term__ln ui-term__cmd'
                          data-term-next=''
                        >
                          <span className='ui-term__cwd'>
                            ~/<span className='ui-term__up'>clinic/</span>agent
                          </span>
                          <span className='ui-term__sig'>$</span>
                          <span className='ui-term__typed' />
                          <i className='ui-term__caret' aria-hidden='true' />
                        </div>
                      </div>
                    </div>
                  </div>
                </figure>
              </li>
            </ol>
          </div>
          <div className='mo-pc__visuals frame' />
        </div>
      </section>

      {/* EXPERIENCE: the companies beside the real tools */}
      <section
        className='section g2m'
        id='experience'
        aria-labelledby='experience-h'
      >
        <div className='wrap'>
          <div className='grid grid--top'>
            <div className='span-5 stack-4'>
              <div className='section-head'>
                <h2 id='experience-h'>{t.experience.h2}</h2>
                <p>{t.experience.muted}</p>
              </div>
              <ul className='rows'>
                {t.experience.rows.map((r) => (
                  <li key={r.name}>
                    <span className='rows__name'>{r.name}</span>
                    <p>{r.line}</p>
                    <span className='rows__value'>{r.value}</span>
                  </li>
                ))}
              </ul>
              <p>
                <a className='link' href={LINKS.cv} data-track='cv-download'>
                  {t.experience.cv}
                </a>
              </p>
            </div>
            <div className='span-6 start-7 stack-4'>
              <p className='t-label muted'>{t.experience.toolsLabel}</p>
              <div
                className='ic-grid ic-grid--mosaic ic-grid--cols-3'
                data-visual=''
                role='img'
                aria-label={t.experience.tools.map((x) => x.name).join(', ')}
              >
                {t.experience.tools.map((tool) => (
                  <div key={tool.id} className='ic-cell'>
                    <span className='ic-tile ic-tile--40'>
                      <img
                        className={`ic ic-40${tool.cls ? ` ${tool.cls}` : ''}`}
                        src={`/assets/icons/${tool.id}.svg`}
                        alt=''
                        width='40'
                        height='40'
                      />
                    </span>
                    <div>
                      <div className='ic-cell__name'>{tool.name}</div>
                      <div className='ic-cell__meta'>{tool.meta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ: every answer open */}
      <section className='section g2m' id='faq' aria-labelledby='faq-h'>
        <div className='wrap split2'>
          <div className='split2__first'>
            <div className='faq-head stack-4'>
              <h2 id='faq-h'>{t.faq.h2}</h2>
              <p className='muted'>{t.faq.line}</p>
              <p>
                <a className='link' href='#contact' data-track='faq-book'>
                  {t.faq.link}
                </a>
              </p>
            </div>
            <div className='faq faq-a'>
              {t.faq.items.slice(0, 2).map((f) => (
                <div key={f.q} className='faq__item'>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className='faq faq-b'>
            {t.faq.items.slice(2).map((f) => (
              <div key={f.q} className='faq__item'>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* WRITING: the three newest posts from Notion */}
      <section className='section g2m' id='writing' aria-labelledby='writing-h'>
        <div className='wrap split2'>
          <div className='split2__first'>
            <div className='section-head section-head--split'>
              <div>
                <h2 id='writing-h'>{t.writing.h2}</h2>
                <p>{t.writing.line}</p>
              </div>
              <a
                className='link'
                href={href('/blog', locale)}
                data-track='read-blog'
              >
                {t.writing.link}
              </a>
            </div>
            {posts[0] ? (
              <PostCard post={posts[0]} locale={locale} />
            ) : (
              <p>{t.writing.empty}</p>
            )}
          </div>
          {posts.length > 1 ? (
            <div className='split2__rest'>
              {posts.slice(1).map((post) => (
                <PostCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </Layout>
  );
}
