/* ===========================================================
   AD DIEM — le stazioni
   -----------------------------------------------------------
   Dodici modi di cercare Dio, uno ogni tre settimane, dal
   6 gennaio al 1° settembre 2027.

   Una stazione si apre da sola nel giorno indicato in `dal`, ma
   solo se ha i testi: finché manca `via` resta un nome sul filo.

   Per scriverne una nuova si copia la forma della prima:
     quaestio  la domanda della stazione, sotto il nome
     via       Videtur quod: la strada
     contro    Sed contra: l'obiezione
     sponda    Da un'altra sponda: come lo dicono altrove
     domanda   quella personale, che apre il Respondeo
     lettera   facoltativa: quella che apre il percorso, solo nella
               prima. `inizio` si vede sempre, `testo` si ripiega
     alberto   il pensiero di Alberto; se è vuoto, il riquadro
               non compare
     voci      chi parla nel colloquio: l'id è quello di OSPITI
               in contenuti.js e di Codice.gs
     opere     nomi dei file, presi da opere.js; si alternano
               lungo le tre settimane
     musica    il brano della stazione
     fonti     da dove vengono i testi
   Fra *asterischi* il testo diventa corsivo.
   =========================================================== */

const STAZIONI = [
  {
    numero: 1,
    nome: "Il cielo",
    dal: "2027-01-06",
    lettera: {
      inizio: "Cari amici,\nmi sono sempre chiesto quale distanza separi una stella da un bambino.",
      testo: "I Magi hanno percorso quella distanza. Hanno cominciato interrogando il cielo e hanno concluso il loro viaggio chinandosi davanti al bimbo di Betlemme.\n" +
        "A me affascina il compito che Olivier Messiaen affida all'interprete nel secondo dei suoi *Vingt Regards sur l'Enfant-Jésus*, venti sguardi sul Bambino. Questa volta è la stella che guarda. Come si suona lo sguardo di una stella?\n" +
        "Anche la musica è uno dei luoghi nei quali mi accade di cercare Dio.\n" +
        "Come è accaduto che l'uomo, contemplando il cielo, abbia cominciato a dare del Tu al mistero?\n" +
        "È da questa domanda che vorrei partire per un viaggio da compiere insieme a voi, fino al primo settembre, quando avrò finito di spiegare.\n" +
        "Ho pensato di affidare questa ricerca a un diario. E mi sono ricordato che uno dei libri più straordinari sulla ricerca di Dio, i *Pensieri* di Pascal, è nato dalle carte che i familiari e gli amici raccolsero dopo la sua morte.\n" +
        "Ai miei amici vorrei chiedere qualcosa di più. Di scrivere insieme a me queste pagine.\n" +
        "Ho preparato dodici soste, raccolto qualche libro, qualche immagine, un po' di musica e molte domande.\n" +
        "Ai venti sguardi di Messiaen vorrei aggiungerne un ventunesimo.\n" +
        "Il vostro.\n" +
        "Alberto",
      ascolto: { nome: "Ascolta la stella", url: "https://www.youtube.com/watch?v=xLf98HyHqtg" }
    },

    quaestio: "Si può essere grati di esistere senza avere nessuno da ringraziare?",

    via: "I Magi vedono una stella e si mettono in viaggio. Francesco d'Assisi guarda il sole e lo chiama fratello. Agostino interroga il cielo, la luna, le stelle. Gli rispondono che il Dio che cerca ha fatto anche loro. Come si passa dalla luce di una stella al desiderio di ringraziare chi l'ha accesa?",

    contro: "Senofane immagina i buoi intenti a dipingere dèi con le corna. Forse, quando la bellezza del mondo ci commuove, siamo noi a inventare un volto a cui dire grazie. E se inventassimo anche l'impersonalità del cielo, a immagine della nostra solitudine?",

    sponda: "Ad Amarna, i raggi del sole finiscono in piccole mani. Nel Grande inno ad Aton, al tempo di Akhenaton, è il sole a ricevere il «tu» della preghiera. Francesco si rivolge a chi l'ha creato. Stessa luce, stesso Dio?",

    domanda: "Ricordi un momento in cui ti è venuto da dire «grazie» senza sapere a chi?",

    alberto: "",

    voci: [
      { id: "francesco", breve: "Francesco", riga: "Chiama fratello il sole, sorelle la luna e le stelle.", alt: "San Francesco con un uccellino sulla spalla" },
      { id: "agostino", breve: "Agostino", riga: "Interrogò il cielo e le stelle. Risposero: neanche noi siamo il Dio che cerchi.", alt: "Sant'Agostino, vescovo africano, con la mitra e un cuore in fiamme" },
      { id: "senofane", breve: "Senofane", riga: "Non negava Dio. Negava che ci somigliasse.", alt: "Senofane, poeta greco, con una tavoletta su cui è disegnato un bue" }
    ],

    opere: [
      "cristo-helios-vaticano.jpg",
      "galla-placidia-pastore.jpg",
      "san-marco-genesi.jpg",
      "battistero-neoniano.jpg",
      "teofane-trasfigurazione.jpg",
      "segantini-ave-maria.jpg",
      "tanner-annunciazione.jpg"
    ],

    musica: {
      titolo: "Franz Liszt, *I tre Re*, dall'oratorio *Christus*",
      testo: "Il tema dei Magi sale di una quinta. Quello della stella è la stessa figura rovesciata: scende. Un terzo tema li unisce.",
      disegno: "tre-re.svg",
      alt: "Una linea di note scure sale, una linea di note d'oro scende da una stella, poi le due si incontrano",
      ascolto: { nome: "Ascolta su IMSLP", url: "https://imslp.org/wiki/Christus,_S.3_(Liszt,_Franz)" }
    },

    fonti: [
      { nome: "Matteo 2,1-12", dove: "vatican.va", url: "https://www.vatican.va/archive/ITA0001/_PTQ.HTM" },
      { nome: "Senofane, frammenti 15 e 23", dove: "Enciclopedia di filosofia di Stanford", url: "https://plato.stanford.edu/entries/xenophanes/" },
      { nome: "Agostino, *Confessioni* X,6", dove: "vatican.va", url: "https://www.vatican.va/spirit/documents/spirit_20020903_agostino_it.html" },
      { nome: "Francesco, *Cantico delle creature*", dove: "testo originale", url: "https://en.wikipedia.org/wiki/Canticle_of_the_Sun" },
      { nome: "*Grande inno ad Aton*", dove: "University College London", url: "https://www.ucl.ac.uk/museums-static/digitalegypt/amarna/belief.html" },
      { nome: "Salmo 8", dove: "Bibbia CEI 2008", url: "https://www.bibbiaedu.it/CEI2008/at/Sal/8/" },
      { nome: "I temi dei tre Re", dove: "Liszt, *Christus*", url: "https://en.wikipedia.org/wiki/Christus_(Liszt)" }
    ]
  },

  { numero: 2, nome: "Il grido", dal: "2027-01-27" },
  { numero: 3, nome: "Il soffio", dal: "2027-02-17" },
  { numero: 4, nome: "Il Nome", dal: "2027-03-10" },
  { numero: 5, nome: "Il volto", dal: "2027-03-31" },
  { numero: 6, nome: "Il secolo delle prove", dal: "2027-04-21" },
  { numero: 7, nome: "Il silenzio", dal: "2027-05-12" },
  { numero: 8, nome: "Il Signore del Cielo", dal: "2027-06-02" },
  { numero: 9, nome: "Il fuoco", dal: "2027-06-23" },
  { numero: 10, nome: "Il tribunale", dal: "2027-07-14" },
  { numero: 11, nome: "L'eclissi", dal: "2027-08-04" },
  { numero: 12, nome: "Dopo il teismo", dal: "2027-08-25" }
];

/* Il brano che accompagna i passi, da una stazione all'altra. */
const MUSICA_DEL_CAMMINO = {
  titolo: "Franz Liszt, *Années de pèlerinage*",
  ascolto: { nome: "Ascolta su IMSLP", url: "https://imslp.org/wiki/Ann%C3%A9es_de_p%C3%A8lerinage_I,_S.160_(Liszt,_Franz)" }
};
