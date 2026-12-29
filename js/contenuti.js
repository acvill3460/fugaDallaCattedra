/* ===========================================================
   AD DIEM — contenuti
   I pensieri del giorno, le risposte del filo e gli ospiti del
   colloquio. Le stazioni stanno in stazioni.js, i santi e i giusti
   in passi.js, le opere in opere.js. Nessuna logica qui dentro.
   =========================================================== */

/* ---------- pensieri del giorno ----------
   Si comincia dal primo il 6 gennaio 2027, e poi uno al giorno.
   Il giorno in cui il passo ha una sua `frase` (passi.js) vale quella.
   `traduzione` serve solo alle frasi latine. */

const FRASI = [
  /* --- Padri e martiri --- */
  { testo: "Inquietum est cor nostrum donec requiescat in te.", traduzione: "Il nostro cuore è inquieto finché non riposa in te.", autore: "Agostino, Confessioni I,1" },
  { testo: "Tardi ti ho amato, bellezza tanto antica e tanto nuova.", autore: "Agostino, Confessioni X,27" },
  { testo: "Dilige et quod vis fac.", traduzione: "Ama, e fa' ciò che vuoi.", autore: "Agostino, Commento alla Prima lettera di Giovanni VII,8" },
  { testo: "I tempi sono come siamo noi.", autore: "Agostino, Discorso 80,8" },
  { testo: "Cantare è proprio di chi ama.", autore: "Agostino, Discorso 336" },
  { testo: "Sono frumento di Dio, e vengo macinato dai denti delle fiere.", autore: "Ignazio di Antiochia, Ai Romani 4" },
  { testo: "Dove è Gesù Cristo, là è la Chiesa cattolica.", autore: "Ignazio di Antiochia, Agli Smirnesi 8,2 — prima attestazione dell'aggettivo" },
  { testo: "Non posso chiamarmi con altro nome che quello che sono: cristiana.", autore: "Perpetua, Passio Perpetuae 3" },
  { testo: "Anche il Padre patisce: soffre un patire d'amore.", autore: "Origene, Omelie su Ezechiele 6,6" },
  { testo: "Cristiani si diventa, non si nasce.", autore: "Tertulliano, Apologetico 18" },
  { testo: "La gloria di Dio è l'uomo vivente.", autore: "Ireneo di Lione, Contro le eresie IV,20,7" },
  { testo: "Ubi Petrus, ibi Ecclesia.", traduzione: "Dov'è Pietro, lì è la Chiesa.", autore: "Attribuito ad Ambrogio, Commento al Salmo 40" },
  { testo: "Quando sono a Roma digiuno di sabato, quando sono qui non digiuno.", autore: "Ambrogio a Monica, riferito da Agostino, Lettera 54 — l'origine del proverbio" },
  { testo: "Non onorare Cristo con vesti di seta e poi lasciarlo fuori, nudo e infreddolito.", autore: "Giovanni Crisostomo, Omelie su Matteo 50" },
  { testo: "Ignorare le Scritture è ignorare Cristo.", autore: "Girolamo, prologo al Commento a Isaia" },
  { testo: "La Scrittura cresce insieme a chi la legge.", autore: "Gregorio Magno, Commento morale a Giobbe XX,1" },

  /* --- Monaci, mistici, dottori --- */
  { testo: "Ascolta, figlio, e inclina l'orecchio del tuo cuore.", autore: "Benedetto da Norcia, Regola, Prologo" },
  { testo: "Perché in ogni cosa sia glorificato Dio.", autore: "Benedetto da Norcia, Regola 57" },
  { testo: "Fides quaerens intellectum.", traduzione: "La fede che cerca di capire.", autore: "Anselmo d'Aosta, Proslogion" },
  { testo: "Non cerco di capire per credere, ma credo per capire.", autore: "Anselmo d'Aosta, Proslogion 1" },
  { testo: "O nobilissima viriditas, che affondi le radici nel sole.", autore: "Ildegarda di Bingen, Symphonia" },
  { testo: "Laudato si', mi' Signore, cum tucte le Tue creature.", autore: "Francesco d'Assisi, Cantico delle creature" },
  { testo: "La grazia non sopprime la natura, ma la porta a compimento.", autore: "Tommaso d'Aquino, Summa Theologiae I, q.1, a.8" },
  { testo: "Temo l'uomo di un solo libro.", autore: "Tradizionalmente attribuito a Tommaso d'Aquino; non se ne conosce la fonte diretta" },
  { testo: "Se sarete quello che dovete essere, metterete fuoco in tutta Italia.", autore: "Caterina da Siena, Lettera 368" },
  { testo: "Nulla ti turbi, nulla ti spaventi: solo Dio basta.", autore: "Teresa d'Ávila, poesia trovata nel suo breviario" },
  { testo: "Anche tra le pentole cammina il Signore.", autore: "Teresa d'Ávila, Fondazioni 5" },
  { testo: "Alla sera della vita saremo giudicati sull'amore.", autore: "Giovanni della Croce, Avvisi" },

  /* --- Riforma ed età moderna --- */
  { testo: "Qui sto, non posso fare altrimenti.", autore: "Martin Lutero a Worms, 1521 — le parole esatte sono discusse dagli storici" },
  { testo: "Il cuore ha le sue ragioni, che la ragione non conosce.", autore: "Blaise Pascal, Pensieri 423" },
  { testo: "L'uomo è una canna, la più debole della natura; ma è una canna che pensa.", autore: "Blaise Pascal, Pensieri 200" },
  { testo: "Tutta l'infelicità degli uomini viene da una cosa sola: non saper restare in una stanza.", autore: "Blaise Pascal, Pensieri 136" },
  { testo: "Vivere è cambiare, ed essere perfetti è aver cambiato spesso.", autore: "John Henry Newman, Sullo sviluppo della dottrina cristiana" },
  { testo: "Cor ad cor loquitur.", traduzione: "Il cuore parla al cuore.", autore: "Motto cardinalizio di Newman, ripreso da Francesco di Sales" },

  /* --- Novecento --- */
  { testo: "Chi cerca la verità cerca Dio, che ne sia consapevole o no.", autore: "Edith Stein" },
  { testo: "La grazia a buon mercato è il nemico mortale della nostra Chiesa.", autore: "Dietrich Bonhoeffer, Sequela" },
  { testo: "Quando Cristo chiama un uomo, gli ordina di venire e di morire.", autore: "Dietrich Bonhoeffer, Sequela" },
  { testo: "Il cristiano del futuro o sarà un mistico, o non sarà affatto.", autore: "Karl Rahner, Scritti di teologia" },
  { testo: "La liturgia è, davanti a Dio, un gioco: ha senso, non scopo.", autore: "Romano Guardini, Lo spirito della liturgia" },
  { testo: "Non siamo il prodotto casuale e senza senso dell'evoluzione.", autore: "Joseph Ratzinger, omelia del 24 aprile 2005" },
  { testo: "L'attenzione assolutamente pura è preghiera.", autore: "Simone Weil, Attesa di Dio" },
  { testo: "La vita si comprende all'indietro, ma si vive in avanti.", autore: "Søren Kierkegaard, Diari" },

  /* --- Filosofia antica --- */
  { testo: "Se c'è un Dio, da dove viene il male? E da dove il bene, se non c'è?", autore: "Boezio, Consolazione della Filosofia I,4" },
  { testo: "Conosci te stesso.", autore: "Massima delfica, ripresa da Socrate" },
  { testo: "La vita non esaminata non è degna di essere vissuta.", autore: "Socrate, in Platone, Apologia 38a" },
  { testo: "La virtù sta nel giusto mezzo.", autore: "Aristotele, Etica Nicomachea II" },
  { testo: "Ignoranti quem portum petat, nullus suus ventus est.", traduzione: "Per chi non sa a quale porto è diretto, nessun vento è quello buono.", autore: "Seneca, Lettere a Lucilio 71" },

  /* --- Sull'insegnare --- */
  { testo: "Gli uomini imparano mentre insegnano.", autore: "Seneca, Lettere a Lucilio 7,8" },
  { testo: "Non scholae sed vitae discimus.", traduzione: "Non impariamo per la scuola, ma per la vita.", autore: "Motto scolastico che capovolge Seneca, Lettere a Lucilio 106,12" },
  { testo: "La mente non è un vaso da riempire, ma un fuoco da accendere.", autore: "Parafrasi corrente di Plutarco, L'arte di ascoltare 48c" },
  { testo: "Nei più piccoli lo studio sia un gioco.", autore: "Quintiliano, Istituzione oratoria I,1,20" },
  { testo: "Non basta istruire la mente: dovete toccare i cuori.", autore: "Giovanni Battista de La Salle, Meditazioni 43" },
  { testo: "L'educazione è cosa del cuore.", autore: "Giovanni Bosco" }
];


