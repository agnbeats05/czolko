// Utwory: poziom 3 (średni), 4 (średnio-zaawansowany), 5 (zaawansowany) + generowane etiudy
SONGS.push(
// ---------- POZIOM 3 ----------
{t:'Greensleeves',a:'angielska ludowa',l:3,bpm:90,ts:3,rh:'A4 | C5:2 D | E:1.5 F:.5 E | D:2 B4 | G:1.5 A:.5 B | C5:2 A4 | A:1.5 G#:.5 A | B:2 G# | E:2 A | C5:2 D | E:1.5 F:.5 E | D:2 B4 | G:1.5 A:.5 B | C5:1.5 B4:.5 A | G#:1.5 F#:.5 G# | A:3',lh:'R:1 Am:3 C:3 G:3 Em:3 Am:3 F:3 E:3 E:3 Am:3 C:3 G:3 Em:3 Am:3 E:3 Am:3'},
{t:'Menuet G-dur',a:'Ch. Petzold',l:3,bpm:100,ts:3,rh:'D5 G4:.5 A:.5 B:.5 C5:.5 | D5 G4 G | E5 C:.5 D:.5 E:.5 F#:.5 | G5 G4 G | C5 D:.5 C:.5 B4:.5 A:.5 | B C5:.5 B4:.5 A:.5 G:.5 | F# G:.5 A:.5 B:.5 G:.5 | A:3',ln:'G2+B2+D3:2 A2 | B2:3 | C3:3 | B2:3 | A2:3 | G2:3 | D3 B2 G2 | D3 D2 C3',tip:'Pierwszy klasyczny utwór na dwie ręce zapisane nutami.'},
{t:'Amazing Grace',a:'J. Newton',l:3,bpm:80,ts:3,rh:'G4 | C5:2 E:.5 C:.5 | E:2 D | C:2 A4 | G:2 G | C5:2 E:.5 C:.5 | E:2 D | G:3 | R:2 E | G:1.5 E:.5 G:.5 E:.5 | C:2 G4 | A:1.5 C5:.5 C:.5 A4:.5 | G:2 G | C5:2 E:.5 C:.5 | E:2 D | C:3',lh:'R:1 C:3 C:3 F:3 C:3 C:3 Am:3 G:3 G:3 C:3 C:3 F:3 C:3 C:3 G:3 C:3'},
{t:'W grocie Króla Gór',a:'E. Grieg',l:3,bpm:110,ts:4,rh:'A3:.5 B:.5 C4:.5 D:.5 E:.5 C:.5 E:1 | D#:.5 B3:.5 D#4:1 D:.5 Bb3:.5 D4:1 | A3:.5 B:.5 C4:.5 D:.5 E:.5 C:.5 E:.5 A:.5 | G:.5 E:.5 C:.5 E:.5 G:2',lh:'Am:4 B7:2 Bb:2 Am:4 C:2 Am:2',tip:'Chromatyka: pół tonu w dół po czarnych klawiszach.'},
{t:'Gymnopédie nr 1 (fragment)',a:'E. Satie',l:3,bpm:70,ts:3,rh:'R:3 | R F#5 A | G F# C# | B4 C#5 D | A4:3 | F#:3 | R:3 | R F#5 A | G F# C# | B4 C#5 D | A4:3 | C#5:3 | F#5:3',lh:'Gmaj7:3 Dmaj7:3 Gmaj7:3 Dmaj7:3 Gmaj7:3 Dmaj7:3 Gmaj7:3 Dmaj7:3 Gmaj7:3 Dmaj7:3 Gmaj7:3 F#m:3 Bm:3',tip:'Akordy septymowe maj7 – miękkie, „senne” brzmienie.'},
{t:'Oda do radości – obie ręce',a:'L. van Beethoven',l:3,bpm:100,ts:4,rh:'E4 E F G | G F E D | C C D E | E:1.5 D:.5 D:2 | E E F G | G F E D | C C D E | D:1.5 C:.5 C:2',ln:'C3:4 | G2:4 | A2:2 E3:2 | G2:4 | C3:4 | G2:4 | A2:2 E3:2 | G2:2 C3:2'},
{t:'Mazurek w a-moll',a:'etiuda w stylu polskim',l:3,bpm:120,ts:3,rh:'E5:.75 F:.25 E | D:.5 C:.5 B4:2 | C5:.75 D:.25 C | B4:.5 A:.5 G#:2 | A:.75 B:.25 C5 | D:.5 E:.5 F:2 | E:.5 D:.5 C B4 | A:3',lh:'Am:3 E:3 Am:3 E:3 Am:3 Dm:3 E:3 Am:3',tip:'Mazurek: akcent często na drugiej lub trzeciej mierze.'},
{t:'Polka dla sąsiada',a:'etiuda',l:3,bpm:130,ts:2,rh:'G4:.5 C5:.5 E:.5 C:.5 | G4:.5 C5:.5 E:1 | F:.5 D:.5 B4:.5 G:.5 | A:.5 B:.5 C5:1 | G4:.5 C5:.5 E:.5 C:.5 | G4:.5 C5:.5 E:1 | F:.5 D:.5 B4:.5 D5:.5 | C:2',lh:'C:2 C:2 G:2 G:2 C:2 C:2 G:2 C:2'},
{t:'Arpeggio akordów C–Am–F–G',a:'etiuda',l:3,bpm:90,ts:4,rh:'C4:.5 E:.5 G:.5 C5:.5 G4:.5 E:.5 C:1 | A3:.5 C4:.5 E:.5 A:.5 E:.5 C:.5 A3:1 | F3:.5 A:.5 C4:.5 F:.5 C:.5 A3:.5 F:1 | G3:.5 B:.5 D4:.5 G:.5 D:.5 B3:.5 G:1 | C4:4',lh:'C:4 Am:4 F:4 G:4 C:4',tip:'Najpopularniejszy układ akordów w muzyce pop.'},
{t:'Hej, sokoły (temat ludowy)',a:'etiuda na temat ludowy',l:3,bpm:110,ts:3,rh:'E4 A A | A:1.5 B:.5 C5 | B4 A G# | A:3 | E A A | A:1.5 B:.5 C5 | D C B4 | C5:3 | E5 D C | B4:1.5 C5:.5 D | C B4 A | E4:3 | E A B | C5:1.5 B4:.5 A | G# B E | A:3',lh:'Am:3 Am:3 E:3 Am:3 Am:3 Am:3 G:3 C:3 C:3 G:3 Am:3 E:3 Am:3 Am:3 E:3 Am:3'},
{t:'Blues w C – pierwszy chorus',a:'etiuda',l:3,bpm:100,ts:4,rh:'C5 Eb:.5 C:.5 G4:2 | C5 Eb:.5 C:.5 G4:2 | F Ab G:2 | C5 Eb C:2 | F Ab:.5 F:.5 C5:2 | F4 Ab G:2 | C5 Eb:.5 C:.5 G4:2 | Bb:.5 C5:.5 C:3 | G5 F:.5 Eb:.5 C:2 | F4 Ab G:2 | C5 Bb4 G:2 | C5:4',lh:'C7:4 C7:4 C7:4 C7:4 F7:4 F7:4 C7:4 C7:4 G7:4 F7:4 C7:4 G7:4',tip:'12-taktowy blues: forma, na której opiera się ogromna część improwizacji.'},
{t:'Etiuda staccato',a:'etiuda',l:3,bpm:120,ts:4,rh:'C5:.5 R:.5 G4:.5 R:.5 E:.5 R:.5 G:.5 R:.5 | F:.5 R:.5 A:.5 R:.5 G:1 R:1 | E:.5 R:.5 C5:.5 R:.5 B4:.5 R:.5 D5:.5 R:.5 | C:1 G4:1 C5:2',lh:'C:4 F:2 G:2 C:2 G:2 C:4',tip:'Staccato – krótko, „odskakując” od klawisza.'},
{t:'Kanon do śpiewu',a:'etiuda',l:3,bpm:96,ts:4,rh:'C5 B4 A G | F E F G | A G F E | D:2 G:2 | E F G A | B C5 D:2 | E D C B4 | C5:4',ln:'C3:2 G2:2 | A2:2 E2:2 | F2:2 C3:2 | G2:4 | C3:2 E3:2 | G3:2 B2:2 | C3 E3 G2 G2 | C3:4'},
{t:'Prélude w e-moll (temat)',a:'F. Chopin (uproszczony)',l:3,bpm:60,ts:2,rh:'B4:1.5 C5:.5 | B4:2 | B:1.5 C5:.5 | B4:2 | B:1.5 C5:.5 | B4:1 A#:1 | A:2 | B:2',lh:'Em:2 B7:2 Em:2 Am:2 Am:2 F#:2 B7:2 Em:2',tip:'Melodia stoi w miejscu, akordy lewej ręki zmieniają nastrój.'},
{t:'Romans dwóch rąk',a:'etiuda',l:3,bpm:76,ts:3,rh:'E5:2 D:.5 C:.5 | B4:2 A | C5:2 B4:.5 A:.5 | G#:3 | A:2 B | C5 D E | F:1.5 E:.5 D | E:3',ln:'A2 E3 A3 | E2 B2 E3 | A2 E3 A3 | E2 B2 E3 | F2 C3 F3 | C3 G3 C4 | D3 A3 D4 | E3 G#3 B3'},
{t:'Pentatonika na czarnych',a:'etiuda',l:3,bpm:110,ts:4,rh:'F#4 G# A# C#5 | D# C# A#4 G# | F# A# C#5 D# | F#5:2 D#:2 | C# A#4 G# F# | A# G# F#:2 | D#4 F# G# A# | F#:4',lh:'F#:4 F#:4 B:4 F#:4 F#:4 C#:4 B:4 F#:4',tip:'Same czarne klawisze to gotowa skala pentatoniczna – nie da się zagrać „źle”.'},
{t:'Marsz żołnierzyków',a:'etiuda',l:3,bpm:112,ts:2,rh:'G4:.75 G:.25 C5:.75 C:.25 | E:1 C:1 | D:.75 D:.25 B4:.75 G:.25 | C5:2 | E:.75 E:.25 G:.75 E:.25 | D:.5 C:.5 B4:1 | A:.75 B:.25 C5:.75 A4:.25 | G:2',lh:'C:2 C:2 G:2 C:2 C:2 G:2 F:2 G:2'},
{t:'Walc wiedeński (temat)',a:'etiuda',l:3,bpm:150,ts:3,rh:'C5:3 | E:3 | G:3 | G:3 | G:2 E | E:3 | F:2 D | D:3 | B4:3 | D5:3 | F:3 | F:3 | F:2 D | D:3 | E:2 C | C:3',lh:'C:3 C:3 C:3 C:3 C:3 C:3 G7:3 G7:3 G7:3 G7:3 G7:3 G7:3 G7:3 G7:3 C:3 C:3'},
{t:'Synkopa',a:'etiuda',l:3,bpm:96,ts:4,rh:'C5:.5 D:1 E:.5 R:.5 G:1.5 | E:.5 D:1 C:.5 R:.5 A4:1.5 | C5:.5 D:1 E:.5 R:.5 G:.5 A:1 | G:4',lh:'C:4 Am:4 F:4 C:4',tip:'Synkopa: akcent wypada „pomiędzy” uderzeniami.'},
{t:'Nokturn do świeczki',a:'etiuda',l:3,bpm:66,ts:4,rh:'G5:3 F:.5 E:.5 | E:2 D:2 | C:3 B4:.5 A:.5 | G:4 | A:2 C5:2 | F:2 E:2 | D:1.5 C:.5 B4 D5 | C:4',ln:'C3:.5 G3:.5 E4:.5 G3:.5 C3:.5 G3:.5 E4:.5 G3:.5 | B2:.5 G3:.5 D4:.5 G3:.5 B2:.5 G3:.5 D4:.5 G3:.5 | A2:.5 E3:.5 C4:.5 E3:.5 A2:.5 E3:.5 C4:.5 E3:.5 | E2:.5 B2:.5 G3:.5 B2:.5 E2:.5 B2:.5 G3:.5 B2:.5 | F2:.5 C3:.5 A3:.5 C3:.5 F2:.5 C3:.5 A3:.5 C3:.5 | D2:.5 A2:.5 F3:.5 A2:.5 C3:.5 G3:.5 E4:.5 G3:.5 | G2:.5 D3:.5 B3:.5 D3:.5 G2:.5 D3:.5 F3:.5 D3:.5 | C3:4'},

// ---------- POZIOM 4 ----------
{t:'Dla Elizy (początek)',a:'L. van Beethoven',l:4,bpm:72,ts:3,rh:'E5:.5 D#:.5 | E:.5 D#:.5 E:.5 B4:.5 D5:.5 C:.5 | A4:1 R:.5 C4:.5 E:.5 A:.5 | B:1 R:.5 E4:.5 G#:.5 B:.5 | C5:1 R:.5 E4:.5 E5:.5 D#:.5 | E:.5 D#:.5 E:.5 B4:.5 D5:.5 C:.5 | A4:1 R:.5 C4:.5 E:.5 A:.5 | B:1 R:.5 E4:.5 C5:.5 B4:.5 | A:3',ln:'R:1 | R:3 | A2:.5 E3:.5 A3:.5 R:1.5 | E2:.5 E3:.5 G#3:.5 R:1.5 | A2:.5 E3:.5 A3:.5 R:1.5 | R:3 | A2:.5 E3:.5 A3:.5 R:1.5 | E2:.5 E3:.5 G#3:.5 R:1.5 | A2:.5 E3:.5 A3:.5 R:1.5'},
{t:'Preludium C-dur (BWV 846)',a:'J. S. Bach',l:4,bpm:70,ts:4,gen:'bach'},
{t:'Kanon D-dur (temat)',a:'J. Pachelbel',l:4,bpm:70,ts:4,rh:'F#5:2 E:2 | D:2 C#:2 | B4:2 A:2 | B:2 C#5:2 | D C# B4 A | G F# G E | D:.5 F#:.5 A:.5 G:.5 F#:.5 D:.5 F#:.5 E:.5 | D:.5 B3:.5 D4:.5 A:.5 G:.5 B:.5 A:.5 G:.5',lh:'D:2 A:2 Bm:2 F#m:2 G:2 D:2 G:2 A:2 D:2 A:2 Bm:2 F#m:2 G:2 D:2 G:2 A:2'},
{t:'Mała serenada (początek)',a:'W. A. Mozart',l:4,bpm:120,ts:4,rh:'G5:1 R:.5 D:.5 G:1 R:.5 D:.5 | G:.5 D:.5 G:.5 B:.5 D6:2 | C6:1 R:.5 A5:.5 C6:1 R:.5 A5:.5 | C6:.5 A5:.5 F#:.5 A:.5 D:2',lh:'G:4 G:4 D:4 D:4'},
{t:'Menuet d-moll',a:'w stylu baroku',l:4,bpm:100,ts:3,rh:'A5 D:.5 E:.5 F:.5 G:.5 | A:2 D | Bb G:.5 A:.5 Bb:.5 C6:.5 | D:2 G5 | F E:.5 D:.5 C#:.5 D:.5 | E F G | F E D | C#:3',ln:'D3:3 | F3:3 | G3:3 | Bb2:3 | A2:3 | C#3:3 | D3 G2 Bb2 | A2:3'},
{t:'Boogie-woogie w C',a:'etiuda',l:4,bpm:120,ts:4,rh:'G4+C5:1.5 G4+C5:.5 R:2 | R:4 | G4+C5:1.5 G4+C5:.5 R:2 | Eb5:.5 E:1.5 C:2 | A4+C5:1.5 A4+C5:.5 R:2 | Eb5:.5 E:.5 C:1 R:2 | G4+C5:1.5 G4+C5:.5 R:2 | Bb4:.5 C5:1.5 R:2',ln:'C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | F2:.5 A2:.5 C3:.5 D3:.5 Eb3:.5 D3:.5 C3:.5 A2:.5 | F2:.5 A2:.5 C3:.5 D3:.5 Eb3:.5 D3:.5 C3:.5 A2:.5 | C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | G2:.5 B2:.5 D3:.5 E3:.5 F3:.5 E3:.5 D3:.5 B2:.5',tip:'Linia basu boogie to klasyczny wzór do freestyle lewą ręką.'},
{t:'Etiuda na gamę a-moll harmoniczną',a:'etiuda',l:4,bpm:100,ts:4,rh:'A4:.5 B:.5 C5:.5 D:.5 E:.5 F:.5 G#:.5 A:.5 | A:.5 G#:.5 F:.5 E:.5 D:.5 C:.5 B4:.5 A:.5 | E5:.5 D:.5 C:.5 B4:.5 C5:.5 D:.5 E:1 | F:.5 E:.5 D:.5 C:.5 B4:1 A:1',lh:'Am:4 Am:4 E:4 Dm:2 Am:2'},
{t:'Habanera (temat)',a:'G. Bizet',l:4,bpm:72,ts:2,rh:'D5:.75 C#:.25 C:.5 C:.5 | B4:.5 Bb:.5 A:.75 Ab:.25 | G:.5 F:.25 F:.25 F:.5 E:.5 | F:.5 E:.5 D:1',ln:'D3:.75 A3:.25 F3:.5 A3:.5 | D3:.75 A3:.25 F3:.5 A3:.5 | D3:.75 A3:.25 F3:.5 A3:.5 | D3:.75 A3:.25 F3:.5 A3:.5',tip:'Chromatyka w dół i rytm habanery w lewej ręce.'},
{t:'Ballada deszczowa',a:'etiuda',l:4,bpm:72,ts:4,rh:'E5:1.5 D:.5 C:1 B4:1 | A:3 E5:1 | F:1.5 E:.5 D:1 C:1 | B4:4 | C5:1.5 D:.5 E:1 A:1 | G#:3 E:1 | A:1.5 B:.5 C6:1 B5:.5 A:.5 | A:4',ln:'A2:.5 E3:.5 A3:.5 C4:.5 E3:.5 A3:.5 C4:.5 E3:.5 | F2:.5 C3:.5 F3:.5 A3:.5 C3:.5 F3:.5 A3:.5 C3:.5 | D2:.5 A2:.5 D3:.5 F3:.5 A2:.5 D3:.5 F3:.5 A2:.5 | E2:.5 B2:.5 E3:.5 G#3:.5 B2:.5 E3:.5 G#3:.5 B2:.5 | A2:.5 E3:.5 A3:.5 C4:.5 E3:.5 A3:.5 C4:.5 E3:.5 | E2:.5 B2:.5 E3:.5 G#3:.5 B2:.5 E3:.5 G#3:.5 B2:.5 | F2:.5 C3:.5 F3:.5 A3:.5 E2:.5 B2:.5 E3:.5 G#3:.5 | A2:4'},
{t:'Ragtime dla początkujących',a:'etiuda',l:4,bpm:100,ts:2,rh:'E5:.25 F:.25 F#:.25 G:.25 R:.25 G:.5 E:.25 | C:.5 C:.25 D:.25 R:.25 E:.5 C:.25 | D:.25 E:.25 D:.25 C:.25 B4:.5 G:.5 | C5:.5 E:.5 G:1',ln:'C3:.5 E3+G3:.5 G2:.5 E3+G3:.5 | C3:.5 E3+G3:.5 G2:.5 E3+G3:.5 | G2:.5 D3+F3:.5 D3:.5 D3+F3:.5 | C3:.5 E3+G3:.5 C3:1',tip:'Lewa ręka „skacze”: bas – akord – bas – akord.'},
{t:'Wariacje na „Panie Janie”',a:'etiuda',l:4,bpm:90,ts:4,rh:'C5:.5 B4:.5 C5:.5 D:.5 E:.5 D:.5 C:1 | C:.5 B4:.5 C5:.5 D:.5 E:.5 D:.5 C:1 | E:.5 F:.5 G:1 E:.5 F:.5 G:1 | G:.25 A:.25 G:.25 F:.25 E:.5 C:.5 G:.25 A:.25 G:.25 F:.25 E:.5 C:.5 | C:.5 G4:.5 C5:1 C:.5 G4:.5 C5:1',lh:'C:4 Am:4 F:2 G:2 C:4 C:2 G:2'},
{t:'Arabeska (styl romantyczny)',a:'etiuda',l:4,bpm:90,ts:4,rh:'E5:.33 F:.33 G:.34 C6:2 B5:.5 A:.5 | G:.33 A:.33 G:.34 F:1 E:1 D:1 | C:.33 D:.33 E:.34 A:2 G:.5 F:.5 | E:4',lh:'C:4 G7:4 Am:2 F:2 C:4',tip:'Triole: trzy równe nuty na jedno uderzenie.'},
{t:'Toccata w stylu barokowym',a:'etiuda',l:4,bpm:100,ts:4,rh:'A5:.25 G:.25 A:.25 E:.25 F:.25 D:.25 E:.25 C#:.25 D:1 R:1 | G:.25 F:.25 G:.25 D:.25 E:.25 C#:.25 D:.25 B4:.25 C#5:1 R:1 | D:.25 E:.25 F:.25 G:.25 A:.25 Bb:.25 A:.25 G:.25 F:.5 E:.5 D:1',ln:'D3:2 A2:2 | E2:2 A2:2 | D3:2 A2:1 D2:1'},
{t:'Etiuda na przekładanie rąk',a:'etiuda',l:4,bpm:90,ts:4,rh:'R:2 C5:.5 E:.5 G:1 | R:2 D5:.5 F:.5 A:1 | R:2 E5:.5 G:.5 C6:1 | C6:4',ln:'C3:.5 E3:.5 G3:.5 C4:.5 R:2 | D3:.5 F3:.5 A3:.5 D4:.5 R:2 | E3:.5 G3:.5 C4:.5 E4:.5 R:2 | C3+G3:4'},
{t:'Song do zmroku',a:'etiuda',l:4,bpm:84,ts:4,rh:'E5 D C:.5 D:1.5 | R:.5 E:.5 G:.5 E:.5 D:2 | C B4 A:.5 G:1.5 | R:.5 A:.5 C5:.5 D:.5 E:2 | E D C:.5 D:1.5 | R:.5 E:.5 G:.5 A:.5 G:2 | F E D:.5 C:1.5 | C:4',lh:'C:4 G:4 Am:4 F:4 C:4 G:4 F:2 G:2 C:4',tip:'Brzmi jak współczesna piosenka – idealne do akompaniamentu.'},
{t:'Skoki oktawowe',a:'etiuda',l:4,bpm:90,ts:4,rh:'C4+C5 E4+E5 G4+G5 C5+C6 | B4+B5 G4+G5 D4+D5 G4+G5 | A4+A5 F4+F5 C4+C5 F4+F5 | G4+G5 G3+G4 C4+C5:2',lh:'C:4 G:4 F:4 G:2 C:2',tip:'Oktawa: kciuk i piąty palec rozciągnięte na 8 klawiszy.'},
{t:'Nastrojowe ii–V–I',a:'etiuda jazzowa',l:4,bpm:90,ts:4,rh:'F5 E D C | B4:1.5 C5:.5 D:2 | E D C B4 | C5:4 | A4 C5 E G | F:1.5 D:.5 B4:2 | C5:4 | R:4',lh:'Dm7:4 G7:4 Cmaj7:4 Cmaj7:4 Dm7:4 G7:4 Cmaj7:4 Cmaj7:4',tip:'ii–V–I to fundament jazzowej harmonii.'},
{t:'Polonez (temat)',a:'etiuda w stylu polskim',l:4,bpm:90,ts:3,rh:'C5:.5 C:.25 C:.25 E:.5 G:.5 C6:.5 G5:.5 | E:.5 C:.5 G4:1 R:1 | D5:.5 D:.25 D:.25 F:.5 A:.5 B:.5 G:.5 | F:.5 D:.5 B4:1 R:1 | E5:.5 E:.25 E:.25 G:.5 C6:.5 B5:.5 A:.5 | G:.5 F:.5 E:.5 D:.5 C:1',lh:'C:3 C:3 G7:3 G7:3 C:3 G:1.5 C:1.5',tip:'Charakterystyczny rytm poloneza: ósemka i dwie szesnastki.'},

// ---------- POZIOM 5 ----------
{t:'Marsz turecki (początek)',a:'W. A. Mozart',l:5,bpm:110,ts:2,rh:'B4:.25 A:.25 G#:.25 A:.25 | C5:1 D:.25 C:.25 B4:.25 C5:.25 | E:1 F:.25 E:.25 D#:.25 E:.25 | B:.25 A:.25 G#:.25 A:.25 B:.25 A:.25 G#:.25 A:.25 | C6:1 A5:.5 C6:.5 | B5:.5 A:.5 G:.5 A:.5 | E5:.5 F:.5 D:.5 C:.5 | B4:1 A:1',ln:'R:1 | A2:.5 C3+E3:.5 C3+E3:.5 C3+E3:.5 | A2:.5 C3+E3:.5 C3+E3:.5 C3+E3:.5 | A2:.5 C3+E3:.5 A2:.5 C3+E3:.5 | A2:.5 C3+E3:.5 A2:.5 C3+E3:.5 | E3:1 E3:1 | A2:.5 C3:.5 D3:.5 D#3:.5 | E3:1 E2:1'},
{t:'Sonata „Księżycowa” (początek)',a:'L. van Beethoven',l:5,bpm:56,ts:4,gen:'moon'},
{t:'Etiuda „Szesnastki”',a:'etiuda',l:5,bpm:96,ts:4,rh:'C5:.25 D:.25 E:.25 F:.25 G:.25 F:.25 E:.25 D:.25 C:.25 E:.25 G:.25 C6:.25 G5:.25 E:.25 C:.25 G4:.25 | A:.25 B:.25 C5:.25 D:.25 E:.25 D:.25 C:.25 B4:.25 A:.25 C5:.25 E:.25 A:.25 E:.25 C:.25 A4:.25 E:.25 | F:.25 G:.25 A:.25 B:.25 C5:.25 B4:.25 A:.25 G:.25 G:.25 A:.25 B:.25 C5:.25 D:.25 E:.25 F:.25 G:.25 | C:4',ln:'C3:2 G2:2 | A2:2 E2:2 | F2:2 G2:2 | C3+G3:4'},
{t:'Nokturn Eb-dur (temat, uproszczony)',a:'F. Chopin',l:5,bpm:60,ts:4,rh:'Bb4:1 | G5:2.5 F:.5 G:1 F:.5 | Eb:1.5 Bb4:1 G5:2.5 C:.5 C6:1 | G5:1 Bb:1.5 Ab:.5 G:1 | F:3 G:.5 F:.5 E:1',lh:'Eb:1 Eb:4 Eb:4 Ab:4 Eb:4 Bb7:4',tip:'Rubato: melodia może „oddychać” – lekko przyspieszaj i zwalniaj.'},
{t:'Walc minutowy (fragment)',a:'F. Chopin (uproszczony)',l:5,bpm:150,ts:3,rh:'Ab4:.5 G:.5 Ab:.5 G:.5 Ab:.5 Bb:.5 | C5:.5 Bb4:.5 Ab:.5 G:.5 Ab:.5 Bb:.5 | C5:.5 Db:.5 C:.5 Bb4:.5 Ab:.5 G:.5 | Ab:.5 Bb:.5 C5:.5 Eb:.5 Ab:.5 G:.5 | F:.5 Eb:.5 C:.5 Ab4:.5 F:.5 Eb:.5 | Db:3',lh:'Db:3 Db:3 Db:3 Ab7:3 Ab7:3 Db:3',tip:'Szybkie ósemki – graj z lekkim nadgarstkiem.'},
{t:'Boogie Express – obie ręce',a:'etiuda',l:5,bpm:140,ts:4,rh:'Eb5:.5 E:.5 G:.5 C6:.5 R:.5 A5:.5 G:1 | Eb:.5 E:.5 C:.5 A4:.5 C5:2 | Ab:.5 A:.5 C6:.5 A5:.5 R:.5 F:.5 Eb:1 | C:.5 A4:.5 C5:1 R:2 | Eb5:.5 E:.5 G:.5 C6:.5 R:.5 A5:.5 G:1 | Bb:.5 A:.5 G:.5 E:.5 D:.5 C:1.5',ln:'C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | F2:.5 A2:.5 C3:.5 D3:.5 Eb3:.5 D3:.5 C3:.5 A2:.5 | F2:.5 A2:.5 C3:.5 D3:.5 Eb3:.5 D3:.5 C3:.5 A2:.5 | C3:.5 E3:.5 G3:.5 A3:.5 Bb3:.5 A3:.5 G3:.5 E3:.5 | G2:.5 B2:.5 D3:.5 F3:.5 C3:.5 G2:.5 C3:1'},
{t:'Inwencja w stylu Bacha',a:'etiuda kontrapunktyczna',l:5,bpm:84,ts:4,rh:'R:.25 C5:.25 D:.25 E:.25 F:.25 D:.25 E:.25 C:.25 G:.5 C6:.5 B5:.5 C6:.5 | D:.25 G5:.25 A:.25 B:.25 C6:.25 A5:.25 B:.25 G:.25 D6:.5 G6:.5 F:.5 G:.5 | E6:2 C6:2',ln:'R:2 R:.25 C3:.25 D3:.25 E3:.25 F3:.25 D3:.25 E3:.25 C3:.25 | G3:.5 G2:.5 R:1 R:.25 G3:.25 A3:.25 B3:.25 C4:.25 A3:.25 B3:.25 G3:.25 | C4:2 C3:2'},
{t:'Ballada jazzowa',a:'etiuda jazzowa',l:5,bpm:72,ts:4,rh:'E5:1.5 D:.5 C:1 A4:1 | G:1.5 A:.5 B:1 D5:1 | C:3 R:.5 E:.5 | F:1.5 E:.5 D:1 F:1 | E:1.5 D:.5 C#:1 E:1 | D:4',lh:'Cmaj7:4 Am7:4 Dm7:2 G7:2 Fmaj7:4 Em7:2 A7:2 Dm7:4',tip:'Akordy 4-dźwiękowe: maj7, m7, 7.'},
{t:'Toccata „Lot trzmiela” (motyw)',a:'N. Rimski-Korsakow (uproszczony)',l:5,bpm:90,ts:4,rh:'E5:.25 D#:.25 D:.25 C#:.25 D:.25 C#:.25 C:.25 B4:.25 C5:.25 B4:.25 Bb:.25 A:.25 G#:.25 G:.25 F#:.25 F:.25 | E:.25 D#:.25 D:.25 C#:.25 D:.25 C#:.25 C:.25 B3:.25 C4:.25 C#:.25 D:.25 D#:.25 E:.25 F:.25 E:.25 D#:.25 | E:2 R:2',lh:'Am:4 Am:4 E:4',tip:'Chromatyka w szesnastkach – palcowanie 1-3 na czarnych.'},
{t:'Rapsodia improwizowana',a:'etiuda',l:5,bpm:80,ts:4,rh:'A4:.5 C5:.5 E:.5 A:.5 G:.5 E:.5 D:.5 C:.5 | D:.5 F:.5 A:.5 D6:.5 C:.5 A5:.5 G:.5 F:.5 | E:.5 G#:.5 B:.5 E6:.5 D:.5 B5:.5 G#:.5 E:.5 | A:4',ln:'A2+E3:2 A2+E3:2 | D2+A2:2 D2+A2:2 | E2+B2:2 E2+B2:2 | A1+A2:4',tip:'Arpeggia przez trzy oktawy – szybkie przesuwanie ręki.'},
);

