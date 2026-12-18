# Il linguaggio visivo delle slide (13 novembre 2026)

Patrick vuole slide in cui la grafica è **«cucita intorno all'argomento ed è parte integrante della spiegazione»**. Il modello è un template di filosofia del linguaggio: fumetti di dialogo, filosofi incisi nei medaglioni, foglio a righe, e schemi che *sono* il contenuto. Non si copia un template: si ricava un metodo, valido per ogni modulo, e lo si applica al mondo di quel modulo. Prima prova bocciata («carino ma niente di che»): decorazioni prese da un altro tema (carta, nastro, foglietti) appiccicate sopra slide di solo testo.

## La carta d'identità visiva del modulo

Prima di fare le slide di un modulo nuovo, scrivila (in testa a `slide_NN.py` o nel README del modulo) e falla approvare a Patrick:

| voce | che cos'è | Logica e IA simbolica |
|---|---|---|
| Supporto | il fondo = la superficie su cui si lavora in quella materia (quadretti, righe, lavagna, terminale, millimetrata) | foglio a quadretti |
| Motivo | un oggetto tipico dell'argomento che torna ovunque, anche come contenitore del testo | la cella V/F |
| Gesto | l'azione tipica della materia, che dà la forma ai collegamenti | dedurre: un filo con un verso |
| Protagonisti | persone e oggetti storici: aprono sezioni e storie, nel medaglione | Aristotele, Leibniz, Boole, De Morgan, Frege, Peirce, Russell, Gödel, Turing, Shannon |
| Colore | il colore del modulo in quattro tinte, più al massimo un colore con un significato fisso | verde acqua; rosso = falso o errore |
| Caratteri | titoli con un carattere del mondo della materia, testo nel sans del sito | STIX Two Text (libri di matematica) + Inter |

## Le regole (vengono dalle correzioni di Patrick)

