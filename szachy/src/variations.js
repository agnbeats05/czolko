// Warianty – różne odpowiedzi przeciwnika. Każdy wariant to pełna linia od pierwszego ruchu.
// Komentarze dopisujemy tylko do nowych ruchów: wspólne ruchy biorą komentarz z linii głównej.
// Zasada: w tej samej pozycji Ty grasz zawsze ten sam ruch – zmienia się tylko przeciwnik.
window.VARIATIONS = {
  // ───────────── BIAŁE ─────────────
  wloska: [
    { name: 'Obrona dwóch skoczków (3…Nf6)', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 {Czarne atakują e4 zamiast rozwijać gońca.} d3 {Spokojnie bronimy e4. (4.Ng5 jest ostrzejsze, ale wymaga dużo teorii.)} Bc5 c3 {Po kolejności ruchów jesteśmy w tej samej pozycji co w linii głównej!} d6 O-O O-O Re1 a6 Bb3' },
    { name: 'Obrona węgierska (3…Be7)', moves: 'e4 e5 Nf3 Nc6 Bc4 Be7 {Pasywny goniec – czarne boją się ataku na f7.} d4 {Przeciw biernej grze od razu zajmujemy centrum.} d6 Nc3 Nf6 h3 {Odbieramy czarnym pole g4.} O-O O-O exd4 Nxd4 {Mamy więcej przestrzeni i swobodną grę.}' },
    { name: 'Wolniejsze 4…d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 {Czarne najpierw bronią e5.} d3 Nf6 {Transpozycja do linii głównej.} O-O O-O Re1 a6 Bb3' },
    { name: 'Obrona Philidora (2…d6)', moves: 'e4 e5 Nf3 d6 {Czarne bronią e5 pionkiem – solidnie, ale pasywnie.} d4 {Przeciw Philidorowi od razu uderzamy w centrum.} exd4 Nxd4 {Mamy pionka w centrum, a czarne mniej miejsca.} Nf6 Nc3 Be7 Bc4 {Goniec i tak trafia na c4!} O-O O-O' }
  ],
  hiszpanska: [
    { name: 'Obrona berlińska (3…Nf6)', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 {„Berliński mur” – ulubiona obrona arcymistrzów.} O-O {Nie bronimy e4 – roszada.} Nxe4 d4 {Odzyskamy pionka; otwieramy grę.} Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 {Słynna „końcówka berlińska”: czarne mają dwa gońce, białe lepsze pionki.}' },
    { name: 'Wariant otwarty (5…Nxe4)', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 {Czarne biorą pionka e4 – wariant otwarty.} d4 {Odpowiadamy uderzeniem w centrum.} b5 Bb3 d5 dxe5 Be6 c3 {Spokojne wzmocnienie; plan Nbd2 i Bc2.}' },
    { name: 'Obrona Steinitza (4…d6)', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 {Czarne mocno bronią e5.} c3 {Przygotowujemy d4 i miejsce dla gońca.} Bd7 d4 Nf6 O-O Be7 Re1 O-O' },
    { name: 'Obrona klasyczna (3…Bc5)', moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5 {Aktywny goniec, ale łatwo go zaatakować.} O-O Nd4 Nxd4 Bxd4 c3 {Zyskujemy tempo atakując gońca.} Bb6 d4 {Mamy idealne centrum.} c6 Ba4 d6' }
  ],
  szkocka: [
    { name: 'Wariant Mieses (4…Nf6)', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 {Czarne atakują e4.} Nxc6 {Wymiana psuje czarnym pionki.} bxc6 e5 {Przepędzamy skoczka z f6.} Qe7 Qe2 {Wiążemy pionka e5 obroną.} Nd5 c4 Ba6 b3 {Bronimy c4 i przygotowujemy Bb2.}' },
    { name: 'Wariant Steinitza (4…Qh4)', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 {Agresywny hetman atakuje e4.} Nc3 {Rozwój z obroną e4.} Bb4 Be2 Qxe4 {Czarne biorą pionka…} Nb5 {…ale my grozimy Nxc7+ i mamy wielką przewagę w rozwoju.} Bxc3+ bxc3 Kd8 O-O' },
    { name: 'Wymiana 4…Nxd4', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 {Czarne wymieniają skoczki.} Qxd4 {Hetman w centrum – ale uważaj na ataki.} d6 Nc3 Nf6 Bg5 Be7 O-O-O {Długa roszada i atak!} O-O' },
    { name: 'Obrona 3…d6', moves: 'e4 e5 Nf3 Nc6 d4 d6 {Czarne nie biorą na d4.} Bb5 {Jak w partii hiszpańskiej – wiążemy skoczka.} Bd7 Nc3 Nf6 O-O Be7 Re1 exd4 Nxd4' }
  ],
  'gambit-hetmanski': [
    { name: 'Gambit hetmański przyjęty (2…dxc4)', moves: 'd4 d5 c4 dxc4 {Czarne przyjmują gambit.} e3 {Otwieramy gońca – pionka c4 odzyskamy.} Nf6 Bxc4 {Pionek odzyskany.} e6 Nf3 c5 O-O a6 a4 {Nie pozwalamy na b5.} Nc6 Qe2 cxd4 Rd1 {Wieża naciska na linię d.}' },
    { name: 'Obrona słowiańska (2…c6)', moves: 'd4 d5 c4 c6 {Czarne bronią d5 pionkiem c.} Nf3 Nf6 Nc3 dxc4 a4 {Nie pozwalamy na b5.} Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2' },
    { name: 'Obrona Tarrascha (3…c5)', moves: 'd4 d5 c4 e6 Nc3 c5 {Czarne kontratakują centrum.} cxd5 exd5 {Czarne dostaną izolowanego pionka d5.} Nf3 Nc6 g3 {Goniec z g2 będzie atakował d5.} Nf6 Bg2 Be7 O-O O-O' },
    { name: 'Kontrgambit Albina (2…e5)', moves: 'd4 d5 c4 e5 {Ostry kontrgambit!} dxe5 d4 {Pionek d4 jest groźny – uważaj na pułapkę Bb4+ i dxe3.} Nf3 {Najlepiej: rozwój i atak na d4.} Nc6 g3 Be6 Nbd2 Qd7 Bg2 {Pionek przewagi i bezpieczny król.}' },
    { name: 'Obrona Czigorina (2…Nc6)', moves: 'd4 d5 c4 Nc6 {Nietypowe – skoczek blokuje pionka c.} Nf3 Bg4 cxd5 Bxf3 gxf3 {Mamy parę gońców w zamian za strukturę.} Qxd5 e3 e5 Nc3 Bb4 Bd2' }
  ],
  londynski: [
    { name: 'Przeciw królewsko-indyjskiej (1…Nf6, …g6)', moves: 'd4 Nf6 Bf4 {Ten sam system przeciw wszystkiemu.} g6 e3 Bg7 Nf3 O-O Be2 {Przeciw fianchetto goniec stoi skromniej na e2.} d6 h3 {Miejsce dla gońca na h2 i ochrona przed Ng4/Nh5.} Nbd7 O-O' },
    { name: 'Agresywne 2…c5 i …Qb6', moves: 'd4 d5 Bf4 c5 {Czarne od razu atakują d4.} e3 Nc6 c3 Qb6 {Atak na b2!} Qb3 {Bronimy b2 i proponujemy wymianę.} c4 Qc2 Bf5 Qc1 {Hetman cofa się, ale b2 jest bezpieczny.}' },
    { name: 'Lustrzane 2…Bf5', moves: 'd4 d5 Bf4 Bf5 {Czarne grają „londyńczyka” lustrzanie.} e3 e6 c4 {Przeciw Bf5 atakujemy b7 przez c4 i Qb3.} c6 Nc3 Nd7 Qb3 Qb6 c5 {Zyskujemy przestrzeń.} Qxb3 axb3' },
    { name: 'Wczesne …Bd6', moves: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 {Czarne chcą wymienić gońce.} Bg3 {Nie wymieniamy – po hxg3 otworzyłaby nam się linia h.} O-O Bd3 c5 c3 Nc6 Nbd2' }
  ],
  angielska: [
    { name: 'Wariant symetryczny (1…c5)', moves: 'c4 c5 {Czarne odpowiadają symetrycznie.} Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 {Przełamujemy symetrię uderzeniem w centrum.} cxd4 Nxd4' },
    { name: 'Układ królewsko-indyjski (1…Nf6, …g6)', moves: 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O e4 {Zajmujemy centrum, nie wypuszczając skoczka na e4.} d6 Nge2 {Skoczek na e2 nie zasłania gońca g2.} e5 O-O c6 d3' },
    { name: 'Przejście do gambitu hetmańskiego (1…e6)', moves: 'c4 e6 Nc3 d5 d4 {Wchodzimy w gambit hetmański!} Nf6 Bg5 Be7 e3 O-O Nf3' },
    { name: 'Wczesne 2…Bb4', moves: 'c4 e5 Nc3 Bb4 {Czarne chcą wymienić gońca na skoczka.} g3 Bxc3 bxc3 {Mamy parę gońców i otwartą linię b.} Nc6 Bg2 d6 d3 Nge7 Rb1' }
  ],
  'gambit-krolewski': [
    { name: 'Gambit Kieseritzky’ego (3…g5)', moves: 'e4 e5 f4 exf4 Nf3 g5 {Czarne bronią pionka f4.} h4 {Podważamy łańcuch pionków.} g4 Ne5 {Skoczek na e5 atakuje g4 i f7.} Nf6 d4 d6 Nd3 Nxe4 Bxf4 {Odzyskujemy pionka i mamy aktywne figury.}' },
    { name: 'Gambit odrzucony (2…Bc5)', moves: 'e4 e5 f4 Bc5 {Goniec blokuje nam roszadę po przekątnej a7–g1.} Nf3 d6 c3 {Przygotowujemy d4, by odciąć gońca.} Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 {Mamy wielkie centrum.}' },
    { name: 'Kontrgambit Falkbeera (2…d5)', moves: 'e4 e5 f4 d5 {Kontratak w centrum.} exd5 e4 {Pionek e4 krępuje nasze figury.} d3 {Od razu go podważamy.} Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 {Wiążemy skoczka e4 z królem.}' }
  ],
  wiedenska: [
    { name: 'Spokojne 2…Nc6', moves: 'e4 e5 Nc3 Nc6 {Symetryczny rozwój.} Bc4 {Goniec celuje w f7.} Nf6 d3 Bb4 Nf3 d6 O-O Bxc3 bxc3 {Mamy parę gońców i silne centrum.}' },
    { name: 'Wczesne 2…Bc5', moves: 'e4 e5 Nc3 Bc5 {Goniec celuje w f2.} Nf3 d6 Na4 {Atakujemy gońca, by zdobyć parę gońców.} Bb6 Nxb6 axb6 d4' },
    { name: 'Gambit przyjęty (3…exf4)', moves: 'e4 e5 Nc3 Nf6 f4 exf4 {Czarne biorą pionka.} e5 {Przepędzamy skoczka z f6!} Ng8 Nf3 d6 d4 dxe5 Qe2 {Wiążemy pionka e5 z królem.} Be7 dxe5' }
  ],
  katalonska: [
    { name: 'Zamknięta katalońska (6…Nbd7)', moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 {Czarne nie biorą na c4 – solidna struktura.} Qc2 c6 Nbd2 b6 e4 {Uderzenie w centrum – nasz główny plan.}' },
    { name: 'Szach 4…Bb4+', moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ {Czarne wymuszają zasłonę.} Bd2 Be7 {Goniec się cofa – nasz Bd2 stoi gorzej niż na c1, ale to drobiazg.} Nf3 O-O O-O' },
    { name: 'Wczesne 4…dxc4', moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 {Czarne biorą pionka od razu.} Qa4+ {Szach i odzyskanie pionka.} Nbd7 Qxc4 a6 Qc2 c5 Nf3' }
  ],
  reti: [
    { name: 'Przeciw królewsko-indyjskiej (1…Nf6, …g6)', moves: 'Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d3 d6 e4 e5 Nc3' },
    { name: 'Przeciw 2…c6 i …Bg4', moves: 'Nf3 d5 g3 c6 Bg2 Bg4 {Goniec aktywny, ale atakuje tylko skoczka.} O-O Nd7 d3 e5 Nbd2 Ngf6 e4 {Typowe uderzenie w centrum.}' },
    { name: 'Przeciw sycylijskiemu układowi (1…c5)', moves: 'Nf3 c5 g3 Nc6 Bg2 g6 O-O Bg7 d3 e6 e4 Nge7 c3 {Przygotowujemy d4.}' }
  ],

  // ───────────── CZARNE ─────────────
  najdorf: [
    { name: 'Atak 6.Bg5', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 {Białe wiążą skoczka i szykują f4.} e6 {Przeciw Bg5 gramy e6, nie e5.} f4 Be7 Qf3 Qc7 {Hetman kontroluje e5 i linię c.} O-O-O Nbd7' },
    { name: 'Klasyczne 6.Be2', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 {Spokojny wariant.} e5 Nb3 Be7 O-O O-O Be3 Be6' },
    { name: 'Atak Fischera 6.Bc4', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 {Goniec celuje w e6 i f7.} e6 {Zamykamy przekątną.} Bb3 b5 {Zajmujemy przestrzeń i grozimy b4.} O-O Be7 Qf3 Qc7' },
    { name: 'Wariant Alapina (2.c3)', moves: 'e4 c5 c3 {Białe chcą zbudować centrum d4.} Nf6 {Atakujemy e4.} e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 {Podważamy centrum.}' },
    { name: 'Wariant moskiewski (3.Bb5+)', moves: 'e4 c5 Nf3 d6 Bb5+ {Szach unikający teorii.} Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 d4 {Zwykła gra – mamy wygodną pozycję.}' }
  ],
  francuska: [
    { name: 'Wariant zaawansowany (3.e5)', moves: 'e4 e6 d4 d5 e5 {Białe zamykają centrum.} c5 {Natychmiast atakujemy łańcuch!} c3 Nc6 Nf3 Qb6 {Nacisk na d4 i b2.} a3 c4 {Zamykamy skrzydło hetmańskie i zyskujemy przestrzeń.} Nbd2 Na5' },
    { name: 'Wariant wymienny (3.exd5)', moves: 'e4 e6 d4 d5 exd5 exd5 {Symetria – nasz goniec c8 jest wolny!} Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5 Bg4' },
    { name: 'Wariant Tarrascha (3.Nd2)', moves: 'e4 e6 d4 d5 Nd2 {Skoczek nie da się związać Bb4.} Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6 {Atakujemy czubek łańcucha.}' },
    { name: 'Wariant Steinitza (4.e5)', moves: 'e4 e6 d4 d5 Nc3 Nf6 e5 {Od razu przepędzamy skoczka.} Nfd7 f4 c5 Nf3 Nc6 Be3 cxd4 Nxd4 Bc5 {Wymiana z korzyścią – atakujemy skoczka d4.}' }
  ],
  'caro-kann': [
    { name: 'Wariant zaawansowany (3.e5)', moves: 'e4 c6 d4 d5 e5 {Białe zamykają centrum.} Bf5 {Goniec wychodzi przed e6 – to cała idea Caro-Kann.} Nf3 e6 Be2 c5 {Atakujemy podstawę łańcucha.} Be3 Nd7 O-O Ne7' },
    { name: 'Wariant wymienny (3.exd5)', moves: 'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 {Aktywny goniec przed e6.} Qb3 Qd7 {Bronimy b7.}' },
    { name: 'Atak Panowa (4.c4)', moves: 'e4 c6 d4 d5 exd5 cxd5 c4 {Białe atakują d5 – pozycja z izolowanym pionkiem.} Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6' },
    { name: 'Wariant dwóch skoczków (2.Nc3, 3.Nf3)', moves: 'e4 c6 Nc3 d5 Nf3 Bg4 {Goniec wiąże skoczka.} h3 Bxf3 Qxf3 e6 {Solidnie – mocny punkt d5.} d3 Nf6 Be2 Nbd7 O-O' }
  ],
  skandynawska: [
    { name: 'Hetman wraca 3.d4', moves: 'e4 d5 exd5 Qxd5 d4 {Białe nie atakują hetmana od razu.} Nf6 Nf3 Bf5 {Goniec wychodzi aktywnie.} Be2 e6 O-O c6 c4 Qd8 {Hetman wraca do domu.} Nc3 Nbd7' },
    { name: 'Wariant 3.Nf3', moves: 'e4 d5 exd5 Qxd5 Nf3 Nf6 d4 Bf5 {Transpozycja do wariantu 3.d4.} Be2 e6 O-O c6 c4 Qd8 Nc3 Nbd7' },
    { name: 'Unik 2.e5', moves: 'e4 d5 e5 {Białe nie biorą – pozycja jak w obronie francuskiej.} Bf5 {Goniec wychodzi przed e6.} d4 e6 Nf3 c5 c3 Nc6' }
  ],
  'dwoch-skoczkow': [
    { name: 'Spokojne 4.d3', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 {Białe grają cichą partię włoską.} Be7 {Solidny rozwój.} O-O O-O Re1 d6 a4' },
    { name: 'Atak 4.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 {Białe otwierają centrum.} exd4 O-O Nxe4 {Bierzemy pionka.} Re1 d5 {Oddajemy figurę na chwilę – odzyskamy ją.} Bxd5 Qxd5 Nc3 Qa5 Nxe4 Be6 {Wszystko w porządku – czarne są dobrze rozwinięte.}' },
    { name: 'Sztuczka z widełkami (4.Nc3)', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 {Sztuczka z widełkami!} Nxe4 d5 {Widełki: atakujemy gońca i skoczka.} Bd3 dxe4 Bxe4 Bd6 {Odzyskaliśmy figurę, mamy świetne centrum.}' },
    { name: 'Partia hiszpańska – obrona berlińska', moves: 'e4 e5 Nf3 Nc6 Bb5 {Białe grają partię hiszpańską.} Nf6 {Obrona berlińska.} O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 {Końcówka berlińska – bardzo solidna dla czarnych.}' },
    { name: 'Partia szkocka (3.d4)', moves: 'e4 e5 Nf3 Nc6 d4 {Białe grają partię szkocką.} exd4 Nxd4 Nf6 {Atakujemy e4.} Nxc6 bxc6 e5 Qe7 {Wiążemy pionka e5.} Qe2 Nd5 c4 Ba6' },
    { name: 'Partia czterech skoczków (3.Nc3)', moves: 'e4 e5 Nf3 Nc6 Nc3 {Symetryczny rozwój.} Nf6 d4 exd4 Nxd4 Bb4 {Wiążemy skoczka c3.} Nxc6 bxc6 Bd3 d5' }
  ],
  'krolewsko-indyjska': [
    { name: 'Wariant Sämischa (5.f3)', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 {Białe budują mur pionków.} O-O Be3 e5 d5 Nh5 {Skoczek przygotowuje f5.} Qd2 f5' },
    { name: 'Atak czterech pionków (5.f4)', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 {Najbardziej agresywne – cztery pionki w centrum.} O-O Nf3 c5 {Atakujemy centrum od razu.} d5 e6 Be2 exd5 cxd5' },
    { name: 'Wariant fianchetto (3.Nf3, g3)', moves: 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4' },
    { name: 'System londyński (2.Bf4)', moves: 'd4 Nf6 Bf4 {Białe grają system londyński.} g6 e3 Bg7 Nf3 O-O Be2 d6 h3 Nbd7 O-O' },
    { name: 'Wariant Petrosjana (7.d5)', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 {Białe zamykają centrum od razu.} a5 {Hamujemy b4.} Bg5 h6 Bh4 Na6 {Skoczek przez a6 na c5.}' }
  ],
  slowianska: [
    { name: 'Wariant wymienny (3.cxd5)', moves: 'd4 d5 c4 c6 cxd5 {Symetryczna struktura.} cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 {Symetria – i solidna pozycja.} Nf3 e6' },
    { name: 'Spokojne 4.e3', moves: 'd4 d5 c4 c6 Nf3 Nf6 e3 {Białe bronią c4 pionkiem.} Bf5 {Goniec wychodzi, zanim zamkniemy go e6.} Nc3 e6 Nh4 {Białe polują na gońca.} Bg6 Nxg6 hxg6 {Otwarta linia h – dobra dla naszej wieży.}' },
    { name: 'Ostre 6.Ne5', moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 {Białe chcą odzyskać c4 skoczkiem.} e6 f3 c5 {Kontratak w centrum!} e4 Bg6' },
    { name: 'System londyński (2.Bf4)', moves: 'd4 d5 Bf4 {Białe grają system londyński.} c5 {Najlepiej od razu zaatakować d4.} e3 Nc6 c3 Qb6 {Atak na b2.} Qb3 c4 Qc2 Bf5 {Wypychamy hetmana z przekątnej b1–h7.} Qc1' }
  ],
  nimzoindyjska: [
    { name: 'Wariant klasyczny (4.Qc2)', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 {Białe nie chcą zdublowanych pionków.} O-O a3 Bxc3+ Qxc3 d5 Nf3 dxc4 Qxc4 b6 {Goniec pójdzie na a6 lub b7.}' },
    { name: 'Wariant Leningradzki (4.Bg5)', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 {Związanie skoczka.} h6 Bh4 c5 d5 d6 e3 Bxc3+ bxc3 e5 {Zamykamy pozycję – białe mają słabe pionki.}' },
    { name: 'Wariant Sämischa (4.f3)', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 f3 {Białe chcą zagrać e4.} d5 {Nie pozwalamy.} a3 Bxc3+ bxc3 c5 cxd5 exd5 e3 O-O' },
    { name: 'Obrona hetmańsko-indyjska (3.Nf3)', moves: 'd4 Nf6 c4 e6 Nf3 {Białe unikają Bb4.} b6 {Fianchetto hetmańskie.} g3 Ba6 {Atakujemy c4.} b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5' },
    { name: 'Partia katalońska (3.g3)', moves: 'd4 Nf6 c4 e6 g3 {Białe grają partię katalońską.} d5 Bg2 Be7 Nf3 O-O O-O dxc4 {Bierzemy pionka.} Qc2 a6 Qxc4 b5 Qc2 Bb7 {Goniec na długiej przekątnej.}' }
  ],
  grunfeld: [
    { name: 'System rosyjski (5.Qb3)', moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 {Hetman atakuje d5.} dxc4 Qxc4 O-O e4 Na6 {Skoczek przez a6 na b4 lub c5.}' },
    { name: 'Wariant 4.Bf4', moves: 'd4 Nf6 c4 g6 Nc3 d5 Bf4 {Spokojny rozwój gońca.} Bg7 e3 c5 {Atakujemy d4.} dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Nf3 Qxc5' },
    { name: 'Klasyczny wariant wymienny (7.Bc4)', moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 {Goniec na c4 zamiast Nf3.} c5 Ne2 Nc6 Be3 O-O {Ciągły nacisk na d4.}' },
    { name: 'Anty-Grünfeld (3.f3)', moves: 'd4 Nf6 c4 g6 f3 {Białe chcą e4 bez wpuszczania Grünfelda.} d5 cxd5 Nxd5 e4 Nb6 Nc3 Bg7 Be3 O-O' }
  ],
  holenderska: [
    { name: 'Z 2.c4 i Nc3', moves: 'd4 f5 c4 Nf6 Nc3 e6 Nf3 d5 {Kamienny mur – jak w linii głównej.} e3 c6 Bd3 Bd6 O-O O-O' },
    { name: 'Gambit Stauntona (2.e4)', moves: 'd4 f5 e4 {Ostry gambit!} fxe4 Nc3 Nf6 Bg5 Nc6 {Szybki rozwój.} d5 Ne5 Qd4 Nf7 {Skoczek broni h6 i e5.} Bxf6 exf6 Nxe4' },
    { name: 'Z 2.Nc3 i Bg5', moves: 'd4 f5 Nc3 Nf6 Bg5 {Białe atakują skoczka – pole e4.} d5 {Kontrolujemy e4.} Bxf6 exf6 e3 c6 Bd3 g6' },
    { name: 'System londyński (2.Bf4)', moves: 'd4 f5 Bf4 Nf6 e3 e6 Nf3 d5 c4 c6 Nc3 Bd6 {Proponujemy wymianę gońców.} Bxd6 Qxd6' }
  ]
};
