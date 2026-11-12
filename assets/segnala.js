/* Informatica con il Prof. Patrick — pulsante «Segnala»: un modulo nel sito che invia la segnalazione
   a un Google Form (risposte nel Foglio collegato + mail dal trigger in utility/segnalazioni/crea-modulo.gs).
   Si carica da sola: basta <script src=".../assets/segnala.js"></script> (nei moduli la carica sito.js). */
(function () {
  'use strict';
  if (window.__segnala) return; window.__segnala = true;

  // Dati del Google Form: li stampa crea-modulo.gs. Se il Form cambia, aggiornare qui.
  var FORM = {
    invio: 'https://docs.google.com/forms/d/e/1FAIpQLSeJdoYz7RVP4LWbbBx1glCjl4FYSZr99mU5P8QY_fmPvml0QA/formResponse',
    argomento: 'entry.172489233', classe: 'entry.340742882', nome: 'entry.609402871', testo: 'entry.853536518', pagina: 'entry.202876781'
  };

  var ARGOMENTI = ['Errore nei contenuti (testo, esercizi, soluzioni)', 'Qualcosa nel sito non funziona',
    'Richiesta di miglioramento', 'Feedback generico', 'Altro'];
  var ANNI = ['prima', 'seconda', 'terza', 'quarta', 'quinta'];
  var CLASSI = [];
  ['Liceo', 'ITIS'].forEach(function (i) { for (var n = 1; n <= 5; n++) CLASSI.push(i + ' ' + n + 'ª'); });

  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function salva(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Classe dalla pagina: liceo/<anno>/… oppure programma.html?indirizzo=…&anno=…; se no l'ultima usata.
  function classeDellaPagina() {
    var m = location.pathname.match(/\/(liceo|itis)\/(prima|seconda|terza|quarta|quinta)\//);
    if (m) return (m[1] === 'itis' ? 'ITIS ' : 'Liceo ') + (ANNI.indexOf(m[2]) + 1) + 'ª';
    var q = new URLSearchParams(location.search), a = +q.get('anno');
    if (q.get('indirizzo') && a >= 1 && a <= 5) return (q.get('indirizzo') === 'itis' ? 'ITIS ' : 'Liceo ') + a + 'ª';
    return leggi('ip-classe') || '';
  }

  var CSS =
    '.sg-tasto{position:fixed;right:16px;bottom:16px;z-index:30;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;' +
      'border:1px solid var(--border,var(--line-2,#dbe2ea));background:var(--surface-000,var(--surface,#fff));color:var(--ink,#0e161f);' +
      'font:600 14px/1 var(--font-sans,var(--font,system-ui,sans-serif));cursor:pointer;box-shadow:0 4px 14px rgba(14,22,31,.16)}' +
    '.sg-tasto:hover{border-color:var(--brand-500,var(--c1,#0f8d80));color:var(--brand-ink,var(--c1,#075c54))}' +
    '.sg-tasto:focus-visible,.sg-box :focus-visible{outline:2px solid var(--focus-ring,var(--c1,#0f8d80));outline-offset:2px}' +
    '.sg-tasto svg,.sg-box svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}' +
    '.sg-box{margin:auto;width:min(520px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:24px;border-radius:10px;' +
      'border:1px solid var(--border,var(--line-2,#dbe2ea));background:var(--surface-000,var(--surface,#fff));color:var(--ink,#0e161f);' +
      'font:15px/1.45 var(--font-sans,var(--font,system-ui,sans-serif));box-shadow:0 24px 60px -20px rgba(0,0,0,.45)}' +
    '.sg-box::backdrop{background:rgba(8,12,16,.5)}' +
    '.sg-box h2{margin:0 0 18px;font-size:20px;line-height:1.25}' +
    '.sg-box label{display:block;margin:0 0 14px;font-weight:600;font-size:14px}' +
    '.sg-box label small{font-weight:400;color:var(--ink-muted,var(--ink-2,#46566a))}' +
    '.sg-box select,.sg-box input,.sg-box textarea{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:9px 10px;border-radius:6px;' +
      'border:1px solid var(--border-strong,var(--line-2,#78889a));background:var(--surface-100,var(--bg,#f4f7fa));color:inherit;font:inherit;font-size:15px}' +
    '.sg-box textarea{min-height:130px;resize:vertical}' +
    '.sg-righe{display:flex;gap:10px;justify-content:flex-end;align-items:center;flex-wrap:wrap;margin-top:6px}' +
    '.sg-righe button{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:6px;font:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer;' +
      'border:1px solid var(--border,var(--line-2,#dbe2ea));background:transparent;color:inherit}' +
    '.sg-righe .sg-invia{background:var(--brand-600,var(--c1,#0a6f66));border-color:transparent;color:var(--on-brand,#fff)}' +
    '.sg-righe button:disabled{opacity:.6;cursor:wait}' +
    '.sg-esito{margin:0 auto 0 0;font-size:14px}.sg-esito.ko{color:var(--errore-ink,var(--bad,#a62a20))}' +
    '.sg-chiudi{position:absolute;top:12px;right:12px;padding:6px;border:0;background:none;color:inherit;cursor:pointer;border-radius:6px}' +
    '@media print{.sg-tasto{display:none}}';

  var IC_MSG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M12 7v4"/><path d="M12 15h.01"/></svg>';
  var IC_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  function opzioni(lista) { return '<option value="">Scegli…</option>' + lista.map(function (v) { return '<option>' + v + '</option>'; }).join(''); }

  function avvia() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var tasto = document.createElement('button');
    tasto.type = 'button'; tasto.className = 'sg-tasto'; tasto.innerHTML = IC_MSG + '<span>Segnala</span>';
    tasto.title = 'Segnala un errore o lascia un feedback al Prof.';

    var box = document.createElement('dialog');
    box.className = 'sg-box'; box.setAttribute('aria-labelledby', 'sg-titolo');
    box.innerHTML =
      '<button type="button" class="sg-chiudi" aria-label="Chiudi">' + IC_X + '</button>' +
      '<h2 id="sg-titolo">Segnala al Prof.</h2>' +
      '<form novalidate>' +
        '<label>Argomento<select name="argomento" required>' + opzioni(ARGOMENTI) + '</select></label>' +
        '<label>Indirizzo e anno<select name="classe" required>' + opzioni(CLASSI) + '</select></label>' +
        '<label>Nome e cognome <small>(facoltativo)</small><input name="nome" autocomplete="name" maxlength="120"></label>' +
        '<label>Che cosa vuoi segnalare?<textarea name="testo" required maxlength="5000" placeholder="Più dettagli scrivi (dove, che cosa succede), più è facile sistemare."></textarea></label>' +
        '<div class="sg-righe"><p class="sg-esito" role="status" aria-live="polite"></p>' +
          '<button type="button" class="sg-annulla">Annulla</button>' +
          '<button type="submit" class="sg-invia">Invia</button></div>' +
      '</form>';
    document.body.appendChild(tasto); document.body.appendChild(box);

    var f = box.querySelector('form'), esito = box.querySelector('.sg-esito'), invia = box.querySelector('.sg-invia');
    function scrivi(t, ko) { esito.textContent = t; esito.className = 'sg-esito' + (ko ? ' ko' : ''); }
    function chiudi() { box.close(); }

    tasto.addEventListener('click', function () {
      if (!f.classe.value) f.classe.value = classeDellaPagina();
      scrivi('');
      if (box.showModal) box.showModal(); else box.setAttribute('open', '');
      (f.argomento.value ? f.testo : f.argomento).focus();
    });
    box.querySelector('.sg-chiudi').addEventListener('click', chiudi);
    box.querySelector('.sg-annulla').addEventListener('click', chiudi);

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.testo.value = f.testo.value.trim();
      var vuoto = [f.argomento, f.classe, f.testo].filter(function (c) { return !c.value; })[0];
      if (vuoto) { scrivi('Compila i campi obbligatori.', true); vuoto.focus(); return; }
      if (!FORM.invio) { scrivi('Le segnalazioni non sono ancora attive.', true); return; }

      var dati = new URLSearchParams();
      dati.append(FORM.argomento, f.argomento.value);
      dati.append(FORM.classe, f.classe.value);
      dati.append(FORM.nome, f.nome.value.trim());
      dati.append(FORM.testo, f.testo.value);
      dati.append(FORM.pagina, document.title + ' — ' + location.href);

      invia.disabled = true; scrivi('Invio in corso…');
      // no-cors: Google non lascia leggere la risposta; se la rete risponde, la segnalazione è arrivata.
      fetch(FORM.invio, { method: 'POST', mode: 'no-cors', body: dati })
        .then(function () {
          salva('ip-classe', f.classe.value);
          f.testo.value = ''; f.argomento.value = '';
          scrivi('Grazie! Segnalazione inviata.');
          setTimeout(function () { if (esito.textContent.indexOf('Grazie') === 0) chiudi(); }, 1800);
        })
        .catch(function () { scrivi('Invio non riuscito: controlla la connessione e riprova.', true); })
        .then(function () { invia.disabled = false; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
