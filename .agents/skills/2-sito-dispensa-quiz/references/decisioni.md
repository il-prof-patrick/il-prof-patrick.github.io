# Decisioni prese con Patrick (e perché)

Registro delle scelte già discusse. Prima di cambiare una di queste cose, chiedi: sono decisioni sue, non preferenze di default. Quando Patrick dà un nuovo feedback, aggiungilo qui con il motivo.

## Impostazione generale
- **Brainstorming in Markdown** (31/10/2026): la fase 1 produce un file `.md` per modulo nella cartella `_brainstorming` del repository, non più un Word, perché il Word consumava troppi token. I moduli precedenti restano in Word.
- **Fonte unica = brainstorming corretto.** Sito, slide, dispensa e quiz non tolgono e non inventano contenuti. Se manca qualcosa, si corregge prima il brainstorming (fase 1).
- **Il feedback serve a migliorare le skill**, non solo la pagina: prima si aggiornano le skill (fase 1 e 2), poi le pagine. Dal 13/11/2026 le skill vivono nel repository (`.claude/skills/`): si modificano lì e valgono subito, **niente più plugin da impacchettare e ricaricare**.
- **Una pagina per capitolo** del brainstorming.
- **Design system "Informatica con il Prof. Patrick"**: verde acqua (brand) e ambra (attenzione) su grigi freddi, Inter + JetBrains Mono, angoli netti, layout compatto, tema chiaro e scuro, icone Lucide. Il riferimento concreto è `modello/assets/sito.css`.
- **La lezione sta in un rettangolone bianco** su fondo grigio-azzurro, come nel «Libro di studio» di Patrick (Desktop › Genera verifiche 2.0 › Materiale didattico). **Grassetto ben evidente** (più scuro e più spesso del testo) e **inglesismi in corsivo** (`<i>`; nelle slide `*termine*`): sigla in grassetto, scioglimento inglese in corsivo.
- Il sito contiene **solo lezioni**: niente compiti, orari, scadenze. Classi indicate per anno a parole ("Seconda liceo").
- Stile di riferimento per animazioni e diagrammi: il suo corso `il-prof-patrick.github.io/von-neumann` (blocchi che si accendono, pacchetti etichettati sui fili, avanzamento a passi).

