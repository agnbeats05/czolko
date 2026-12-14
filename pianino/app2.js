// Ćwiczenia, freestyle i nawigacja
const EX = [
 {id:'find',t:'Znajdź klawisz',d:'Pokazuje nazwę – zagraj ją w dowolnej oktawie.'},
 {id:'read',t:'Czytanie nut',d:'Nuta na pięciolinii – zagraj dokładnie ten dźwięk.'},
 {id:'ear',t:'Słuch: interwały',d:'Posłuchaj dwóch dźwięków i nazwij odległość.'},
 {id:'echo',t:'Słuch: powtórz melodię',d:'Aplikacja gra krótką frazę, Ty ją powtarzasz.'},
 {id:'scale',t:'Gamy',d:'Gamy durowe, molowe i pentatoniki z podpowiedzią palcowania.'},
 {id:'chord',t:'Akordy',d:'Losowy akord – zagraj wszystkie jego dźwięki naraz.'},
 {id:'rhythm',t:'Rytm',d:'Wystukaj wzór rytmiczny razem z metronomem.'},
 {id:'prog',t:'Progresje we wszystkich tonacjach',d:'ii–V–I, i–VI–III–VII i inne – zagraj je w losowej tonacji.',adv:1},
 {id:'chordear',t:'Słuch: rodzaj akordu',d:'Usłysz akord i rozpoznaj: dur, moll, maj7, m7, 7, dim, sus…',adv:1},
 {id:'sight',t:'Czytanie fraz (a vista)',d:'Fraza 8 nut na pięciolinii – zagraj ją jak najszybciej i bez błędów.',adv:1},
];
const rand = a => a[Math.floor(Math.random() * a.length)];
const PCN = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const SCALES = {dur:[0,2,4,5,7,9,11],'moll naturalna':[0,2,3,5,7,8,10],'moll harmoniczna':[0,2,3,5,7,8,11],'pentatonika dur':[0,2,4,7,9],'pentatonika moll':[0,3,5,7,10],bluesowa:[0,3,5,6,7,10],dorycka:[0,2,3,5,7,9,10],miksolidyjska:[0,2,4,5,7,9,10]};

