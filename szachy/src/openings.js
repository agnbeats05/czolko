// Linie otwarć: ruchy w notacji SAN (angielskiej), komentarze w {nawiasach}.
// side: 'w' – grasz białymi, 'b' – grasz czarnymi.
window.OPENINGS = [
  // ───────────── BIAŁE ─────────────
  {
    id: 'wloska', side: 'w', name: 'Partia włoska', eco: 'C50–C54',
    desc: 'Klasyka dla początkujących i arcymistrzów. Białe szybko rozwijają figury, goniec z c4 celuje w słabe pole f7, a spokojne c3 i d3 przygotowują długą walkę.',
    ideas: ['Goniec na c4 naciska na f7 – najsłabszy punkt czarnych.', 'c3 przygotowuje d4 i daje gońcowi odwrót na b3/c2.', 'Szybka roszada, potem Re1 i manewr skoczka b1–d2–f1–g3.'],
    moves: 'e4 {Zajmujemy centrum i otwieramy drogę hetmanowi oraz gońcowi.} e5 Nf3 {Rozwijamy skoczka z atakiem na pionka e5.} Nc6 {Czarne bronią e5.} Bc4 {Goniec celuje w f7 – serce partii włoskiej.} Bc5 {Giuoco Piano – „cicha gra”. Czarne odpowiadają symetrycznie.} c3 {Przygotowujemy d4 i tworzymy schronienie dla gońca.} Nf6 d3 {Spokojny wariant: najpierw rozwój, centrum później.} d6 O-O {Król bezpieczny, wieża wchodzi do gry.} O-O Re1 {Wieża wspiera e4 i przyszłe d4.} a6 Bb3 {Cofamy gońca zawczasu, zanim czarne zagrają b5 lub Na5.}'
  },
  {
    id: 'hiszpanska', side: 'w', name: 'Partia hiszpańska (Ruy López)', eco: 'C60–C99',
    desc: 'Najbardziej szanowane otwarcie po 1.e4 e5. Goniec z b5 atakuje skoczka, który broni e5 – białe budują długotrwały nacisk na centrum.',
    ideas: ['Bb5 pośrednio atakuje e5 przez związanie obrońcy.', 'Po a6 i b5 goniec chowa się na b3 i dalej celuje w f7.', 'Plan c3 + d4 oraz manewr Nb1–d2–f1–g3.'],
    moves: 'e4 e5 Nf3 Nc6 Bb5 {Atakujemy obrońcę pionka e5.} a6 {Wariant Morphy’ego – czarne pytają gońca o zamiary.} Ba4 {Utrzymujemy nacisk na c6.} Nf6 O-O {Nie bronimy e4 – roszada jest ważniejsza.} Be7 Re1 {Teraz e4 jest broniony, a groźba Bxc6 i Nxe5 robi się realna.} b5 Bb3 d6 c3 {Przygotowujemy d4 i miejsce dla gońca na c2.} O-O h3 {Odbieramy czarnym pole g4 przed d4.}'
  },
  {
    id: 'szkocka', side: 'w', name: 'Partia szkocka', eco: 'C44–C45',
    desc: 'Białe od razu otwierają centrum ruchem 3.d4. Prosta, aktywna gra z dużą swobodą figur – ulubiona broń Kasparowa.',
    ideas: ['Natychmiastowe d4 usuwa pionka e5 z centrum.', 'Skoczek na d4 jest silny, ale trzeba go pilnować.', 'Szybki rozwój Be3, c3, Bc4 i roszada.'],
    moves: 'e4 e5 Nf3 Nc6 d4 {Od razu uderzamy w centrum.} exd4 Nxd4 {Odbieramy pionka – mamy przewagę w centrum.} Bc5 {Czarne atakują skoczka d4.} Be3 {Bronimy skoczka i rozwijamy gońca.} Qf6 {Czarne podwajają nacisk na d4.} c3 {Trzecia obrona d4.} Nge7 Bc4 {Aktywny goniec, celuje w f7.} O-O O-O'
  },
  {
    id: 'gambit-hetmanski', side: 'w', name: 'Gambit hetmański', eco: 'D06–D69',
    desc: 'Najpopularniejsze otwarcie z 1.d4. Pionek c4 „oferowany” w zamian za kontrolę centrum. To nie prawdziwy gambit – pionka zwykle łatwo odzyskać.',
    ideas: ['c4 podważa pionka d5 i walczy o centrum.', 'Związanie Bg5 utrudnia czarnym uwolnienie gry.', 'Rc1 i nacisk na linii c – typowy plan mniejszościowy.'],
    moves: 'd4 {Pionek d4 jest od razu broniony przez hetmana.} d5 c4 {Gambit hetmański – atakujemy centrum z boku.} e6 {Gambit odrzucony – czarne trzymają d5.} Nc3 {Dodatkowy nacisk na d5.} Nf6 Bg5 {Wiążemy skoczka, który broni d5.} Be7 e3 {Otwieramy drogę gońcowi f1.} O-O Nf3 Nbd7 Rc1 {Wieża na półotwartej linii c.} c6 Bd3 {Celujemy w króla na h7.}'
  },
  {
    id: 'londynski', side: 'w', name: 'System londyński', eco: 'D02 / A46',
    desc: 'Uniwersalny system: niemal zawsze ten sam układ figur – d4, Bf4, e3, Nf3, c3, Bd3. Idealny, gdy nie chcesz uczyć się dużo teorii.',
    ideas: ['Goniec wychodzi na f4 PRZED zagraniem e3.', 'Piramida pionków c3–d4–e3 jest bardzo solidna.', 'Ne5 i atak na królewskim skrzydle (Qf3, g4, h4).'],
    moves: 'd4 d5 Bf4 {Najpierw goniec – zanim zamkniemy go pionkiem e3.} Nf6 e3 e6 Nf3 c5 {Czarne atakują centrum.} c3 {Wzmacniamy d4 – piramida c3–d4–e3.} Nc6 Nbd2 {Skoczek wspiera e4 i Ne5.} Bd6 Bg3 {Nie wymieniamy gońców – cofamy się i zachowujemy strukturę.} O-O Bd3 {Goniec celuje w króla czarnych.}'
  },
  {
    id: 'angielska', side: 'w', name: 'Partia angielska', eco: 'A10–A39',
    desc: 'Białe walczą o pole d5 ze skrzydła. Elastyczne otwarcie pozycyjne – często przypomina „odwróconą obronę sycylijską”.',
    ideas: ['c4 kontroluje d5 bez wysuwania pionków centralnych.', 'Fianchetto g3 + Bg2 – goniec na długiej przekątnej.', 'Gra na skrzydle hetmańskim: Rb1, b4–b5.'],
    moves: 'c4 {Kontrolujemy pole d5 ze skrzydła.} e5 Nc3 Nf6 g3 {Przygotowujemy fianchetto.} d5 cxd5 {Wymieniamy skrzydłowego pionka na centralnego.} Nxd5 Bg2 {Goniec na długiej przekątnej atakuje skoczka d5.} Nb6 Nf3 {Atakujemy pionka e5.} Nc6 O-O Be7 d3 O-O'
  },
  {
    id: 'gambit-krolewski', side: 'w', name: 'Gambit królewski', eco: 'C30–C39',
    desc: 'Romantyczne, ostre otwarcie: białe poświęcają pionka f, by otworzyć linię f i opanować centrum. Świetne do nauki ataku.',
    ideas: ['f4 odciąga pionka e5 i daje białym centrum.', 'Linia f staje się otwarta dla wieży po roszadzie.', 'Szybki rozwój i atak na f7.'],
    moves: 'e4 e5 f4 {Gambit królewski! Oferujemy pionka.} exf4 {Gambit przyjęty.} Nf3 {Rozwój i ochrona przed Qh4+.} d5 {Nowoczesna obrona – czarne oddają pionka, by otworzyć grę.} exd5 Nf6 Bb5+ {Szach z rozwojem.} c6 dxc6 Nxc6 d4 {Silne centrum – i atakujemy pionka f4 gońcem c1.} Bd6 O-O'
  },
  {
    id: 'wiedenska', side: 'w', name: 'Partia wiedeńska', eco: 'C25–C29',
    desc: 'Białe najpierw rozwijają skoczka na c3, a potem często grają f4 – coś jak gambit królewski, ale lepiej przygotowany.',
    ideas: ['Nc3 broni e4 i kontroluje d5.', 'f4 jako uderzenie w e5 i otwarcie linii f.', 'Pionek na e5 zabiera czarnym pole f6.'],
    moves: 'e4 e5 Nc3 {Rozwój i ochrona e4.} Nf6 f4 {Gambit wiedeński – atakujemy centrum.} d5 {Najlepsza odpowiedź – kontruderzenie w centrum.} fxe5 Nxe4 Nf3 Be7 d4 {Pionek e5 jest mocno broniony, mamy przestrzeń.} O-O Bd3 {Atakujemy skoczka e4 i celujemy w h7.} f5 exf6 Bxf6 O-O'
  },
  {
    id: 'katalonska', side: 'w', name: 'Partia katalońska', eco: 'E01–E09',
    desc: 'Połączenie gambitu hetmańskiego z fianchetto. Goniec z g2 przez całą partię naciska na skrzydło hetmańskie czarnych. Elitarne otwarcie pozycyjne.',
    ideas: ['Goniec g2 na długiej przekątnej to główna broń.', 'Pionka c4 często odzyskuje się hetmanem (Qc2/Qa4).', 'Długotrwały nacisk na b7 i linię c.'],
    moves: 'd4 Nf6 c4 e6 g3 {Fianchetto – goniec pójdzie na g2.} d5 Bg2 Be7 Nf3 O-O O-O dxc4 {Czarne biorą pionka.} Qc2 {Odzyskamy go hetmanem.} a6 Qxc4 b5 Qc2 Bb7 Bd2 {Rozwój i plan Ba5/Rc1.}'
  },
  {
    id: 'reti', side: 'w', name: 'Otwarcie Rétiego / atak królewsko-indyjski', eco: 'A04–A09',
    desc: 'Białe zaczynają od skoczka i fianchetto, a centrum zajmują później. Bardzo elastyczny system – ten sam układ pasuje przeciw niemal wszystkiemu.',
    ideas: ['Nf3, g3, Bg2, O-O – stały szkielet.', 'Pionki d3 i e4 pojawiają się w odpowiednim momencie.', 'Atak na króla: e5, Re1, h4, Nf1–h2–g4.'],
    moves: 'Nf3 {Elastyczny pierwszy ruch – kontrola e5 i d4.} d5 g3 Nf6 Bg2 e6 O-O Be7 d3 {Skromnie, ale solidnie.} O-O Nbd2 c5 e4 {Teraz uderzamy w centrum.} Nc6 Re1 {Wieża wspiera e4, a potem e5.}'
  },

  // ───────────── CZARNE ─────────────
  {
    id: 'najdorf', side: 'b', name: 'Obrona sycylijska – wariant Najdorfa', eco: 'B90–B99',
    desc: 'Najpopularniejsza obrona przeciw 1.e4. Czarne walczą o centrum ze skrzydła i tworzą asymetryczną pozycję z szansami na wygraną. Ruch 5...a6 to znak firmowy Najdorfa.',
    ideas: ['c5 kontroluje d4 bez symetrii.', 'a6 zabiera pole b5 i przygotowuje b5.', 'e5 i Be6 – walka o kluczowe pole d5.'],
    moves: 'e4 c5 {Obrona sycylijska – walczymy o d4 ze skrzydła.} Nf3 d6 {Przygotowujemy Nf6 bez wpuszczania e5.} d4 cxd4 {Wymieniamy skrzydłowego pionka na centralnego.} Nxd4 Nf6 {Atakujemy pionka e4.} Nc3 a6 {Najdorf! Zabieramy pole b5 skoczkom i gońcowi.} Be3 e5 {Odpędzamy skoczka i zajmujemy centrum.} Nb3 Be6 {Kontrolujemy d5.} f3 Be7 {Rozwój i przygotowanie roszady.} Qd2 O-O'
  },
  {
    id: 'francuska', side: 'b', name: 'Obrona francuska', eco: 'C00–C19',
    desc: 'Solidna obrona: czarne budują łańcuch pionków e6–d5 i kontratakują centrum ruchami c5 i f6. Pozycje są zamknięte i strategiczne.',
    ideas: ['e6 + d5 – mocny punkt d5.', 'Gdy białe grają e5, uderzamy w podstawę łańcucha: c5!', 'Problemem jest „zły” goniec c8 – planuj jego aktywizację.'],
    moves: 'e4 e6 {Przygotowujemy d5.} d4 d5 {Atakujemy e4.} Nc3 Nf6 {Kolejny atak na e4.} Bg5 Be7 {Rozwiązujemy związanie.} e5 Nfd7 {Skoczek musi ustąpić.} Bxe7 Qxe7 f4 O-O Nf3 c5 {Kluczowy ruch – atakujemy podstawę łańcucha białych.}'
  },
  {
    id: 'caro-kann', side: 'b', name: 'Obrona Caro-Kann', eco: 'B10–B19',
    desc: 'Bardzo solidna obrona: c6 wspiera d5, a goniec c8 wychodzi aktywnie na f5 PRZED zagraniem e6. Mniej ryzyka, zdrowa struktura pionków.',
    ideas: ['c6 przygotowuje d5 bez blokowania gońca c8.', 'Goniec wychodzi na f5/g4, a dopiero potem e6.', 'Pewna struktura – dobra do gry na końcówkę.'],
    moves: 'e4 c6 {Przygotowujemy d5.} d4 d5 Nc3 dxe4 Nxe4 Bf5 {Goniec wychodzi aktywnie z atakiem na skoczka.} Ng3 Bg6 {Cofamy się na bezpieczne pole.} h4 h6 {Zostawiamy gońcowi miejsce na h7.} Nf3 Nd7 {Kontrolujemy e5.} h5 Bh7 Bd3 Bxd3 {Wymieniamy gońce – ulgę dla naszej pozycji.} Qxd3 e6'
  },
  {
    id: 'skandynawska', side: 'b', name: 'Obrona skandynawska', eco: 'B01',
    desc: 'Natychmiastowe 1...d5 wymusza otwarcie centrum. Łatwa do nauki – czarne od pierwszego ruchu dyktują typ pozycji.',
    ideas: ['Hetman odbija pionka i chowa się na a5.', 'Goniec c8 wychodzi na f5, potem e6 i c6 – solidna struktura.', 'Prosty, logiczny rozwój.'],
    moves: 'e4 d5 {Od razu atakujemy e4.} exd5 Qxd5 {Odbijamy pionka hetmanem.} Nc3 Qa5 {Bezpieczne pole – hetman wiąże skoczka c3.} d4 Nf6 Nf3 c6 {Dajemy hetmanowi odwrót na c7 i zabezpieczamy b5/d5.} Bc4 Bf5 {Aktywny goniec – przed e6.} Bd2 e6 {Solidny układ pionków.}'
  },
  {
    id: 'dwoch-skoczkow', side: 'b', name: 'Obrona dwóch skoczków', eco: 'C55–C59',
    desc: 'Aktywna odpowiedź na partię włoską: zamiast symetrii czarne kontratakują e4. Musisz znać tę linię, bo 4.Ng5 to częsta „pułapka” na f7.',
    ideas: ['Nf6 atakuje e4 i wnosi dynamikę.', 'Po 4.Ng5 d5! i 5...Na5 – czarne oddają pionka za tempo i inicjatywę.', 'Goniec białych zostanie przepędzony, a czarne dostaną świetny rozwój.'],
    moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 {Obrona dwóch skoczków – atakujemy e4.} Ng5 {Białe atakują f7.} d5 {Zamykamy przekątną gońcowi.} exd5 Na5 {Nie bierzemy na d5 – atakujemy gońca!} Bb5+ c6 dxc6 bxc6 {Za pionka mamy szybki rozwój.} Be2 h6 {Przepędzamy skoczka.} Nf3 e4 {Kolejne tempo.} Ne5 Bd6 {Pełna inicjatywa czarnych.}'
  },
  {
    id: 'krolewsko-indyjska', side: 'b', name: 'Obrona królewsko-indyjska', eco: 'E60–E99',
    desc: 'Dynamiczna obrona przeciw 1.d4: czarne oddają centrum, robią fianchetto i kontratakują ruchem e5, a potem często f5 i atak na króla.',
    ideas: ['Najpierw g6, Bg7, O-O, d6 – potem uderzenie e5.', 'Po d5 białych: skoczek na e7, f5 i marsz pionków na królewskim skrzydle.', 'Goniec g7 to najważniejsza figura czarnych.'],
    moves: 'd4 Nf6 c4 g6 {Przygotowujemy fianchetto.} Nc3 Bg7 e4 d6 {Kontrolujemy e5.} Nf3 O-O Be2 e5 {Kluczowe uderzenie w centrum.} O-O Nc6 {Naciskamy na d4.} d5 Ne7 {Skoczek kieruje się na skrzydło królewskie – plan f5!} Nd2 Ne8 {Przygotowujemy f5.}'
  },
  {
    id: 'slowianska', side: 'b', name: 'Obrona słowiańska', eco: 'D10–D19',
    desc: 'Solidna odpowiedź na gambit hetmański: c6 broni d5, a goniec c8 nie jest zamknięty pionkiem e6. Ulubiona obrona wielu mistrzów świata.',
    ideas: ['c6 wspiera d5 i zostawia gońcowi c8 swobodę.', 'Po dxc4 goniec wychodzi na f5, potem e6 i Bb4.', 'Zdrowa, trwała struktura pionków.'],
    moves: 'd4 d5 c4 c6 {Obrona słowiańska – wspieramy d5.} Nf3 Nf6 Nc3 dxc4 {Bierzemy pionka – białe muszą go odzyskać.} a4 {Białe nie pozwalają na b5.} Bf5 {Goniec wychodzi przed zagraniem e6.} e3 e6 Bxc4 Bb4 {Wiążemy skoczka c3.} O-O O-O {Wygodna, zdrowa pozycja.}'
  },
  {
    id: 'nimzoindyjska', side: 'b', name: 'Obrona nimzoindyjska', eco: 'E20–E59',
    desc: 'Jedna z najlepszych obron przeciw 1.d4. Goniec na b4 wiąże skoczka c3 i walczy o pole e4. Czarne są gotowe oddać gońca za skoczka, by zepsuć białym pionki.',
    ideas: ['Bb4 wiąże skoczka i kontroluje e4.', 'Wymiana Bxc3 daje białym zdublowane pionki.', 'Kontratak c5 i d5 w centrum.'],
    moves: 'd4 Nf6 c4 e6 Nc3 Bb4 {Obrona nimzoindyjska – wiążemy skoczka.} e3 {Wariant Rubinsteina.} O-O {Najpierw bezpieczeństwo króla.} Bd3 d5 Nf3 c5 {Atak na centrum z dwóch stron.} O-O Nc6 a3 Bxc3 {Oddajemy gońca – białe dostają zdublowane pionki.} bxc3 dxc4 Bxc4 Qc7'
  },
  {
    id: 'grunfeld', side: 'b', name: 'Obrona Grünfelda', eco: 'D70–D99',
    desc: 'Hipernowoczesna obrona: czarne pozwalają białym zbudować wielkie centrum, a potem atakują je gońcem g7, ruchem c5 i figurami.',
    ideas: ['d5 + fianchetto g7 – centrum białych pod ostrzałem.', 'Wymiana na c3 wzmacnia nacisk gońca g7.', 'c5 i Nc6 – ciągły atak na d4.'],
    moves: 'd4 Nf6 c4 g6 Nc3 d5 {Obrona Grünfelda!} cxd5 Nxd5 e4 Nxc3 {Wymieniamy skoczki.} bxc3 Bg7 {Goniec celuje w c3 i d4.} Nf3 c5 {Atakujemy centrum.} Rb1 O-O Be2 Nc6 {Kolejny atak na d4.} d5 Ne5 {Skoczek na mocnym polu.}'
  },
  {
    id: 'holenderska', side: 'b', name: 'Obrona holenderska', eco: 'A80–A99',
    desc: 'Bojowa obrona: 1...f5 od razu walczy o pole e4. Wariant „kamienny mur” (Stonewall) daje czarnym prosty plan i atak na króla.',
    ideas: ['f5 kontroluje e4.', 'Stonewall: pionki c6–d5–e6–f5 i skoczek na e4.', 'Atak na królewskim skrzydle: Qe8–h5, Rf6–h6.'],
    moves: 'd4 f5 {Obrona holenderska – walka o e4.} g3 Nf6 Bg2 e6 Nf3 d5 {Kamienny mur – pole e4 pod pełną kontrolą.} O-O Bd6 c4 c6 {Struktura Stonewall gotowa.} b3 Qe7 {Hetman wspiera e5/e4, może pójść na h5.} Bb2 O-O'
  }
];
