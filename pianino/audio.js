// Rdzeń: dźwięk, nazwy nut, klawiatura, wejście (mysz/dotyk/klawiatura/MIDI), pięciolinia, parser utworów
const P = (() => {
  const NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const SOLF = ['do','do#','re','re#','mi','fa','fa#','sol','sol#','la','la#','si'];
  const LET = {C:0,D:2,E:4,F:5,G:7,A:9,B:11,H:11};
  const isBlack = m => [1,3,6,8,10].includes(m % 12);
  const name = (m, oct = true) => NAMES[m % 12] + (oct ? Math.floor(m / 12) - 1 : '');
  const solf = m => SOLF[m % 12];
  const parseNote = s => { // "C4", "F#3", "Bb4", "H3"
    const r = /^([A-Ha-h])([#b]?)(-?\d)$/.exec(s); if (!r) return null;
    return (+r[3] + 1) * 12 + LET[r[1].toUpperCase()] + (r[2] === '#' ? 1 : r[2] === 'b' ? -1 : 0);
  };

  // ---------- dźwięk ----------
  let ctx, master, comp;
  const vol = { v: 0.7 };
  function ac() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
      master = ctx.createGain(); master.gain.value = vol.v;
      master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const freq = m => 440 * 2 ** ((m - 69) / 12);
  const live = new Map();
  // syntetyczne pianino: kilka harmonicznych z szybkim atakiem i wykładniczym zanikiem
  function voice(m, t, dur, vel = 0.8, sustainLive = false) {
    const c = ac(); t = t ?? c.currentTime;
    const g = c.createGain(); g.connect(master);
    const f = freq(m), decay = Math.max(0.6, 4.2 - (m - 40) * 0.05);
    const parts = [[1, 1], [2, .42], [3, .18], [4, .09], [5, .05]];
    const lp = c.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(16000, f * 9 * (0.6 + vel)), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(f * 1.5, 400), t + decay);
    lp.connect(g);
    const oscs = parts.map(([h, a], i) => {
      const o = c.createOscillator(); o.type = i ? 'sine' : 'triangle';
      o.frequency.value = f * h * (1 + 0.0004 * h * h); o.detune.value = (i % 2 ? 2 : -2);
      const og = c.createGain(); og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); return o;
    });
    const peak = 0.22 * vel;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(peak * 0.35, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0005, t + decay);
    const v = { g, oscs, end: t + decay };
    if (!sustainLive && dur != null) release(v, t + dur);
    oscs.forEach(o => o.stop(t + decay + 0.1));
    return v;
  }
  function release(v, at) {
    const c = ac(); at = Math.max(at ?? c.currentTime, c.currentTime);
    if (at >= v.end) return;
    v.g.gain.cancelScheduledValues(at);
    v.g.gain.setTargetAtTime(0, at, 0.08);
    v.oscs.forEach(o => { try { o.stop(at + 0.6); } catch (e) {} });
  }
  function click(t, accent) {
    const c = ac(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = accent ? 1760 : 1180; o.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    o.start(t); o.stop(t + 0.06);
  }
  function drum(t, kind) {
    const c = ac(), g = c.createGain(); g.connect(master);
    if (kind === 'k') {
      const o = c.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
      g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25); o.connect(g); o.start(t); o.stop(t + 0.3);
    } else {
      const len = kind === 's' ? 0.18 : 0.05, b = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = c.createBufferSource(); s.buffer = b; const hp = c.createBiquadFilter(); hp.type = 'highpass';
      hp.frequency.value = kind === 's' ? 1200 : 7000; s.connect(hp); hp.connect(g);
      g.gain.setValueAtTime(kind === 's' ? 0.25 : 0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); s.start(t);
    }
  }
  function setVol(x) { vol.v = x; if (master) master.gain.value = x; }

  // ---------- wejście ----------
  const subs = new Set(), held = new Set();
  const on = fn => (subs.add(fn), () => subs.delete(fn));
  function emit(type, m, vel = 0.8, silent = false) {
    if (type === 'down') { if (held.has(m)) return; held.add(m); if (!silent) live.set(m, voice(m, null, null, vel, true)); }
    else { if (!held.has(m)) return; held.delete(m); const v = live.get(m); if (v) { release(v); live.delete(m); } }
    KB.mark(m, type === 'down');
    subs.forEach(f => f(type, m, vel));
  }
  // klawiatura komputera
  const LOW = 'zsxdcvgbhnjm,l.;/', UP = 'q2w3er5t6y7ui9o0p';
  let pcBase = 60;
  const keyMap = k => { let i = LOW.indexOf(k); if (i >= 0) return pcBase + i; i = UP.indexOf(k); if (i >= 0) return pcBase + 12 + i; return null; };
  const pcHeld = new Map();
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === '-' || k === '=') { pcBase = Math.min(84, Math.max(36, pcBase + (k === '-' ? -12 : 12))); KB.info(); return; }
    const m = keyMap(k); if (m == null || e.repeat) return;
    e.preventDefault(); pcHeld.set(k, m); emit('down', m);
  });
  addEventListener('keyup', e => { const k = e.key.toLowerCase(); const m = pcHeld.get(k); if (m != null) { pcHeld.delete(k); emit('up', m); } });
  // MIDI
  let midiSt = 'ta przeglądarka nie obsługuje MIDI (użyj Chrome lub Edge na komputerze albo Androidzie)';
  try {
    if (navigator.requestMIDIAccess) midiSt = 'czekam na zgodę przeglądarki…';
    navigator.requestMIDIAccess && navigator.requestMIDIAccess().then(a => {
      const upd = () => { midiSt = a.inputs.size ? 'podłączone: ' + [...a.inputs.values()].map(i => i.name).join(', ') : 'MIDI działa, ale nie widzę żadnego urządzenia – podłącz pianino i odśwież stronę'; showMidi(); };
      upd(); a.addEventListener('statechange', upd);
      const bind = () => a.inputs.forEach(i => i.onmidimessage = ev => {
        const [s, n, v] = ev.data, t = s & 0xf0;
        if (t === 0x90 && v > 0) emit('down', n, 0.3 + v / 180); else if (t === 0x80 || (t === 0x90 && v === 0)) emit('up', n);
      });
      bind(); a.onstatechange = bind;
    }).catch(() => { midiSt = 'dostęp do MIDI zablokowany: strona działa w podglądzie (na claude.ai MIDI jest wyłączone) albo odmówiono zgody – pobierz wersję offline (pianino-offline.html) i otwórz ją w Chrome lub Edge'; showMidi(); });
  } catch (e) {}
  function showMidi() { const e = document.getElementById('midist'); if (e) e.textContent = midiSt; const b = document.getElementById('midibar'); if (b) { const ok = midiSt.startsWith('podłączone'); b.textContent = ok ? 'MIDI ✓ ' + midiSt.slice(12) : 'MIDI: brak – ' + (midiSt.startsWith('dostęp') ? 'zablokowane w tej stronie' : midiSt.startsWith('MIDI działa') ? 'nie widzę urządzenia' : midiSt.startsWith('ta przegl') ? 'przeglądarka bez MIDI' : 'sprawdzam…'); b.style.color = ok ? '#9be3c4' : '#ffb3c9'; } }
  setTimeout(showMidi, 0);

  // ---------- klawiatura ekranowa ----------
  const KB = (() => {
    let lo = 48, hi = 84, els = new Map(), label = 'pl';
    const el = () => document.getElementById('kb');
    function build() {
      const host = el(); host.innerHTML = ''; els.clear();
      const whites = []; for (let m = lo; m <= hi; m++) if (!isBlack(m)) whites.push(m);
      const W = Math.max(26, Math.min(46, (host.parentElement.clientWidth - 16) / whites.length));
      host.style.width = W * whites.length + 'px';
      let x = 0;
      for (let m = lo; m <= hi; m++) {
        const d = document.createElement('div'); d.dataset.m = m;
        if (isBlack(m)) { d.className = 'k b'; d.style.left = x - W * 0.31 + 'px'; d.style.width = W * 0.62 + 'px'; }
        else { d.className = 'k w'; d.style.left = x + 'px'; d.style.width = W + 'px'; x += W; }
        d.textContent = lab(m); host.appendChild(d); els.set(m, d);
      }
    }
    const lab = m => label === 'none' ? '' : label === 'solf' ? solf(m) : (m % 12 === 0 ? name(m) : (isBlack(m) ? '' : name(m, false)));
    function range(a, b) { lo = a; hi = b; build(); info(); }
    function setLabel(l) { label = l; els.forEach((d, m) => d.textContent = lab(m)); }
    function mark(m, v) { els.get(m)?.classList.toggle('on', v); }
    function cls(c, set) { els.forEach((d, m) => d.classList.toggle(c, set.has ? set.has(m) : set.includes(m))); }
    function flash(m, c) { const d = els.get(m); if (!d) return; d.classList.add(c); setTimeout(() => d.classList.remove(c), 260); }
    function info() { const i = document.getElementById('kbinfo'); if (i && !i.textContent.startsWith('Wykryto')) i.textContent = `Klawiatura komputera: Z–/ od ${name(pcBase)}, Q–P od ${name(pcBase + 12)} (zmiana oktawy: − / =)`; }
    // mysz / dotyk z glissando
    const ptr = new Map();
    function hit(x, y) { const t = document.elementFromPoint(x, y); return t && t.dataset && t.dataset.m ? +t.dataset.m : null; }
    function init() {
      const host = el();
      host.addEventListener('pointerdown', e => { e.preventDefault(); host.setPointerCapture(e.pointerId); const m = hit(e.clientX, e.clientY); ptr.set(e.pointerId, m); if (m != null) emit('down', m); });
      host.addEventListener('pointermove', e => { if (!ptr.has(e.pointerId)) return; const m = hit(e.clientX, e.clientY), o = ptr.get(e.pointerId); if (m !== o) { if (o != null) emit('up', o); if (m != null) emit('down', m); ptr.set(e.pointerId, m); } });
      const up = e => { const o = ptr.get(e.pointerId); if (o != null) emit('up', o); ptr.delete(e.pointerId); };
      host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
      const ro = new ResizeObserver(() => build()); ro.observe(host.parentElement);
      build(); info();
    }
    return { init, range, setLabel, mark, cls, flash, info, get lo() { return lo; }, get hi() { return hi; } };
  })();

  // ---------- pięciolinia (SVG) ----------
  const STEP = m => { const o = Math.floor(m / 12) - 1, pc = m % 12; const idx = [0,0,1,1,2,3,3,4,4,5,5,6][pc]; return o * 7 + idx; };
  // events: [{notes:[midi], dur, cls}], opts {clef:'treble'|'bass', cur:index, width}
  function staff(svg, events, opts = {}) {
    const W = svg.clientWidth || 600, H = 190, gap = 12, clef = opts.clef || 'treble';
    const top = 60, bottomLineStep = clef === 'treble' ? STEP(64) : STEP(43); // E4 / G2
    const y = st => top + 4 * gap - (st - bottomLineStep) * gap / 2;
    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">`;
    const ink = getComputedStyle(document.body).color;
    for (let i = 0; i < 5; i++) s += `<line x1="8" x2="${W - 8}" y1="${top + i * gap}" y2="${top + i * gap}" stroke="${ink}" stroke-opacity=".55"/>`;
    s += clef === 'treble'
      ? `<text x="12" y="${top + 4 * gap + 10}" font-size="64" fill="${ink}">𝄞</text>`
      : `<text x="14" y="${top + 3 * gap + 2}" font-size="44" fill="${ink}">𝄢</text>`;
    const x0 = 70, n = events.length, cur = opts.cur ?? -1, from = opts.from ?? cur;
    const span = opts.window || 12; const start = Math.max(0, Math.min(from - 1, n - span));
    const vis = events.slice(start, start + span), dx = (W - x0 - 20) / Math.max(span, 1);
    vis.forEach((ev, j) => {
      const i = start + j, x = x0 + dx * (j + 0.5);
      const closeG = from >= 0 && i < from && opts.past !== false; if (closeG) s += `<g opacity=".28">`;
      const col = i === cur ? '#3a86ff' : ev.cls === 'ok' ? '#1fa971' : ev.cls === 'bad' ? '#e5484d' : ink;
      if (i === cur) s += `<rect x="${x - dx / 2 + 2}" y="10" width="${dx - 4}" height="${H - 20}" rx="8" fill="#3a86ff" fill-opacity=".12"/>`;
      if (!ev.notes.length) { s += `<text x="${x}" y="${top + 2.6 * gap}" text-anchor="middle" font-size="26" fill="${col}">${ev.dur >= 2 ? '▬' : '𝄽'}</text>`; if (closeG) s += '</g>'; return; }
      ev.notes.forEach(m => {
        const st = STEP(m), yy = y(st);
        for (let l = bottomLineStep - 2; l >= st; l -= 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${y(l)}" y2="${y(l)}" stroke="${ink}"/>`;
        for (let l = bottomLineStep + 10; l <= st; l += 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${y(l)}" y2="${y(l)}" stroke="${ink}"/>`;
        const hollow = ev.dur >= 2;
        s += `<ellipse cx="${x}" cy="${yy}" rx="7" ry="5.2" transform="rotate(-20 ${x} ${yy})" fill="${hollow ? 'none' : col}" stroke="${col}" stroke-width="2"/>`;
        if (isBlack(m)) s += `<text x="${x - 19}" y="${yy + 5}" font-size="15" fill="${col}">♯</text>`;
        if (ev.dur < 4) { const up = st < bottomLineStep + 4; s += `<line x1="${up ? x + 6.5 : x - 6.5}" x2="${up ? x + 6.5 : x - 6.5}" y1="${yy}" y2="${up ? yy - 34 : yy + 34}" stroke="${col}" stroke-width="1.6"/>`;
          if (ev.dur <= 0.5) s += `<path d="M${up ? x + 6.5 : x - 6.5} ${up ? yy - 34 : yy + 34} q 9 ${up ? 8 : -8} 6 ${up ? 20 : -20}" fill="none" stroke="${col}" stroke-width="2"/>`; }
        if (ev.dur % 1 === 0.5 && ev.dur > 1) s += `<circle cx="${x + 12}" cy="${yy}" r="2.2" fill="${col}"/>`;
      });
      if (opts.letters !== false) s += `<text x="${x}" y="${H - 12}" text-anchor="middle" font-size="13" fill="${col}">${ev.notes.map(m => name(m, false)).join('+')}</text>`;
      if (ev.chord) s += `<text x="${x}" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#b0306a">${ev.chord}</text>`;
      if (closeG) s += '</g>';
    });
    svg.innerHTML = s.replace(/^<svg[^>]*>/, '');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  }

  // ---------- akordy i parser ----------
  const CHORD = { '': [0,4,7], m: [0,3,7], '7': [0,4,7,10], maj7: [0,4,7,11], m7: [0,3,7,10], dim: [0,3,6], sus4: [0,5,7], sus2: [0,2,7], aug: [0,4,8], '6': [0,4,7,9], m6: [0,3,7,9], dim7: [0,3,6,9], m7b5: [0,3,6,10], '7sus4': [0,5,7,10], add9: [0,4,7,14], madd9: [0,3,7,14], '9': [0,4,7,10,14], m9: [0,3,7,10,14], maj9: [0,4,7,11,14], '11': [0,7,10,14,17], m11: [0,3,7,10,14,17], '13': [0,4,10,14,21], '7b9': [0,4,7,10,13], '7#9': [0,4,7,10,15] };
  function chord(sym, base = 48) { // "Am", "G7", "F#m", "Bb"
    const r = /^([A-H])([#b]?)(.*)$/.exec(sym); if (!r) return [];
    let root = LET[r[1]] + (r[2] === '#' ? 1 : r[2] === 'b' ? -1 : 0); root = (root + 12) % 12;
    const iv = CHORD[r[3]] || CHORD['']; let b = base + root; if (b > base + 6) b -= 12;
    return iv.map(i => b + i);
  }
  // "E4 D C D E E E:2 | R G4:.5" -> [{notes,dur}]
  function parse(str) {
    let oct = 4, out = [];
    for (const tok of str.trim().split(/\s+/)) {
      if (tok === '|' || !tok) continue;
      let [n, d] = tok.split(':'); d = d ? +d : 1;
      if (n === 'R') { out.push({ notes: [], dur: d }); continue; }
      const notes = n.split('+').map(x => { if (!/\d$/.test(x)) x += oct; const mm = parseNote(x); oct = +x.match(/(-?\d)$/)[1]; return mm; });
      out.push({ notes, dur: d });
    }
    return out;
  }
  function parseChords(str) { return str.trim().split(/\s+/).filter(t => t !== '|').map(t => { const [c, d] = t.split(':'); return { sym: c, dur: d ? +d : 4 }; }); }

  return { midiStatus: () => midiSt, NAMES, isBlack, name, solf, parseNote, ac, voice, release, click, drum, setVol, on, emit, held, KB, staff, chord, parse, parseChords, freq, now: () => ac().currentTime };
})();
