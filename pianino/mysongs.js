// Moje utwory: import z pliku MIDI (np. eksport z FL Studio) lub zapis ręczny. Przechowywane tylko w tej przeglądarce.
ST.my ||= [];
const MAXN = 4000;

// --- parser Standard MIDI File ---
function parseMidi(buf) {
  const d = new DataView(buf); let p = 0;
  const str = n => { let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(d.getUint8(p++)); return s; };
  const u32 = () => { const v = d.getUint32(p); p += 4; return v; }, u16 = () => { const v = d.getUint16(p); p += 2; return v; };
  const vlq = () => { let v = 0, b; do { b = d.getUint8(p++); v = (v << 7) | (b & 0x7f); } while (b & 0x80); return v; };
  if (str(4) !== 'MThd') throw new Error('To nie jest plik MIDI');
  const hl = u32(), fmt = u16(), nt = u16(), div = u16(); p = 8 + hl;
  if (div & 0x8000) throw new Error('Nieobsługiwany format czasu (SMPTE)');
  let tempo = 500000, tsNum = 4, name = '';
  const tracks = [];
  for (let k = 0; k < nt && p < d.byteLength; k++) {
    const id = str(4), len = u32(), end = p + len;
    if (id !== 'MTrk') { p = end; continue; }
    let tick = 0, rs = 0; const on = new Map(), notes = []; let tname = '';
    while (p < end) {
      tick += vlq(); let st = d.getUint8(p);
      if (st & 0x80) p++; else st = rs;
      if (st === 0xff) { const ty = d.getUint8(p++), l = vlq(), s0 = p;
        if (ty === 0x51 && l === 3) tempo === 500000 && (tempo = (d.getUint8(p) << 16) | (d.getUint8(p + 1) << 8) | d.getUint8(p + 2));
        if (ty === 0x58) tsNum = d.getUint8(p);
        if (ty === 0x03) { tname = ''; for (let i = 0; i < l; i++) tname += String.fromCharCode(d.getUint8(s0 + i)); }
        p = s0 + l; continue; }
      if (st === 0xf0 || st === 0xf7) { p += vlq(); continue; }
      rs = st; const ty = st & 0xf0, ch = st & 15;
      const a = d.getUint8(p++), b = (ty === 0xc0 || ty === 0xd0) ? 0 : d.getUint8(p++);
      if (ch === 9) continue; // perkusja
      const key = a;
      if (ty === 0x90 && b > 0) { if (!on.has(key)) on.set(key, []); on.get(key).push(tick); }
      else if (ty === 0x80 || (ty === 0x90 && b === 0)) { const q = on.get(key); if (q && q.length) { const t0 = q.shift(); notes.push({ t: t0 / div, d: Math.max(0.05, (tick - t0) / div), m: key }); } }
    }
    p = end; if (!name && tname) name = tname;
    if (notes.length) tracks.push({ name: tname, notes });
  }
  return { tracks, bpm: Math.round(60e6 / tempo), ts: tsNum, name };
}
// z nut MIDI -> zdarzenia utworu (prawa/lewa ręka)
function midiToSong(mid, title) {
  let all;
  if (mid.tracks.length >= 2) { // dwie (lub więcej) ścieżek: wyższa średnio = prawa ręka
    const avg = tr => tr.notes.reduce((a, n) => a + n.m, 0) / tr.notes.length;
    const sorted = [...mid.tracks].sort((a, b) => avg(b) - avg(a));
    all = sorted.flatMap((tr, i) => tr.notes.map(n => ({ ...n, h: i === 0 ? 'r' : 'l' })));
  } else all = (mid.tracks[0]?.notes || []).map(n => ({ ...n, h: n.m >= 60 ? 'r' : 'l' })); // jedna ścieżka: podział na C4
  if (!all.length) throw new Error('W pliku nie ma nut');
  const q = x => Math.round(x * 12) / 12; // kwantyzacja do 1/12 ćwierćnuty (szesnastki i triole)
  const t0 = Math.min(...all.map(n => q(n.t)));
  const evs = all.map(n => ({ t: q(n.t) - t0, d: Math.max(1 / 12, q(n.d)), m: Math.max(21, Math.min(108, n.m)), h: n.h })).sort((a, b) => a.t - b.t || b.m - a.m).slice(0, MAXN);
  return { t: title, a: 'mój utwór (MIDI)', bpm: Math.min(240, Math.max(30, mid.bpm)), ts: mid.ts || 4, evs };
}
function mySongs() { return ST.my.map((s, i) => ({ ...s, id: 'm' + i, l: 'M', my: true })); }
function saveMy(s) { ST.my.push(s); try { localStorage.setItem('pianino', JSON.stringify(ST)); return true; } catch (e) { ST.my.pop(); return false; } }

