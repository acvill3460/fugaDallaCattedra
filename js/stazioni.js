/* ===========================================================
   AD DIEM — le stazioni
   -----------------------------------------------------------
   Dodici modi di cercare Dio, uno ogni tre settimane, dal
   6 gennaio al 1° settembre 2027.

   Una stazione si apre da sola nel giorno indicato in `dal`, ma
   solo se ha i testi: finché manca `via` resta un nome sul filo.

   Per scriverne una nuova si copia la forma della prima:
     domanda   la domanda lasciata a chi visita
     via       Videtur quod: la strada
     contro    Sed contra: l'obiezione
     sponda    Da un'altra sponda: come lo dicono altrove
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
    domanda: "Quando alzi gli occhi, che cosa c'è lassù?",

    via: "Il percorso si apre nel giorno dei Magi: stranieri, di un'altra fede, che arrivano seguendo una stella. Anche la lingua ha guardato in alto. In latino *dies*, il giorno, e *deus*, il dio, vengono dalla stessa radice, il cielo luminoso. È la stessa di Zeus, di Giove, del Dyaus dei Veda. Prima di avere un nome, Dio è stato una luce.",

    contro: "Senofane, nella Grecia del VI secolo avanti Cristo, risponde che se i buoi avessero mani per dipingere farebbero dèi a forma di buoi. Forse in cielo vediamo soltanto noi stessi, un po' più grandi.",

    sponda: "In Ghana un proverbio akan dice che nessuno mostra Dio a un bambino. Lo conosce da sé, prima di ogni prova e di ogni obiezione.",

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
      { nome: "*Dies* e *deus*", dove: "Università del Texas, lessico indoeuropeo", url: "https://lrc.la.utexas.edu/lex/master/0322" },
      { nome: "Senofane, frammenti 15 e 23", dove: "Enciclopedia di filosofia di Stanford", url: "https://plato.stanford.edu/entries/xenophanes/" },
      { nome: "Agostino, *Confessioni* X,6", dove: "vatican.va", url: "https://www.vatican.va/spirit/documents/spirit_20020903_agostino_it.html" },
      { nome: "Francesco, *Cantico delle creature*", dove: "testo originale", url: "https://en.wikipedia.org/wiki/Canticle_of_the_Sun" },
      { nome: "Il proverbio akan", dove: "Koranteng-Green, 2018", url: "https://core.ac.uk/download/234694972.pdf" },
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
