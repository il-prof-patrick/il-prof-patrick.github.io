# Scrivere il capitolo e dare forma alle slide (2 novembre 2026)

Regole nate da una revisione con Patrick su esempi veri: capitolo 1 e 4.6 di «Logica e IA simbolica» (seconda) per il testo, 4.6 di Logica e 6.4–6.6 di «Reti e Internet» (IoT) per le slide. **Valgono per ogni capitolo nuovo e per ogni capitolo che si rifà.** Dove contraddicono `slide.md` (4–5 punti con icona per slide, tipi `punti`/`tessere` come base), vale questo file. I prototipi approvati sono in `examples/scrittura-e-forma/` (aprili nel browser: le slide avanzano a clic).

Le parole tra virgolette sono di Patrick.

---

## Parte 1 · Il testo del sito

### Il problema
Sul capitolo 1 di Logica: testo «molto confusionario e ripetitivo», «non segue un filo logico, non spiega concetti per bene, butta lì informazioni senza una particolare logica». E anche quando i concetti sono giusti ed essenziali: «un *wall of text* piatto».

### 1. Il filo
- Ogni capitolo è una **catena di 4–6 passi** che si dice in una frase; ogni sezione è un passo e **porta alla successiva** (l'ultima frase apre la sezione dopo).
  Esempio, capitolo 1 di Logica: esempi concreti → che cosa li accomuna: l'IA simbolica (fatti e regole) → il nostro linguaggio è ambiguo, la macchina ha bisogno di un linguaggio formale → la logica, che cos'è e a che cosa serve → che cosa vuol dire ragionare → perché un ragionamento può andare storto.
- **L'apertura del capitolo sta prima del primo paragrafo numerato** (1 dicembre 2026, Logica cap. 7: «deve essere prima del 7.1, come un paragrafo introduttivo, visto che ancora non si parla del 7.1»): la domanda del capitolo e la mappa dei suoi passi vanno sotto il sottotitolo, non dentro il N.1. Nel `.md` di Logica sono paragrafi ed elenchi tra il sottotitolo in corsivo e `### N.1`; nelle slide, la slide d'apertura va tra copertina e prima sezione.
- **Si parte dagli esempi** per far capire di che cosa si parla, ma **un esempio sta lì solo se il concetto che spiega arriva subito dopo**. Un elenco di esempi prima del punto si riduce a uno.
- Una sezione intera può reggersi su **un solo esempio che fa da filo** (4.6: il sacco di fagioli di Peirce attraversa deduzione, induzione e abduzione).
- **Un argomento sta in un punto solo** (7 novembre 2026): «Non sparpagliare le cose tra i capitoli, parlane solo in un punto». Ogni argomento ha una sola sezione «casa» in tutto il modulo; altrove al massimo un rimando secco («capitolo 7»), senza contenuto, senza frasi di anticipo o di ripresa. Esempio: completezza, decidibilità e incompletezza stanno tutte nel 7.4 di Logica, non una frase nel cap. 4, una nel 7 e una nel 10.
- **Un concetto sta dove serve** (25 novembre 2026): la sua «casa» è il punto in cui lo si usa davvero, non il primo capitolo in cui si potrebbe definire. Patrick, su riflessiva/simmetrica/transitiva nel cap. 5 di Logica: «mi serve quando si parla di DLV, non qui» → spostate nel 9.4, accanto alle regole che le scrivono. Allo stesso modo si tolgono i termini che il modulo non usa più (formula atomica, arità, insieme di verità): dove altri capitoli li usavano, al loro posto un'espressione generica («un predicato con i suoi argomenti»).
- Il testo resta **discorsivo e completo**: «per il sito che loro poi usano per studiare serve un sito un po' più discorsivo e completo, non una serie di punti». Niente elenchi puntati al posto del discorso.

### 2. Che cosa tenere
- **Tutti gli elementi del capitolo restano**: immagini, «Errore tipico», «Nella storia», animazioni, widget, domande, tabelle riassuntive. Si sistema il testo intorno, non si tolgono i riquadri.
- **Le domande stimolo restano dove sono, anche prima della spiegazione**: servono a far pensare gli studenti prima che sappiano qualcosa. Non sono un difetto da correggere.
- **I termini del mestiere restano**, anche se compaiono una volta (es. GOFAI). Si tagliano solo i dettagli di contorno che non servono a capire.
- **La tabella riassuntiva** quando si confrontano più cose (es. deduzione/induzione/abduzione): sì.
- **Un elenco di cose da spiegare non si fa in tabella** (8/12/2026, Machine learning cap. 2: «non fare tabelle, sono troppo riassuntive, fai dei punti numerati come per esplorare il dataset»): quando un paragrafo presenta più elementi (i sette problemi dei dati, i rimedi), ognuno diventa un **sotto-titolo numerato** (`#### 1. Valori mancanti`) con il suo paragrafo, e riquadri, domande ed errori di quell'elemento stanno sotto il suo punto. Per una lista di controllo breve (le otto domande) basta un elenco numerato con la domanda in grassetto. Nelle slide, al posto della tabella, gettoni o casi numerati come i punti della pagina. La tabella resta solo per confronti brevi, cella per cella. Ogni punto di un elenco di problemi (stesso giorno) ha un **esempio generale**, non quello del dataset del capitolo; poi «**Conseguenze.**» e «**Come accorgersene.**», **in quest'ordine** (prima il danno, poi come lo si scopre; anche nei gettoni delle slide), in grassetto all'inizio del paragrafo; **niente soluzione**, che sta nel paragrafo dei rimedi. «Conseguenze» dice **il concetto generale** (che cosa succede al modello, per qualunque dataset), non ripete i numeri dell'esempio, che la figura mostra già («nelle conseguenze devi dire il concetto generico, la media delle età si capisce già sotto»). **Ogni punto ha la sua figura** (stesso giorno: «un'immagine, un disegno SVG o un'animazione per ogni errore, anche sotto forma di grafico»), in fondo al punto, che mostra il suo esempio, come ci si accorge del problema o che danno fa; un'animazione sola che riassume tutti i punti non serve («l'animazione iniziale "sette problemi" non serve a nulla»). Animazione solo se c'è un processo (l'*outlier* che cambia scala e retta), altrimenti schema statico o grafico; nelle slide la figura segue i gettoni del suo punto.
- **Niente confronti con cose che gli studenti non conoscono** (9/12/2026, Logica 8.1: tolta la tabella «database / base di conoscenza»: «non sanno cosa sono i db»). Un concetto si spiega con ciò che sanno già, non con un altro concetto tecnico mai visto.
- **L'esempio deve mostrare proprio ciò che distingue il concetto** (9/12/2026, Logica 8.2: per il *forward chaining* i nonni della famiglia non bastavano, perché i fatti ricavati non servivano a niente; ora la casa smart, dove ogni fatto ricavato fa scattare la regola dopo). Se un'idea tolta dal capitolo (lì il *backtracking*) era il cuore di un esempio, l'esempio si rifà.
- **Un problema nominato si risolve subito** (10/12/2026, Logica 8.2: «due regole possono scattare insieme e dare ordini opposti» lasciata lì, Patrick: «una frase che scrivi, molli lì e non spieghi. Che facciamo se succede?»). Se il testo dice che qualcosa può andare storto, nello stesso punto dice che cosa si fa; se spiegarlo porta fuori dal filo, si toglie tutto, frase e domanda comprese (lì Patrick, vista la spiegazione, ha tolto del tutto i conflitti tra regole).
- **Due concetti vicini si distinguono esplicitamente** (10/12/2026, Logica 8.4: ontologia e rete semantica, «non si capisce la differenza»): dopo averli visti tutti e due, un paragrafo sulla differenza e una tabella a confronto. E se un oggetto reale li mescola (i grafi della conoscenza), lo si dice.
- **Nelle tabelle riassuntive, il rimando alla parte spiegata** (10/12/2026, Logica 8.3: la riga del confronto simbolica/connessionista che riassume il paradosso porta «(Moravec)»), così si capisce che quella riga è il paragrafo di prima.
- **Mai usare un concetto prima di averlo spiegato** (12/12/2026, Logica 9: le regole sicure parlavano di `not` nel 9.3, ma `not` arriva nel 9.5; un errore tipico diceva «nessun *answer set*» prima del 9.6, dove si spiega): ciò che ne dipende si sposta dopo, nella sezione che lo spiega.
- **Un esempio di codice si spiega, non si butta lì** (12/12/2026, Logica 9.3, regole a strati: «non si capisce cosa vuoi dire, spiega l'esempio»): dopo il codice, il percorso concreto passo per passo (la gazzella è mammifero → è animale → il leone è carnivoro).
- **Esempi naturali e nomi chiari** (12/12/2026, Logica 9.4): niente esempi costruiti al contrario (bocciato: togliere la riflessività con `X != Y` e poi riaggiungerla con una regola, «che senso ha») e niente predicati dal nome oscuro (`sopra` → `dipende_da`).
- **Strategie generali, non un solo caso** (12/12/2026, Logica 9.2, numeri negativi in DLV: «solo sulla temperatura non serve a nulla»): quando si dà un limite, si danno i modi generali per aggirarlo, ognuno con un esempio diverso.
- **Niente avvertenze sparse a fine sezione** (12/12/2026, Logica 9.7: «"due cose da ricordare" buttati lì a caso»): ogni avvertenza va nel punto in cui serve (la sintassi della query dopo la sua definizione, i più file accanto al programma completo).
- **Errore tipico: la correzione finisce con la forma giusta** (12/12/2026, Logica 9.2: «Mammifero(Leone)» senza punto, due errori in uno, e alla fine `mammifero(leone).`).
- **Esempi che gli studenti conoscono** (9/12/2026, Logica 8.4: la voce di Wikidata di un'astronauta sconosciuta → la Gioconda, che poi torna nella rete semantica della Monna Lisa).
- **Ogni sezione serve il tema del modulo** (3/12/2026, Logica cap. 8: «si perde il filo buttando dentro roba random»): niente sezioni applicative a sé (lì: sistemi esperti, ricerca e tris) se non mostrano il legame col tema; ciò che serve si salva come riquadro o esempio. Un «Nella storia» non ripete ciò che un altro modulo ha già raccontato (la nascita dell'IA è in *Introduzione all'informatica e AI* di prima).

### 3. La forma del testo (approvata)
Solo tipografia e pochi inserti, **senza colori in più**:
- **Due concetti = due paragrafi, anche nella pagina** (regola nata per le slide, ripetuta da Patrick il 15/11/2026 su Logica 4.5): quando una frase mette in fila più pezzi distinti (regola, caso e risultato di un esempio), si va a capo: frase d'apertura e poi un elenco, un pezzo per riga, non tutto in una riga separato da virgole.
- **Grassetto nero** su 2–3 espressioni chiave per paragrafo (quelle che uno studente sottolineerebbe); i termini definiti restano `span.termine`.
- **Un'icona al tratto sui sotto-titoli** (Lucide, colore brand), una per idea.
- **Il riquadro «Esempio»**: riga grigia a sinistra, etichetta piccola «ESEMPIO», testo un po' più piccolo. Separa l'esempio dalla spiegazione. Piaciuto.
- **Lo schema riassuntivo in una riga** dove c'è un passaggio da A a B: blocchi tenui con nome e sottotitolo piccolo, freccia con il nome del passaggio sotto (es. «linguaggio naturale (ambiguo) ⟶ *formalizzare* ⟶ linguaggio formale (un solo significato)»; «base di conoscenza ⟶ *inferenza* ⟶ fatti nuovi»).
- **Due colonne affiancate** solo per un confronto vero (valido / non valido), con ✓ verde e ✗ rosso nell'etichetta.
- **Schemi di ragionamento con la barra** (14 novembre 2026, Logica cap. 4): regole di inferenza e fallacie si scrivono come nel capitolo 1, **premesse sopra la riga, conclusione sotto**, dentro la tabella che le elenca (niente tabella + schema a parte con le stesse cose). Nel `.md` si scrive `p → q, p ∴ q` nella colonna «Schema»: `rendi.py` lo impila (`.stampo` in `sito.css`).
- **Pregi e limiti si spiegano allo stesso modo, e il confronto viene dopo** (9/12/2026, Logica 8.3): se i pregi sono paragrafi discorsivi, anche i limiti sono paragrafi (non una tabella); la **tabella di confronto** tra due approcci va **dopo** che entrambi sono stati spiegati, non prima.
- **Un concetto che è una struttura si disegna** (9/12/2026, Logica 8.4: frame e ontologia «così non si capisce bene»): schede, gerarchie, classi e istanze, reti di nodi hanno sempre il loro disegno o la loro animazione, anche se la definizione è chiara.
- **Un disegno non si descrive a parole in tabella** (25 novembre 2026, Logica 6.2: la colonna «Nel diagramma» delle forme categoriche, «toglila dalla tabella e facci un'animazione apposita»): se una colonna o una frase dice com'è fatto un disegno («il cerchio degli studenti sta dentro quello dei promossi»), il disegno si fa davvero, schema o animazione, e la tabella tiene solo testo e formule.
- **Per un concetto che ha un esempio classico, si usa quello** (25 novembre 2026, Logica 6.4: ∀x ∃y / ∃y ∀x con «a ciascuno piace una ragazza» e «c'è una ragazza che piace a tutti», al posto del compagno di banco).
- **Colori**: verde e rosso solo per giusto/sbagliato (e certo/probabile se serve), un colore per i termini; il resto è nero su bianco.

Prototipo: `demo-logica.html` (sezione «Che cos'è la logica», da prendere come modello). Attenzione: nel prototipo manca il riquadro «Nella storia» su Wittgenstein, che invece **va tenuto** (vedi punto 2).

### 4. Bocciato (non rifarlo)
- **Evidenziatore giallo** (anche sulla frase chiave): «sicuramente non mettere l'evidenziatura gialla».
- **Etichette tonde** («tondini») accanto ai titoli, tipo «certa» / «solo probabile».
- **Note a margine** con i termini chiave: «carino, ma non vorrei appesantisse troppo».
- **Troppi colori** e la versione «a componenti» (ogni idea in un riquadro colorato): va bene per le slide, non per il sito.

### 5. Proposte non ancora confermate da Patrick
Usale con prudenza e, se capita, chiedi:
- il testo commenta un'immagine o un'animazione solo dopo averla presentata;
- i riquadri «Nella storia» chiudono il punto appena spiegato invece di aprirne uno nuovo;
- pochi rimandi ai capitoli successivi (solo se servono a chiudere il discorso);
- al massimo 2–3 inserti (schema, esempio, confronto) per sezione.

### 6. E il brainstorming?
Il **contenuto** resta quello del brainstorming (fonte unica). Il **filo e la forma** seguono questo file: se il brainstorming non ha un filo, si corregge prima lì (skill `1-brainstorming`, «Come si scrive»), poi il sito.

### 7. Le definizioni (4 novembre 2026)
Patrick: le definizioni «mi sembrano veramente fatte male», «da bambini», «in generale nel sito, non solo nelle slide». Esempio bocciato: «Ragionare significa ricavare un'affermazione da altre affermazioni che si danno per vere». Poi: il formalismo è importante, «ma senza eccedere»; la parte descrittiva va bene, **ma dopo la definizione**.

- **Genere + differenza**: a quale categoria appartiene il concetto e che cosa lo distingue. Termini tecnici della disciplina; si definisce il termine tecnico (argomento), non il verbo comune (ragionare). Niente verbi colloquiali, niente descrizioni al posto della definizione.
- **Termini non ancora introdotti**: parola comune + nome tecnico annunciato tra parentesi («affermazioni (le *proposizioni*, come diremo nel capitolo 2)»); il termine si definisce quando arriva il suo capitolo.
- **Dopo la definizione, «In altre parole»**: nel riquadro Concetto, l'ultimo paragrafo comincia con `In altre parole:` e ridice la definizione in parole semplici (contesto, esempio, conseguenza pratica). Nella pagina diventa una fascia verde acqua chiara in fondo al riquadro con l'etichetta piccola «IN ALTRE PAROLE» (`.concetto .parafrasi`, CSS nel `sito.css` di Logica e IA simbolica; in `rendi.py` di quel modulo la sostituzione è una riga dentro il ramo `box`). Nelle slide è il campo `parafrasi` di `definizione` (vedi parte 2).
- **Esempi riscritti** (Logica cap. 1, approvati):

| Termine | Bocciata | Approvata |
|---|---|---|
| Sistema a regole | programma che prende decisioni a partire da fatti e regole scritte da persone | programma che **rappresenta la conoscenza come un insieme di fatti e di regole condizionali** e ne trae conclusioni **applicando automaticamente le regole ai fatti** |
| Linguaggio naturale | la lingua che le persone usano per parlare e scrivere | lingua storica che si è formata e si trasforma **spontaneamente nell'uso** di una comunità di parlanti, senza regole stabilite in anticipo |
| Linguaggio formale | progettato con regole esplicite… | linguaggio **artificiale** definito da simboli e regole esplicite: la **sintassi** stabilisce quali sequenze sono **formule ben formate**, la **semantica** dà a ciascuna **un solo significato** |
| Logica | studia in quali casi un'affermazione si può ricavare con certezza da altre date per vere | disciplina che studia le **condizioni di validità dei ragionamenti**: quando la verità di alcune affermazioni **garantisce, per la sola forma**, la verità di un'altra |
| Argomento | «Ragionare significa ricavare…» | **sequenza di affermazioni** in cui una, la **conclusione**, è presentata come conseguenza delle altre, le **premesse** |
| Forma logica | lo schema che resta sostituendo con lettere le parole che indicano cose | struttura che resta quando ai **termini specifici** si sostituiscono lettere e rimangono solo le **parole logiche** (tutti, non, e, o, se… allora) |

- **Prima il genere, poi la specie** (5 novembre 2026, Logica cap. 2): un concetto più generale si definisce prima di quelli che ne sono un caso. La *logica classica* (i tre principi) è passata nel cap. 1 perché vale per tutto il modulo; la *logica proposizionale* è «la parte della logica classica che…». Se un concetto vale per tutto il modulo, va nel capitolo d'introduzione.
- **Il termine che dà il nome al capitolo si definisce presto**, appena ci sono le parole per farlo (non nell'ultimo paragrafo: «non è un po' tardivo?»), e la differenza specifica dice **che cosa lo distingue dal concetto vicino** (proposizionale: la validità dipende solo dai connettivi; predicati: guarda dentro le frasi). Alla fine del capitolo si chiude il cerchio senza ridefinire.
- **Niente due definizioni quasi uguali** (14 novembre 2026, Logica 4.3: «conseguenza logica» e «regola di inferenza» in due riquadri Concetto «mi sembrano ridondanti»): se un concetto si ricava dall'altro in una frase, il secondo si dice nel testo, in grassetto, senza un riquadro suo.
- **Un metodo si spiega come metodo, non solo col risultato** (14 novembre 2026, Logica 4.3: «p vera, q vera e p → q vera, ma perché dovrei concludere q e non p?»): di' come si fa il controllo (che cosa si propone, che cosa si guarda, che cosa si ignora), fallo vedere anche su un caso che **non** funziona (il controesempio sta lì, non in un paragrafo dopo) e su un caso diverso dal primo (un altro connettivo), così lo studente capisce che vale in generale.
- **Prima di riscrivere un capitolo**, proponi a Patrick la risistemazione dei contenuti (definizioni comprese, in una tabella prima/dopo) e aspetta l'approvazione; poi esegui.

---

## Parte 2 · Le slide di Presenta in aula

### Il problema
Le slide di Logica erano «tutte troppo uguali e poco rilevanti stilisticamente»: «o c'è la doppia colonna o l'elencone di concetti (spesso estremamente superflui)». Nel modulo erano 50 slide `punti` e 19 `tessere` su 168. Poi, sulle prime prove: «il testo buttato lì come frase ad effetto o giusto per riempire la slide e i disegni orribili». E ancora: «troppa densità, l'assenza di immagini e animazioni, il fatto che sono tutti riquadri uguali e senza una semantica particolare di slide in slide».

Obiettivo: «come una presentazione PowerPoint minimale e moderna»; «la parte grafica deve aiutare a spiegare il concetto».

### 1. Il principio: la slide ha la forma del suo significato
Prima di fare una slide chiediti **che cosa è** il contenuto (una definizione? com'è fatto un oggetto? una catena di cause?) e scegli la forma dalla tabella qui sotto. Due slide di fila con la stessa forma vanno bene solo se il contenuto è dello stesso tipo.

| Il contenuto è… | Forma della slide | A ogni clic | Prototipo (IoT) |
|---|---|---|---|
| una **definizione** | la definizione **formale** come **frase grande**; sotto, «In altre parole» (`parafrasi`) e gli ingredienti con icona grande | compare la parafrasi, poi gli ingredienti | 6.4 «L'Internet of Things» |
| un **confronto con un dato** | due colonne con icona tonda + **cifra enorme** sotto, con la cautela del testo | colonna, colonna, cifra | «A comunicare sono soprattutto le cose» |
| **com'è fatto** un oggetto | **anatomia**: l'oggetto disegnato pulito, etichette collegate da una linea | un'etichetta per clic, poi l'effetto (la caldaia accesa) | «Il termostato smart» |
| una **storia con date** | **linea del tempo** orizzontale, anni grandi, in ordine cronologico | una data per clic | «Le origini dell'IoT» |
| un **errore tipico** | la frase sbagliata grande con ✗ | sotto, la correzione con ✓ | errore 6.4 |
| **oggetti + a che cosa servono** | **foto vera** a metà slide; gli oggetti come gettoni con icona; poi i «perché» | evidenzia l'oggetto speciale, poi un perché per clic | «La casa intelligente» |
| **esempi sparsi nello spazio** | **mappa** schematica con segnaposti; voci a lato | si accende un segnaposto e la sua voce; la foto del capitolo compare al primo clic | «Le città intelligenti» |
| **parti collegate a un centro** | **rete** con nodo centrale e parti intorno, che cambiano stato | le parti diventano «porte» (tratteggio rosso), poi i problemi a lato | «Una porta in più verso la rete» |
| una **catena di cause** | **propagazione**: il disegno si contagia passo per passo; le parole nella riga sotto | infetta → converge → spegne | «Il malware Mirai» |
| **che cosa raccoglie / attributi** | **raggiera** intorno a un centro; domande a lato | la raggiera, poi una domanda per clic | «Dati molto personali» |
| un **processo A → B → C** | blocchi con icona e frecce, da sinistra a destra, con il contenuto vero dentro | un blocco per clic | «Un sistema a regole» (Logica) |
| due **casi da confrontare** | due colonne, bordo verde / rosso, controesempio scritto sotto | — | «Valido o no?» (Logica) |
| un'**ambiguità** | la frase al centro che si divide in due rami | — | «Una frase, due significati» |
| una **tavola di verità** | tavola grande V/F colorata, riga chiave cerchiata, esempio accanto | — | «La tavola di "e"» |
| una **domanda** | a tutta slide: icona ambra, «Domanda per la classe», testo grande | (risposta al clic, se c'è) | domande 6.4–6.6 |
| una **sezione** | fondo verde acqua, numero grande, **titolo vero della sezione del capitolo** | — | 6.4, 6.5, 6.6 |
| un'**animazione o un widget** del capitolo | la scena del sito, invariata | i suoi passi | «Il termostato smart» |

Le ultime cinque righe prima di domanda/sezione vengono da `schema-esempi.html` (Logica); le altre da `demo-iot-v3.html`.

### 2. Contenuto
- **Esattamente il contenuto del capitolo del sito**, parola per parola o quasi: niente fatti, esempi o cifre aggiunti (nella prima prova IoT c'erano «circa 8 miliardi di persone», esempi di sensori e di connessioni non presenti nel capitolo: tolti). Si cambia solo come le frasi sono divise e disposte.
- **Coprire tutti i contenuti cardine e le caratteristiche** del capitolo: «deve coprire tutti i contenuti cardine e le caratteristiche».
- Si possono togliere i **rimandi ad altri paragrafi** («(paragrafo 7.2)») e dare un titolo ai riquadri che nel sito non ne hanno («Le origini dell'IoT»): dillo a Patrick nella consegna.
- La storia si mette in **ordine cronologico** anche se il capitolo la racconta al contrario (dillo).

### 3. Densità e testo
- Né elencone né slide vuota: «forse un pochettino più di testo ci potrebbe stare», ma poi «troppa densità». La misura approvata è quella di `demo-iot-v3.html`: **un titolo, al massimo una frase di testo corrente, e il resto dentro la forma** (etichette, voci, gettoni), ogni voce di una riga.
- **Niente frasi a effetto** né testo «per riempire» (esempi da evitare: una frase chiave a tutta slide come «Solo la deduzione è certa.», sottotitoli che non dicono niente come «La storia ha due autori» o «A confronto»).
- Le parole che accompagnano un passo stanno nella **riga sotto la slide**, non dentro il disegno (come nelle animazioni).

### 4. Stile visivo («schema geometrico», scelto tra tre)
- Fondo chiaro (`#f4f7fa`), titoli in Bricolage Grotesque 800, testo Inter; occhiello piccolo maiuscolo verde acqua sopra il titolo («6.4 · DEFINIZIONE», «NELLA STORIA», «PRIVACY»).
- Blocchi bianchi con bordo sottile e ombra leggera, icone Lucide in un quadratino verde acqua chiaro; rosso solo per guasti, rischi ed errori; ambra per le domande e per ciò che è incerto.
- **Disegni puliti e geometrici** (oggetti, mappe, reti fatti di forme), **mai disegni a mano** («disegni orribili»: bocciato il sacco di fagioli disegnato a mano). Per i disegni veri valgono anche le regole di `stile-animazioni.md`.
- **Foto vere del capitolo** dove servono (metà slide, o riquadro che compare al clic con la didascalia del sito).
- Scelto tra tre proposte: «editoriale chiaro» (solo tipografia e linee) e «keynote scuro» (fondo scuro, pannelli) non sono stati presi. Bocciate le slide fatte solo di riquadri tutti uguali.
- Le comparse a clic sono dissolvenze brevi; una slide avanza a clic fino alla fine, poi passa alla successiva.

### 5. Stato del motore
**2 novembre 2026: aggiunti** `definizione`, `flusso`, `casi`, `bivio`, `linea`, `cifra`, `gettoni`, `anatomia`, l'`occhiello`, la riga sotto la slide e `domanda`/`errore` ridisegnati (con `AULA.stile = 'schema'`); campi in `slide.md`. Primo capitolo rifatto: Sviluppo Web cap. 5 (CSS: introduzione). Restano da fare `mappa`, `rete`, `propagazione`, `raggiera` (per ora `schema` SVG). **4 novembre 2026**: `definizione` ha il campo `parafrasi` (fascia «In altre parole» al clic, sotto la frase); corretto in `aula.css` lo spostamento del blocco `tono='fine'` causato dalla classe `.fine` del sito. Com'era la lista prima:
1. proponi a Patrick di aggiungere al motore i tipi della tabella (nomi suggeriti: `definizione`, `cifra`, `anatomia`, `linea`, `gettoni`, `mappa`, `rete`, `propagazione`, `raggiera`, `flusso`, `bivio`, più `errore`, `domanda`, `sezione` ridisegnati), ognuno con i suoi campi e i passi a clic;
2. le forme che hanno bisogno di un disegno proprio (anatomia, mappa, rete, propagazione) si possono fare come `schema` SVG del capitolo con passi, finché il motore non le ha;
3. aggiorna `slide.md` (tabella dei tipi) e `prova_sito.js` quando i tipi esistono.

### 6. Le slide come discorso (4 novembre 2026, approvato)
Una slide per blocco della pagina non regge un discorso: «mi ripeto o il ragionamento non segue un filo». Ogni paragrafo del capitolo diventa: **domanda** (nell'apertura di sezione) → **esempio o dimostrazione** → **definizione formale** che dà il nome a ciò che si è visto (con `parafrasi`) → **domanda che apre il paragrafo dopo**.
- Ogni idea **una volta sola**: niente definizione + flusso + animazione sullo stesso concetto.
- Una domanda resta senza risposta al clic (`risposta=''`) se la slide dopo la mostra.
- ~~Nelle slide l'esempio può venire prima della definizione anche se la pagina fa il contrario~~ **revocato l'11/11/2026**: le slide seguono **lo stesso ordine della pagina** (vedi `slide.md`, «Regole»). L'esempio prima della definizione va bene solo per richiamare preconoscenze, e allora è prima anche nella pagina.
- Modello: `slide_01.py` di «Logica e IA simbolica» (34 slide).

---

## Come verificare
- Testo: leggi in fila le prime frasi di ogni sezione: devono raccontare il filo del capitolo.
- Definizioni: per ognuna sai dire genere e differenza; nessun verbo colloquiale; «In altre parole» c'è ed è dopo.
- Slide: guarda la sequenza dei tipi: nessuna serie di slide con la stessa forma senza motivo; per ogni slide sai dire «è una definizione / un'anatomia / una catena…».
- Slide: confronta voce per voce con il capitolo del sito: niente aggiunto, niente di cardine mancante.
- Con il browser, ogni slide fino all'ultimo passo: niente esce dai bordi o si sovrappone.
