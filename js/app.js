/* ===========================================================
   AD DIEM — il cammino
   Testata, filo delle stazioni, passi, stazione, Respondeo.
   Il colloquio con le voci sta in colloquio.js, i pensieri degli
   amici in pensieri.js.

   Tutto il testo entra con textContent, mai con innerHTML.
   =========================================================== */

const FUSO = "Europe/Rome";
const GIORNO_FINALE = "2027-09-01";
const GIORNI_PER_STAZIONE = 21;
const SITO_PUBBLICO = "addiem.coletto.org";
const CHIAVE_MEMORIA = "addiem";

let oggi = giornoDiOggi();
let stazione = null;

/* ---------- date ----------
   Le date viaggiano come testo, "2027-01-06", e si confrontano
   come testo. Il giorno è quello italiano: cambia a mezzanotte
   ora di Roma, per chiunque e ovunque apra la pagina. */

function giornoDiOggi() {
  /* Per vedere la pagina com'è in un altro giorno, prima di pubblicare:
     index.html?giorno=2027-01-14. Sul sito pubblico non vale, altrimenti
     si leggerebbero in anticipo i passi dei giorni dopo. */
  const richiesto = new URLSearchParams(location.search).get("giorno") || "";
  if (location.hostname !== SITO_PUBBLICO && /^\d{4}-\d{2}-\d{2}$/.test(richiesto)) return richiesto;

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
}

function numeroGiorno(data) {
  const parti = data.split("-").map(Number);
  return Date.UTC(parti[0], parti[1] - 1, parti[2]) / 86400000;
}

function dataDaNumero(numero) {
  return new Date(numero * 86400000).toISOString().slice(0, 10);
}

function scriviData(data, opzioni) {
  return new Date(data + "T12:00:00Z")
    .toLocaleDateString("it-IT", Object.assign({ timeZone: "UTC" }, opzioni));
}

function mese(data) {
  return scriviData(data, { month: "long" });
}

/* "del 6", ma "dell'8" e "dell'11"; "al 26", ma "al 1°". */
function conArticolo(preposizione, data) {
  const giorno = Number(data.slice(8));
  const numero = giorno === 1 ? "1°" : String(giorno);
  return preposizione + (giorno === 8 || giorno === 11 ? "l'" : " ") + numero;
}

/* "dal 6 al 26 gennaio", "dal 27 gennaio al 16 febbraio" */
function periodo(inizio, fine) {
  const meseInizio = mese(inizio) === mese(fine) ? "" : " " + mese(inizio);
  return conArticolo("dal", inizio) + meseInizio + " " + conArticolo("al", fine) + " " + mese(fine);
}

/* ---------- piccoli attrezzi ---------- */

function el(id) {
  return document.getElementById(id);
}

function crea(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo) scriviTesto(elemento, testo);
  return elemento;
}

/* Fra *asterischi* il testo diventa corsivo. */
function scriviTesto(elemento, testo) {
  elemento.textContent = "";
  testo.split("*").forEach(function (pezzo, i) {
    if (!pezzo) return;
    if (i % 2 === 0) {
      elemento.appendChild(document.createTextNode(pezzo));
    } else {
      const corsivo = document.createElement("i");
      corsivo.textContent = pezzo;
      elemento.appendChild(corsivo);
    }
  });
}

/* Un paragrafo per ogni riga del testo. */
function scriviCapoversi(elemento, testo) {
  elemento.textContent = "";
  testo.split("\n").forEach(function (riga) {
    elemento.appendChild(crea("p", "", riga));
  });
}