/* ---------- le risposte del filo ----------
   Un Tu o un principio? A ogni stazione se ne possono scegliere più
   d'una, e cambiarle. L'ordine non è una classifica.
     id      resta nella memoria del browser di chi visita: non cambiarlo
     frase   quella che si sceglie, e che arriva nel foglio di Alberto
     breve   quella che compare sul filo, sotto la stazione */

const RISPOSTE = [
  { id: "tu", frase: "Ti riconosco come un Tu.", breve: "un Tu" },
  { id: "fondamento", frase: "Ti cerco come fondamento di tutte le cose.", breve: "il fondamento" },
  { id: "parole", frase: "Ogni parola mi sembra insufficiente.", breve: "oltre le parole" },
  { id: "energia", frase: "È un ordine, un'energia: non credo che mi ascolti.", breve: "un'energia" },
  { id: "senza", frase: "Non sento il bisogno di un Dio.", breve: "nessun bisogno" },
  { id: "nonso", frase: "Non lo so.", breve: "non lo so" },
  { id: "taccio", frase: "Oggi preferisco tacere.", breve: "silenzio" }
];

/* ---------- ospiti del colloquio ----------
   ATTENZIONE: qui c'è solo ciò che serve a disegnare la pagina.
   Le istruzioni date al modello (il "carattere" di ogni ospite)
   stanno SOLO nel proxy Apps Script, lato server: se stessero qui
   chiunque potrebbe riscriverle e usare la tua chiave API per
   farsi rispondere qualunque cosa.
   L'id deve coincidere con quello in Codice.gs, sul proxy.

   Ordine cronologico di nascita. Chi parla in quale stazione è
   scritto in stazioni.js.
   ------------------------------------------------------------ */

