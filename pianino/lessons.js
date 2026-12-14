// Lekcje teorii i techniki. task: seq = zagraj po kolei, chords = zagraj akordy (dźwięki naraz, dowolna oktawa), any = dowolne nuty z listy klas
const LESSONS = [
{t:'Postawa i palce',d:'Jak siedzieć, jak trzymać dłonie, numeracja palców.',b:`
<p>Usiądź na przedniej połowie krzesła, tak by łokcie były mniej więcej na wysokości klawiatury. Plecy proste, ramiona luźne. Stopy płasko na podłodze.</p>
<p>Dłoń układaj tak, jakbyś trzymał w niej małą piłkę: palce lekko zaokrąglone, grasz <b>opuszkami</b>, nadgarstek nie opada poniżej klawiszy.</p>
<p><b>Numeracja palców</b> (taka sama w obu rękach): 1 – kciuk, 2 – wskazujący, 3 – środkowy, 4 – serdeczny, 5 – mały. W nutach te cyfry nad nutami to podpowiedź palcowania.</p>
<p>Zadanie: połóż kciuk prawej ręki na środkowym C (C4 – pierwsze C na lewo od dwóch czarnych klawiszy pośrodku) i zagraj je 4 razy.</p>`,task:{type:'seq',notes:'C4 C4 C4 C4'}},
{t:'Mapa klawiatury',d:'Białe i czarne klawisze, grupy po 2 i 3.',b:`
<p>Czarne klawisze tworzą powtarzające się grupy: <b>dwa</b> i <b>trzy</b>. To nasze punkty orientacyjne.</p>
<ul><li><b>C</b> leży zawsze tuż na lewo od grupy dwóch czarnych klawiszy.</li><li><b>F</b> leży tuż na lewo od grupy trzech czarnych klawiszy.</li></ul>
<p>Układ 12 klawiszy (7 białych + 5 czarnych) powtarza się w całej klawiaturze. Taki odcinek od C do kolejnego C to <b>oktawa</b>.</p>
<p>Zadanie: znajdź i zagraj trzy różne C, od najniższego do najwyższego.</p>`,task:{type:'seq',notes:'C3 C4 C5'}},
{t:'Nazwy nut',d:'C D E F G A B – nazwy angielskie.',b:`
<p>Białe klawisze nazywamy literami: <b>C D E F G A B</b>, a potem znów C. W solmizacji: do re mi fa sol la si.</p>
<p>W tej aplikacji używamy <b>nazw angielskich</b>, takich jak w większości kursów, aplikacji i tabów w internecie. Warto wiedzieć, że w polskich szkołach muzycznych biały klawisz B nazywa się „H”, a „B” oznacza tam czarny klawisz między A i B (u nas: B♭ albo A♯). Jeśli trafisz na polskie nuty, pamiętaj o tej różnicy.</p>
<p>Zadanie: zagraj po kolei wszystkie białe klawisze od C4 do C5, mówiąc nazwy na głos.</p>`,task:{type:'seq',notes:'C4 D4 E4 F4 G4 A4 B4 C5'}},
{t:'Pięciolinia i klucz wiolinowy',d:'Jak czytać nuty prawej ręki.',b:`
<p>Nuty zapisujemy na <b>pięciolinii</b>: pięciu liniach i czterech polach między nimi. Im wyżej nuta, tym wyższy dźwięk.</p>
<p><b>Klucz wiolinowy</b> (𝄞) zaczyna się na drugiej linii od dołu – to dźwięk G4. Stąd reszta:</p>
<ul><li>Linie od dołu: <b>E G B D F</b> („Every Good Boy Does Fine”).</li><li>Pola od dołu: <b>F A C E</b>.</li><li>Środkowe C4 leży na dodanej linii pod pięciolinią.</li></ul>
<p>Zadanie: zagraj nuty pokazane na pięciolinii poniżej. Ćwiczenie „Czytanie nut” w zakładce Ćwiczenia trenuje to dalej.</p>`,task:{type:'seq',notes:'E4 G4 B4 D5 F5',staff:true}},
{t:'Rytm i metrum',d:'Cała nuta, półnuta, ćwierćnuta, ósemka, pauzy.',b:`
<p>Długość dźwięku liczymy w <b>uderzeniach</b> (miarach). W metrum 4/4 takt ma 4 ćwierćnuty.</p>
<ul><li>Cała nuta (pusta główka bez laski) – 4 uderzenia.</li><li>Półnuta (pusta z laską) – 2 uderzenia.</li><li>Ćwierćnuta (pełna z laską) – 1 uderzenie.</li><li>Ósemka (z chorągiewką) – pół uderzenia, liczymy „raz-i, dwa-i”.</li><li>Kropka przy nucie wydłuża ją o połowę (półnuta z kropką = 3).</li></ul>
<p>Metrum 3/4 (walc) ma 3 uderzenia w takcie, 6/8 – dwa kołyszące uderzenia po trzy ósemki.</p>
<p>Zadanie: włącz metronom (przycisk poniżej) i zagraj C4 na każde uderzenie przez dwa takty, licząc głośno „raz, dwa, trzy, cztery”.</p>`,task:{type:'seq',notes:'C4 C4 C4 C4 C4 C4 C4 C4',metro:true}},
{t:'Pozycja pięciu palców',d:'Pierwsze melodie bez patrzenia na ręce.',b:`
<p>Postaw prawą rękę tak: 1 na C, 2 na D, 3 na E, 4 na F, 5 na G. Każdy palec ma „swój” klawisz – nie musisz przesuwać dłoni.</p>
<p>Lewa ręka: 5 na C3, 4 na D3, 3 na E3, 2 na F3, 1 (kciuk) na G3.</p>
<p>Wszystkie utwory z poziomu 1 mieszczą się prawie w tej pozycji. Staraj się patrzeć na ekran, nie na dłonie.</p>
<p>Zadanie: zagraj w górę i w dół.</p>`,task:{type:'seq',notes:'C4 D4 E4 F4 G4 F4 E4 D4 C4'}},
{t:'Półtony, krzyżyki i bemole',d:'Czarne klawisze i ich nazwy.',b:`
<p>Odległość między sąsiednimi klawiszami (białym i czarnym albo E–F, B–C) to <b>półton</b>. Dwa półtony to <b>cały ton</b>.</p>
<ul><li><b>Krzyżyk ♯</b> podwyższa nutę o półton: C♯, F♯.</li><li><b>Bemol ♭</b> obniża o półton: E♭, B♭.</li><li>C♯ i D♭ to ten sam klawisz (enharmonia).</li><li><b>Kasownik ♮</b> odwołuje znak.</li></ul>
<p>Zadanie: zagraj C♯4, E♭4 (= D♯4), F♯4 i B♭4 (= A♯4).</p>`,task:{type:'seq',notes:'C#4 D#4 F#4 A#4'}},
{t:'Gama C-dur i przekładanie kciuka',d:'Jak zagrać więcej niż 5 nut płynnie.',b:`
<p><b>Gama</b> to 8 kolejnych dźwięków tonacji. Gama durowa ma układ tonów: <b>cały, cały, pół, cały, cały, cały, pół</b>.</p>
<p>Palcowanie prawej ręki w górę: <b>1-2-3</b>, kciuk przechodzi pod palcem 3 na F, potem <b>1-2-3-4-5</b>. W dół: 5-4-3-2-1, palec 3 przechodzi nad kciukiem na E.</p>
<p>Lewa ręka w górę: 5-4-3-2-1, palec 3 nad kciukiem, 3-2-1.</p>
<p>Zadanie: gama C-dur w górę i w dół, równo jak metronom.</p>`,task:{type:'seq',notes:'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4',metro:true}},
{t:'Klucz basowy i lewa ręka',d:'Nuty niskie, czyli partia lewej ręki.',b:`
<p><b>Klucz basowy</b> (𝄢) zaznacza kropkami czwartą linię – to F3. Lewa ręka zwykle gra z tego klucza.</p>
<ul><li>Linie od dołu: <b>G B D F A</b> („Good Boys Do Fine Always”).</li><li>Pola od dołu: <b>A C E G</b>.</li><li>Środkowe C4 jest na dodanej linii nad pięciolinią basową.</li></ul>
<p>Zadanie: zagraj lewą ręką C3 D3 E3 F3 G3 i z powrotem.</p>`,task:{type:'seq',notes:'C3 D3 E3 F3 G3 F3 E3 D3 C3',staff:'bass'}},
{t:'Interwały',d:'Odległości między dźwiękami – podstawa słuchu.',b:`
<p><b>Interwał</b> to odległość między dwoma dźwiękami. Licz białe klawisze włącznie z oboma krańcami:</p>
<ul><li>C–D sekunda, C–E <b>tercja</b>, C–F kwarta, C–G <b>kwinta</b>, C–A seksta, C–B septyma, C–C <b>oktawa</b>.</li><li>Tercja wielka (C–E, 4 półtony) brzmi jasno, tercja mała (C–E♭, 3 półtony) – smutno.</li></ul>
<p>W ćwiczeniu „Słuch” rozpoznajesz interwały na ucho – to ogromna pomoc przy grze ze słuchu i improwizacji.</p>
<p>Zadanie: zagraj od C4 tercję, kwintę i oktawę (C–E, C–G, C–C).</p>`,task:{type:'seq',notes:'C4 E4 C4 G4 C4 C5'}},
{t:'Akordy: dur i moll',d:'Trójdźwięk – trzy nuty naraz.',b:`
<p><b>Trójdźwięk</b> budujemy z co drugiego białego klawisza: pryma, tercja, kwinta (palce 1-3-5).</p>
<ul><li><b>Dur</b> (wesoły): tercja wielka + mała. C-dur = C E G.</li><li><b>Moll</b> (smutny): tercja mała + wielka. a-moll = A C E. c-moll = C E♭ G.</li></ul>
<p>Oznaczenia: C = C-dur, Cm lub c = c-moll, Am = a-moll.</p>
<p>Zadanie: zagraj akordy naraz: C, potem Am, potem Cm. Trzymaj wszystkie trzy klawisze jednocześnie.</p>`,task:{type:'chords',chords:['C','Am','Cm']}},
{t:'Cztery akordy, tysiąc piosenek',d:'C – G – Am – F i funkcje harmoniczne.',b:`
<p>W tonacji C-dur najważniejsze akordy to: <b>C</b> (I, tonika – „dom”), <b>F</b> (IV, subdominanta – „wyjście”), <b>G</b> (V, dominanta – „napięcie”, chce wrócić do C) i <b>Am</b> (vi – smutny krewny C).</p>
<p>Progresja <b>C – G – Am – F</b> (I–V–vi–IV) to podstawa ogromnej liczby piosenek pop. Inne popularne: C–Am–F–G, Am–F–C–G.</p>
<p>Wygodne przejścia (bez skakania): C = C E G, G = B D G, Am = A C E, F = A C F (przewroty – następna lekcja).</p>
<p>Zadanie: zagraj po kolei akordy C, G, Am, F.</p>`,task:{type:'chords',chords:['C','G','Am','F']}},
{t:'Przewroty akordów',d:'Płynne przejścia między akordami.',b:`
<p>Te same trzy dźwięki można ułożyć w innej kolejności – to <b>przewroty</b>:</p>
<ul><li>Postać zasadnicza: C E G.</li><li>I przewrót: E G C (najniższa tercja).</li><li>II przewrót: G C E (najniższa kwinta).</li></ul>
<p>Dzięki przewrotom ręka przesuwa się minimalnie: C (C E G) → F (C F A) → G (B D G) → C (C E G). To brzmi profesjonalnie i jest łatwiejsze!</p>
<p>Zadanie: zagraj C, F, G, C w dowolnych przewrotach.</p>`,task:{type:'chords',chords:['C','F','G','C']}},
{t:'Akompaniament lewej ręki',d:'Bas, akord, arpeggio – jak „podłożyć” piosenkę.',b:`
<p>Najprostsze sposoby grania akordu lewą ręką:</p>
<ul><li><b>Blok</b>: cały akord na „raz”, trzymany przez takt.</li><li><b>Bas + akord</b> („um-pa”): na „raz” sam podstawowy dźwięk nisko, na „dwa” akord.</li><li><b>Walc</b> (3/4): bas – akord – akord.</li><li><b>Arpeggio</b>: dźwięki akordu jeden po drugim, np. C–G–E–G.</li><li><b>Oktawy</b>: sam podstawowy dźwięk w oktawie – mocno i rockowo.</li></ul>
<p>W zakładce Utwory przy poziomie 2+ włącz „Akompaniament lewej ręki”, a we Freestyle wybierz styl podkładu.</p>
<p>Zadanie: zagraj lewą ręką arpeggio C3 G3 E4 G3, potem F2 C3 A3 C3.</p>`,task:{type:'seq',notes:'C3 G3 E4 G3 F2 C3 A3 C3'}},
{t:'Tonacje i znaki przykluczowe',d:'Koło kwintowe, gamy G, F, D i molowe.',b:`
<p>Znaki przy kluczu mówią, w jakiej <b>tonacji</b> jest utwór. Każda kolejna tonacja w kole kwintowym dodaje jeden znak:</p>
<ul><li>G-dur – F♯. D-dur – F♯ C♯. A-dur – F♯ C♯ G♯.</li><li>F-dur – B♭. B♭-dur – B♭ E♭.</li><li>Każda tonacja durowa ma <b>równoległą molową</b> z tymi samymi znakami, zaczynającą się tercję małą niżej: C-dur ↔ a-moll, G-dur ↔ e-moll.</li></ul>
<p>Gama molowa naturalna: A B C D E F G A. Harmoniczna podwyższa 7. stopień: …F <b>G♯</b> A.</p>
<p>Zadanie: zagraj gamę G-dur.</p>`,task:{type:'seq',notes:'G4 A4 B4 C5 D5 E5 F#5 G5'}},
{t:'Dynamika, artykulacja i pedał',d:'Jak grać muzycznie, a nie tylko poprawnie.',b:`
<ul><li><b>Dynamika</b>: <i>p</i> (piano, cicho), <i>mf</i> (średnio), <i>f</i> (forte, głośno), crescendo (coraz głośniej), diminuendo (coraz ciszej). Na prawdziwym pianinie zależy od szybkości uderzenia.</li>
<li><b>Legato</b> – dźwięki połączone, palec puszcza klawisz dopiero gdy następny gra. <b>Staccato</b> (kropka nad nutą) – krótko, z odbiciem.</li>
<li><b>Pedał prawy</b> (sustain) przedłuża dźwięki. Zasada: naciśnij pedał <i>tuż po</i> zagraniu nowego akordu, puść i wciśnij ponownie przy zmianie harmonii.</li>
<li><b>Frazowanie</b> – śpiewaj melodię w głowie, oddychaj na końcu fraz.</li></ul>
<p>Zadanie: zagraj C-D-E-F-G legato (płynnie), a potem te same nuty staccato.</p>`,task:{type:'seq',notes:'C4 D4 E4 F4 G4 C4 D4 E4 F4 G4'}},
{t:'Akordy septymowe',d:'Brzmienie jazzu, bluesa i soulu.',b:`
<p>Dodając do trójdźwięku jeszcze jedną tercję, dostajemy <b>czterodźwięk</b>:</p>
<ul><li><b>G7</b> (dominantowy): G B D F – mocne napięcie, idealne przed C.</li><li><b>Cmaj7</b>: C E G B – miękki, „marzycielski”.</li><li><b>Dm7</b>: D F A C – łagodny moll.</li></ul>
<p>Progresja <b>Dm7 – G7 – Cmaj7</b> (ii–V–I) to podstawa jazzu.</p>
<p>Zadanie: zagraj Dm7, G7, Cmaj7.</p>`,task:{type:'chords',chords:['Dm7','G7','Cmaj7']}},
{t:'Skala pentatoniczna i bluesowa',d:'Najbezpieczniejsze skale do improwizacji.',b:`
<p><b>Pentatonika</b> ma 5 dźwięków i nie zawiera półtonów, dlatego prawie każda kombinacja brzmi dobrze.</p>
<ul><li>C-dur pentatonika: C D E G A.</li><li>a-moll pentatonika: A C D E G (te same dźwięki!).</li><li>Same <b>czarne klawisze</b> to pentatonika F♯/G♭.</li><li><b>Skala bluesowa</b> C: C E♭ F F♯ G B♭ – z „brudną” nutą F♯ (blue note).</li></ul>
<p>Zadanie: zagraj skalę bluesową C w górę.</p>`,task:{type:'seq',notes:'C4 D#4 F4 F#4 G4 A#4 C5'}},
{t:'Pierwsza improwizacja',d:'Motyw, pytanie i odpowiedź, rytm.',b:`
<p>Freestyle to nie losowe klawisze – to <b>opowiadanie historii dźwiękami</b>. Kilka zasad:</p>
<ol><li><b>Zacznij od rytmu.</b> Zagraj jedną nutę w ciekawym rytmie. Rytm jest ważniejszy niż wysokość.</li><li><b>Motyw:</b> wymyśl krótką frazę (3–5 nut) i powtarzaj ją, zmieniając trochę: wyżej, niżej, inny rytm.</li><li><b>Pytanie – odpowiedź:</b> fraza kończąca się „w powietrzu” (na G lub D), potem fraza kończąca się na C.</li><li><b>Mniej znaczy więcej:</b> rób pauzy. Słuchaj podkładu.</li><li><b>Akordowe nuty na mocną część:</b> na „raz” graj nutę z bieżącego akordu, między – co chcesz ze skali.</li><li><b>Lewa ręka trzyma groove</b>, prawa śpiewa.</li></ol>
<p>Przejdź do zakładki <b>Freestyle</b>: włącz podkład, a podświetlone klawisze pokażą bezpieczną skalę i dźwięki bieżącego akordu.</p>
<p>Zadanie: zagraj dowolne 12 nut ze skali pentatonicznej C (C D E G A).</p>`,task:{type:'any',pcs:[0,2,4,7,9],count:12}},
{t:'Jak ćwiczyć, żeby robić postępy',d:'Plan sesji i nawyki.',b:`
<ul><li><b>Codziennie 20–30 minut</b> daje więcej niż 3 godziny raz w tygodniu.</li><li>Plan sesji: 5 min rozgrzewki (gamy, pięć palców) → 5 min czytania nut → 10–15 min utworu → 5 min freestyle.</li><li><b>Wolno = szybko.</b> Ćwicz w tempie, w którym nie robisz błędów (suwak tempa w Utworach), potem przyspieszaj o 5–10%.</li><li>Trudny fragment ćwicz osobno: najpierw każda ręka oddzielnie, potem razem.</li><li>Nagrywaj się (przycisk nagrywania we Freestyle) i słuchaj z dystansu.</li><li>Ucz się utworów, które lubisz – motywacja jest najważniejsza.</li></ul>
<p>Gratulacje – znasz już wszystkie podstawy! Dalej: kolejne poziomy utworów i codzienny freestyle.</p>`,task:null},
];

