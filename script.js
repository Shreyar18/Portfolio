const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

// ── Nav background once the page scrolls ──────────────────────
const navEl = document.getElementById('nav');
if (navEl) {
  const syncNav = () => navEl.classList.toggle('is-scrolled', window.scrollY > 8);
  syncNav();
  window.addEventListener('scroll', syncNav, { passive: true });
}

// ── Hero intro ────────────────────────────────────────────────
const hero = document.querySelector('.hero');
const heroReady = () => hero?.classList.add('is-ready');
requestAnimationFrame(() => requestAnimationFrame(heroReady));
setTimeout(heroReady, 300); // in case rAF is paused (e.g. page opened in a background tab)
// Once the headline has slid in, let the rotating word move outside the line box
setTimeout(() => hero?.classList.add('is-settled'), 1700);

// ── Rotating word in the headline ─────────────────────────────
(() => {
  const rotator = document.getElementById('rotator');
  if (!rotator) return;
  const words = [...rotator.querySelectorAll('em')];
  if (words.length < 2 || reduceMotion.matches) return;
  let i = 0;
  setInterval(() => {
    const current = words[i];
    i = (i + 1) % words.length;
    const next = words[i];
    current.classList.remove('is-in');
    current.classList.add('is-out');
    next.classList.remove('is-out');
    next.classList.add('is-in');
    setTimeout(() => current.classList.remove('is-out'), 700);
  }, 2600);
})();

// ── Local time (Bengaluru) ────────────────────────────────────
const clock = document.getElementById('clock');
if (clock) {
  const fmtTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const tickClock = () => { clock.textContent = fmtTime.format(new Date()); };
  tickClock();
  setInterval(tickClock, 15000);
}

