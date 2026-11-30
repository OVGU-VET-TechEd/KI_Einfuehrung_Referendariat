/* Deck engine – KI-Einführung Referendariat. Based on the GIZ impulse lecture deck (MIT).
   New: story/logic mode (data-only="story|logik"), Lena's notebook (data-note), chapter overview with planned
   clock times (data-time), timers, generic choice questions, tabs and reveal cards. No data leaves the browser. */
window.Deck = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- theme ---------- */
  const savedTheme = store.get('ref-theme'); if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $('#themeBtn').onclick = () => {
    const dark = getComputedStyle(document.documentElement).colorScheme.includes('dark');
    const t = dark ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('ref-theme', t);
  };

  /* ---------- slides & mode ---------- */
  const all = $$('.slide');
  all.forEach((s, i) => { if (!s.id) s.id = 's' + (i + 1); });
  const inMode = (el, slide) => { for (let e = el; e && e !== slide.parentNode; e = e.parentElement) { if (e.dataset && e.dataset.only && e.dataset.only !== mode) return false; } return true; };
  let mode = new URLSearchParams(location.search).get('modus') || store.get('ref-mode') || 'logik';
  if (!['logik', 'story'].includes(mode)) mode = 'logik';
  let slides = [], cur = 0, step = 0;
  const maxStep = s => Math.max(0, ...$$('.f', s).filter(e => inMode(e, s)).map(e => +e.dataset.f || 0));

  function setMode(m, keep = true) {
    const here = slides[cur];
    mode = m; document.body.dataset.mode = m; store.set('ref-mode', m);
    slides = all.filter(s => !s.dataset.only || s.dataset.only === m);
    $('#modeBtn').textContent = m === 'story' ? '📖 Geschichte' : '🧭 Sachlogik';
    $('#modeBtn').title = m === 'story' ? 'Umschalten auf Sachlogik (M)' : 'Umschalten auf Geschichte mit Lena (M)';
    $('#bookBtn').style.display = m === 'story' ? '' : 'none';
    if (m !== 'story') $('#bookPanel').classList.remove('open');
    $$('.modepick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    // keep position: same slide, or nearest visible slide before it
    if (keep && here) { let i = all.indexOf(here); while (i > 0 && !slides.includes(all[i])) i--; cur = Math.max(0, slides.indexOf(all[i])); }
    buildToc(); render();
  }

  function clock() {
    const s = slides[cur]; let planned = null;
    for (let i = all.indexOf(s); i >= 0; i--) if (all[i].dataset.time) { planned = all[i].dataset.time; break; }
    const now = new Date(), hm = now.toTimeString().slice(0, 5);
    const el = $('#clock'); if (!el) return;
    if (!planned) { el.textContent = '⏱ ' + hm; el.classList.remove('late'); return; }
    const [ph, pm] = planned.split(':').map(Number), diff = now.getHours() * 60 + now.getMinutes() - (ph * 60 + pm);
    el.textContent = `⏱ ${hm} · Plan ${planned}`;
    el.classList.toggle('late', diff > 5 && diff < 180);
    el.title = 'Geplanter Beginn dieses Abschnitts (Sitzung 8:30–10:45)';
  }
  setInterval(clock, 20000);

  function notebook() {
    const upto = all.indexOf(slides[cur]);
    const notes = slides.filter(s => s.dataset.note && all.indexOf(s) <= upto);
    const prior = $$('#priorNotes li').map(li => `<li class="muted">${esc(li.textContent)}</li>`).join('');
    $('#bookList').innerHTML = prior + (notes.length ? notes.map(s => `<li class="${s === slides[cur] ? 'new' : ''}">${esc(s.dataset.note)}</li>`).join('') : (prior ? '' : '<li>Noch leer – Lena hat gerade erst angefangen.</li>'));
  }

  function render() {
    all.forEach(s => s.classList.remove('active'));
    const s = slides[cur]; s.classList.add('active');
    $$('.f', s).forEach(e => e.classList.toggle('on', (+e.dataset.f || 0) <= step));
    $('#count').textContent = `${cur + 1} / ${slides.length}`;
    const st = mode === 'story' && s.dataset.storyTitle ? s.dataset.storyTitle : s.dataset.title;
    $('#stitle').textContent = st || '';
    $('#progress').style.width = `${(cur / Math.max(1, slides.length - 1)) * 100}%`;
    const n = $$('.notes', s).find(x => inMode(x, s)); $('#notesText').textContent = n ? n.textContent.trim().replace(/\s+/g, ' ') : '';
    $$('#tocPanel button').forEach(b => b.classList.toggle('here', b.dataset.id === chapterOf(s)?.id));
    history.replaceState(null, '', location.pathname + location.search + '#' + s.id);
    notebook(); clock();
    document.dispatchEvent(new CustomEvent('slide', { detail: { id: s.id, step } }));
  }
  function chapterOf(s) { for (let i = all.indexOf(s); i >= 0; i--) if (all[i].classList.contains('section') && slides.includes(all[i])) return all[i]; return null; }
  function go(i, atEnd) { cur = Math.max(0, Math.min(slides.length - 1, i)); step = atEnd ? maxStep(slides[cur]) : 0; slides[cur].scrollTop = 0; render(); }
  function next() { if (!document.body.classList.contains('no-frag') && step < maxStep(slides[cur])) { step++; render(); } else if (cur < slides.length - 1) go(cur + 1); }
  function prev() { if (!document.body.classList.contains('no-frag') && step > 0) { step--; render(); } else if (cur > 0) go(cur - 1, true); }

  function buildToc() {
    const items = slides.filter(s => s.classList.contains('section') || s.classList.contains('title-slide'));
    $('#tocList').innerHTML = items.map(s => {
      const t = mode === 'story' && s.dataset.storyTitle ? s.dataset.storyTitle : s.dataset.title;
      return `<li><button data-id="${s.id}"><span class="t">${s.dataset.time || ''}</span><span>${esc(t || '')}</span></button></li>`;
    }).join('');
    $$('#tocList button').forEach(b => b.onclick = () => { go(slides.indexOf(document.getElementById(b.dataset.id))); $('#tocPanel').classList.remove('open'); });
  }

  const toggle = (id, btn) => { const p = $(id); const open = !p.classList.contains('open'); $$('.panel').forEach(x => x.classList.remove('open')); p.classList.toggle('open', open); if (btn) $(btn).setAttribute('aria-pressed', open); };
  $('#next').onclick = next; $('#prev').onclick = prev;
  $('#notesBtn').onclick = () => toggle('#notesPanel', '#notesBtn');
  $('#bookBtn').onclick = () => toggle('#bookPanel', '#bookBtn');
  $('#tocBtn').onclick = () => toggle('#tocPanel', '#tocBtn');
  $('#modeBtn').onclick = () => setMode(mode === 'story' ? 'logik' : 'story');
  $$('.modepick button').forEach(b => b.onclick = () => setMode(b.dataset.mode));
  $('#fragBtn').onclick = () => { document.body.classList.toggle('no-frag'); $('#fragBtn').setAttribute('aria-pressed', document.body.classList.contains('no-frag')); };
  const fs = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  $('#fsBtn').onclick = fs;
  document.addEventListener('keydown', e => {
    if (e.target.closest('textarea, input, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'n' || e.key === 'N') toggle('#notesPanel', '#notesBtn');
    else if ((e.key === 'b' || e.key === 'B') && mode === 'story') toggle('#bookPanel', '#bookBtn');
    else if (e.key === 'k' || e.key === 'K') toggle('#tocPanel', '#tocBtn');
    else if (e.key === 'm' || e.key === 'M') setMode(mode === 'story' ? 'logik' : 'story');
    else if (e.key === 'f' || e.key === 'F') fs();
    else if (e.key === 'Escape') $$('.panel').forEach(x => x.classList.remove('open'));
  });
  let tx = null;
  $('#deck').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  $('#deck').addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 70 && !e.target.closest('textarea, input, .log, .toks')) (dx < 0 ? next : prev)(); tx = null; });
  if (window.matchMedia('(max-width: 600px)').matches) document.body.classList.add('no-frag');

  /* ---------- generic widgets ---------- */
  // polls (no right answer, stays in this browser)
  $$('.poll').forEach(p => $$('button', p).forEach(b => b.onclick = () => $$('button', p).forEach(x => x.setAttribute('aria-pressed', x === b))));
  // choice questions: <div class="choice" data-fb-ok="…" data-fb-no="…"><button data-ok>…</button>…</div><div class="fb"></div>
  $$('.choice').forEach(c => $$('button', c).forEach(b => b.onclick = () => {
    if (c.classList.contains('done')) return; c.classList.add('done');
    const ok = b.hasAttribute('data-ok'); b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) $$('button[data-ok]', c).forEach(x => x.classList.add('right'));
    const fb = c.nextElementSibling; if (fb && fb.classList.contains('fb')) fb.innerHTML = (ok ? '✔ ' : '✘ ') + (b.dataset.fb || (ok ? c.dataset.fbOk : c.dataset.fbNo) || '');
  }));
  // tabs: <div class="tabs" data-group="g"><button data-tab="a">…</div> … <div data-group="g" data-panel="a">
  $$('.tabs').forEach(t => {
    const g = t.dataset.group, bs = $$('button', t);
    const show = k => { bs.forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === k)); $$(`[data-panel][data-group="${g}"]`).forEach(p => p.hidden = p.dataset.panel !== k); };
    bs.forEach(b => b.onclick = () => show(b.dataset.tab)); show(bs[0].dataset.tab);
  });
  // reveal cards
  $$('.reveal').forEach(r => { r.tabIndex = 0; const t = () => r.classList.toggle('open'); r.onclick = t; r.onkeydown = e => { if (e.key === 'Enter') t(); }; });
  // timers: <div class="timer" data-min="10">
  $$('.timer').forEach(t => {
    const min = +t.dataset.min || 5; let left = min * 60, id = null;
    t.innerHTML = `<span class="tv">${min}:00</span><button>▶ Start</button><button>↺</button>`;
    const [tv, st, rs] = [t.children[0], t.children[1], t.children[2]];
    const show = () => { tv.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; t.classList.toggle('done', left === 0); };
    st.onclick = () => { if (id) { clearInterval(id); id = null; st.textContent = '▶ Weiter'; return; } st.textContent = '⏸ Pause'; id = setInterval(() => { left = Math.max(0, left - 1); show(); if (!left) { clearInterval(id); id = null; st.textContent = '✔ Zeit'; } }, 1000); };
    rs.onclick = () => { clearInterval(id); id = null; left = min * 60; st.textContent = '▶ Start'; show(); };
  });
  // copy buttons: <button class="copy"> followed by / next to a <pre>
  $$('.copy').forEach(b => b.onclick = () => {
    const pre = b.parentElement.querySelector('pre'); if (!pre) return;
    navigator.clipboard?.writeText(pre.innerText).then(() => { b.textContent = 'Kopiert ✔'; setTimeout(() => b.textContent = 'Kopieren', 1500); });
  });

  function start() {
    const id = location.hash.slice(1), el = id && document.getElementById(id);
    if (el && el.dataset.only && el.dataset.only !== mode) mode = el.dataset.only; // deep link into the other mode
    setMode(mode, false);
    if (el && slides.includes(el)) go(slides.indexOf(el));
    else if (/^\d+$/.test(id)) go(+id - 1); else go(0);
    window.addEventListener('hashchange', () => {
      const t = document.getElementById(location.hash.slice(1));
      if (!t || !t.classList.contains('slide')) return;
      if (t.dataset.only && t.dataset.only !== mode) setMode(t.dataset.only, false);
      go(slides.indexOf(t));
    });
  }
  return { $, $$, esc, store, start, render: () => render() };
})();