## Pagina
- **Indice del capitolo accanto al testo** («In questo capitolo»): elenco dei paragrafi a sinistra della pagina, fisso mentre si scorre, con il paragrafo in corso illuminato e quelli già letti segnati (lo crea `sito.js` dai titoli `h2`; si nasconde sugli schermi stretti). Piaciuto molto a Patrick.
- **Niente obiettivi e prerequisiti** in cima: solo meta e titolo. Motivo: appesantivano e non li usa.
- **Niente riquadri richiudibili** ("Approfondisci"): tutto il contenuto deve essere visibile.
- **Niente evidenziature gialle tipo evidenziatore** (bocciate da Patrick, prima usate per le analogie): per mettere in risalto si usa solo il grassetto.
- Testo **essenziale ma completo**: quello del brainstorming, con il grassetto sulle idee chiave.
- **Ricorda** a fine pagina = riassunto a elenco puntato di **tutto** il capitolo (prima riassumeva solo le ultime cose: sbagliato).
- **Errore tipico** = frase sbagliata come la direbbe uno studente + correzione con il perché (così in aula può chiedere "dov'è l'errore?").
- Domande alla classe nascoste nella pagina, visibili solo in aula.
- **Niente «In laboratorio»** (Patrick, 01/12/2026, Sviluppo Web): tolti da tutti i capitoli, pagina e slide; `rendi.py` salta i riquadri `lab`.
- **Parti «per la pratica, non per la verifica»** (01/12/2026, prova su Sviluppo Web cap. 9): `{pratica}` in fondo al titolo `##`/`###`/`####` del `cap-NN.md`; riga grigia tratteggiata a sinistra, occhiello grigio con la chiave inglese sotto il titolo, chiave inglese nell'indice. Si segna l'eccezione (la pratica), non la teoria. Pulsante **Solo verifica** nella barra (Patrick l'ha voluto: qui nascondere va bene, perché lo sceglie lo studente), **su tutte le pagine del modulo** e con la scelta ricordata da una pagina all'altra (`localStorage` `ip-solo-verifica`) che lascia solo titolo e occhiello. Dentro un paragrafo `{pratica}`, `#### … {teoria}` tiene fuori un sotto-paragrafo. Nei capitoli che prendono il testo da `contenuto.json` si segna con `PRATICA` in `capitolo_NN.py`: numero del paragrafo del Word, titolo di un sotto-paragrafo, `(paragrafo, blocco)` per un solo blocco (una tabella), `(paragrafo, blocco, prima cella)` per una sola riga di tabella. Codice: `leggi_md.pratica`, `rendi.OCC_PRATICA`, `sitolib.pagina`, `sito.css` e `sito.js` del modulo; da portare negli altri moduli quando Patrick approva.
- **Spiegazioni prima delle metafore** e **sempre il perché** (es. latenza spiegata solo con il tubo: non si capiva).

## Animazioni
- **Avanzano a clic** seguendo i passi del brainstorming; **mai in loop** da sole. Motivo: in aula spiega un passo alla volta.
- **Passo 0 visibile**: scena iniziale già disegnata (prima era tutto bianco: rifiutato).
- **Titoletto** sopra che dice che cosa mostra l'animazione.
- **Descrizione del passo in alto**, sopra il disegno, **senza numero di clic**.
- **Nessuna didascalia** sotto la figura.
- Poche e mirate: solo processi nel tempo, meccanismi nascosti, confronti con/senza, guasti. Quelle banali (riquadri che compaiono) le ha bocciate.
- Controllare sempre che nessun testo esca dal disegno o si sovrapponga.
- **Dispositivi disegnati**: telefono, router, computer, switch, modem, antenna, casa, centrale, armadio, server… si disegnano con la loro forma (`A.disp`), **non come quadretti con il nome** (Patrick l'ha visto in una versione del capitolo 2 e gli è piaciuto molto). Vale per **ogni argomento futuro**, anche lontano dalle reti: icone Lucide con `A.icona` o nuovi disegni aggiunti alla libreria comune.

## Foto
- Foto **vere, moderne e belle**: le prime da Commons «sembrano vecchissime», poi anche Commons e Pexels «proprio brutte alcune». Ora si cercano **soprattutto con Google Immagini**, anche senza filtro di licenza: scelta di Patrick, consapevole che sono protette da diritti e che il sito è pubblico (ogni foto rimanda alla sua pagina di origine). Commons per storia e persone. Metodo nella skill `1-brainstorming`.
- Le cerca Claude, non segnaposto da riempire.
- Prime prove bocciate: foto troppo grandi; foto ammucchiate in gruppo; foto con didascalia della fonte sotto; foto flottanti nel testo con altezza non bilanciata ("non mi fa impazzire").
- **Mai ritagliare le foto**, nemmeno nel sito. Nel sito **niente cornice** per forzare un formato (bocciata: «non serve a nulla»): la foto tiene le **sue proporzioni** e il motore ne sceglie la grandezza in base al testo accanto (altezza simile al testo, larghezza entro un minimo e un massimo). La cornice sfocata resta solo nelle slide.
- Soluzione approvata (opzioni B + C del confronto): **colonna a margine** con foto uniformi e titoletto sotto per riconoscere gli oggetti; **foto grande nel flusso** con didascalia "che cosa osservare" per quelle da guardare nei dettagli. Nei riquadri, foto a lato bilanciata con il testo.
- **Fonti**: niente elenco in fondo alla pagina (bocciato) e mai sotto la foto: **cliccando la foto si apre la sua pagina di origine**. **Niente suggerimento (tooltip) con la fonte** al passaggio del mouse (bocciato).
- **Il testo occupa tutta la larghezza** quando accanto non c'è una foto: niente colonna a destra riservata per tutta la sezione (bocciata). La foto a margine sta a destra **solo accanto al testo che la segue**, che le scorre intorno.
- **Mai buchi bianchi** (bocciato il caso del capitolo 2: foto a margine dopo un riquadro, con niente accanto). Una foto a margine deve avere **subito dopo un paragrafo o un elenco** (sitolib dà errore altrimenti) e la sua larghezza si adatta all'altezza del testo accanto. Se una seconda foto riguarda un riquadro (es. il ritratto del protagonista di «Nella storia»), va **dentro il riquadro**, affiancata alla prima (`img=fl([...], [...])`).
- **Zoom delle foto**: dopo **1 secondo** fermi sopra una foto (prima: «si crea caos»), la foto si apre **quasi a schermo intero** (circa 92% × 90% dello schermo, sfondo scuro), **sempre alla stessa grandezza, non proporzionale a quella iniziale** (bocciato l'ingrandimento ×2 della foto piccola). Si chiude muovendo il mouse fuori dalla foto, con un clic o con Esc. Vale nel sito e nelle slide (non per le foto di copertina e di apertura sezione).
- **Schermate di pagine web con tanto bianco** (01/12/2026, Sviluppo Web 1.1, la prima pagina di info.cern.ch: «sembra un quadratone bianco»): si ritagliano sul contenuto e si mettono nello schermo di un monitor disegnato, con la barra del browser e l'indirizzo, come copia locale in `assets/immagini/` (la fonte resta il link della foto). È l'unico caso in cui la foto si ritaglia.

## Presenta in aula
- La usa **come slide**: deve sembrare un deck curato, non testo del sito "buttato" su schermo. Il testo si **riscrive in forma sintetica** con simboli e icone; la grafica può essere diversa dal sito.
- **Stesso contenuto del sito** (concetti, foto, animazioni, schemi, widget, domande, errori): solo la forma cambia. Controllo voce per voce.
- Comparsa degli elementi **a clic**; nelle slide con animazione la freccia fa avanzare i passi.
- **Domande** a tutta pagina; al clic dopo compare la **risposta breve**.
- **Trova l'errore**: prima solo la frase sbagliata, poi al clic diventa rossa e compare la correzione.
- **Niente slide Ricorda.**
- **A tutto schermo e piene**: niente bande nere intorno, contenuto grande che occupa la slide (Patrick, ottobre 2026). Il motore ingrandisce da solo il testo fino a ~90% dell'altezza libera e le foto a lato riempiono la loro colonna.
- **Titolo = argomento** (bocciati i titoli-messaggio: «il titolo deve essere il titolo della slide, non il concetto»). Ogni slide porta un'idea sola, niente ripetizioni. ~~Sottotitolo = concetto~~: dall'11/11/2026 **niente sottotitoli né commentini** (`msg`, `riga`, `nota`): se la frase serve va nel corpo della slide. Slide **nello stesso ordine della pagina**.
- **Un po' più di testo**: 4–5 punti di una riga con il perché o un esempio (bocciate le slide da 2 righe: «va bene poco testo, ma non così poco»); testo leggermente più piccolo.
- **Demo sì, immagini con misura**: ogni sottocapitolo almeno un'animazione o widget; foto al massimo una per slide e solo dove serve vedere l'oggetto, 1–2 per sottocapitolo nel sito (bocciata la versione con 2 foto per slide e gallerie in più: «troppe immagini, hai esagerato»).
- **Niente domande ovvie** (bocciata «perché l'hub è sparito?» subito dopo il confronto hub/switch): previsione prima della spiegazione, applicazione a casi nuovi, osservazione.
- **Storia**: all'inizio solo il titolo, l'anno entra al clic insieme al primo punto.
- 38–45 slide a capitolo (vedi `references/slide.md`).
- **Vai alla slide N** (numero + Invio) e **zoom delle foto** (dopo 1 secondo, quasi a schermo intero).
- **La foto entra insieme al primo punto**: nelle slide con punti e foto (punti, storia) la foto non c'è all'inizio e compare al primo clic, con il primo paragrafetto.
- **Foto didattiche mai tagliate**, nelle slide e nel sito. Nelle slide lo spazio che avanza nel riquadro si riempie con una **cornice** (la stessa foto sfocata); nel sito la foto tiene le sue proporzioni, senza cornice.
- **Copertina e aperture di sezione delle slide**: immagini **diverse da quelle del capitolo** (bocciato riusare le foto didattiche), evocative e d'atmosfera, anche **generate con l'IA**; queste si possono ritagliare. **Superato per la copertina (11 e 13/11/2026)**: niente indice; foto d'atmosfera ma legata al capitolo, meglio ai suoi concetti (vedi `slide.md`, «Regole»).
- Le vecchie slide PowerPoint (skill `slide-lezione-vecchia`) non servono più per le lezioni.
- **Motore nuovo delle slide (19 ottobre 2026).** Il motore vive in `assets/aula/` (`aula.js` + `aula.css`) alla radice del repository, condiviso dai moduli (copia di partenza in `modello/aula/`); sostituisce quello scritto dentro `sito.js` e le regole `.sl-*` di `sito.css`. Differenze dalle decisioni qui sopra, **da riconfermare con Patrick**: (1) il testo non viene più ingrandito automaticamente, solo rimpicciolito se non entra; (2) la foto delle slide `punti`/`storia` non entra più con il primo punto; (3) nuovo tipo `codice`; (4) schermo nero (B), foto `aClic`. Il **sottotitolo `msg`** («titolo = argomento, sottotitolo = concetto») il motore nuovo non lo aveva: Patrick ha chiesto di aggiungerlo (19 ottobre 2026), ora c'è, nella colonna a sinistra per `punti`.

## Animazioni: stile concordato (21 ottobre 2026)
Dopo aver provato cinque animazioni a mano (cavo sottomarino, pacchetti, motore di ricerca, stanza cinese, test di Turing), Patrick ha scelto lo stile: dettagli in `references/stile-animazioni.md`, prototipi in `examples/animazioni-riferimento/`. In breve:
- **Sì** a illustrazioni piatte e sobrie con oggetti veri (sezioni, piante, stanze); **no** a neon e aloni («finti») e **no** a «quattro linee e un puntino» (la versione minimal è stata scartata: gli piaceva la fluidità, non la grafica).
- **Persone: con volto minimo e braccia corte** (le braccia lunghe «sembrano storpie»; le persone senza volto sono state provate e non scelte). Dove la persona non serve: avatar di chat o solo mani.
- **3D con parsimonia** (molto bello ma pesante): 1–2 momenti per capitolo; il resto in 2D curato con SVG + GSAP.
- Un'animazione = un'idea; un clic per passo; la scelta dello studente è un vero pulsante (test di Turing).
- **Verifica a fotogrammi** di ogni passo, non solo inizio e fine: i salti e le sovrapposizioni si vedono solo così.
- Da decidere nel capitolo pilota (Reti e Internet, cap. 4): come queste animazioni si integrano nel motore del sito (descrizione, comandi, tema scuro).

## Testo del capitolo e forma delle slide (2 novembre 2026)
Revisione su esempi veri (Logica cap. 1 e 4.6, Reti e Internet 6.4–6.6). Tutto il dettaglio, con le parole di Patrick, è in `references/scrittura-e-forma.md`; prototipi in `examples/scrittura-e-forma/`. In breve:
- **Testo**: era «confusionario e ripetitivo», «senza filo logico», «un *wall of text* piatto». Ora: un filo di 4–6 passi, esempi che portano subito al concetto, testo **discorsivo e completo** (niente elenchi al posto del discorso). Per renderlo meno piatto **senza colori in più**: grassetto nero, icona sui sotto-titoli, riquadro «Esempio» con riga grigia, schema riassuntivo in una riga, colonne affiancate per i confronti veri, tabella riassuntiva quando si confrontano più cose.
- **Restano sempre**: immagini, Errore tipico, Nella storia, animazioni, widget, domande (anche prima della spiegazione: è voluto), termini del mestiere (es. GOFAI).
- **Bocciati**: evidenziatore giallo, etichette tonde accanto ai titoli, note a margine («appesantiscono»), troppi colori.
- **Slide**: «tutte troppo uguali», «o doppia colonna o elencone», poi «frasi a effetto», «disegni orribili», «troppa densità», «riquadri uguali senza semantica». Ora: **ogni slide ha la forma del suo significato** (tabella in `scrittura-e-forma.md`), stile «schema geometrico» minimal e moderno, disegni puliti e geometrici (mai a mano), foto vere del capitolo, comparse a clic, parole del passo nella riga sotto, **contenuto identico al capitolo del sito** (niente aggiunto). Patrick su `demo-iot-v3`: «Ok niente male».
- **Motore (2 novembre 2026)**: Patrick ha scelto «prima il motore, poi i capitoli, un capitolo alla volta». Aggiunti i tipi nuovi in `assets/aula/` (vedi `slide.md`), attivati con `AULA.stile = 'schema'` per non cambiare i moduli non ancora rifatti. Nei moduli rifatti i paragrafi (h3) non hanno più una slide di sezione: il loro titolo va nell'occhiello delle slide; resta la sezione per i temi (h2).
- **Pagina**: icona Lucide sugli h3 (`h3.con-ic`), riquadro `.ese`, schema in una riga `.forma`, due colonne `.casi` con ✓/✗: CSS nel `sito.css` del modulo Sviluppo Web (da portare in `modello/` quando un secondo modulo li usa).

## Definizioni formali e slide come discorso (4 novembre 2026)
- **Definizioni**: bocciate quelle «da bambini» in tutto il sito. Genere + differenza, termini tecnici, niente verbi colloquiali; il formalismo è importante «ma senza eccedere»; subito dopo, nel riquadro, «In altre parole» in parole semplici. Termini non ancora introdotti: parola comune + nome tecnico tra parentesi. Dettagli ed esempi in `scrittura-e-forma.md`, parte 1, punto 7; nella skill 1 la riga «niente formalismo inutile» è stata tolta.
- **Slide come discorso**: domanda → esempio → definizione formale → domanda successiva, ogni idea una volta sola (`scrittura-e-forma.md`, parte 2, punto 6).
- **Metodo**: prima la proposta di risistemazione dei contenuti, poi l'esecuzione.

## Tabelle: iniziale maiuscola (1 dicembre 2026, Logica cap. 7)
- **Ogni cella di una tabella comincia con la maiuscola** («Sì (Post, 1921)», «Ritirare una conclusione…», «Niente: …»), nella pagina e nelle slide, anche dentro il grassetto («**Eccezioni**»). Restano come sono solo le formule, il codice e i simboli (`p → q`, `∀x(…)`, V/F).

## Tabelle di formule ed esempi (5 novembre 2026, Logica cap. 3)
- **Una formula (una legge) sta tutta su una riga e non va mai a capo**: piuttosto si restringono le altre colonne. Se ha **due facce** (∧ e ∨), le due formule vanno **una sotto l'altra con un po' di spazio**, mai separate da «·». Nel brainstorming le facce si separano con `<br>` nella cella; nella pagina la colonna «Formula» non va a capo; nelle slide la cella è una lista e la colonna è `fissa`.
- **Niente esempi con «è venuto»** («Marco e Luca sono venuti»): Patrick non li vuole. Meglio situazioni di tutti i giorni (piove, fa freddo, il bus, studiare storia e geografia, le regole della casa).

## Un argomento, un punto (7 novembre 2026, Logica cap. 4–9)
- **Non sparpagliare** un argomento tra i capitoli: una sola sezione lo tratta, altrove solo un rimando secco. Vale anche per le proposte di risistemazione (es. la completezza: solo nel 7.4).
- **Prima di riscrivere più capitoli**, Patrick può riorganizzare l'indice (Logica: unire capitoli, spostare sezioni, dividere un capitolo tra logica e regole): proponi, discuti e solo dopo esegui.
- **Codice nelle pagine e nelle slide senza legature** (`font-variant-ligatures:none`): `!=` e `<=` devono restare come si scrivono.

## Codice nelle pagine e nelle slide (7 novembre 2026, Sviluppo Web)
Patrick: «il codice non è mai indentato bene» e «quando metti solo il codice non va bene, devi mostrare (almeno quasi sempre) il risultato (rendering) di quel codice accanto o sotto».
- **Rientri sempre giusti, fatti dal generatore e non a mano**: 2 spazi per livello di annidamento (HTML: per elementi aperti e chiusi, `<li>`/`<option>` senza chiusura non aprono un livello; CSS: per graffe); un tag troppo lungo va a capo con gli attributi allineati al primo, su righe equilibrate; i commenti in fondo a righe vicine partono dalla stessa colonna. Il Word/Markdown perde spesso i rientri: non ci si fida della fonte. Nel modulo Sviluppo Web: `sitolib.rientra()`, usato da `codice()`, `vivo()`, `slidelib.COD` e `css/lib.py`.
- **Codice + risultato**: ogni blocco di codice che disegna qualcosa ha accanto (righe corte) o sotto (righe lunghe) **il risultato vero**, in una finestrella di browser isolata dal sito (`sitolib.vivo()` → widget `vivo` di `kit.js`). HTML: si disegna il codice stesso (automatico in `rendi.py` quando l'HTML ha elementi visibili; `RESA` sostituisce i file che nel sito non ci sono, per esempio le foto, con foto vere di Commons; `SENZA_RESA` per i segnaposto). CSS: `P.css(..., prova='<HTML a cui si applica>')`; l'HTML di prova non si mostra. Nell'anteprima i link non portano via e i moduli non partono: sotto compare «Il browser invierebbe: GET …?nome=…».
- **Senza risultato** solo ciò che non disegna niente o non si può disegnare: sintassi da sola (un commento, una dichiarazione), solo `<head>`/meta, font o immagini che non esistono, media query che dipendono dalla larghezza, animazioni che partono una volta sola.
- **Slide**: il tipo `codice` accetta `ris` (attributi del widget, es. `{lingua, codice}`): codice a sinistra (colonna più larga se le righe sono lunghe), a destra il risultato **al primo clic** (prima si prevede, poi si vede) e poi le note. Il motore aula avvia i widget scritti dentro una slide.
- **Niente legature nel codice**: `pre.codice` ha lo shorthand `font`, che le rimette; la regola `font-variant-ligatures:none` deve nominare anche `pre.codice`.

## Ancora da decidere
- Dispensa e Kahoot: decisi, vedi `references/dispensa-e-quiz.md`.
- Pubblicazione su GitHub: repository e struttura da concordare (vedi `references/pubblicazione-github.md`).
- Home del sito con i moduli divisi per corso e anno.
