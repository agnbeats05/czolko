// Aplikacja: stan, plan nauki, lekcje, utwory
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LV = ['', 'Start', 'Łatwy', 'Średni', 'Średnio-zaawansowany', 'Zaawansowany', 'Ekspert'];
// dźwięki (klasy wysokości) wymagane w akordzie; noFifth: kwinta opcjonalna (akordy 4+ dźwięków)
const needPcs = (sym, noFifth) => { const n = P.chord(sym), r = n[0] % 12; return [...new Set(n.map(x => x % 12))].filter(pc => !(noFifth && n.length >= 4 && (pc - r + 12) % 12 === 7)); };
const plChord = c => c;
const ST = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem('pianino') || '{}'); } catch (e) {} d.les ||= {}; d.songs ||= {}; d.ex ||= {}; return d; })();
const save = () => { try { localStorage.setItem('pianino', JSON.stringify(ST)); } catch (e) {} };
let cleanup = []; // funkcje sprzątające bieżący widok
const addClean = f => cleanup.push(f);
function leave() { cleanup.forEach(f => { try { f(); } catch (e) {} }); cleanup = []; P.KB.cls('hint', []); P.KB.cls('sc', []); P.KB.cls('root', []); }
function listen(fn) { addClean(P.on(fn)); }
function range(notes, pad = 2) { // dopasuj klawiaturę do zakresu
  if (!notes.length) return;
  let lo = Math.min(...notes), hi = Math.max(...notes);
  lo = Math.floor(lo / 12) * 12; hi = Math.ceil((hi + 1) / 12) * 12;
  const oct = +$('#oct').value; while ((hi - lo) / 12 < oct) { if (hi < 84 && (hi - Math.max(...notes)) <= (Math.min(...notes) - lo)) hi += 12; else if (lo > 36) lo -= 12; else hi += 12; }
  P.KB.range(lo, hi);
}
function defRange() { const o = +$('#oct').value; const lo = o >= 4 ? 36 : 48; P.KB.range(lo, lo + o * 12); }

// metronom
const Metro = (() => {
  let id = null, next = 0, beat = 0;
  function start(bpm, ts = 4, cb) {
    stop(); const c = P.ac(); next = c.currentTime + 0.1; beat = 0; const spb = 60 / bpm;
    id = setInterval(() => { while (next < c.currentTime + 0.15) { P.click(next, beat % ts === 0); const b = beat, t = next; cb && setTimeout(() => cb(b), Math.max(0, (t - c.currentTime) * 1000)); next += spb; beat++; } }, 30);
  }
  function stop() { clearInterval(id); id = null; }
  return { start, stop, get on() { return id != null; } };
})();

