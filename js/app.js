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
   La posizione sul filo e la bozza del pensiero restano nel suo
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

/* ricorda(1, { filo: 30 }) per una stazione, ricorda("firma", "M.") per tutte. */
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

/* Altezza del nodo sul filo: in alto un Tu (0), in basso un principio (100). */
function altezzaNodo(valore) {
  return 14 + valore * 0.36;
}

function mostraFilo() {
  const memoria = leggiMemoria();
  const elenco = el("stazioni");
  elenco.textContent = "";

  STAZIONI.forEach(function (s) {
    const aperta = Boolean(s.via) && s.dal <= oggi;
    const corrente = s === stazione;
    const voce = crea("li", corrente ? "corrente" : aperta ? "aperta" : "");

    const nodo = crea("span", "nodo");
    nodo.dataset.stazione = s.numero;
    voce.appendChild(nodo);

    const contenuto = aperta ? crea("button") : voce;
    if (aperta) {
      contenuto.type = "button";
      if (corrente) contenuto.setAttribute("aria-current", "true");
      contenuto.addEventListener("click", function () { apriStazione(s); });
      voce.appendChild(contenuto);
    }
    contenuto.appendChild(crea("span", "quando", scriviData(s.dal, { day: "numeric", month: "short" })));
    contenuto.appendChild(crea("span", "nome", s.nome));
    elenco.appendChild(voce);
  });

  STAZIONI.forEach(function (s) {
    const salvata = memoria[s.numero];
    spostaNodo(s.numero, salvata && typeof salvata.filo === "number" ? salvata.filo : 50);
  });
}

function spostaNodo(numero, valore) {
  document.querySelector('.nodo[data-stazione="' + numero + '"]').style.top = altezzaNodo(valore) + "px";

  const punti = STAZIONI.map(function (s, i) {
    const nodo = document.querySelector('.nodo[data-stazione="' + s.numero + '"]');
    return (i * 100 + 50) + "," + (parseFloat(nodo.style.top) || altezzaNodo(50));
  });
  el("filo-linea").setAttribute("points", punti.join(" "));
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

  scriviTesto(el("testo-via"), stazione.via);
  scriviTesto(el("testo-contro"), stazione.contro);
  scriviTesto(el("testo-sponda"), stazione.sponda);
  el("riquadro-alberto").hidden = !stazione.alberto;
  scriviTesto(el("testo-alberto"), stazione.alberto || "");

  mostraPensiero();
  mostraOpera();
  mostraMusica();
  mostraFonti();
  mostraVoci(stazione.voci);
  mostraAmici(stazione.numero);
}

function mostraPensiero() {
  const trascorsi = numeroGiorno(oggi) - numeroGiorno(STAZIONI[0].dal);
  const frase = FRASI[((trascorsi % FRASI.length) + FRASI.length) % FRASI.length];
  el("pensiero-testo").textContent = frase.testo;
  el("pensiero-testo").lang = frase.traduzione ? "la" : "it";
  el("pensiero-traduzione").textContent = frase.traduzione || "";
  el("pensiero-traduzione").hidden = !frase.traduzione;
  el("pensiero-autore").textContent = frase.autore;
}

/* Le opere della stazione si alternano lungo le tre settimane. */
function mostraOpera() {
  const passati = numeroGiorno(oggi) - numeroGiorno(stazione.dal);
  const durata = Math.floor(GIORNI_PER_STAZIONE / stazione.opere.length);
  const file = stazione.opere[Math.floor(passati / durata) % stazione.opere.length];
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

/* ---------- Respondeo ---------- */

function descriviVerso(valore) {
  if (valore < 35) return "qualcuno che ascolta";
  if (valore > 65) return "qualcosa che regge il mondo";
  return "non lo so dire";
}

function mostraRispondi() {
  const salvata = leggiMemoria()[stazione.numero] || {};
  const valore = typeof salvata.filo === "number" ? salvata.filo : 50;
  el("domanda-stazione").textContent = stazione.domanda;
  el("filo").value = valore;
  el("verso").textContent = descriviVerso(valore);
  el("pensiero").value = salvata.pensiero || "";
  el("firma").value = leggiMemoria().firma || "";
  el("consenso").checked = false;
  el("lascia").disabled = false;
  el("esito").textContent = "";
}

el("filo").addEventListener("input", function () {
  const valore = Number(el("filo").value);
  el("verso").textContent = descriviVerso(valore);
  spostaNodo(stazione.numero, valore);
});

el("filo").addEventListener("change", function () {
  ricorda(stazione.numero, { filo: Number(el("filo").value) });
});

el("pensiero").addEventListener("input", function () {
  ricorda(stazione.numero, { pensiero: el("pensiero").value });
  el("esito").textContent = "";
  el("lascia").disabled = false;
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
