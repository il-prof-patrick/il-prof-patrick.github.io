window.MODULO = {
  anno: 'Seconda liceo · Informatica',
  titolo: 'Modulo · Logica e IA simbolica',
  capitoli: [
    { n: 1, titolo: 'Macchine che ragionano: che cos’è la logica', file: 'capitolo-01.html', descr: 'Dalle macchine che seguono regole alla logica: un linguaggio senza ambiguità per scrivere ciò che si sa, e lo studio di quando un ragionamento è valido.' },
    { n: 2, titolo: 'La logica proposizionale', file: 'capitolo-02.html', descr: 'Le frasi che sono o vere o false e le parole che le uniscono: il primo linguaggio formale per scrivere fatti e regole.' },
    { n: 3, titolo: 'Tavole di verità', file: 'capitolo-03.html', descr: 'Calcolare il valore di una formula in tutte le situazioni possibili: per capire se è sempre vera, mai vera o vera solo a volte, e se due formule dicono la stessa cosa.' },
    { n: 4, titolo: 'Implicazione e ragionamenti', file: 'capitolo-04.html', descr: 'Gli schemi di ragionamento sempre validi, che si possono concatenare fino a una conclusione sicura, e quelli che sembrano validi ma non lo sono.' },
    { n: 5, titolo: 'La logica dei predicati', file: 'capitolo-05.html', descr: 'Aprire le proposizioni per vedere gli oggetti di cui parlano, le loro proprietà e le loro relazioni: il linguaggio delle basi di conoscenza.' },
    { n: 6, titolo: 'I quantificatori', file: 'capitolo-06.html', descr: '«Tutti» e «qualcuno» in formula: scrivere regole che valgono per molti oggetti, tradurle senza errori e usarle per ragionare.' },
    { n: 7, titolo: 'I limiti della logica classica', file: 'capitolo-07.html', descr: 'Le eccezioni che non finiscono mai, le parole vaghe, l’incertezza e ciò che nessun programma può fare: dove la logica classica si ferma, e che cosa si è inventato per andare oltre.' },
    { n: 8, titolo: 'Sistemi a regole e sistemi esperti', file: 'capitolo-08.html', descr: 'Dall’idea che pensare sia manipolare simboli ai programmi che ragionano come uno specialista: come si scrivono fatti e regole, come li usa un motore inferenziale, e che cosa le regole sanno fare e che cosa no.' },
    { n: 9, titolo: 'DLV: costruire una base di conoscenza', file: 'capitolo-09.html', descr: 'Scrivere fatti e regole in un vero linguaggio e lasciare che il computer ricavi tutto ciò che ne segue. Un unico esempio accompagna tutto il capitolo: lo zoo.' }
  ],
  // parole affini per «Cerca nel modulo»: chi cerca una parola trova anche le altre del gruppo
  sinonimi: [
    ["implicazione", "condizionale"],
    ["doppia implicazione", "bicondizionale", "se e solo se", "↔"],
    ["congiunzione", "AND", "∧"],
    ["disgiunzione", "OR", "∨"],
    ["negazione", "NOT", "¬"],
    ["proposizione", "enunciato"],
    ["tautologia", "sempre vera"],
    ["contraddizione", "sempre falsa"],
    ["sistema esperto", "sistemi esperti"],
    ["base di conoscenza", "knowledge base"],
    ["motore inferenziale", "motore di inferenza", "inferenza"],
    ["quantificatore universale", "per ogni", "∀"],
    ["quantificatore esistenziale", "esiste", "∃"],
    ["IA simbolica", "intelligenza artificiale simbolica", "GOFAI"],
    ["ASP", "answer set programming", "answer set"],
    ["connettivo", "operatore logico"]
  ]
};
