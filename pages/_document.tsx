import Document, {
  type DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';

/*
 * The design system (public/assets, from the tasteskill kit) is plain CSS and
 * ES modules. Pages render on the server and ship without React's runtime
 * (`unstable_runtimeJS: false`), so the kit's scripts own the DOM in the
 * browser and nothing hydrates over them.
 *
 * Deal: service · hero split (re-dealt: no photographs) · nav-split · close-type · footer-dark (re-dealt
 * from footer-visit: no street to visit) · rhythm space · buttons solid ·
 * mark arc · palette: the client's yellow (start.mjs brand) · type hanken · moment pinned-chapters.
 */

const PALETTE = `:root {
  --p-bg: #f6f5f1; --p-surface: #e9e8e4; --p-ink: #111111; --p-muted: #656563;
  --p-accent: #ffd60a; --p-accent-ink: #111111; --p-action: #111111; --p-action-ink: #f6f5f1;
  --p-inv-bg: #111111; --p-inv-surface: #1e1e1d; --p-inv-ink: #f6f5f1; --p-inv-muted: #959592;
  --p-inv-accent: #ffd60a; --p-inv-accent-ink: #111111; --p-inv-action: #ffd60a; --p-inv-action-ink: #111111;
  --font-display: "Hanken Grotesk", system-ui, sans-serif;
  --font-text: "Hanken Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.038em;
}`;

const ENTER = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)`;
const MOMENTS = `document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`;

const KIT_SCRIPTS = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

const FRAGMENTS = [
  'voice',
  'chat',
  'calendar',
  'checklist',
  'files',
  'terminal-run',
];

export default class SiteDocument extends Document<{ locale: string }> {
  static async getInitialProps(ctx: DocumentContext) {
    const initial = await Document.getInitialProps(ctx);
    return { ...initial, locale: ctx.locale ?? 'en' };
  }

  render() {
    const lang = this.props.locale === 'es' ? 'es' : 'en';
    return (
      <Html
        lang={lang}
        data-type='service'
        data-radius='soft'
        data-buttons='solid'
        data-motion=''
      >
        <Head>
          <meta name='site-kind' content='other' />
          <meta name='page-type' content='service' />
          <meta name='theme-color' content='#f6f5f1' />
          <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
          <link rel='preconnect' href='https://fonts.googleapis.com' />
          <link
            rel='preconnect'
            href='https://fonts.gstatic.com'
            crossOrigin=''
          />
          <link
            href='https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap'
            rel='stylesheet'
          />
          <link rel='stylesheet' href='/assets/system.css' />
          <link rel='stylesheet' href='/assets/ui/cards.css' />
          <link rel='stylesheet' href='/assets/motion/motion.css' />
          <link rel='stylesheet' href='/assets/backgrounds/backgrounds.css' />
          <link rel='stylesheet' href='/assets/layout/layout.css' />
          <link rel='stylesheet' href='/assets/icons/icon.css' />
          <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
          <link rel='stylesheet' href='/assets/ui/base.css' />
          {FRAGMENTS.map((f) => (
            <link
              key={f}
              rel='stylesheet'
              href={`/assets/ui/${f}/fragment.css`}
            />
          ))}
          <link rel='stylesheet' href='/assets/diagrams/diagram.css' />
          <link
            rel='stylesheet'
            href='/assets/moments/pinned-chapters/moment.css'
          />
          <link rel='stylesheet' href='/assets/site.css' />
          <script dangerouslySetInnerHTML={{ __html: ENTER }} />
          <script src='/assets/backgrounds/backgrounds.js' />
          <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
          <link rel='modulepreload' href='/assets/moments/moments.js' />
          <link rel='modulepreload' href='/assets/moments/lib.js' />
          <link
            rel='modulepreload'
            href='/assets/moments/pinned-chapters/moment.js'
          />
        </Head>
        <body>
          <Main />
          <NextScript />
          {/* Production pages ship no React runtime, so the kit can load at once. In `next dev` React
              still hydrates, and _app loads these after it does (a DOM changed first fails hydration). */}
          {/* Umami (umami.ownlab.cloud): counts luisandrade.me only, so local and preview builds send
              nothing. track.js adds the funnel events (sections read, Book a call, the Calendly booking). */}
          <script
            defer
            src='https://umami.ownlab.cloud/script.js'
            data-website-id='b8721900-36ab-4ce7-bf07-d03a538fb6ba'
            data-domains='luisandrade.me'
          />
          <script defer src='/assets/track.js' />
          {process.env.NODE_ENV === 'production'
            ? KIT_SCRIPTS.map((src) => (
                <script key={src} type='module' src={src} />
              ))
            : null}
        </body>
      </Html>
    );
  }
}
