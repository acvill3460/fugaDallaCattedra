/* ===========================================================
   AD DIEM — i pensieri degli amici
   -----------------------------------------------------------
   Chi visita può lasciare un pensiero in fondo alla stazione,
   le risposte che ha scelto, o tutt'e due. Li riceve lo stesso
   proxy del colloquio (Codice.gs), che li scrive nel foglio di
   Alberto. Qui tornano solo i pensieri con il consenso di chi
   scrive E la spunta di Alberto: il controllo lo fa il proxy,
   non la pagina.
   =========================================================== */

/* ---------- nel margine ---------- */

/* Se il proxy non risponde il riquadro resta nascosto: i pensieri
   sono una glossa, la pagina si legge anche senza. */
async function mostraAmici(numero) {
  const riquadro = document.getElementById("amici");
  const elenco = document.getElementById("amici-pensieri");
  riquadro.hidden = true;
  elenco.textContent = "";

  let pensieri = [];
  try {
    const risposta = await fetch(CONFIG_COLLOQUIO.urlProxy + "?pensieri=" + numero);
    pensieri = (await risposta.json()).pensieri || [];
  } catch (errore) {
    return;
  }
  if (stazione.numero !== numero) return;

  pensieri.forEach(function (pensiero) {
    const riga = document.createElement("li");
    riga.appendChild(paragrafo("", pensiero.testo));
    if (pensiero.firma) riga.appendChild(paragrafo("servizio", pensiero.firma));
    elenco.appendChild(riga);
  });
  riquadro.hidden = pensieri.length === 0;
}

/* ---------- lasciare un pensiero ---------- */

const elPensiero = document.getElementById("pensiero");
const elFirma = document.getElementById("firma");
const elLascia = document.getElementById("lascia");
const elEsito = document.getElementById("esito");

async function lasciaPensiero() {
  const numero = stazione.numero;
  const testo = elPensiero.value.trim();
  const risposte = risposteScelte();
  if (!testo && !risposte.length) {
    elEsito.textContent = "Prima scrivi qualcosa, o scegli una frase.";
    elPensiero.focus();
    return;
  }

  elLascia.disabled = true;
  elEsito.textContent = "Sta partendo…";

  let esito;
  try {
    const risposta = await fetch(CONFIG_COLLOQUIO.urlProxy, {
      method: "POST",
      /* text/plain per la stessa ragione del colloquio: niente preflight. */
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        pensiero: testo,
        risposte: leggiRisposte(risposte, "frase"),
        firma: elFirma.value.trim(),
        stazione: numero,
        /* Tre permessi distinti: darne uno non vuol dire dare gli altri. */
        consensi: {
          pagina: document.getElementById("consenso-pagina").checked,
          ia: document.getElementById("consenso-ia").checked,
          libro: document.getElementById("consenso-libro").checked
        }
      })
    });
    esito = await risposta.json();
  } catch (errore) {
    esito = { ok: false };
  }

  if (esito.ok) {
    aggiungiRiga(numero, { giorno: oggi, risposte: risposte, pensiero: testo });
    elEsito.textContent = esito.testo || "Arrivato, grazie.";
  } else {
    elEsito.textContent = esito.errore || "Non è partito. Riprova fra un momento: il testo resta qui.";
    elLascia.disabled = false;
  }
}

elLascia.addEventListener("click", lasciaPensiero);

/* La firma si ricorda da una stazione all'altra. */
elFirma.addEventListener("change", function () {
  ricorda("firma", elFirma.value.trim());
});
