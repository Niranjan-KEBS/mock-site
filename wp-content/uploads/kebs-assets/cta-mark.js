// Mounts the home-page closing-CTA mark animation (hero-markflow.js 'cta') on any page's dark CTA section.
(function () {
  let tries = 0;
  const run = () => {
    const sec = document.querySelector('section[data-screen-label="CTA"], section[data-screen-label="Closing CTA"]');
    if (!sec) { if (++tries < 100) setTimeout(run, 100); return; }
    if (sec.querySelector('[data-cta-mark]')) return;
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true'); el.setAttribute('data-cta-mark', '');
    Object.assign(el.style, { position: 'absolute', inset: '0', zIndex: '-1', pointerEvents: 'none', overflow: 'hidden' });
    sec.style.position = 'relative'; sec.style.isolation = 'isolate';
    sec.prepend(el);
    import(new URL('/wp-content/uploads/kebs-assets/hero-markflow.js', location.href).href).then(m => m.mountMarkDecor(el, 'ctaSm')).catch(e => console.warn('cta mark', e));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