// ── Footer breeze ─────────────────────────────────────────────
// A gust crosses the footer drawing from left to right every 7s: the plant
// leans from the pot, the long lock of hair bows out, the cat's tail flicks.
// Each frame the picture is redrawn on a canvas and only the pixels inside
// those three areas are shifted sideways, by amounts read from three grey
// "maps" (img/breeze-*.png: mid-grey = still, brighter red = moves more).
// Works the same in every browser; paused when off screen or for
// reduced-motion visitors.
(() => {
  const canvas = document.getElementById('desk');
  if (!canvas) return;
  const fig = canvas.closest('.sketch__art');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const SRC_W = 1380, SRC_H = 720, CYCLE = 7000;
  // ?debug in the address shows what's happening, for browser-specific issues
  const DEBUG = /[?&]debug\b/.test(location.search);
  const log = [];
  const report = o => {
    if (!DEBUG) return;
    log.push(JSON.stringify(o));
    let box = document.getElementById('deskDebug');
    if (!box) {
      box = document.createElement('pre'); box.id = 'deskDebug';
      box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;max-width:90vw;white-space:pre-wrap;font:12px/1.4 monospace;background:#fff;color:#000;padding:8px;border-radius:6px;box-shadow:0 2px 12px rgba(0,0,0,.4)';
      document.body.appendChild(box);
    }
    box.textContent = log.join('\n');
  };
  report({ step: 'start', ua: navigator.userAgent.replace(/.*(Version\/[\d.]+).*/, '$1'), dpr: devicePixelRatio, reduceMotion: reduceMotion.matches });
  window.addEventListener('error', e => report({ error: e.message, line: e.lineno }));

  // How far (in picture pixels, + = to the right) each part moves over one
  // 7-second gust: [time 0–1, amount] pairs, eased in between
  const CURVES = {
    plant: [[0, 0], [0.12, 34], [0.2, 18], [0.28, 28], [0.4, -6], [0.52, 4], [0.62, 0], [1, 0]],
    hair:  [[0, 0], [0.08, 0], [0.2, 26], [0.28, 14], [0.36, 21], [0.48, -4], [0.58, 0], [1, 0]],
    tail:  [[0, 0], [0.14, 0], [0.22, -30], [0.3, 20], [0.38, -22], [0.46, 9], [0.54, 0], [0.8, 0], [0.85, -14], [0.9, 0], [1, 0]],
  };
  const ease = t => t * t * (3 - 2 * t);
  function at(curve, t) {
    for (let i = 1; i < curve.length; i++) {
      const [t1, v1] = curve[i];
      if (t <= t1) {
        const [t0, v0] = curve[i - 1];
        return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0 || 1));
      }
    }
    return 0;
  }

  const load = src => new Promise((ok, fail) => {
    const im = new Image();
    im.onload = () => ok(im); im.onerror = fail; im.src = src;
  });

  let W = 0, H = 0, src = null, out = null, idx = null, wP = null, wH = null, wT = null;
  let imgs = null, running = false, visible = false;

  // Read a map into a weight per canvas pixel (-1…1, 0 = still)
  function weights(map) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.drawImage(map, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data, w = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) { const v = (d[i * 4] - 128) / 127; w[i] = Math.abs(v) < 0.01 ? 0 : v; }
    return w;
  }

  function setup() {
    // wait until the footer has real width (Safari can report 0 early on)
    if (canvas.getBoundingClientRect().width < 40) { report({ step: 'waiting for width', w: canvas.getBoundingClientRect().width }); return false; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(canvas.getBoundingClientRect().width * dpr);
    H = Math.round(W * SRC_H / SRC_W);
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = getComputedStyle(canvas.closest('.sketch') || document.body).backgroundColor || '#121214';
    ctx.fillRect(0, 0, W, H);                 // opaque, so it covers the still picture
    ctx.drawImage(imgs.art, 0, 0, W, H);
    src = ctx.getImageData(0, 0, W, H);
    out = ctx.createImageData(W, H);
    out.data.set(src.data);
    wP = weights(imgs.plant); wH = weights(imgs.hair); wT = weights(imgs.tail);
    const list = [];
    for (let i = 0; i < W * H; i++) if (wP[i] || wH[i] || wT[i]) list.push(i);
    idx = Uint32Array.from(list);
    draw(performance.now());
    // Safety net: some browsers (privacy settings, extensions) block or blank
    // canvas read-back. Only show the animated layer if it really holds the
    // drawing; otherwise leave the plain picture visible.
    let bright = 0;
    const d = src.data;
    for (let k = 0; k < d.length; k += 16) if (d[k] > 180 && d[k + 1] > 180) bright++;
    report({ step: 'drawn', W, H, bright });
    if (bright < 500) { report({ step: 'fallback: canvas blank, showing still picture' }); return true; }
    fig.classList.add('is-live');
    return true;
  }

  function draw(now) {
    const t = (now % CYCLE) / CYCLE, k = W / SRC_W;
    const p = at(CURVES.plant, t) * k, h = at(CURVES.hair, t) * k, tl = at(CURVES.tail, t) * k;
    const s = src.data, o = out.data;
    for (let n = 0; n < idx.length; n++) {
      const i = idx[n], y = (i / W) | 0, x = i - y * W;
      const shift = wP[i] * p + wH[i] * h + wT[i] * tl;      // move right by `shift`
      let sx = x - shift;
      if (sx < 0) sx = 0; else if (sx > W - 1.001) sx = W - 1.001;
      const x0 = sx | 0, f = sx - x0, a = (y * W + x0) * 4, b = a + 4, j = i * 4;
      o[j]     = s[a]     + (s[b]     - s[a])     * f;
      o[j + 1] = s[a + 1] + (s[b + 1] - s[a + 1]) * f;
      o[j + 2] = s[a + 2] + (s[b + 2] - s[a + 2]) * f;
      o[j + 3] = s[a + 3] + (s[b + 3] - s[a + 3]) * f;
    }
    ctx.putImageData(out, 0, 0);
  }

  function frame(now) {
    if (!running) return;
    draw(now);
    requestAnimationFrame(frame);
  }
  function sync() {
    const go = visible && !reduceMotion.matches && !!src;
    if (go && !running) { running = true; requestAnimationFrame(frame); }
    if (!go) running = false;
  }

  Promise.all([load('img/footer-desk.png?v=20261115f'), load('img/breeze-plant.png?v=20261115f'), load('img/breeze-hair.png?v=20261115f'), load('img/breeze-tail.png?v=20261115f')])
    .then(([art, plant, hair, tail]) => {
      imgs = { art, plant, hair, tail };
      report({ step: 'images loaded', art: art.naturalWidth });
      let lastW = 0;
      const refit = () => {
        const w = canvas.getBoundingClientRect().width;
        if (Math.abs(w - lastW) < 2) return;
        if (setup()) { lastW = w; sync(); }
      };
      refit();
      new ResizeObserver(refit).observe(fig);
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(canvas);
      reduceMotion.addEventListener?.('change', sync);
    })
    .catch(err => report({ step: 'failed, still picture stays', err: String(err && (err.message || err.type || err)) }));
})();