// ---------- widok: plan nauki ----------
function viewStart(el) {
  const sDone = Object.keys(ST.songs).length, stars = Object.values(ST.songs).reduce((a, b) => a + b, 0);
  const lDone = Object.keys(ST.les).length;
  el.innerHTML = `
  <div class="prog">
   <div>Lekcje<b>${lDone}/${LESSONS.length}</b><div class="bar"><i style="width:${lDone / LESSONS.length * 100}%"></i></div></div>
   <div>Utwory zagrane<b>${sDone}/${SONGS.length}</b><div class="bar"><i style="width:${sDone / SONGS.length * 100}%"></i></div></div>
   <div>Gwiazdki<b>${stars}/${SONGS.length * 3}</b><div class="bar"><i style="width:${stars / SONGS.length / 3 * 100}%"></i></div></div>
   <div>Rekord w czytaniu nut<b>${ST.ex.read || 0}</b>poprawnych z rzędu</div>
  </div>
  <div class="split">
   <div><h2>Twój plan nauki</h2><p class="muted">Około 3 miesięcy po 20–30 minut dziennie. Każda sesja: rozgrzewka → czytanie nut → utwór → 5 minut freestyle.</p>
    <ol class="path">${PATH.map(p => `<li><b>${p.w}: ${p.t}</b><br><span class="muted">${p.x}</span></li>`).join('')}</ol></div>
   <div><h2>Dzisiejsza sesja</h2><div class="panel">
    <p>Następna lekcja: <b>${esc(LESSONS[nextLesson()]?.t || 'wszystkie ukończone!')}</b></p>
    <div class="row"><button class="btn" id="goL">Otwórz lekcję</button><button class="btn alt" id="goE">Rozgrzewka: czytanie nut</button></div>
    <p style="margin-top:16px">Proponowany utwór: <b>${esc(suggest().t)}</b> <span class="lvl">${suggest().l}</span></p>
    <div class="row"><button class="btn y" id="goS">Graj utwór</button><button class="btn alt" id="goF">Freestyle</button></div></div>
    <h3>Jak grać w aplikacji</h3>
    <ul><li>Klawiatura na dole działa myszką i dotykiem (możesz przesuwać palcem).</li><li>Klawiatura komputera: dolny rząd Z X C V B N M = białe klawisze od C4, S D G H J = czarne; rząd Q W E R T Y U = od C5. Klawisze − i = zmieniają oktawę.</li><li><b>Pianino cyfrowe:</b> połącz je z komputerem kablem USB (gniazdo „USB to Host” w pianinie – zwykle kabel USB-B, taki jak do drukarki) lub przez interfejs MIDI, otwórz aplikację w Chrome albo Edge i zezwól na dostęp do MIDI. Pasek nad klawiaturą pokaże „Wykryto klawiaturę MIDI”. Status MIDI: <b id="midist">sprawdzam…</b></li><li>Niebieski klawisz = co zagrać teraz. Żółte = skala we Freestyle.</li></ul></div>
  </div>`;
  const ms = $('#midist'); if (ms) ms.textContent = P.midiStatus();
  $('#goL').onclick = () => go('lekcje', nextLesson());
  $('#goE').onclick = () => go('cwiczenia', 'read');
  $('#goS').onclick = () => go('utwory', suggest().id);
  $('#goF').onclick = () => go('freestyle');
  defRange();
}
const nextLesson = () => { const i = LESSONS.findIndex((_, i) => !ST.les[i]); return i < 0 ? LESSONS.length - 1 : i; };
const suggest = () => SONGS.find(s => !ST.songs[s.id]) || SONGS[99];