function viewEx(el, arg) {
  if (arg && EX.find(e => e.id === arg)) return exercise(el, arg);
  el.innerHTML = `<h2>Ćwiczenia</h2><p class="muted">Codzienna rozgrzewka: 2–3 ćwiczenia po kilka minut. Rekordy zapisują się automatycznie.</p>
  ${[['Zaawansowane', EX.filter(e => e.adv)], ['Podstawowe', EX.filter(e => !e.adv)]].map(([h, list]) => `<h3 style="margin-top:18px">${h}</h3><div class="grid">${list.map(e => `<button class="card" data-id="${e.id}"><h3>${e.t}</h3><small>${e.d}</small>${ST.ex[e.id] ? `<small class="done">Rekord: ${ST.ex[e.id]}</small>` : ''}</button>`).join('')}</div>`).join('')}`;
  el.querySelectorAll('.card').forEach(b => b.onclick = () => go('cwiczenia', b.dataset.id));
  defRange();
}
function exercise(el, id) {
  const E = EX.find(e => e.id === id);
  el.innerHTML = `<button class="btn alt" id="back">← Ćwiczenia</button><h2 style="margin-top:14px">${E.t}</h2><p class="muted">${E.d}</p>
   <div class="panel"><div class="row" id="opts"></div><svg class="staff" id="est" style="margin-top:12px"></svg><div class="big" id="etg"></div><div class="row" id="ebtn" style="justify-content:center"></div><div class="fb" id="efb"></div>
   <p class="muted" style="text-align:center" id="escore"></p></div>`;
  $('#back').onclick = () => go('cwiczenia');
  const fb = $('#efb'), tg = $('#etg'), sc = $('#escore'), svg = $('#est'), opts = $('#opts'), btns = $('#ebtn');
  let streak = 0, best = ST.ex[id] || 0, good = 0, all = 0;
  const score = () => sc.textContent = `Poprawne: ${good}/${all} · seria: ${streak} · rekord: ${best}`;
  const ok = (msg = 'Dobrze!') => { good++; all++; streak++; if (streak > best) { best = streak; ST.ex[id] = best; save(); } fb.className = 'fb ok'; fb.textContent = msg; score(); };
  const bad = msg => { all++; streak = 0; fb.className = 'fb bad'; fb.textContent = msg; score(); };
  score();
  ({ find, read, ear, echo, scale, chord, rhythm, prog, chordear, sight })[id]();

  function prog() {
    svg.style.display = 'none'; range([48, 84]);
    const PR = { 'ii–V–I (jazz)': ['ii7', 'V7', 'Imaj7'], 'I–V–vi–IV (pop)': ['I', 'V', 'vi', 'IV'], 'vi–IV–I–V (ballada)': ['vi', 'IV', 'I', 'V'], 'I–vi–ii–V (turnaround)': ['I', 'vi7', 'ii7', 'V7'],
      'i–VI–III–VII (moll, hip-hop)': ['i', 'VI', 'III', 'VII'], 'i–iv–V–i (moll harmoniczny)': ['i', 'iv', 'V', 'i'], 'i–VI–iv–V (filmowo)': ['i', 'VI', 'iv', 'V'], 'ii9–V13–Imaj9 (neo-soul)': ['ii9', 'V13', 'Imaj9'], 'I–bVII–IV (rock, zapożyczenie)': ['I', 'bVII', 'IV'] };
    const RN = { I: [0, ''], ii: [2, 'm'], iii: [4, 'm'], IV: [5, ''], V: [7, ''], vi: [9, 'm'], ii7: [2, 'm7'], V7: [7, '7'], Imaj7: [0, 'maj7'], vi7: [9, 'm7'], ii9: [2, 'm9'], V13: [7, '13'], Imaj9: [0, 'maj9'], bVII: [10, ''], i: [0, 'm'], iv: [5, 'm'], VI: [8, ''], III: [3, ''], VII: [10, ''] };
    const FL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
    opts.innerHTML = `<label>Progresja <select id="o1">${Object.keys(PR).map(k => `<option>${k}</option>`).join('')}</select></label><label>Tonacja <select id="o2"><option value="r">losowa</option>${FL.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select></label><label><input type="checkbox" id="o3"> Pokazuj nazwy akordów</label>`;
    let chs = [], pos = 0, key = 0, deg = [];
    const show = () => { tg.textContent = `${FL[key]}${deg[0] === 'i' ? 'm' : ''}: ` + deg.map((d, i) => i < pos ? '✓' : i === pos ? `[${$('#o3').checked ? chs[i] : d}]` : ($('#o3').checked ? chs[i] : d)).join(' – '); };
    const nx = () => { key = $('#o2').value === 'r' ? Math.floor(Math.random() * 12) : +$('#o2').value; deg = PR[$('#o1').value]; chs = deg.map(d => FL[(key + RN[d][0]) % 12] + RN[d][1]); pos = 0; show(); fb.className = 'fb'; fb.textContent = 'Zagraj akordy po kolei (kwinta opcjonalna w akordach 4+ dźwięków).';
      btns.innerHTML = '<button class="btn alt" id="dm">▶ Posłuchaj</button><button class="btn alt" id="sk">Podpowiedź</button>';
      $('#dm').onclick = () => { const t = P.now(); chs.forEach((c, i) => P.chord(c, 55).forEach(m => P.voice(m, t + i * 0.9, 0.85, 0.6))); };
      $('#sk').onclick = () => { P.KB.cls('hint', P.chord(chs[pos], 55)); fb.textContent = `${chs[pos]} = ${P.chord(chs[pos], 55).map(m => P.name(m, false)).join(' ')}`; }; };
    opts.onchange = nx; nx();
    listen(t => { if (t !== 'down' || pos >= chs.length) return; const need = needPcs(chs[pos], true), have = new Set([...P.held].map(x => x % 12));
      if (need.every(x => have.has(x))) { pos++; P.KB.cls('hint', []); show(); if (pos === chs.length) { ok(`Progresja w ${FL[key]} zagrana!`); setTimeout(nx, 1200); } } });
  }
  function chordear() {
    svg.style.display = 'none'; defRange();
    const Q = [['dur', ''], ['moll', 'm'], ['zmniejszony', 'dim'], ['zwiększony', 'aug'], ['sus4', 'sus4'], ['sus2', 'sus2'], ['7 (dominantowy)', '7'], ['maj7', 'maj7'], ['m7', 'm7'], ['m7b5', 'm7b5'], ['dim7', 'dim7'], ['9', '9'], ['m9', 'm9'], ['maj9', 'maj9']];
    opts.innerHTML = `<label>Zestaw <select id="o1"><option value="4">Trójdźwięki (dur, moll, dim, aug)</option><option value="6">+ sus</option><option value="11">+ septymowe</option><option value="14">+ nony (9)</option></select></label><label>Sposób <select id="o2"><option value="b">Razem</option><option value="a">Arpeggio</option></select></label>`;
    let cur, root;
    const play = () => { const n = P.chord(PCN[root] + cur[1], 52), t = P.now(); n.forEach((m, i) => P.voice(m, t + ($('#o2').value === 'a' ? i * 0.28 : 0), 1.4, 0.6)); };
    const nx = () => { const set = Q.slice(0, +$('#o1').value); cur = rand(set); root = Math.floor(Math.random() * 12); tg.textContent = '?';
      btns.innerHTML = '<button class="btn y" id="rep">▶ Zagraj ponownie</button>' + set.map((q, i) => `<button class="btn alt" data-i="${i}">${q[0]}</button>`).join('');
      $('#rep').onclick = play; btns.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (set[+b.dataset.i] === cur) { ok(`Tak – ${PCN[root]}${cur[1]}`); P.KB.cls('hint', P.chord(PCN[root] + cur[1], 52)); setTimeout(() => { P.KB.cls('hint', []); nx(); }, 1300); } else bad('Nie – posłuchaj jeszcze raz'); });
      setTimeout(play, 300); };
    opts.onchange = nx; nx();
  }
  function sight() {
    opts.innerHTML = `<label>Klucz <select id="o1"><option value="t">Wiolinowy</option><option value="b">Basowy</option></select></label><label>Trudność <select id="o2"><option value="1">Kroki, białe</option><option value="2" selected>Skoki do kwinty, białe</option><option value="3">Skoki i znaki chromatyczne</option></select></label>`;
    let ph = [], pos = 0, t0 = 0, errs = 0;
    const draw = () => P.staff(svg, ph.map((m, i) => ({ notes: [m], dur: 1, cls: i < pos ? 'ok' : '' })), { cur: pos, clef: $('#o1').value === 't' ? 'treble' : 'bass', window: 8, letters: false, past: false });
    const nx = () => { const tr = $('#o1').value === 't', lv = +$('#o2').value, lo = tr ? 60 : 41, hi = tr ? 81 : 62;
      const pool = []; for (let m = lo; m <= hi; m++) if (lv === 3 || !P.isBlack(m)) pool.push(m);
      let j = Math.floor(pool.length / 2); ph = [];
      for (let i = 0; i < 8; i++) { const st = lv === 1 ? rand([-1, 1, -2, 2]) : lv === 2 ? rand([-1, 1, -2, 2, -3, 3, -4, 4]) : rand([-1, 1, -2, 2, -3, 3, -5, 5, -7, 7]); j = Math.max(0, Math.min(pool.length - 1, j + (i ? st : 0))); ph.push(pool[j]); }
      pos = 0; errs = 0; t0 = 0; tg.textContent = ''; P.KB.range(tr ? 48 : 36, tr ? 84 : 72); draw(); fb.className = 'fb'; fb.textContent = 'Czas liczy się od pierwszej nuty. Nazwy nut są ukryte.'; };
    opts.onchange = nx; nx();
    listen((t, m) => { if (t !== 'down' || pos >= ph.length) return; if (!t0) t0 = P.now();
      if (m === ph[pos]) { pos++; draw(); if (pos === ph.length) { const s = (P.now() - t0).toFixed(1); errs ? bad(`Zagrane w ${s} s, pomyłek: ${errs}`) : ok(`Bez błędów w ${s} s!`); setTimeout(nx, 1500); } }
      else { errs++; P.KB.flash(m, 'wrong'); fb.className = 'fb bad'; fb.textContent = `To ${P.name(m)} – spójrz jeszcze raz na nutę`; } });
  }
  function find() {
    svg.style.display = 'none'; defRange(); let cur;
    opts.innerHTML = `<label>Zakres <select id="o1"><option value="w">Tylko białe</option><option value="a">Białe i czarne</option></select></label>`;
    const nx = () => { const pool = $('#o1').value === 'w' ? [0,2,4,5,7,9,11] : [...Array(12).keys()]; let n; do n = rand(pool); while (n === cur); cur = n; tg.textContent = PCN[cur]; };
    $('#o1').onchange = nx; nx();
    listen((t, m) => { if (t !== 'down') return; if (m % 12 === cur) { ok(); P.KB.flash(m, 'good'); nx(); } else { P.KB.flash(m, 'wrong'); bad(`To było ${PCN[m % 12]}`); } });
  }
  function read() {
    let cur;
    opts.innerHTML = `<label>Klucz <select id="o1"><option value="t">Wiolinowy (prawa ręka)</option><option value="b">Basowy (lewa ręka)</option><option value="x">Oba na zmianę</option></select></label>
     <label>Poziom <select id="o2"><option value="1">C4–G4 (pięć palców)</option><option value="2" selected>Cała pięciolinia, białe</option><option value="3">Z linii dodanymi i krzyżykami</option></select></label>
     <label><input type="checkbox" id="o3" checked> Pokaż nazwy na klawiszach</label>`;
    const nx = () => { const cl = $('#o1').value === 'x' ? rand(['t', 'b']) : $('#o1').value, lv = +$('#o2').value;
      let lo, hi; if (cl === 't') [lo, hi] = lv === 1 ? [60, 67] : lv === 2 ? [64, 77] : [57, 84]; else [lo, hi] = lv === 1 ? [48, 55] : lv === 2 ? [43, 57] : [36, 64];
      const pool = []; for (let m = lo; m <= hi; m++) if (lv === 3 || !P.isBlack(m)) pool.push(m);
      let n; do n = rand(pool); while (n === cur && pool.length > 1); cur = n; cur.cl = cl;
      P.staff(svg, [{ notes: [cur], dur: 1 }], { cur: -1, clef: cl === 't' ? 'treble' : 'bass', window: 1, letters: false });
      tg.textContent = ''; P.KB.range(cl === 't' ? 48 : 36, cl === 't' ? 84 : 72); P.KB.setLabel($('#o3').checked ? $('#lbl').value : 'none'); };
    opts.onchange = nx; nx(); addClean(() => P.KB.setLabel($('#lbl').value));
    listen((t, m) => { if (t !== 'down') return; if (m === cur) { P.KB.flash(m, 'good'); ok(`Tak, ${P.name(m)}`); nx(); } else { P.KB.flash(m, 'wrong'); bad(m % 12 === cur % 12 ? `Dobra nuta, zła oktawa – szukamy ${P.name(cur)}` : `To ${P.name(m)}, a nuta to ${P.name(cur)}`); } });
  }
  function ear() {
    svg.style.display = 'none'; defRange();
    const IV = [['pryma',0],['sekunda mała',1],['sekunda wielka',2],['tercja mała',3],['tercja wielka',4],['kwarta',5],['tryton',6],['kwinta',7],['seksta mała',8],['seksta wielka',9],['septyma mała',10],['septyma wielka',11],['oktawa',12]];
    opts.innerHTML = `<label>Zestaw <select id="o1"><option value="0">Łatwy: tercja, kwinta, oktawa</option><option value="1">Średni: + sekunda, kwarta, seksta</option><option value="2">Wszystkie</option></select></label><label>Sposób <select id="o2"><option value="m">Po kolei</option><option value="h">Razem</option></select></label>`;
    let cur, base;
    const set = () => [[4,7,12],[2,3,4,5,7,9,12],IV.map(x => x[1])][+$('#o1').value];
    const play = () => { const t = P.now(), h = $('#o2').value === 'h'; P.voice(base, t, 0.9); P.voice(base + cur, t + (h ? 0 : 0.7), 0.9); };
    const nx = () => { base = 55 + Math.floor(Math.random() * 12); cur = rand(set()); tg.textContent = '?';
      btns.innerHTML = '<button class="btn y" id="rep">▶ Zagraj ponownie</button>' + IV.filter(x => set().includes(x[1])).map(x => `<button class="btn alt" data-v="${x[1]}">${x[0]}</button>`).join('');
      $('#rep').onclick = play; btns.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (+b.dataset.v === cur) { ok(`Tak – ${b.textContent}`); P.KB.cls('hint', [base, base + cur]); setTimeout(() => { P.KB.cls('hint', []); nx(); }, 1200); } else bad(`Nie, spróbuj jeszcze raz (posłuchaj ponownie)`); });
      setTimeout(play, 300); };
    opts.onchange = nx; nx();
  }
  function echo() {
    svg.style.display = 'none'; range([60, 72]);
    opts.innerHTML = `<label>Długość <select id="o1"><option>3</option><option selected>4</option><option>5</option><option>6</option></select></label><label>Dźwięki <select id="o2"><option value="5">C–G (5 palców)</option><option value="p">Pentatonika C</option><option value="d">Gama C-dur</option></select></label><label><input type="checkbox" id="o3"> Pokazuj podpowiedź</label>`;
    let mel = [], pos = 0;
    const play = () => { const t = P.now(); mel.forEach((m, i) => P.voice(m, t + i * 0.45, 0.4)); };
    const nx = () => { const pool = { 5: [60,62,64,65,67], p: [60,62,64,67,69,72], d: [60,62,64,65,67,69,71,72] }[$('#o2').value];
      mel = [60]; for (let i = 1; i < +$('#o1').value; i++) { const j = pool.indexOf(mel[i - 1]); mel.push(pool[Math.max(0, Math.min(pool.length - 1, j + rand([-2, -1, 1, 1, 2])))]); }
      pos = 0; tg.textContent = mel.map(() => '•').join(' '); btns.innerHTML = '<button class="btn y" id="rep">▶ Posłuchaj</button>'; $('#rep').onclick = play;
      P.KB.cls('hint', $('#o3').checked ? [mel[0]] : []); setTimeout(play, 300); fb.textContent = 'Pierwsza nuta to zawsze C4.'; fb.className = 'fb'; };
    opts.onchange = nx; nx();
    listen((t, m) => { if (t !== 'down' || pos >= mel.length) return;
      if (m === mel[pos]) { pos++; tg.textContent = mel.map((x, i) => i < pos ? P.name(x, false) : '•').join(' '); P.KB.cls('hint', $('#o3').checked && pos < mel.length ? [mel[pos]] : []); if (pos === mel.length) { ok('Idealnie powtórzone!'); setTimeout(nx, 1100); } }
      else { P.KB.flash(m, 'wrong'); bad('Nie ta nuta – posłuchaj jeszcze raz i zacznij od początku'); pos = 0; tg.textContent = mel.map(() => '•').join(' '); } });
  }
  function scale() {
    opts.innerHTML = `<label>Tonika <select id="o1">${PCN.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select></label>
     <label>Skala <select id="o2">${Object.keys(SCALES).map(k => `<option>${k}</option>`).join('')}</select></label>
     <label>Ręka <select id="o3"><option value="r">Prawa</option><option value="l">Lewa</option></select></label>
     <label>Oktawy <select id="o4"><option>1</option><option>2</option></select></label>`;
    let seq = [], pos = 0, fing = [];
    const FR = { r: [1,2,3,1,2,3,4,5], l: [5,4,3,2,1,3,2,1] };
    const nx = () => { const r = +$('#o1').value, iv = SCALES[$('#o2').value], oc = +$('#o4').value, h = $('#o3').value, base = (h === 'r' ? 60 : 48) + r;
      const up = []; for (let o = 0; o < oc; o++) iv.forEach(i => up.push(base + o * 12 + i)); up.push(base + oc * 12);
      seq = up.concat(up.slice(0, -1).reverse()); pos = 0;
      fing = iv.length === 7 && oc === 1 ? FR[h].concat(FR[h].slice(0, -1).reverse()) : [];
      range(seq); draw(); fb.textContent = fing.length ? 'Palcowanie: ' + fing.join('-') : 'Palcowanie dobieraj tak, by kciuk nie grał czarnych klawiszy.'; fb.className = 'fb'; };
    const draw = () => { P.staff(svg, seq.map((m, i) => ({ notes: [m], dur: 1, cls: i < pos ? 'ok' : '' })), { cur: pos, clef: seq[0] < 58 ? 'bass' : 'treble', window: 10 }); tg.textContent = pos < seq.length ? P.name(seq[pos]) + (fing[pos] ? ` (palec ${fing[pos]})` : '') : '✓'; P.KB.cls('hint', pos < seq.length ? [seq[pos]] : []); P.KB.cls('sc', new Set(seq)); };
    btns.innerHTML = '<button class="btn alt" id="dm">▶ Posłuchaj</button>'; $('#dm').onclick = () => { const t = P.now(); seq.forEach((m, i) => P.voice(m, t + i * 0.3, 0.3)); };
    opts.onchange = nx; nx();
    listen((t, m) => { if (t !== 'down' || pos >= seq.length) return; if (m === seq[pos]) { pos++; draw(); if (pos === seq.length) { ok('Gama zagrana!'); setTimeout(() => { pos = 0; draw(); }, 1200); } } else { P.KB.flash(m, 'wrong'); bad(`To ${P.name(m)}`); } });
  }
  function chord() {
    svg.style.display = 'none'; range([48, 72]);
    opts.innerHTML = `<label>Rodzaj <select id="o1"><option value="0">Dur (białe toniki)</option><option value="1">Dur i moll</option><option value="2">Wszystkie tonacje dur/moll</option><option value="3">+ septymowe</option><option value="4">Rozszerzone: 9, sus, add9, dim7, m7b5</option></select></label><label><input type="checkbox" id="o2"> Podpowiedź na klawiszach</label>`;
    let cur;
    const nx = () => { const lv = +$('#o1').value, roots = lv < 2 ? ['C','D','E','F','G','A','B'] : ['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
      const types = [[''], ['', 'm'], ['', 'm'], ['', 'm', '7', 'maj7', 'm7'], ['m7', 'maj7', '7', 'm9', 'maj9', '9', 'add9', 'sus2', 'sus4', '7sus4', 'dim7', 'm7b5', '6', 'm6']][lv]; let c; do c = rand(roots) + rand(types); while (c === cur); cur = c;
      tg.textContent = plChord(cur); P.KB.cls('hint', $('#o2').checked ? P.chord(cur, 60) : []);
      btns.innerHTML = '<button class="btn alt" id="dm">▶ Jak brzmi?</button><button class="btn alt" id="sk">Pokaż dźwięki</button>';
      $('#dm').onclick = () => P.chord(cur, 60).forEach(m => P.voice(m, null, 1.2)); $('#sk').onclick = () => { P.KB.cls('hint', P.chord(cur, 60)); fb.className = 'fb'; fb.textContent = P.chord(cur, 60).map(m => P.name(m, false)).join(' – '); }; };
    opts.onchange = nx; nx();
    listen(t => { if (t !== 'down') return; const need = needPcs(cur, true), have = new Set([...P.held].map(x => x % 12));
      if (need.every(x => have.has(x))) { ok(`${plChord(cur)} = ${P.chord(cur, 60).map(m => P.name(m, false)).join(' ')}`); setTimeout(nx, 700); } });
  }
  function rhythm() {
    svg.style.display = 'none'; defRange();
    const PAT = [[1,1,1,1],[2,2],[1,1,2],[2,1,1],[.5,.5,1,1,1],[1,.5,.5,2],[1.5,.5,2],[.5,.5,.5,.5,1,1],[.75,.25,1,.75,.25,1],[1,.5,.5,.5,.5,1],[.5,1,.5,2]];
    const SYM = d => ({ 4: '𝅝', 2: '𝅗𝅥', 1: '♩', .5: '♪', 1.5: '♩.', .75: '♪.', .25: '𝅘𝅥𝅯' }[d] || '♩');
    opts.innerHTML = `<label>Tempo <select id="o1"><option>60</option><option selected>80</option><option>100</option></select></label>`;
    let pat, t0, taps = [], live = false;
    btns.innerHTML = '<button class="btn y" id="go">▶ Start (1 takt odliczania)</button><button class="btn alt" id="nw">Nowy rytm</button>';
    const nx = () => { pat = rand(PAT); tg.textContent = pat.map(SYM).join(' '); fb.className = 'fb'; fb.textContent = 'Naciśnij Start, odczekaj 4 kliknięcia i stukaj dowolnym klawiszem.'; };
    $('#nw').onclick = nx; nx();
    $('#go').onclick = () => { const bpm = +$('#o1').value, sec = 60 / bpm, c = P.ac(); t0 = c.currentTime + 0.2 + 4 * sec; taps = []; live = true;
      for (let b = 0; b < 8; b++) P.click(c.currentTime + 0.2 + b * sec, b % 4 === 0);
      setTimeout(() => { live = false; const exp = []; let t = 0; pat.forEach(d => { exp.push(t); t += d; });
        const err = exp.map(e => { const near = taps.reduce((a, x) => Math.abs(x - e) < Math.abs(a - e) ? x : a, 99); return Math.abs(near - e); });
        const hits = err.filter(x => x < 0.2).length, extra = Math.max(0, taps.length - exp.length);
        if (hits === exp.length && !extra) ok(`Świetnie! Średnie odchylenie ${Math.round(err.reduce((a, b) => a + b, 0) / err.length * sec * 1000)} ms`); else bad(`Trafione ${hits}/${exp.length}${extra ? `, za dużo uderzeń: ${extra}` : ''}. Licz na głos: „raz-i dwa-i…”`); }, (0.2 + 8.5 * sec) * 1000); };
    listen((t, m) => { if (t !== 'down' || !live) return; taps.push((P.now() - t0) / (60 / +$('#o1').value)); });
  }
}

