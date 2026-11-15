// ── Edit mode (local only) ────────────────────────────────────
// Open a page with ?edit on localhost (e.g. http://localhost:3333/v2/?edit),
// click any text, type, then press Save. The local server (portfolio/serve.js)
// writes the page file and keeps a backup in portfolio/.edit-backups.
// On the live site this file does nothing: it's only loaded on localhost.
(() => {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

  // Text blocks you can edit. Mock UI inside project cards, the nav and
  // anything decorative are left out.
  const SEL = 'h1, h2, h3, h4, p, li, dt, dd, figcaption, blockquote';
  const SKIP = '.card__visual, .mock, .nav, svg, [aria-hidden="true"], #deskDebug, .edit-bar';
  const pick = doc => [...doc.querySelectorAll(SEL)].filter(el =>
    !el.closest(SKIP) && !el.querySelector(SEL) && el.textContent.trim());

  const file = (location.pathname.split('/').pop() || 'index.html');
  const live = pick(document);
  const before = live.map(el => el.innerHTML);

  // make everything visible and still while editing
  const style = document.createElement('style');
  style.textContent = `
    [class*=reveal], .fade, .hero__title .line > span { opacity: 1 !important; transform: none !important; filter: none !important; translate: none !important; transition: none !important; }
    .is-editable { outline: 1px dashed rgba(124, 58, 237, .45); outline-offset: 4px; border-radius: 2px; cursor: text; }
    .is-editable:hover { outline-color: #7c3aed; }
    .is-editable:focus { outline: 2px solid #7c3aed; background: rgba(124, 58, 237, .06); }
    .is-changed { outline-color: #16a34a !important; }
    .edit-bar { position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 100000;
      display: flex; align-items: center; gap: 10px; padding: 10px 10px 10px 18px; border-radius: 999px;
      background: #0a0a0a; color: #fff; font: 500 14px/1 var(--font, system-ui); box-shadow: 0 12px 30px -10px rgba(0,0,0,.5); }
    .edit-bar button { border: 0; border-radius: 999px; padding: 9px 16px; font: inherit; cursor: pointer; }
    .edit-bar .save { background: #7c3aed; color: #fff; }
    .edit-bar .save:disabled { opacity: .45; cursor: default; }
    .edit-bar .cancel { background: rgba(255,255,255,.12); color: #fff; }
    .edit-bar .msg { color: rgba(255,255,255,.75); white-space: nowrap; }
  `;
  document.head.appendChild(style);

  live.forEach(el => {
    el.contentEditable = 'true';
    el.spellcheck = true;
    el.classList.add('is-editable');
  });

  const bar = document.createElement('div');
  bar.className = 'edit-bar';
  bar.innerHTML = '<span class="msg">Edit mode — click any text to change it</span><button class="cancel" type="button">Discard</button><button class="save" type="button" disabled>Save</button>';
  document.body.appendChild(bar);
  const msg = bar.querySelector('.msg'), saveBtn = bar.querySelector('.save');

  // only blocks you actually typed in count as changed (some numbers on the
  // page animate by themselves, which must never be saved by accident)
  const dirty = new Set();
  const changed = () => live.map((el, i) => dirty.has(el) && el.innerHTML !== before[i]);
  const refresh = () => {
    const c = changed(), n = c.filter(Boolean).length;
    live.forEach((el, i) => el.classList.toggle('is-changed', c[i]));
    saveBtn.disabled = !n;
    msg.textContent = n ? `${n} change${n > 1 ? 's' : ''} not saved yet` : 'Edit mode — click any text to change it';
  };
  document.addEventListener('input', e => {
    const el = e.target.closest && e.target.closest('.is-editable');
    if (el) dirty.add(el);
    refresh();
  });
  // remember a block's text the moment you start editing it
  document.addEventListener('focusin', e => {
    const el = e.target.closest && e.target.closest('.is-editable');
    if (el && !dirty.has(el)) before[live.indexOf(el)] = el.innerHTML;
  });

  // keep edits to plain words: no new lines, no pasted formatting, links don't navigate
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.closest && e.target.closest('.is-editable')) e.preventDefault();
    if ((e.metaKey || e.ctrlKey) && e.key === 's') { e.preventDefault(); if (!saveBtn.disabled) save(); }
  });
  document.addEventListener('paste', e => {
    if (!e.target.closest || !e.target.closest('.is-editable')) return;
    e.preventDefault();
    document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain').replace(/\s+/g, ' '));
  });
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a');
    if (a && a.closest('.is-editable')) e.preventDefault();
  }, true);
  window.addEventListener('beforeunload', e => { if (changed().some(Boolean)) { e.preventDefault(); e.returnValue = ''; } });

  bar.querySelector('.cancel').addEventListener('click', () => {
    live.forEach((el, i) => { if (dirty.has(el)) el.innerHTML = before[i]; });
    dirty.clear();
    refresh();
  });

  async function save() {
    saveBtn.disabled = true;
    msg.textContent = 'Saving…';
    try {
      // apply only the edited blocks onto the original page file, so nothing
      // the scripts add at runtime ends up in the saved page
      const src = await fetch(file + '?raw=' + Date.now(), { cache: 'no-store' }).then(r => r.text());
      const doc = new DOMParser().parseFromString(src, 'text/html');
      const orig = pick(doc);
      if (orig.length !== live.length) throw new Error('The page changed since it was opened — reload and try again.');
      const c = changed();
      // Replace just the edited words in the original file text, so the rest
      // of the file stays exactly as it was. If a block's original text can't
      // be found exactly once, fall back to rebuilding the page from the parsed copy.
      let text = src, fallback = false;
      live.forEach((el, i) => {
        if (!c[i]) return;
        const clean = el.cloneNode(true);
        clean.querySelectorAll('[contenteditable]').forEach(n => n.removeAttribute('contenteditable'));
        const next = clean.innerHTML.replace(/<br\s*\/?>\s*$/i, '');
        const was = orig[i].innerHTML;
        const at = text.indexOf(was);
        if (was.trim() && at !== -1 && text.indexOf(was, at + 1) === -1) {
          text = text.slice(0, at) + next + text.slice(at + was.length);
        } else {
          fallback = true;
        }
        orig[i].innerHTML = next;
      });
      const html = fallback ? '<!doctype html>\n' + doc.documentElement.outerHTML + '\n' : text;
      const res = await fetch('/__save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ file, html }) }).then(r => r.json());
      if (!res.ok) throw new Error(res.error || 'Could not save.');
      live.forEach((el, i) => { before[i] = el.innerHTML; });
      dirty.clear();
      refresh();
      msg.textContent = 'Saved ✓';
    } catch (err) {
      msg.textContent = 'Not saved: ' + err.message;
      saveBtn.disabled = false;
    }
  }
  saveBtn.addEventListener('click', save);
})();
