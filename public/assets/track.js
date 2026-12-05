/*
 * Analytics for luisandrade.me on Umami (umami.ownlab.cloud). Pageviews come from Umami's own script;
 * this file adds the events of the conversion funnel:
 *
 *   section-view      a home section was on screen          { section }
 *   scroll-depth      25 / 50 / 75 / 100 % of the page read  { depth }
 *   book-call-click   any "Book a call" button               { location }
 *   calendly-viewed   the booking calendar opened            { location }
 *   calendly-time     a time was picked in Calendly          { location }
 *   call-booked       the call was booked (the conversion)   { location }
 *   cta-click         a named link (data-track)              { name, location }
 *   outbound-click    a link to another site                 { url, location }
 *   blog-search       a blog search                          { q, tag }
 *
 * "Book a call" opens Calendly's popup when its widget has loaded (so the booking itself is tracked)
 * and is a plain link to Calendly otherwise. No personal data is sent.
 */
(function () {
  var queue = [];
  function track(name, data) {
    if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data);
    else queue.push([name, data]);
  }
  var flush = setInterval(function () {
    if (!window.umami || typeof window.umami.track !== 'function') return;
    clearInterval(flush);
    queue.splice(0).forEach(function (e) { window.umami.track(e[0], e[1]); });
  }, 300);
  setTimeout(function () { clearInterval(flush); }, 15000);

  function where(el) {
    var named = el.closest('[data-track-location]');
    if (named) return named.getAttribute('data-track-location');
    var box = el.closest('header, footer, section[id], .post, .page');
    if (!box) return 'page';
    if (box.tagName === 'HEADER') return 'nav';
    if (box.tagName === 'FOOTER') return el.closest('.closing__cta') ? 'close' : 'footer';
    if (box.id) return box.id.replace(/^top$/, 'hero');
    return box.classList.contains('post') ? 'post' : 'page';
  }
  function heroOrSection(el) {
    return el.closest('.hero') ? 'hero' : where(el);
  }

  /* ---- Calendly: popup with tracking, plain link as the fallback */
  var lastLocation = 'unknown';
  function loadCalendly() {
    if (document.getElementById('calendly-widget')) return;
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.id = 'calendly-widget';
    js.src = 'https://assets.calendly.com/assets/external/widget.js';
    js.async = true;
    document.head.appendChild(js);
  }
  if (document.querySelector('a[href*="calendly.com"]')) {
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1500); };
    window.addEventListener('load', function () { idle(loadCalendly); });
  }
  function calendlyUrl(href, location) {
    var url = new URL(href);
    var here = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term'].forEach(function (k) {
      if (here.get(k) && !url.searchParams.get(k)) url.searchParams.set(k, here.get(k));
    });
    if (!url.searchParams.get('utm_source')) url.searchParams.set('utm_source', 'luisandrade.me');
    url.searchParams.set('utm_content', location);
    return url.toString();
  }
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !e.data || typeof e.data.event !== 'string') return;
    var ev = e.data.event;
    if (ev === 'calendly.event_type_viewed') track('calendly-viewed', { location: lastLocation });
    else if (ev === 'calendly.date_and_time_selected') track('calendly-time', { location: lastLocation });
    else if (ev === 'calendly.event_scheduled') track('call-booked', { location: lastLocation });
  });

  /* ---- clicks */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.href;
    var location = heroOrSection(a);
    if (/^https:\/\/calendly\.com\//.test(href)) {
      lastLocation = location;
      track('book-call-click', { location: location });
      if (window.Calendly && typeof window.Calendly.initPopupWidget === 'function' &&
          !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
        e.preventDefault();
        window.Calendly.initPopupWidget({ url: calendlyUrl(href, location) });
      } else {
        a.href = calendlyUrl(href, location);
      }
      return;
    }
    var name = a.getAttribute('data-track');
    if (name) {
      track('cta-click', { name: name, location: location });
      return;
    }
    if (a.host && a.host !== window.location.host) {
      track('outbound-click', { url: a.host + a.pathname, location: location });
    }
  }, true);

  /* ---- blog search */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches || !form.matches('.blog-search')) return;
    var q = (form.querySelector('[name="q"]') || {}).value || '';
    var tag = (form.querySelector('[name="tag"]') || {}).value || '';
    track('blog-search', { q: q.slice(0, 80), tag: tag });
  }, true);

  /* ---- what was read: home sections on screen, scroll depth */
  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var id = en.target.id;
        if (!en.isIntersecting || seen[id]) return;
        seen[id] = true;
        io.unobserve(en.target);
        track('section-view', { section: id });
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('main > section[id], footer#contact').forEach(function (s) { io.observe(s); });
  }
  var marks = [25, 50, 75, 100];
  var reached = 0;
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    var pct = (window.scrollY / max) * 100;
    while (reached < marks.length && pct >= marks[reached] - 1) {
      track('scroll-depth', { depth: marks[reached] });
      reached++;
    }
    if (reached >= marks.length) window.removeEventListener('scroll', onScroll);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