// ---------- FREESTYLE ----------
const STYLES = {
 pop:{n:'Pop (I–V–vi–IV)',prog:['I','V','vi','IV'],bpm:96,ts:4},
 ballada:{n:'Ballada (vi–IV–I–V)',prog:['vi','IV','I','V'],bpm:72,ts:4},
 blues:{n:'Blues 12-taktowy',prog:['I7','I7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7'],bpm:100,ts:4,scale:'bluesowa'},
 boogie:{n:'Boogie-woogie',prog:['I7','I7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7'],bpm:130,ts:4,scale:'bluesowa'},
 jazz:{n:'Jazz ii–V–I',prog:['ii7','V7','Imaj7','Imaj7'],bpm:110,ts:4},
 walc:{n:'Walc (I–IV–V–I)',prog:['I','IV','V7','I'],bpm:140,ts:3},
 moll:{n:'Smutny moll (i–VI–III–VII)',prog:['vi','IV','I','V'],bpm:84,ts:4,scale:'pentatonika moll',minor:true},
 epic:{n:'Filmowy (vi–IV–I–V wolno)',prog:['vi','vi','IV','IV','I','I','V','V'],bpm:66,ts:4,minor:true},
 trap:{n:'Trap (moll, i–VI–III–VII)',prog:['vi','IV','I','V'],bpm:140,ts:4,scale:'moll harmoniczna',minor:true},
 drill:{n:'Mroczny trap (i–i–VI–V, harm. moll)',prog:['vi','vi','IV','III7'],bpm:142,ts:4,scale:'moll harmoniczna',minor:true},
 lofi:{n:'Lo-fi (ii9–V9–Imaj9–vi9)',prog:['ii9','V9','Imaj9','vi9'],bpm:80,ts:4,scale:'dur'},
 neosoul:{n:'Neo-soul (IVmaj7–iii7–ii9–V13)',prog:['IVmaj7','iii7','ii9','V13'],bpm:86,ts:4,scale:'dur'},
};
const DEG = { III7: [4, '7'], ii9: [2, 'm9'], V9: [7, '9'], Imaj9: [0, 'maj9'], vi9: [9, 'm9'], IVmaj7: [5, 'maj7'], iii7: [4, 'm7'], V13: [7, '13'], I: [0, ''], ii: [2, 'm'], iii: [4, 'm'], IV: [5, ''], V: [7, ''], vi: [9, 'm'], I7: [0, '7'], IV7: [5, '7'], V7: [7, '7'], ii7: [2, 'm7'], Imaj7: [0, 'maj7'] };
const IDEAS = [
 'Zagraj tylko jedną nutę (tonikę) – ale w ciekawym rytmie. Rytm robi muzykę!',
 'Wymyśl motyw z 3 nut i powtórz go 4 razy, za każdym razem zmieniając jedną nutę.',
 'Pytanie i odpowiedź: 2 takty kończ na „niepewnej” nucie (5. stopień), 2 takty na tonice.',
 'Na „raz” każdego taktu graj nutę z bieżącego akordu (podświetlenie mocniejsze).',
 'Zrób pauzę na cały takt. Cisza też jest muzyką.',
 'Graj tylko po czarnych klawiszach (w trybie bluesa w C lub w tonacji F#).',
 'Zacznij nisko i powoli „wspinaj się” melodią do góry przez 8 taktów.',
 'Graj w oktawach: ta sama melodia kciukiem i piątym palcem.',
 'Lewa ręka: sam bas na „raz”. Prawa: ósemki ze skali.',
 'Zagraj melodię znanego utworu (np. Oda do radości) w rytmie podkładu.',
 'Ozdobnik: przed nutą docelową zagraj szybko nutę półton niżej.',
 'Powtarzaj jedną frazę coraz głośniej i szybciej – zbuduj napięcie.',
];
function viewFree(el) {
  el.innerHTML = `<h2>Freestyle</h2><p class="muted">Wybierz styl i tonację, włącz podkład i graj. Żółte klawisze to bezpieczna skala, mocniej podświetlone – dźwięki bieżącego akordu. Na nie najlepiej trafiać na „raz”.</p>
  <div class="split"><div class="panel">
   <div class="row"><label>Styl <select id="fs">${Object.entries(STYLES).map(([k, s]) => `<option value="${k}">${s.n}</option>`).join('')}</select></label>
   <label>Tonacja <select id="fk">${PCN.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select></label></div>
   <div class="row" style="margin-top:10px"><label>Skala <select id="fsc">${Object.keys(SCALES).map(k => `<option>${k}</option>`).join('')}</select></label>
   <label>Tempo <input type="range" id="ft" min="50" max="180" value="96"> <span id="ftv"></span></label></div>
   <div class="row" style="margin-top:10px"><label><input type="checkbox" id="fd" checked> Perkusja</label><label><input type="checkbox" id="fb" checked> Bas</label><label><input type="checkbox" id="fc" checked> Akordy</label></div>
   <div class="row" style="margin-top:14px"><button class="btn y" id="fgo">▶ Podkład</button><button class="btn alt" id="frec">● Nagrywaj</button><button class="btn alt" id="fpl" disabled>▶ Odsłuchaj nagranie</button><button class="btn alt" id="fcr">Gra w echo</button></div>
  </div>
  <div class="panel" style="text-align:center"><small class="muted">Teraz gra akord</small><div class="big" id="fch">–</div><div class="chips" id="fprog" style="justify-content:center"></div>
   <p id="fidea" style="margin-top:16px;font-weight:600"></p><button class="btn alt" id="fnext">Inny pomysł</button><p class="fb" id="ffb"></p></div></div>
  <h3>Ściągawka improwizatora</h3>
  <div class="grid">
   <div class="panel" style="margin:0"><b>Bezpieczne nuty</b><p class="muted">Pentatonika (5 dźwięków) prawie nigdy nie brzmi źle. Pełna skala daje więcej koloru, ale 4. i 7. stopień rozwiązuj krokiem.</p></div>
   <div class="panel" style="margin:0"><b>Lewa ręka</b><p class="muted">Gdy podkład ma wyłączone akordy – graj je sam: bas na „raz”, akord na „dwa” i „cztery”.</p></div>
   <div class="panel" style="margin:0"><b>Frazowanie</b><p class="muted">Fraza = zdanie. 2 takty grasz, 2 takty słuchasz. Kończ frazy na dźwiękach akordu.</p></div>
   <div class="panel" style="margin:0"><b>Blues</b><p class="muted">Przesuwaj palcem z E♭ na E (blue note) – to „bluesowy” jęk. Powtarzaj krótkie riffy.</p></div>
  </div>`;
  let style = STYLES.pop, key = 0, timer = null, next = 0, step = 0, rec = [], recOn = false, recT0 = 0, voices = [];
  const scaleSet = () => { const iv = SCALES[$('#fsc').value], s = new Set(); for (let m = 21; m < 109; m++) if (iv.includes((m - key + 120) % 12)) s.add(m); return s; };
  const chordOf = (d) => { const [o, t] = DEG[d]; return PCN[(key + o) % 12].replace('H', 'B') + t; };
  const showProg = (cur = -1) => { $('#fprog').innerHTML = style.prog.map((d, i) => `<span class="chip ${i === cur ? 'on' : ''}">${plChord(chordOf(d))}</span>`).join(''); };
  const hl = (sym) => { P.KB.cls('sc', scaleSet()); const pcs = sym ? P.chord(sym).map(x => x % 12) : []; P.KB.cls('root', new Set([...Array(88).keys()].map(i => i + 21).filter(m => pcs.includes(m % 12)))); };
  const applyStyle = () => { const k = $('#fs').value; style = STYLES[k]; key = +$('#fk').value; if (style.minor && !$('#fk').dataset.touched) { /* moll: tonacja względna */ }
    $('#fsc').value = style.scale || (style.minor ? 'pentatonika moll' : 'pentatonika dur'); $('#ft').value = style.bpm; $('#ftv').textContent = style.bpm + ' BPM'; if (style.minor) key = key; showProg(); hl(null); };
  // w stylach molowych skala liczona od vi stopnia
  const scaleRootFix = () => { if (style.minor) { const iv = SCALES[$('#fsc').value]; return iv; } };
  $('#fs').onchange = applyStyle; $('#fk').onchange = () => { $('#fk').dataset.touched = 1; key = +$('#fk').value; showProg(); hl(null); };
  $('#fsc').onchange = () => hl(null); $('#ft').oninput = () => $('#ftv').textContent = $('#ft').value + ' BPM';
  applyStyle(); range([48, 84]);
  // w moll: skala od szóstego stopnia tonacji durowej (np. C → a-moll)
  const realScale = () => { const iv = SCALES[$('#fsc').value], root = style.minor ? (key + 9) % 12 : key, s = new Set(); for (let m = 21; m < 109; m++) if (iv.includes((m - root + 120) % 12)) s.add(m); return s; };
  const hl2 = sym => { P.KB.cls('sc', realScale()); const pcs = sym ? P.chord(sym).map(x => x % 12) : []; P.KB.cls('root', new Set([...Array(88).keys()].map(i => i + 21).filter(m => pcs.includes(m % 12) && realScale().has(m) || pcs.includes(m % 12)))); };
  hl2(null); $('#fsc').onchange = () => hl2(null); $('#fs').onchange = () => { applyStyle(); hl2(null); };
  // planowanie podkładu
  function bar(t, sym, ts, sec, k) {
    const ch = P.chord(sym, 48), root = ch[0] - 12, d = $('#fd').checked, b = $('#fb').checked, c = $('#fc').checked;
    const v = (m, tt, du, ve) => voices.push(P.voice(m, tt, du, ve));
    if (k === 'boogie') { if (b) [0, 4, 7, 9, 10, 9, 7, 4].forEach((o, i) => v(root + o, t + i * sec / 2, sec / 2 * .9, .55)); if (c) [1.5, 3.5].forEach(x => ch.slice(1).forEach(m => v(m + 12, t + x * sec, sec * .4, .3))); }
    else if (k === 'walc') { if (b) v(root, t, sec * .9, .55); if (c) [1, 2].forEach(x => ch.forEach(m => v(m, t + x * sec, sec * .6, .28))); }
    else if (k === 'ballada' || k === 'epic') { if (b) v(root, t, sec * ts * .95, .5); if (c) [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => v([ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0] + 12, ch[2]][i], t + i * sec / 2, sec, .26)); }
    else if (k === 'trap' || k === 'drill') { // 808 + pad + hi-hat z rolkami
      if (b) { v(root - 12 >= 24 ? root - 12 : root, t, sec * 1.4, .8); v(root - 12 >= 24 ? root - 12 : root, t + 2.5 * sec, sec * 1.2, .7); }
      if (c) ch.forEach(m => v(m + 12, t, sec * ts * .95, .16));
      if (d) { for (let i = 0; i < 16; i++) { const tt = t + i * sec / 4; if (i === 14 || i === 15) { P.drum(tt, 'h'); P.drum(tt + sec / 12, 'h'); P.drum(tt + sec / 6, 'h'); } else if (i % 2 === 0 || k === 'drill') P.drum(tt, 'h'); }
        P.drum(t, 'k'); P.drum(t + 2.5 * sec, 'k'); P.drum(t + 2 * sec, 's'); if (k === 'drill') P.drum(t + 3.5 * sec, 's'); }
      return; }
    else if (k === 'lofi' || k === 'neosoul') { // swing, akordy 9 na offbeat
      const sw = sec * (k === 'lofi' ? .6 : .55);
      if (b) { v(root, t, sec * 1.4, .5); v(root, t + sec * 2 + sw, sec * .9, .45); }
      if (c) [[0, 1.4], [1 + sw / sec, .5], [2 + sw / sec, 1.2]].forEach(([x, du]) => ch.forEach(m => v(m, t + x * sec, du * sec, .2)));
      if (d) { for (let i = 0; i < ts; i++) { P.drum(t + i * sec, 'h'); P.drum(t + i * sec + sw, 'h'); } P.drum(t, 'k'); P.drum(t + 2 * sec + sw, 'k'); P.drum(t + sec, 's'); P.drum(t + 3 * sec, 's'); }
      return; }
    else if (k === 'jazz') { if (b) [0, 1, 2, 3].forEach(i => v(root + [0, 4, 7, 9][i] - (i === 3 ? 0 : 0), t + i * sec, sec * .9, .5)); if (c) [[0, .6], [1.5, .4], [3, .4]].forEach(([x, du]) => ch.slice(1).concat(ch[0] + 12).forEach(m => v(m, t + x * sec, du * sec, .25))); }
    else if (k === 'blues') { if (b) [0, 7, 9, 7].forEach((o, i) => { v(root + o, t + i * sec, sec * .6, .5); v(root + o, t + (i + 2 / 3) * sec, sec * .3, .35); }); if (c) [0, 2].forEach(x => ch.forEach(m => v(m, t + (x + 1) * sec, sec * .5, .25))); }
    else { if (b) [0, 2.5, 3].forEach((x, i) => v(root + (i === 2 ? 12 : 0), t + x * sec, sec * .5, .5)); if (c) [0, 1, 2, 3].forEach(x => ch.forEach(m => v(m, t + x * sec, sec * .45, .22))); }
    if (d) for (let i = 0; i < ts * 2; i++) { const tt = t + i * sec / 2; if (k === 'walc') { if (i === 0) P.drum(tt, 'k'); if (i === 2 || i === 4) P.drum(tt, 'h'); continue; }
      P.drum(tt, 'h'); if (i % 4 === 0) P.drum(tt, 'k'); if (i % 4 === 2) P.drum(tt, 's'); if (k === 'pop' && i === 5) P.drum(tt, 'k'); }
  }
  const startB = () => { const c = P.ac(); next = c.currentTime + 0.15; step = 0; const k = $('#fs').value;
    timer = setInterval(() => { const sec = 60 / +$('#ft').value, ts = style.ts;
      while (next < c.currentTime + 0.25) { const i = step % style.prog.length, sym = chordOf(style.prog[i]); bar(next, sym, ts, sec, k);
        const when = next; setTimeout(() => { $('#fch').textContent = plChord(sym); showProg(i); hl2(sym); }, Math.max(0, (when - c.currentTime) * 1000));
        next += ts * sec; step++; } voices = voices.filter(v => v.end > c.currentTime); }, 50);
    $('#fgo').textContent = '■ Stop podkładu'; };
  const stopB = () => { clearInterval(timer); timer = null; voices.forEach(v => P.release(v)); voices = []; $('#fgo').textContent = '▶ Podkład'; $('#fch').textContent = '–'; showProg(); hl2(null); };
  $('#fgo').onclick = () => timer ? stopB() : startB();
  addClean(stopB);
  // pomysły
  let ii = Math.floor(Math.random() * IDEAS.length); const idea = () => $('#fidea').textContent = IDEAS[ii++ % IDEAS.length]; idea(); $('#fnext').onclick = idea;
  // nagrywanie
  listen((t, m, v) => { if (recOn) rec.push([P.now() - recT0, t, m, v]); });
  $('#frec').onclick = () => { if (!recOn) { rec = []; recOn = true; recT0 = P.now(); $('#frec').textContent = '■ Zakończ nagrywanie'; $('#ffb').textContent = 'Nagrywam…'; }
    else { recOn = false; $('#frec').textContent = '● Nagrywaj'; $('#fpl').disabled = !rec.length; $('#ffb').textContent = `Nagrano ${rec.filter(r => r[1] === 'down').length} nut.`; } };
  $('#fpl').onclick = () => { const t0 = P.now() + 0.1, open = new Map();
    rec.forEach(([t, ty, m, v]) => { if (ty === 'down') open.set(m, [t, v]); else if (open.has(m)) { const [s, ve] = open.get(m); P.voice(m, t0 + s, t - s, ve); open.delete(m); } });
    open.forEach(([s, ve], m) => P.voice(m, t0 + s, 0.5, ve)); };
  addClean(() => { recOn = false; });
  // gra w echo: aplikacja gra 1 takt frazy ze skali, Ty odpowiadasz
  $('#fcr').onclick = () => { const sc = [...realScale()].filter(m => m >= 60 && m <= 76), sec = 60 / +$('#ft').value; let cur = sc[Math.floor(sc.length / 3)]; const t = P.now() + 0.1, ph = [];
    [0, .5, 1, 2, 2.5, 3].forEach(x => { if (Math.random() < .25) return; cur = sc[Math.max(0, Math.min(sc.length - 1, sc.indexOf(cur) + rand([-2, -1, 1, 2])))]; ph.push(cur); P.voice(cur, t + x * sec, sec * .45, .8); });
    $('#ffb').textContent = 'Teraz Ty: powtórz frazę lub odpowiedz własną! (' + ph.map(m => P.name(m, false)).join(' ') + ')'; };
}

// ---------- nawigacja ----------
const VIEWS = { start: viewStart, lekcje: viewLessons, cwiczenia: viewEx, utwory: viewSongs, freestyle: viewFree };
function go(v, arg) { const h = '#' + v + (arg != null ? '-' + arg : ''); if (location.hash !== h) location.hash = h; else route(); }
function route() {
  leave(); const h = location.hash.slice(1); let [v, ...rest] = h.split('-'); const arg = rest.length ? rest.join('-') : null;
  if (!VIEWS[v]) v = 'start';
  document.querySelectorAll('#nav button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === v));
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== 'v-' + v);
  VIEWS[v]($('#v-' + v), arg); scrollTo(0, 0);
}
$('#nav').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };
$('#oct').onchange = () => route();
$('#lbl').onchange = e => P.KB.setLabel(e.target.value);
$('#vol').oninput = e => P.setVol(+e.target.value);
addEventListener('hashchange', route);
P.KB.init(); route();