// ---------- widok: lekcje ----------
function viewLessons(el, arg) {
  if (arg != null && LESSONS[arg]) return lesson(el, +arg);
  const card = i => { const l = LESSONS[i]; return `<button class="card" data-i="${i}"><small>Lekcja ${i + 1} ${ST.les[i] ? '<span class="done">✓ ukończona</span>' : ''}</small><h3>${esc(l.t)}</h3><small>${esc(l.d)}</small></button>`; };
  const basic = LESSONS.map((l, i) => i).filter(i => !LESSONS[i].adv), adv = LESSONS.map((l, i) => i).filter(i => LESSONS[i].adv);
  el.innerHTML = `<h2>Lekcje</h2><div class="row" style="justify-content:space-between"><p class="muted" style="margin:0">Podstawy po kolei, potem lekcje zaawansowane. Każda kończy się zadaniem na klawiaturze.</p>
  <button class="btn alt" id="skipb">Znam już podstawy – zaznacz je jako ukończone</button></div>
  <h3 style="margin-top:20px">Zaawansowane: harmonia, voicingi, improwizacja</h3><div class="grid">${adv.map(card).join('')}</div>
  <h3 style="margin-top:24px">Podstawy</h3><div class="grid">${basic.map(card).join('')}</div>`;
  $('#skipb').onclick = () => { basic.forEach(i => ST.les[i] = 1); save(); viewLessons(el); };
  el.querySelectorAll('.card').forEach(b => b.onclick = () => go('lekcje', b.dataset.i));
  defRange();
}
function lesson(el, i) {
  const L = LESSONS[i], T = L.task;
  el.innerHTML = `<div class="lesson"><button class="btn alt" id="back">← Wszystkie lekcje</button>
   <p class="muted" style="margin-top:16px">Lekcja ${i + 1} z ${LESSONS.length}</p><h2>${esc(L.t)}</h2>${L.b}</div>
   ${T ? `<div class="panel"><h3>Zadanie</h3><svg class="staff" id="lst"></svg><div class="big" id="ltarget"></div><div class="fb" id="lfb"></div>
   <div class="row"><button class="btn alt" id="ldemo">Posłuchaj</button>${T.metro ? '<button class="btn alt" id="lmet">Metronom 70</button>' : ''}<button class="btn alt" id="lreset">Od nowa</button></div></div>` : ''}
   <div class="row" style="margin-top:16px">${i > 0 ? '<button class="btn alt" id="prev">← Poprzednia</button>' : ''}<button class="btn" id="done">${ST.les[i] ? 'Ukończona ✓ — dalej' : T ? 'Pomiń i oznacz jako ukończoną' : 'Oznacz jako ukończoną'}</button></div>`;
  $('#back').onclick = () => go('lekcje');
  if ($('#prev')) $('#prev').onclick = () => go('lekcje', i - 1);
  const finish = () => { ST.les[i] = 1; save(); go('lekcje', Math.min(i + 1, LESSONS.length - 1)); };
  $('#done').onclick = finish;
  defRange();
  if (!T) return;
  const fb = $('#lfb'), tg = $('#ltarget');
  let pos = 0;
  const win = () => { fb.className = 'fb ok'; fb.textContent = 'Świetnie! Zadanie wykonane.'; ST.les[i] = 1; save(); $('#done').textContent = 'Dalej →'; P.KB.cls('hint', []); };
  if (T.metro) { const b = $('#lmet'); b.onclick = () => { if (Metro.on) { Metro.stop(); b.textContent = 'Metronom 70'; } else { Metro.start(70, 4); b.textContent = 'Zatrzymaj metronom'; } }; addClean(Metro.stop); }
  if (T.type === 'seq') {
    const notes = T.notes.split(' ').map(P.parseNote); range(notes);
    const evs = notes.map(m => ({ notes: [m], dur: 1 }));
    const draw = () => { P.staff($('#lst'), evs, { cur: pos, clef: T.staff === 'bass' || Math.max(...notes) < 60 ? 'bass' : 'treble', window: 10 }); tg.textContent = pos < notes.length ? P.name(notes[pos]) : '✓'; P.KB.cls('hint', pos < notes.length ? [notes[pos]] : []); };
    draw();
    $('#ldemo').onclick = () => { const t = P.now(); notes.forEach((m, j) => P.voice(m, t + j * 0.5, 0.45)); };
    $('#lreset').onclick = () => { pos = 0; evs.forEach(e => e.cls = ''); fb.textContent = ''; draw(); };
    listen((ty, m) => { if (ty !== 'down' || pos >= notes.length) return;
      if (m === notes[pos]) { evs[pos].cls = 'ok'; pos++; P.KB.flash(m, 'good'); fb.textContent = ''; if (pos === notes.length) win(); }
      else { P.KB.flash(m, 'wrong'); fb.className = 'fb bad'; fb.textContent = `To ${P.name(m)} — szukamy ${P.name(notes[pos])}`; }
      draw(); });
  } else if (T.type === 'chords') {
    const cs = T.chords; range([48, 72]);
    const draw = () => { const c = cs[pos]; tg.textContent = c ? plChord(c) : '✓'; const n = c ? P.chord(c, 60) : []; P.KB.cls('hint', n); P.staff($('#lst'), cs.map((c, j) => ({ notes: P.chord(c, 60), dur: 2, cls: j < pos ? 'ok' : '', chord: plChord(c) })), { cur: pos, letters: true }); };
    draw();
    $('#ldemo').onclick = () => { const t = P.now(); cs.forEach((c, j) => P.chord(c, 60).forEach(m => P.voice(m, t + j * 1, 0.9))); };
    $('#lreset').onclick = () => { pos = 0; fb.textContent = ''; draw(); };
    listen(ty => { if (ty !== 'down' || pos >= cs.length) return; const need = needPcs(cs[pos], T.noFifth); const have = new Set([...P.held].map(x => x % 12));
      if (need.every(x => have.has(x))) { pos++; fb.className = 'fb ok'; fb.textContent = 'Dobrze!'; if (pos === cs.length) win(); draw(); } });
  } else if (T.type === 'any') {
    let n = 0; range([60, 84]); P.KB.cls('sc', new Set(Array.from({ length: 60 }, (_, k) => k + 36).filter(m => T.pcs.includes(m % 12))));
    tg.textContent = `0 / ${T.count}`; $('#lst').style.display = 'none';
    $('#ldemo').onclick = () => { const t = P.now(); [60, 62, 64, 67, 69, 67, 64, 62, 60].forEach((m, j) => P.voice(m, t + j * 0.3, 0.3)); };
    $('#lreset').onclick = () => { n = 0; tg.textContent = `0 / ${T.count}`; };
    listen(ty => { if (ty !== 'down' || n >= T.count) return; n++; tg.textContent = `${n} / ${T.count}`; if (n === T.count) win(); });
  }
}

