// ── Reading progress ──────────────────────────────────────────
(() => {
  const bar = document.getElementById('progressBar');
  if (!bar) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    bar.style.width = `${(pct * 100).toFixed(2)}%`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
})();

// ── Section nav: highlight the section you're reading ─────────
(() => {
  const toc = document.getElementById('toc');
  if (!toc) return;
  const links = [...toc.querySelectorAll('a:not([hidden])')];
  const sections = links
    .map(link => ({ link, el: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.el && !item.el.hidden);
  if (!sections.length) return;

  const setActive = link => {
    links.forEach(l => {
      const on = l === link;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    // keep the active chip in view on the mobile strip
    if (toc.scrollWidth > toc.clientWidth) {
      const r = link.getBoundingClientRect(), t = toc.getBoundingClientRect();
      if (r.left < t.left + 8 || r.right > t.right - 8) {
        toc.scrollTo({ left: link.offsetLeft - 16, behavior: 'smooth' });
      }
    }
  };

  let ticking = false;
  const pick = () => {
    const line = window.scrollY + window.innerHeight * 0.3;
    let current = sections[0];
    for (const item of sections) {
      // measure from the top of the page (offsetTop is relative to the
      // positioned .case wrapper, which made the highlight run ahead)
      const top = item.el.getBoundingClientRect().top + window.scrollY;
      if (top <= line) current = item;
    }
    // at the very bottom, the last section wins
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    setActive(current.link);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(pick); }
  }, { passive: true });
  pick();
})();

// ── Image viewer ──────────────────────────────────────────────
// Click any case-study image to open it full size; close with the ×
// button, Esc, or a click on the dark background.
(() => {
  const imgs = [...document.querySelectorAll('.shot--has-img img')];
  if (!imgs.length) return;
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.innerHTML = '<button class="viewer__close" type="button" aria-label="Close image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button><img class="viewer__img" alt="" />';
  document.body.appendChild(box);
  const big = box.querySelector('.viewer__img');
  const close = () => { box.close(); };
  box.querySelector('.viewer__close').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  box.addEventListener('close', () => document.documentElement.classList.remove('viewer-open'));
  imgs.forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Open image: ' + (img.alt || 'full size'));
    const open = () => {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      document.documentElement.classList.add('viewer-open');
      box.showModal();
      box.scrollTop = 0;
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
})();