// Plan nauki: tygodnie -> co robić
const PATH = [
{w:'Tydzień 1',t:'Pierwsze dźwięki',x:'Lekcje 1–3, ćwiczenie „Znajdź klawisz”, utwory 1–5 z poziomu 1.'},
{w:'Tydzień 2',t:'Czytanie nut',x:'Lekcje 4–6, „Czytanie nut” (klucz wiolinowy), reszta poziomu 1.'},
{w:'Tydzień 3–4',t:'Gamy i obie ręce',x:'Lekcje 7–9, ćwiczenia „Gamy” i „Rytm”, poziom 2 z akompaniamentem.'},
{w:'Tydzień 5–6',t:'Akordy',x:'Lekcje 10–13, „Akordy” i „Słuch”, poziom 3, pierwsze proste podkłady we Freestyle.'},
{w:'Tydzień 7–9',t:'Tonacje i muzykalność',x:'Lekcje 14–15, gamy w nowych tonacjach, poziom 4 (najpierw tempo 60%).'},
{w:'Tydzień 10–12',t:'Jazz, blues i freestyle',x:'Lekcje 16–18, codziennie 10 min Freestyle (blues, pop, ballada), poziom 5.'},
{w:'Dalej',t:'Własny styl',x:'Graj ulubione piosenki ze słuchu: znajdź tonację, akordy I–IV–V–vi, improwizuj melodię.'},
];