// ── Magnetic buttons ──────────────────────────────────────────
document.querySelectorAll('[data-magnetic]').forEach(el => {
  el.addEventListener('pointermove', e => {
    if (!finePointer.matches || reduceMotion.matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    el.style.translate = `${x}px ${y}px`;
  });
  el.addEventListener('pointerleave', () => { el.style.translate = ''; });
});

// ── Copy email ────────────────────────────────────────────────
document.querySelectorAll('[data-copy]').forEach(btn => {
  let timer;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.classList.add('is-copied');
      clearTimeout(timer);
      timer = setTimeout(() => btn.classList.remove('is-copied'), 1800);
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});

// ── Scroll reveal ─────────────────────────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal-up').forEach(el => revealObs.observe(el));

// ── Metric counters ───────────────────────────────────────────
function countUp(el) {
  const end = parseFloat(el.dataset.count);
  const pre = el.dataset.prefix || '';
  const suf = el.dataset.suffix || '';
  if (reduceMotion.matches || !end) return;
  // Keep the exact figure: same decimals and thousands separator as the HTML (45.9%, 1,000)
  const decimals = (el.dataset.count.split('.')[1] || '').length;
  const fmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const start = performance.now();
  const dur = 1300;
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = pre + fmt.format(p < 1 ? end * (1 - Math.pow(1 - p, 3)) : end) + suf;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('[data-count]').forEach(countUp);
    countObs.unobserve(entry.target);
  });
}, { threshold: 0.8 });
document.querySelectorAll('.metrics, .result, .hero__stats').forEach(el => countObs.observe(el));

// ── Project cards: spotlight, parallax, cursor label ─────────
(() => {
  const chip = document.querySelector('.cursor-chip');
  const chipText = chip?.querySelector('.cursor-chip__text');
  const pos = { x: 0, y: 0, tx: 0, ty: 0 };
  let chipRaf = null;

  function moveChip() {
    pos.x += (pos.tx - pos.x) * 0.22;
    pos.y += (pos.ty - pos.y) * 0.22;
    chip.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    chipRaf = Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > 0.2 ? requestAnimationFrame(moveChip) : null;
  }

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointerenter', e => {
      if (!chip || !finePointer.matches || !card.dataset.cursor) return;
      chip.style.setProperty('--chip-bg', getComputedStyle(card).getPropertyValue('--accent'));
      if (chipText) chipText.textContent = card.dataset.cursor || 'View';
      if (!chip.classList.contains('is-on')) {
        pos.x = pos.tx = e.clientX;
        pos.y = pos.ty = e.clientY;
        chip.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      chip.classList.add('is-on');
    });

    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (!reduceMotion.matches) {
        card.style.setProperty('--nx', (x / r.width - 0.5).toFixed(3));
        card.style.setProperty('--ny', (y / r.height - 0.5).toFixed(3));
      }
      if (chip && finePointer.matches) {
        pos.tx = e.clientX;
        pos.ty = e.clientY;
        if (!chipRaf) chipRaf = requestAnimationFrame(moveChip);
      }
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--nx', 0);
      card.style.setProperty('--ny', 0);
      chip?.classList.remove('is-on');
    });
  });
})();
