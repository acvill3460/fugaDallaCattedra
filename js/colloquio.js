/* ===========================================================
   AD DIEM — colloquio con le voci della stazione
   -----------------------------------------------------------
   La pagina NON contiene (e non deve contenere) la chiave API.
   Parla con un proxy Apps Script che tiene la chiave lato server
   e decide lui il carattere di ogni ospite (Codice.gs).

   Tutto il testo entra con textContent, mai con innerHTML:
   quello che torna dal modello è contenuto non fidato come
   qualunque altro input.
   =========================================================== */

const CONFIG_COLLOQUIO = {
  /* L'URL /exec della web app Apps Script. */
  urlProxy: "https://script.google.com/macros/s/AKfycbwzyqhzADmemnbC3c28Z-G_xnAK-w5WGLaTd5vPTTPPEFgBkLDc_a1N3GouPk805_8q/exec",

  /* Quante domande può fare un visitatore in una visita, a tutte le
     voci insieme: ogni scambio consuma credito. */
  maxScambi: 6,

  lunghezzaMassimaDomanda: 400
};

/* Il modello non ha memoria fra una chiamata e l'altra: il filo lo
   teniamo noi, uno per ogni voce. */
const conversazioni = {};
let voceScelta = null;
let scambiUsati = 0;
let richiestaInCorso = false;

const elDialogo = document.getElementById("dialogo");
const elDomanda = document.getElementById("domanda");
const elChiedi = document.getElementById("chiedi");
const elContatore = document.getElementById("contatore");

/* ---------- le voci ---------- */

function mostraVoci(voci) {
  const elenco = document.getElementById("voci");
  elenco.textContent = "";

  voci.forEach(function (voce) {
    const ospite = OSPITI.find(function (o) { return o.id === voce.id; });
    const riga = document.createElement("li");

    const testa = document.createElement("div");
    testa.className = "voce-testa";
    const medaglione = document.createElement("img");
    medaglione.src = "img/voci/" + voce.id + ".svg";
    medaglione.alt = voce.alt;
    const chi = document.createElement("div");
    chi.appendChild(paragrafo("voce-nome", voce.breve));
    chi.appendChild(paragrafo("voce-epoca", ospite.epoca));
    testa.appendChild(medaglione);
    testa.appendChild(chi);

    const bottone = document.createElement("button");
    bottone.type = "button";
    bottone.className = "bottone";
    bottone.dataset.voce = voce.id;
    bottone.dataset.breve = voce.breve;

    riga.appendChild(testa);
    riga.appendChild(paragrafo("voce-riga", voce.riga));
    riga.appendChild(bottone);
    elenco.appendChild(riga);
  });

  scegliVoce(voci[0].id);
}

function paragrafo(classe, testo) {
  const p = document.createElement("p");
  p.className = classe;
  p.textContent = testo;
  return p;
}

function scegliVoce(id) {
  voceScelta = OSPITI.find(function (o) { return o.id === id; });
  if (!conversazioni[id]) conversazioni[id] = { cronologia: [], righe: [] };

  document.querySelectorAll("#voci [data-voce]").forEach(function (bottone) {
    const scelta = bottone.dataset.voce === id;
    bottone.setAttribute("aria-pressed", String(scelta));
    bottone.textContent = scelta ? "In colloquio" : "Parla con " + bottone.dataset.breve;
  });

  document.getElementById("colloquio-nome").textContent = voceScelta.nome;
  document.getElementById("colloquio-chi").textContent = voceScelta.presentazione;
  disegnaDialogo();
}

/* Vale per le voci della stazione e per Benedetto, all'ingresso. */
document.addEventListener("click", function (evento) {
  const bottone = evento.target.closest("[data-voce]");
  if (!bottone) return;
  scegliVoce(bottone.dataset.voce);
  document.getElementById("colloquio").scrollIntoView();
  elDomanda.focus({ preventScroll: true });
});

/* ---------- disegno del dialogo ---------- */

/* ℣ = versetto (chi domanda), ℞ = responsorio (chi risponde) */
const SIGLE = { domanda: "℣", risposta: "℞", attesa: "℞", errore: "!" };