// ---------- utwory: budowa zdarzeń ----------
function build(song) {
  if (song.evs) return { evs: song.evs, chords: [], total: Math.max(...song.evs.map(e => e.t + e.d)), spb: 1 };
  const spb = 1; const evs = []; let t = 0;
  P.parse(song.rh).forEach(e => { e.notes.forEach(m => evs.push({ t, m, d: e.dur, h: 'r' })); t += e.dur; });
  let total = t; t = 0;
  if (song.ln) { P.parse(song.ln).forEach(e => { e.notes.forEach(m => evs.push({ t, m, d: e.dur, h: 'l' })); t += e.dur; }); total = Math.max(total, t); }
  const chords = []; t = 0;
  if (song.lh) P.parseChords(song.lh).forEach(c => { if (c.sym !== 'R') chords.push({ t, sym: c.sym, d: c.dur }); t += c.dur; });
  return { evs, chords, total, spb };
}
function steps(B, hand) { // grupuj wymagane nuty po czasie
  const req = B.evs.filter(e => hand === 'both' || e.h === (hand === 'left' ? 'l' : 'r'));
  const map = new Map();
  req.forEach(e => { const k = Math.round(e.t * 1000); if (!map.has(k)) map.set(k, { t: e.t, notes: [], pcs: null, d: e.d }); map.get(k).notes.push(e.m); });
  if (hand !== 'right' && !B.evs.some(e => e.h === 'l')) B.chords.forEach(c => { const k = Math.round(c.t * 1000); if (!map.has(k)) map.set(k, { t: c.t, notes: [], d: c.d }); map.get(k).pcs = P.chord(c.sym).map(x => x % 12); map.get(k).sym = c.sym; });
  return [...map.values()].sort((a, b) => a.t - b.t);
}
function staffEvents(B, h) { // dla pięciolinii: zdarzenia jednej ręki z pauzami
  const list = B.evs.filter(e => e.h === h), out = []; let t = 0; const g = new Map();
  list.forEach(e => { const k = Math.round(e.t * 1000); if (!g.has(k)) g.set(k, { t: e.t, notes: [], dur: e.d }); g.get(k).notes.push(e.m); });
  [...g.values()].sort((a, b) => a.t - b.t).forEach(e => { if (e.t - t > 0.01) out.push({ t, notes: [], dur: e.t - t }); out.push(e); t = e.t + e.dur; });
  B.chords.forEach(c => { const e = out.find(o => Math.abs(o.t - c.t) < 0.01); if (e) e.chord = plChord(c.sym); });
  return out;
}

