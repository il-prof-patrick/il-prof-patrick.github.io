# Dispensa Word e quiz Kahoot – stato

## Dispensa: come si fa (deciso e provato con Patrick, ottobre 2026)
- **Formato: Word (.docx)** (scelta di Patrick), impaginato sul modello del suo «Libro di studio» (Desktop › Genera verifiche 2.0 › Materiale didattico): A4, Georgia, titoli blu scuro, una colonna, copertina con filetto oro, **indice con numeri di pagina e link**, intestazione e numeri di pagina.
- **Contenuto = tutto il testo informativo del brainstorming** (stessi file di contenuto della fase 1), nello stesso ordine: paragrafi, elenchi, tabelle (numerate «Tabella 2.1 – …»), formule, codice.
- Riquadri: **Esempio.** (paragrafo con titolo in grassetto), **Nota storica.** (riquadro color sabbia), **Attività di laboratorio.** (riquadro azzurro), errori tipici come paragrafo **Attenzione.** «È sbagliato pensare che …» + correzione.
- **Niente foto e niente animazioni**: gli **schemi** e le **animazioni** del sito diventano **figure statiche numerate** («Figura 2.3 – titolo: che cosa fa capire»), fotografate dal sito al passo più significativo; nei confronti prima/dopo due immagini (a) e (b). Il testo che precede rimanda alla figura «(figura 2.3)».
- A fine capitolo: **Riepilogo del capitolo** (dal Ricorda) e **Verifica la comprensione** (le domande alla classe, numerate C2.1…); in appendice le **risposte**.
- Comando unico: `python3 scripts/dispensa.py <main.js del brainstorming> <cartella del sito> "Dispensa - <Modulo>.docx" [passi.json]` (serve il sito già generato, `playwright`, `docx`, LibreOffice e `pdftotext`). In `passi.json` si scelgono i passi da fotografare: `{"f-ftth":[2,4],"f-satelliti":[1,2]}` (di default l'ultimo). Poi **guarda le pagine** (PDF con LibreOffice + `pdftoppm`): figure leggibili, didascalie, indice.
- Script: `contenuto_json.js` (contenuto → JSON), `figure_dispensa.js` (figure dal sito), `build_dispensa.js` (Word), `dispensa.py` (tutto, con due passate per i numeri di pagina dell'indice).

## Kahoot: come si fa (deciso con Patrick, ottobre 2026)
- **Uno per modulo, 50 domande**, ben distribuite tra i capitoli (in proporzione al loro peso), dalla stessa fonte del sito (file di contenuto del brainstorming).
- **Sempre 4 risposte, una sola corretta** (lo script ora si rifiuta altrimenti). Posizione della corretta bilanciata (12–13 per posizione, in ordine casuale), distrattori plausibili presi dagli errori tipici e da concetti vicini; mai «tutte/nessuna delle precedenti».
- **Tipi molto variegati**, tutti nel formato a 4 opzioni: definizione, riconoscimento («quale di questi…»), confronto («che differenza c'è…»), perché, situazione concreta, calcolo breve, **trova l'errore** (dagli `ERR` del Word: «“…”. Che cosa c'è di sbagliato?»), vero/falso con motivazione nelle opzioni («Falso: …»), storia. Nessun tipo oltre un quinto del totale.
- Testi: domanda ≤ 120 caratteri, risposte ≤ 75. Tempo 20 s, 30 s per ragionamento e calcoli, 60 s per leggere codice.
- File: scrivi le domande (con il campo `tipo`) in `domande.json` e genera l'xlsx con `../slide-lezione-vecchia/scripts/build_kahoot.py domande.json "Kahoot - <Modulo>.xlsx"` (template ufficiale).
- **Caricamento: lo carichi tu direttamente su Kahoot come nuovo quiz** (richiesta di Patrick), con **Claude in Chrome** sull'account di Patrick: `https://create.kahoot.it/creator` → importa il foglio di calcolo (*Import spreadsheet* / *Importa foglio di calcolo*) con `file_upload` dal file in `/mnt/user-data/outputs/` → titolo «<Modulo> – <capitoli>» → salva come privato. Se Kahoot chiede il login, **non inserire credenziali**: chiedi a Patrick di accedere lui in quella scheda. Alla fine controlla che le 50 domande ci siano e dai a Patrick il titolo del quiz.

## Deciso con Patrick
- **Dispensa: una per modulo**, con **tutto il contenuto informativo** del brainstorming, reso in modo più professionale. **Niente animazioni e niente foto**; sì **schemi** disegnati davvero. **Stile di un paper scientifico in tutto e per tutto** (impaginazione sobria a una colonna, titoli numerati, figure e tabelle numerate con didascalia, riferimenti nel testo, eventuale bibliografia), con **indice di capitoli e sottocapitoli**.
- **Kahoot: uno per modulo, 50 domande, molto variegate** nel tipo e **ben distribuite tra i capitoli**.

## Che cosa aveva già detto
- **Kahoot**: **uno per modulo**, **50 domande**. Le regole formali della vecchia skill `slide-lezione-vecchia` andavano bene. I **tipi di domanda** (e le proporzioni) sono da decidere insieme.
- **Dispensa**: un documento Word **professionale**, con tutte le informazioni ben disposte, da cui gli studenti studiano. Gli schemi devono essere **disegnati davvero**, non segnaposto da riempire.
- Fonte di entrambi: il brainstorming corretto (Markdown; Word per i moduli vecchi) (stessi contenuti del sito; gli errori tipici diventano distrattori; le domande alla classe possono ispirare le domande del quiz).

## Strumenti esistenti (da riusare come base)
Nella skill `slide-lezione-vecchia` dello stesso plugin:
- `scripts/build_kahoot.py domande.json Kahoot_<Argomento>_<Classe>.xlsx` – rifiuta il file se una regola non è rispettata. Regole attuali: esattamente 50 domande, 4 risposte, una corretta; domanda ≤ 120 caratteri, risposte ≤ 75; posizione della corretta bilanciata (12–13 per posizione); tempo 20 s, 30 s per ragionamento, 60 s per leggere codice; distrattori plausibili, mai "tutte/nessuna delle precedenti"; controllo che ogni domanda trovi risposta nella fonte.
- `scripts/build_dispensa.js dispensa.json Dispensa_<Argomento>_<Classe>.docx` – formato in `slide-lezione-vecchia/references/formato_json.md`.