// ---------- Generowane utwory (dopełnienie do 100) ----------
(() => {
  // Bach: Preludium C-dur – pierwsze 8 taktów (rozłożone akordy)
  const bach = [['C4','E4','G4','C5','E5'],['C4','D4','A4','D5','F5'],['B3','D4','G4','D5','F5'],['C4','E4','G4','C5','E5'],['C4','E4','A4','E5','A5'],['C4','D4','F#4','A4','D5'],['B3','D4','G4','D5','G5'],['B3','C4','E4','G4','C5']];
  const sB = SONGS.find(s => s.gen === 'bach');
  sB.rh = bach.map(b => [0,1].map(() => 'R:.5 ' + [2,3,4,2,3,4].map(i => b[i] + ':.25').join(' ')).join(' ')).join(' | ');
  sB.ln = bach.map(b => { const lo = P.name(P.parseNote(b[0]) - 12).replace('H','B'); const lo2 = P.name(P.parseNote(b[1]) - 12).replace('H','B'); return `${lo}:.5 ${lo2}:1.5 ${lo}:.5 ${lo2}:1.5`; }).join(' | ');
  sB.tip = 'Prawa ręka gra rozłożony akord, lewa trzyma bas.';
  // Beethoven: Sonata księżycowa – triole na tle basu
  const moon = [['G#3','C#4','E4'],['G#3','C#4','E4'],['A3','C#4','E4'],['A3','D4','F#4'],['G#3','C4','F#4'],['G#3','C#4','E4'],['G#3','C#4','D#4'],['F#3','C4','D#4']];
  const sM = SONGS.find(s => s.gen === 'moon');
  const t3 = n => n + ':' + (1/3);
  const bar = arr => arr.flat().map(t3).join(' ');
  sM.rh = [bar([moon[0],moon[0],moon[0],moon[0]]), bar([moon[1],moon[1],moon[1],moon[1]]), bar([moon[2],moon[2],moon[3],moon[3]]), bar([moon[4],moon[5],moon[6],moon[7]]), bar([moon[0],moon[0],moon[0],moon[0]])].join(' | ');
  sM.ln = ['C#3+C#2:4','B2+B1:4','A2+A1:2 F#2+F#1:2','G#2+G#1:4','C#3+C#2:4'].join(' | ');
  sM.tip = 'Triole prawej ręki muszą płynąć równo, jak szum fal.';

  // Etiudy generowane: deterministyczny generator melodii na tle progresji akordów
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const KEYS = {C:[0,2,4,5,7,9,11],G:[7,9,11,0,2,4,6],F:[5,7,9,10,0,2,4],D:[2,4,6,7,9,11,1],Am:[9,11,0,2,4,5,7],Em:[4,6,7,9,11,0,2],Dm:[2,4,5,7,9,10,0]};
  const PROG = {C:['C','F','G','C','Am','F','G','C'],G:['G','C','D','G','Em','C','D','G'],F:['F','Bb','C','F','Dm','Bb','C','F'],D:['D','G','A','D','Bm','G','A','D'],Am:['Am','Dm','E','Am','F','Dm','E','Am'],Em:['Em','Am','B','Em','C','Am','B','Em'],Dm:['Dm','Gm','A','Dm','Bb','Gm','A','Dm']};
  const RHY = {1:[[1,1,1,1],[2,1,1],[1,1,2],[2,2]],2:[[1,1,1,1],[2,1,1],[.5,.5,1,2],[1,1,2],[1.5,.5,2]],3:[[.5,.5,1,1,1],[1.5,.5,1,1],[.5,.5,.5,.5,2],[1,.5,.5,2]],4:[[.5,.5,.5,.5,1,1],[.75,.25,1,.5,.5,1],[.25,.25,.5,1,2],[1.5,.5,.5,.5,1]],5:[[.25,.25,.25,.25,.5,.5,1,1],[.5,.25,.25,.5,.5,2],[.25,.25,.25,.25,.25,.25,.25,.25,2]]};
  const NAMESX = ['C','C#','D','D#','E','F','F#','G','G#','A','Bb','B'];
  const nm = m => NAMESX[m % 12] + (Math.floor(m / 12) - 1);
  const NAMES_T = {1:['Spacer','Krople','Zegar','Huśtawka'],2:['Poranek','Kołysanka','Wędrówka','Taniec','Sygnał'],3:['Pejzaż','Rondo','Zabawa','Mgła'],4:['Fantazja','Kaprys','Scherzo','Pieśń'],5:['Toccatina','Burza','Wir','Etiuda koncertowa']};
  const plan = {1:['C','G','C','F'],2:['G','F','Am','D'],3:['Em','D','Dm','G'],4:['Am','F','D','Em'],5:['C','Dm','G','Am']};
  const have = l => SONGS.filter(s => s.l === l).length;
  for (let l = 1; l <= 5; l++) {
    let k = 0;
    while (have(l) < 20) {
      const key = plan[l][k % plan[l].length], sc = KEYS[key], prog = PROG[key];
      const minor = /m$/.test(key), tonic = sc[0];
      const pool = []; for (let m = 59; m <= (l < 3 ? 74 : 81); m++) if (sc.includes(m % 12)) pool.push(m);
      let cur = pool.indexOf(pool.find(m => m % 12 === tonic && m >= 60)), rh = [], bars = l < 3 ? 8 : 8;
      for (let b = 0; b < bars; b++) {
        const rr = RHY[l][Math.floor(rnd() * RHY[l].length)], ch = P.chord(prog[b]).map(x => x % 12);
        const last = b === bars - 1;
        const r = last ? [4] : rr;
        r.forEach((d, i) => {
          if (last) { cur = pool.findIndex(m => m % 12 === tonic && Math.abs(pool.indexOf(m) - cur) < 7); if (cur < 0) cur = pool.findIndex(m => m % 12 === tonic); }
          else if (i === 0) { // mocna część taktu: najbliższy dźwięk akordu
            let best = cur, bd = 99; pool.forEach((m, j) => { if (ch.includes(m % 12) && Math.abs(j - cur) < bd) { bd = Math.abs(j - cur); best = j; } }); cur = best;
          } else { const step = l <= 2 ? [-1, 1, -1, 1, 2, -2][Math.floor(rnd() * 6)] : [-1, 1, 2, -2, 3, -3, 1, -1][Math.floor(rnd() * 8)]; cur = Math.max(0, Math.min(pool.length - 1, cur + step)); }
          rh.push(nm(pool[cur]) + ':' + d);
        });
        rh.push('|');
      }
      const title = `${NAMES_T[l][k % NAMES_T[l].length]} ${key.replace(/m$/, '-moll').replace(/^([A-G]b?)$/, '$1-dur')}`;
      const s = { t: title, a: 'etiuda (generowana)', l, bpm: [0, 80, 92, 100, 108, 116][l], ts: 4, rh: rh.join(' ') };
      if (l <= 2) s.lh = prog.map(c => c + ':4').join(' ');
      else { // lewa ręka zapisana nutami: bas + wzór
        s.ln = prog.map(c => { const n = P.chord(c, 48).map(nm); return l === 3 ? `${n[0]}:2 ${n[1]}+${n[2]}:2` : l === 4 ? `${n[0]}:.5 ${n[2]}:.5 ${n[1]}:.5 ${n[2]}:.5 ${n[0]}:.5 ${n[2]}:.5 ${n[1]}:.5 ${n[2]}:.5` : `${nm(P.chord(c, 36)[0])}:1 ${n.join('+')}:1 ${n[0]}:1 ${n.join('+')}:1`; }).join(' | ');
      }
      SONGS.push(s); k++;
    }
  }
  SONGS.forEach((s, i) => s.id = 's' + i);
})();