// ---------- widok: utwory ----------
let songFilter = { l: 0, q: '' };
function viewSongs(el, arg) {
  if (arg) { const s = SONGS.find(s => s.id === arg) || mySongs().find(s => s.id === arg); if (s) return player(el, s); }
  el.innerHTML = `<h2>${SONGS.length} utworów</h2><p class="muted">Sześć poziomów po 20 utworów: melodie ludowe i klasyczne z domeny publicznej oraz etiudy pisane pod naukę. Poziom 6 (Ekspert) to style bliskie produkcji: hip-hop, trap, lo-fi, neo-soul, gospel, jazz. Gwiazdki zdobywasz w trybie „W tempie”.</p>
  <div class="row" style="margin-bottom:14px"><div class="tabs2" id="lvls">${[0, 1, 2, 3, 4, 5, 6].map(l => `<button class="btn alt" aria-pressed="${songFilter.l === l}" data-l="${l}">${l ? l + '. ' + LV[l] : 'Wszystkie'}</button>`).join('')}</div>
  <input id="q" type="search" placeholder="Szukaj tytułu…" value="${esc(songFilter.q)}" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:0 12px;background:var(--bg);color:var(--ink);flex:1 1 200px"></div>
  <div class="grid" id="slist"></div>`;
  const draw = () => {
    const q = songFilter.q.toLowerCase();
    $('#slist').innerHTML = SONGS.map((s, i) => [s, i]).filter(([s]) => (!songFilter.l || s.l === songFilter.l) && (!q || s.t.toLowerCase().includes(q) || s.a.toLowerCase().includes(q)))
      .map(([s, i]) => `<button class="card" data-id="${s.id}"><small><span class="lvl">${s.l}</span>nr ${i + 1} · ${esc(s.a)}</small><h3 style="margin:.3em 0">${esc(s.t)}</h3><small><span class="stars">${'★'.repeat(ST.songs[s.id] || 0)}${'☆'.repeat(3 - (ST.songs[s.id] || 0))}</span> · ${s.bpm} BPM · ${s.ln ? 'obie ręce' : s.lh ? 'melodia + akordy' : 'jedna ręka'}</small></button>`).join('');
    $('#slist').querySelectorAll('.card').forEach(b => b.onclick = () => go('utwory', b.dataset.id));
  };
  $('#lvls').onclick = e => { const b = e.target.closest('button'); if (!b) return; songFilter.l = +b.dataset.l; $('#lvls').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  $('#q').oninput = e => { songFilter.q = e.target.value; draw(); };
  draw(); defRange(); myPanel(el);
}

function player(el, s) {
  const B = build(s), hasL = B.evs.some(e => e.h === 'l'), idx = SONGS.indexOf(s);
  el.innerHTML = `<button class="btn alt" id="back">← Lista utworów</button>
  <div class="row" style="margin-top:14px;justify-content:space-between"><div><small class="muted"><span class="lvl">${s.l}</span>${s.my ? 'Mój utwór' : `${LV[s.l]} · nr ${idx + 1}`} · ${esc(s.a)}</small><h2 style="margin:.2em 0">${esc(s.t)}</h2></div><div class="stars" style="font-size:28px">${'★'.repeat(ST.songs[s.id] || 0)}${'☆'.repeat(3 - (ST.songs[s.id] || 0))}</div></div>
  ${s.tip ? `<p class="muted">${esc(s.tip)}</p>` : ''}
  <svg class="staff" id="st1"></svg>${hasL ? '<svg class="staff" id="st2" style="margin-top:8px"></svg>' : ''}
  <div class="panel">
   <div class="row">
    <label>Tryb <select id="mode"><option value="learn">Nauka – czeka na Ciebie</option><option value="tempo">W tempie – na gwiazdki</option><option value="listen">Posłuchaj</option></select></label>
    <label>Ręce <select id="hand"><option value="right">Prawa</option>${hasL || B.chords.length ? `<option value="left">Lewa${hasL ? '' : ' (akordy)'}</option><option value="both">Obie</option>` : ''}</select></label>
    <label>Tempo <input id="tempo" type="range" min="40" max="150" step="5" value="100"> <span id="tv"></span></label>
    <label><input type="checkbox" id="acc" checked> Graj drugą rękę za mnie</label>
    <label><input type="checkbox" id="met"> Metronom</label>
   </div>
   <div class="row" style="margin-top:12px"><button class="btn y" id="play">▶ Start</button><button class="btn alt" id="stop">■ Stop</button>
   ${idx > 0 ? '<button class="btn alt" id="prevS">← Poprzedni</button>' : ''}${idx >= 0 && idx < SONGS.length - 1 ? '<button class="btn alt" id="nextS">Następny →</button>' : ''}</div>
   <div class="fb" id="sfb" style="margin-top:10px"></div><div class="bar"><i id="sbar"></i></div>
  </div>`;
  $('#back').onclick = () => go('utwory');
  if ($('#prevS')) $('#prevS').onclick = () => go('utwory', SONGS[idx - 1].id);
  if ($('#nextS')) $('#nextS').onclick = () => go('utwory', SONGS[idx + 1].id);
  const tv = () => $('#tv').textContent = Math.round(s.bpm * $('#tempo').value / 100) + ' BPM'; $('#tempo').oninput = tv; tv();
  range(B.evs.map(e => e.m).concat(B.chords.length ? [48, 59] : []));
  const RS = staffEvents(B, 'r'), LS = hasL ? staffEvents(B, 'l') : [];
  const draw = (t, tol = 0.001) => { // podświetl NASTĘPNĄ nutę do zagrania (pierwszą nieminiętą), nie ostatnią zagraną
    const ci = (arr) => { let k = arr.findIndex(e => e.notes.length && e.t >= t - tol); if (k < 0) k = arr.length;
      // w trybie nauki podświetl tylko nuty grane TERAZ; w tempie – najbliższą nadchodzącą
      const hl = tol < 0.01 ? (arr[k] && Math.abs(arr[k].t - t) < 0.01 ? k : -1) : k; return { cur: hl, from: k }; };
    P.staff($('#st1'), RS, { ...ci(RS), window: 12 });
    if (hasL) P.staff($('#st2'), LS, { ...ci(LS), clef: 'bass', window: 12 });
  };
  draw(0);
  let run = null; const fb = $('#sfb');
  const stop = () => { if (run) { run.stop(); run = null; } P.KB.cls('hint', []); };
  addClean(stop);
  $('#stop').onclick = () => { stop(); fb.textContent = ''; };
  $('#play').onclick = () => { stop(); P.ac();
    const mode = $('#mode').value, hand = $('#hand').value, bpm = s.bpm * $('#tempo').value / 100;
    run = (mode === 'learn' ? learnRun : playRun)(s, B, { mode, hand, bpm, acc: $('#acc').checked, met: $('#met').checked, draw, fb, bar: $('#sbar') });
  };
}
// tryb nauki: czeka na poprawne nuty
function learnRun(s, B, o) {
  const S = steps(B, o.hand); let i = 0, pressed = new Set(), errors = 0;
  const show = () => { const st = S[i]; o.draw(st ? st.t : B.total); P.KB.cls('hint', st ? (st.notes.length ? st.notes : P.chord(st.sym, 48)) : []);
    o.bar.style.width = (i / S.length * 100) + '%';
    o.fb.className = 'fb'; o.fb.textContent = st ? (st.sym ? `Akord ${plChord(st.sym)}` + (st.notes.length ? ' + ' + st.notes.map(m => P.name(m)).join(' ') : '') : st.notes.map(m => P.name(m)).join(' + ')) : ''; };
  const acc = (st) => { if (!o.acc) return; // druga ręka
    const other = B.evs.filter(e => Math.abs(e.t - st.t) < 1e-3 && (o.hand === 'right' ? e.h === 'l' : o.hand === 'left' ? e.h === 'r' : false));
    other.forEach(e => P.voice(e.m, null, e.d * 60 / o.bpm, 0.5));
    if (o.hand === 'right' && !B.evs.some(e => e.h === 'l')) B.chords.filter(c => Math.abs(c.t - st.t) < 1e-3).forEach(c => P.chord(c.sym, 48).forEach(m => P.voice(m, null, c.d * 60 / o.bpm, 0.4)));
  };
  // nuty drugiej ręki/akordy, które wypadają pomiędzy krokami
  const between = (a, b) => { if (!o.acc) return; const sec = 60 / o.bpm; const t0 = P.now();
    B.evs.filter(e => e.t > a + 1e-3 && e.t < b - 1e-3 && (o.hand === 'right' ? e.h === 'l' : o.hand === 'left' ? e.h === 'r' : false)).forEach(e => P.voice(e.m, t0 + (e.t - a) * sec, e.d * sec, 0.5));
    if (o.hand === 'right' && !B.evs.some(e => e.h === 'l')) B.chords.filter(c => c.t > a + 1e-3 && c.t < b - 1e-3).forEach(c => P.chord(c.sym, 48).forEach(m => P.voice(m, t0 + (c.t - a) * sec, c.d * sec, 0.4)));
  };
  if (S.length) acc(S[0]);
  show();
  const off = P.on((ty, m) => { if (ty !== 'down' || i >= S.length) return; const st = S[i];
    const ok = st.notes.includes(m) || (st.pcs && st.pcs.includes(m % 12));
    if (!ok) { errors++; P.KB.flash(m, 'wrong'); o.fb.className = 'fb bad'; o.fb.textContent = `${P.name(m)} – spróbuj ${st.notes.length ? st.notes.map(x => P.name(x)).join(' + ') : 'akord ' + plChord(st.sym)}`; return; }
    pressed.add(m);
    const heldPc = new Set([...P.held].map(x => x % 12));
    const done = st.notes.every(n => pressed.has(n) || P.held.has(n)) && (!st.pcs || st.pcs.every(p => heldPc.has(p)));
    if (done) { P.KB.flash(m, 'good'); const prevT = st.t; i++; pressed = new Set();
      if (i < S.length) { between(prevT, S[i].t); acc(S[i]); show(); }
      else { show(); o.fb.className = 'fb ok'; o.fb.textContent = `Brawo! Utwór zagrany${errors ? ` (pomyłek: ${errors})` : ' bez pomyłek'}. Teraz spróbuj trybu „W tempie”.`; if (!ST.songs[s.id]) { ST.songs[s.id] = 0; save(); } }
    }
  });
  return { stop: off };
}
// tryb w tempie / posłuchaj
function playRun(s, B, o) {
  const sec = 60 / o.bpm, c = P.ac(), lead = 4 * sec / (s.ts === 6 ? 2 : 1) * (s.ts === 3 ? 0.75 : 1);
  const t0 = c.currentTime + 0.3 + (o.mode === 'tempo' ? s.ts * sec : 0);
  const voices = [], listenMode = o.mode === 'listen';
  const mine = e => !listenMode && (o.hand === 'both' || e.h === (o.hand === 'left' ? 'l' : 'r'));
  const lhChordsMine = !listenMode && o.hand !== 'right' && !B.evs.some(e => e.h === 'l');
  B.evs.forEach(e => { if (listenMode || (!mine(e) && o.acc)) voices.push(P.voice(e.m, t0 + e.t * sec, e.d * sec * 0.95, e.h === 'l' ? 0.55 : 0.75)); });
  if (listenMode || (o.acc && !lhChordsMine)) B.chords.forEach(ch => P.chord(ch.sym, 48).forEach(m => voices.push(P.voice(m, t0 + ch.t * sec, ch.d * sec * 0.95, 0.4))));
  if (o.mode === 'tempo') for (let b = 0; b < s.ts; b++) P.click(c.currentTime + 0.3 + b * sec, b === 0);
  if (o.met) for (let b = 0; b * 1 < B.total; b++) P.click(t0 + b * sec, b % s.ts === 0);
  const S = listenMode ? [] : steps(B, o.hand); const need = S.map(st => ({ ...st, left: new Set(st.notes), pcl: st.pcs ? new Set(st.pcs) : null, hit: false }));
  let wrong = 0, raf;
  const total = need.reduce((a, st) => a + st.notes.length + (st.pcl ? st.pcl.size : 0), 0);
  let got = 0;
  const off = listenMode ? () => {} : P.on((ty, m) => { if (ty !== 'down') return; const bt = (c.currentTime - t0) / sec;
    const cand = need.find(st => Math.abs(st.t - bt) < 0.45 && (st.left.has(m) || (st.pcl && st.pcl.has(m % 12))));
    if (cand) { if (cand.left.delete(m)) got++; else if (cand.pcl && cand.pcl.delete(m % 12)) got++; P.KB.flash(m, 'good'); }
    else { wrong++; P.KB.flash(m, 'wrong'); } });
  o.fb.className = 'fb'; o.fb.textContent = o.mode === 'tempo' ? 'Odliczanie…' : 'Słuchaj i patrz na podświetlenia';
  const tick = () => { const bt = (c.currentTime - t0) / sec; o.draw(Math.max(0, bt), 0.2);
    o.bar.style.width = Math.max(0, Math.min(100, bt / B.total * 100)) + '%';
    if (listenMode) { const now = B.evs.filter(e => e.t <= bt && e.t + e.d > bt).map(e => e.m); P.KB.cls('hint', now); }
    else { const up = need.find(st => st.t + 0.3 > bt); P.KB.cls('hint', up ? (up.notes.length ? up.notes : P.chord(up.sym, 48)) : []); if (bt > 0 && o.mode === 'tempo') o.fb.textContent = `Trafione: ${got}/${total}`; }
    if (bt > B.total + 0.5) { end(); return; } raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  function end() { cancelAnimationFrame(raf); off(); P.KB.cls('hint', []); if (listenMode) { o.fb.textContent = ''; return; }
    const acc = Math.max(0, (got - wrong * 0.5) / Math.max(1, total)); const stars = acc >= 0.95 ? 3 : acc >= 0.8 ? 2 : acc >= 0.6 ? 1 : 0;
    const pct = $('#tempo').value; const earned = pct >= 100 ? stars : Math.min(stars, pct >= 80 ? 2 : 1);
    o.fb.className = 'fb ' + (stars ? 'ok' : 'bad');
    o.fb.textContent = `Wynik: ${Math.round(acc * 100)}% · ${'★'.repeat(earned)}${'☆'.repeat(3 - earned)}${pct < 100 && stars > earned ? ' (pełne gwiazdki w tempie 100%)' : ''}`;
    if (earned > (ST.songs[s.id] || 0) || ST.songs[s.id] == null) { ST.songs[s.id] = Math.max(earned, ST.songs[s.id] || 0); save(); } }
  return { stop() { cancelAnimationFrame(raf); off(); voices.forEach(v => P.release(v)); } };
}
