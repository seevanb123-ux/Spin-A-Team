/* UEFA Champions League 2026/27 — all 36 league-phase clubs (pots confirmed at the 27 Aug 2026 draw).
   21 clubs are shared with the domestic modes; the other 15 are defined here. */
(function () {
  const T = (n, kit, sq, lg) => SAT.team(n, kit, sq, { league: lg });
  const extras = [
    T('Sporting CP', { p: 'hoops', a: '#008057', b: '#FFFFFF', n: 9, s: '#008057', c: '#FFFFFF' },
      'GK Rui Silva 80;GK Diego Callai 66;CB Gonçalo Inácio 82 p;CB Zeno Debast 79;CB Eduardo Quaresma 78;CB Ibrahima Ba 74;RB Iván Fresneda 76;RB Georgios Vagiannidis 76;LB Nuno Santos 74;LWB Maximiliano Araújo 81 f;RWB Geny Catamo 79;DM Sergi Altimira 74;CM João Simões 78;CM Silas Andersen 72;CM Issa Doumbia 73;CM Pedro Lima 70;AM Rodrigo Zalazar 79 p;LW Luis Guilherme 76;RW Nestory Irankunda 74;RW Rafael Nel 70;ST Luis Suárez 80;ST Fotis Ioannidis 79', 'Liga Portugal'),
    T('Porto', { p: 'stripes', a: '#FFFFFF', b: '#0047AB', n: 9, s: '#0047AB', c: '#0047AB' },
      'GK Diogo Costa 85;GK Cláudio Ramos 72;CB Jakub Kiwior 80;CB Jan Bednarek 79;CB Nehuén Pérez 78;CB Dominik Prpić 76;CB Chris Smalling 74;RB Martim Fernandes 78;RB Alberto Costa 77;LB Francisco Moura 79;LB Zaidu Sanusi 75;DM Alan Varela 81;DM Pablo Rosario 76;CM Victor Froholdt 81;CM Gabri Veiga 80 p;CM Hwang In-beom 77;CM Vasco Sousa 75;LW Borja Sainz 80 d;LW Pepê 80;RW William Gomes 79 f;LW Oskar Pietuszewski 74;ST Samu Aghehowa 82 h;ST André Silva 75;ST Gabriel Mec 70', 'Liga Portugal'),
    T('PSV Eindhoven', { p: 'stripes', a: '#ED1C24', b: '#FFFFFF', n: 9, s: '#ED1C24', c: '#111111' },
      'GK Matěj Kovář 79;GK Nick Olij 72;CB Ryan Flamingo 78;CB Yarek Gasiorowski 77;CB Armando Obispo 75;CB Adamo Nagalo 74;RB Sergiño Dest 79;RB Kiliann Sildillia 75;LB Mauro Júnior 77;LB Filip Kostić 75;DM Jerdy Schouten 80;DM Kodai Sano 74;CM Guus Til 79;CM Sven Mijnans 77;AM Paul Wanner 78;LW Ivan Perišić 79;LW Ruben van Bommel 77;RW Dennis Man 77;RW Esmir Bajraktarević 75;RW Sami Ouaissa 74;ST Ricardo Pepi 79;ST Alassane Pléa 73;ST Sam Lammers 72;ST Mikkel Bro Hansen 70', 'Eredivisie'),
    T('Club Brugge', { p: 'stripes', a: '#0067B1', b: '#111111', n: 7, s: '#0067B1', c: '#111111' },
      'GK Yann Sommer 78;GK Nordin Jackers 74;CB Joel Ordóñez 79;CB Jorne Spileers 76;CB Brandon Mechele 75;CB Lee Han-beom 72;RB Hugo Siquet 75;RB Kyriani Sabbe 74;LB Joaquin Seys 74;LB Matteo Dams 70;DM Cheveyo Tsawa 75;CM Hugo Vetlesen 77;CM Freddie Potts 72;CM Félix Lemaréchal 72;CM Lynnt Audoor 70;CM Alejandro Granados 70;AM Hans Vanaken 78 p;RW Carlos Forbs 79 f;RW Mamadou Diakhon 75 f;LW Jan Virgili 74;ST Romeo Vermant 76;ST Nicolò Tresoldi 76;RW Wisdom Mike 68', 'Belgian Pro League'),
    T('Feyenoord', { p: 'halves', a: '#FFFFFF', b: '#E2001A', s: '#111111', c: '#111111' },
      'GK Tjark Ernst 76;GK Florian Kastenmeier 70;RB Givairo Read 77 f;RB Bart Nieuwkoop 72;RB Mats Deijl 72;CB Tsuyoshi Watanabe 77;CB Jeremiah St. Juste 76;CB Thomas Beelen 75;CB Thijs Kraaijeveld 73;CB Mika Mármol 72;LB Jordan Bos 76;LB Javi López 73;LB Gijs Smal 72;DM Oussama Targhalline 76;DM Charles Vanhoutte 75;CM Jakub Moder 76;CM Gjivai Zechiël 74;AM Sem Steijn 78;RW Anis Hadj Moussa 78 d;LW Luciano Valente 77;LW Gonçalo Borges 74;LW Reiss Nelson 74;LW Gaoussou Diarra 72;ST Nacho Ferri 72;ST Shaqueel van Persie 70', 'Eredivisie'),
    T('Bodø/Glimt', { p: 'plain', a: '#FFE500', s: '#FFE500', c: '#111111', cu: '#111111' },
      'GK Nikita Haikin 77;GK Julian Faye Lund 66;CB Odin Bjørtuft 74;CB Villads Nielsen 73;CB Jostein Gundersen 73;CB Isak Dybvik Määttä 70;RB Fredrik Sjøvold 73;LB Fredrik André Bjørkan 74;LB Haitam Aleesami 71;DM Patrick Berg 77;CM Sondre Brunstad Fet 76 p;CM Sondre Auklend 73;CM Ulrik Saltnes 72;AM Håkon Evjen 76;LW Jens Petter Hauge 78;RW Ole Didrik Blomberg 74;LW Joel Mvuka 72;ST Andreas Helmersen 73;ST Ola Brynhildsen 72', 'Eliteserien'),
    T('Fenerbahçe', { p: 'stripes', a: '#FFED00', b: '#002D72', n: 7, s: '#002D72', c: '#002D72' },
      'GK Ederson 85 e;GK Mert Günok 74;CB Milan Škriniar 81;CB Nathan Aké 80;CB Jayden Oosterwolde 78;CB Yiğit Demir 72;RB Nélson Semedo 77;RB Mert Müldür 77;LB Archie Brown 77;LB Levent Mercan 73;DM N\'Golo Kanté 80 x;DM İsmail Yüksek 76;CM Mattéo Guendouzi 81;CM Mert Hakan Yandaş 72;CM Bartuğ Elmaz 70;AM Marco Asensio 80 p;RW Mason Greenwood 83 k;LW Kerem Aktürkoğlu 79 f;RW Dorgeles Nene 77;RW İrfan Kahveci 76;RW Oğuz Aydın 74;ST Romelu Lukaku 79 h;ST Vedat Muriqi 76 h', 'Süper Lig'),
    T('Galatasaray', { p: 'halves', a: '#A90432', b: '#FDB912', s: '#A90432', c: '#FDB912' },
      'GK Uğurcan Çakır 81;GK Günay Güvenç 72;CB Davinson Sánchez 80;CB Abdülkerim Bardakcı 76;CB Kaan Ayhan 75;RB Wilfried Singo 80;LB Ismail Jakobs 77;LB Eren Elmalı 75;LB Kazımcan Karataş 72;DM Lucas Torreira 79;DM Mario Lemina 78;DM Eyüp Aydın 72;CM Gabriel Sara 81 p;CM İlkay Gündoğan 81 p;CM Renato Nhaga 72;AM Aleksey Batrakov 78 d;LW Rafael Leão 84 f;RW Leroy Sané 82 f;LW Barış Alper Yılmaz 79 f;LW Yunus Akgün 78;RW Roland Sallai 77;ST Victor Osimhen 86 kh;ST Deniz Gül 72', 'Süper Lig'),
    T('Shakhtar Donetsk', { p: 'stripes', a: '#F37021', b: '#111111', n: 9, s: '#F37021', c: '#111111' },
      'GK Dmytro Riznyk 76;GK Kiril Fesyun 68;CB Valeriy Bondar 77;CB Marlon Santos 74;CB Alan Matturro 73;CB Irakli Azarovi 72;CB Alaa Ghram 70;RB Vinicius Tobias 75;RB Oleksandr Karavayev 72;LB Mykola Matviyenko 76;LB Pedro Henrique 73;CM Marlon Gomes 76;CM Oleh Ocheretko 74;CM Lucas Ferreira 74;CM Dmytro Kryskiv 73;CM Yehor Nazaryna 72;CM Viktor Tsukanov 70;AM Pedrinho 78 d;AM Isaque 72;AM Gabriel Carvalho 72;LW Eguinaldo 77 f;RW Alisson 76 d;LW Newerton 74;ST Lassina Traoré 76;ST Kauã Elias 75;ST Prosper Obah 70', 'Ukrainian Premier League'),
    T('Slavia Prague', { p: 'halves', a: '#FFFFFF', b: '#E30613', s: '#E30613', c: '#E30613' },
      'GK Jakub Markovič 74;GK Ondřej Kolář 72;CB David Zima 76;CB Igoh Ogbu 74;CB Štěpán Chaloupek 72;CB Tomáš Vlček 70;RB Tomáš Holeš 74;LB David Jurásek 73;LB Ange N\'Guessan 70;RB Mikuláš Konečný 68;RB Samuel Isife 68;DM Toumani Diakité 72;CM Lukáš Provod 76 p;CM Michal Sadílek 73;CM David Moses 72;CM Mubarak Suleiman 70;CM Wiktor Nowak 68;AM Oskar Kubiak 68;RW Ivan Schranz 74;ST Tomáš Chorý 75 h;ST Mojmír Chytil 74;ST Emmanuel Ayaosi 68', 'Czech First League'),
    T('Slovan Bratislava', { p: 'plain', a: '#69B3E7', s: '#69B3E7', c: '#FFFFFF', cu: '#FFFFFF' },
      'GK Dominik Takáč 72;GK Aleksandar Popović 68;CB Kevin Wimmer 70;CB Kenan Bajrić 70;CB Svetozar Marković 69;RB César Blackman 69;LB Jurij Medveděv 68;LB Sandro Cruz 67;LB Samuel Kozlovský 66;DM Rahim Ibrahim 70;DM Danylo Ihnatenko 70;CM Alen Mustafić 69;CM Peter Pokorný 68;CM Cristian Martínez 68;CM Artur Gajdoš 67;AM Tigran Barseghyan 72 p;LW Nino Marcelli 70;LW Alasana Yirajang 68;RW Kelvin Ofori 68;ST Mykola Kukharevych 71;ST Andraž Šporar 71;ST Roman Čerepkai 66', 'Slovak First League'),
    T('AEK Athens', { p: 'plain', a: '#FFDE00', s: '#FFDE00', c: '#111111', cu: '#111111' },
      'GK Thomas Strakosha 78;GK Alberto Brignoli 70;CB Harold Moukoudi 75;CB Filipe Relvas 75;CB Domagoj Vida 70;CB Martin Georgiev 70;RB Lazaros Rota 74;LB Stavros Pilios 72;LB Charalampos Lykogiannis 72;DM Kervin Arriaga 73;CM João Mário 77 p;CM Răzvan Marin 74;CM Kaan Kairinen 73;CM Hakim Sahabo 70;AM Lovro Majer 76 p;AM Petros Mantalos 71;RW Oleksandr Zubkov 74;RW Dereck Kutesa 73;LW Aboubakary Koïta 75 f;ST Luka Jović 75;ST Barnabás Varga 74;ST Frantzdy Pierrot 73 h;ST Zini 70', 'Super League Greece'),
    T('LASK', { p: 'stripes', a: '#111111', b: '#FFFFFF', n: 9, s: '#111111', c: '#FFFFFF' },
      'GK Tobias Schützenauer 68;GK Lukas Jungwirth 66;CB Andrés Andrade 69;CB Miguel Freckleton 66;CB Xavier Mbuyamba 66;CB Kasper Jørgensen 66;CB Manoël Verhaeghe 66;CB Alemão 66;CB Cheikne Kébé 65;RB Florian Flecker 67;RB Yvan Dibango 65;LB George Bello 69;CM Sascha Horvath 70 p;CM Kryštof Daněk 68;CM Melayro Bogarde 67;CM Alessandro Schöpf 67;CM Art Smakaj 66;DM Mohamed Sanogo 66;RW Moses Usor 70 f;ST Saša Kalajdžić 72 h;ST Samuel Adeniran 70;ST Christoph Lang 66;ST Filip Perović 66', 'Austrian Bundesliga'),
    T('Viking', { p: 'plain', a: '#0B2C6B', s: '#0B2C6B', c: '#FFFFFF', cu: '#FFFFFF' },
      'GK Arild Østbø 70;GK Ľubomír Belko 66;CB Henrik Heggheim 68;CB Viljar Vevatne 66;CB Anders Bærtelsen 66;CB Martin Ove Roseth 64;RB Gianni Stensness 68;RB Sondre Bjørshol 66;RB Herman Haugen 66;LB Kristoffer Haugen 68;CM Joe Bell 70;CM Kristoffer Askildsen 68;CM Simen Kvia-Egeskog 67;CM Henrik Bjørdal 66;CM Tobias Moi 64;AM Zlatko Tripić 70 p;RW Peter Christiansen 66;RW Amin Ćosić 64;ST Nicholas D\'Agostino 69;ST Veton Berisha 68;ST Erik Botheim 67;ST Romano Postema 66', 'Eliteserien'),
    T('Sabah', { p: 'plain', a: '#0E4C92', s: '#0E4C92', c: '#FFFFFF', cu: '#FFFFFF' },
      'GK Stas Pokatilov 64;GK Amin Ramazanov 60;CB Steve Solvet 63;CB Aden McCarthy 62;CB Rahman Dashdamirov 60;CB Erivaldo Almeida 61;CB Japhet Dungus 60;RB Akim Zedadka 63;LB Tymoteusz Puchacz 66;CM Zinédine Ould Khaled 63;CM Umarali Rakhmonaliev 62;CM Ivan Lepinjica 62;CM Veljko Simić 62;CM Du Queiroz 62;CM Rodrigo Fernandes 62;CM Aleksey Isayev 61;CM Abdulakh Khaybulayev 60;CM Rauf Rustamli 60;RW Kaheem Parris 64;LW Joy-Lance Mickels 64;RW Orphé Mbina 62;ST Christian Nwachukwu 64;ST Younes Lachaab 63;ST Carlos Eduardo 62', 'Azerbaijan Premier League')
  ];

  const shared = {
    pl: ['Arsenal', 'Aston Villa', 'Liverpool', 'Manchester City', 'Manchester United'],
    laliga: ['Atlético Madrid', 'Barcelona', 'Real Betis', 'Real Madrid', 'Villarreal'],
    seriea: ['Como', 'Inter', 'Napoli', 'Roma'],
    bundesliga: ['Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'VfB Stuttgart'],
    ligue1: ['Lens', 'Lille', 'Paris Saint-Germain']
  };
  const teams = [];
  Object.entries(shared).forEach(([mode, names]) => names.forEach(n => {
    const t = SAT.modes[mode] && SAT.modes[mode].teams.find(x => x.name === n);
    if (t) teams.push(t); else console.warn('UCL: missing', mode, n);
  }));
  teams.push(...extras);
  teams.sort((a, b) => a.name.localeCompare(b.name));
  SAT.addMode('ucl', { title: 'Champions League 26/27', sub: 'Europe', teams });
})();
