import type { AppProps } from 'next/app';
import { useEffect } from 'react';

// Same list as _document; kept here so _app does not import the document.
const KIT_SCRIPTS = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

export default function App({ Component, pageProps }: AppProps) {
  // Development only: production pages ship without this bundle (unstable_runtimeJS: false)
  // and _document loads the kit directly. Here the kit waits until React has hydrated.
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    for (const src of KIT_SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const el = document.createElement('script');
      el.type = 'module';
      el.src = src;
      document.body.appendChild(el);
    }
  }, []);
  return <Component {...pageProps} />;
}
