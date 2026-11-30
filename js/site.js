/* World Marathons — glue between the Annnimate components:
   scroll lock while the preloader runs, menu wiring, anchor jumps,
   ScrollTrigger refreshes and photo credits. */
(function () {
  'use strict';

  const root = document.documentElement;
  const anm = () => window.Anm || {};

  /* ---- Preloader: hold the page still until the disc has opened ---- */
  let released = false;
  function release(e) {
    if (released) return;
    window.__wmReleased = { at: Math.round(performance.now()), by: e && e.type ? e.type : 'timeout' };
    released = true;
    root.classList.remove('is-loading');
    root.classList.add('is-ready');
    if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh());
    // Deep links (index.html#majors) land on their section once the page opens.
    if (location.hash.length > 1) setTimeout(() => jump(location.hash, 'auto'), 120);
  }
  document.addEventListener('anm:preloader-done', release);
  setTimeout(release, 9000); // never trap the visitor if an image stalls
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---- Layout settles once real fonts arrive and once everything loads ---- */
  const refresh = () => { if (window.ScrollTrigger) ScrollTrigger.refresh(); };
  if (document.fonts) document.fonts.ready.then(refresh);
  window.addEventListener('load', () => setTimeout(refresh, 200));

  /* ---- Smooth jumps to a section ---- */
  function jump(hash, behavior) {
    const el = hash === '#top' ? document.body : document.querySelector(hash);
    if (!el) return;
    const y = hash === '#top' ? 0 : el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y, behavior: behavior || 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('a, button');
    if (!t) return;

    // Navbar "Menu" opens the drawer.
    if (t.hasAttribute('data-wm-open-menu')) {
      e.preventDefault();
      if (anm().MultiLevelDrawerMenu) anm().MultiLevelDrawerMenu.open();
      return;
    }

    // Drawer links: close, then travel.
    const href = t.getAttribute('data-wm-href') || (t.hasAttribute('data-wm-nav') ? t.getAttribute('href') : null);
    if (href) {
      e.preventDefault();
      if (anm().MultiLevelDrawerMenu) anm().MultiLevelDrawerMenu.close();
      const slide = t.getAttribute('data-wm-slide');
      setTimeout(() => {
        jump(href);
        if (slide !== null && slide !== '' && anm().CurtainSlider) setTimeout(() => anm().CurtainSlider.goTo(parseInt(slide, 10)), 900);
      }, 450);
      return;
    }

    // Story dialog CTA: close the dialog, then travel.
    if (t.hasAttribute('data-fdg-jump')) {
      e.preventDefault();
      if (anm().FeatureDialog) anm().FeatureDialog.close();
      setTimeout(() => jump(t.getAttribute('href')), 500);
      return;
    }

    // Any other in-page anchor.
    const a = t.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1) {
      e.preventDefault();
      jump(a.getAttribute('href'));
    }
  });

  /* ---- Photo credits ---- */
  if (window.WM_CREDITS_MOUNT && window.WM_CREDITS) window.WM_CREDITS_MOUNT(window.WM_CREDITS);
})();
