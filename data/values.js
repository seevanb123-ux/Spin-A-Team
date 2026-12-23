/* Spin-a-Team — player market values (€ millions) for Budget mode.
   Transfermarkt blocks automated access, so these are ESTIMATES set on Transfermarkt's scale:
   - notable players have a hand-set value (overrides below)
   - everyone else gets a value from their rating, scaled by league (Premier League clubs pay most)
   - Classic: values at the start of that season, in that era's money (Transfermarkt has no values before ~2004,
     so pre-2004 figures are estimated from the transfer fees of the time). */
(function () {
  const CURRENT = `
Bukayo Saka:140;Declan Rice:110;William Saliba:90;Gabriel Magalhães:70;Martin Ødegaard:70;Martín Zubimendi:70;Jurriën Timber:65;Eberechi Eze:65;Viktor Gyökeres:75;Kai Havertz:50;David Raya:40;Bruno Guimarães:70;Mikel Merino:40;Noni Madueke:50;Riccardo Calafiori:45;Myles Lewis-Skelly:55;Piero Hincapié:50;Ezri Konsa:40;Cristhian Mosquera:30;Christos Tzolis:30;Max Dowman:35;Ben White:30;Kepa Arrizabalaga:8;Illan Meslier:8;
Florian Wirtz:130;Alexander Isak:120;Hugo Ekitike:85;Ryan Gravenberch:90;Dominik Szoboszlai:85;Alexis Mac Allister:85;Bradley Barcola:80;Jeremie Frimpong:50;Milos Kerkez:45;Virgil van Dijk:20;Alisson Becker:12;Giorgi Mamardashvili:30;Cody Gakpo:60;Jérémy Jacquet:45;Giovanni Leoni:30;Ronald Araújo:35;Conor Bradley:35;Víctor Muñoz:30;Rio Ngumoha:30;Trey Nyoni:15;Federico Chiesa:10;Joe Gomez:20;Wataru Endo:5;Kostas Tsimikas:8;James McConnell:8;Freddie Woodman:1;
Erling Haaland:180;Elliot Anderson:110;Phil Foden:90;Rayan Cherki:75;Jérémy Doku:70;Antoine Semenyo:75;Joško Gvardiol:75;Rúben Dias:60;Marc Guéhi:60;Enzo Fernández:80;Rayan Aït-Nouri:45;Nico O'Reilly:60;Vitor Reis:35;Abdukodir Khusanov:40;Ayyoub Bouaddi:40;Gianluigi Donnarumma:40;Matheus Nunes:35;Rico Lewis:40;Mateo Kovačić:12;Iliman Ndiaye:45;Allan:25;Gerónimo Rulli:5;Marcus Bettinelli:1;
Cole Palmer:110;Moisés Caicedo:100;Estêvão:90;Morgan Rogers:85;João Pedro:75;Levi Colwill:55;Reece James:45;Maxence Lacroix:45;Jorrel Hato:45;Pedro Neto:50;Malo Gusto:40;Wesley Fofana:25;Jamie Gittens:45;Geovany Quenda:45;Roméo Lavia:30;Marco Palestra:35;Emiliano Martínez:15;Emmanuel Emegha:20;Valentín Barco:15;Josh Acheampong:20;Aarón Anselmino:15;Jordan Henderson:2;Danny Welbeck:1;Pep Chavarría:8;Mike Penders:8;Gabriel Slonina:4;
Bruno Fernandes:40;Bryan Mbeumo:70;Matheus Cunha:70;Benjamin Šeško:65;Carlos Baleba:70;Andrey Santos:55;Kobbie Mainoo:50;Leny Yoro:55;Senne Lammens:30;Matthijs de Ligt:35;Lisandro Martínez:25;Amad Diallo:45;Youri Tielemans:25;Patrick Dorgu:35;Ayden Heaven:25;Mason Mount:20;Marcus Rashford:35;Joshua Zirkzee:25;Diogo Dalot:25;Noussair Mazraoui:18;Harry Maguire:4;Luke Shaw:8;Manuel Ugarte:25;Harry Amass:15;Shea Lacey:10;Karl Darlow:1;
Micky van de Ven:70;Sandro Tonali:70;Xavi Simons:70;Mohammed Kudus:60;Mateus Fernandes:65;Lucas Bergvall:55;Pedro Porro:40;Jan Paul van Hecke:40;Archie Gray:45;Omar Marmoush:50;Dejan Kulusevski:40;James Maddison:35;Conor Gallagher:40;Dominic Solanke:35;Destiny Udogie:35;Mathys Tel:35;Wilson Odobert:25;Marcos Senesi:22;Andy Robertson:8;Richarlison:15;Rodrigo Bentancur:18;Antonín Kinský:20;Ben Davies:3;Mykhailo Mudryk:10;Tosin Adarabioyo:15;Martin Dúbravka:1;
Anthony Elanga:50;Tino Livramento:45;Lewis Hall:45;Sven Botman:40;Malick Thiaw:40;Newcastle United|Nico González:45;Joelinton:30;Lewis Miley:40;Yoane Wissa:30;Harvey Barnes:25;Nick Pope:10;Jacob Murphy:20;Jacob Ramsey:30;Amar Dedić:25;William Osula:20;Fabian Schär:3;Dan Burn:8;Joe Willock:15;
Boubacar Kamara:40;Amadou Onana:40;Pau Torres:30;Nicolas Jackson:45;Zion Suzuki:25;John McGinn:20;Johan Manzambi:40;Ian Maatsen:30;Leon Goretzka:15;João Gomes:35;Matty Cash:20;Victor Lindelöf:6;Taylor Harwood-Bellis:20;Tyrone Mings:5;Matteo Ruggeri:20;Ross Barkley:6;Lamare Bogarde:15;Emiliano Buendía:12;Tammy Abraham:15;Ibrahim Mbaye:25;Marco Bizot:2;
Morgan Gibbs-White:50;Murillo:50;Elliot Anderson:110;Dan Ndoye:35;Nikola Milenković:30;Liam Delap:35;Chris Wood:8;Adam Wharton:65;Ismaïla Sarr:30;Jean-Philippe Mateta:30;Jordan Pickford:15;Jarrad Branthwaite:45;Granit Xhaka:12;Habib Diarra:35;Noah Sadiki:30;Kaoru Mitoma:35;Carlos Baleba:70;Yankuba Minteh:40;Georginio Rutter:35;Luka Vušković:40;Bart Verbruggen:25;Igor Thiago:40;Caoimhín Kelleher:25;Alex Scott:40;António Silva:30;Justin Kluivert:35;Leif Davis:15;Hidemasa Morita:6;
Lamine Yamal:200;Pedri:140;Raphinha:80;Pau Cubarsí:90;Joan García:40;Jules Koundé:60;Alejandro Balde:50;Fermín López:70;Frenkie de Jong:40;Rodri:50;Dani Olmo:45;Gavi:50;Anthony Gordon:65;Karim Adeyemi:40;Marc Bernal:30;Eric García:25;Gerard Martín:25;João Cancelo:8;Andreas Christensen:10;Wojciech Szczęsny:1;Gabriel Jesus:15;Roony Bardghji:15;
Kylian Mbappé:180;Vinícius Júnior:150;Jude Bellingham:150;Federico Valverde:110;Arda Güler:90;Dean Huijsen:75;Aurélien Tchouaméni:70;Eduardo Camavinga:50;Álvaro Carreras:55;Trent Alexander-Arnold:60;Rodrygo:70;Éder Militão:30;Ibrahima Konaté:55;Marc Cucurella:40;Thibaut Courtois:15;Endrick:40;Denzel Dumfries:25;Antonio Rüdiger:5;Bernardo Silva:40;Brahim Díaz:25;Raúl Asencio:30;Ferland Mendy:8;Andriy Lunin:15;Yan Diomande:50;Thiago Pitarch:10;Carlos Espí:5;
Julián Álvarez:100;Pablo Barrios:60;Álex Baena:50;Dávid Hancko:40;Cristian Romero:45;Morten Hjulmand:50;Ademola Lookman:35;Jonathan David:45;Giuliano Simeone:40;Marcos Llorente:20;Alejandro Grimaldo:25;Johnny Cardoso:35;Jan Oblak:15;Lee Kang-in:30;Alexander Sørloth:15;Robin Le Normand:20;Marc Pubill:20;Koke:3;Rodrigo Mendoza:15;Obed Vargas:15;Juan Musso:3;
Nico Williams:70;Oihan Sancet:45;Mikel Jauregizar:40;Dani Vivian:35;Unai Simón:25;Iñaki Williams:15;Aitor Paredes:25;Aymeric Laporte:10;Alberto Moleiro:45;Pape Gueye:25;Georges Mikautadze:30;Renato Veiga:30;Logan Costa:25;Takefusa Kubo:35;Mikel Oyarzabal:30;Antony:25;Abde Ezzalzouli:30;Isco:4;Giovanni Lo Celso:10;Javi Guerra:30;Harvey Elliott:30;Yeremay Hernández:25;José Giménez:8;Pierre-Emerick Aubameyang:1;
Lautaro Martínez:90;Nicolò Barella:55;Alessandro Bastoni:70;Federico Dimarco:35;Hakan Çalhanoğlu:20;Marcus Thuram:55;Manuel Akanji:25;Francesco Pio Esposito:40;Yann Bisseck:35;Petar Sučić:35;Ange-Yoan Bonny:30;Curtis Jones:30;Henrikh Mkhitaryan:2;John Stones:15;
Mike Maignan:25;Christian Pulisic:40;Adrien Rabiot:15;Luka Modrić:3;Strahinja Pavlović:40;Mario Gila:35;Ardon Jashari:35;Gonçalo Ramos:30;Davide Bartesaghi:25;Alexis Saelemaekers:25;Pervis Estupiñán:15;Koni De Winter:20;Omari Hutchinson:30;
Kenan Yıldız:90;Bremer:35;Pierre Kalulu:35;Khéphren Thuram:40;Francisco Conceição:40;Edon Zhegrova:40;Nick Woltemade:70;Andrea Cambiaso:40;Manuel Locatelli:25;Guglielmo Vicario:25;Teun Koopmeiners:25;Randal Kolo Muani:30;Weston McKennie:15;Jhon Lucumí:25;Pape Matar Sarr:30;Kerim Alajbegović:25;
Scott McTominay:55;Kevin De Bruyne:8;Stanislav Lobotka:20;Alessandro Buongiorno:45;Sam Beukema:40;Rasmus Højlund:45;David Neres:30;Noa Lang:30;Frank Anguissa:15;Billy Gilmour:30;Giovanni Di Lorenzo:12;Amir Rrahmani:12;Vanja Milinković-Savić:18;Mathías Olivera:18;
Manu Koné:50;Mile Svilar:35;Matías Soulé:45;Evan Ndicka:30;Donyell Malen:35;Wesley:35;Gianluca Mancini:20;Paulo Dybala:6;
Nico Paz:80;Martin Baturina:40;Máximo Perrone:35;Moise Kean:30;Jesús Rodríguez:40;Samuele Ricci:30;Trevoh Chalobah:25;Assane Diao:35;Jean Butez:15;Robert Sánchez:12;Jacobo Ramón:25;
Charles De Ketelaere:45;Éderson:45;Giorgio Scalvini:35;Isak Hien:30;Marco Carnesecchi:30;Nikola Krstović:25;Gianluca Scamacca:20;Giacomo Raspadori:25;Franco Mastantuono:45;David de Gea:5;Nicolò Fagioli:25;Nicolò Rovella:35;Riccardo Orsolini:25;Lewis Ferguson:30;
Jamal Musiala:140;Michael Olise:140;Harry Kane:70;Joshua Kimmich:45;Aleksandar Pavlović:70;Luis Díaz:70;Dayot Upamecano:60;Jonathan Tah:40;Lennart Karl:60;Ismael Saibari:40;Alphonso Davies:35;Konrad Laimer:25;Josip Stanišić:30;Kim Min-jae:30;Tom Bischof:35;Manuel Neuer:3;Jonas Urbig:20;Serge Gnabry:20;Hiroki Ito:18;Sacha Boey:15;Nathaniel Brown:25;Sven Ulreich:1;
Nico Schlotterbeck:45;Jobe Bellingham:55;Ethan Nwaneri:55;Serhou Guirassy:40;Gregor Kobel:30;Maximilian Beier:35;Konstantinos Karetsas:40;Felix Nmecha:30;Waldemar Anton:25;Daniel Svensson:25;Carney Chukwuemeka:25;
Castello Lukeba:55;Antonio Nusa:50;Johan Bakayoko:40;Assan Ouédraogo:40;David Raum:25;Christoph Baumgartner:30;Christopher Nkunku:35;Neil El Aynaoui:30;Nicolas Seiwald:25;
Malik Tillman:45;Ibrahim Maza:40;Edmond Tapsoba:35;Jarell Quansah:40;Loïc Badé:30;Eliesse Ben Seghir:35;Patrik Schick:15;Aleix García:20;Christian Kofane:25;
Angelo Stiller:45;Deniz Undav:25;Bilal El Khannouss:30;Jamie Leweling:30;Maximilian Mittelstädt:20;Can Uzun:45;Jonathan Burkardt:30;Nnamdi Collins:30;Ritsu Dōan:20;Noah Atubolu:30;Said El Mala:40;
Paris Saint-Germain|Vitinha:110;João Neves:110;Khvicha Kvaratskhelia:90;Désiré Doué:110;Ousmane Dembélé:80;Nuno Mendes:70;Achraf Hakimi:60;Willian Pacho:60;Warren Zaïre-Emery:55;Lucas Chevalier:40;Fabián Ruiz:35;Ilya Zabarnyi:45;Marquinhos:15;Senny Mayulu:40;Dro Fernández:30;Lucas Beraldo:30;Maghnes Akliouche:45;Lucas Hernández:25;Matvey Safonov:15;Ferran Torres:25;Mika Godts:25;Quentin Ndjantou:15;Lucas Digne:3;
Amine Gouiri:30;Angel Gomes:30;Igor Paixão:30;Nayef Aguerd:15;Pierre-Emile Højbjerg:12;Lamine Camara:35;Vanderson:30;Folarin Balogun:30;Denis Zakaria:20;Christian Mawissa:25;Hákon Arnar Haraldsson:30;Alexsandro:30;Hamza Igamane:25;Berke Özer:15;Loïs Openda:30;Pavel Šulc:25;Tyler Morton:25;Keito Nakamura:20;Robin Risser:20;Florian Thauvin:8;Esteban Lepaul:20;Brice Samba:10;Olivier Giroud:1;
Victor Osimhen:70;Rafael Leão:60;Mason Greenwood:45;Aleksey Batrakov:40;Leroy Sané:15;Gabriel Sara:25;Wilfried Singo:20;İlkay Gündoğan:3;Gonçalo Inácio:45;Luis Suárez:30;Maximiliano Araújo:30;Diogo Costa:40;Samu Aghehowa:50;Victor Froholdt:40;Alan Varela:35;Gabri Veiga:25;Borja Sainz:25;Jakub Kiwior:20;Milan Škriniar:15;Fenerbahçe|Ederson:15;N'Golo Kanté:6;Nathan Aké:12;Mattéo Guendouzi:20;Marco Asensio:12;Romelu Lukaku:6;Carlos Forbs:25;Joel Ordóñez:25;Pedrinho:15;Valeriy Bondar:15;Anis Hadj Moussa:25;Givairo Read:25;Sem Steijn:18;Jerdy Schouten:20;Guus Til:12;Ricardo Pepi:18;Paul Wanner:20;Sergiño Dest:12;Ivan Perišić:2;Jens Petter Hauge:6;Sondre Brunstad Fet:6;Nikita Haikin:3;Patrick Berg:4;Yann Sommer:1`;

  const CLASSIC = `
2014|Manuel Neuer:30;2014|Philipp Lahm:35;2014|Toni Kroos:45;2014|Thomas Müller:60;2014|Mats Hummels:35;2014|Bastian Schweinsteiger:30;2014|Thiago Silva:50;2014|Javier Mascherano:25;2014|Mario Götze:50;2014|Ángel Di María:50;2014|Sergio Agüero:55;2010|Xavi:60;2010|Andrés Iniesta:60;2010|Iker Casillas:30;2010|David Villa:45;2010|Arjen Robben:40;2010|Wesley Sneijder:45;2010|Sergio Busquets:25;2006|Gianluigi Buffon:40;2006|Andrea Pirlo:18;2006|Francesco Totti:25;2006|Thierry Henry:50;2006|Ronaldinho:70;2018|Thibaut Courtois:60;2018|N'Golo Kanté:70;2018|Ivan Rakitić:45;2018|Raphaël Varane:60;2022|Antoine Griezmann:50;2022|Theo Hernández:60;2026|Emiliano Martínez:25;2026|Cristian Romero:60;
2026|Lamine Yamal:200;2026|Pedri:140;2026|Pau Cubarsí:90;2026|Rodri:90;2026|Nico Williams:70;2026|Lionel Messi:15;2026|Julián Álvarez:100;2026|Enzo Fernández:80;2026|Alexis Mac Allister:90;2026|Aymeric Laporte:12;2022|Lionel Messi:50;2022|Kylian Mbappé:160;2022|Ángel Di María:12;2022|Olivier Giroud:4;2022|Luka Modrić:10;2022|Joško Gvardiol:75;2018|Kylian Mbappé:120;2018|Antoine Griezmann:100;2018|Paul Pogba:90;2018|Kevin De Bruyne:150;2018|Eden Hazard:110;2018|Harry Kane:150;2018|Luka Modrić:25;2018|Vincent Kompany:15;2014|Lionel Messi:120;2014|Neymar:80;2014|James Rodríguez:30;2014|Arjen Robben:40;2014|Miroslav Klose:2;2010|Diego Forlán:12;2010|Thomas Müller:5;2010|Mesut Özil:15;2006|Cristiano Ronaldo:40;2006|Zinedine Zidane:10;2006|Fabio Cannavaro:15;2002|Ronaldo:40;2002|Ronaldinho:30;2002|Rivaldo:30;1998|Ronaldo:40;1998|Zinedine Zidane:30;1998|Thierry Henry:6;1994|Ronaldo:3;1994|Roberto Baggio:20;1990|Lothar Matthäus:8;1986|Diego Maradona:15;1970|Pelé:3;1958|Pelé:0.2;
1997/98|Ronaldo:28;1996/97|Thierry Henry:3;1996/97|David Trezeguet:1.5;1990/91|Diego Maradona:12;2002/03|Zlatan Ibrahimović:8;2001/02|Robin van Persie:1.5;2018/19|Frenkie de Jong:60;2018/19|Matthijs de Ligt:50;2020/21|Erling Haaland:100;2020/21|Jude Bellingham:35;2020/21|Jamal Musiala:10;2020/21|Cristiano Ronaldo:60;2021/22|Zlatan Ibrahimović:4;2021/22|Olivier Giroud:5;2020/21|Burak Yılmaz:3;2020/21|José Fonte:2;2020/21|Edinson Cavani:12;2024/25|Son Heung-min:40;2023/24|Luuk de Jong:3;2010/11|Alessandro Nesta:6;2004/05|Michael Essien:30;2008/09|Robinho:40;2019/20|Kai Havertz:90;2016/17|Dele Alli:50;2017/18|Alisson:40;2018/19|Nicolas Pépé:25;
2003/04|Thierry Henry:60;2003/04|Patrick Vieira:40;2003/04|Robert Pires:30;2003/04|Dennis Bergkamp:8;2003/04|Sol Campbell:18;2003/04|Ashley Cole:20;2003/04|Freddie Ljungberg:22;2003/04|Jens Lehmann:6;2003/04|Kolo Touré:12;2003/04|Gilberto Silva:14;2003/04|José Antonio Reyes:20;
2002/03|Zinedine Zidane:70;2002/03|Ronaldo:75;2002/03|Luís Figo:55;2002/03|Raúl:60;2002/03|Roberto Carlos:30;2002/03|Iker Casillas:25;2002/03|Claude Makélélé:18;2002/03|Guti:12;
1998/99|David Beckham:30;1998/99|Roy Keane:18;1998/99|Jaap Stam:18;1998/99|Ryan Giggs:22;1998/99|Dwight Yorke:20;1998/99|Peter Schmeichel:6;1998/99|Paul Scholes:15;1998/99|Andy Cole:15;1998/99|Teddy Sheringham:5;1998/99|Ole Gunnar Solskjær:8;1998/99|Gary Neville:10;1998/99|Denis Irwin:4;
2004/05|Frank Lampard:35;2004/05|John Terry:30;2004/05|Arjen Robben:30;2004/05|Didier Drogba:30;2004/05|Petr Čech:18;2004/05|Claude Makélélé:15;2004/05|Ricardo Carvalho:25;2004/05|Damien Duff:20;2004/05|Steven Gerrard:40;2004/05|Xabi Alonso:20;2004/05|Jamie Carragher:15;2004/05|Joe Cole:20;
2007/08|Cristiano Ronaldo:70;2007/08|Wayne Rooney:50;2007/08|Rio Ferdinand:30;2007/08|Nemanja Vidić:25;2007/08|Carlos Tevez:30;2007/08|Patrice Evra:20;2007/08|Michael Carrick:18;2007/08|Paul Scholes:10;2007/08|Edwin van der Sar:4;2007/08|Owen Hargreaves:20;2007/08|Ryan Giggs:8;
2008/09|Lionel Messi:80;2008/09|Xavi:40;2008/09|Andrés Iniesta:50;2008/09|Samuel Eto'o:35;2008/09|Dani Alves:25;2008/09|Thierry Henry:18;2008/09|Gerard Piqué:8;2008/09|Sergio Busquets:3;2008/09|Carles Puyol:20;2008/09|Yaya Touré:25;2008/09|Víctor Valdés:15;
2009/10|Wesley Sneijder:25;2009/10|Samuel Eto'o:35;2009/10|Diego Milito:20;2009/10|Maicon:30;2009/10|Júlio César:18;2009/10|Lúcio:15;2009/10|Javier Zanetti:5;2009/10|Mario Balotelli:15;
2011/12|Juan Mata:30;2011/12|Didier Drogba:15;2011/12|Frank Lampard:18;2011/12|Fernando Torres:30;2011/12|John Terry:15;2011/12|Ashley Cole:18;2011/12|Petr Čech:18;2011/12|David Luiz:25;2011/12|Sergio Agüero:45;2011/12|David Silva:35;2011/12|Yaya Touré:35;2011/12|Vincent Kompany:30;2011/12|Joe Hart:18;2011/12|Samir Nasri:25;2011/12|Mario Balotelli:30;2011/12|Carlos Tevez:25;2011/12|Edin Džeko:25;
2012/13|Franck Ribéry:40;2012/13|Arjen Robben:30;2012/13|Thomas Müller:45;2012/13|Manuel Neuer:30;2012/13|Philipp Lahm:25;2012/13|Bastian Schweinsteiger:35;2012/13|Toni Kroos:30;2012/13|Javi Martínez:35;2012/13|Mario Mandžukić:18;2012/13|David Alaba:25;2012/13|Mario Götze:37;2012/13|Marco Reus:35;2012/13|Robert Lewandowski:30;2012/13|Mats Hummels:30;2012/13|İlkay Gündoğan:25;
2013/14|Diego Costa:25;2013/14|Thibaut Courtois:20;2013/14|Diego Godín:20;2013/14|Koke:30;2013/14|Arda Turan:25;2013/14|Filipe Luís:15;2013/14|David Villa:7;
2014/15|Lionel Messi:120;2014/15|Neymar:80;2014/15|Luis Suárez:70;2014/15|Andrés Iniesta:40;2014/15|Sergio Busquets:40;2014/15|Ivan Rakitić:30;2014/15|Gerard Piqué:30;2014/15|Jordi Alba:25;2014/15|Marc-André ter Stegen:12;2014/15|Javier Mascherano:18;2014/15|Dani Alves:15;2014/15|Xavi:8;
2015/16|Jamie Vardy:4;2015/16|Riyad Mahrez:4.5;2015/16|N'Golo Kanté:6;2015/16|Kasper Schmeichel:6;2015/16|Danny Drinkwater:3;2015/16|Wes Morgan:2;2015/16|Robert Huth:2.5;2015/16|Shinji Okazaki:7;2015/16|Christian Fuchs:3;2015/16|Marc Albrighton:2;
2016/17|Kylian Mbappé:5;2016/17|Bernardo Silva:22;2016/17|Thomas Lemar:15;2016/17|Fabinho:25;2016/17|Tiemoué Bakayoko:6;2016/17|Benjamin Mendy:12;2016/17|Radamel Falcao:12;2016/17|Kamil Glik:12;2016/17|João Moutinho:15;2016/17|Djibril Sidibé:10;2016/17|Danijel Subašić:5;
2016/17|Cristiano Ronaldo:110;2016/17|Gareth Bale:80;2016/17|Luka Modrić:40;2016/17|Toni Kroos:55;2016/17|Sergio Ramos:35;2016/17|Marcelo:35;2016/17|Karim Benzema:45;2016/17|Raphaël Varane:40;2016/17|Casemiro:30;2016/17|Isco:30;2016/17|Dani Carvajal:25;2016/17|Keylor Navas:15;2016/17|Marco Asensio:15;2016/17|Mateo Kovačić:20;2016/17|James Rodríguez:45;2016/17|Álvaro Morata:30;2016/17|Pepe:8;
2016/17|Paulo Dybala:65;2016/17|Gonzalo Higuaín:75;2016/17|Miralem Pjanić:50;2016/17|Leonardo Bonucci:35;2016/17|Giorgio Chiellini:15;2016/17|Gianluigi Buffon:4;2016/17|Alex Sandro:30;2016/17|Sami Khedira:20;2016/17|Mario Mandžukić:20;2016/17|Juan Cuadrado:20;2016/17|Dani Alves:8;2016/17|Andrea Barzagli:3;2016/17|Claudio Marchisio:25;
2018/19|Mohamed Salah:150;2018/19|Sadio Mané:100;2018/19|Roberto Firmino:80;2018/19|Virgil van Dijk:75;2018/19|Alisson:70;2018/19|Andrew Robertson:40;2018/19|Trent Alexander-Arnold:40;2018/19|Fabinho:45;2018/19|Jordan Henderson:30;2018/19|Georginio Wijnaldum:35;2018/19|Naby Keïta:60;2018/19|Joël Matip:25;2018/19|Joe Gomez:25;2018/19|Xherdan Shaqiri:18;2018/19|James Milner:6;2018/19|Dejan Lovren:18;2018/19|Divock Origi:10;
2018/19|Kevin De Bruyne:150;2018/19|Sergio Agüero:85;2018/19|Raheem Sterling:100;2018/19|Leroy Sané:100;2018/19|David Silva:60;2018/19|Bernardo Silva:70;2018/19|Aymeric Laporte:65;2018/19|Ederson:50;2018/19|Kyle Walker:50;2018/19|Fernandinho:25;2018/19|John Stones:50;2018/19|Gabriel Jesus:70;2018/19|Riyad Mahrez:60;2018/19|İlkay Gündoğan:40;2018/19|Vincent Kompany:12;2018/19|Nicolás Otamendi:30;2018/19|Benjamin Mendy:30;2018/19|Phil Foden:20;
2018/19|Eden Hazard:150;2018/19|N'Golo Kanté:100;2018/19|Jorginho:50;2018/19|Mateo Kovačić:40;2018/19|Willian:50;2018/19|Antonio Rüdiger:45;2018/19|David Luiz:25;2018/19|Marcos Alonso:35;2018/19|César Azpilicueta:40;2018/19|Kepa Arrizabalaga:45;2018/19|Olivier Giroud:15;2018/19|Gonzalo Higuaín:50;2018/19|Pedro:25;2018/19|Ross Barkley:25;2018/19|Ruben Loftus-Cheek:25;2018/19|Andreas Christensen:35;2018/19|Callum Hudson-Odoi:10;
2019/20|Robert Lewandowski:65;2019/20|Joshua Kimmich:80;2019/20|Serge Gnabry:70;2019/20|Thomas Müller:25;2019/20|Manuel Neuer:18;2019/20|David Alaba:55;2019/20|Kingsley Coman:60;2019/20|Alphonso Davies:12;2019/20|Leon Goretzka:50;2019/20|Thiago:60;2019/20|Philippe Coutinho:80;2019/20|Ivan Perišić:30;2019/20|Benjamin Pavard:35;2019/20|Lucas Hernández:80;2019/20|Niklas Süle:50;2019/20|Jérôme Boateng:18;2019/20|Corentin Tolisso:30;
2019/20|Kylian Mbappé:200;2019/20|Neymar:180;2019/20|Ángel Di María:35;2019/20|Marquinhos:70;2019/20|Marco Verratti:70;2019/20|Mauro Icardi:70;2019/20|Edinson Cavani:35;2019/20|Thiago Silva:12;2019/20|Keylor Navas:20;2019/20|Presnel Kimpembe:40;2019/20|Leandro Paredes:35;2019/20|Idrissa Gueye:35;
2022/23|Erling Haaland:150;2022/23|Kevin De Bruyne:85;2022/23|Rodri:80;2022/23|Phil Foden:110;2022/23|Rúben Dias:75;2022/23|Bernardo Silva:80;2022/23|Jack Grealish:70;2022/23|Riyad Mahrez:30;2022/23|İlkay Gündoğan:25;2022/23|John Stones:40;2022/23|Kyle Walker:25;2022/23|Manuel Akanji:30;2022/23|Ederson:40;2022/23|Aymeric Laporte:40;2022/23|Julián Álvarez:60;2022/23|Kalvin Phillips:40;2022/23|Nathan Aké:30;2022/23|Rico Lewis:5;2022/23|Stefan Ortega:4;
2023/24|Florian Wirtz:85;2023/24|Jeremie Frimpong:40;2023/24|Alejandro Grimaldo:25;2023/24|Granit Xhaka:20;2023/24|Jonathan Tah:25;2023/24|Edmond Tapsoba:35;2023/24|Victor Boniface:18;2023/24|Piero Hincapié:40;2023/24|Exequiel Palacios:30;2023/24|Jonas Hofmann:15;2023/24|Robert Andrich:15;2023/24|Lukáš Hrádecký:4;2023/24|Odilon Kossounou:30;2023/24|Patrik Schick:22;
2024/25|Vitinha:50;2024/25|João Neves:60;2024/25|Ousmane Dembélé:60;2024/25|Khvicha Kvaratskhelia:80;2024/25|Désiré Doué:45;2024/25|Achraf Hakimi:60;2024/25|Nuno Mendes:55;2024/25|Marquinhos:30;2024/25|Willian Pacho:30;2024/25|Gianluigi Donnarumma:45;2024/25|Warren Zaïre-Emery:60;2024/25|Bradley Barcola:60;2024/25|Fabián Ruiz:35;2024/25|Gonçalo Ramos:40;2024/25|Senny Mayulu:3;
1988/89|Marco van Basten:6;1988/89|Ruud Gullit:7;1988/89|Franco Baresi:4;1988/89|Paolo Maldini:4;1988/89|Frank Rijkaard:5;1986/87|Diego Maradona:10;1986/87|Bruno Giordano:3;1986/87|Andrea Carnevale:2.5;
1994/95|Jari Litmanen:5;1994/95|Marc Overmars:6;1994/95|Patrick Kluivert:3;1994/95|Edgar Davids:4;1994/95|Clarence Seedorf:4;1994/95|Frank Rijkaard:2;1994/95|Edwin van der Sar:3;1994/95|Frank de Boer:5;
1995/96|Alessandro Del Piero:15;1995/96|Gianluca Vialli:8;1995/96|Fabrizio Ravanelli:8;1995/96|Didier Deschamps:7;1995/96|Ciro Ferrara:6;
2003/04|Deco:25;2003/04|Ricardo Carvalho:18;2003/04|Paulo Ferreira:10;2003/04|Maniche:12;2003/04|Vítor Baía:4;2003/04|Benni McCarthy:8;
2006/07|Kaká:60;2006/07|Andrea Pirlo:30;2006/07|Alessandro Nesta:18;2006/07|Clarence Seedorf:18;2006/07|Filippo Inzaghi:5;2006/07|Paolo Maldini:3;2006/07|Gennaro Gattuso:15;2006/07|Ronaldo:8;
1991/92|Michael Laudrup:8;1991/92|Hristo Stoichkov:8;1991/92|Ronald Koeman:6;1992/93|Abedi Pelé:6;1992/93|Marcel Desailly:5;1992/93|Rudi Völler:3;1993/94|Paolo Maldini:9;1993/94|Franco Baresi:5;1993/94|Dejan Savićević:9;1993/94|Jean-Pierre Papin:8;1993/94|Marcel Desailly:8;
1994/95|Alan Shearer:9;1994/95|Chris Sutton:7;1995/96|Les Ferdinand:9;1995/96|David Ginola:8;1995/96|Faustino Asprilla:10;1996/97|Matthias Sammer:10;1996/97|Andreas Möller:9;1996/97|Stéphane Chapuisat:7;
1997/98|Dennis Bergkamp:12;1997/98|Marc Overmars:10;1997/98|Patrick Vieira:9;1997/98|Nicolas Anelka:6;1997/98|Roberto Carlos:15;1997/98|Raúl:18;1997/98|Clarence Seedorf:15;1997/98|Fernando Redondo:12;1997/98|Predrag Mijatović:14;1997/98|Davor Šuker:12;
1998/99|Gianluigi Buffon:15;1998/99|Fabio Cannavaro:15;1998/99|Lilian Thuram:15;1998/99|Hernán Crespo:20;1998/99|Juan Sebastián Verón:15;1999/00|Alessandro Nesta:30;1999/00|Pavel Nedvěd:25;1999/00|Juan Sebastián Verón:35;1999/00|Marcelo Salas:20;
2000/01|Oliver Kahn:15;2000/01|Stefan Effenberg:8;2000/01|Giovane Élber:12;2000/01|Bixente Lizarazu:10;2002/03|Andriy Shevchenko:50;2002/03|Alessandro Nesta:35;2002/03|Andrea Pirlo:20;2002/03|Rui Costa:20;2002/03|Paolo Maldini:15;
2003/04|Pablo Aimar:25;2003/04|Vicente:25;2003/04|Roberto Ayala:15;2005/06|Ronaldinho:80;2005/06|Samuel Eto'o:50;2005/06|Lionel Messi:30;2005/06|Deco:30;2008/09|Fernando Torres:60;2008/09|Steven Gerrard:45;2008/09|Xabi Alonso:25;2008/09|Javier Mascherano:22;2008/09|Pepe Reina:20;
2009/10|Frank Lampard:30;2009/10|Didier Drogba:25;2009/10|John Terry:25;2009/10|Ashley Cole:22;2009/10|Michael Essien:30;2020/21|Kevin De Bruyne:120;2020/21|Raheem Sterling:110;2020/21|Rúben Dias:50;2020/21|Phil Foden:70;2020/21|N'Golo Kanté:60;2020/21|Mason Mount:60;2020/21|Kai Havertz:70;2020/21|Timo Werner:70;
2021/22|Vinícius Júnior:100;2021/22|Karim Benzema:30;2021/22|Thibaut Courtois:60;2021/22|Federico Valverde:60;2021/22|Luka Modrić:10;2022/23|Victor Osimhen:100;2022/23|Khvicha Kvaratskhelia:35;2022/23|Kim Min-jae:20;2023/24|Bukayo Saka:120;2023/24|Martin Ødegaard:90;2023/24|Declan Rice:90;2023/24|William Saliba:80;2023/24|Lautaro Martínez:85;2023/24|Nicolò Barella:80;2023/24|Alessandro Bastoni:65;
2023/24|Jude Bellingham:120;2023/24|Vinícius Júnior:150;2023/24|Rodrygo:100;2023/24|Toni Kroos:20;2024/25|Mohamed Salah:55;2024/25|Virgil van Dijk:30;2024/25|Ryan Gravenberch:35;2024/25|Lamine Yamal:120;2024/25|Pedri:80;2024/25|Raphinha:60;2024/25|Robert Lewandowski:15;2025/26|Bukayo Saka:140;2025/26|Declan Rice:120;2025/26|William Saliba:90;2025/26|Viktor Gyökeres:70;2025/26|Martín Zubimendi:60;2025/26|Eberechi Eze:60;
2014/15|Claudio Bravo:12;2011/12|Branislav Ivanović:18;2004/05|Sami Hyypiä:7;2012/13|Jérôme Boateng:18;2012/13|Dante:8;2012/13|Mario Gómez:20;2009/10|Walter Samuel:10;2009/10|Esteban Cambiasso:12;2019/20|Pablo Sarabia:22;2024/25|Lucas Hernández:28;2012/13|Roman Weidenfeller:6;2012/13|Łukasz Piszczek:12;2012/13|Neven Subotić:15;2013/14|Juanfran:12;2013/14|Miranda:12;2013/14|Gabi:8;2002/03|Filippo Inzaghi:30;2005/06|Carles Puyol:25;2009/10|Petr Čech:25;
2020/21|Ederson:56;2020/21|João Cancelo:40;2020/21|Kyle Walker:35;2020/21|John Stones:20;2020/21|Aymeric Laporte:60;2020/21|Rodri:70;2020/21|Fernandinho:8;2020/21|İlkay Gündoğan:25;2020/21|Riyad Mahrez:45;2020/21|Bernardo Silva:70;2020/21|Gabriel Jesus:60;2020/21|Sergio Agüero:60;
2020/21|Édouard Mendy:15;2020/21|Reece James:25;2020/21|Thiago Silva:4;2020/21|Antonio Rüdiger:25;2020/21|César Azpilicueta:20;2020/21|Andreas Christensen:30;2020/21|Ben Chilwell:40;2020/21|Jorginho:45;2020/21|Mateo Kovačić:40;
2021/22|Dani Carvajal:25;2021/22|Éder Militão:45;2021/22|David Alaba:45;2021/22|Ferland Mendy:40;2021/22|Casemiro:70;2021/22|Toni Kroos:40;2021/22|Rodrygo:40;
2022/23|Giovanni Di Lorenzo:25;2022/23|Amir Rrahmani:15;2022/23|Stanislav Lobotka:15;2022/23|André-Frank Zambo Anguissa:30;2022/23|Piotr Zieliński:30;
2023/24|David Raya:25;2023/24|Ben White:45;2023/24|Gabriel Magalhães:55;2023/24|Kai Havertz:60;2023/24|Gabriel Martinelli:70;2023/24|Leandro Trossard:28;
2023/24|Yann Sommer:5;2023/24|Benjamin Pavard:35;2023/24|Francesco Acerbi:3;2023/24|Federico Dimarco:35;2023/24|Hakan Çalhanoğlu:35;2023/24|Henrikh Mkhitaryan:6;2023/24|Marcus Thuram:40;
2023/24|Thibaut Courtois:35;2023/24|Andriy Lunin:15;2023/24|Dani Carvajal:15;2023/24|Antonio Rüdiger:25;2023/24|Éder Militão:70;2023/24|Ferland Mendy:22;2023/24|Aurélien Tchouaméni:90;2023/24|Federico Valverde:100;2023/24|Eduardo Camavinga:90;2023/24|Luka Modrić:10;
2024/25|Alisson:28;2024/25|Trent Alexander-Arnold:70;2024/25|Ibrahima Konaté:50;2024/25|Andrew Robertson:30;2024/25|Alexis Mac Allister:75;2024/25|Dominik Szoboszlai:65;2024/25|Luis Díaz:75;2024/25|Cody Gakpo:50;2024/25|Diogo Jota:40;
2024/25|Wojciech Szczęsny:1;2024/25|Jules Koundé:60;2024/25|Pau Cubarsí:30;2024/25|Íñigo Martínez:7;2024/25|Ronald Araújo:70;2024/25|Alejandro Balde:50;2024/25|Frenkie de Jong:45;2024/25|Dani Olmo:60;
2025/26|David Raya:40;2025/26|Jurriën Timber:60;2025/26|Ben White:30;2025/26|Gabriel Magalhães:75;2025/26|Riccardo Calafiori:40;2025/26|Piero Hincapié:50;2025/26|Mikel Merino:50;2025/26|Martin Ødegaard:85;2025/26|Noni Madueke:50;2025/26|Gabriel Martinelli:45;2025/26|Leandro Trossard:18;2025/26|Kai Havertz:60`;

  function parse(str) {
    const m = new Map();
    str.split(/[;\n]/).map(s => s.trim()).filter(Boolean).forEach(s => {
      const i = s.lastIndexOf(':'); m.set(s.slice(0, i).trim(), parseFloat(s.slice(i + 1)));
    });
    return m;
  }
  const cur = parse(CURRENT), cls = parse(CLASSIC);

  const LEAGUE_MULT = {
    'Premier League': 1.35, 'LaLiga': 1.0, 'Bundesliga': 1.0, 'Serie A': 0.9, 'Ligue 1': 0.85,
    'Liga Portugal': 0.6, 'Eredivisie': 0.55, 'Süper Lig': 0.55, 'Belgian Pro League': 0.5, 'Ukrainian Premier League': 0.45,
    'Eliteserien': 0.35, 'Czech First League': 0.35, 'Super League Greece': 0.35, 'Austrian Bundesliga': 0.35,
    'Slovak First League': 0.25, 'Azerbaijan Premier League': 0.2
  };
  const ERA = {
    '1986/87': 0.06, '1988/89': 0.07, '1994/95': 0.12, '1995/96': 0.15, '1998/99': 0.25, '2002/03': 0.4, '2003/04': 0.4,
    '2004/05': 0.45, '2006/07': 0.55, '2007/08': 0.6, '2008/09': 0.65, '2009/10': 0.65, '2011/12': 0.7, '2012/13': 0.72,
    '2013/14': 0.75, '2014/15': 0.8, '2015/16': 0.85, '2016/17': 0.95, '2018/19': 1.25, '2019/20': 1.3,
    '2022/23': 1.25, '2023/24': 1.25, '2024/25': 1.3,
    '1991/92': 0.1, '1992/93': 0.1, '1993/94': 0.11, '1996/97': 0.18, '1997/98': 0.2, '1999/00': 0.3, '2000/01': 0.35,
    '2005/06': 0.5, '2020/21': 1.25, '2021/22': 1.25, '2025/26': 1.35,
    '1990/91': 0.08, '2001/02': 0.38, '2010/11': 0.68, '2017/18': 1.1
  };
  // clubs whose market price at the start of the season was far below their level that year
  const TEAM_MULT = { 'Leicester City|2015/16': 0.15, 'Monaco|2016/17': 0.6, 'Bayer Leverkusen|2023/24': 0.8 };

  // World Cup teams: value just before that tournament, in that era's money
  const WC_ERA = y => ({ 2026: 1.35, 2022: 1.25, 2018: 1.1, 2014: 0.55, 2010: 0.45, 2006: 0.4, 2002: 0.4, 1998: 0.22, 1994: 0.12,
    1990: 0.08, 1986: 0.06 })[y] || (y >= 1970 ? 0.045 : y >= 1958 ? 0.03 : 0.02);
  const base = ovr => 0.6 * Math.pow(1.24, ovr - 65);
  function round(v) {
    if (v >= 20) return Math.round(v);
    if (v >= 5) return Math.round(v * 2) / 2;
    if (v >= 1) return Math.round(v * 10) / 10;
    return Math.max(0.05, Math.round(v * 20) / 20);
  }

  function priceOf(team, p) {
    if (team.season) {
      const k1 = team.season + '|' + p.name;
      if (cls.has(k1)) return cls.get(k1);
      const m = (/^\d{4}$/.test(team.season) ? WC_ERA(+team.season) : (ERA[team.season] || 1)) * (TEAM_MULT[team.name + '|' + team.season] || 1);
      return round(base(p.ovr) * m);
    }
    const k = team.name + '|' + p.name;
    if (cur.has(k)) return cur.get(k);
    if (cur.has(p.name) && !SAT._dupNames.has(p.name)) return cur.get(p.name);
    return round(base(p.ovr) * (LEAGUE_MULT[team.league] || 0.5));
  }

  // names shared by different real players (e.g. two different Vitinhas) must use Team|Name keys
  SAT._dupNames = new Set();
  const seen = new Map();
  Object.values(SAT.modes).forEach(m => m.teams.forEach(t => { if (t.season) return; t.players.forEach(p => {
    if (seen.has(p.name) && seen.get(p.name) !== t.name) SAT._dupNames.add(p.name); else seen.set(p.name, t.name);
  }); }));

  const done = new Set();
  Object.values(SAT.modes).forEach(m => m.teams.forEach(t => {
    if (done.has(t)) return; done.add(t);
    t.players.forEach(p => { p.value = priceOf(t, p); });
  }));

  SAT.formatValue = v => v >= 1 ? '€' + (Number.isInteger(v) ? v : v.toFixed(1).replace(/\.0$/, '')) + 'm' : '€' + Math.round(v * 1000) + 'k';
})();