const OSPITI = [
  {
    id: "senofane",
    nome: "Senofane di Colofone",
    epoca: "c. 570 – c. 475 a.C.",
    presentazione: "Poeta greco, in viaggio per sessantasette anni. Rise degli dèi fatti a immagine dell'uomo e parlò di un dio solo, che non somiglia a nessuno."
  },
  {
    id: "ignazio",
    nome: "Ignazio di Antiochia",
    epoca: "c. 35 – c. 107",
    presentazione: "Vescovo condotto a Roma per essere giustiziato. Le sue sette lettere le scrisse durante quel viaggio, sapendo come sarebbe finito."
  },
  {
    id: "origene",
    nome: "Origene",
    epoca: "c. 185 – c. 254",
    presentazione: "Alessandrino, il primo a costruire una teologia sistematica. Tre secoli dopo la morte alcune sue tesi furono condannate: geniale e scomodo insieme."
  },
  {
    id: "ambrogio",
    nome: "Ambrogio",
    epoca: "339 – 397",
    presentazione: "Governatore acclamato vescovo di Milano quando non era ancora battezzato. Impose una penitenza pubblica all'imperatore Teodosio, e la spuntò."
  },
  {
    id: "crisostomo",
    nome: "Giovanni Crisostomo",
    epoca: "c. 349 – 407",
    presentazione: "“Bocca d'oro”, il più grande predicatore greco. Disse in faccia alla corte imperiale cosa pensava del lusso, e morì in esilio."
  },
  {
    id: "agostino",
    nome: "Agostino d'Ippona",
    epoca: "354 – 430",
    presentazione: "Retore convertito, vescovo, autore delle Confessioni. Parla volentieri di memoria, tempo, desiderio e inquietudine."
  },
  {
    id: "benedetto",
    nome: "Benedetto da Norcia",
    epoca: "c. 480 – 547",
    presentazione: "Scrisse una Regola breve e senza slanci, pensata per gente comune. Su quella misura si è organizzata buona parte dell'Europa."
  },
  {
    id: "anselmo",
    nome: "Anselmo d'Aosta",
    epoca: "1033 – 1109",
    presentazione: "Monaco e arcivescovo di Canterbury. La fede che cerca di capire sé stessa: fides quaerens intellectum."
  },
  {
    id: "ildegarda",
    nome: "Ildegarda di Bingen",
    epoca: "1098 – 1179",
    presentazione: "Badessa, visionaria, compositrice, e per giunta autrice di trattati di medicina. Dottore della Chiesa dal 2012."
  },
  {
    id: "francesco",
    nome: "Francesco d'Assisi",
    epoca: "1181 – 1226",
    presentazione: "Figlio di mercante che restituì al padre perfino i vestiti. Chiamava fratelli il sole, la morte e i lupi."
  },
  {
    id: "tommaso",
    nome: "Tommaso d'Aquino",
    epoca: "1225 – 1274",
    presentazione: "Domenicano, maestro a Parigi. Procede per obiezioni e distinzioni: chiedigli qualcosa di contorto e sarà a suo agio."
  },
  {
    id: "caterina",
    nome: "Caterina da Siena",
    epoca: "1347 – 1380",
    presentazione: "Terziaria domenicana senza studi regolari. Dettava lettere al papa chiamandolo “babbo mio dolce” e intimandogli di tornare a Roma."
  },
  {
    id: "lutero",
    nome: "Martin Lutero",
    epoca: "1483 – 1546",
    presentazione: "Monaco agostiniano e professore di Bibbia. Da una disputa sulle indulgenze nacque una frattura che dura ancora."
  },
  {
    id: "teresa",
    nome: "Teresa d'Ávila",
    epoca: "1515 – 1582",
    presentazione: "Mistica e fondatrice instancabile, con una prosa spiritosa e nessuna pazienza per la devozione sdolcinata."
  },
  {
    id: "pascal",
    nome: "Blaise Pascal",
    epoca: "1623 – 1662",
    presentazione: "Matematico di prim'ordine e apologeta per frammenti. Portava cucita nella giacca la nota di una notte di fuoco."
  },
  {
    id: "newman",
    nome: "John Henry Newman",
    epoca: "1801 – 1890",
    presentazione: "Anglicano di Oxford passato a Roma nel 1845, pagandola con amicizie e carriera. Sullo sviluppo del dogma e sulla coscienza ha scritto pagine decisive."
  },
  {
    id: "guardini",
    nome: "Romano Guardini",
    epoca: "1885 – 1968",
    presentazione: "Italiano di nascita, tedesco di formazione. Liturgia, modernità ed educazione: maestro di una generazione intera."
  },
  {
    id: "stein",
    nome: "Edith Stein",
    epoca: "1891 – 1942",
    presentazione: "Assistente di Husserl, ebrea, atea, poi carmelitana. Deportata ad Auschwitz proprio in quanto ebrea, nonostante il velo."
  },
  {
    id: "rahner",
    nome: "Karl Rahner",
    epoca: "1904 – 1984",
    presentazione: "Gesuita, il teologo più influente del Novecento cattolico. Parte sempre dall'uomo per arrivare al mistero."
  },
  {
    id: "bonhoeffer",
    nome: "Dietrich Bonhoeffer",
    epoca: "1906 – 1945",
    presentazione: "Pastore luterano impiccato a Flossenbürg poche settimane prima della fine della guerra. Sulla “grazia a caro prezzo” non faceva sconti."
  },
  {
    id: "ratzinger",
    nome: "Joseph Ratzinger",
    epoca: "1927 – 2022",
    presentazione: "Professore, perito conciliare, prefetto, papa, e infine il primo in sei secoli a rinunciare. Scrive con una chiarezza rara."
  }
];
