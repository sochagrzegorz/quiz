const rawTests = {
  A: {
    title: 'Test A',
    color: 'blue',
    choice: [
      ['Hoplita to:', ['sędzia na igrzyskach', 'ciężkozbrojny piechur', 'aktor w teatrze'], 1],
      ['Zwycięzca igrzysk dostawał:', ['wieniec oliwny', 'konia', 'złoty medal'], 0],
      ['Który z siedmiu cudów starożytnego świata można zobaczyć do dziś?', ['Kolos Rodyjski', 'latarnia na Faros', 'Wielka Piramida Cheopsa w Gizie'], 2],
      ['Według mitu Grecy zdobyli Troję dzięki:', ['słoniom bojowym', 'latarni morskiej', 'koniowi trojańskiemu'], 2],
      ['Bitwa pod Issos była w roku:', ['333 p.n.e.', '490 p.n.e.', '331 p.n.e.'], 0],
      ['W Atenach głosować mogli:', ['wszyscy mieszkańcy', 'dorośli mężczyźni, obywatele Aten', 'kobiety i niewolnicy'], 1],
      ['Igrzyska w Olimpii odbywały się na cześć:', ['Dionizosa', 'Zeusa', 'Ateny'], 1],
      ['Znakiem Apollina była:', ['sowa', 'błyskawica', 'lira'], 2],
      ['Filozofia to:', ['miłość do sportu', 'władza ludu', 'umiłowanie mądrości'], 2],
      ['Jak długo zwykle trwała kadencja ateńskiego urzędnika?', ['całe życie', 'jeden rok', 'dziesięć lat'], 1],
      ['Który ateński wódz przekonał Greków do bitwy morskiej pod Salaminą?', ['Temistokles', 'Herakles', 'Sokrates'], 0],
      ['Wiele miast założonych przez Aleksandra nazywało się:', ['Aleksandria', 'Sparta', 'Troja'], 0]
    ],
    truth: [
      ['Hoplici walczyli w falandze.', true],
      ['Ateny i Sparta były greckimi miastami-państwami.', true],
      ['Latarnia na Faros przetrwała do dziś.', false],
      ['W Atenach kobiety mogły głosować.', false],
      ['Aleksander Wielki był synem Filipa II.', true]
    ],
    fill: [['Umiłowanie mądrości to', 'filozofia'], ['Demokracja to władza', 'ludu'], ['Główny plac greckiego miasta to', 'agora']],
    words: ['ludu', 'agora', 'hellenizacja', 'filozofia', 'mit']
  },
  B: {
    title: 'Test B',
    color: 'green',
    choice: [
      ['Falanga to:', ['zwarty szyk żołnierzy', 'plac w mieście', 'rodzaj statku'], 0],
      ['Demokracja to:', ['władza króla', 'władza ludu', 'władza bogów'], 1],
      ['Nauczycielem Aleksandra był:', ['Arystoteles', 'Perykles', 'Homer'], 0],
      ['Zabawna sztuka, która wyśmiewa wady, to:', ['tragedia', 'komedia', 'mit'], 1],
      ['Bogiem ognia i kowali był:', ['Posejdon', 'Hermes', 'Hefajstos'], 2],
      ['Pod Termopilami walczyli Spartanie króla:', ['Peryklesa', 'Leonidasa', 'Filipa II'], 1],
      ['Latarnia na Faros stała przy porcie w:', ['Sparcie', 'Atenach', 'Aleksandrii'], 2],
      ['Nowożytne igrzyska odbyły się pierwszy raz:', ['w 1896 r. w Atenach', 'w 776 r. p.n.e.', 'w 323 r. p.n.e.'], 0],
      ['Jak nazywała się kraina, w której leżała Sparta?', ['Macedonia', 'Egipt', 'Lakonia'], 2],
      ['W którym kierunku od Aten leżała Macedonia?', ['na południe', 'na północ', 'na zachód'], 1],
      ['Najważniejszym bogiem był:', ['Ares', 'Hermes', 'Zeus'], 2],
      ['Starożytna Grecja leżała:', ['na południu Europy', 'na północy Europy', 'w środku Afryki'], 0]
    ],
    truth: [
      ['Pod Maratonem wygrali Persowie.', false],
      ['Igrzyska w Olimpii odbywały się co 4 lata.', true],
      ['Greccy bogowie byli śmiertelni.', false],
      ['Iliada opowiada o wojnie trojańskiej.', true],
      ['W Atenach kobiety mogły głosować.', false]
    ],
    fill: [['Opowieść o bogach i herosach to', 'mit'], ['Wzgórze ze świątyniami w Atenach to', 'akropol'], ['Przejmowanie greckiego języka i zwyczajów to', 'hellenizacja']],
    words: ['mit', 'akropol', 'hellenizacja', 'ludu', 'filozofia']
  },
  C: {
    title: 'Test C',
    color: 'violet',
    choice: [
      ['Według mitu Grecy zdobyli Troję dzięki:', ['słoniom bojowym', 'koniowi trojańskiemu', 'latarni morskiej'], 1],
      ['Igrzyska w Olimpii odbywały się na cześć:', ['Ateny', 'Dionizosa', 'Zeusa'], 2],
      ['Starożytna Grecja leżała:', ['na północy Europy', 'w środku Afryki', 'na południu Europy'], 2],
      ['Olimpiada to:', ['4 lata między igrzyskami', 'jeden dzień zawodów', 'rodzaj biegu'], 0],
      ['O wojnie, pokoju i podatkach w Atenach decydowało:', ['rada kapłanów', 'dwóch królów', 'zgromadzenie ludowe'], 2],
      ['Hoplita to:', ['ciężkozbrojny piechur', 'aktor w teatrze', 'sędzia na igrzyskach'], 0],
      ['W 480 r. p.n.e. Persami dowodził król:', ['Homer', 'Kserkses', 'Aleksander'], 1],
      ['Która konkurencja NIE należała do pięcioboju?', ['pływanie', 'bieg', 'zapasy'], 0],
      ['Latarnia na Faros stała przy porcie w:', ['Sparcie', 'Aleksandrii', 'Atenach'], 1],
      ['Która bogini była opiekunką Aten?', ['Afrodyta', 'Hera', 'Atena'], 2],
      ['Wiele miast założonych przez Aleksandra nazywało się:', ['Aleksandria', 'Troja', 'Sparta'], 0],
      ['Którą z tych rzek Aleksander przekroczył podczas wyprawy do Indii?', ['Wisła', 'Indus', 'Nil'], 1]
    ],
    truth: [
      ['Aleksander Wielki był synem Filipa II.', true],
      ['Kultura hellenistyczna łączy kulturę grecką i kultury Wschodu.', true],
      ['Teatr powstał w Sparcie.', false],
      ['Perykles był królem Sparty.', false],
      ['Ateny i Sparta były greckimi miastami-państwami.', true]
    ],
    fill: [['Zwarty szyk żołnierzy to', 'falanga'], ['Rada starszych w Sparcie to', 'geruzja'], ['Wiara w wielu bogów to', 'politeizm']],
    words: ['geruzja', 'filozofia', 'ludu', 'politeizm', 'falanga']
  },
  D: {
    title: 'Test D',
    color: 'orange',
    choice: [
      ['Heloci to:', ['królowie Sparty', 'kupcy z Aten', 'podbita ludność pracująca na roli'], 2],
      ['Jak długo zwykle trwała kadencja ateńskiego urzędnika?', ['dziesięć lat', 'całe życie', 'jeden rok'], 2],
      ['Który ateński polityk umacniał demokrację w V wieku p.n.e.?', ['Leonidas', 'Perykles', 'Kserkses'], 1],
      ['W którym kierunku od Aten leżała Macedonia?', ['na północ', 'na południe', 'na zachód'], 0],
      ['W Atenach głosować mogli:', ['dorośli mężczyźni, obywatele Aten', 'wszyscy mieszkańcy', 'kobiety i niewolnicy'], 0],
      ['Bóg mórz z trójzębem to:', ['Apollo', 'Hades', 'Posejdon'], 2],
      ['Teatr powstał w czasie świąt boga:', ['Dionizosa', 'Aresa', 'Zeusa'], 0],
      ['Latarnia na Faros stała przy porcie w:', ['Sparcie', 'Atenach', 'Aleksandrii'], 2],
      ['Który Grek zasłynął jako lekarz?', ['Hipokrates', 'Pitagoras', 'Myron'], 0],
      ['Władcą świata zmarłych był:', ['Ares', 'Hades', 'Apollo'], 1],
      ['Gdzie Aleksander pokonał Dariusza III w 331 roku p.n.e.?', ['Pod Maratonem', 'Pod Gaugamelą', 'Pod Termopilami'], 1],
      ['Jakie prawa mieli periojkowie w Sparcie?', ['Mogli zostać królami.', 'Byli wolni, ale nie mieli praw politycznych.', 'Byli niewolnikami.'], 1]
    ],
    truth: [
      ['Latarnia na Faros przetrwała do dziś.', false],
      ['W Atenach kobiety mogły głosować.', false],
      ['Hoplici walczyli w falandze.', true],
      ['Iliada opowiada o wojnie trojańskiej.', true],
      ['Teatr powstał w Sparcie.', false]
    ],
    fill: [['Wzgórze ze świątyniami w Atenach to', 'akropol'], ['Wiara w wielu bogów to', 'politeizm'], ['Zwarty szyk żołnierzy to', 'falanga']],
    words: ['ludu', 'hoplita', 'akropol', 'politeizm', 'falanga']
  }
};

export const tests = Object.fromEntries(Object.entries(rawTests).map(([key, test]) => {
  const questions = [
    ...test.choice.map(([question, options, answer]) => ({ section: 'Wybierz odpowiedź', kind: 'choice', question, options, answer })),
    ...test.truth.map(([question, answer]) => ({ section: 'Prawda czy fałsz', kind: 'truth', question, answer })),
    ...test.fill.map(([question, answer]) => ({ section: 'Uzupełnij zdanie', kind: 'fill', question, answer, words: test.words }))
  ];
  return [key, { ...test, questions }];
}));