function disegnaDialogo() {
  elDialogo.textContent = "";
  conversazioni[voceScelta.id].righe.forEach(function (riga) {
    const blocco = document.createElement("div");
    blocco.className = "riga-dialogo riga-dialogo--" + riga.tipo;
    const sigla = document.createElement("span");
    sigla.className = "sigla";
    sigla.textContent = SIGLE[riga.tipo];
    sigla.setAttribute("aria-hidden", "true");
    blocco.appendChild(sigla);
    blocco.appendChild(paragrafo("", riga.testo));
    elDialogo.appendChild(blocco);
  });
  aggiornaComandi();
}

function aggiornaComandi() {
  const rimasti = CONFIG_COLLOQUIO.maxScambi - scambiUsati;
  const bloccato = richiestaInCorso || rimasti <= 0;
  elDomanda.disabled = bloccato;
  elChiedi.disabled = bloccato;

  if (rimasti <= 0) {
    elContatore.textContent = "Colloquio concluso. Ricarica la pagina per ricominciare.";
  } else if (rimasti === 1) {
    elContatore.textContent = "Ancora una domanda.";
  } else {
    elContatore.textContent = "Ancora " + rimasti + " domande.";
  }
}

/* ---------- chiamata al proxy ---------- */

async function interroga(voce, domanda) {
  const risposta = await fetch(CONFIG_COLLOQUIO.urlProxy, {
    method: "POST",
    /* text/plain di proposito: evita il preflight OPTIONS, che le
       web app Apps Script non gestiscono. Il corpo resta JSON e
       arriva integro in e.postData.contents. */
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      ospite: voce.id,
      messaggi: conversazioni[voce.id].cronologia.concat([{ ruolo: "utente", testo: domanda }])
    })
  });
  return risposta.json();
}

async function chiedi() {
  const domanda = elDomanda.value.trim();
  if (richiestaInCorso) return;
  if (!domanda) {
    elDomanda.focus();
    return;
  }

  /* La risposta torna dopo qualche secondo: nel frattempo si può essere
     passati a un'altra voce, quindi si annota a chi era la domanda. */
  const voce = voceScelta;
  const conversazione = conversazioni[voce.id];

  if (domanda.length > CONFIG_COLLOQUIO.lunghezzaMassimaDomanda) {
    conversazione.righe.push({ tipo: "errore", testo: "Domanda troppo lunga: stai sotto i " +
      CONFIG_COLLOQUIO.lunghezzaMassimaDomanda + " caratteri." });
    disegnaDialogo();
    return;
  }

  richiestaInCorso = true;
  elDomanda.value = "";
  const attesa = { tipo: "attesa", testo: voce.nome + " sta pensando…" };
  conversazione.righe.push({ tipo: "domanda", testo: domanda }, attesa);
  disegnaDialogo();

  let esito;
  try {
    esito = await interroga(voce, domanda);
  } catch (errore) {
    esito = { ok: false, errore: "La domanda non è arrivata. Riprova fra un momento." };
  }

  conversazione.righe.splice(conversazione.righe.indexOf(attesa), 1);
  if (esito.ok) {
    conversazione.righe.push({ tipo: "risposta", testo: esito.testo });
    conversazione.cronologia.push({ ruolo: "utente", testo: domanda }, { ruolo: "ospite", testo: esito.testo });
    scambiUsati += 1;
  } else {
    conversazione.righe.push({ tipo: "errore", testo: esito.errore || "Il colloquio non risponde. Riprova più tardi." });
    if (voceScelta === voce) elDomanda.value = domanda;
  }

  richiestaInCorso = false;
  disegnaDialogo();
  if (!elDomanda.disabled) elDomanda.focus({ preventScroll: true });
}

elChiedi.addEventListener("click", chiedi);

/* Invio manda la domanda, Maiusc+Invio va a capo. */
elDomanda.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter" && !evento.shiftKey) {
    evento.preventDefault();
    chiedi();
  }
});
