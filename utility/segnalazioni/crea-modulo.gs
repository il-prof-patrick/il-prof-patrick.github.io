/* Segnalazioni dal sito — da eseguire UNA volta in script.google.com:
   Nuovo progetto → incolla tutto questo file → salva → scegli «creaModulo» → Esegui → autorizza.
   Crea il Google Form, il Foglio con le risposte e la mail automatica a ogni segnalazione.
   Nel «Registro di esecuzione» stampa il blocco FORM da copiare in assets/segnala.js. */

var TITOLI = ['Argomento', 'Indirizzo e anno', 'Nome e cognome', 'Segnalazione', 'Pagina'];

function creaModulo() {
  // Un'esecuzione precedente può aver lasciato il trigger: lo togliamo per non ricevere mail doppie.
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  var form = FormApp.create('Segnalazioni dal sito');
  form.setDescription('Riceve le segnalazioni del pulsante «Segnala» del sito. Non cambiare né riordinare le domande: il sito le usa.');
  var items = TITOLI.map(function (t, i) {
    return i === 3 ? form.addParagraphTextItem().setTitle(t) : form.addTextItem().setTitle(t);
  });
  form.setAcceptingResponses(true);
  try { form.setRequireLogin(false); } catch (e) {} // account della scuola: di default il Form è chiuso agli esterni (errore 401)
  if (typeof form.setPublished === 'function') form.setPublished(true);

  var foglio = SpreadsheetApp.create('Segnalazioni dal sito (risposte)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, foglio.getId());
  ScriptApp.newTrigger('inviaMail').forForm(form).onFormSubmit().create();

  // Gli «entry.N» che il sito deve usare si leggono da un link precompilato.
  var r = form.createResponse();
  items.forEach(function (it, i) { r.withItemResponse(it.createResponse('X' + i)); });
  var pre = r.toPrefilledUrl();
  var id = function (i) { return 'entry.' + pre.match(new RegExp('entry\\.(\\d+)=X' + i))[1]; };
  var invio = form.getPublishedUrl().replace(/\/viewform.*$/, '/formResponse');

  Logger.log('Form: ' + form.getEditUrl());
  Logger.log('Foglio: ' + foglio.getUrl());
  Logger.log("Da copiare in assets/segnala.js:\n  var FORM = {\n    invio: '" + invio + "',\n" +
    "    argomento: '" + id(0) + "', classe: '" + id(1) + "', nome: '" + id(2) + "', testo: '" + id(3) + "', pagina: '" + id(4) + "'\n  };");
}

// Mail a ogni segnalazione, con tutto il contenuto e il link al Foglio.
function inviaMail(e) {
  var v = {};
  e.response.getItemResponses().forEach(function (r) { v[r.getItem().getTitle()] = r.getResponse(); });
  var foglio = SpreadsheetApp.openById(e.source.getDestinationId()).getUrl();
  var corpo = TITOLI.map(function (t) { return t + ': ' + (v[t] || '—'); }).join('\n\n');
  // In HTML il testo va a capo solo dove l'ha scritto lo studente (il testo semplice viene spezzato a ~76 caratteri).
  var esc = function (s) { return String(s || '—').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var html = TITOLI.map(function (t) {
    return '<p style="margin:0 0 14px"><b>' + t + '</b><br><span style="white-space:pre-wrap">' + esc(v[t]) + '</span></p>';
  }).join('') + '<p><a href="' + foglio + '">Tutte le segnalazioni</a></p>';
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: '[Segnalazione sito] ' + (v['Argomento'] || '') + ' – ' + (v['Indirizzo e anno'] || ''),
    body: corpo + '\n\nTutte le segnalazioni: ' + foglio,
    htmlBody: html
  });
}
