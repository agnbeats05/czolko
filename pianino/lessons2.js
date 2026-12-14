// Lekcje zaawansowane – dla osób, które już grają (np. producentów, którzy chcą swobodnie grać i improwizować)
LESSONS.push(
{adv:true,t:'Akordy rozszerzone: 9, 11, 13, sus, add9',d:'Kolory akordów z R&B, lo-fi, neo-soulu i muzyki filmowej.',b:`
<p>Każdy kolejny „piętrowy” dźwięk to następna tercja nad septymą:</p>
<ul><li><b>9</b> = sekunda o oktawę wyżej (w C: D), <b>11</b> = kwarta (F), <b>13</b> = seksta (A).</li>
<li><b>Cmaj9</b> = C E G B D, <b>Dm9</b> = D F A C E, <b>G13</b> = G B F A E (kwintę i 11 zwykle się pomija).</li>
<li><b>add9</b> – trójdźwięk + 9, bez septymy (Cadd9 = C E G D): jasny, „popowy”.</li>
<li><b>sus2 / sus4</b> – tercję zastępuje sekunda lub kwarta: brzmi otwarcie, nierozstrzygnięcie.</li></ul>
<p><b>Zasada grania:</b> w akordach z 5+ dźwiękami pomijaj kwintę, a często i prymę (gra ją bas lub lewa ręka). Liczą się <b>tercja i septyma</b> (decydują o charakterze) oraz rozszerzenia (dają kolor).</p>
<p>Zadanie: zagraj Dm9, G13 i Cmaj9 – możesz użyć obu rąk. Kwintę wolno pominąć.</p>`,task:{type:'chords',chords:['Dm9','G13','Cmaj9'],noFifth:true}},
{adv:true,t:'Voicingi: jak ułożyć akord, żeby brzmiał drogo',d:'Shell, rootless, drop-2, rozkład na dwie ręce.',b:`
<ul><li><b>Shell voicing</b> (lewa ręka): pryma + septyma albo pryma + tercja. Dm7 = D–C, G7 = G–F, Cmaj7 = C–B. Prawa ręka ma wtedy wolną drogę na melodię.</li>
<li><b>Rootless</b> (bez prymy, gra ją bas): Dm9 = F A C E, G13 = F A B E, Cmaj9 = E G B D. Zauważ, że między nimi ruszają się tylko 1–2 dźwięki.</li>
<li><b>Drop-2</b>: weź akord w układzie ścisłym i opuść drugi od góry o oktawę – szerszy, „orkiestrowy” dźwięk.</li>
<li><b>Rozkład na dwie ręce</b>: lewa: pryma + kwinta lub pryma + septyma (nisko), prawa: tercja, septyma, 9 (wysoko). Unikaj tercji poniżej ok. C3 – robi się błoto.</li>
<li><b>Najwyższy dźwięk</b> akordu słychać najbardziej – układaj akordy tak, by górny głos tworzył melodię.</li></ul>
<p>W piano rollu to ta sama logika: zamiast „bloków” C–E–G rozłóż dźwięki na dwie oktawy.</p>
<p>Zadanie: zagraj rootless ii–V–I prawą ręką (F A C E → F A B E → E G B D).</p>`,task:{type:'seq',notes:'F4 A4 C5 E5 F4 A4 B4 E5 E4 G4 B4 D5'}},
{adv:true,t:'Skale modalne',d:'Dorycka, frygijska, lidyjska, miksolidyjska i inne – kolory skal.',b:`
<p>Tryby to gamy zaczynane od innego stopnia skali durowej. Każdy ma swój nastrój:</p>
<ul><li><b>Jońska</b> (= dur): C D E F G A B – jasna.</li>
<li><b>Dorycka</b>: D E F G A B C – moll z jasną sekstą (B). Funk, jazz, „Oye Como Va”-styl, lo-fi.</li>
<li><b>Frygijska</b>: E F G A B C D – moll z małą sekundą (F). Mroczna, hiszpańska, częsta w trapie i drillu.</li>
<li><b>Lidyjska</b>: F G A B C D E – dur z podwyższoną kwartą (B). Marzycielska, filmowa.</li>
<li><b>Miksolidyjska</b>: G A B C D E F – dur z małą septymą. Rock, blues, funk.</li>
<li><b>Eolska</b> (= moll naturalna): A B C D E F G.</li>
<li><b>Lokrycka</b>: B C D E F G A – niestabilna, rzadko używana jako tonacja.</li>
<li><b>Moll harmoniczna</b>: A B C D E F G# A – „orientalna”, bardzo popularna w trapie.</li></ul>
<p>Tip producenta: wybierając skalę w FL Studio (Scale highlighting), myśl kolorem trybu, a nie tylko „dur/moll”.</p>
<p>Zadanie: zagraj D dorycką w górę.</p>`,task:{type:'seq',notes:'D4 E4 F4 G4 A4 B4 C5 D5'}},
{adv:true,t:'Harmonia w hip-hopie, trapie i R&B',d:'Typowe progresje w molu i zapożyczone akordy.',b:`
<p>Najczęstsze progresje w molu (przykłady w c-moll):</p>
<ul><li><b>i – VI – III – VII</b>: Cm – Ab – Eb – Bb (epicko, „anthem”).</li>
<li><b>i – iv – v</b> / <b>i – iv – V</b>: Cm – Fm – Gm / G (z G – napięcie harmonicznego molu).</li>
<li><b>i – VI – iv – V</b>: Cm – Ab – Fm – G: dramatycznie, „kinowo”.</li>
<li><b>i – bII</b> (frygijsko): Cm – Db – mroczny, groźny klimat.</li>
<li><b>Pedał basowy</b>: bas stoi na C, a akordy na górze się zmieniają – buduje napięcie.</li></ul>
<p><b>Zapożyczenia (modal interchange)</b> w durze: w C-dur użyj akordów z c-moll – <b>Fm</b> (iv), <b>Ab</b> (bVI), <b>Bb</b> (bVII), <b>Eb</b> (bIII). Progresja C – Ab – Bb – C brzmi jak finał filmu; C – Fm – C to „gospelowe” westchnienie.</p>
<p>Zadanie: zagraj Cm – Ab – Eb – Bb.</p>`,task:{type:'chords',chords:['Cm','Ab','Eb','Bb']}},
{adv:true,t:'Dominanty wtrącone i substytut trytonowy',d:'Jak dodać napięcie i chromatykę.',b:`
<ul><li><b>Dominanta wtrącona</b>: przed dowolnym akordem możesz zagrać jego dominantę (akord 7 kwintę wyżej). Przed Dm zagraj A7, przed Am – E7, przed F – C7. Progresja C – A7 – Dm – G7 – C brzmi od razu „jazzowo”.</li>
<li><b>ii–V do dowolnego akordu</b>: przed F zagraj Gm7 – C7 – F.</li>
<li><b>Substytut trytonowy</b>: G7 możesz zastąpić Db7 (oba mają wspólne B i F). Dm7 – Db7 – Cmaj7: bas schodzi chromatycznie D – Db – C. Bardzo częste w neo-soulu.</li>
<li><b>Akord zmniejszony przejściowy</b>: C – C#dim7 – Dm – chromatycznie w basie.</li></ul>
<p>Zadanie: zagraj C – A7 – Dm7 – Db7 – Cmaj7.</p>`,task:{type:'chords',chords:['C','A7','Dm7','Db7','Cmaj7']}},
{adv:true,t:'Niezależność rąk',d:'Ostinato, synkopy i polirytmia między rękami.',b:`
<ol><li><b>Automatyzuj lewą rękę</b>: groove lewej ręki (bas w oktawach, boogie, arpeggio) ćwicz, aż zagrasz go, rozmawiając z kimś.</li>
<li><b>Dokładaj prawą stopniowo</b>: najpierw jedna nuta na „raz”, potem na każde uderzenie, potem rytm melodii.</li>
<li><b>Ćwicz „sklejki”</b>: zapisz (w głowie lub na kartce) siatkę szesnastek i zaznacz, która ręka gra kiedy – tak jak w piano rollu.</li>
<li><b>Polirytmia 3:2</b>: powiedz „nie-zgadzam-się” – sylaby „nie”, „zga”, „się” to triola, „nie” i „dzam” – ósemki. Ćwicz z utworem „Polirytmia 3 na 2”.</li>
<li><b>Metronom na 2 i 4</b>: ustaw kliknięcia tylko na „dwa” i „cztery” – wymusza swing i własny puls.</li></ol>
<p>Utwory poziomu 6 są ułożone tak, żeby lewa ręka grała stały groove, a prawa – coś niezależnego.</p>`,task:null},
{adv:true,t:'Gra ze słuchu i z piano rolla',d:'Jak przenieść to, co słyszysz i produkujesz, na klawiaturę.',b:`
<ul><li><b>Znajdź tonację</b>: zacznij od basu. Zagraj nutę, która „pasuje do wszystkiego” na końcu frazy – to zwykle tonika. Potem sprawdź, czy tercja jest wielka (dur), czy mała (moll).</li>
<li><b>Bas → akordy</b>: znając bas i tonację, próbuj akordów diatonicznych zbudowanych na tej nucie (w molu: i, iv, v, VI, III, VII).</li>
<li><b>Melodia</b>: śpiewaj, zanim zagrasz. Licz interwał od poprzedniej nuty (ćwiczenie „Słuch: interwały”).</li>
<li><b>Piano roll = klawiatura obrócona o 90°</b>: pionowa oś to klawisze, pozioma to czas. Szesnastka w FL (przy 4/4) to „:0.25” w tej aplikacji.</li>
<li><b>Feel</b>: w DAW kwantyzujesz, na żywo grasz z mikroprzesunięciami. Nagrywaj się we Freestyle i porównuj z metronomem.</li>
<li><b>Velocity</b>: na pianinie cyfrowym głośność zależy od siły uderzenia – ćwicz akcenty (mocny „raz”, cichsze „i”).</li></ul>
<p>Zadanie praktyczne: weź pętlę ze swojego projektu w FL, zagraj jej bas lewą ręką, a akordy prawą. Potem zaimprowizuj melodię we Freestyle w tej samej tonacji.</p>`,task:null},
{adv:true,t:'Zaawansowana improwizacja',d:'Nuty docelowe, opisywanie, rozwój motywu, przesunięcia rytmiczne.',b:`
<ul><li><b>Nuty docelowe</b>: zaplanuj, na jaką nutę akordu trafisz na „raz” następnego taktu (najlepiej tercja lub septyma), i dojdź do niej melodią.</li>
<li><b>Opisywanie (enclosure)</b>: zanim zagrasz nutę docelową, zagraj nutę nad nią i półton pod nią (np. dla E: F – D# – E).</li>
<li><b>Dźwięki przejściowe chromatyczne</b> na słabych częściach taktu brzmią „jazzowo”, na mocnych – fałszywie.</li>
<li><b>Rozwój motywu</b>: powtórz, przenieś wyżej/niżej, odwróć kierunek, zmień rytm, skróć, wydłuż. Dobre solo to jeden pomysł rozwijany przez wiele taktów.</li>
<li><b>Przesunięcie rytmiczne</b>: ten sam motyw zacznij o ósemkę później – nagle brzmi zupełnie inaczej.</li>
<li><b>Skala bluesowa + dur</b>: w bluesie mieszaj C bluesową (Eb, Gb, Bb) z C-dur (E, A) – „słodko-kwaśne” brzmienie.</li>
<li><b>Lewa ręka w improwizacji</b>: shell voicings na „raz” i „trzy”, albo stała figura (ostinato), albo dziesiątki (bas + tercja oktawę wyżej).</li></ul>
<p>Zadanie: zagraj 16 nut ze skali bluesowej C (C Eb F F# G Bb), wymyślając frazy z pauzami.</p>`,task:{type:'any',pcs:[0,3,5,6,7,10],count:16}},
{adv:true,t:'Reharmonizacja',d:'Ta sama melodia, nowe akordy.',b:`
<p>Każdą nutę melodii można zharmonizować na kilka sposobów, bo może być prymą, tercją, kwintą, septymą albo rozszerzeniem akordu. Melodia z nutą <b>C</b> może stać nad: C, Am, F, Dm7, Ab, Fm, D7sus4, Ebmaj7(13)…</p>
<ol><li>Zagraj prostą melodię (np. „Oda do radości”) z akordami C, G.</li><li>Zamień C na Am lub Cmaj7, G na Em7 lub G7sus4.</li><li>Dodaj dominanty wtrącone przed akordami docelowymi.</li><li>Użyj zapożyczonego Fm lub Ab w drugiej połowie.</li><li>Zastąp kadencję G7 – C przez Db7 – Cmaj9.</li></ol>
<p>Tak robi się „remiks” harmonii znanych melodii – ogromne źródło pomysłów do produkcji.</p>
<p>Zadanie: zharmonizuj nutę E na trzy sposoby – zagraj C, Am i Fmaj7 (każdy zawiera E).</p>`,task:{type:'chords',chords:['C','Am','Fmaj7']}},
);
PATH.splice(0, 0, {w:'Skrót',t:'Jeśli już grasz (jak Ty)',x:'Zaznacz podstawy jako ukończone (przycisk w Lekcjach), przejdź lekcje zaawansowane, ćwicz „Akordy rozszerzone”, „Progresje we wszystkich tonacjach” i „Czytanie fraz”, graj poziomy 4–6 i codziennie Freestyle (trap, lo-fi, neo-soul).'});
