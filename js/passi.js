/* ===========================================================
   AD DIEM — i passi
   -----------------------------------------------------------
   Fra una stazione e l'altra si cammina: ogni giorno un santo o
   un giusto segna il passo con la sua vita.

   Per aggiungere un passo:
     "AAAA-MM-GG": {
       nome, vita (luoghi e anni), testo (due o tre frasi),
       perche (perché proprio quel giorno),
       disegno (file dentro img/passi/), alt (che cosa si vede),
       fonti (da dove vengono data e fatti)
     }
   Se il pensiero o l'opera che toccherebbero a quel giorno stonano
   accanto alla persona, si aggiungono anche:
       frase   { testo, autore }, al posto del pensiero del giorno
       opera   nome del file, preso da opere.js
   Un passo senza fonte non si pubblica.
   Fra *asterischi* il testo diventa corsivo.
   =========================================================== */

const PASSI = {

  /* ============ Stazione 1, Il cielo ============ */

  "2027-01-06": {
    nome: "Fratel André Bessette",
    vita: "Mont-Saint-Grégoire 1845 – Montréal 1937",
    testo: "Portinaio di un collegio di Montréal. Sapeva appena leggere e firmare, e apriva a chiunque bussasse. Quando morì, passarono a salutarlo circa un milione di persone.",
    perche: "Morì il 6 gennaio 1937.",
    disegno: "andre-bessette.svg",
    alt: "Una porta socchiusa, con la luce che entra, e una chiave",
    fonti: [{ nome: "University of Notre Dame", url: "https://faith.nd.edu/saint/st-andre-bessette-c-s-c/" }]
  },

  "2027-01-07": {
    nome: "Bernadette Soubirous",
    vita: "Lourdes 1844 – Nevers 1879",
    testo: "Figlia di un mugnaio caduto in miseria. A quattordici anni, andando a far legna, vide una Signora nella grotta. Al parroco che dubitava, si racconta, rispose: «Sono incaricata di dirvelo, non di farvelo credere».",
    perche: "Nacque il 7 gennaio 1844.",
    disegno: "bernadette.svg",
    alt: "Una grotta con una sorgente, una nicchia illuminata e una rosa",
    fonti: [{ nome: "Aleteia", url: "https://fr.aleteia.org/2014/02/18/sainte-bernadette-soubirous-la-bonne-a-rien-qui-vit-la-belle-dame/" }]
  },

  "2027-01-08": {
    nome: "Galileo Galilei",
    vita: "Pisa 1564 – Arcetri 1642",
    testo: "Puntò il cannocchiale sulla Luna e vi trovò montagne. Finì i suoi giorni confinato in casa e cieco. A chi usava la Bibbia contro le stelle aveva ricordato una frase del cardinale Baronio: lo Spirito Santo insegna come si va in cielo, non come va il cielo.",
    perche: "Morì l'8 gennaio 1642.",
    disegno: "galileo.svg",
    alt: "Un cannocchiale puntato sulla Luna, con Giove e i suoi quattro satelliti",
    fonti: [
      { nome: "Università di St Andrews", url: "https://mathshistory.st-andrews.ac.uk/Biographies/Galileo/" },
      { nome: "Lettera a Cristina di Lorena, 1615", url: "https://en.wikipedia.org/wiki/Letter_to_Grand_Duchess_Christina" }
    ]
  },

  "2027-01-09": {
    nome: "Pauline Jaricot",
    vita: "Lione 1799 – 1862",
    testo: "Con le operaie della seta cominciò a raccogliere un soldo a testa, ogni settimana, per le missioni. Nacque così l'Opera della Propagazione della Fede. Volle poi una fabbrica giusta verso gli operai: amministratori disonesti la rovinarono, e morì povera.",
    perche: "Morì il 9 gennaio 1862.",
    disegno: "pauline-jaricot.svg",
    alt: "Dieci monete legate in cerchio da un filo rosso, e al centro un soldo",
    fonti: [
      { nome: "Agenzia Fides", url: "https://fides.org/en/news/32996-VATICAN_150th_Anniversary_of_Pauline_Marie_Jaricot_s_death_the_Servant_of_God" },
      { nome: "Wikipedia", url: "https://en.wikipedia.org/wiki/Pauline_Jaricot" }
    ]
  },

  "2027-01-10": {
    nome: "Gregorio di Nissa",
    vita: "Cappadocia, c. 335 – c. 395",
    testo: "Vescovo e filosofo. Nella *Vita di Mosè* scrive che vedere Dio vuol dire non essere mai sazi del desiderio di vederlo. Per lui si può sempre salire ancora: la ricerca non finisce quando trova, comincia.",
    perche: "Lo si ricorda il 10 gennaio, in Oriente e nei monasteri d'Occidente.",
    disegno: "gregorio-di-nissa.svg",
    alt: "Un sentiero che sale una montagna ed entra in una nube luminosa",
    fonti: [
      { nome: "Monastero di Bose", url: "https://monasterodibose.it/en/prayer/ecumenical-martyrology/942-january/1468-january-10" },
      { nome: "*Vita di Mosè* II, 239", url: "https://thegranthartley.substack.com/p/on-infinite-desire" }
    ]
  },

  "2027-01-11": {
    nome: "Miep Gies",
    vita: "Vienna 1909 – Hoorn 2010",
    testo: "Per due anni portò da mangiare ad Anne Frank e agli altri nascosti nella casa sul retro, ad Amsterdam. Dopo l'arresto mise in salvo i fogli del diario, e li diede al padre di Anne, l'unico tornato. Diceva: «Non sono un'eroina».",
    perche: "Morì l'11 gennaio 2010, a cento anni. Dal 1972 è Giusta tra le Nazioni.",
    disegno: "miep-gies.svg",
    alt: "Un diario dalla copertina a quadri rossi, con alcuni fogli sciolti",
    frase: {
      testo: "In quei giorni bui della guerra non siamo rimasti a guardare. Abbiamo teso una mano, abbiamo messo in gioco la vita.",
      autore: "Miep Gies, intervista del 1992, Casa di Anne Frank"
    },
    fonti: [
      { nome: "Casa di Anne Frank", url: "https://www.annefrank.org/en/about-us/news-and-press/news/2010/1/11/miep-gies-overleden/" },
      { nome: "intervista del 1992", url: "https://www.annefrank.org/en/anne-frank/go-in-depth/miep-gies-about-helping-people-hiding/" }
    ]
  },

  "2027-01-12": {
    nome: "Zilda Arns",
    vita: "Forquilhinha 1934 – Port-au-Prince 2010",
    testo: "Pediatra brasiliana. Con oltre duecentomila volontarie insegnò alle madri delle periferie a salvare i bambini dalla disidratazione: acqua, sale e zucchero. Morì nel terremoto di Haiti, in una chiesa dove aveva appena parlato.",
    perche: "Morì il 12 gennaio 2010.",
    disegno: "zilda-arns.svg",
    alt: "Un bicchiere d'acqua con un cucchiaio, un mucchietto di sale e uno di zucchero",
    fonti: [
      { nome: "Organizzazione panamericana della sanità", url: "https://www.paho.org/en/public-health-heroes/dr-zilda-arns-neumann" },
      { nome: "Georgetown University", url: "https://berkleycenter.georgetown.edu/interviews/a-discussion-with-dr-zilda-arns-neumann-founder-pastoral-crianca-brazil" }
    ]
  },

  "2027-01-13": {
    nome: "George Fox",
    vita: "Fenny Drayton 1624 – Londra 1691",
    testo: "Apprendista calzolaio, poi predicatore: da lui vengono i quaccheri. Nel 1656, dal carcere di Launceston, invitò i suoi a camminare lieti per il mondo, «rispondendo a ciò che di Dio c'è in ognuno».",
    perche: "Morì il 13 gennaio 1691.",
    disegno: "george-fox.svg",
    alt: "Un paio di scarpe di cuoio su un sentiero, all'alba",
    fonti: [
      { nome: "History Today", url: "https://www.historytoday.com/archive/george-fox-dies-london" },
      { nome: "Lettera del 1656", url: "https://www.bibleportal.com/sermon/George-Fox/to-friends-in-the-ministry" }
    ]
  },

  "2027-01-14": {
    nome: "Albert Schweitzer",
    vita: "Kaysersberg 1875 – Lambaréné 1965",
    testo: "Teologo, organista, interprete di Bach. A trent'anni decise di diventare medico, e aprì un ospedale a Lambaréné, nella foresta del Gabon. Lo manteneva con i concerti d'organo. La sua regola era il rispetto per ogni vita.",
    perche: "Nacque il 14 gennaio 1875. Nobel per la pace 1952.",
    disegno: "albert-schweitzer.svg",
    alt: "Le canne di un organo fra le palme",
    fonti: [{ nome: "Premio Nobel", url: "https://www.nobelprize.org/prizes/peace/1952/schweitzer/facts/" }]
  },

  "2027-01-15": {
    nome: "Etty Hillesum",
    vita: "Middelburg 1914 – Auschwitz 1943",
    testo: "Ebrea olandese. Avrebbe potuto nascondersi, e restò con la sua gente nel campo di Westerbork. Nel diario scrive di un pozzo molto profondo dentro di sé, dove c'è Dio. Spesso pietre e sabbia lo coprono, e allora bisogna dissotterrarlo.",
    perche: "Nacque il 15 gennaio 1914.",
    disegno: "etty-hillesum.svg",
    alt: "Un ramo di gelsomino bianco nella notte",
    frase: {
      testo: "M'immagino che certe persone preghino con gli occhi rivolti al cielo: esse cercano Dio fuori di sé. Ce ne sono altre che chinano il capo nascondendolo fra le mani, credo che cerchino Dio dentro di sé.",
      autore: "Etty Hillesum, Diario, 26 agosto 1941, traduzione di Chiara Passanti"
    },
    opera: "san-marco-genesi.jpg",
    fonti: [
      { nome: "La Civiltà Cattolica", url: "https://laciviltacattolica.it/articolo/un-ritratto-di-etty-hillesum-a-centanni-dalla-nascita" },
      { nome: "Benedetto XVI, 13 febbraio 2013", url: "https://www.vatican.va/content/benedict-xvi/it/audiences/2013/documents/hf_ben-xvi_aud_20130213.html" },
      { nome: "la rivista «DEP»", url: "https://www.unive.it/pag/fileadmin/user_upload/dipartimenti/DSLCC/documenti/DEP/numeri/n21/3_Adinolfi-rev.pdf" }
    ]
  },

  "2027-01-16": {
    nome: "Giuseppe Vaz",
    vita: "Goa 1651 – Kandy 1711",
    testo: "Prete indiano, camminava scalzo come i poveri. Entrò a Ceylon vestito da mendicante, perché là i cattolici erano perseguitati. Curò i malati di vaiolo, e il re buddhista di Kandy gli lasciò più libertà.",
    perche: "Morì il 16 gennaio 1711.",
    disegno: "giuseppe-vaz.svg",
    alt: "Impronte di piedi scalzi sulla sabbia, verso il mare",
    fonti: [
      { nome: "Omelia della canonizzazione, 2015", url: "https://press.vatican.va/content/francesco/it/homilies/2015/documents/papa-francesco_20150114_srilanka-filippine-omelia-canonizzazione.pdf" },
      { nome: "Wikipedia", url: "https://en.wikipedia.org/wiki/Blessed_Joseph_Vaz" }
    ]
  },

  "2027-01-17": {
    nome: "Antonio abate",
    vita: "Egitto, 251 – 356",
    testo: "A vent'anni sentì leggere in chiesa: «Va', vendi quello che possiedi». Lo fece davvero, e andò a vivere nel deserto. Ci restò fino a centocinque anni, e il deserto si riempì di gente che lo cercava.",
    perche: "Lo si ricorda il 17 gennaio.",
    disegno: "antonio-abate.svg",
    alt: "Un bastone a forma di tau con una campanella, nel deserto",
    fonti: [
      { nome: "Vatican News", url: "https://www.vaticannews.va/it/santo-del-giorno/01/17/sant-antonio--abate.html" },
      { nome: "Orthodox Church in America", url: "https://www.oca.org/saints/lives/1989/01/17/100216-venerable-and-god-bearing-father-anthony-the-great" }
    ]
  },

  "2027-01-18": {
    nome: "Teofane il Recluso",
    vita: "Russia, 1815 – 1894",
    testo: "Vescovo ortodosso, nel 1872 si chiuse in una cella e non ne uscì più. Riceveva da venti a quaranta lettere al giorno e rispondeva a tutte. Si può essere in cammino anche restando fermi.",
    perche: "Morì il 18 gennaio 1894, il 6 nel calendario russo. Oggi comincia la Settimana di preghiera per l'unità dei cristiani.",
    disegno: "teofane-il-recluso.svg",
    alt: "Una candela accesa e due lettere sigillate",
    fonti: [{ nome: "Orthodox Church in America", url: "https://www.oca.org/saints/lives/2024/01/10/100147-saint-theophan-the-recluse-bishop-of-tambov" }]
  },

  "2027-01-19": {
    nome: "Hrant Dink",
    vita: "Malatya 1954 – Istanbul 2007",
    testo: "Giornalista armeno di Istanbul, voleva che turchi e armeni si parlassero. Nel suo ultimo articolo si paragonò a una colomba, inquieta e libera. Lo uccisero davanti al giornale. In centomila lo accompagnarono, con i cartelli «Siamo tutti armeni».",
    perche: "Fu ucciso il 19 gennaio 2007. Ha un albero nel Giardino dei Giusti di Milano.",
    disegno: "hrant-dink.svg",
    alt: "Una colomba bianca in volo sopra le cupole di Istanbul",
    fonti: [
      { nome: "Gariwo, la foresta dei Giusti", url: "https://it.gariwo.net/giusti/informazione/hrant-dink-185.html" },
      { nome: "L'ultimo articolo", url: "https://www.pressenza.com/it/2021/01/hrant-dink-linquietudine-della-colomba/" }
    ]
  },

  "2027-01-20": {
    nome: "Abdul Ghaffar Khan",
    vita: "Utmanzai 1890 – Peshawar 1988",
    testo: "Musulmano pashtun, amico di Gandhi. Raccolse oltre centomila persone in un esercito senza armi: i Servi di Dio, dalla camicia rossa. L'arma del Profeta, diceva loro, è la pazienza e la rettitudine.",
    perche: "Morì il 20 gennaio 1988.",
    disegno: "ghaffar-khan.svg",
    alt: "Una camicia rossa davanti alle montagne",
    frase: {
      testo: "Dio non ha bisogno di essere servito, ma servire le sue creature è servire lui: prometto di servire l'umanità nel nome di Dio.",
      autore: "Giuramento dei Servi di Dio, il movimento di Abdul Ghaffar Khan"
    },
    fonti: [
      { nome: "New World Encyclopedia", url: "https://www.newworldencyclopedia.org/entry/Khan_Abdul_Ghaffar_Khan" },
      { nome: "Cambridge University Press", url: "https://www.cambridge.org/core/product/6FDADE0908E4126E5DAD447DB590305E/core-reader" }
    ]
  },

  "2027-01-21": {
    nome: "Agnese",
    vita: "Roma, III o IV secolo",
    testo: "Una ragazza di Roma: dodici anni secondo Ambrogio, tredici secondo Agostino. Di certo restano solo il giorno e il luogo, sulla via Nomentana. E il ricordo che un impero intero non riuscì a piegarla.",
    perche: "La si ricorda il 21 gennaio almeno dall'anno 354.",
    disegno: "agnese.svg",
    alt: "Un agnello bianco e un ramo di palma",
    fonti: [{ nome: "Catholic Encyclopedia", url: "https://www.newadvent.org/cathen/01214a.htm" }]
  },

  "2027-01-22": {
    nome: "Thich Nhat Hanh",
    vita: "Huế 1926 – 2022",
    testo: "Monaco buddhista vietnamita. Venne in Occidente a chiedere la fine della guerra, e passò trentanove anni in esilio. Insegnava a camminare piano, con un respiro a ogni passo: «Bacia la Terra con i tuoi piedi».",
    perche: "Morì il 22 gennaio 2022.",
    disegno: "thich-nhat-hanh.svg",
    alt: "Un fiore di loto sull'acqua",
    fonti: [
      { nome: "Plum Village", url: "https://plumvillage.org/press-releases/buddhist-leader-and-father-of-mindfulness-thich-nhat-hanh-passes-away" },
      { nome: "La poesia *Walking Meditation*", url: "https://plumvillage.org/news/walking-meditation-a-poem-by-thich-nhat-hanh/" }
    ]
  },

  "2027-01-23": {
    nome: "Helmuth James von Moltke e Nikolaus Groß",
    vita: "Kreisau 1907, Niederwenigern 1898 – Berlino 1945",
    testo: "Un conte protestante e un minatore cattolico. Il primo riuniva gli amici a pensare la Germania dopo Hitler, il secondo scriveva per gli operai. Morirono lo stesso giorno nello stesso carcere, a Berlino.",
    perche: "Furono uccisi il 23 gennaio 1945.",
    disegno: "moltke-gross.svg",
    alt: "Due candele accese alla stessa finestra sbarrata",
    frase: {
      testo: "Ci impiccano perché abbiamo pensato insieme.",
      autore: "Helmuth James von Moltke, lettera alla moglie Freya, 10 gennaio 1945"
    },
    fonti: [
      { nome: "Memoriale della Resistenza tedesca, Moltke", url: "https://www.gdw-berlin.de/en/recess/biographies/index_of_persons/biographie/view-bio/helmuth-james-graf-von-moltke/" },
      { nome: "la lettera a Freya", url: "https://literaturkritik.de/id/10675" },
      { nome: "Groß", url: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20011007_beat-gross_it.html" }
    ]
  },

  "2027-01-24": {
    nome: "Francesco di Sales",
    vita: "Thorens 1567 – Lione 1622",
    testo: "Mandato in terra calvinista, scrisse fogli volanti e li fece scivolare sotto le porte delle case. I giornalisti lo hanno come patrono. Per lui nella Chiesa tutto appartiene all'amore.",
    perche: "Lo si ricorda il 24 gennaio.",
    disegno: "francesco-di-sales.svg",
    alt: "Un foglio scritto che spunta da sotto una porta chiusa",
    fonti: [{ nome: "Lettera *Totum amoris est*, 2022", url: "https://www.vatican.va/content/francesco/it/apost_letters/documents/20221228-totum-amoris-est.html" }]
  },

  "2027-01-25": {
    nome: "Paolo di Tarso",
    vita: "Tarso – Roma, I secolo",
    testo: "Andava a Damasco per arrestare quelli della Via: così si chiamavano i primi cristiani. Una luce lo buttò a terra, e per tre giorni non vide più nulla. Poi riprese la strada, dalla loro parte.",
    perche: "Festa della sua conversione, il 25 gennaio.",
    disegno: "paolo.svg",
    alt: "Un raggio di luce sulla strada che porta alle mura di Damasco",
    fonti: [{ nome: "Atti degli Apostoli 9", url: "https://www.vatican.va/archive/ITA0001/_PWE.HTM" }]
  },

  "2027-01-26": {
    nome: "Paola",
    vita: "Roma 347 – Betlemme 404",
    testo: "Vedova della nobiltà romana, si imbarcò per la Terra Santa e si fermò a Betlemme, dove fece costruire monasteri e una casa per i pellegrini. Imparò l'ebraico per cantare i salmi nella loro lingua. Diede via tutto: alla figlia lasciò solo debiti.",
    perche: "Morì il 26 gennaio 404.",
    disegno: "paola.svg",
    alt: "Una barca a vela nella notte, sotto una stella",
    fonti: [{ nome: "Girolamo, Lettera 108", url: "https://www.newadvent.org/fathers/3001108.htm" }]
  }
};