function creaLink(testo, url) {
  const link = crea("a", "", testo);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function impostaAscolto(id, ascolto) {
  el(id).href = ascolto.url;
  el(id).textContent = ascolto.nome;
}

/* ---------- memoria di chi visita ----------
   Le risposte, la bozza e le righe già scritte restano nel suo
   browser: partono solo con "Lascia il pensiero". localStorage può
   mancare (navigazione privata, dati bloccati): la pagina funziona
   lo stesso, solo che al ritorno non ricorda. */

function leggiMemoria() {
  try {
    return JSON.parse(localStorage.getItem(CHIAVE_MEMORIA)) || {};
  } catch (errore) {
    return {};
  }
}

/* ricorda(1, { pensiero: "…" }) per una stazione, ricorda("firma", "M.") per tutte. */
function ricorda(chiave, valore) {
  const memoria = leggiMemoria();
  memoria[chiave] = typeof valore === "string" ? valore : Object.assign({}, memoria[chiave], valore);
  try {
    localStorage.setItem(CHIAVE_MEMORIA, JSON.stringify(memoria));
  } catch (errore) {
    /* Pazienza: vale per questa visita e basta. */
  }
}

/* ---------- testata ---------- */

function mostraTestata() {
  const mancano = numeroGiorno(GIORNO_FINALE) - numeroGiorno(oggi);
  const riga = el("data");
  riga.textContent = scriviData(oggi, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  if (mancano > 0) {
    riga.appendChild(document.createTextNode(", "));
    riga.appendChild(crea("b", "", String(mancano)));
    riga.appendChild(document.createTextNode((mancano === 1 ? " giorno" : " giorni") + " al 1° settembre"));
  } else if (mancano === 0) {
    riga.appendChild(document.createTextNode(". Ci siamo!"));
  }
}

/* ---------- il filo delle stazioni ---------- */

/* Ultima stazione già cominciata e già scritta. */
function stazioneAperta(data) {
  const aperte = STAZIONI.filter(function (s) { return s.via && s.dal <= data; });
  return aperte.length ? aperte[aperte.length - 1] : null;
}

/* Il filo passa per tutti alla stessa altezza: si fa pieno dove c'è una
   risposta, qualunque sia, e la scrive sotto la stazione. */
function mostraFilo() {
  const memoria = leggiMemoria();
  const elenco = el("stazioni");
  elenco.textContent = "";

  STAZIONI.forEach(function (s) {
    const aperta = Boolean(s.via) && s.dal <= oggi;
    const corrente = s === stazione;
    const voce = crea("li", corrente ? "corrente" : aperta ? "aperta" : "");

    voce.appendChild(crea("span", "nodo"));

    const contenuto = aperta ? crea("button") : voce;
    if (aperta) {
      contenuto.type = "button";
      if (corrente) contenuto.setAttribute("aria-current", "true");
      contenuto.addEventListener("click", function () { apriStazione(s); });
      voce.appendChild(contenuto);
    }
    contenuto.appendChild(crea("span", "quando", scriviData(s.dal, { day: "numeric", month: "short" })));
    contenuto.appendChild(crea("span", "nome", s.nome));

    const risposte = leggiRisposte((memoria[s.numero] || {}).risposte, "breve");
    if (risposte.length) {
      voce.classList.add("risposta-data");
      contenuto.appendChild(crea("span", "breve", risposte.join(", ")));
    }
    elenco.appendChild(voce);
  });
}

function apriStazione(scelta) {
  stazione = scelta;
  mostraFilo();
  mostraPassi();
  mostraStazione();
  mostraRispondi();
  el("stazione").scrollIntoView();
}

/* ---------- i passi ---------- */

function mostraPassi() {
  const elenco = el("passi");
  const inizio = numeroGiorno(stazione.dal);
  let ultimo = null;
  elenco.textContent = "";

  for (let i = 0; i < GIORNI_PER_STAZIONE; i++) {
    const data = dataDaNumero(inizio + i);
    const aperto = Boolean(PASSI[data]) && data <= oggi;
    const voce = crea("li");
    const segno = crea(aperto ? "button" : "span", aperto ? "" : "chiuso");
    segno.appendChild(crea("span", "cerchio", String(Number(data.slice(8)))));

    if (aperto) {
      segno.type = "button";
      segno.dataset.data = data;
      segno.classList.toggle("oggi", data === oggi);
      segno.setAttribute("aria-label", scriviData(data, { day: "numeric", month: "long" }) + ", " + PASSI[data].nome);
      segno.addEventListener("click", function () { mostraPasso(data); });
      ultimo = data;
    }
    voce.appendChild(segno);
    elenco.appendChild(voce);
  }

  el("scheda-passo").hidden = !ultimo;
  if (ultimo) mostraPasso(ultimo);
}

function mostraPasso(data) {
  const passo = PASSI[data];

  document.querySelectorAll("#passi button").forEach(function (bottone) {
    bottone.setAttribute("aria-pressed", String(bottone.dataset.data === data));
  });

  el("passo-disegno").src = "img/passi/" + passo.disegno;
  el("passo-disegno").alt = passo.alt;
  el("passo-quando").textContent = data === oggi
    ? "Il passo di oggi, " + scriviData(data, { day: "numeric", month: "long" })
    : "Il passo " + conArticolo("del", data) + " " + mese(data);
  el("passo-nome").textContent = passo.nome;
  el("passo-vita").textContent = passo.vita;
  scriviTesto(el("passo-racconto"), passo.testo);

  const fonti = el("passo-fonti");
  fonti.textContent = passo.perche + (passo.fonti.length === 1 ? " Fonte: " : " Fonti: ");
  passo.fonti.forEach(function (fonte, i) {
    if (i) fonti.appendChild(document.createTextNode(", "));
    fonti.appendChild(creaLink(fonte.nome, fonte.url));
  });
}

/* ---------- la stazione ---------- */

function mostraStazione() {
  const fine = dataDaNumero(numeroGiorno(stazione.dal) + GIORNI_PER_STAZIONE - 1);
  el("stazione-quando").textContent = "Stazione " + stazione.numero + ", " + periodo(stazione.dal, fine);
  el("stazione-nome").textContent = stazione.nome;
  el("stazione-quaestio").textContent = stazione.quaestio || "";

  scriviTesto(el("testo-via"), stazione.via);
  scriviTesto(el("testo-contro"), stazione.contro);
  scriviTesto(el("testo-sponda"), stazione.sponda);
  el("riquadro-alberto").hidden = !stazione.alberto;
  scriviTesto(el("testo-alberto"), stazione.alberto || "");

  mostraLettera();
  mostraPensiero();
  mostraOpera();
  mostraMusica();
  mostraFonti();
  mostraVoci(stazione.voci);
  mostraAmici(stazione.numero);
}

/* La lettera che apre il percorso. È intera la prima volta, poi resta
   ripiegata alle prime righe: chi torna ogni giorno la ritrova, ma non se
   la vede sempre davanti. */
function mostraLettera() {
  const lettera = stazione.lettera;
  el("lettera").hidden = !lettera;
  if (!lettera) return;
  scriviCapoversi(el("lettera-inizio"), lettera.inizio);
  scriviCapoversi(el("lettera-testo"), lettera.testo);
  impostaAscolto("lettera-ascolto", lettera.ascolto);
  piegaLettera(leggiMemoria().lettera === "letta");
  ricorda("lettera", "letta");
}

function piegaLettera(piegata) {
  el("lettera-seguito").hidden = piegata;
  el("lettera-piega").textContent = piegata ? "Continua a leggere" : "Ripiega la lettera";
  el("lettera-piega").setAttribute("aria-expanded", String(!piegata));
}

el("lettera-piega").addEventListener("click", function () {
  piegaLettera(!el("lettera-seguito").hidden);
});

/* Una frase al giorno, a rotazione, se il passo di oggi non porta la sua. */
function mostraPensiero() {
  const trascorsi = numeroGiorno(oggi) - numeroGiorno(STAZIONI[0].dal);
  const passo = PASSI[oggi] || {};
  const frase = passo.frase || FRASI[((trascorsi % FRASI.length) + FRASI.length) % FRASI.length];
  el("pensiero-testo").textContent = frase.testo;
  el("pensiero-testo").lang = frase.traduzione ? "la" : "it";
  el("pensiero-traduzione").textContent = frase.traduzione || "";
  el("pensiero-traduzione").hidden = !frase.traduzione;
  el("pensiero-autore").textContent = frase.autore;
}

/* Le opere della stazione si alternano lungo le tre settimane, se il
   passo di oggi non ne chiede una sua. */
function mostraOpera() {
  const passati = numeroGiorno(oggi) - numeroGiorno(stazione.dal);
  const durata = Math.floor(GIORNI_PER_STAZIONE / stazione.opere.length);
  const passo = PASSI[oggi] || {};
  const file = passo.opera || stazione.opere[Math.floor(passati / durata) % stazione.opere.length];
  const opera = OPERE.find(function (o) { return o.file === file; });

  const cornice = el("opera");
  cornice.textContent = "";

  const immagine = document.createElement("img");
  immagine.src = "img/" + opera.file;
  immagine.alt = opera.titolo + (opera.autore === "Anonimo" ? "" : ", " + opera.autore);
  immagine.loading = "lazy";
  /* Meglio una mancanza dichiarata che l'icona di immagine spezzata. */
  immagine.addEventListener("error", function () {
    immagine.replaceWith(crea("p", "servizio mancante", "Immagine non trovata: img/" + opera.file));
  });
  cornice.appendChild(immagine);

  const didascalia = crea("figcaption");
  didascalia.appendChild(crea("i", "", opera.titolo));
  didascalia.appendChild(document.createTextNode(
    (opera.autore === "Anonimo" ? "" : ", " + opera.autore) + ", " + opera.anno + ". " + opera.dove + ". " + (opera.nota || "")));
  cornice.appendChild(didascalia);
}

function mostraMusica() {
  el("musica-disegno").src = "img/musica/" + stazione.musica.disegno;
  el("musica-disegno").alt = stazione.musica.alt;
  scriviTesto(el("musica-titolo"), stazione.musica.titolo);
  scriviTesto(el("musica-testo"), stazione.musica.testo);
  impostaAscolto("musica-ascolto", stazione.musica.ascolto);
}

function mostraFonti() {
  const elenco = el("fonti");
  elenco.textContent = "";
  stazione.fonti.forEach(function (fonte) {
    const voce = crea("li");
    voce.appendChild(creaLink(fonte.nome, fonte.url));
    voce.appendChild(crea("span", "servizio", fonte.dove));
    elenco.appendChild(voce);
  });
}

/* ---------- Respondeo ----------
   Di ogni stazione il browser ricorda:
     pensiero   la bozza, finché non parte
     risposte   gli id scelti adesso, da RISPOSTE in contenuti.js
     giorno     quando sono stati scelti
     righe      quelle di prima: { giorno, risposte, pensiero }
   Una riga già scritta non si tocca più: chi cambia idea ne aggiunge
   un'altra. */

function mostraRispondi() {
  const memoria = leggiMemoria();
  const salvata = memoria[stazione.numero] || {};
  el("domanda-stazione").textContent = stazione.domanda;
  el("pensiero").value = salvata.pensiero || "";
  el("firma").value = memoria.firma || "";
  el("esito").textContent = "";
  mostraRisposte(salvata.risposte || []);
  mostraRighe(salvata.righe || []);
  azzeraConsensi();
  el("lascia").disabled = false;
}

/* Dagli id alle parole: `campo` è "frase" o "breve". Un id che non
   esiste più si salta. */
function leggiRisposte(scelte, campo) {
  return RISPOSTE
    .filter(function (r) { return (scelte || []).includes(r.id); })
    .map(function (r) { return r[campo]; });
}

function mostraRisposte(scelte) {
  const elenco = el("risposte");
  elenco.textContent = "";
  RISPOSTE.forEach(function (risposta) {
    const etichetta = crea("label", "risposta");
    const casella = crea("input");
    casella.type = "checkbox";
    casella.value = risposta.id;
    casella.checked = scelte.includes(risposta.id);
    casella.addEventListener("change", cambiaRisposte);
    etichetta.appendChild(casella);
    etichetta.appendChild(crea("span", "", risposta.frase));
    elenco.appendChild(etichetta);
  });
}

function risposteScelte() {
  return Array.from(document.querySelectorAll("#risposte input:checked"), function (casella) { return casella.value; });
}

function cambiaRisposte() {
  const salvata = leggiMemoria()[stazione.numero] || {};
  const righe = salvata.righe || [];
  const ultima = righe[righe.length - 1];

  /* Nello stesso giorno si corregge. In un altro giorno è un ripensamento,
     e la risposta di prima resta scritta, se non è già in una riga partita. */
  const vecchie = salvata.risposte || [];
  const giaScritta = ultima && ultima.giorno === salvata.giorno && String(ultima.risposte) === String(vecchie);
  if (vecchie.length && salvata.giorno !== oggi && !giaScritta) {
    righe.push({ giorno: salvata.giorno, risposte: vecchie, pensiero: "" });
  }

  ricorda(stazione.numero, { risposte: risposteScelte(), giorno: oggi, righe: righe });
  mostraFilo();
  mostraRighe(righe);
  riapriInvio();
}

/* Il diario di chi visita: le righe di prima, dalla più vecchia. */
function mostraRighe(righe) {
  const elenco = el("righe");
  elenco.textContent = "";
  righe.forEach(function (riga) {
    const voce = crea("li");
    voce.appendChild(crea("span", "servizio", scriviData(riga.giorno, { day: "numeric", month: "long" })));
    const frasi = leggiRisposte(riga.risposte, "frase").join(" ");
    if (frasi) voce.appendChild(crea("p", "riga-risposte", frasi));
    if (riga.pensiero) {
      const testo = crea("p");
      testo.textContent = riga.pensiero;
      voce.appendChild(testo);
    }
    elenco.appendChild(voce);
  });
  el("riquadro-righe").hidden = righe.length === 0;
}

/* Un pensiero partito diventa una riga, e il foglio torna bianco. Mentre
   partiva, però, si può aver aperto un'altra stazione o scritto altro:
   quello che c'è sotto gli occhi non si tocca. */
function aggiungiRiga(numero, riga) {
  const righe = ((leggiMemoria()[numero] || {}).righe || []).concat(riga);
  ricorda(numero, { righe: righe, giorno: riga.giorno });
  if (stazione.numero !== numero) {
    ricorda(numero, { pensiero: "" });
    return;
  }
  mostraRighe(righe);
  if (el("pensiero").value.trim() !== riga.pensiero) return;
  ricorda(numero, { pensiero: "" });
  el("pensiero").value = "";
  azzeraConsensi();
}

/* Ogni pensiero ha i suoi consensi: non si ricordano e non si ereditano. */
function azzeraConsensi() {
  document.querySelectorAll(".consensi input").forEach(function (casella) { casella.checked = false; });
}

function riapriInvio() {
  el("esito").textContent = "";
  el("lascia").disabled = false;
}

el("pensiero").addEventListener("input", function () {
  ricorda(stazione.numero, { pensiero: el("pensiero").value });
  riapriInvio();
});

/* Per chi scrive da un computer non suo: via righe, risposte, bozze e firma.
   Quello che è già partito resta nel foglio di Alberto. */
el("dimentica").addEventListener("click", function () {
  try {
    localStorage.removeItem(CHIAVE_MEMORIA);
  } catch (errore) {
    /* Se la memoria è bloccata non c'è niente da cancellare. */
  }
  mostraFilo();
  mostraRispondi();
  el("esito").textContent = "Cancellato da questo dispositivo.";
});

/* ---------- avvio ---------- */

function disegnaPagina(data) {
  oggi = data;
  stazione = stazioneAperta(oggi);
  document.body.classList.toggle("in-attesa", !stazione);

  mostraTestata();
  mostraFilo();

  if (!stazione) {
    el("entra").href = "#cammino";
    el("attesa").textContent = "Il cammino comincia " +
      conArticolo("il", STAZIONI[0].dal) + " " + mese(STAZIONI[0].dal) + ".";
    return;
  }

  el("entra").href = "#stazione";
  scriviTesto(el("cammino-musica"), MUSICA_DEL_CAMMINO.titolo);
  impostaAscolto("cammino-ascolto", MUSICA_DEL_CAMMINO.ascolto);
  mostraPassi();
  mostraStazione();
  mostraRispondi();
}

disegnaPagina(oggi);