// --- panel „Moje utwory” na liście utworów ---
function myPanel(el) {
  const box = document.createElement('div'); box.className = 'panel';
  const list = mySongs();
  box.innerHTML = `<h3>Moje utwory</h3><p class="muted" style="margin-top:0">Dodaj dowolny utwór do nauki: plik MIDI (np. eksport z FL Studio: File → Export → MIDI file, albo MIDI z piano rolla) lub nuty wpisane ręcznie. Zostają tylko w tej przeglądarce.</p>
   <div class="row"><label class="btn y" style="display:inline-flex;align-items:center">Importuj plik MIDI<input type="file" id="midf" accept=".mid,.midi,audio/midi" hidden></label><button class="btn alt" id="myadd">Wpisz nuty ręcznie</button></div>
   <div class="fb" id="myfb"></div><div id="myform"></div>
   <div class="grid" style="margin-top:10px">${list.map(s => `<div class="card" style="cursor:default"><small>${esc(s.a)} · ${s.bpm} BPM</small><h3 style="margin:.3em 0">${esc(s.t)}</h3><div class="row"><button class="btn" data-open="${s.id}">Graj</button><button class="btn alt" data-del="${s.id.slice(1)}">Usuń</button></div></div>`).join('')}</div>`;
  el.prepend(box);
  const fb = box.querySelector('#myfb');
  box.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go('utwory', b.dataset.open));
  box.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (b.dataset.sure) { ST.my.splice(+b.dataset.del, 1); save(); viewSongs(el); } else { b.dataset.sure = 1; b.textContent = 'Na pewno usunąć?'; } });
  box.querySelector('#midf').onchange = async e => { const f = e.target.files[0]; if (!f) return;
    try { const mid = parseMidi(await f.arrayBuffer()); const s = midiToSong(mid, f.name.replace(/\.midi?$/i, ''));
      if (!saveMy(s)) throw new Error('Za mało miejsca w pamięci przeglądarki – usuń inne utwory');
      fb.className = 'fb ok'; fb.textContent = `Zaimportowano: ${s.evs.length} nut, ${s.bpm} BPM${s.evs.length >= MAXN ? ' (obcięto do ' + MAXN + ' nut)' : ''}`; setTimeout(() => go('utwory', 'm' + (ST.my.length - 1)), 600);
    } catch (err) { fb.className = 'fb bad'; fb.textContent = 'Nie udało się: ' + err.message; } };
  box.querySelector('#myadd').onclick = () => {
    box.querySelector('#myform').innerHTML = `<div class="row" style="margin-top:12px"><label>Tytuł <input id="mt" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:0 10px;background:var(--bg);color:var(--ink)"></label><label>BPM <input id="mb" type="number" value="90" min="30" max="240" style="width:90px"></label><label>Metrum <input id="ms" type="number" value="4" min="2" max="12" style="width:70px"></label></div>
     <p class="muted">Zapis: nuta + oktawa + „:czas” w ćwierćnutach, np. <code>C4 E4:.5 G4:.5 C5:2 R:1 C4+E4+G4:4</code> (R = pauza, + = nuty naraz, | = kreska taktowa, oktawę można pominąć – zostaje poprzednia). Krzyżyk: <code>F#4</code>, bemol: <code>Bb3</code>.</p>
     <label style="display:block">Prawa ręka<textarea id="mr" rows="4" style="width:100%;font:15px monospace;border-radius:10px;padding:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line)"></textarea></label>
     <label style="display:block;margin-top:8px">Lewa ręka (opcjonalnie)<textarea id="ml" rows="3" style="width:100%;font:15px monospace;border-radius:10px;padding:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line)"></textarea></label>
     <div class="row" style="margin-top:10px"><button class="btn" id="msave">Zapisz utwór</button></div>`;
    box.querySelector('#msave').onclick = () => { const rh = $('#mr').value.trim(), ln = $('#ml').value.trim();
      try { const chk = x => { const r = P.parse(x); if (r.some(e => e.notes.some(m => m == null || isNaN(m)))) throw new Error('nie rozumiem jednej z nut'); return r; };
        if (!rh) throw new Error('wpisz nuty prawej ręki'); chk(rh); if (ln) chk(ln);
        const s = { t: $('#mt').value.trim() || 'Mój utwór', a: 'mój utwór', bpm: +$('#mb').value || 90, ts: +$('#ms').value || 4, rh }; if (ln) s.ln = ln;
        if (!saveMy(s)) throw new Error('brak miejsca w pamięci przeglądarki'); go('utwory', 'm' + (ST.my.length - 1));
      } catch (err) { fb.className = 'fb bad'; fb.textContent = 'Błąd: ' + err.message; } };
  };
}