1. **Immagini grandi e a colori.** Una foto si vede grande e nei suoi colori. L'unità tra le immagini la danno la forma e il modo di metterle (medaglione, a tutta altezza), mai un filtro che le spegne (la bicromia è stata bocciata).
2. **Niente ornamenti da decifrare.** Ogni informazione sta dove si legge: il numero della sezione accanto al titolo, non spezzato ai lati per fare simmetria. Se un elemento non porta informazione, non c'è.
3. **Uno schema c'è solo se mostra ciò che le parole non mostrano**: un meccanismo, un verso, un errore, un procedimento, un «dentro» e un «fuori». Se ridice la frase con altre forme è forzato (bocciati gli insiemi per la conseguenza logica). Modello riuscito: il filo «piove → strada bagnata» che all'indietro non si percorre («mostra esattamente ciò che vuole e deve»). Nel dubbio, niente schema: la slide è la definizione, grande.
4. **Precisione.** Una linea parte esattamente dall'elemento di cui parla e arriva a quello giusto; colonne, righe e gruppi allineati, gruppi segnati da parentesi nette. Un collegamento impreciso «sembra a caso».
5. **«In altre parole» solo nel sito, mai nelle slide.** La parafrasi non si disegna (il motore la ignora).
6. **Ciò che riempie deve spiegare.** Se una slide resta vuota, accanto va **un esempio concreto del concetto** (una tavola di verità, una formula svolta, un caso), non una foto evocativa: le matrioske accanto alla tavola di verità sono state bocciate («che c'entra la matrioska con la tavola di verità? potevi metterci proprio un esempio»). Una foto solo se mostra proprio la cosa di cui si parla. Foto: copie da 960 px in `assets/foto-slide/cap-NN-*.jpg`, chiave `local:…|pagina di Commons`.
7. **Coerenza assoluta**: stessi margini, titolo sempre nello stesso punto, stesse linee, stessi angoli.
8. **Equilibrio.** Il contenuto occupa la slide in modo bilanciato: niente blocchi ammassati in alto con il resto vuoto, niente colonne di altezze diverse; gli elementi della stessa fila sono alti uguali e centrati («guarda la slide 3 com'è sbilanciata»).
9. **Le figure sono grandi.** Animazioni, schemi e tavole usano tutto lo spazio libero: mai una figura piccola in mezzo al vuoto («sembrano piccole», «guarda quanto spazio sprecato e la tavola è piccola»).
10. **Il supporto copre tutto lo schermo**, anche le bande fuori dal 16:9 (i quadretti devono arrivare fino in fondo).
11. **Niente etichette di contorno**: nessun titolino in basso a sinistra; resta solo il numero della slide (dove siamo lo dice già l'occhiello sopra il titolo).
12. **Titoli mai spezzati**: in copertina e nelle aperture nessuna parola va a capo con il trattino; se non ci sta, il titolo si rimpicciolisce.
13. **Un elemento per clic, in ogni tipo di slide**: paragrafi, parti sotto una definizione, casi, blocchi di un flusso, righe di una tabella, gruppi di un disegno, l'esempio accanto a una definizione (dopo il testo). Il primo c'è già, gli altri arrivano uno alla volta, mai due insieme (Patrick: «anche quelle una alla volta al click, e lo stesso vale in altre slide»).
14. **Le domande che richiamano conoscenze vanno prima della spiegazione**, nella pagina e nelle slide (lo stesso ordine).
15. **Ogni idea una volta sola, anche tra domande ed errori**: se una domanda e un errore tipico dicono la stessa cosa (De Morgan sull'AND e sull'OR), nelle slide ne resta uno; segnalalo a Patrick anche per la pagina.

16. **Ogni regola vale per tutte le slide, non solo per quella corretta.** Una correzione su una slide è una regola: si applica subito a **tutti i tipi** (casi, flussi, tabelle, errori, domande, animazioni…), a tutto il capitolo e ai capitoli dopo. Patrick: «MALISSIMO: ti ho detto di generalizzare, eppure l'esempio sbagliato aveva lo stesso problema che c'è ancora nella 6 e nella 28» (l'equilibrio corretto nei casi, non nei flussi). **Prima di consegnare, passa ogni slide contro tutta questa lista.**
17. **L'immagine di una sezione mostra il concetto principale dell'esempio importante**, non la sua ambientazione: per i cavalieri e i furfanti un cavaliere, non l'isola.
18. **Spazio vuoto dentro un riquadro → un'immagine di ciò che il riquadro dice** (un'armatura nei «Cavalieri», Pinocchio nei «Furfanti»); dove il testo riempie già il riquadro, niente immagine.
19. **Respiro**: tra blocchi diversi (testo ed esempio accanto, colonne) almeno un centinaio di pixel; mai elementi attaccati.
20. **Animazioni: niente compare prima del suo momento e niente si sposta.** Ogni pezzo arriva quando si spiega, anche le intestazioni (se una tavola si riempie per colonne, l'intestazione di ogni colonna arriva con la sua colonna: `tavola(..., {intestP})` in `js_aiuti.js`). Lo spazio di descrizione, disegno e pulsanti è fisso fin dall'inizio: i pulsanti stanno sotto il disegno, al centro, e il disegno non si restringe quando compaiono. Vale anche per il sito.
21. **Mai separare ciò che si legge insieme**: date e intervalli «(1646–1716)», «capitolo 8», coppie come «3 → 8», formule nei titoli dei blocchi. Il motore le tiene su una riga (`md` in `aula.js`).
22. **Il sottotitolo di un'apertura di sezione è la domanda generale della sezione**, non l'esempio («Due formule scritte in modo diverso possono dire la stessa cosa?», non «Se prendi 8 ti porto al cinema…»).
23. **Tabelle: una riga per clic** (l'intestazione c'è già), come i paragrafi.
24. **Nei flussi, ciò che vale per tutto il flusso va in una fascia sotto** (`flusso(..., sotto=[…])`), non dentro l'ultimo blocco: così i blocchi restano in equilibrio.

25. **I comandi occupano il minimo.** Pulsanti piccoli, subito sotto il disegno e vicino al bordo, senza margini larghi; niente contatori doppi («passo n di m» quando c'è già il numero della slide). Lo spazio va al disegno: un pulsante con i suoi margini non può prendersi un quarto della slide.

26. **Modalità scura: tutto deve leggersi bene anche lì.** Nessun colore scritto a mano (niente `#fff` per riquadri, celle, disegni: si usano i colori del modulo, `--pl-carta`, `--pl-tinta`, `--pl-filo`, `--pl-k`, che cambiano da soli). Nel tema scuro: fondo scuro, riquadri un tono più chiari del fondo, testo colorato nella tinta chiara del modulo, linee e quadretti più evidenti, cornici delle foto non bianche; le slide a fondo pieno (copertina, sezioni) usano il colore del modulo **profondo** con il testo chiaro (il verde chiaro a tutto schermo abbagliava e il testo scuro sopra non si leggeva). Anche nei disegni `svg` delle slide: `fill="var(--pl-carta)"`, mai `#fff`. **Prima di consegnare, guarda ogni slide in chiaro e in scuro** (Playwright con `colorScheme: 'dark'`).

**Il modello da imitare** (Patrick: «è esattamente ciò che cercavo di dirti»): la slide «≡ non è un connettivo» del cap. 3, cioè **una grafica unica fatta per quel concetto, che occupa bene lo spazio, con i pezzi che arrivano a clic**. Il testo che accompagna il disegno deve aggiungere qualcosa: due frasi di contorno sotto erano «inutili come contenuto» e sono diventate anch'esse disegno (A ≡ B → A ↔ B con la colonna tutta V).

Funzionano (Patrick): la domanda disegnata come filo con il ritorno sbarrato; la storia con il ritratto nel medaglione e le date nei cerchi; «Prima si formalizza» (ogni simbolo collegato al suo significato, slide «perfetta»); «≡ non è un connettivo».

## Nel motore

`scrivi(..., stile='tema', supporto='quadretti', carattere='STIX Two Text')` (in `assets/aula/`: classe `st-tema`, `sup-<supporto>`, il carattere caricato da Google Fonts in `--pl-disp`). Cosa cambia rispetto a `stile='schema'`:
- **copertina**: titolo sul colore del modulo, la foto del capitolo a destra a tutta altezza;
- **sezione**: con `foto` → medaglione a sinistra e «N.k Titolo» a destra (in `slide_NN.py`: `dict(c.SEZ(...), foto=F(...))`);
- **definizione**: un paragrafo per clic; accanto `tavola={'intest', 'righe', 'chiave', 'did'}` (un esempio, la scelta giusta) oppure `foto`; niente parafrasi;
- **gettoni** con foto (le storie) → ritratto nel medaglione con didascalia;
- **anatomia** per le formule da formalizzare (ogni simbolo collegato al suo significato con un filo preciso), al posto di `formula` + legenda;
- **disegno** (tipo nuovo): `{'tipo': 'disegno', 'titolo': …, 'svg': '<svg …>'}`, uno schema fatto apposta; i gruppi con `class="rv"` arrivano a clic; `class="f"` = carattere dei titoli. Usarlo solo dove vale la regola 3. Con `'risposta': …` il disegno fa da **domanda per la classe** (occhiello «Domanda per la classe», domanda nel titolo): la risposta arriva al clic nella **solita fascia in basso** delle domande, mai scritta dentro l'svg (Patrick, 18/11/2026, lupi e husky del cap. 4 di Logica).

- **tabella**: una cella scritta `p → q, p ∴ q` diventa lo **stampo** come nel sito (premesse affiancate sopra la riga, conclusione sotto);
- **gettoni** delle storie: al posto dell'icona una data (`['1839–1914', titolo, testo]`) → la data nel cerchio accanto al ritratto;
- le formule brevi (`q → p`, `¬q → ¬p`) non vanno mai a capo a metà; una sola `parte` sotto la definizione prende tutta la larghezza.

- **codice** sul foglio a quadretti (Logica cap. 9, 13/12/2026): il blocco è grande (30 px) e al centro della slide, le note a 26 px, i frammenti di codice nel testo non vanno mai a capo; fino a 5 righe il codice sta sopra e le note sotto (`'sopra': True`, in `slide_09.py` lo fa `cod()`), più lungo le note stanno a lato. Una riga di codice dentro un riquadro stretto (casi a tre colonne) non ci sta: meglio una tabella.

In Logica (`_sorgenti/slidelib.py`): `tavola_pc(colonne, note, ok, no)` disegna la **tavola che controlla un argomento** (colonne raggruppate in premesse e conclusione, a clic le righe che non contano si spengono, la riga giusta in verde con ⇒, il controesempio in rosso con ✗, le note a destra); `svg_testo` va a capo nei disegni svg con **grassetto** e *corsivo*.

Primo modulo fatto così: Logica, capitolo 3 (`slide_03.py`, 13/11/2026); poi capitolo 4 (`slide_04.py`, 15/11/2026: 54 slide, tre `tavola_pc`, disegni per basta/serve, strada bagnata, certezza e potenza). Le figure della pagina (animazioni, schemi, widget) entrano nelle slide come sono.

**Sviluppo Web - Front end (23/11/2026, carta approvata da Patrick)**: supporto **finestra del browser** (`supporto='browser'`: barra in alto con i tre pallini e l'indirizzo `url=…`, fondo a griglia fine da 16 px come il righello dei DevTools), motivo la finestra del browser, gesto richiesta → risposta, protagonisti Berners-Lee, Eich, Wium Lie, il NeXT del CERN, colore verde acqua (rosso = errore 4xx/5xx), titoli in **JetBrains Mono** (`carattere='JetBrains Mono'`); con questo supporto definizioni, domande ed errori restano nel sans del sito (CSS `sup-browser` in `assets/aula/aula.css`). Primo capitolo: il 1 (`slide_01.py`, 65 slide).
