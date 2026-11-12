# Brainstorming – Logica e IA simbolica (Seconda liceo AI)

> **Legenda** · **grassetto** = idee chiave · *corsivo* = termini inglesi · blocchi tra parentesi quadre: **[CONCETTO]** (le idee principali), **[FOTO]**, **[ANIMAZIONE]**, **[SCHEMA]**, **[WIDGET]**, **[ESEMPIO]**, **[NELLA STORIA]**, **[DOMANDA ALLA CLASSE]**, **[ERRORE TIPICO]**, **[RICORDA]**. Correggi scrivendo direttamente nel testo.

---

## 1. Macchine che ragionano: che cos'è la logica

*Dalle macchine che seguono regole alla logica: un linguaggio senza ambiguità per scrivere ciò che si sa, e lo studio di quando un ragionamento è valido.*

### 1.1 Macchine che seguono regole

Una sera d'inverno entri in casa e la luce del soggiorno si accende da sola. Nessuno ha premuto un interruttore: **l'app della casa ha applicato una regola scritta da una persona**, del tipo «se è sera e c'è qualcuno in casa, accendi le luci». Le app per la casa permettono a chiunque di scrivere regole di questo tipo: in quella della foto, per esempio, una regola comanda l'impianto che annaffia il giardino.

> **[FOTO]** *Una regola in un'app per la casa* · da guardare nei dettagli
> Didascalia: osserva le due condizioni sotto *If* («quando tutte le condizioni sono vere»: sono le 6 **e** il terreno ha meno del 50% di umidità) e l'azione sotto *Then* (annaffia per 15 minuti).
> ![Una regola in un'app per la casa](https://www.holmanindustries.com.au/Holman-Home/Scene/WX1/Ex4_Point26.png)
> Fonte: https://www.holmanindustries.com.au/Holman-Home/Scene/WX1/HH_Example04.html

Regole come queste lavorano ogni giorno anche dove non le vediamo. Il sistema antifrode della **banca** blocca la carta se un pagamento avviene all'estero pochi minuti dopo uno fatto in Italia, perché nessuno può spostarsi così in fretta; nell'**auto** la spia dell'olio si accende se la pressione scende sotto una soglia. Sono tutti esempi dello stesso tipo di programma.

#### Fatti e regole

> **[CONCETTO]** *Sistema a regole*
> Un **sistema a regole** è un programma che **rappresenta la conoscenza come un insieme di fatti e di regole condizionali** e ne trae conclusioni **applicando automaticamente le regole ai fatti**:
> - i **fatti** sono le affermazioni che il sistema considera vere in un dato momento, come «è sera» o «fuori è buio»;
> - le **regole** sono affermazioni della forma **SE condizioni ALLORA conclusione**.
>
> Una regola **scatta** quando **tutte le sue condizioni sono tra i fatti**: la sua conclusione viene aggiunta ai fatti oppure, se è un'azione, eseguita. Il fatto nuovo può far scattare altre regole: è il **ragionamento a catena**.
>
> In altre parole: le regole le scrive chi conosce il problema, i fatti arrivano dai sensori, dai dati o da chi usa il sistema, e il programma si limita a controllare quali regole hanno tutte le condizioni soddisfatte. Se ne manca anche una sola, la regola non scatta: il sistema conclude solo ciò che segue da ciò che sa.

Ecco la casa smart al lavoro, con due fatti di partenza e due regole.

> **[ANIMAZIONE]** *La casa che ragiona*
> **Fa capire:** come i fatti fanno scattare le regole e come una conclusione diventa un fatto nuovo che fa scattare la regola successiva; e che senza tutti i fatti la regola non scatta.
> **Scena iniziale (passo 0):** a sinistra il riquadro «Fatti» con due fatti: «è sera (19:00)», «fuori è buio». Al centro due regole: *Regola 1* «SE è sera E fuori è buio ALLORA serve la luce»; *Regola 2* «SE serve la luce E c'è qualcuno in casa ALLORA accendi le luci». A destra una casa disegnata con la luna fuori, una lampada spenta appesa al soffitto e un sensore di presenza spento sulla parete. Descrizione: «La casa conosce due fatti e ha due regole. Per ora la luce è spenta.»
> **Passo 1:** la Regola 1 si illumina (verde acqua) e nei Fatti compare, evidenziato, «serve la luce». Descrizione: «La regola 1 controlla i fatti: è sera e fuori è buio, quindi scatta e aggiunge un fatto nuovo.»
> **Passo 2:** la Regola 2 si colora d'ambra (controlla ma non scatta); la lampada resta spenta. Descrizione: «Il fatto nuovo interessa la regola 2, ma manca "c'è qualcuno in casa": la regola non scatta.»
> **Passo 3:** entra Marco (persona con volto minimo), il sensore si accende di verde e nei Fatti compare, evidenziato, «Marco è in casa». Descrizione: «Entra Marco: il sensore lo vede e aggiunge il fatto.»
> **Passo 4:** la Regola 2 si illumina, la lampada si accende con i raggi e nei Fatti compare «luci accese». Descrizione: «Ora la regola 2 ha tutti i fatti che le servono: scatta e la casa accende la luce.»

> **[ERRORE TIPICO]**
> ✗ «La casa accende la luce perché capisce che è buio e che serve.»
> ✓ La casa non capisce nulla: **controlla se i fatti che ha soddisfano le condizioni di una regola** che qualcuno ha scritto. Se la regola fosse sbagliata (per esempio senza la condizione «c'è qualcuno in casa»), accenderebbe la luce anche in una casa vuota, senza accorgersene.

#### Regole semplici, comportamento intelligente

Eppure, visti da fuori, i sistemi a regole possono sembrare molto più furbi di quanto siano.

> **[ESEMPIO]** *I fantasmi di Pac-Man*
> In Pac-Man (1980) i quattro fantasmi sembrano dotati di intelligenza strategica, eppure **ognuno segue una sola regola** per scegliere dove andare:
> - **Rosso**: punta direttamente alla casella in cui si trova Pac-Man.
> - **Rosa**: punta quattro caselle davanti a Pac-Man, cercando di anticiparne i movimenti.
> - **Azzurro**: sceglie il proprio bersaglio combinando la posizione di Pac-Man con quella del fantasma rosso.
> - **Arancione**: insegue Pac-Man finché si trova ad almeno 8 caselle di distanza; quando si avvicina di più, punta verso il proprio angolo del labirinto.
>
> Nessun fantasma «pensa» né sa degli altri: quella che sembra una strategia nasce da quattro regole semplici.
> **[FOTO]** *Pac-Man (1980)* · di riconoscimento
> ![Pac-Man (1980)](https://www.techspot.com/images2/trivia/bigimage/2024/2024-12-16-image.jpg)
> Fonte: https://www.techspot.com/trivia/42-ghosts-original-pac-man-had-unique-ai-traits/

> **[DOMANDA ALLA CLASSE]** · scopo: preconoscenze
> «Un programma decide se bloccare la vostra carta seguendo 200 regole scritte da esperti di frodi. È intelligenza artificiale?»
> **Risposta:** sì. È IA simbolica: una macchina che prende decisioni da esperto applicando conoscenza scritta in forma di regole. Non serve che impari da sola per essere IA.

> **[CONCETTO]** *IA simbolica*
> L'**IA simbolica** è l'approccio all'intelligenza artificiale che **rappresenta la conoscenza in modo esplicito, con simboli organizzati in fatti e regole**, e ne ricava conclusioni **applicando le regole ai fatti**.
>
> Un **simbolo** è un segno che sta per un oggetto, una proprietà o una relazione del mondo («Marco», «buio», «in casa»).
>
> In altre parole: sono le persone a scrivere ciò che la macchina sa, e la macchina lo usa come la casa smart. È detta anche **GOFAI** (*Good Old-Fashioned Artificial Intelligence*, «la buona vecchia IA»), perché è stato il primo modo di fare IA, dagli anni Cinquanta.

L'altro grande approccio, quello delle reti neurali che imparano dagli esempi, lo metteremo a confronto più avanti nel modulo. Qui resta una domanda pratica: **in che lingua vanno scritti fatti e regole**, perché una macchina li possa usare?

### 1.2 Che cos'è la logica

#### Il problema: le nostre frasi sono ambigue

La prima idea sarebbe scriverli in italiano, come le regole della casa. Proviamo con una regola per le guardie di un videogioco di spionaggio.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Le guardie di un videogioco seguono la regola "Se vedi un uomo con il binocolo, uccidilo". Chi devono colpire?»
> **Risposta:** la regola ha due significati, entrambi possibili: la guardia deve colpire l'uomo che vede guardando nel proprio binocolo, oppure un uomo che vede tenere in mano un binocolo. È ambigua.

> **[SCHEMA]** *Una regola, due significati*
> In alto la regola «Se vedi un uomo con il binocolo, uccidilo». Sotto, due vignette affiancate (persone con volto minimo). A sinistra: la guardia guarda nel binocolo un uomo lontano, sull'altra sponda di un fiume. A destra: la guardia, a occhio nudo, vede da vicino un uomo che tiene in mano un binocolo. Sotto ogni vignetta la regola riscritta senza ambiguità: «Se, guardando nel binocolo, vedi un uomo, uccidilo» / «Se vedi un uomo che ha in mano un binocolo, uccidilo».

Una persona che riceve un ordine così sceglie quasi sempre il significato giusto senza accorgersi dell'altro, grazie al **contesto**: dove si trova, che cosa sta succedendo, che cosa vuole chi ha dato l'ordine. E nel dubbio può chiedere. Un programma no: esegue la regola in uno dei due modi e, se è quello sbagliato, la guardia colpisce le persone sbagliate.

> **[CONCETTO]** *Linguaggio naturale e ambiguità*
> Un **linguaggio naturale** è una lingua storica, come l'italiano o l'inglese, che si è formata e si trasforma **spontaneamente nell'uso** di una comunità di parlanti, **senza regole stabilite in anticipo**.
>
> Una frase è **ambigua** quando **ammette più di un'interpretazione**.
>
> In altre parole: nessuno ha progettato l'italiano, e le sue frasi spesso si possono capire in più modi. Le persone si capiscono lo stesso perché usano il **contesto** e il buon senso; **un computer non ha né l'uno né l'altro**: davanti a un'istruzione ambigua non può «capire che cosa si intendeva».

Le ambiguità si nascondono anche nelle parole più piccole, proprio quelle che servono per scrivere le regole.

> **[ESEMPIO]** *Ambiguità nelle parole piccole*
> - «Domani c'è la verifica **o** l'interrogazione»: una delle due soltanto, o possono esserci entrambe?
> - «**Se** finisci i compiti, puoi uscire»: e se non li finisci, non puoi uscire?
> - «**Tutti** gli studenti **non** hanno fatto i compiti»: nessuno li ha fatti, o non tutti?
>
> Le ritroveremo tutte nel modulo, una alla volta.

#### La soluzione: un linguaggio formale

> **[CONCETTO]** *Linguaggio formale*
> Un **linguaggio formale** è un linguaggio **artificiale** definito da un insieme di **simboli** e da **regole esplicite**: le regole di **sintassi** stabiliscono quali sequenze di simboli sono **formule ben formate**, quelle di **semantica** assegnano a ciascuna formula **un solo significato**.
>
> **Formalizzare** una frase significa **tradurla dal linguaggio naturale in una formula di un linguaggio formale**.
>
> In altre parole: un linguaggio formale non nasce dall'uso, lo progetta qualcuno, e ogni frase scritta correttamente si capisce in un modo solo. Se la frase di partenza è ambigua, formalizzarla obbliga a **scegliere uno dei suoi significati**.

I linguaggi di programmazione sono linguaggi formali: Python non accetta una riga «più o meno» giusta, e una riga che accetta fa sempre la stessa cosa. Le due riscritture della regola della guardia sono un primo passo verso la formalizzazione: ognuna sceglie uno dei due significati e scarta l'altro.

> **[SCHEMA]** *Dal linguaggio naturale al linguaggio formale* · in una riga
> Blocco «linguaggio naturale» (sottotitolo «ambiguo») ⟶ freccia con sotto «formalizzare» ⟶ blocco «linguaggio formale» (sottotitolo «un solo significato»).

#### La logica

> **[CONCETTO]** *Che cos'è la logica*
> La **logica** è la disciplina che studia le **condizioni di validità dei ragionamenti**: stabilisce in quali casi la verità di alcune affermazioni (le *proposizioni*, come diremo nel capitolo 2) **garantisce, per la sola forma, la verità di un'altra**. Per farlo scrive le affermazioni in un **linguaggio formale**.
>
> In altre parole: la logica non si chiede se una cosa è vera, ma se **segue con certezza** da ciò che si dà per vero, qualunque sia l'argomento e chiunque ragioni, una persona o una macchina.

È proprio il linguaggio che serve a un sistema di IA simbolica, e la logica gli serve a due cose. La prima è **rappresentare la conoscenza**: scrivere in modo preciso ciò che il sistema sa. L'insieme dei fatti e delle regole di un sistema, scritti in questo modo, è la sua **base di conoscenza**. La seconda è **ricavare conoscenza nuova** da quella che ha, come fa la casa quando una regola scatta e aggiunge un fatto.

> **[NELLA STORIA]** *Wittgenstein e la frase come immagine*
> Il filosofo austriaco Ludwig Wittgenstein (1889–1951), nel *Tractatus logico-philosophicus* (1921), sostenne che **una proposizione è un'immagine dei fatti**: funziona perché i suoi elementi stanno tra loro come le cose stanno nel mondo. L'idea gli venne leggendo di un processo a Parigi in cui un incidente stradale era stato ricostruito con automobiline e pupazzi: il modellino «diceva» come erano andate le cose perché ne ripeteva la disposizione. Una base di conoscenza fa lo stesso: è un'immagine del mondo fatta di simboli. Sua è la frase: «I limiti del mio linguaggio significano i limiti del mio mondo».
> **[FOTO]** *Ludwig Wittgenstein* · di riconoscimento
> ![Ludwig Wittgenstein](https://upload.wikimedia.org/wikipedia/commons/a/ab/Ludwig_Wittgenstein.jpg)
> Fonte: commons:Ludwig Wittgenstein.jpg

Un passaggio di questo tipo, da ciò che si sa a ciò che ne segue, è un **ragionamento**. Prima di imparare il linguaggio della logica, guardiamo da vicino com'è fatto.

### 1.3 Ragionare: dalle premesse alla conclusione

Quando la regola 1 scatta, la casa parte da due informazioni, la regola e i fatti, e ne ricava una terza. È un piccolo ragionamento, con le stesse parti di qualunque ragionamento fatto da una persona.

> **[CONCETTO]** *Argomento e inferenza*
> Un **argomento** (o **ragionamento**: in logica le due parole sono sinonimi) è una **sequenza di affermazioni** in cui una, la **conclusione**, è **presentata come conseguenza** delle altre, le **premesse**.
>
> L'**inferenza** è il **passaggio** con cui, in un argomento, **dalle premesse si arriva alla conclusione**.
>
> In altre parole: l'argomento è il ragionamento intero, premesse e conclusione messe insieme; l'inferenza è il suo «quindi», la freccia che porta dalle une all'altra. In logica «argomento» non vuol dire «tema di cui si parla».

In un sistema di IA simbolica le premesse sono i fatti e le regole della **base di conoscenza**, e ogni inferenza ne ricava un **fatto nuovo**.

> **[SCHEMA]** *Dalla base di conoscenza ai fatti nuovi* · in una riga
> Blocco «base di conoscenza» (sottotitolo «fatti + regole») ⟶ freccia con sotto «inferenza» ⟶ blocco «fatti nuovi».

In logica un argomento si scrive in colonna: premesse sopra, una riga, conclusione sotto. Il ragionamento della casa diventa:

> Se è sera e fuori è buio, allora serve la luce.
> È sera e fuori è buio.
> ―――――
> Quindi serve la luce.

Nella lingua di tutti i giorni la riga non c'è: premesse e conclusione si riconoscono da alcune parole-spia.

> **[ESEMPIO]** *Le parole-spia*
> «Quindi», «perciò», «dunque» introducono la **conclusione**; «perché», «dato che», «poiché» introducono una **premessa**. In «Il ladro è entrato dalla finestra, dato che la porta era chiusa a chiave» la conclusione viene prima e la premessa dopo: a dirlo è «dato che».

Argomenti su temi diversissimi si scrivono tutti allo stesso modo:

> **[SCHEMA]** *Tre argomenti, una stessa forma di scrittura*
> Tre riquadri affiancati, ognuno con le premesse sopra, una riga orizzontale e la conclusione sotto; a lato le etichette «premesse» e «conclusione».
> 1. Pioggia: «Se piove, la strada è bagnata» / «Piove» → «La strada è bagnata».
> 2. Socrate: «Tutti gli uomini sono mortali» / «Socrate è un uomo» → «Socrate è mortale».
> 3. Detective: «Il ladro è entrato dalla porta o dalla finestra» / «La porta era chiusa a chiave e intatta» → «Il ladro è entrato dalla finestra».

Con queste parole la definizione di logica si può riscrivere: la logica studia **quando la conclusione di un argomento segue necessariamente dalle premesse**. Il primo a studiarlo in modo sistematico fu un filosofo greco.

> **[NELLA STORIA]** *Aristotele e il sillogismo*
> Aristotele (384–322 a.C.) fu il primo a studiare in modo sistematico **la forma dei ragionamenti**, nelle opere che in seguito furono raccolte con il nome di *Organon* («strumento»). Il suo strumento principale è il **sillogismo**: un argomento con due premesse e una conclusione. L'esempio più famoso, «Tutti gli uomini sono mortali; Socrate è un uomo; quindi Socrate è mortale», non è suo ma dei suoi commentatori. La sua logica rimase la base dello studio del ragionamento per più di duemila anni.
> **[FOTO]** *Aristotele* · di riconoscimento
> ![Aristotele](https://upload.wikimedia.org/wikipedia/commons/a/ae/Aristotle_Altemps_Inv8575.jpg)
> Fonte: commons:Aristotle Altemps Inv8575.jpg

Scrivere un ragionamento in colonna, però, non lo rende buono: un ragionamento può andare storto, e la logica serve proprio a capire quando.

### 1.4 Validità e verità

#### Vero o falso

Per dire quando un ragionamento va storto bisogna prima stabilire che cosa vogliono dire «vero» e «falso».

> **[CONCETTO]** *La logica classica*
> La **logica classica** è la logica fondata su tre principi:
> - **bivalenza**: i valori di verità sono **due soli**, vero e falso, e **ogni affermazione ne ha uno**;
> - **non contraddizione**: un'affermazione e la sua negazione («non è vero che…») **non possono essere vere insieme**;
> - **terzo escluso**: un'affermazione e la sua negazione **non possono essere false insieme**: non c'è una terza possibilità (in latino *tertium non datur*, «un terzo non è dato»).
>
> In altre parole: non esistono il «quasi vero», il «dipende» o il «né vero né falso»: ogni affermazione ha un verdetto, uno solo. È la logica di tutto questo modulo. Le logiche che rinunciano a uno di questi principi si dicono **non classiche**: ne vedremo una, la logica *fuzzy*, nel capitolo 7.

I tre principi sembrano dire la stessa cosa, ma guardano due cose diverse. La **bivalenza** parla dei **valori**: quanti sono e che ogni affermazione ne ha uno. Gli altri due parlano di **un'affermazione e della sua negazione**, prese insieme: la non contraddizione esclude che siano **vere tutte e due**, il terzo escluso che siano **false tutte e due**. Messi insieme: **ne è vera esattamente una**.

> **[ESEMPIO]** *I tre principi su «piove»*
> - **Bivalenza**: «piove» è vera oppure falsa; non è vera «al 70%» e non resta senza valore.
> - **Non contraddizione**: «piove» e «non piove» non sono vere tutte e due nello stesso momento.
> - **Terzo escluso**: «piove» e «non piove» non sono false tutte e due nello stesso momento: non esiste un terzo caso che non sia né l'uno né l'altro.

#### Due modi di sbagliare

Un argomento può andare storto per due motivi molto diversi:
- **una premessa è falsa**: il sensore sbaglia, la notizia è inventata;
- **la conclusione non segue dalle premesse**, anche se queste sono vere.

Il primo motivo una macchina non lo vede.

> **[ESEMPIO]** *Garbage in, garbage out*
> Se il sensore della casa scambia il gatto per una persona, nei fatti entra «c'è qualcuno in casa» e la casa accende la luce in una stanza vuota. Le regole sono applicate senza errori, ma una premessa è falsa e la conclusione è sbagliata. In informatica si dice *garbage in, garbage out* («spazzatura dentro, spazzatura fuori»).

La logica si occupa del secondo motivo: non controlla se le premesse sono vere, controlla **il passaggio** dalle premesse alla conclusione.

#### La validità

> **[CONCETTO]** *Valido e corretto*
> Un argomento è **valido** quando **è impossibile che tutte le premesse siano vere e la conclusione falsa**.
>
> Un argomento è **corretto** (o fondato) quando **è valido e ha tutte le premesse vere**.
>
> In altre parole: in un argomento valido, se le premesse sono vere la conclusione lo è per forza. La validità non dice se le premesse sono vere: dice che cosa succede alla conclusione se lo sono. Solo un argomento corretto garantisce che la conclusione sia vera.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima del passo 2 dell'animazione)
> «Tutti i pesci sanno volare. Bolla è un pesce. Quindi Bolla sa volare. Il ragionamento è corretto?»
> **Risposta:** il ragionamento è valido: se le premesse fossero vere, la conclusione lo sarebbe per forza. A essere falsa è la prima premessa, quindi l'argomento è valido ma non corretto.

> **[ANIMAZIONE]** *Lo stampo del ragionamento*
> **Fa capire:** che la validità dipende dalla forma (lo «stampo») e non dalla verità delle frasi: uno stampo valido resta valido anche con una premessa falsa, uno stampo non valido può dare una conclusione falsa anche con premesse vere.
> **Scena iniziale (passo 0):** a sinistra un riquadro tratteggiato «Stampo» con tre righe: «Tutti gli A sono B», «x è un A», una riga orizzontale, «x è un B». A destra un riquadro vuoto e sbiadito con la stessa disposizione. Descrizione: «Uno stampo: la forma di un ragionamento, con caselle vuote al posto delle parole.»
> **Passo 1:** a destra compaiono «Tutti gli uomini sono mortali» (vero), «Socrate è un uomo» (vero), «Socrate è mortale» (vero); in basso la fascia verde acqua «valido» e sotto, più piccolo, «le premesse sono vere: quindi è anche corretto». Descrizione: «Riempiamo lo stampo: premesse vere, conclusione vera. Il ragionamento è valido e, dato che le premesse sono vere, anche corretto.»
> **Passo 2:** a destra «Tutti i pesci sanno volare» (falso, in rosso), «Bolla è un pesce» (vero), «Bolla sa volare» (falso); fascia verde acqua «valido» e sotto, più piccolo, «una premessa è falsa: quindi è valido ma non corretto». Descrizione: «Stesso stampo, altre parole: una premessa è falsa e anche la conclusione. Ma se le premesse fossero vere, la conclusione lo sarebbe per forza: è ancora valido, ma non è corretto.»
> **Passo 3:** lo stampo cambia: «Tutti gli A sono B», «x è un **B**», riga, «x è un **A**» (le due righe cambiate in grassetto); a destra di nuovo vuoto. Descrizione: «Cambiamo stampo: nella seconda riga e nella conclusione A e B si scambiano di posto.»
> **Passo 4:** a destra «Tutti i gatti hanno quattro zampe» (vero), «Fido ha quattro zampe» (vero), «Fido è un gatto» (falso); fascia rossa «non valido». Descrizione: «Premesse tutte vere, eppure la conclusione è falsa: questo stampo non garantisce niente. Non è valido.»

Lo stampo dell'animazione ha un nome: è la **forma logica** dell'argomento, la struttura che resta quando ai termini specifici si sostituiscono delle lettere e rimangono solo le **parole logiche**, come «tutti», «non», «e», «o», «se… allora». «Tutti gli A sono B; x è un A; quindi x è un B» è una forma valida: qualunque cosa si metta al posto di A, B e x, se le premesse sono vere lo è per forza anche la conclusione.

> **[CONCETTO]** *Conta la forma*
> **La validità dipende dalla forma logica dell'argomento, non dal suo contenuto**: se una forma è valida, è valido ogni argomento che ha quella forma. Per controllarla non serve sapere niente di uomini, pesci o gatti: per questo **la può controllare anche una macchina**, che delle cose del mondo non sa nulla.

> **[ERRORE TIPICO]**
> ✗ «Tutti i cani sono mammiferi; Fido è un mammifero; quindi Fido è un cane. Le premesse sono vere e Fido è davvero un cane: il ragionamento è valido.»
> ✓ La conclusione è vera, ma **non segue dalle premesse**: anche un gatto è un mammifero. È lo stampo non valido dell'animazione («Tutti gli A sono B; x è un B; quindi x è un A»), e questa volta la conclusione è vera per caso. **Che la conclusione sia vera non rende valido un argomento**: deve essere la forma a garantirla.

> **[RICORDA]**
> - Un **sistema a regole** rappresenta la conoscenza come **fatti** e regole **SE… ALLORA…** e ne trae conclusioni applicando le regole ai fatti; una regola scatta quando tutte le sue condizioni sono tra i fatti, e la sua conclusione diventa un fatto nuovo. Rappresentare la conoscenza in modo esplicito, con simboli, è l'**IA simbolica**.
> - Il **linguaggio naturale** è **ambiguo**: una frase può ammettere più interpretazioni, e le persone scelgono quella giusta grazie al contesto, che il computer non ha. In un **linguaggio formale** regole esplicite di **sintassi** e di **semantica** danno a ogni formula ben formata un solo significato; **formalizzare** è tradurre una frase in una formula.
> - La **logica** studia le **condizioni di validità dei ragionamenti** e usa un linguaggio formale. Serve a **rappresentare la conoscenza** (la **base di conoscenza**) e a ricavarne di nuova con l'**inferenza**.
> - Un **argomento** è una sequenza di affermazioni in cui la **conclusione** è presentata come conseguenza delle **premesse**; l'**inferenza** è il passaggio dalle une all'altra.
> - La **logica classica**, la logica di tutto il modulo, si fonda su tre principi: **bivalenza** (due soli valori di verità, vero e falso, e ogni affermazione ne ha uno), **non contraddizione** (un'affermazione e la sua negazione non sono mai vere insieme) e **terzo escluso** (non sono mai false insieme): tra un'affermazione e la sua negazione ne è vera esattamente una.
> - Un argomento è **valido** se è impossibile che le premesse siano vere e la conclusione falsa; è **corretto** se è valido e ha le premesse vere. La validità dipende dalla **forma logica**, non dal contenuto.

---

## 2. La logica proposizionale

*Le frasi che sono o vere o false e le parole che le uniscono: il primo linguaggio formale per scrivere fatti e regole.*

### 2.1 Le proposizioni

Nella base di conoscenza della casa smart ci sono frasi come «è sera», «fuori è buio», «Marco è in casa». Hanno una cosa in comune: in ogni momento **sono vere oppure false**, come vuole la logica classica del capitolo 1. Sono i mattoni della logica, e hanno un nome.

#### Vero o falso

> **[CONCETTO]** *Proposizione*
> Una **proposizione** è un **enunciato dichiarativo** a cui si può attribuire, **in modo oggettivo**, **uno e un solo valore di verità**: vero (V) oppure falso (F). Un enunciato è **dichiarativo** quando **afferma che le cose stanno in un certo modo**.
>
> In altre parole: una proposizione dice qualcosa su come stanno le cose, e chiunque la controlli arriva allo stesso verdetto. Il verdetto può cambiare nel tempo («è sera» alle otto di mattina è falsa), ma in ogni momento è uno solo.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"7 è un numero pari" è una proposizione?»
> **Risposta:** sì. È falsa, ma è una proposizione: conta che abbia un valore di verità, non che sia vera.

#### Che cosa non è una proposizione

**Una proposizione può benissimo essere falsa**: «7 è un numero pari» è una proposizione falsa. Non sono proposizioni, invece:
- le **domande** («Che ore sono?») e gli **ordini** («Chiudi la porta!»): non affermano niente, quindi non sono né vere né false;
- i **giudizi personali** («La pizza è il cibo più buono»): il loro valore cambia da persona a persona, quindi non è **oggettivo**;
- le **frasi paradossali** che parlano di sé stesse («Questa frase è falsa»): qualunque valore si dia loro, si arriva a una contraddizione.

> **[NELLA STORIA]** *I paradossi: frasi che non possono essere né vere né false*
> Già nel IV secolo a.C. il filosofo greco Eubulide di Mileto proponeva il **paradosso del mentitore**: un uomo dice «Io sto mentendo». Se la frase è vera, allora sta mentendo, quindi è falsa; se è falsa, allora non sta mentendo, quindi è vera. Qualunque valore le si dia, sarebbe vera e falsa insieme, contro il principio di non contraddizione: **non è una proposizione**.
> Nel 1918 il filosofo e matematico inglese **Bertrand Russell** (1872–1970) raccontò un paradosso simile con la storia del **barbiere**: in un villaggio il barbiere rade tutti e soli gli uomini che non si radono da soli. Chi rade il barbiere? Se si rade da solo, non dovrebbe farlo; se non si rade, dovrebbe radersi. Conclusione: **un barbiere così non può esistere**. Russell usava questa storia per spiegare un paradosso che aveva scoperto nel 1901 nella teoria degli insiemi e che mise in crisi le basi della matematica.
> **[FOTO]** *Bertrand Russell* · di riconoscimento
> ![Bertrand Russell](https://upload.wikimedia.org/wikipedia/commons/f/f4/Bertrand_Russell_in_1936.jpg)
> Fonte: commons:Bertrand Russell in 1936.jpg

> **[WIDGET]** *Prova tu: è una proposizione?*
> Sei carte con una frase ciascuna; lo studente sceglie «sì» o «no» e al clic compare la spiegazione.
> 1. «Roma è la capitale d'Italia» → sì, vera.
> 2. «7 è un numero pari» → sì, falsa: anche le frasi false sono proposizioni.
> 3. «Che ore sono?» → no: è una domanda, non afferma niente.
> 4. «Chiudi la porta!» → no: è un ordine.
> 5. «La pizza è il cibo più buono» → no: è un giudizio personale, il valore cambia da persona a persona.
> 6. «Questa frase è falsa» → no: se fosse vera sarebbe falsa e viceversa, quindi non può avere un valore di verità.

> **[ERRORE TIPICO]**
> ✗ «"La pizza è il cibo più buono" è una proposizione: per me è vera.»
> ✓ Non è una proposizione: è un **giudizio personale**. Per qualcuno è vera, per qualcun altro falsa: non ha un valore di verità uguale per tutti.

#### Vero e falso nel computer

Due soli valori, come vuole il principio di bivalenza, sono esattamente ciò che un computer sa gestire: **vero e falso corrispondono ai due stati di un bit, 1 e 0**. Nella programmazione il **tipo booleano** è il tipo di dato che ammette **solo due valori**, `true` (vero) e `false` (falso): in Flowgorithm una variabile di tipo *Boolean* vale `true` oppure `false`. **Ogni condizione di un blocco «Se» è una proposizione**: «voto ≥ 6» è vera o falsa, e a seconda del valore il programma prende un ramo o l'altro.

> **[NELLA STORIA]** *George Boole e l'algebra del pensiero*
> George Boole (1815–1864), figlio di un calzolaio inglese, studiò quasi da solo e diventò professore di matematica a Cork, in Irlanda. Nel 1854 pubblicò *Le leggi del pensiero* (*An Investigation of the Laws of Thought*), in cui **il ragionamento diventa un calcolo con due soli valori, 1 e 0**: è l'**algebra di Boole**. Da lui prendono il nome i valori e il tipo **booleani**.
> **[FOTO]** *George Boole* · di riconoscimento
> ![George Boole](https://upload.wikimedia.org/wikipedia/commons/c/ce/George_Boole_color.jpg)
> Fonte: commons:George Boole color.jpg

Non tutte le proposizioni, però, sono semplici come «è sera».

### 2.2 Proposizioni atomiche e composte

«Se piove e non ho l'ombrello, mi bagno» è una proposizione, ma dentro ne contiene altre più piccole: «piove», «ho l'ombrello», «mi bagno».

#### Atomiche, composte e connettivi

> **[CONCETTO]** *Proposizioni atomiche e composte, connettivi*
> Una proposizione è **atomica** se **non contiene altre proposizioni** («piove»).
>
> Una proposizione è **composta** se è **ottenuta da altre proposizioni per mezzo di connettivi** («se piove e non ho l'ombrello, mi bagno»).
>
> Un **connettivo logico** è un **operatore** che, applicato a una o più proposizioni, ne forma una nuova, il cui valore di verità **dipende solo dai valori di quelle**: «non», «e», «o», «se… allora».
>
> In altre parole: le atomiche sono i mattoni e i connettivi il modo di unirli. Anche «non piove» è composta: è «piove» con davanti il connettivo «non». E per sapere se la regola «se piove e non ho l'ombrello, mi bagno» è stata rispettata basta sapere se pioveva, se avevo l'ombrello e se mi sono bagnato: non serve sapere altro.

> **[ERRORE TIPICO]**
> ✗ «"Marco e Luca sono fratelli" è una proposizione composta, perché c'è la "e".»
> ✓ È **atomica**: qui «e» indica una **relazione** tra due persone, non unisce due proposizioni. Prova a dividerla: «Marco è fratello» da sola non ha senso. Invece «Marco e Luca sono alti» è composta: «Marco è alto» **e** «Luca è alto».

#### Le variabili proposizionali

Per non riscrivere ogni volta le frasi, le proposizioni atomiche si indicano con delle lettere. Una **variabile proposizionale** è un **simbolo**, di solito una lettera minuscola (p, q, r…), che **sta al posto di una proposizione atomica**: come la x in algebra sta al posto di un numero. Con p = «piove», q = «ho l'ombrello», r = «mi bagno», la frase diventa: «se p e non q, allora r».

> **[SCHEMA]** *Smontare una frase*
> In alto la frase «Se piove e non ho l'ombrello, mi bagno», con le parole «se… allora», «e», «non» evidenziate in ambra (i connettivi) e le tre parti «piove», «ho l'ombrello», «mi bagno» sottolineate in verde acqua (le proposizioni atomiche). Sotto, da ogni parte verde una freccia verso la sua lettera: p, q, r. In fondo la frase riscritta: «se p e non q, allora r».

#### Che cos'è la logica proposizionale

Ora c'è tutto ciò che serve per dire con precisione di che cosa si occupa questo capitolo.

> **[CONCETTO]** *Logica proposizionale*
> La **logica proposizionale** è la parte della logica classica che studia i ragionamenti la cui validità dipende **soltanto dai connettivi**. Le **proposizioni atomiche** sono **unità non analizzate**, indicate con variabili proposizionali, e ogni proposizione composta ha un valore di verità **determinato da quelli delle atomiche**.
>
> In altre parole: «Se piove, la strada è bagnata; piove; quindi la strada è bagnata» è valido grazie al solo «se… allora», e la logica proposizionale lo riconosce. «Tutti gli uomini sono mortali; Socrate è un uomo; quindi Socrate è mortale» per lei diventa «p, q, quindi r» e **non risulta valido**: ciò che lo rende valido sta *dentro* le frasi, in «tutti» e in «Socrate», e lei non lo vede. Servirà la **logica dei predicati** (capitolo 5).

> **[SCHEMA]** *Dalle atomiche alla composta* · in una riga
> Blocco «valori delle atomiche» (sottotitolo «p, q, r: V o F») ⟶ freccia con sotto «connettivi» ⟶ blocco «valore della composta» (sottotitolo «V o F»).

Resta da vedere, connettivo per connettivo, come si calcola quel valore.

### 2.3 I connettivi NOT, AND, OR e XOR

Le regole che incontriamo ogni giorno sono proposizioni composte, e spesso basta una parola a cambiarne il significato:
- «Puoi uscire prima se hai l'autorizzazione dei genitori **e** il permesso della presidenza»;
- «Sconto per chi ha meno di 18 anni **o** è studente»;
- «Il menù comprende primo **o** secondo».

#### La tavola di verità

> **[CONCETTO]** *Tavola di verità e arietà*
> La **tavola di verità** di un connettivo è la tabella che, per **ogni combinazione possibile** dei valori di verità delle proposizioni a cui si applica, dà il **valore della proposizione composta**.
>
> L'**arietà** di un connettivo è il **numero di proposizioni** a cui si applica: un connettivo è **unario** se si applica a una sola proposizione, **binario** se a due.
>
> In altre parole: la tavola è la carta d'identità del connettivo, perché dice che cosa fa in ogni caso possibile. Con due proposizioni i casi sono quattro, e in tutte le tavole del modulo le righe sono nello stesso ordine, partendo dal falso: F F, F V, V F, V V.

#### NOT – negazione

| Nome | Simboli | Arietà |
|---|---|---|
| negazione, «non» | ¬p · ~p · p̄ · NOT p · in Flowgorithm `not p` o `!p` | unario |

La **negazione** (¬p) è la proposizione **vera quando p è falsa e falsa quando p è vera**: rovescia il valore di verità.

| p | ¬p |
|---|---|
| F | V |
| V | F |

Esempi: «Non piove» (¬p, con p = «piove»); «Marco non è in casa»; «Non è vero che 7 è pari» (vera, perché «7 è pari» è falsa).

#### AND – congiunzione

| Nome | Simboli | Arietà |
|---|---|---|
| congiunzione, «e» | p ∧ q · p · q · p & q · p AND q · in Flowgorithm `p and q` o `p && q` | binario |

La **congiunzione** (p ∧ q) è la proposizione **vera soltanto quando p e q sono entrambe vere**: basta che una sia falsa perché sia falsa.

| p | q | p ∧ q |
|---|---|---|
| F | F | F |
| F | V | F |
| V | F | F |
| V | V | V |

Esempi: «È sera e fuori è buio»; «Puoi uscire prima se hai l'autorizzazione dei genitori e il permesso della presidenza» (non ne basta una). Anche **«ma», «però», «anche se», «eppure» sono congiunzioni**: «È bravo ma pigro» afferma che è bravo **e** che è pigro; la sfumatura di contrasto, in logica, si perde.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Sconto per chi ha meno di 18 anni o è studente" e "il menù comprende primo o secondo": in tutti e due i casi posso avere entrambe le cose?»
> **Risposta:** nel primo caso sì: chi ha 16 anni ed è studente ha lo sconto. Nel secondo no: si sceglie uno solo dei due piatti. La lingua usa la stessa parola «o», la logica due connettivi diversi: OR e XOR.

#### OR – disgiunzione inclusiva

| Nome | Simboli | Arietà |
|---|---|---|
| disgiunzione inclusiva, «o», latino *vel* | p ∨ q · p + q · p OR q · in Flowgorithm `p or q` o `p \|\| q` | binario |

La **disgiunzione inclusiva** (p ∨ q) è la proposizione **vera quando almeno una fra p e q è vera**, anche entrambe: è falsa soltanto quando sono false tutte e due.

| p | q | p ∨ q |
|---|---|---|
| F | F | F |
| F | V | V |
| V | F | V |
| V | V | V |

Esempi: «Sconto per chi ha meno di 18 anni o è studente»; «Per entrare serve la tessera o un documento» (se li hai entrambi, entri lo stesso).

#### XOR – disgiunzione esclusiva

| Nome | Simboli | Arietà |
|---|---|---|
| disgiunzione esclusiva, «o… o…», latino *aut aut* | p ⊕ q · p ⊻ q · p XOR q · in Flowgorithm non c'è un operatore apposito: si scrive `p != q` | binario |

La **disgiunzione esclusiva** (p ⊕ q) è la proposizione **vera quando esattamente una fra p e q è vera**: è falsa se sono entrambe vere o entrambe false. Rispetto all'OR cambia solo l'ultima riga.

| p | q | p ⊕ q |
|---|---|---|
| F | F | F |
| F | V | V |
| V | F | V |
| V | V | F |

Esempi: «Il menù comprende primo o secondo»; «O vieni con noi o resti a casa»; «Testa o croce». È la risposta all'ambiguità del capitolo 1, «domani c'è la verifica **o** l'interrogazione»: se possono esserci entrambe è un OR, se ce n'è una sola è uno XOR. In italiano, quando si vuole l'esclusiva, si dice «o… o…» oppure «oppure… ma non entrambi».

> **[ERRORE TIPICO]**
> ✗ «"Sconto per chi ha meno di 18 anni o è studente": se ho 16 anni e sono studente lo sconto non vale, perché la "o" vuol dire una sola delle due.»
> ✓ In logica **«o» è inclusiva**, salvo che si dica esplicitamente il contrario: la proposizione è vera anche quando sono vere entrambe. Lo sconto vale.

#### I connettivi dentro il computer

Dentro il processore di un computer i connettivi non sono parole ma circuiti.

> **[CONCETTO]** *Porta logica*
> Una **porta logica** è un **circuito elettronico che realizza un connettivo**: riceve in ingresso uno o più **bit** (1 = vero, 0 = falso) e produce in uscita il bit che corrisponde al **valore del connettivo**.
>
> In altre parole: una porta AND, per esempio, dà 1 solo quando riceve due 1, come la tavola della congiunzione. Tutto ciò che fa un computer, anche sommare due numeri, nasce dal combinare porte logiche.

Per farsi un'idea bastano interruttori e lampadina: **due interruttori in fila (in serie) fanno un AND**, perché la corrente passa solo se sono chiusi entrambi; **due interruttori affiancati (in parallelo) fanno un OR**, perché basta che ne sia chiuso uno.

> **[SCHEMA]** *Interruttori in serie e in parallelo*
> Due circuiti affiancati, disegnati puliti, ognuno con una pila, i fili, due interruttori p e q e una lampadina; in entrambi p è chiuso e q è aperto. A sinistra «in serie = AND»: gli interruttori uno dopo l'altro sullo stesso filo; la corrente si ferma a q e la lampadina resta spenta. A destra «in parallelo = OR»: gli interruttori su due rami affiancati; la corrente passa da p e la lampadina è accesa. Sotto: «chiuso = 1 (vero) · aperto = 0 (falso)».

Nei computer gli interruttori sono i **transistor**, e un processore di oggi ne contiene miliardi. Con un solo tipo di porta, la **NAND** («non e»), si possono costruire tutte le altre; e la memoria «flash NAND» delle chiavette USB e dei telefoni deve il nome a questa porta, perché le sue celle sono collegate come in una NAND.

> **[NELLA STORIA]** *Claude Shannon: l'algebra di Boole diventa un circuito*
> Nel 1937 l'americano Claude Shannon (1916–2001), studente di ingegneria al MIT, scrisse nella sua tesi che **l'algebra di Boole descrive proprio i circuiti fatti di interruttori**: un circuito si può progettare scrivendo una formula, e una formula si può costruire come circuito. Più di ottant'anni dopo Boole, il calcolo con 1 e 0 diventò elettricità: è l'idea su cui si basa ogni computer.
> **[FOTO]** *Claude Shannon* · di riconoscimento
> ![Claude Shannon](https://upload.wikimedia.org/wikipedia/commons/9/99/ClaudeShannon_MFO3807.jpg)
> Fonte: commons:ClaudeShannon MFO3807.jpg

Restano le due parole con cui si scrivono le regole: «se… allora» e «se e solo se».

### 2.4 Implicazione e doppia implicazione

«Se prendi 8 alla verifica, ti porto al cinema.» È una promessa, cioè una proposizione composta: quando si può dire che è stata **tradita**?

#### Implicazione – «se… allora…»

| Nome | Simboli | Arietà |
|---|---|---|
| implicazione (o condizionale), «se… allora…» | p → q · p ⇒ q · p ⊃ q · in Flowgorithm non c'è un operatore apposito: si scrive `not p or q` (nel capitolo 3 vedremo perché) | binario |

> **[CONCETTO]** *Implicazione*
> L'**implicazione** (p → q) è la proposizione composta **falsa soltanto quando p è vera e q è falsa**, vera in tutti gli altri casi.
>
> In «se p allora q» la prima proposizione si chiama **antecedente** (p), la seconda **conseguente** (q).
>
> In altre parole: un'implicazione è come una promessa o una regola, e la smentisce soltanto un caso in cui la condizione si verifica e la conseguenza no.

| p | q | p → q |
|---|---|---|
| F | F | V |
| F | V | V |
| V | F | F |
| V | V | V |

Le prime due righe, quelle con l'antecedente falso, sorprendono sempre. Il motivo è che **l'implicazione dice che cosa succede solo quando l'antecedente è vero**: se prendi 5, la promessa non dice niente, quindi non può essere tradita, qualunque cosa succeda. E dato che per il principio di bivalenza ogni proposizione deve essere vera o falsa, «non tradita» vuol dire vera. Per questo si dice che un'implicazione con l'antecedente falso è **vera a vuoto**: è vera qualunque sia il conseguente, perché nessun caso la può smentire.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima del passo 4 dell'animazione «La promessa»)
> «Prendi 5, ma ti porto al cinema lo stesso: ho tradito la promessa?»
> **Risposta:** no. La promessa diceva che cosa sarebbe successo se avessi preso 8, e non dice niente sul 5: l'implicazione resta vera.

> **[ANIMAZIONE]** *La promessa è stata mantenuta?*
> **Fa capire:** che l'implicazione è falsa solo quando l'antecedente è vero e il conseguente falso, riempiendo la tavola di verità un caso alla volta con una situazione concreta.
> **Nota:** la tavola è ordinata partendo dal falso (F F, F V, V F, V V); ogni caso, quando viene raccontato, va a occupare la sua riga.
> **Scena iniziale (passo 0):** in alto il fumetto «Se prendi 8, ti porto al cinema». A sinistra un foglio di verifica senza voto; a destra una tavola vuota con le colonne p, q, «se p allora q» e la legenda «p = prendi 8 · q = vai al cinema». Descrizione: «La promessa collega due proposizioni: p "prendi 8" e q "ti porto al cinema". Vediamo i quattro casi possibili.»
> **Passo 1:** sul foglio compare 5, accanto una casa («niente cinema»); fascia verde acqua «promessa non tradita»; nella tavola la riga F F V. Descrizione: «Prendi 5 e niente cinema: la promessa parlava dell'8, e nessuno l'ha tradita. Vero.»
> **Passo 2:** 8 e un biglietto del cinema; fascia verde acqua; riga V V V. Descrizione: «Prendi 8 e vai al cinema: la promessa è mantenuta. Vero.»
> **Passo 3:** 8 e la casa; fascia rossa «promessa tradita»; riga V F F in rosso. Descrizione: «Prendi 8 ma non vai al cinema: la promessa è tradita. È l'unico caso in cui l'implicazione è falsa.»
> **Passo 4:** 5 e il biglietto del cinema; fascia verde acqua; riga F V V. Descrizione: «Prendi 5 e ti porto lo stesso al cinema: la promessa parlava solo dell'8, quindi non è tradita. Vero. Con l'antecedente falso, l'implicazione è sempre vera.»

> **[ANIMAZIONE]** *Una regola sui numeri*
> **Fa capire:** che un'implicazione è vera per tutti i casi quando la riga «antecedente vero, conseguente falso» non si presenta mai, e che basta un solo caso di quel tipo (un controesempio) per renderla falsa.
> **Nota:** la tavola è ordinata partendo dal falso (F F, F V, V F, V V); ogni numero provato va a occupare la sua riga.
> **Scena iniziale (passo 0):** in alto la regola «Se un numero è divisibile per 4, allora è pari». A sinistra una carta con un numero (vuota) e sotto due caselle: «divisibile per 4?» e «pari?». A destra la tavola vuota p, q, «se p allora q», con la legenda «p = divisibile per 4 · q = pari». Descrizione: «Una regola sui numeri è un'implicazione: proviamola con qualche numero.»
> **Passo 1:** sulla carta 7; caselle «no» e «no»; riga F F V. Descrizione: «7 non è divisibile per 4 e non è pari: la regola non è violata.»
> **Passo 2:** 8; caselle «sì» e «sì»; riga V V V. Descrizione: «8 è divisibile per 4 ed è pari: la regola funziona.»
> **Passo 3:** sulla carta un punto interrogativo; la riga V F compare tratteggiata con la scritta «nessun numero». Descrizione: «Per violarla servirebbe un numero divisibile per 4 ma dispari: non esiste. La riga "vero, falso" non capita mai.»
> **Passo 4:** 6; caselle «no» e «sì»; riga F V V. Descrizione: «6 non è divisibile per 4 ma è pari: la regola non parla dei numeri non divisibili per 4, quindi non è violata. La regola è vera per tutti i numeri.»
> **Passo 5:** la regola in alto si rovescia: «Se un numero è pari, allora è divisibile per 4». Sulla carta 6; caselle «sì» e «no»; riga V F F in rosso. Descrizione: «Rovesciamo la regola: 6 è pari ma non divisibile per 4. Basta un solo controesempio e la regola è falsa.»

Esempi: «Se prendi 8, ti porto al cinema»; «Se un numero è divisibile per 4, allora è pari»; la regola 1 della casa smart, «Se è sera e fuori è buio, allora serve la luce».

> **[ERRORE TIPICO]**
> ✗ «"Se piove prendo l'ombrello": oggi non piove, quindi la frase è falsa.»
> ✓ Con l'**antecedente falso** l'implicazione è **vera**: la regola dice che cosa faccio quando piove, e oggi non è stata violata. È il principio ***ex falso quodlibet***, «dal falso segue qualunque cosa»: se l'antecedente è falso, l'implicazione è vera qualunque sia il conseguente.

#### Doppia implicazione – «se e solo se»

| Nome | Simboli | Arietà |
|---|---|---|
| doppia implicazione (o bicondizionale), «se e solo se» | p ↔ q · p ⇔ q · p ≡ q · in Flowgorithm `p == q` | binario |

> **[CONCETTO]** *Doppia implicazione*
> La **doppia implicazione** (p ↔ q) è la proposizione composta **vera quando p e q hanno lo stesso valore di verità**, entrambe vere o entrambe false. Equivale a due implicazioni insieme: (p → q) ∧ (q → p).
>
> In altre parole: «p se e solo se q» vuol dire che p e q vanno sempre insieme: se c'è l'una c'è anche l'altra, se manca l'una manca anche l'altra.

| p | q | p ↔ q |
|---|---|---|
| F | F | V |
| F | V | F |
| V | F | F |
| V | V | V |

Esempi: «Un numero è pari se e solo se è divisibile per 2» (vale nei due sensi: ogni numero pari è divisibile per 2 e ogni numero divisibile per 2 è pari); «Puoi uscire se e solo se hai finito i compiti» (senza compiti finiti non esci, con i compiti finiti esci). Tra i numeri si vede la differenza con l'implicazione: «divisibile per 4 → pari» vale, «divisibile per 4 ↔ pari» no, perché 6 è pari ma non divisibile per 4.

Ora si scioglie anche la seconda ambiguità del capitolo 1: «**se** finisci i compiti, puoi uscire: e se non li finisci?». Letta come implicazione, f → u, la frase **non dice niente su chi non finisce i compiti**: potrebbe uscire lo stesso. Se invece si intende che senza compiti finiti non si esce, è una **doppia implicazione**, f ↔ u. Nella lingua di tutti i giorni «se» vuol dire spesso «se e solo se»; in logica no.

Ecco tutti i connettivi del capitolo, da provare uno accanto all'altro.

> **[WIDGET]** *Prova tu: interruttori e lampadina*
> Due interruttori, p e q (acceso = vero, spento = falso), un menu per scegliere il connettivo (NOT, AND, OR, XOR, se… allora, se e solo se) e una lampadina che si accende quando la proposizione composta è vera. Accanto, la tavola di verità del connettivo scelto con la riga corrispondente agli interruttori evidenziata (come tutte le tavole del modulo, ordinata partendo dal falso). Con NOT si usa solo l'interruttore p.

Con le proposizioni e i connettivi si può finalmente tradurre in simboli una frase qualunque.

### 2.5 Dalla lingua alle formule

Tradurre una frase in una formula, cioè **formalizzare**, si fa in tre mosse: **trovare le proposizioni atomiche** e dar loro una lettera, **riconoscere i connettivi**, anche quando sono nascosti in altre parole, e **mettere le parentesi** dove servono.

> **[ANIMAZIONE]** *Traduci la frase*
> **Fa capire:** il procedimento di formalizzazione in tre mosse, su una regola della casa smart.
> **Scena iniziale (passo 0):** la frase «Se è sera e non c'è nessuno in casa, la luce resta spenta». Descrizione: «Una regola della casa smart, scritta in italiano.»
> **Passo 1:** «è sera», «c'è qualcuno in casa», «la luce è accesa» si sottolineano in verde acqua e sotto compaiono s, m, a. Descrizione: «Prima mossa: le proposizioni atomiche, in forma affermativa, ciascuna con la sua lettera.»
> **Passo 2:** «se… ,», «e», «non c'è nessuno», «resta spenta» si evidenziano in ambra, con sotto →, ∧, ¬m, ¬a. Descrizione: «Seconda mossa: i connettivi. "Non c'è nessuno" è la negazione di m, "resta spenta" la negazione di a.»
> **Passo 3:** compare «se s e non m, allora non a». Descrizione: «Sostituiamo le lettere: restano solo atomiche e connettivi.»
> **Passo 4:** compare la formula (s ∧ ¬m) → ¬a, con le parentesi evidenziate. Descrizione: «Terza mossa: le parentesi dicono che la condizione è tutto "s e non m".»

#### Connettivi nascosti

Molte parole italiane nascondono un connettivo:

| Nella lingua | In logica | Esempio |
|---|---|---|
| ma, però, anche se, eppure | ∧ | «È bravo ma pigro» → b ∧ p |
| né… né… | ¬p ∧ ¬q | «Né piove né nevica» → ¬p ∧ ¬n |
| o… o…, oppure ma non entrambi | ⊕ | «O vieni o resti» → v ⊕ r |
| se, quando, ogni volta che | p → q | «Quando piove prendo l'ombrello» → p → o |
| p solo se q | p → q | «Esci solo se hai finito i compiti» → e → c |
| p a meno che q | ¬q → p | «Esco, a meno che piova» → ¬p → e |

> **[DOMANDA ALLA CLASSE]** · scopo: applicazione
> «"Né piove né nevica": come si scrive con i connettivi?»
> **Risposta:** ¬p ∧ ¬n: non piove **e** non nevica.

#### Precedenza e parentesi

Come in algebra la moltiplicazione si fa prima dell'addizione, anche i connettivi hanno una **precedenza**: **prima ¬, poi ∧, poi ∨, poi → e infine ↔**. Così ¬p ∧ q vuol dire (¬p) ∧ q, e non ¬(p ∧ q). Quando c'è un dubbio, **le parentesi tolgono ogni ambiguità**.

> **[ERRORE TIPICO]**
> ✗ «"Non è vero che piove e fa freddo" si scrive ¬p ∧ f.»
> ✓ Si scrive **¬(p ∧ f)**: il «non è vero che» vale per tutta la frase «piove e fa freddo». Senza parentesi il ¬ vale solo per p, e la formula direbbe «non piove e fa freddo».

#### Le formule ben formate

> **[CONCETTO]** *Formula ben formata*
> Le **formule ben formate** della logica proposizionale sono le sequenze di simboli costruite con queste **regole di sintassi**, e soltanto queste:
> - ogni variabile proposizionale è una formula ben formata;
> - se A è una formula ben formata, lo è anche ¬A;
> - se A e B sono formule ben formate, lo sono anche (A ∧ B), (A ∨ B), (A ⊕ B), (A → B) e (A ↔ B).
>
> In altre parole: sono le formule che il linguaggio accetta, come le righe di codice senza errori di sintassi; «p ∧ ∨ q» e «(p ∧ q» non sono ben formate e non vogliono dire niente. A e B stanno al posto di formule intere, anche lunghe: le regole si applicano una dentro l'altra, come scatole dentro scatole.

> **[ERRORE TIPICO]**
> ✗ «In Flowgorithm scrivo la condizione `voto == 6 or 7 or 8`.»
> ✓ Ogni parte di un OR deve essere una proposizione completa: `voto == 6 or voto == 7 or voto == 8`. In italiano «il voto è 6, 7 o 8» sottintende «il voto è» davanti a ogni numero; in un linguaggio formale non si sottintende niente.

Con le formule ben formate il linguaggio è completo. I suoi **simboli** sono le variabili, i connettivi e le parentesi; la **sintassi** dice quali sequenze di simboli sono formule ben formate; la **semantica**, cioè le tavole di verità, dà a ciascuna il suo valore. La logica proposizionale è un **linguaggio formale**, come quelli del capitolo 1.

> **[SCHEMA]** *Il linguaggio della logica proposizionale* · in una riga
> Blocco «simboli» (sottotitolo «variabili, connettivi, parentesi») ⟶ freccia con sotto «sintassi» ⟶ blocco «formula ben formata» (sottotitolo «(s ∧ b) → l») ⟶ freccia con sotto «semantica» ⟶ blocco «valore di verità» (sottotitolo «V o F, dalle tavole»).

#### Prova tu: tradurre

Formalizzare si impara facendolo, nelle due direzioni: dall’italiano alla formula e dalla formula all’italiano, cioè leggere a parole una formula.

> **[WIDGET]** *Prova tu: dall’italiano alla formula*
> Dodici carte con una frase e la legenda delle lettere. Lo studente scrive la formula (con i tasti dei connettivi o con la tastiera) e la controlla: il widget la confronta con la soluzione riga per riga della tavola di verità, quindi va bene anche ogni formula equivalente. Se sbaglia può riprovare o vedere la soluzione.
> 1. «Piove e fa freddo» (p = «piove», f = «fa freddo») → **p ∧ f**. «e» è la congiunzione: la frase è vera solo se sono vere tutte e due.
> 2. «Non piove, ma fa freddo» (p = «piove», f = «fa freddo») → **¬p ∧ f**. «ma» è un ∧ con una sfumatura di contrasto, che in logica si perde. Il «non» vale solo per «piove».
> 3. «Né studio né ascolto musica» (s = «studio», m = «ascolto musica») → **¬s ∧ ¬m**. «né… né…» vuol dire «non… e non…»: non studio e non ascolto musica.
> 4. «Non è vero che studio e ascolto musica» (s = «studio», m = «ascolto musica») → **¬(s ∧ m)**. «non è vero che» vale per tutta la frase: servono le parentesi. Senza, ¬s ∧ m direbbe «non studio e ascolto musica».
> 5. «O prendi il bus o vai a piedi» (b = «prendi il bus», a = «vai a piedi») → **b ⊕ a**. «o… o…» indica che si fa una cosa sola delle due: è lo XOR.
> 6. «Esci solo se hai finito i compiti» (e = «esci», c = «hai finito i compiti») → **e → c**. «p solo se q» è p → q: finire i compiti serve per uscire, ma non basta. c → e direbbe «se hai finito i compiti, esci».
> 7. «Hai lo sconto se hai meno di 18 anni o sei studente» (s = «hai lo sconto», m = «hai meno di 18 anni», t = «sei studente») → **(m ∨ t) → s**. La condizione, dopo il «se», è tutta «m o t»: le parentesi la tengono insieme. È un OR inclusivo: chi ha 16 anni ed è studente ha lo sconto.
> 8. «Vado al mare, a meno che piova» (m = «vado al mare», p = «piove») → **¬p → m**. «a meno che piova» vuol dire «se non piove»: ¬p → m.
> 9. «Se suona la sveglia e non è domenica, mi alzo» (s = «suona la sveglia», d = «è domenica», a = «mi alzo») → **(s ∧ ¬d) → a**. La condizione è tutta «s e non d»: le parentesi la racchiudono, e la conclusione è a.
> 10. «Se non studi, non passi la verifica» (s = «studi», v = «passi la verifica») → **¬s → ¬v**. Ogni «non» vale per la sua proposizione: ¬s nella condizione, ¬v nella conclusione. ¬(s → v) negherebbe tutta la regola.
> 11. «Il telefono si sblocca se e solo se l’impronta è giusta» (t = «il telefono si sblocca», i = «l’impronta è giusta») → **t ↔ i**. «se e solo se» è la doppia implicazione: l’impronta giusta basta e serve.
> 12. «Esco anche se piove» (e = «esco», p = «piove») → **e ∧ p**. Come «ma», «anche se» afferma tutte e due le cose: esco, e piove. È un ∧.

> **[WIDGET]** *Prova tu: dalla formula all’italiano*
> Dodici carte con una formula e la legenda delle lettere. Lo studente scrive la frase in italiano, poi la confronta con la soluzione e la spiegazione e dice lui se la sua diceva la stessa cosa.
> 1. p ∧ ¬o (p = «piove», o = «prendo l’ombrello») → **«Piove e non prendo l’ombrello»**. ∧ si legge «e», e il ¬ vale solo per o.
> 2. ¬(p ∧ f) (p = «piove», f = «fa freddo») → **«Non è vero che piove e fa freddo»**. Il ¬ davanti alla parentesi nega tutto «piove e fa freddo»: si legge «non è vero che…». Va bene anche «non è vero che piove e insieme fa freddo».
> 3. ¬p ∧ ¬f (p = «piove», f = «fa freddo») → **«Né piove né fa freddo»**. «non p e non f» si dice, in italiano, «né… né…».
> 4. s → v (s = «studi», v = «passi la verifica») → **«Se studi, passi la verifica»**. S è l’antecedente, quello dopo il «se»; v è il conseguente. Va bene anche «quando studi, passi la verifica».
> 5. v → s (s = «studi», v = «passi la verifica») → **«Passi la verifica solo se studi»**. P → q si legge anche «p solo se q»: studiare serve per passare la verifica. «Passi la verifica se studi» sarebbe s → v.
> 6. b ⊕ a (b = «prendo il bus», a = «vado a piedi») → **«O prendo il bus o vado a piedi»**. Lo XOR si dice «o… o…»: una cosa sola delle due. Va bene anche «prendo il bus oppure vado a piedi, ma non tutte e due».
> 7. t ∨ d (t = «hai la tessera», d = «hai un documento») → **«Hai la tessera o un documento, anche tutti e due»**. L’OR è inclusivo: basta una delle due, ma vanno bene anche tutte e due.
> 8. ¬p → m (p = «piove», m = «vado al mare») → **«Vado al mare, a meno che piova»**. «se non piove, vado al mare» va bene così com’è; si dice anche «vado al mare, a meno che piova».
> 9. (a ∧ p) → u (a = «hai l’autorizzazione dei genitori», p = «hai il permesso della presidenza», u = «puoi uscire prima») → **«Se hai l’autorizzazione dei genitori e il permesso della presidenza, puoi uscire prima»**. La parentesi dice che la condizione è tutta «a e p»: servono tutte e due.
> 10. t ↔ i (t = «il telefono si sblocca», i = «l’impronta è giusta») → **«Il telefono si sblocca se e solo se l’impronta è giusta»**. ↔ si legge «se e solo se»: vale nei due sensi. «Se l’impronta è giusta, il telefono si sblocca» è solo i → t.
> 11. ¬(s ∨ g) (s = «guardo una serie», g = «gioco ai videogiochi») → **«Non è vero che guardo una serie o gioco ai videogiochi»**. Il ¬ davanti alla parentesi nega tutto l’OR. «Non guardo una serie, oppure gioco ai videogiochi» sarebbe ¬s ∨ g, l’altra ¬s ∨ ¬g.
> 12. p → ¬e (p = «piove», e = «esco») → **«Se piove, non esco»**. Il ¬ vale solo per e, nella conclusione. Va bene anche «quando piove, non esco».

> **[RICORDA]**
> - Una **proposizione** è un enunciato dichiarativo con **uno e un solo valore di verità**, vero o falso, attribuito in modo oggettivo; può anche essere falsa. Domande, ordini, giudizi personali e paradossi non sono proposizioni. Vero e falso sono i due valori del **tipo booleano**.
> - Una proposizione è **atomica** se non contiene altre proposizioni, **composta** se è ottenuta da altre con i **connettivi**, il cui valore dipende solo da quello delle proposizioni a cui si applicano. Le atomiche si indicano con **variabili proposizionali** (p, q, r).
> - La **logica proposizionale** è la parte della logica classica che studia i ragionamenti la cui validità dipende soltanto dai connettivi: le atomiche sono unità non analizzate.
> - La **tavola di verità** di un connettivo dà il valore della composta per ogni combinazione di valori. **NOT** rovescia il valore; **AND** è vero solo se sono vere entrambe; **OR** se ne è vera almeno una; **XOR** se ne è vera esattamente una. Nel computer i connettivi sono **porte logiche**.
> - **p → q** è falsa solo quando p è vera e q è falsa (con l'antecedente falso è vera a vuoto); **p ↔ q** è vera quando p e q hanno lo stesso valore.
> - **Formalizzare** significa trovare le atomiche, riconoscere i connettivi anche nascosti e mettere le parentesi; senza parentesi vale la **precedenza** ¬, ∧, ∨, →, ↔. Le **formule ben formate** sono quelle costruite con le regole di sintassi; con le tavole di verità come semantica, la logica proposizionale è un linguaggio formale.

---

## 3. Tavole di verità

*Calcolare il valore di una formula in tutte le situazioni possibili: per capire se è sempre vera, mai vera o vera solo a volte, e se due formule dicono la stessa cosa.*

### 3.1 Costruire la tavola di una formula

Su un'isola vivono due tipi di abitanti: i **cavalieri**, che dicono sempre il vero, e i **furfanti**, che mentono sempre. Incontri due abitanti, A e B, e A dice: «Siamo entrambi furfanti». Che cosa sono A e B?

Per rispondere con la logica, prima si formalizza. Con a = «A è un cavaliere» e b = «B è un cavaliere», ciò che dice A è ¬a ∧ ¬b. La regola dell'isola dice che **A è un cavaliere se e solo se ciò che dice è vero**: a ↔ (¬a ∧ ¬b). Ora basta trovare **in quali casi questa formula è vera**, e per farlo si usa uno strumento del capitolo 2: la tavola di verità, questa volta non di un solo connettivo ma di una formula intera.

#### La tavola di una formula

> **[CONCETTO]** *Tavola di verità di una formula*
> La **tavola di verità** di una formula è la tabella che, per **ogni combinazione possibile dei valori di verità delle sue variabili**, dà il **valore della formula**, calcolato applicando le tavole dei connettivi dalle **sottoformule** più interne fino alla formula intera. Una **sottoformula** è una formula ben formata che compare dentro un'altra.
>
> In altre parole: è la tavola dei connettivi del capitolo 2, estesa a una formula intera. Ogni riga è un caso possibile, e la tavola li prova tutti, uno per uno. Le formule ben formate sono scatole dentro scatole: la tavola le apre partendo dalla più interna.

#### Le tre mosse

La tavola si costruisce in tre mosse:
1. **Le righe.** Ogni variabile può essere F o V, e **ogni variabile in più raddoppia i casi**: con n variabili le righe sono **2ⁿ** (1 variabile → 2 righe, 2 → 4, 3 → 8, 10 → 1024). Per non dimenticarne nessuna si segue sempre lo stesso ordine, partendo dal falso: nella prima colonna metà F e metà V, nella seconda blocchi di un quarto, e così via fino all'ultima, dove F e V si alternano.
2. **Le colonne intermedie.** Una colonna per ogni sottoformula, **dall'interno verso l'esterno**, come si risolvono le operazioni di un'espressione partendo dalle parentesi più interne.
3. **La colonna finale.** L'ultima colonna dà il valore della formula intera in ogni caso.

> **[ANIMAZIONE]** *La tavola risolve l'enigma*
> **Fa capire:** come si costruisce una tavola di verità passo per passo, e che la tavola esamina tutti i casi possibili: le righe in cui la formula è vera sono le soluzioni.
> **Scena iniziale (passo 0):** in alto la legenda «a = "A è un cavaliere" · b = "B è un cavaliere" · A dice: "Siamo entrambi furfanti"». Sotto, l'intestazione vuota della tavola con sei colonne: a, b, ¬a, ¬b, ¬a ∧ ¬b, a ↔ (¬a ∧ ¬b). Descrizione: «L'enigma diventa una formula: A è un cavaliere se e solo se ciò che dice è vero, cioè a ↔ (¬a ∧ ¬b). Due variabili: 2² = 4 righe.»
> **Passo 1:** si riempiono le colonne a e b: F F, F V, V F, V V (V in verde, F in rosso). Descrizione: «Prima le combinazioni, partendo dal falso: nella colonna a metà F e metà V, nella colonna b F e V alternati. Ci sono tutti i casi possibili.»
> **Passo 2:** si riempiono ¬a e ¬b. Descrizione: «Poi le colonne più interne: ¬a e ¬b rovesciano a e b.»
> **Passo 3:** si riempie ¬a ∧ ¬b (V solo nella prima riga). Descrizione: «Poi la congiunzione: ¬a ∧ ¬b è vera solo quando sono vere entrambe.»
> **Passo 4:** si riempie la colonna finale (V solo nella seconda riga). Descrizione: «Infine la formula intera: a ↔ (¬a ∧ ¬b) è vera quando a e ¬a ∧ ¬b hanno lo stesso valore.»
> **Passo 5:** la seconda riga (a = F, b = V) si evidenzia in verde acqua e sotto compare la fascia «Unica riga vera: a falso, b vero → A è un furfante, B è un cavaliere». Descrizione: «Una sola riga rende vera la formula: è la soluzione dell'enigma.»

#### Tre variabili, otto righe

Con due variabili l'ordine delle righe si vede appena; con tre si vede tutto. Prendiamo la regola 1 della casa smart, «se è sera e fuori è buio, allora serve la luce»: con s = «è sera», b = «fuori è buio» e l = «serve la luce» diventa **(s ∧ b) → l**. Ecco la sua tavola.

> **[SCHEMA]** *La tavola della regola 1*
> Tavola con le colonne s, b, l, s ∧ b, (s ∧ b) → l e otto righe ordinate partendo dal falso: nella colonna s quattro F e poi quattro V, nella colonna b blocchi di due, nella colonna l F e V alternati. La colonna s ∧ b è V solo nelle ultime due righe; la colonna finale è F solo nella settima riga (s = V, b = V, l = F), evidenziata in rosso con accanto «è sera, è buio e la luce non serve».

La formula è falsa in **una sola riga**: quella in cui è sera, fuori è buio e la luce non serve. È proprio **il caso che la regola esclude**; in tutte le altre righe la regola è rispettata.

> **[NELLA STORIA]** *Leibniz: «Calculemus!»*
> Il filosofo e matematico tedesco Gottfried Wilhelm Leibniz (1646–1716) sognava una lingua in cui ogni ragionamento si potesse scrivere con simboli precisi, così che le discussioni si potessero risolvere facendo i conti. Davanti a un disaccordo, scriveva, basterebbe sedersi e dire: «*Calculemus!*», «calcoliamo!». Le tavole di verità realizzano una piccola parte del suo sogno. Leibniz è anche l'inventore del **sistema binario** moderno, descritto in un articolo del 1703: lo stesso che, con 0 e 1, rappresenta falso e vero nei computer.
> **[FOTO]** *Gottfried Wilhelm Leibniz* · di riconoscimento
> ![Gottfried Wilhelm Leibniz](https://upload.wikimedia.org/wikipedia/commons/c/ce/Gottfried_Wilhelm_Leibniz%2C_Bernhard_Christoph_Francke.jpg)
> Fonte: commons:Gottfried Wilhelm Leibniz, Bernhard Christoph Francke.jpg

### 3.2 Tautologie, contraddizioni e formule soddisfacibili

La formula dell'enigma è vera in una sola riga, la regola della casa è falsa in una sola riga. Guardando la colonna finale, ogni formula cade in uno di tre casi.

#### Sempre, mai, almeno una volta

> **[CONCETTO]** *Tautologia, contraddizione, formula soddisfacibile*
> Una formula è una **tautologia** se è **vera in ogni riga** della sua tavola di verità, cioè per ogni combinazione dei valori delle sue variabili; è una **contraddizione** se è **falsa in ogni riga**; è **soddisfacibile** se è **vera in almeno una riga**.
>
> In altre parole: basta guardare la colonna finale. Tutta V: tautologia. Tutta F: contraddizione. Almeno una V: soddisfacibile, perché esiste almeno un caso che la rende vera. Una tautologia è anche soddisfacibile; una contraddizione è proprio una formula **non** soddisfacibile.

La formula dell'enigma è soddisfacibile, ma non è una tautologia: è vera in una sola riga, ed è per questo che l'enigma ha una soluzione. Anche la regola della casa è soddisfacibile e non è una tautologia: **esclude un caso**, e proprio per questo **dice qualcosa sulla casa**.

#### I principi della logica in formule

I principi della logica classica del capitolo 1 si scrivono come tautologie: il **terzo escluso** si scrive **p ∨ ¬p** («piove o non piove»), la **non contraddizione** si scrive **¬(p ∧ ¬p)** («non è vero che piove e non piove»). Invece **p ∧ ¬p** («piove e non piove») è una contraddizione.

> **[SCHEMA]** *Tre formule, tre colonne finali*
> Tre piccole tavole affiancate, ognuna con la colonna finale evidenziata: p ∨ ¬p (righe F, V; colonna finale V, V, tutta verde, etichetta «tautologia»); p ∧ ¬p (colonna finale F, F, tutta rossa, etichetta «contraddizione»); p ∧ q (righe F F, F V, V F, V V; colonna finale F, F, F, V, etichetta «soddisfacibile»).

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Domani piove oppure domani non piove": è una previsione utile?»
> **Risposta:** no. È sempre vera, qualunque tempo faccia: è una tautologia, quindi non dà nessuna informazione sul tempo di domani.

> **[ERRORE TIPICO]**
> ✗ «Una tautologia è una formula che dice una cosa vera.»
> ✓ Una tautologia è vera **in ogni caso**, qualunque siano i valori delle variabili. Proprio per questo **non dice niente sul mondo**: «piove o non piove» è vera sia che piova sia che non piova.

### 3.3 Equivalenza logica

Formule scritte in modo diverso possono avere la stessa colonna finale: in ogni caso, l'una è vera esattamente quando è vera l'altra.

#### Stessa colonna, stesso significato

> **[CONCETTO]** *Equivalenza logica*
> Due formule A e B sono **logicamente equivalenti** (si scrive A ≡ B) se hanno **lo stesso valore di verità per ogni combinazione dei valori delle variabili** che compaiono in almeno una delle due.
>
> In altre parole: costruite le due tavole sulle stesse righe, la colonna finale è identica: in ogni caso sono entrambe vere o entrambe false. Due formule equivalenti **dicono la stessa cosa in modi diversi**, quindi una si può sempre sostituire con l'altra.

Un esempio importante: **p → q ≡ ¬p ∨ q**. «Se prendi 8 ti porto al cinema» dice la stessa cosa di «non prendi 8, oppure ti porto al cinema»: in tutti e due i casi l'unica situazione esclusa è «prendi 8 e niente cinema».

> **[SCHEMA]** *Stessa colonna, stessa formula*
> Due tavole affiancate con le righe F F, F V, V F, V V: a sinistra p → q (colonna finale V, V, F, V), a destra ¬p ∨ q (colonne ¬p e ¬p ∨ q; colonna finale V, V, F, V). Le due colonne finali sono evidenziate in verde acqua e collegate da un segno ≡.

#### ≡ non è un connettivo

Attenzione a non confondere ≡ con ↔. **↔ è un connettivo**: sta *dentro* una formula e la formula può essere vera o falsa. **≡ non è un connettivo**: è un'affermazione che facciamo *su* due formule, e dice che sono equivalenti. I due simboli sono legati così: **A ≡ B vuol dire che la formula A ↔ B è una tautologia**. Alcuni libri usano il simbolo ≡ anche per il connettivo ↔ (era nella tabella del capitolo 2); in questo modulo ≡ indica soltanto l'equivalenza.

Alcune equivalenze tornano così spesso che hanno un nome.

### 3.4 Le leggi della logica

#### Equivalenze con un nome

> **[CONCETTO]** *Leggi della logica*
> Le **leggi della logica** sono **equivalenze logiche fondamentali**, ciascuna con un nome, che restano valide **qualunque formula si metta al posto delle variabili**, purché al posto della stessa lettera ci sia sempre la stessa formula.
>
> In altre parole: le leggi **servono a riscrivere e semplificare le formule**, come in algebra le proprietà delle operazioni permettono di trasformare un'espressione senza cambiarne il valore. Al posto di p si può mettere anche una formula intera, come s ∧ b: la legge vale lo stesso, senza rifare la tavola.

| Legge | Formula | Esempio in italiano |
|---|---|---|
| doppia negazione | ¬¬p ≡ p | «Non è vero che non piove» = «piove» |
| commutativa | p ∧ q ≡ q ∧ p<br>p ∨ q ≡ q ∨ p | «È sera e fuori è buio» = «fuori è buio ed è sera» |
| associativa | (p ∧ q) ∧ r ≡ p ∧ (q ∧ r)<br>(p ∨ q) ∨ r ≡ p ∨ (q ∨ r) | con un solo tipo di connettivo le parentesi non contano |
| distributiva | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)<br>p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) | «Studio e (ascolto musica o guardo la TV)» = «(studio e ascolto musica) o (studio e guardo la TV)» |
| idempotenza | p ∧ p ≡ p<br>p ∨ p ≡ p | «Piove e piove» = «piove» |
| assorbimento | p ∧ (p ∨ q) ≡ p<br>p ∨ (p ∧ q) ≡ p | «Porto il libro, e porto il libro o il quaderno» = «porto il libro» |
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q<br>¬(p ∨ q) ≡ ¬p ∧ ¬q | «Non è vero che piove e fa freddo» = «non piove o non fa freddo»<br>«Non è vero che il bus è in ritardo o è pieno» = «il bus non è in ritardo e non è pieno» |
| implicazione | p → q ≡ ¬p ∨ q | «Se prendi 8 ti porto al cinema» = «non prendi 8, oppure ti porto al cinema» |

#### Le leggi di De Morgan

Ogni legge si può verificare con una tavola di verità: basta controllare che le colonne finali delle due formule siano uguali. Le **leggi di De Morgan** sono quelle che si sbagliano più spesso: **negando un AND si ottiene un OR delle negazioni, negando un OR si ottiene un AND delle negazioni**.

> **[WIDGET]** *Prova tu: verifica la legge*
> Un menu con le leggi della tabella. Scelta una legge, il widget mostra le due formule e riempie le loro tavole affiancate (righe ordinate partendo dal falso), colonna per colonna a ogni clic; alla fine confronta le colonne finali e le evidenzia in verde acqua se sono uguali. Un'opzione «formula sbagliata» mostra ¬(p ∨ q) a confronto con ¬p ∨ ¬q, con le righe diverse evidenziate in rosso.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Non è vero che hai studiato storia e geografia": quindi non hai studiato né l'una né l'altra?»
> **Risposta:** no. Vuol dire che almeno una delle due non l'hai studiata (magari storia sì e geografia no): per De Morgan ¬(p ∧ q) ≡ ¬p ∨ ¬q.

> **[ERRORE TIPICO]**
> ✗ «¬(p ∨ q) ≡ ¬p ∨ ¬q»
> ✓ Negando un OR si ottiene un **AND** delle negazioni: **¬(p ∨ q) ≡ ¬p ∧ ¬q**. «Non è vero che piove o nevica» vuol dire «non piove **e** non nevica».

#### Riscrivere una regola

Le leggi si possono applicare una dopo l'altra, come i passaggi di un'espressione, anche a formule intere.

> **[ESEMPIO]** *La regola 1 senza implicazione*
> Per la legge dell'implicazione, con s ∧ b al posto di p e l al posto di q, la regola (s ∧ b) → l diventa ¬(s ∧ b) ∨ l. Per De Morgan, ¬(s ∧ b) diventa ¬s ∨ ¬b; e per l'associativa le parentesi non servono più: **¬s ∨ ¬b ∨ l**, cioè «non è sera, o fuori non è buio, o serve la luce». Dice la stessa cosa della regola ed esclude lo stesso, unico caso: è sera, è buio e la luce non serve.
> **[SCHEMA]** *Riscrivere la regola 1* · in una riga
> Blocco «(s ∧ b) → l» (sottotitolo «la regola») ⟶ freccia con sotto «implicazione» ⟶ blocco «¬(s ∧ b) ∨ l» ⟶ freccia con sotto «De Morgan» ⟶ blocco «¬s ∨ ¬b ∨ l» (sottotitolo «solo ¬ e ∨»).

Scritta così, solo con ¬ e ∨, la regola ha la forma che usa la **risoluzione**, il metodo con cui molti programmi ragionano in automatico: la incontreremo nel capitolo 8.

> **[RICORDA]**
> - La **tavola di verità** di una formula ne dà il valore in tutti i casi: **2ⁿ righe** per n variabili, ordinate partendo dal falso, e una colonna per ogni **sottoformula**, dall'interno verso l'esterno.
> - Una formula è una **tautologia** se è vera in ogni riga, una **contraddizione** se è falsa in ogni riga, **soddisfacibile** se è vera in almeno una riga. Una tautologia non esclude nessun caso, quindi non dice niente sul mondo.
> - Due formule sono **equivalenti** (≡) se hanno lo stesso valore in ogni caso, cioè la stessa colonna finale: dicono la stessa cosa in modi diversi. ≡ non è un connettivo: A ≡ B vuol dire che A ↔ B è una tautologia.
> - Le **leggi della logica** sono equivalenze fondamentali che valgono qualunque formula si metta al posto delle variabili e servono a riscrivere le formule; le più importanti sono quelle di **De Morgan**: ¬(p ∧ q) ≡ ¬p ∨ ¬q e ¬(p ∨ q) ≡ ¬p ∧ ¬q.

---

## 4. Implicazione e ragionamenti

*Gli schemi di ragionamento sempre validi, che si possono concatenare fino a una conclusione sicura, e quelli che sembrano validi ma non lo sono.*

### 4.1 Condizione necessaria e condizione sufficiente

Il regolamento della scuola è pieno di implicazioni: «se hai almeno 18 anni, puoi giustificarti da solo», «se superi il limite di assenze, non puoi essere scrutinato». Per leggerle bene servono due parole.

#### Che cosa basta e che cosa serve

> **[CONCETTO]** *Condizione sufficiente e condizione necessaria*
> In un'implicazione vera p → q, l'antecedente p è **condizione sufficiente** per q: la verità di p **garantisce** quella di q. Il conseguente q è **condizione necessaria** per p: se q è falsa, **p non può essere vera**.
>
> In altre parole: sufficiente vuol dire che **basta**: se c'è p, c'è anche q. Necessaria vuol dire che **serve**: senza q non può esserci p, ma q da sola non basta.

> **[SCHEMA]** *Roma e l'Italia*
> Una cartina dell'Italia con Roma evidenziata. Accanto due frasi: «Essere a Roma è **sufficiente** per essere in Italia» (se sei a Roma, sei per forza in Italia) e «Essere in Italia è **necessario** per essere a Roma» (non puoi essere a Roma senza essere in Italia, ma puoi essere in Italia senza essere a Roma, per esempio a Milano). In basso la formula: Roma → Italia.

#### Necessaria e sufficiente insieme

Quando una condizione è **sia necessaria sia sufficiente**, vale l'implicazione nei due sensi: è la **doppia implicazione** del capitolo 2, «se e solo se».

> **[ESEMPIO]** *Basta e serve*
> «Un numero è pari se e solo se è divisibile per 2.» Essere divisibile per 2 **basta** (ogni numero divisibile per 2 è pari) e **serve** (ogni numero pari è divisibile per 2).

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Per essere promossi serve la sufficienza in tutte le materie. Se ho la sufficienza in tutte, sono promosso per forza?»
> **Risposta:** no. La sufficienza in tutte le materie è una condizione **necessaria**, non sufficiente: serve anche, per esempio, aver frequentato abbastanza ore di lezione.

> **[ERRORE TIPICO]**
> ✗ «L'ossigeno è sufficiente per accendere un fuoco.»
> ✓ L'ossigeno è **necessario** (senza ossigeno il fuoco non si accende), ma non sufficiente: servono anche qualcosa che bruci e una fonte di calore.

### 4.2 Inversa, contraria e contronominale

Da un'implicazione si possono costruire altre tre frasi, che le somigliano ma non dicono la stessa cosa.

#### Tre frasi che somigliano a un'implicazione

> **[CONCETTO]** *Inversa, contraria, contronominale*
> Data un'implicazione p → q, si chiamano:
> - **inversa** l'implicazione **q → p**, che scambia antecedente e conseguente;
> - **contraria** l'implicazione **¬p → ¬q**, che li nega;
> - **contronominale** l'implicazione **¬q → ¬p**, che li scambia e li nega.
>
> In altre parole: sono tre modi di rimescolare le stesse due parti. Si somigliano tanto da sembrare la stessa frase, ma non lo sono.

#### Solo la contronominale

**Solo la contronominale è equivalente all'implicazione di partenza**: ha la stessa colonna nella tavola di verità. L'inversa e la contraria invece possono essere false anche quando l'originale è vera.

> **[SCHEMA]** *Il quadrato delle quattro frasi*
> Quattro riquadri disposti a quadrato, con l'esempio «Se un animale è un gatto, allora ha quattro zampe». In alto a sinistra l'originale p → q (vera, verde acqua); in alto a destra l'inversa «se ha quattro zampe, è un gatto» (falsa, rossa: un cane); in basso a sinistra la contraria «se non è un gatto, non ha quattro zampe» (falsa, rossa: un cane); in basso a destra la contronominale «se non ha quattro zampe, non è un gatto» (vera, verde acqua). Una freccia ≡ collega originale e contronominale. Sotto, la tavola con righe F F, F V, V F, V V e le colonne p → q (V, V, F, V) e ¬q → ¬p (V, V, F, V), uguali.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Chi ha la patente ha almeno 18 anni". Quindi chi non ha la patente ha meno di 18 anni?»
> **Risposta:** no: quella è la contraria e non vale (tanti maggiorenni non hanno la patente). Vale la contronominale: chi ha meno di 18 anni non ha la patente.

### 4.3 Le regole di inferenza

Nel capitolo 1 un argomento era valido quando è impossibile che le premesse siano vere e la conclusione falsa. Con le tavole di verità del capitolo 3 questa idea si può controllare caso per caso.

#### La conseguenza logica

> **[CONCETTO]** *Conseguenza logica*
> Una formula C è **conseguenza logica** di alcune formule, le premesse, se **in ogni riga** della tavola di verità in cui **le premesse sono tutte vere** è vera anche C.
>
> In altre parole: è la validità del capitolo 1, controllata con la tavola. Si guardano solo le righe in cui le premesse sono vere: se in nessuna di queste la conclusione è falsa, la conclusione segue dalle premesse e il ragionamento è valido.

> **[ESEMPIO]** *Il modus ponens con la tavola*
> Premesse p → q e p, conclusione q. Le due premesse sono vere insieme in una sola riga, quella con p vero e q vero, e lì anche q è vera. Quindi q è conseguenza logica di p → q e p: lo schema è valido, qualunque cosa ci sia al posto di p e di q.
> **[SCHEMA]** *Il modus ponens nella tavola*
> Tavola con le righe F F, F V, V F, V V e le colonne p, q, p → q. La quarta riga, l'unica in cui le premesse p → q e p sono vere tutte e due, è evidenziata in verde acqua; accanto la scritta «premesse vere → anche q è vera».

#### Gli stampi sempre validi

> **[CONCETTO]** *Regola di inferenza*
> Una **regola di inferenza** è uno **schema di argomento** in cui la conclusione è **conseguenza logica** delle premesse **qualunque formula si metta al posto delle lettere**.
>
> In altre parole: sono gli «stampi» validi del capitolo 1. Basta controllarli una volta con la tavola, e poi valgono per sempre, qualunque cosa ci sia al posto di p e di q. Sono gli strumenti con cui ragiona il programma che applica le regole di un sistema a regole (il *motore inferenziale*, come diremo nel capitolo 8).

Nella tabella il simbolo ∴ si legge «quindi».

| Regola | Schema | Esempio |
|---|---|---|
| ***modus ponens*** | p → q, p ∴ q | «Se è sera e fuori è buio serve la luce; è sera e fuori è buio; quindi serve la luce» |
| ***modus tollens*** | p → q, ¬q ∴ ¬p | «Se fosse entrato dalla porta, la serratura sarebbe rotta; la serratura è intatta; quindi non è entrato dalla porta» |
| **sillogismo ipotetico** | p → q, q → r ∴ p → r | «Se piove prendo l'ombrello; se prendo l'ombrello non mi bagno; quindi se piove non mi bagno» |
| **sillogismo disgiuntivo** | p ∨ q, ¬p ∴ q | «Il ladro è entrato dalla porta o dalla finestra; non dalla porta; quindi dalla finestra» |
| **introduzione della congiunzione** | p, q ∴ p ∧ q | «È sera; fuori è buio; quindi è sera e fuori è buio» |
| **eliminazione della congiunzione** | p ∧ q ∴ p | «È sera e fuori è buio; quindi è sera» |
| **introduzione della disgiunzione** | p ∴ p ∨ q | «Ho la tessera; quindi ho la tessera o un documento» |

Due di queste le abbiamo già viste all'opera. Il ***modus ponens*** **è proprio ciò che fa la casa smart quando una regola scatta**: c'è la regola, ci sono i fatti, e la casa ricava la conclusione. Il **sillogismo ipotetico** è il **ragionamento a catena** del capitolo 1: da «sera e buio → serve la luce» e «serve la luce e qualcuno in casa → accendi» si arriva dalla sera alle luci accese.

> **[SCHEMA]** *Le regole come stampi*
> Una scheda per ogni regola della tabella, nella forma del capitolo 1: premesse sopra, una riga, conclusione sotto, con il nome della regola in alto e l'esempio in italiano accanto.

### 4.4 La derivazione

Con la tavola la conseguenza logica si controlla in modo sicuro, ma **le righe sono 2ⁿ**: con molte variabili diventano troppe. C'è un'altra strada: invece di provare tutti i casi, si applicano le regole di inferenza una dopo l'altra.

#### Una catena di regole

> **[CONCETTO]** *Derivazione*
> Una **derivazione** (o **dimostrazione**) di una conclusione da certe premesse è una **sequenza finita di formule** in cui ognuna è **una premessa** oppure è **ottenuta dalle formule precedenti con una regola di inferenza**, e l'ultima è la conclusione.
>
> In altre parole: è una catena di passi, ciascuno giustificato da una regola. «Dimostrazione» è la parola dei matematici: un teorema si dimostra proprio così, un passo alla volta. **È così che ragiona un motore inferenziale**: non prova tutti i casi, applica regole.

> **[ANIMAZIONE]** *L'indagine del detective*
> **Fa capire:** che una derivazione è una catena di regole di inferenza, ognuna delle quali usa premesse o risultati già ottenuti, fino alla conclusione.
> **Scena iniziale (passo 0):** a sinistra il riquadro «Indizi (premesse)» con quattro schede: «1. porta ∨ finestra — entrato dalla porta o dalla finestra»; «2. porta → serratura rotta — se dalla porta, serratura rotta»; «3. ¬ serratura rotta — la serratura è intatta»; «4. finestra → impronte — se dalla finestra, impronte in giardino». A destra il riquadro vuoto «Derivazione». Descrizione: «Un furto: il detective ha quattro indizi. Ognuno è una proposizione, scritta anche in formula.»
> **Passo 1:** gli indizi 2 e 3 si colorano d'ambra; a destra compare «5. ¬ porta — *modus tollens* (2, 3)». Descrizione: «Dagli indizi 2 e 3: se fosse entrato dalla porta, la serratura sarebbe rotta; ma è intatta. Quindi non è entrato dalla porta.»
> **Passo 2:** si colorano l'indizio 1 e il passo 5; compare «6. finestra — sillogismo disgiuntivo (1, 5)». Descrizione: «Dagli indizi 1 e 5: o porta o finestra; non dalla porta. Quindi dalla finestra.»
> **Passo 3:** si colorano l'indizio 4 e il passo 6; compare «7. impronte in giardino — *modus ponens* (4, 6)». Descrizione: «Dagli indizi 4 e 6: se dalla finestra, ci sono impronte in giardino. Conclusione: cercate in giardino!»
> **Passo 4:** la conclusione 7 si illumina in verde acqua. Descrizione: «Ogni passo usa una regola di inferenza valida: la conclusione è conseguenza logica degli indizi. È così che ragiona un motore inferenziale.»

Ma non tutti i ragionamenti che sembrano una derivazione lo sono davvero.

### 4.5 Le fallacie

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima della spiegazione)
> «"Se piove, la strada è bagnata". La strada è bagnata: quindi piove?»
> **Risposta:** non necessariamente: può essere passata la macchina che lava le strade, o si è rotto un tubo. È un'affermazione del conseguente.

#### Ragionamenti che sembrano validi

> **[CONCETTO]** *Fallacia*
> Una **fallacia** è un **argomento non valido** che **ha l'apparenza di un argomento valido**. È **formale** se l'errore sta nella **forma**: lo schema non è valido, ma somiglia a una regola di inferenza. È **informale** se l'errore sta nel **contenuto**: le premesse sono false, non c'entrano con la conclusione o non bastano a sostenerla.
>
> In altre parole: una fallacia «suona» giusta, ed è per questo che inganna. Una fallacia formale si smonta con un controesempio che ha la stessa forma; una fallacia informale si smonta mostrando che cosa non regge nelle premesse.

#### Le fallacie formali

Le fallacie formali hanno la forma di una regola valida, ma «storta».

| Fallacia | Schema | Somiglia a | Esempio |
|---|---|---|---|
| **affermazione del conseguente** | p → q, q ∴ p | il *modus ponens*, ma parte dal conseguente | «Se piove la strada è bagnata; la strada è bagnata; quindi piove» |
| **negazione dell'antecedente** | p → q, ¬p ∴ ¬q | il *modus tollens*, ma nega l'antecedente | «Se studi passi la verifica; non hai studiato; quindi non la passi» (magari la passi lo stesso) |
| **affermazione di un disgiunto** | p ∨ q, p ∴ ¬q | il sillogismo disgiuntivo, ma legge l'OR come uno XOR (capitolo 2) | «Per entrare serve la tessera o un documento; ho la tessera; quindi non ho un documento» |

L'affermazione del conseguente è lo stampo non valido del capitolo 1 (Fido ha quattro zampe, quindi è un gatto): ora ha un nome.

> **[CONCETTO]** *Controesempio*
> Un **controesempio** a un argomento è un **caso** in cui **le premesse sono tutte vere** e **la conclusione è falsa**. Ne basta **uno** per dimostrare che l'argomento non è valido.
>
> In altre parole: nella tavola di verità un controesempio è una riga con le premesse vere e la conclusione falsa. Se uno schema ha anche una sola riga così, non è una regola di inferenza.

> **[ESEMPIO]** *La riga che smonta l'affermazione del conseguente*
> Premesse p → q e q, conclusione p. Nella riga con p falso e q vero le premesse sono vere (p → q è vera a vuoto) e la conclusione p è falsa: è un controesempio. A parole: non piove, ma la strada è bagnata perché è passata la macchina che lava le strade.
> **[SCHEMA]** *La riga del controesempio*
> Tavola con le righe F F, F V, V F, V V e le colonne p, q, p → q. La seconda riga (p falso, q vero) è evidenziata in rosso: le premesse p → q e q sono vere, la conclusione p è falsa; accanto la scritta «controesempio».

#### Le fallacie informali

Le fallacie della vita di tutti i giorni hanno spesso una forma che sembra a posto: a non reggere è il contenuto.

| Fallacia | Esempio | Perché non regge |
|---|---|---|
| **falso dilemma** | «O sei con me o sei contro di me» | presenta come uno XOR due sole possibilità, quando ce ne sono altre |
| **generalizzazione affrettata** | «Due ragazzi dell'altra classe copiano, quindi copiano tutti» | è un'induzione (paragrafo 4.6) fatta con pochissimi esempi |
| ***post hoc*** (falsa causa) | «Da quando ho il braccialetto portafortuna prendo voti migliori» | scambia la correlazione per una causa: che due cose capitino insieme non vuol dire che una causi l'altra |
| ***ad hominem*** | «Cosa ne sai tu di matematica, che hai 5?» | attacca la persona invece dell'argomento |
| **uomo di paglia** | «Vuoi meno compiti? Allora vuoi che non si studi più niente» | deforma la tesi dell'altro per attaccarla meglio |
| **appello alla maggioranza e all'autorità** | «Lo fanno tutti», «l'ha detto un influencer» | che molti lo facciano, o che lo dica qualcuno di famoso, non lo rende vero |

Il *post hoc* riguarda anche l'IA: **un modello che impara dai dati trova correlazioni, non cause**.

> **[WIDGET]** *Prova tu: valido o fallacia?*
> Una serie di carte con un ragionamento ciascuna, prese dalla scuola, dalla pubblicità e dai social. Per ogni carta lo studente sceglie «valido» o «fallacia»; al clic compare il nome della regola o della fallacia e, per le fallacie, un controesempio. Carte: un *modus ponens*, un *modus tollens*, un sillogismo disgiuntivo, un'affermazione del conseguente, una negazione dell'antecedente, un'affermazione di un disgiunto, un falso dilemma, una generalizzazione affrettata, un *post hoc*, un *ad hominem*.

> **[ERRORE TIPICO]**
> ✗ «Tutti i campioni bevono questa bibita: se la bevo divento un campione.»
> ✓ È un'**affermazione del conseguente** («campione → beve la bibita; bevo la bibita; quindi sono un campione») e insieme una **falsa causa**: la pubblicità fa passare per una causa del successo una cosa che, al massimo, lo accompagna.

### 4.6 Deduzione, induzione e abduzione

Non tutti i ragionamenti che facciamo sono deduzioni, e alcuni usano proprio la forma di una fallacia.

#### Tre tipi di inferenza

> **[CONCETTO]** *Deduzione, induzione e abduzione*
> Deduzione, induzione e abduzione sono tre tipi di **inferenza**:
> - nella **deduzione** la conclusione è **conseguenza logica** delle premesse: se le premesse sono vere, è **certa**;
> - l'**induzione** ricava una **regola generale** da **casi osservati**;
> - l'**abduzione** ricava, da una regola e da un fatto osservato, l'**ipotesi che meglio spiega** il fatto.
>
> Le conclusioni dell'induzione e dell'abduzione sono solo **probabili**: un caso nuovo può smentirle.
>
> In altre parole: la deduzione di solito va da una regola generale a un caso particolare, ed è quella di cui abbiamo parlato finora. L'induzione fa il cammino opposto, dai casi alla regola. L'abduzione è il ragionamento del medico e del detective: cerca la spiegazione più probabile di ciò che vede.

> **[ANIMAZIONE]** *I fagioli di Peirce*
> **Fa capire:** che deduzione, induzione e abduzione usano gli stessi tre elementi (regola, caso, risultato), ma partono da due diversi e ricavano il terzo.
> **Scena iniziale (passo 0):** un sacco di fagioli e una manciata di fagioli bianchi sul tavolo. Tre schede vuote: «Regola», «Caso», «Risultato». Descrizione: «Un sacco, una manciata di fagioli: tre ragionamenti diversi con gli stessi elementi.»
> **Passo 1 (deduzione):** le schede «Regola: tutti i fagioli di questo sacco sono bianchi» e «Caso: questi fagioli vengono da questo sacco» si riempiono; una freccia porta a «Risultato: questi fagioli sono bianchi», con l'etichetta «certo». Descrizione: «Deduzione: dalla regola e dal caso ricavo il risultato. È certo.»
> **Passo 2 (induzione):** si riempiono «Caso» e «Risultato» (prendo dal sacco una manciata: sono tutti bianchi); la freccia porta a «Regola: tutti i fagioli del sacco sono bianchi», con l'etichetta «probabile». Descrizione: «Induzione: da tanti casi ricavo una regola generale. È solo probabile: in fondo al sacco potrebbe esserci un fagiolo nero.»
> **Passo 3 (abduzione):** si riempiono «Regola» e «Risultato» (trovo dei fagioli bianchi vicino al sacco); la freccia porta a «Caso: questi fagioli vengono da quel sacco», con l'etichetta «probabile». Descrizione: «Abduzione: dalla regola e dal risultato immagino la spiegazione più probabile. Ma potrebbero venire da un altro sacco.»

> **[NELLA STORIA]** *Peirce e i fagioli*
> Il filosofo e logico americano Charles S. Peirce (1839–1914) fu il primo a distinguere con chiarezza i tre tipi di ragionamento, in un articolo del 1878 in cui usava proprio l'esempio del sacco di fagioli.
> **[FOTO]** *Charles S. Peirce* · di riconoscimento
> ![Charles S. Peirce](https://upload.wikimedia.org/wikipedia/commons/5/58/Charles_Sanders_Peirce.jpg)
> Fonte: commons:Charles Sanders Peirce.jpg

#### Il limite dell'induzione

Il limite dell'induzione lo racconta una storia famosa: il **tacchino induttivista**.

> **[ANIMAZIONE]** *Il tacchino induttivista*
> **Fa capire:** che l'induzione, anche con tantissimi esempi, non dà mai una certezza.
> **Scena iniziale (passo 0):** un tacchino nel recinto di una fattoria e, accanto, un calendario e una barra vuota «quanto è sicuro il tacchino». Descrizione: «Un tacchino arriva in una fattoria e osserva quello che succede.»
> **Passo 1:** sul calendario «giorno 1»; alle 9 arriva il contadino con il cibo; la barra sale appena. Descrizione: «Il primo giorno, alle 9, gli portano da mangiare. Il tacchino prende nota.»
> **Passo 2:** il calendario scorre: giorno 2, 10, 50; una volta piove, una volta c'è il sole, una volta è domenica, e il cibo arriva sempre alle 9; la barra sale. Descrizione: «Il cibo arriva alle 9 con la pioggia e con il sole, di lunedì e di domenica. Il tacchino raccoglie sempre più osservazioni.»
> **Passo 3:** giorno 300; sopra il tacchino compare il fumetto «Ogni giorno alle 9 mi danno da mangiare»; la barra è quasi piena. Descrizione: «Dopo tante osservazioni, il tacchino ricava una regola generale. Ne è sicurissimo.»
> **Passo 4:** sul calendario «24 dicembre»; sono le 9, ma il cibo non arriva; la barra crolla; in un riquadro a lato, una tavola apparecchiata per il pranzo di Natale. Descrizione: «La vigilia di Natale il cibo non arriva: il tacchino finisce sulla tavola di Natale. Nessun numero di osservazioni rende certa una regola ricavata per induzione.»

> **[NELLA STORIA]** *Da un pollo a un tacchino*
> L'esempio nasce da Bertrand Russell, che nel 1912 parlava di un pollo nutrito ogni giorno, fino al giorno in cui il fattore gli tira il collo. Il filosofo Alan Chalmers lo trasformò nel «tacchino induttivista» nel suo libro *Che cos'è questa scienza?* (1976), dedicato a come funziona il metodo scientifico.
> **[FOTO]** *Alan Chalmers* · di riconoscimento
> ![Alan Chalmers](https://d3f44jafdqsrtg.cloudfront.net/authors/author-1135/_1600x1600_crop_center-center_none/Chalmers-pic.jpg)
> Fonte: https://www.uqp.com.au/books/what-is-this-thing-called-science

#### I tre ragionamenti a confronto

| | Deduzione | Induzione | Abduzione |
|---|---|---|---|
| Parte da | una regola e un caso | tanti casi osservati | una regola e un fatto osservato |
| Arriva a | un risultato | una regola generale | la spiegazione più probabile |
| La conclusione è | certa | probabile | probabile |
| Esempio | «Tutti gli abbonati entrano gratis; Anna è abbonata; quindi Anna entra gratis» | il tacchino | il medico: «febbre e mal di gola: probabilmente è influenza» |
| Nell'IA | l'IA simbolica, che applica regole | l'apprendimento automatico, che ricava regole dagli esempi | i sistemi di diagnosi |

L'abduzione ha la forma di un'**affermazione del conseguente** (paragrafo 4.5): «chi ha l'influenza ha la febbre; ho la febbre; quindi ho l'influenza». Non è valida, perché la febbre può avere tante altre cause, ma **usata con prudenza** è il modo in cui medici e detective scelgono l'ipotesi da verificare.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Il medico vede febbre e mal di gola e dice "è influenza": ha fatto una deduzione?»
> **Risposta:** no, un'abduzione: ha scelto la spiegazione più probabile, che potrebbe essere sbagliata. Per questo a volte servono altri esami.

> **[ERRORE TIPICO]**
> ✗ «Il tacchino aveva visto il cibo arrivare per 300 giorni di fila: la sua regola era sicura.»
> ✓ Era un'**induzione**, quindi solo **probabile**: per quanti siano i casi osservati, il caso successivo può smentire la regola.

> **[RICORDA]**
> - In **p → q**, p è condizione **sufficiente** per q (basta) e q è condizione **necessaria** per p (serve); se valgono entrambe, è un «se e solo se».
> - Da p → q si ricavano inversa (q → p), contraria (¬p → ¬q) e contronominale (¬q → ¬p): **solo la contronominale è equivalente** all'originale.
> - Una conclusione è **conseguenza logica** delle premesse se è vera in ogni riga in cui lo sono tutte le premesse. Una **regola di inferenza** (*modus ponens*, *modus tollens*, sillogismi…) è uno schema in cui la conclusione è sempre conseguenza logica delle premesse.
> - Una **derivazione** (o dimostrazione) è una sequenza di formule in cui ognuna è una premessa o segue dalle precedenti con una regola di inferenza: è così che ragiona un motore inferenziale, senza provare tutte le 2ⁿ righe.
> - Una **fallacia** è un argomento non valido che sembra valido: **formale** se sbaglia la forma (affermazione del conseguente, negazione dell'antecedente…), **informale** se sbaglia il contenuto (falso dilemma, falsa causa…). Un **controesempio**, un caso con premesse vere e conclusione falsa, basta a dimostrare che un argomento non è valido.
> - La **deduzione** è certa; l'**induzione** (dai casi alla regola) e l'**abduzione** (la spiegazione più probabile) danno conclusioni solo probabili.

---

## 5. La logica dei predicati

*Aprire le proposizioni per vedere gli oggetti di cui parlano, le loro proprietà e le loro relazioni: il linguaggio delle basi di conoscenza.*

### 5.1 Quando le proposizioni non bastano

«Tutti gli abbonati entrano gratis. Anna è abbonata. Quindi Anna entra gratis.» Il ragionamento è ovviamente giusto. Proviamo però a scriverlo con la logica proposizionale: le tre frasi sono tre proposizioni atomiche diverse, p, q e r, e il ragionamento diventa «p, q, quindi r». **Non è valido**: niente collega r a p e q, e nella tavola c'è una riga in cui p e q sono vere e r è falsa, un controesempio.

Il problema è quello visto nel capitolo 2: **la logica proposizionale tratta ogni frase come un blocco chiuso**. Non vede gli **oggetti** di cui si parla (Anna), le loro **proprietà** e **relazioni** (essere abbonata, entrare gratis), né le parole **«tutti» e «qualcuno»**, che parlano di molti oggetti in una volta.

> **[ANIMAZIONE]** *Aprire i blocchi*
> **Fa capire:** che la logica proposizionale non vede ciò che le frasi hanno in comune, e che la logica dei predicati lo rende visibile.
> **Scena iniziale (passo 0):** tre frasi in colonna, nella forma premesse–riga–conclusione: «Tutti gli abbonati entrano gratis», «Anna è abbonata», «Anna entra gratis». Descrizione: «Un ragionamento chiaramente giusto.»
> **Passo 1:** ogni frase si chiude in un blocco grigio con sopra una lettera: p, q, r; i tre blocchi non si toccano. Descrizione: «Per la logica proposizionale sono tre blocchi chiusi: p, q, r. Niente li collega, e il ragionamento non risulta valido.»
> **Passo 2:** i blocchi q e r si aprono e diventano Abbonato(anna) ed EntraGratis(anna); «anna» si evidenzia in verde acqua nei due blocchi. Descrizione: «Apriamo i blocchi: dentro c'è un oggetto, Anna, che compare in entrambe le frasi.»
> **Passo 3:** anche il blocco p si apre: «per ogni x, Abbonato(x) → EntraGratis(x)»; Abbonato ed EntraGratis si evidenziano in ambra in tutte e tre le righe. Descrizione: «E la prima frase dice che chiunque abbia la proprietà "abbonato" ha anche la proprietà "entra gratis". Ora i pezzi in comune si vedono, e il ragionamento si può dimostrare.»

#### Che cos'è la logica dei predicati

> **[CONCETTO]** *Logica dei predicati*
> La **logica dei predicati** (o **logica del primo ordine**) è la parte della logica classica che **analizza la struttura interna delle proposizioni**: vi distingue gli **oggetti** di cui si parla, le loro **proprietà** e le **relazioni** tra loro, e con i **quantificatori** («per ogni», «esiste», capitolo 6) parla di molti oggetti in una volta.
>
> In altre parole: dove la logica proposizionale vede un blocco chiuso, q, la logica dei predicati vede Abbonato(anna): un oggetto e una sua proprietà. Comprende tutta la logica proposizionale, perché i connettivi restano gli stessi, e in più guarda dentro le frasi. Si dice «del primo ordine» perché i suoi quantificatori parlano soltanto di **oggetti**: si può dire «per ogni persona», non «per ogni proprietà». Una logica che permette anche questo si dice **del secondo ordine**.

Lo stesso problema c'è nella casa smart: per dire chi è in casa servirebbe una proposizione per ogni persona, «Marco è in casa», «Anna è in casa», «Luca è in casa»…, e una regola diversa per ciascuna. Con la logica dei predicati basta scrivere InCasa(x) e **una sola regola vale per tutti**. Per questo **le basi di conoscenza si scrivono con la logica dei predicati**.

### 5.2 Il linguaggio dei predicati

Per parlare di oggetti servono simboli nuovi, accanto ai connettivi che già conosciamo.

#### Dominio, costanti, variabili, predicati

> **[CONCETTO]** *I simboli della logica dei predicati*
> Nella logica dei predicati:
> - il **dominio** è l'**insieme non vuoto** degli oggetti di cui parlano le formule;
> - una **costante** è un simbolo che indica **un oggetto determinato** del dominio;
> - una **variabile** è un simbolo che può indicare **un oggetto qualsiasi** del dominio;
> - un **predicato** è un simbolo che, applicato a un numero fissato di argomenti, forma una frase vera o falsa: con un argomento esprime una **proprietà**, con più argomenti una **relazione**.
>
> In altre parole: il dominio può essere l'insieme degli studenti della classe, delle città d'Italia o dei numeri naturali. Le costanti sono i nomi (anna, roma, 7) e si scrivono con la minuscola; le variabili (x, y, z) stanno al posto di un oggetto qualsiasi, come la x in algebra; i predicati si scrivono con la maiuscola: Abbonato(anna), Genitore(anna, marco).

#### La formula atomica

> **[CONCETTO]** *Formula atomica e arità*
> Una **formula atomica** è un **predicato** seguito, tra parentesi, da **tanti argomenti quanti ne richiede**. Il numero di argomenti di un predicato è la sua **arità**.
>
> In altre parole: Genitore(anna, marco) è una formula atomica. È il «mattone» della logica dei predicati, come la proposizione atomica lo era della logica proposizionale. Genitore ha arità 2, come i connettivi binari del capitolo 2.

> **[SCHEMA]** *Anatomia di una formula atomica*
> La formula Genitore(anna, marco) in grande. Sopra «Genitore» l'etichetta «predicato» (ambra); sopra «anna» e «marco» l'etichetta «argomenti» (verde acqua), con i numeri 1 e 2; sotto, «arità 2». Sotto ancora, la lettura in italiano: «Anna è genitore di Marco».

| Arità | Esempio | Che cosa dice |
|---|---|---|
| 1 (proprietà) | Abbonato(anna) | Anna è abbonata |
| 2 (relazione) | Genitore(anna, marco) | Anna è genitore di Marco |
| 3 (relazione) | Tra(firenze, bologna, roma) | Firenze sta tra Bologna e Roma |

**L'ordine degli argomenti conta**: Genitore(anna, marco) e Genitore(marco, anna) dicono cose diverse. Chi scrive una base di conoscenza deve decidere un ordine e usarlo sempre.

Le convenzioni di scrittura (maiuscole per i predicati, minuscole per le costanti) sono quelle dei libri di logica; in DLV, nel capitolo 9, saranno un po' diverse.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Segue(luca, giulia): vuol dire anche che Giulia segue Luca?»
> **Risposta:** no. Dice che Luca segue Giulia (per esempio su Instagram); Giulia può non seguire Luca. L'ordine degli argomenti cambia il significato.

> **[ERRORE TIPICO]**
> ✗ «Genitore(anna, marco) e Genitore(marco, anna) sono la stessa cosa.»
> ✓ **L'ordine degli argomenti conta**: la prima dice che Anna è genitore di Marco, la seconda che Marco è genitore di Anna.

> **[NELLA STORIA]** *Frege, Peano e la nascita della logica moderna*
> Il matematico tedesco Gottlob Frege (1848–1925), nella sua *Ideografia* (1879), inventò la logica dei predicati e i quantificatori, «tutti» e «qualcuno» scritti con simboli: è considerato il fondatore della logica moderna. Negli stessi anni il matematico italiano Giuseppe Peano (1858–1932), professore a Torino, cercava di scrivere tutta la matematica con simboli precisi, e inventò segni che usiamo ancora oggi, come ∈ («appartiene a») ed ∃ («esiste»). Bertrand Russell, che abbiamo incontrato con il paradosso del barbiere, partì dai loro lavori.
> **[FOTO]** *Gottlob Frege* · di riconoscimento
> ![Gottlob Frege](https://upload.wikimedia.org/wikipedia/commons/9/99/Young_frege.jpg)
> Fonte: commons:Young frege.jpg
> **[FOTO]** *Giuseppe Peano* · di riconoscimento
> ![Giuseppe Peano](https://upload.wikimedia.org/wikipedia/commons/3/3a/Giuseppe_Peano.jpg)
> Fonte: commons:Giuseppe Peano.jpg

### 5.3 Le proprietà delle relazioni

Alcune relazioni hanno proprietà che permettono di **ricavare fatti nuovi senza scriverli**.

#### Riflessiva, simmetrica, transitiva

> **[CONCETTO]** *Relazione riflessiva, simmetrica, transitiva*
> Una relazione R tra gli oggetti di un dominio è:
> - **riflessiva** se **R(x, x)** vale per ogni oggetto x del dominio;
> - **simmetrica** se, per ogni x e y, **da R(x, y) segue R(y, x)**;
> - **transitiva** se, per ogni x, y e z, **da R(x, y) e R(y, z) segue R(x, z)**.
>
> In altre parole: riflessiva vuol dire che ogni oggetto è in relazione con sé stesso; simmetrica, che la relazione vale nei due versi; transitiva, che si può «saltare» un passaggio.

> **[ESEMPIO]** *Tre relazioni*
> - «È nella stessa classe di» è riflessiva (ognuno è nella stessa classe di sé stesso), simmetrica (se Anna è nella stessa classe di Bea, Bea è nella stessa classe di Anna) e transitiva.
> - «Segue su Instagram» non è simmetrica: Luca può seguire Giulia senza che Giulia segua lui.
> - «È più alto di» è transitiva (se Anna è più alta di Bea e Bea di Carla, Anna è più alta di Carla), ma non è né riflessiva né simmetrica.

Se un sistema sa che una relazione è transitiva, da pochi fatti ne ricava molti altri. È così che nel capitolo 9, in DLV, una sola regola ricaverà tutta la **catena alimentare** di uno zoo dai soli fatti «chi mangia chi».

> **[WIDGET]** *Prova tu: che proprietà ha?*
> Quattro persone (Anna, Bea, Carla, Dario) disegnate in cerchio. Un menu per scegliere la relazione: «segue su Instagram», «è nella stessa classe di», «è più alto di», «è genitore di». Scelta la relazione, il widget disegna le frecce tra le persone (anche le frecce da una persona a sé stessa) e accende tre spie, «riflessiva», «simmetrica», «transitiva», verdi se la proprietà vale e rosse se non vale, con la coppia di frecce che lo dimostra evidenziata.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Anna è amica di Bea e Bea è amica di Carla: allora Anna è amica di Carla?»
> **Risposta:** non per forza: l'amicizia non è transitiva (Anna e Carla potrebbero non conoscersi). «Più alto di», invece, è transitiva.

### 5.4 Formule aperte e insiemi di verità

«x è maggiore di 3», o Abbonato(x), non è una proposizione: finché non sappiamo chi è x, non è né vera né falsa.

#### La formula aperta

> **[CONCETTO]** *Formula aperta*
> Una **formula aperta** è una formula in cui compare almeno una **variabile non legata** da «per ogni» o da «esiste» (una variabile *libera*, come diremo nel capitolo 6). **Non è una proposizione**, ma **lo diventa** quando al posto di ogni variabile si mette un oggetto del dominio.
>
> In altre parole: «x è maggiore di 3» è come una frase con un buco. Riempito il buco, si può dire se è vera: «7 è maggiore di 3» è vera, «2 è maggiore di 3» è falsa.
> **[SCHEMA]** *Dalla formula aperta alla proposizione* · in una riga
> Blocco «x è maggiore di 3» (sottotitolo «formula aperta») ⟶ freccia con sotto «x = 7» ⟶ blocco «7 è maggiore di 3» (sottotitolo «proposizione: vera»).

#### L'insieme di verità

> **[CONCETTO]** *Insieme di verità*
> L'**insieme di verità** di una formula aperta P(x) è il **sottoinsieme del dominio** formato dagli oggetti che, messi al posto di x, **rendono vera** la formula.
>
> In altre parole: se il dominio sono i numeri da 1 a 10, l'insieme di verità di «x è maggiore di 3» è {4, 5, 6, 7, 8, 9, 10}.

#### I connettivi come operazioni tra insiemi

Grazie agli insiemi di verità, **i connettivi diventano operazioni tra insiemi**, e si possono vedere con i diagrammi di Venn:

| Connettivo | Operazione tra insiemi | Nel diagramma |
|---|---|---|
| P(x) ∧ Q(x) | intersezione P ∩ Q | la parte comune ai due cerchi |
| P(x) ∨ Q(x) | unione P ∪ Q | tutto ciò che sta in almeno un cerchio |
| ¬P(x) | complementare | tutto ciò che sta fuori dal cerchio P |
| P(x) ⊕ Q(x) | differenza simmetrica | i due cerchi senza la parte comune |
| P(x) → Q(x) vera per ogni x | inclusione P ⊆ Q | il cerchio P sta dentro il cerchio Q |

L'ultima riga è Roma e l'Italia del capitolo 4: «se sei a Roma sei in Italia» vale per tutti perché Roma sta dentro l'Italia.

> **[ANIMAZIONE]** *La classe e gli insiemi*
> **Fa capire:** che una formula aperta ha un insieme di verità e che i connettivi corrispondono a intersezione, unione, complementare e differenza simmetrica.
> **Scena iniziale (passo 0):** un rettangolo «Dominio: la classe» con dodici studenti disegnati come piccole persone; due cerchi che si sovrappongono, «O = porta gli occhiali» (viola) e «C = gioca a calcio» (verde acqua); alcuni studenti in O, alcuni in C, due nell'intersezione, alcuni fuori da tutti e due. Descrizione: «Il dominio è la classe. Ogni studente rende vera o falsa la formula aperta "x porta gli occhiali", O(x), e "x gioca a calcio", C(x).»
> **Passo 1:** si accendono (ambra) gli studenti in O, gli altri si sbiadiscono. Descrizione: «Insieme di verità di O(x): gli studenti con gli occhiali.»
> **Passo 2:** si accendono quelli in C. Descrizione: «Insieme di verità di C(x): chi gioca a calcio.»
> **Passo 3:** si accendono solo i due nell'intersezione. Descrizione: «O(x) ∧ C(x): occhiali e calcio insieme. È l'intersezione dei due insiemi.»
> **Passo 4:** si accendono tutti quelli in almeno un cerchio. Descrizione: «O(x) ∨ C(x): almeno una delle due. È l'unione.»
> **Passo 5:** si accendono tutti quelli fuori da O. Descrizione: «¬O(x): chi non porta gli occhiali. È il complementare, tutto ciò che sta fuori dal cerchio O.»
> **Passo 6:** si accendono quelli in un solo cerchio. Descrizione: «O(x) ⊕ C(x): una sola delle due. È la differenza simmetrica: l'unione senza l'intersezione.»
> **Passo 7:** si accendono solo i due studenti fuori da entrambi i cerchi; in alto compare ¬(O ∨ C) ≡ ¬O ∧ ¬C. Descrizione: «De Morgan con gli insiemi: chi non è in nessuno dei due cerchi è chi non porta gli occhiali e non gioca a calcio.»

> **[ERRORE TIPICO]**
> ✗ «"x è maggiore di 3" è falsa.»
> ✓ Non è né vera né falsa: è una **formula aperta**, non una proposizione. Diventa vera o falsa solo quando al posto di x si mette un numero.

### 5.5 Interpretazioni e mondi

Il valore di verità di una formula **dipende dal mondo di cui si parla**: dal dominio e dal significato che diamo a costanti e predicati.

#### L'interpretazione

> **[CONCETTO]** *Interpretazione*
> Un'**interpretazione** è la scelta di un **dominio** e di un **significato** per i simboli: a ogni costante si assegna un **oggetto** del dominio, a ogni predicato la **proprietà** o la **relazione** che esprime.
>
> In altre parole: è decidere di quale mondo si parla. **La stessa formula può essere vera in un'interpretazione e falsa in un'altra**: InCasa(marco) è vera stasera e falsa domattina. Nella logica proposizionale un'interpretazione era più semplice: una riga della tavola di verità, cioè un valore di verità per ogni variabile.

Una base di conoscenza è proprio la **descrizione di un mondo**: un elenco di formule vere in quel mondo. Il sistema ragiona su quella descrizione, non sul mondo reale: se la descrizione è sbagliata o incompleta, anche le conclusioni lo saranno.

#### Il mondo dei blocchi

Per allenarsi a leggere le formule in un mondo si usa spesso il **mondo dei blocchi**: un piccolo mondo di forme geometriche disposte su una scacchiera, su cui si scrivono formule come Cubo(a) o ASinistraDi(a, b). È il mondo di un programma didattico molto usato per insegnare la logica, *Tarski's World*, e lo ritroveremo nel capitolo 8 con SHRDLU, uno dei primi programmi di IA.

> **[FOTO]** *Tarski's World* · da guardare nei dettagli
> Didascalia: a sinistra il mondo dei blocchi sulla scacchiera, a destra l'elenco delle formule; il programma dice se ciascuna è vera o falsa in quel mondo.
> ![Tarski's World](https://www.gradegrinder.net/images/static-page-img/Tarskis-main-win7.png)
> Fonte: https://www.gradegrinder.net/Support/documentation.html

> **[WIDGET]** *Prova tu: il mondo dei blocchi*
> Due mondi affiancati, ciascuno con alcune forme su una scacchiera 4 × 4 (cubi, piramidi e sfere, grandi e piccole, con un nome: a, b, c, d) disposte in modo diverso. Sotto, un elenco di formule (Cubo(a), Grande(b), ASinistraDi(a, b), Piramide(c) ∧ Piccola(c), ¬Sfera(d), ASinistraDi(c, d) ∨ Cubo(d)); per ogni formula lo studente sceglie V o F in ciascun mondo e al clic il widget mostra la risposta, evidenziando gli oggetti coinvolti.

> **[RICORDA]**
> - La logica proposizionale tratta le frasi come blocchi chiusi: non vede **oggetti**, **proprietà**, **relazioni** né le parole «tutti» e «qualcuno». La **logica dei predicati** (o del primo ordine) analizza l'interno delle proposizioni, ed è il linguaggio delle basi di conoscenza.
> - Il **dominio** è l'insieme degli oggetti di cui si parla; le **costanti** indicano oggetti precisi, le **variabili** oggetti qualsiasi, i **predicati** esprimono proprietà o relazioni. Una **formula atomica** è un predicato con i suoi argomenti; l'**arità** è il numero di argomenti, e il loro **ordine conta**.
> - Una relazione può essere **riflessiva**, **simmetrica** o **transitiva**; conoscere queste proprietà permette di ricavare fatti nuovi.
> - Una **formula aperta** diventa una proposizione quando le variabili prendono un valore; gli oggetti che la rendono vera formano il suo **insieme di verità**. AND, OR, NOT e XOR diventano intersezione, unione, complementare e differenza simmetrica.
> - Il valore di una formula dipende dall'**interpretazione**, cioè dal mondo di cui si parla; una base di conoscenza è la descrizione di un mondo.

---

## 6. I quantificatori

*«Tutti» e «qualcuno» in formula: scrivere regole che valgono per molti oggetti, tradurle senza errori e usarle per ragionare.*

### 6.1 Tutti e qualcuno: ∀ ed ∃

Il regolamento d'istituto è pieno di frasi che parlano di molti oggetti insieme: «**tutti** gli studenti devono avere la giustificazione», «**qualcuno** ha dimenticato il libretto», «**nessuno** può uscire durante la verifica». Per scriverle servono i **quantificatori**.

#### I due quantificatori

> **[CONCETTO]** *Quantificatore universale e quantificatore esistenziale*
> Il **quantificatore universale ∀** e il **quantificatore esistenziale ∃** sono simboli che, messi davanti a una variabile x e a una formula, ne formano una nuova:
> - **∀x P(x)** è vera se P(x) è vera **per ogni oggetto del dominio** messo al posto di x;
> - **∃x P(x)** è vera se P(x) è vera **per almeno un oggetto** del dominio.
>
> In altre parole: ∀ si legge «per ogni», ∃ «esiste almeno un». ∀x Giustificato(x) si legge «per ogni x, x è giustificato»; ∃x Giustificato(x) si legge «esiste almeno un x tale che x è giustificato». ∀ è una A rovesciata, da *All* («tutti»); ∃ è una E rovesciata, da *Exists* («esiste»), introdotta da Peano.

#### Un controesempio, un esempio

Ne segue una differenza importante per controllarle: per rendere **falsa** una frase con ∀ **basta un controesempio**, uno studente senza giustificazione; per rendere **vera** una frase con ∃ **basta un esempio**, uno studente giustificato.

> **[ANIMAZIONE]** *Il controllore*
> **Fa capire:** come si verifica una frase con ∀ e una con ∃, e perché per la prima basta un controesempio e per la seconda basta un esempio.
> **Scena iniziale (passo 0):** una fila di sei studenti (persone con volto minimo); alcuni hanno in mano un foglio giustificazione, il terzo e il quinto no. A sinistra il controllore con un registro. In alto la frase «∀x Giustificato(x): tutti hanno la giustificazione». Descrizione: «Il controllore deve verificare se tutti hanno la giustificazione.»
> **Passo 1:** il controllore passa il primo e il secondo studente: due spunte verdi. Descrizione: «Il primo ce l'ha, il secondo anche: finora la frase regge.»
> **Passo 2:** al terzo studente, senza foglio, compare una croce rossa e il controllore si ferma; la frase in alto diventa rossa, «falsa». Descrizione: «Il terzo non ce l'ha: basta un controesempio, la frase è falsa. Non serve controllare gli altri.»
> **Passo 3:** si torna all'inizio; la frase in alto diventa «∃x Giustificato(x): qualcuno ha la giustificazione». Descrizione: «Ora la domanda è un'altra: qualcuno ha la giustificazione?»
> **Passo 4:** al primo studente spunta verde, il controllore si ferma; la frase diventa verde, «vera». Descrizione: «Il primo ce l'ha: basta un esempio, la frase è vera.»

In un dominio finito, **∀ è come un grande AND** e **∃ è come un grande OR**: «tutti hanno la giustificazione» vuol dire «Anna ce l'ha **e** Bea ce l'ha **e** Carla ce l'ha…»; «qualcuno ce l'ha» vuol dire «Anna **o** Bea **o** Carla…».

#### Variabili vincolate e libere

> **[CONCETTO]** *Variabile vincolata e libera, formula chiusa*
> Il **campo d'azione** di un quantificatore è la formula a cui si applica, e si indica con le parentesi. Una variabile è **vincolata** se compare nel campo d'azione di un quantificatore sulla stessa variabile, **libera** altrimenti. Una formula **senza variabili libere** si dice **chiusa**.
>
> In altre parole: in ∀x Giustificato(x) la x è vincolata, perché il quantificatore dice di quali oggetti si parla; in Giustificato(x) da sola è libera, e la formula è una formula aperta (capitolo 5). Una formula chiusa, come ∀x Giustificato(x) o Giustificato(anna), è una **proposizione**: in un'interpretazione è vera o falsa.

### 6.2 Tradurre con i quantificatori

Quasi tutte le frasi con «tutti», «nessuno», «qualcuno» seguono uno di quattro schemi, che risalgono ad Aristotele.

#### Le forme categoriche

> **[CONCETTO]** *Forme categoriche*
> Le **forme categoriche** sono le quattro forme di proposizione che collegano **due classi** con un quantificatore: **universali** («tutti», «nessuno») o **particolari** («qualche»), **affermative** o **negative**. Si indicano con le lettere A, E, I, O.
>
> In altre parole: «tutti gli studenti sono promossi» è universale e affermativa, «qualche studente non è promosso» è particolare e negativa. Ogni forma ha la sua formula.

| Forma | Frase | Formula | Nel diagramma |
|---|---|---|---|
| A (universale affermativa) | «Tutti gli studenti sono promossi» | ∀x(Studente(x) → Promosso(x)) | il cerchio degli studenti sta dentro quello dei promossi |
| E (universale negativa) | «Nessuno studente è bocciato» | ∀x(Studente(x) → ¬Bocciato(x)) | i due cerchi non si toccano |
| I (particolare affermativa) | «Qualche studente è promosso» | ∃x(Studente(x) ∧ Promosso(x)) | i due cerchi hanno almeno un punto in comune |
| O (particolare negativa) | «Qualche studente non è promosso» | ∃x(Studente(x) ∧ ¬Promosso(x)) | almeno uno studente sta fuori dal cerchio dei promossi |

La regola pratica è: **∀ va con →, ∃ va con ∧**. Con ∀ si dice «se qualcosa è uno studente, allora…», senza pretendere che tutto il dominio sia fatto di studenti; con ∃ si dice «c'è qualcosa che è uno studente **e**…».

#### Due parole che ingannano

> **[ESEMPIO]** *«Solo»*
> «Solo gli abbonati entrano gratis» si scrive **∀x(EntraGratis(x) → Abbonato(x))**, con la freccia al contrario rispetto a «tutti gli abbonati entrano gratis». Essere abbonato è una condizione **necessaria**, come nel capitolo 4.

> **[ESEMPIO]** *«Nessuno»*
> «Nessuno studente è bocciato» si può scrivere come ∀x(Studente(x) → ¬Bocciato(x)) oppure come ¬∃x(Studente(x) ∧ Bocciato(x)), «non esiste uno studente bocciato».

> **[ERRORE TIPICO]**
> ✗ «"Tutti gli studenti sono promossi" si scrive ∀x(Studente(x) ∧ Promosso(x)).»
> ✓ Così si dice che **ogni oggetto del dominio** è uno studente ed è promosso: se nel dominio c'è anche un professore, la formula è falsa. Ci vuole la freccia: **∀x(Studente(x) → Promosso(x))**.

> **[ERRORE TIPICO]**
> ✗ «"Qualche studente è promosso" si scrive ∃x(Studente(x) → Promosso(x)).»
> ✓ Questa formula è vera anche se **nessuno studente è promosso**: basta un oggetto che non sia uno studente, perché un'implicazione con l'antecedente falso è vera. Ci vuole **∧**: ∃x(Studente(x) ∧ Promosso(x)).

### 6.3 Negare i quantificatori

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Il contrario di "tutti i miei compagni hanno lo smartphone" è "nessuno ha lo smartphone"?»
> **Risposta:** no. La negazione è «**almeno uno** non ce l'ha». «Nessuno ce l'ha» è un'altra frase, che può essere falsa insieme alla prima (per esempio se metà della classe ha lo smartphone).

#### Cambiare quantificatore

Negare una frase con un quantificatore significa **cambiare quantificatore e spostare la negazione dentro**:
- **¬∀x P(x) ≡ ∃x ¬P(x)**: «non tutti hanno la giustificazione» = «qualcuno non ce l'ha»;
- **¬∃x P(x) ≡ ∀x ¬P(x)**: «nessuno ha la giustificazione» = «ognuno ne è senza».

Sono le **leggi di De Morgan** del capitolo 3, allargate a tutto il dominio: ∀ è un grande AND, ∃ un grande OR, e negando un AND si ottiene un OR delle negazioni.

#### Il quadrato delle opposizioni

> **[NELLA STORIA]** *Il quadrato delle opposizioni*
> Già Aristotele, l'inventore del sillogismo (capitolo 1), aveva studiato come le quattro forme A, E, I, O si oppongono tra loro. Nella tarda antichità Apuleio e Boezio le disposero ai quattro angoli di un quadrato, il **quadrato delle opposizioni**, che dal Medioevo in poi si è studiato nelle scuole per secoli.

> **[CONCETTO]** *Proposizioni contraddittorie e contrarie*
> Due proposizioni sono **contraddittorie** se una è vera **esattamente quando** l'altra è falsa; sono **contrarie** se **non possono essere vere insieme**, ma possono essere **false insieme**.
>
> In altre parole: di due contraddittorie ne è vera sempre una e una sola, come una frase e la sua negazione. Due contrarie si escludono, ma possono sbagliare tutte e due: «tutti hanno lo smartphone» e «nessuno ha lo smartphone» sono false entrambe se metà della classe ce l'ha.

> **[SCHEMA]** *Il quadrato delle opposizioni*
> Un quadrato con ai quattro angoli le forme categoriche e i loro esempi: in alto a sinistra A «Tutti hanno lo smartphone», in alto a destra E «Nessuno ha lo smartphone», in basso a sinistra I «Qualcuno ha lo smartphone», in basso a destra O «Qualcuno non ha lo smartphone». Le due diagonali (A–O e E–I) in rosso con l'etichetta «contraddittorie: una è la negazione dell'altra». Il lato in alto (A–E) con l'etichetta «contrarie: possono essere false tutte e due».

#### «Tutti… non…»

Ora si può sciogliere l'ambiguità del capitolo 1, «**tutti** gli studenti **non** hanno fatto i compiti»:

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Tutti gli studenti non hanno fatto i compiti": quanti li hanno fatti?»
> **Risposta:** la frase è ambigua. Può voler dire «nessuno li ha fatti», ∀x ¬Compiti(x), oppure «non tutti li hanno fatti», ¬∀x Compiti(x), cioè qualcuno sì e qualcuno no. La formula costringe a scegliere.

### 6.4 Più quantificatori nella stessa frase

Molte frasi ne contengono più di uno: «ognuno ha un compagno di banco», «c'è un professore che conosce tutti». In questi casi **l'ordine dei quantificatori cambia il significato**:
- **∀x ∃y CompagnoDiBanco(y, x)**: per ogni studente esiste un compagno di banco, **ognuno ha il suo**;
- **∃y ∀x CompagnoDiBanco(y, x)**: esiste uno studente che è compagno di banco di tutti, **uno solo per tutti**.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima dell'animazione)
> «"Ognuno ha qualcuno che lo segue su Instagram" e "c'è qualcuno che segue tutti": dicono la stessa cosa?»
> **Risposta:** no. La prima dice che ognuno ha almeno un follower, magari diverso per ciascuno; la seconda che esiste una persona che segue tutti. L'ordine dei quantificatori cambia il significato.

> **[ANIMAZIONE]** *Ognuno ha il suo compagno di banco*
> **Fa capire:** la differenza tra ∀x ∃y ed ∃y ∀x.
> **Scena iniziale (passo 0):** sei studenti disegnati in due file, come in classe. In alto due formule grigie: «∀x ∃y CompagnoDiBanco(y, x)» e «∃y ∀x CompagnoDiBanco(y, x)». Descrizione: «Due formule con gli stessi quantificatori, in ordine diverso.»
> **Passo 1:** la prima formula si illumina; da ogni studente parte una freccia verso il proprio compagno di banco (tre coppie). Descrizione: «∀x ∃y: per ogni studente esiste un compagno di banco. Ognuno ha il suo, e i compagni sono diversi.»
> **Passo 2:** la seconda formula si illumina; le frecce si spostano e vanno tutte verso un solo studente al centro. Descrizione: «∃y ∀x: esiste uno studente che è compagno di banco di tutti. Uno solo per tutti: un'affermazione molto più forte, e in classe falsa.»

> **[ERRORE TIPICO]**
> ✗ «∀x ∃y Mamma(y, x) e ∃y ∀x Mamma(y, x) dicono la stessa cosa.»
> ✓ La prima dice che **ognuno ha una mamma**; la seconda che **esiste una mamma di tutti**. Cambiando l'ordine dei quantificatori cambia il significato.

### 6.5 Ragionare con i quantificatori

«Tutti gli abbonati entrano gratis. Anna è abbonata. Quindi Anna entra gratis.» Nel capitolo 5 questo ragionamento non si poteva dimostrare; ora sì. Per usare una regola che vale **per ogni x** su un caso preciso, **si sostituisce la variabile con l'oggetto di cui si parla**, e poi si applica il *modus ponens*.

#### Dalla regola al caso

> **[ANIMAZIONE]** *Dalla regola al caso*
> **Fa capire:** come si usa una regola con «per ogni x» su un caso preciso: prima si sostituisce la variabile, poi si applica il *modus ponens*.
> **Scena iniziale (passo 0):** in alto a sinistra la regola «∀x ( Abbonato(x) → EntraGratis(x) )», etichetta «regola»; a destra il fatto «Abbonato(anna)», etichetta «fatto». Sotto, spazio vuoto per i passi. Descrizione: «Una regola che vale per tutti e un fatto su Anna. Come si usano insieme?»
> **Passo 1:** la regola si colora d'ambra; sotto compare «1. Abbonato(anna) → EntraGratis(anna) — istanziazione universale: x diventa anna». Descrizione: «Primo passo: la regola vale per ogni x, quindi vale anche per Anna. Si sostituisce x con anna ovunque compaia.»
> **Passo 2:** il fatto si colora d'ambra; compare «2. EntraGratis(anna) — *modus ponens* con il fatto Abbonato(anna)». Descrizione: «Ora la regola parla di Anna e il fatto dice che Anna è abbonata: con il *modus ponens* si ricava che Anna entra gratis.»
> **Passo 3:** compare «3. ∃x EntraGratis(x) — generalizzazione esistenziale: qualcuno entra gratis». Descrizione: «Da un caso preciso si può anche risalire a "esiste qualcuno": se Anna entra gratis, esiste qualcuno che entra gratis.»
> **Passo 4:** il passo 2 si illumina in verde acqua. Descrizione: «Sostituire la variabile e poi applicare il *modus ponens*: è esattamente ciò che fa un motore inferenziale con le regole con variabili.»

> **[CONCETTO]** *Istanziazione universale*
> L'**istanziazione universale** (o eliminazione di ∀) è la regola di inferenza che da **∀x P(x)** permette di ricavare **P(c)** per **qualunque costante c**.
>
> In altre parole: se una cosa vale per tutti, vale anche per ciascuno. Da «per ogni x, se x è abbonato entra gratis» si passa a «se Anna è abbonata, Anna entra gratis».

#### Le quattro regole dei quantificatori

Le regole di derivazione per i quantificatori sono quattro:

| Regola | Che cosa permette | Esempio |
|---|---|---|
| **eliminazione di ∀** (istanziazione universale) | da «vale per ogni x» a «vale per questo oggetto» | da ∀x(Uomo(x) → Mortale(x)) a Uomo(socrate) → Mortale(socrate) |
| **introduzione di ∃** (generalizzazione esistenziale) | da «vale per questo oggetto» a «esiste qualcuno per cui vale» | da EntraGratis(anna) a ∃x EntraGratis(x) |
| **introduzione di ∀** | se una cosa è stata dimostrata per un x **qualsiasi**, senza usare niente di particolare su x, vale per tutti | in geometria: «preso un triangolo qualsiasi, la somma degli angoli è 180°» |
| **eliminazione di ∃** | se esiste qualcuno con una proprietà, gli si può dare un nome nuovo e ragionare su di lui | da ∃x HaDimenticatoIlLibretto(x): «chiamiamolo c» |

La più importante è la prima: con l'**istanziazione universale** si dimostra finalmente il sillogismo di Socrate, e **la sostituzione della variabile è il cuore dei motori inferenziali** (capitolo 8) e di **DLV** (capitolo 9), dove ogni regola si scrive con le variabili e si applica a tutti i fatti che le corrispondono.

> **[RICORDA]**
> - **∀x P(x)** è vera se P vale per ogni oggetto del dominio (basta un controesempio per falsificarla); **∃x P(x)** se vale per almeno uno (basta un esempio). ∀ è come un grande AND, ∃ un grande OR.
> - Una variabile è **vincolata** se sta nel campo d'azione di un quantificatore, **libera** altrimenti; una formula **chiusa**, senza variabili libere, è una proposizione.
> - Le frasi con «tutti», «nessuno», «qualcuno» seguono le quattro **forme categoriche**: **∀ va con →, ∃ va con ∧**; «solo» rovescia la freccia.
> - **¬∀x P(x) ≡ ∃x ¬P(x)** e **¬∃x P(x) ≡ ∀x ¬P(x)**: la negazione di «tutti» è «almeno uno no», non «nessuno». Due proposizioni **contraddittorie** hanno sempre valori opposti; due **contrarie** non sono mai vere insieme, ma possono essere false insieme.
> - Con più quantificatori **l'ordine conta**: ∀x ∃y («ognuno ha il suo») è diverso da ∃y ∀x («uno per tutti»).
> - Per applicare una regola con «per ogni x» a un caso, si **sostituisce la variabile** con l'oggetto (istanziazione universale) e si usa il *modus ponens*: è ciò che fa un motore inferenziale.

---

## 7. I limiti della logica classica

*Le eccezioni che non finiscono mai, le parole vaghe, l'incertezza e ciò che nessun programma può fare: dove la logica classica si ferma, e che cosa si è inventato per andare oltre.*

### 7.1 Le eccezioni

«Tutti gli uccelli volano» è falsa: i pinguini non volano. Per scrivere una regola con un'eccezione, **l'eccezione si aggiunge alla condizione**:

**∀x(Uccello(x) ∧ ¬Pinguino(x) → Vola(x))**: «ogni uccello che non è un pinguino vola».

Il problema è che le eccezioni non finiscono mai: gli struzzi, i kiwi, un uccello con l'ala rotta, un pulcino appena nato… **Ogni eccezione va scritta a mano nella condizione**, e chi scrive la regola deve conoscerle tutte in anticipo.

> **[ANIMAZIONE]** *La regola che non finisce mai*
> **Fa capire:** che con la logica classica ogni eccezione va aggiunta a mano alla condizione della regola, e che le eccezioni non finiscono mai.
> **Scena iniziale (passo 0):** in alto la regola «∀x(Uccello(x) → Vola(x))», con accanto un uccello in volo. Descrizione: «Una regola semplice: tutti gli uccelli volano.»
> **Passo 1:** la condizione si allunga: «∧ ¬Pinguino(x)», con la piccola icona del pinguino. Descrizione: «Ma i pinguini non volano: l'eccezione va aggiunta alla condizione.»
> **Passo 2:** si aggiungono «∧ ¬Struzzo(x)» e «∧ ¬Kiwi(x)», con le loro icone. Descrizione: «E nemmeno gli struzzi e i kiwi.»
> **Passo 3:** si aggiungono «∧ ¬AlaRotta(x)» e «∧ ¬AppenaNato(x)». Descrizione: «Né un uccello con l'ala rotta, né un pulcino appena nato.»
> **Passo 4:** in fondo compare «∧ …?» in ambra. Descrizione: «E chissà quante altre: chi scrive la regola dovrebbe conoscerle tutte in anticipo.»

Il problema è più profondo di quanto sembri: dipende da come funziona la logica classica.

### 7.2 Il pinguino: mondo chiuso e ragionamento non monotono

#### La logica classica è monotona

> **[CONCETTO]** *Logica monotona e ragionamento non monotono*
> Una logica è **monotona** se ogni conseguenza logica di un insieme di premesse **resta** conseguenza logica quando si **aggiungono premesse nuove**. Un ragionamento è **non monotono** se una premessa in più può **far ritirare** una conclusione.
>
> In altre parole: nella logica classica, che è monotona, aggiungere fatti nuovi non toglie mai una conclusione già ricavata: ciò che segue da certe premesse segue anche da premesse in più. Il buon senso invece funziona in un altro modo.

#### Il ragionamento per *default*

> **[CONCETTO]** *Ragionamento per default*
> Il **ragionamento per *default*** è un'inferenza che usa regole valide **in mancanza di informazioni contrarie** e **ritira le conclusioni** quando un'eccezione si presenta.
>
> In altre parole: sono le regole che valgono «di solito, salvo eccezioni». «Gli uccelli volano» si usa finché non si scopre che l'uccello è un pinguino; allora la conclusione si ritira. Per questo il ragionamento per *default* è non monotono.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima del passo 3 dell'animazione)
> «La base di conoscenza ha concluso "Tweety vola". Poi scopre che Tweety è un pinguino: che cosa deve fare?»
> **Risposta:** ritirare la conclusione. Nella logica classica non si può (si arriva a una contraddizione); nel ragionamento per *default* sì.

> **[ANIMAZIONE]** *Tweety vola?*
> **Fa capire:** che nella logica classica un fatto nuovo non toglie le conclusioni vecchie e porta a una contraddizione, mentre una regola di *default* permette di ritirarle.
> **Scena iniziale (passo 0):** a sinistra il riquadro «Base di conoscenza» con «Uccello(tweety)» e «Regola: Uccello(x) → Vola(x)»; a destra il riquadro vuoto «Conclusioni» e, sbiadito, un uccello disegnato. Descrizione: «La base di conoscenza sa che Tweety è un uccello e ha una regola: gli uccelli volano.»
> **Passo 1:** nelle conclusioni compare «Vola(tweety)» (verde acqua). Descrizione: «Con il *modus ponens* la conclusione è immediata: Tweety vola.»
> **Passo 2:** nella base di conoscenza compaiono, in ambra, «Pinguino(tweety)» e «Pinguino(x) → ¬Vola(x)»; l'uccello disegnato si rivela un pinguino. Descrizione: «Arriva un fatto nuovo: Tweety è un pinguino, e i pinguini non volano.»
> **Passo 3:** nelle conclusioni, in rosso, «Vola(tweety)», «¬Vola(tweety)» e «contraddizione!». Descrizione: «Nella logica classica le conclusioni vecchie restano: ora la base dice che Tweety vola e che non vola. È una contraddizione.»
> **Passo 4:** la regola diventa, in ambra e su due righe, «Default: Uccello(x) e non risulta Pinguino(x) → Vola(x)»; nelle conclusioni «Vola(tweety)» si sbiadisce e viene barrato («ritirata») e compare «Tweety non vola». Descrizione: «Con una regola di *default*, "un uccello vola, a meno che non risulti un pinguino", la conclusione vecchia viene ritirata. Il ragionamento non è monotono.»

#### L'ipotesi del mondo chiuso

> **[CONCETTO]** *Ipotesi del mondo chiuso*
> L'**ipotesi del mondo chiuso** è l'assunzione per cui ogni formula atomica che **non si può ricavare** dalla base di conoscenza si considera **falsa**.
>
> In altre parole: ciò che non risulta, non è. È ciò che facciamo leggendo l'orario dei treni: se un treno per Milano alle 10:15 non c'è, diamo per scontato che non esista, anche se l'orario non lo dice esplicitamente.

Per scrivere «a meno che non risulti», molti sistemi a regole usano proprio l'ipotesi del mondo chiuso. Con questa ipotesi la regola del pinguino diventa semplice, e in DLV (capitolo 9) si scrive così:

`vola(X) :- uccello(X), not pinguino(X).`

«X vola se X è un uccello e non risulta che X sia un pinguino.»

> **[ERRORE TIPICO]**
> ✗ «Se la base di conoscenza non sa che Marco è in casa, allora di sicuro Marco non è in casa.»
> ✓ È un'**ipotesi**, quella del mondo chiuso: comoda, ma sbaglia se la base di conoscenza è incompleta, per esempio se il sensore non ha visto entrare Marco.

### 7.3 Tra vero e falso: parole vaghe e probabilità

La logica classica ha solo due valori, vero e falso: è il principio di bivalenza del capitolo 1. Ma non tutto ciò che diciamo si lascia dividere così.

#### Le parole vaghe

Molte parole che usiamo ogni giorno sono **vaghe**: «caldo», «alto», «vicino». A che temperatura l'acqua diventa «calda»? Con la logica classica bisogna scegliere una soglia, per esempio 40 °C, e a 39,9 °C l'acqua è «non calda».

> **[CONCETTO]** *Logica fuzzy*
> La **logica *fuzzy*** («sfumata») è una **logica non classica** che rinuncia al principio di **bivalenza**: il valore di verità di una proposizione è un **numero reale tra 0 e 1**, il suo **grado di verità**.
>
> In altre parole: l'acqua a 39 °C non è né «calda» né «non calda», ma calda «al 70%». È la logica non classica promessa nel capitolo 1.

La logica *fuzzy* fu proposta nel 1965 dall'ingegnere Lotfi Zadeh. Si usa nei controlli automatici: lavatrici, condizionatori, e dal 1987 la metropolitana di Sendai, in Giappone, che frena e accelera dolcemente grazie a un controllo *fuzzy*.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"L'acqua a 39 gradi è calda": vera o falsa?»
> **Risposta:** non c'è una risposta netta, perché «calda» è una parola vaga. La logica classica obbliga a scegliere una soglia; la logica *fuzzy* dà un grado di verità.

> **[WIDGET]** *Prova tu: l'acqua è calda?*
> Un termometro con un cursore della temperatura da 0 a 80 °C. Sotto, due indicatori per «l'acqua è calda». «Logica classica»: una lampadina spenta (falso) fino a 39 °C, che a 40 °C si accende di colpo (vero). «Logica *fuzzy*»: una barra che si riempie gradualmente, con il grado di verità scritto accanto (0 sotto i 25 °C, che sale fino a 1 dai 45 °C in su: a 39 °C vale 0,7). Accanto, un piccolo grafico con le due curve: un gradino e una rampa.

#### Il «probabilmente»

La logica classica non sa esprimere nemmeno l'**incertezza**: una proposizione è vera o falsa, non «probabile». Per questo i sistemi esperti hanno inventato i **fattori di certezza** (capitolo 8), e oggi si usano modelli basati sul calcolo delle probabilità.

### 7.4 Che cosa può fare un algoritmo

Restano due domande sulla logica stessa. Le regole di inferenza bastano a dimostrare tutto ciò che segue dalle premesse? E un programma può sempre dire se una conclusione segue?

#### Correttezza e completezza

> **[CONCETTO]** *Logica corretta e completa*
> Una logica, con le sue regole di inferenza, è **corretta** se **tutto ciò che si dimostra** con una derivazione è **conseguenza logica** delle premesse; è **completa** se **tutto ciò che è conseguenza logica** delle premesse **si può dimostrare** con una derivazione.
>
> In altre parole: le due strade del capitolo 4, la conseguenza logica (vera in tutti i casi in cui lo sono le premesse) e la derivazione (una catena di regole), danno sempre la stessa risposta. Corretta: le regole non portano mai a una conclusione sbagliata. Completa: le regole bastano per arrivare a ogni conclusione giusta. Nella logica dei predicati, al posto delle righe della tavola, i casi sono le interpretazioni del capitolo 5.

La **logica proposizionale** è corretta e completa: lo dimostrò il logico americano Emil Post nel 1921. Anche la **logica dei predicati** lo è: lo dimostrò il logico austriaco **Kurt Gödel** nel 1929, nella sua tesi di dottorato. Non vale per tutte le logiche: quelle **del secondo ordine** (capitolo 5), che parlano anche di «ogni proprietà», non sono complete.

#### Decidibile e indecidibile

> **[CONCETTO]** *Problema decidibile, indecidibile, semidecidibile*
> Un problema è **decidibile** se esiste un **algoritmo** che, **in ogni caso**, si ferma e risponde correttamente **sì** o **no**; altrimenti è **indecidibile**. È **semidecidibile** se esiste un algoritmo che risponde **sì** in ogni caso in cui la risposta è sì, ma quando la risposta è no **può non fermarsi mai**.
>
> In altre parole: un problema è decidibile se basta un programma per avere sempre la risposta, prima o poi. Il problema qui è: «questa conclusione segue da queste premesse?».

Per la logica proposizionale il problema è **decidibile**: la tavola di verità ha un numero finito di righe, 2ⁿ, e prima o poi risponde, anche se con molte variabili ci mette moltissimo. Per la logica dei predicati no: nel 1936 **Alonzo Church** e **Alan Turing** dimostrarono che **non può esistere un programma che, date delle premesse e una conclusione, dica sempre se la conclusione segue**. Il problema è soltanto **semidecidibile**, e proprio grazie alla completezza: se la conclusione segue, una dimostrazione esiste, e un programma che prova tutte le derivazioni una dopo l'altra prima o poi la trova; se non segue, il programma potrebbe cercare per sempre, senza mai poter dire «no».

> **[FOTO]** *Alan Turing* · di riconoscimento
> ![Alan Turing](https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg)
> Fonte: commons:Alan Turing (1951).jpg

| | Logica proposizionale | Logica dei predicati |
|---|---|---|
| Corretta e completa? | sì (Post, 1921) | sì (Gödel, 1929) |
| Decidibile? | sì: la tavola di verità risponde sempre | no: solo semidecidibile (Church e Turing, 1936) |

#### L'incompletezza delle teorie

Con la logica si scrivono le **teorie**: la geometria di Euclide, l'aritmetica. Qui «completo» cambia significato.

> **[CONCETTO]** *Teoria*
> Una **teoria** (o sistema di assiomi) è un insieme di formule prese come punto di partenza, gli **assiomi**, da cui si ricavano le altre con le regole di inferenza. È **coerente** se non permette di dimostrare una formula e anche la sua negazione; è **completa** se, per ogni formula chiusa del suo linguaggio, permette di dimostrare **o la formula o la sua negazione**.
>
> In altre parole: gli assiomi sono le premesse fisse da cui si dimostrano tutti i teoremi, come i postulati della geometria. Attenzione: una **logica completa** dimostra tutto ciò che segue dalle premesse; una **teoria completa** sa rispondere a ogni domanda del suo linguaggio. Sono due cose diverse.

Nel 1931 Gödel dimostrò il **teorema di incompletezza**: **ogni teoria coerente abbastanza potente da contenere l'aritmetica è incompleta**: esistono affermazioni vere che **non si possono dimostrare** dentro quella teoria. Non è un difetto della logica dei predicati, che è completa: è un limite di ogni sistema di assiomi per l'aritmetica.

> **[FOTO]** *Kurt Gödel* · di riconoscimento
> ![Kurt Gödel](https://upload.wikimedia.org/wikipedia/commons/d/d7/Kurt_G%C3%B6del.png)
> Fonte: commons:Kurt Gödel.png

> **[ERRORE TIPICO]**
> ✗ «Gödel ha dimostrato che la matematica è sbagliata.»
> ✓ Ha dimostrato che in ogni teoria coerente abbastanza potente **esistono affermazioni vere che non si possono dimostrare**. La matematica non è sbagliata: è incompleta.

> **[ERRORE TIPICO]**
> ✗ «Gödel ha dimostrato che la logica è incompleta.»
> ✓ La **logica dei predicati è completa**: lo ha dimostrato Gödel stesso nel 1929. Incomplete sono le **teorie** coerenti abbastanza potenti da contenere l'aritmetica.

> **[RICORDA]**
> - Con la logica classica ogni **eccezione** va scritta a mano nella condizione della regola, e le eccezioni non finiscono mai.
> - La logica classica è **monotona**: un fatto nuovo non toglie mai una conclusione. Il buon senso ragiona per ***default*** e ritira le conclusioni: è un ragionamento **non monotono**. Con l'**ipotesi del mondo chiuso** ciò che non risulta si considera falso: è il `not` di DLV.
> - La logica classica non gestisce le **parole vaghe**: la logica ***fuzzy***, non classica, dà a ogni proposizione un grado di verità tra 0 e 1. Non gestisce nemmeno il «probabilmente».
> - Le logiche proposizionale e dei predicati sono **corrette e complete**: tutto ciò che si dimostra segue dalle premesse, e tutto ciò che segue si può dimostrare (Post, 1921; Gödel, 1929).
> - La logica proposizionale è **decidibile** (la tavola risponde sempre); quella dei predicati è **indecidibile**, solo **semidecidibile** (Church e Turing, 1936).
> - Per il **teorema di incompletezza** (Gödel, 1931) ogni **teoria** coerente che contiene l'aritmetica ha affermazioni vere che non si possono dimostrare.

---

## 8. Sistemi a regole e sistemi esperti

*Dall'idea che pensare sia manipolare simboli ai programmi che ragionano come uno specialista: come si scrivono fatti e regole, come li usa un motore inferenziale, e che cosa le regole sanno fare e che cosa no.*

### 8.1 La nascita dell'IA simbolica

Nell'estate del 1956, al Dartmouth College (Stati Uniti), un piccolo gruppo di ricercatori si riunì per un seminario con un obiettivo ambizioso: capire come far «pensare» le macchine. Per presentarlo, John McCarthy aveva inventato un'espressione nuova: **intelligenza artificiale**. È considerato l'atto di nascita della disciplina.

Proprio nel 1956 Allen Newell, Herbert Simon e Cliff Shaw presentarono il ***Logic Theorist***, un programma che **dimostrava teoremi di logica** applicando regole di inferenza: riuscì a dimostrare 38 dei primi 52 teoremi dei *Principia Mathematica* di Russell e Whitehead. L'anno dopo, con il ***General Problem Solver***, provarono a scrivere un programma capace di risolvere problemi di qualunque tipo, scomponendoli in sotto-obiettivi.

#### Pensare è manipolare simboli

> **[CONCETTO]** *Ipotesi del sistema fisico di simboli*
> L'**ipotesi del sistema fisico di simboli** (Newell e Simon) afferma che un *sistema fisico di simboli*, cioè una macchina che conserva simboli e li trasforma secondo regole, **ha i mezzi necessari e sufficienti per un'azione intelligente**.
>
> In altre parole: necessari, perché senza simboli e regole non c'è intelligenza; sufficienti, perché simboli e regole bastano (sono le parole del capitolo 4). E la mente umana, secondo Newell e Simon, funziona proprio così. È l'idea su cui si fonda tutta l'IA simbolica.

> **[FOTO]** *Allen Newell e Herbert Simon* · di riconoscimento
> ![Allen Newell e Herbert Simon](https://www.letr.ai/_astro/67077c7bcd7ce44bad4703e5.CoPvmsMc_11u0Lm.webp)
> Fonte: https://www.letr.ai/en/blog/story-20211126-3

#### Mondi piccoli

I pionieri erano molto ottimisti: nel 1965 Herbert Simon prevedeva che entro vent'anni le macchine sarebbero state capaci di fare qualunque lavoro di un essere umano. I risultati migliori arrivarono invece in **mondi piccoli e ben definiti**. Il più famoso è **SHRDLU**, il programma scritto da Terry Winograd al MIT tra il 1968 e il 1970: un braccio virtuale muoveva cubi, piramidi e scatole in un mondo dei blocchi, come quello del capitolo 5, e **capiva comandi e domande in inglese**.

> **[FOTO]** *SHRDLU* · da guardare nei dettagli
> Didascalia: lo schermo di SHRDLU: in alto il comando «Pick up a big red block» («prendi un blocco rosso grande») e la risposta «OK»; sotto, il mondo dei blocchi disegnato al computer.
> ![SHRDLU](https://www.galaxus.at/Files/7/7/1/3/5/5/8/2/SHRDLU%20Demo21.png)
> Fonte: https://www.galaxus.at/en/page/chatgpt-2025-is-dumber-than-shrdlu-1970-39759

> **[ESEMPIO]** *Un dialogo con SHRDLU (1970)*
> - «Prendi un blocco rosso grande.» — «OK.»
> - «Afferra la piramide.» — «Non capisco quale piramide intendi.»
> - «Trova un blocco più alto di quello che tieni in mano e mettilo nella scatola.» — «Con "lo" suppongo che tu intenda il blocco più alto di quello che tengo in mano. OK.»
>
> Fuori dal suo piccolo mondo, però, SHRDLU non capiva nulla.

> **[SCHEMA]** *La nascita dell'IA simbolica*
> Una linea del tempo con quattro tappe: 1956 Dartmouth («nasce l'espressione "intelligenza artificiale"»); 1956 *Logic Theorist* («dimostra teoremi di logica»); 1957 *General Problem Solver* («risolve problemi con sotto-obiettivi»); 1970 SHRDLU («capisce comandi nel mondo dei blocchi»).

Il cuore di tutti questi programmi è lo stesso: una conoscenza scritta con simboli, e un modo di ragionarci sopra.

### 8.2 La base di conoscenza: fatti e regole

Nel capitolo 1 la base di conoscenza della casa smart era fatta di frasi in italiano. Con la logica dei predicati si può scrivere con precisione, per esempio per descrivere una famiglia.

> **[SCHEMA]** *La famiglia in fatti e regole*
> A sinistra un albero genealogico disegnato (persone con volto minimo): Mario in alto; sotto, i suoi figli Anna e Luigi; sotto Luigi, i figli Carla e Paolo. A destra, in un riquadro «Fatti»: Genitore(mario, anna), Genitore(mario, luigi), Genitore(luigi, carla), Genitore(luigi, paolo). Sotto, in un riquadro «Regola»: «Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z)». In basso, in grigio chiaro e con l'etichetta «ricavati, non scritti»: Nonno(mario, carla), Nonno(mario, paolo).

#### Fatti e regole

> **[CONCETTO]** *Fatto e regola*
> Un **fatto** è una **formula atomica senza variabili**: i suoi argomenti sono tutti costanti. Una **regola** (o **regola di produzione**) è un'**implicazione** che ha come antecedente una **congiunzione di formule atomiche**, le condizioni, e come conseguente **una formula atomica**, la conclusione; le sue variabili valgono implicitamente **«per ogni»**.
>
> In altre parole: Genitore(mario, luigi) è un fatto: dice qualcosa di preciso su oggetti precisi. «Se X è genitore di Y e Y è genitore di Z, allora X è nonno di Z» è una regola: per intero sarebbe ∀X ∀Y ∀Z (Genitore(X, Y) ∧ Genitore(Y, Z) → Nonno(X, Z)), ma il ∀ non si scrive. Varrà lo stesso in DLV.

#### Ricavare fatti che nessuno ha scritto

Il punto chiave è che **una base di conoscenza ricava fatti che nessuno ha scritto**: nessuno ha scritto «Mario è nonno di Carla», eppure segue dai fatti e dalla regola. È la differenza con un database:

| | Database | Base di conoscenza |
|---|---|---|
| Che cosa contiene | dati (nomi, voti, date) | fatti **e regole** |
| Che cosa sa fare | restituire ciò che contiene («che voto ha preso Mario?») | **ricavare fatti nuovi** («Mario rischia la bocciatura?», se c'è una regola che lo dice) |
| Se l'informazione non c'è | «nessun risultato» | prova a ricavarla dalle regole |

> **[ERRORE TIPICO]**
> ✗ «Una base di conoscenza è un database con tante informazioni.»
> ✓ Un database restituisce solo ciò che contiene; una base di conoscenza contiene anche **regole** e **ricava fatti nuovi** che nessuno ha scritto.

#### Le clausole di Horn

Non tutte le regole sono comode per un computer. I motori inferenziali usano regole di una forma speciale.

> **[CONCETTO]** *Clausola di Horn*
> Una **clausola** è una **disgiunzione** di formule atomiche e di negazioni di formule atomiche. Una clausola è **di Horn** se contiene **al più una** formula **non negata**.
>
> In altre parole: nel capitolo 3 la regola 1 della casa, (s ∧ b) → l, è diventata ¬s ∨ ¬b ∨ l, una clausola con una sola formula non negata: la conclusione. Ogni regola con le condizioni unite da AND e una sola conclusione, senza OR, è una clausola di Horn. Il nome viene dal logico Alfred Horn, che le studiò nel 1951.

Una regola di Horn si legge al contrario rispetto all'implicazione, **«testa se corpo»**: la **testa** è la conclusione, il **corpo** sono le condizioni. Nonno(X, Z) **se** Genitore(X, Y) **e** Genitore(Y, Z). È la forma che useremo in DLV.

> **[SCHEMA]** *Anatomia di una regola*
> In grande: «Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z)». Sopra la parte sinistra l'etichetta «testa: la conclusione (una sola)» (ambra); sopra la parte destra «corpo: le condizioni (in AND)» (verde acqua); sopra la freccia «se». Sotto, tre esempi con una spunta o una croce: «Luce ← Sera ∧ Buio» ✓ di Horn; «Genitore(mario, luigi)» ✓ di Horn (un fatto: testa senza corpo); «Cane(X) ∨ Gatto(X) ← AnimaleDomestico(X)» ✗ non di Horn (due conclusioni in OR).

Anche **i fatti sono clausole di Horn**, con la testa e senza corpo («è vero e basta»), e anche **le domande** lo sono, con il corpo e senza testa («è vero che…?»). Il motivo per cui si usano è che **con le clausole di Horn il ragionamento è veloce e non deve mai «provare i casi»**: ogni regola, se le condizioni sono vere, dà una sola conclusione certa. Con un OR nella conclusione («è un cane o un gatto») il sistema dovrebbe invece seguire due strade.

#### La risoluzione

> **[CONCETTO]** *Risoluzione*
> La **risoluzione** è una regola di inferenza che, da due clausole in cui compaiono una formula e la sua negazione, ricava la clausola formata da **tutte le altre** formule delle due.
>
> In altre parole: le due formule opposte si cancellano e resta il resto. È spesso l'unica regola di inferenza dei programmi che dimostrano teoremi in automatico: la propose J. A. Robinson nel 1965, e la usa anche il linguaggio Prolog.

> **[SCHEMA]** *La risoluzione*
> Due riquadri affiancati: «piove ∨ nevica» e «¬nevica ∨ fa freddo». «nevica» e «¬nevica» sono evidenziati in rosso e collegati da una linea con l'etichetta «si cancellano». Sotto, la riga e il risultato: «piove ∨ fa freddo». In italiano: «Piove o nevica; non nevica o fa freddo; quindi piove o fa freddo.»

### 8.3 Reti semantiche, frame, ontologie

Oltre ai fatti e alle regole, l'IA simbolica ha inventato altri modi per **organizzare la conoscenza**, pensati per somigliare a come la organizziamo noi.

#### Le reti semantiche

> **[CONCETTO]** *Rete semantica ed ereditarietà*
> Una **rete semantica** è un **grafo orientato** in cui i nodi rappresentano **concetti** e gli archi, ciascuno con un'etichetta, rappresentano **relazioni** tra concetti. L'**ereditarietà** è l'inferenza per cui un concetto **acquisisce le proprietà** dei concetti più generali a cui è collegato da archi «è un».
>
> In altre parole: le due relazioni più usate sono **«è un»** (*is-a*: il canarino è un uccello), che forma una gerarchia dal particolare al generale, e **«ha»** (*has-a*: l'uccello ha le ali), che descrive le proprietà. Grazie all'ereditarietà un concetto ha le proprietà di quelli più generali senza che nessuno debba scriverle. Funziona perché «è un» è **transitiva** (capitolo 5): il canarino è un uccello, l'uccello è un animale, quindi il canarino è un animale.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima del passo 2 dell'animazione)
> «La rete sa che "il canarino è un uccello" e che "gli uccelli hanno le ali". Nessuno ha scritto "il canarino ha le ali": il sistema lo sa?»
> **Risposta:** sì, per ereditarietà: il sistema risale la relazione «è un» e trova la proprietà nel concetto «uccello».

> **[ANIMAZIONE]** *La rete che eredita*
> **Fa capire:** che in una rete semantica le proprietà si ereditano risalendo le relazioni «è un», e che così il sistema sa cose che nessuno ha scritto.
> **Scena iniziale (passo 0):** una rete con i concetti Animale (in alto), Uccello e Pesce (al centro), Canarino e Squalo (in basso), collegati da frecce «è un» verso l'alto; accanto a ogni concetto, collegate da frecce tratteggiate, le sue proprietà: Animale «respira», Uccello «ali», Pesce «squame», Canarino «è giallo», Squalo «morde». Descrizione: «Una rete semantica: concetti collegati da frecce "è un" (verso il concetto più generale) e da proprietà.»
> **Passo 1:** in alto la domanda «Il canarino ha le ali?»; il nodo Canarino si illumina in ambra. Descrizione: «Domanda: il canarino ha le ali? Il sistema guarda prima il nodo Canarino: tra le sue proprietà le ali non ci sono.»
> **Passo 2:** si illuminano la freccia «è un» verso Uccello, il nodo Uccello e la proprietà «ali»; la domanda diventa verde acqua. Descrizione: «Allora risale la freccia "è un": il canarino è un uccello, e l'uccello ha le ali. Sì: il canarino eredita le ali dall'uccello.»
> **Passo 3:** nuova domanda «Il canarino respira?»; si illumina il percorso Canarino → Uccello → Animale → «respira». Descrizione: «Nuova domanda: il canarino respira? Né Canarino né Uccello lo dicono: il sistema risale ancora, fino ad Animale.»
> **Passo 4:** in alto «Ereditarietà». Descrizione: «Nessuno ha scritto "il canarino respira" né "il canarino ha le ali": il sistema lo ricava risalendo le relazioni "è un". È l'ereditarietà.»

#### I frame

> **[CONCETTO]** *Frame*
> Un ***frame*** («cornice») è una **struttura** che rappresenta un **tipo di oggetto** con un insieme di **attributi** (*slot*), ciascuno con il suo valore; i valori possono essere **predefiniti**, cioè valere **salvo indicazioni contrarie**.
>
> In altre parole: è una scheda con delle caselle da riempire, proposta da Marvin Minsky nel 1974. Il frame «uccello» ha le caselle «numero di ali: 2», «copertura: piume», «vola: sì». Un canarino le eredita tutte; per un pinguino bisogna correggere la casella «vola», come si è visto nel capitolo 7.

#### Le ontologie

> **[CONCETTO]** *Ontologia*
> Un'**ontologia** è una **descrizione formale e condivisa** dei concetti di un campo: le **classi** e le **sottoclassi**, le **relazioni** tra classi, le **istanze** e gli **assiomi**, cioè le regole sempre vere.
>
> In altre parole: è un vocabolario preciso che molti programmi possono usare insieme. In medicina le classi sono malattia, sintomo, paziente; una sottoclasse è «l'influenza è una malattia infettiva»; una relazione è «una malattia *ha come sintomo* la tosse»; un'istanza è il paziente Mario Rossi; un assioma è «un paziente non può essere sano e malato della stessa malattia».

#### I grafi della conoscenza

Le reti semantiche di oggi sono enormi e si chiamano **grafi della conoscenza**. Quando su Google cerchi una persona famosa e a destra compare un riquadro con data di nascita, opere e parenti, quelle informazioni vengono dal **Knowledge Graph** di Google (2012). **Wikidata**, la base di conoscenza libera collegata a Wikipedia, contiene più di cento milioni di voci, ognuna collegata alle altre da relazioni. È l'idea del **Web semantico**: dati sul web scritti in modo che anche le macchine possano «capirli» e ragionarci sopra.

> **[FOTO]** *Una voce di Wikidata* · da guardare nei dettagli
> Didascalia: ogni voce è un nodo del grafo; ogni riga è una relazione («istanza di», «data di nascita», «occupazione») che collega la voce a un valore o a un'altra voce.
> ![Una voce di Wikidata](https://librarycarpentry.github.io/lc-wikidata/fig/l03-Mae_Jemison_03_Official_Wikidata_entry_full.png)
> Fonte: https://librarycarpentry.github.io/lc-wikidata/aio.html

### 8.4 Il motore inferenziale: in avanti e all'indietro

Una base di conoscenza, da sola, non ragiona: serve un programma che la usi.

#### Il motore inferenziale

> **[CONCETTO]** *Motore inferenziale*
> Un **motore inferenziale** è il componente di un sistema a regole che **applica le regole di inferenza** ai fatti e alle regole della base di conoscenza, **qualunque ne sia il contenuto**, per ricavare fatti nuovi o rispondere a domande.
>
> In altre parole: sa applicare regole, ma non sa niente di famiglie, case o malattie. Può usare la base di conoscenza in due modi: partendo dai fatti o partendo dalla domanda.

#### Il *forward chaining*

> **[CONCETTO]** *Forward chaining*
> Il ***forward chaining*** (ragionamento in avanti) è la strategia di inferenza **guidata dai dati**: si parte dai fatti, si applicano tutte le regole che possono scattare, si aggiungono le conclusioni e **si ripete finché un giro non aggiunge più niente**.
>
> In altre parole: è il ragionamento a catena della casa smart del capitolo 1, ora con le variabili: una regola scatta per **ogni** combinazione di fatti che la soddisfa, sostituendo le variabili come nel capitolo 6.

> **[ANIMAZIONE]** *Tutti i nonni della famiglia*
> **Fa capire:** che il *forward chaining* applica una regola con variabili a tutte le combinazioni di fatti che la soddisfano e si ferma solo quando un giro intero non aggiunge niente.
> **Scena iniziale (passo 0):** a sinistra i quattro fatti Genitore(mario, anna), Genitore(mario, luigi), Genitore(luigi, carla), Genitore(luigi, paolo); al centro la regola «Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z)»; a destra un riquadro vuoto «Fatti ricavati». In alto un contatore «giro 1». Descrizione: «Il motore parte dai fatti e prova la regola su tutte le coppie di fatti.»
> **Passo 1:** si evidenziano Genitore(mario, luigi) e Genitore(luigi, carla); sulla regola compaiono X = mario, Y = luigi, Z = carla; nei fatti ricavati compare Nonno(mario, carla). Descrizione: «Due fatti si incastrano: la Y del primo è la stessa persona del secondo. La regola scatta: Mario è nonno di Carla.»
> **Passo 2:** stessa cosa con Genitore(luigi, paolo): compare Nonno(mario, paolo). Descrizione: «La stessa regola scatta di nuovo, con altre persone: Mario è nonno anche di Paolo.»
> **Passo 3:** si evidenziano per un attimo Genitore(mario, anna) e i fatti di Luigi, con una croce grigia. Descrizione: «Anna non ha figli nella base di conoscenza: con lei la regola non scatta.»
> **Passo 4:** il contatore passa a «giro 2»; il motore riprova tutto e non aggiunge niente; compare la scritta «nessun fatto nuovo: fine». Descrizione: «Un giro intero senza fatti nuovi: il motore si ferma. Ha ricavato tutti i nonni della famiglia.»

Dentro un sistema a regole, il ragionamento in avanti è un ciclo di tre fasi, detto **ciclo riconoscimento-azione**. Nel **riconoscimento** (*matching*) il motore confronta i fatti con le condizioni di tutte le regole e trova quelle che possono scattare. Nella **scelta** (*conflict resolution*), se più regole possono scattare e danno ordini in contrasto, ne sceglie una con un criterio: la **priorità** decisa da chi ha scritto le regole, la **regola più specifica** (con più condizioni) o quella che usa il **fatto più recente**. Nell'**esecuzione** la regola scelta scatta, la conclusione si aggiunge ai fatti e il ciclo ricomincia.

> **[SCHEMA]** *Il ciclo riconoscimento-azione* · in una riga
> Blocco «riconoscimento» (sottotitolo «quali regole possono scattare?») ⟶ freccia con sotto «più di una?» ⟶ blocco «scelta» (sottotitolo «priorità, la più specifica, il fatto più recente») ⟶ freccia con sotto «scatta» ⟶ blocco «esecuzione» (sottotitolo «la conclusione è un fatto nuovo: si ricomincia»).

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima della fase di scelta)
> «La casa ha due regole: "se è sera e c'è qualcuno in casa, accendi le luci" e "se è dopo le 23 e nessuno si muove da un'ora, spegni tutto". Sono le 23:30 e Marco si è addormentato sul divano: che cosa fa la casa?»
> **Risposta:** scattano tutte e due, e danno ordini opposti. Il motore deve avere un criterio per scegliere, per esempio dare la priorità alla seconda: è la risoluzione dei conflitti.

> **[ERRORE TIPICO]**
> ✗ «Il *forward chaining* si ferma appena trova una conclusione.»
> ✓ Continua finché un giro intero non aggiunge **nessun** fatto nuovo, perché ogni conclusione può far scattare altre regole.

#### Il *backward chaining*

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Per sapere se Mario è nonno di Carla, conviene calcolare tutti i nonni della famiglia o partire dalla domanda?»
> **Risposta:** se la domanda è una sola, conviene partire dalla domanda: si controllano solo i fatti che servono, e non tutti quelli della base di conoscenza.

> **[CONCETTO]** *Backward chaining e backtracking*
> Il ***backward chaining*** (ragionamento all'indietro) è la strategia di inferenza **guidata dall'obiettivo**: si parte da una domanda, si cerca una regola che abbia quella conclusione, e **le sue condizioni diventano sotto-obiettivi**, da cercare tra i fatti o da trattare a loro volta come domande per altre regole. Il ***backtracking*** è il **ritorno all'ultima scelta fatta** per provare l'alternativa successiva, quando un tentativo fallisce.
>
> In altre parole: invece di ricavare tutto ciò che si può, si controlla soltanto ciò che serve per rispondere. Se una strada non porta alla risposta, si torna indietro e se ne prova un'altra.

> **[ANIMAZIONE]** *Mario è nonno di Carla?*
> **Fa capire:** come il *backward chaining* trasforma una domanda in sotto-obiettivi e come torna indietro quando un tentativo fallisce.
> **Scena iniziale (passo 0):** a sinistra i fatti Genitore(mario, anna), Genitore(mario, luigi), Genitore(luigi, carla) e la regola «Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z)»; a destra, in alto, la domanda «Nonno(mario, carla)?» in ambra. Descrizione: «La domanda è: Nonno(mario, carla)? Si parte da qui, non dai fatti.»
> **Passo 1:** dalla domanda scendono due rami: «Genitore(mario, Y)?» e «Genitore(Y, carla)?». Descrizione: «Una regola ha come conclusione Nonno(X, Z): con X = mario e Z = carla, le sue condizioni diventano due sotto-obiettivi.»
> **Passo 2:** il fatto Genitore(mario, anna) si illumina; il primo ramo diventa «Genitore(mario, anna)?» (verde acqua), il secondo «Genitore(anna, carla)?». Descrizione: «Primo sotto-obiettivo: Genitore(mario, Y). Il primo fatto che corrisponde dà Y = anna.»
> **Passo 3:** il secondo ramo diventa rosso con «✗ nessun fatto». Descrizione: «Secondo sotto-obiettivo: Genitore(anna, carla)? Non c'è nessun fatto così: il tentativo fallisce.»
> **Passo 4:** si illumina Genitore(mario, luigi); i rami diventano «Genitore(mario, luigi)?» e «Genitore(luigi, carla)?»; una nota: «anna: già provata, fallita». Descrizione: «Si torna indietro (*backtracking*) e si prova il fatto successivo: Genitore(mario, luigi), quindi Y = luigi.»
> **Passo 5:** si illumina Genitore(luigi, carla); tutto l'albero diventa verde acqua; in basso «Sì: Nonno(mario, carla), con Y = luigi». Descrizione: «Genitore(luigi, carla)? Sì, è un fatto. Tutti i sotto-obiettivi sono soddisfatti: Mario è nonno di Carla.»

#### Quale strategia, e perché logica e controllo sono separati

| | *Forward chaining* | *Backward chaining* |
|---|---|---|
| Parte da | i fatti | una domanda |
| Arriva a | tutte le conclusioni possibili | la risposta a quella domanda |
| Conviene quando | i fatti cambiano e bisogna reagire | c'è una domanda precisa da verificare |
| Esempi | casa smart, sistemi di allarme, monitoraggio | diagnosi («è influenza?»), «Mario è nonno di Carla?» |

In entrambi i casi **il motore inferenziale è lo stesso per qualunque base di conoscenza**. Per cambiare argomento basta cambiare la base di conoscenza, senza toccare il motore. Si dice che **la conoscenza (la logica) e il modo di usarla (il controllo) sono separati**. Lo scienziato Robert Kowalski, uno dei creatori del linguaggio Prolog, lo riassunse nel 1979 con lo slogan «Algoritmo = Logica + Controllo».

> **[SCHEMA]** *Un motore, tante basi di conoscenza*
> Al centro un motore disegnato come un ingranaggio, etichetta «motore inferenziale». Intorno tre «cartucce» che si possono inserire una alla volta: «famiglia» (Genitore, Nonno), «casa smart» (Sera, Buio, Luce), «guasti dello scooter» (NonParte, Batteria, Candela). Una è inserita, le altre due in attesa; una freccia indica che si possono scambiare.

### 8.5 I sistemi esperti

Un medico fa domande («da quanto ha la febbre?»), chiede esami, scarta alcune ipotesi e alla fine fa una diagnosi: è un *backward chaining* umano.

#### Che cos'è un sistema esperto

> **[CONCETTO]** *Sistema esperto*
> Un **sistema esperto** è un **sistema a regole** che rappresenta la conoscenza di **specialisti** di un **campo ristretto** e la usa per risolvere i problemi di quel campo, **spiegando** come arriva alle sue conclusioni.
>
> In altre parole: è un programma che imita il ragionamento di uno specialista umano: la diagnosi di una malattia, la ricerca di un guasto, la configurazione di un prodotto.

Un sistema esperto è fatto di cinque parti:

| Parte | Che cosa contiene o che cosa fa |
|---|---|
| **base di conoscenza** | le regole e i fatti generali del campo, scritti con l'aiuto degli esperti |
| **memoria di lavoro** | **i fatti del caso specifico** (i sintomi di questo paziente, i guasti di questo scooter), che cambiano ogni volta |
| **motore inferenziale** | applica le regole ai fatti, in avanti o all'indietro |
| **interfaccia** | fa le domande all'utente e mostra le risposte |
| **modulo di spiegazione** | **sa dire perché fa una domanda e come è arrivato a una conclusione**, mostrando le regole che ha usato: è una delle grandi forze dei sistemi esperti |

> **[SCHEMA]** *Com'è fatto un sistema esperto*
> Al centro il motore inferenziale (ingranaggio). Sopra, collegata, la base di conoscenza (scaffale con le regole); a destra la memoria di lavoro (lavagna con i fatti del caso); a sinistra l'interfaccia (schermo), collegata all'utente (persona con volto minimo); sotto il modulo di spiegazione (fumetto «perché?» / «come?»). Frecce: utente ↔ interfaccia ↔ motore; motore ↔ base di conoscenza; motore ↔ memoria di lavoro; motore → modulo di spiegazione → interfaccia.

> **[WIDGET]** *Prova tu: il meccanico dello scooter*
> Un piccolo sistema esperto con cinque regole sui guasti di uno scooter (per esempio: «se non si accende e la spia della batteria è accesa, allora la batteria è scarica»; «se si accende ma non parte e c'è benzina, allora controlla la candela»; «se non c'è benzina, allora fai il pieno»). Il widget fa una domanda alla volta («Lo scooter si accende?», «La spia della batteria è accesa?», «C'è benzina?») con i pulsanti sì/no e alla fine dà la diagnosi. Accanto a ogni domanda un pulsante «perché?» mostra la regola che il sistema sta cercando di verificare; accanto alla diagnosi un pulsante «come?» mostra la catena di regole usate.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Un sistema esperto di medicina, bravo come uno specialista, sa consigliarti anche un buon film?»
> **Risposta:** no. Sa ragionare solo nel suo campo ristretto: fuori dalle sue regole non sa niente.

> **[ERRORE TIPICO]**
> ✗ «Un sistema esperto impara dai casi che vede.»
> ✓ Non impara niente: la sua conoscenza l'hanno scritta gli esperti, sotto forma di regole. Se una regola è sbagliata, sbaglia sempre allo stesso modo finché qualcuno non la corregge.

#### Dall'esperto alla regola

Le regole di un sistema esperto non si inventano: si **ricavano dagli esperti**. Lo fa l'**ingegnere della conoscenza**, che intervista lo specialista, gli fa risolvere dei casi ad alta voce, trasforma il suo modo di ragionare in regole e poi le controlla con lui su casi nuovi. È un lavoro lungo e difficile, perché gli esperti spesso **non sanno spiegare** come prendono le decisioni: «lo so per esperienza».

> **[SCHEMA]** *Dall'esperto alla regola*
> Tre passi da sinistra a destra. 1) Un fumetto del medico: «Di solito, se un paziente ha la febbre alta e il batterio nel sangue ha una certa forma, sospetto uno streptococco». 2) L'ingegnere della conoscenza (persona con un blocco note) evidenzia le condizioni e la conclusione. 3) La regola scritta: «SE febbre alta E batterio di forma rotonda in catenelle ALLORA streptococco (certezza 0,7)».

Spesso l'esperto **non è sicuro**: «di solito», «probabilmente».

> **[CONCETTO]** *Fattore di certezza*
> Un **fattore di certezza** è un **numero** associato a una regola che esprime **quanto l'esperto si fida** della sua conclusione: 1 vuol dire «sicuro», 0 «non so», i valori in mezzo «abbastanza sicuro».
>
> In altre parole: è il modo di scrivere il «di solito» dell'esperto dentro la regola. In MYCIN i fattori potevano essere anche negativi, fino a −1, per dire che una conclusione è probabilmente falsa.

È il metodo usato da **MYCIN**, il sistema esperto più famoso, sviluppato all'Università di Stanford nei primi anni '70. MYCIN aiutava i medici a riconoscere i batteri responsabili di **infezioni del sangue** e a scegliere l'**antibiotico**; aveva circa **600 regole**, ciascuna con il suo fattore di certezza, e sapeva spiegare il suo ragionamento. Nelle prove si dimostrò bravo quanto gli specialisti, ma **non fu mai usato negli ospedali**, anche perché non era chiaro chi sarebbe stato responsabile di un suo errore.

> **[FOTO]** *MYCIN* · di riconoscimento
> Didascalia: il libro di Edward Shortliffe (1976) che descriveva MYCIN.
> ![MYCIN](https://m.media-amazon.com/images/I/51vM2FWtduL._UF1000,1000_QL80_.jpg)
> Fonte: https://www.amazon.it/Computer-Based-Medical-Consultations-Artificial-intelligence-eb

> **[ERRORE TIPICO]**
> ✗ «Fattore di certezza 0,7 vuol dire che il 70% dei pazienti ha quella malattia.»
> ✓ È **quanto l'esperto si fida della regola**, non una percentuale misurata sui pazienti.

### 8.6 Cercare: in profondità, in ampiezza, negli scacchi

Quando i tentativi possibili sono tanti, come nel *backward chaining*, il motore deve decidere **in che ordine provarli**.

#### Due ordini di ricerca

> **[CONCETTO]** *Ricerca in profondità e ricerca in ampiezza*
> La **ricerca in profondità** e la **ricerca in ampiezza** sono due ordini di visita di un albero di tentativi. In profondità si segue **un ramo fino in fondo** e, solo se fallisce, si torna indietro e si prova il successivo; in ampiezza si visitano **tutti i nodi di un livello** prima di scendere a quello successivo.
>
> In altre parole: la ricerca in profondità è veloce e usa poca memoria, ma può perdersi in una strada molto lunga; quella in ampiezza trova sempre la soluzione più vicina, ma deve ricordarsi molte strade insieme.

> **[SCHEMA]** *Cercare le chiavi*
> Due alberi uguali affiancati: alla radice «casa», al primo livello tre stanze (cucina, camera, soggiorno), al secondo livello i mobili di ogni stanza (tavolo, cassetto, divano…). Nell'albero di sinistra, «in profondità», i nodi sono numerati nell'ordine in cui si visitano: cucina, poi tutti i mobili della cucina, poi la camera e i suoi mobili…; didascalia «smonto una stanza alla volta». In quello di destra, «in ampiezza», prima tutte le stanze, poi tutti i mobili; didascalia «prima un'occhiata a tutte le stanze, poi i cassetti».

#### I giochi: lo spazio degli stati

Anche i giochi da tavolo si possono affrontare con l'IA simbolica, cercando in un albero.

> **[CONCETTO]** *Spazio degli stati e funzione di valutazione*
> Lo **spazio degli stati** di un problema è l'**insieme degli stati** raggiungibili da quello iniziale, collegati dalle **mosse** possibili. Una **funzione di valutazione** assegna a ogni stato un **numero** che stima quanto è **favorevole** per chi deve muovere.
>
> In altre parole: in un gioco da tavolo ogni posizione è uno stato, e tutte le partite possibili formano un **albero delle mosse**. Per scegliere una mossa il computer esplora l'albero, in profondità, e dà un punteggio alle posizioni che trova con una formula scritta da esperti del gioco.

> **[ANIMAZIONE]** *L'albero del tris*
> **Fa capire:** che un gioco si rappresenta come un albero di stati, che l'albero cresce in fretta e che il computer sceglie la mossa valutando le posizioni.
> **Scena iniziale (passo 0):** una griglia del tris a metà partita, con tre X e due O; sotto, il contatore «posizioni esplorate: 1». Descrizione: «Una partita a tris: tocca alla X. Che mossa scegliere?»
> **Passo 1:** dalla griglia scendono quattro rami, uno per ogni casella libera, ciascuno con la griglia risultante; il contatore sale. Descrizione: «Primo livello: tutte le mosse possibili della X.»
> **Passo 2:** da ogni griglia scendono i rami delle risposte della O; il contatore sale ancora. Descrizione: «Secondo livello: per ogni mossa, tutte le risposte dell'avversario. L'albero si allarga in fretta.»
> **Passo 3:** sotto le foglie compaiono dei punteggi (+1 vittoria, 0 pareggio, −1 sconfitta) e risalgono verso la radice; una delle quattro mosse si illumina in verde acqua. Descrizione: «La funzione di valutazione dà un punteggio a ogni posizione; il computer sceglie la mossa che porta al punteggio migliore, anche se l'avversario risponde nel modo migliore.»
> **Passo 4:** a lato compare un confronto: «tris: al massimo 255.168 partite possibili» / «scacchi: più partite possibili che atomi nell'universo». Descrizione: «Nel tris si può esplorare tutto l'albero; negli scacchi no: bisogna fermarsi a qualche mossa di distanza e fidarsi della funzione di valutazione.»

Il modo in cui, nel passo 3, i punteggi risalgono ha un nome: **minimax**. Il **minimax** è la strategia di scelta della mossa in cui si suppone che chi muove scelga sempre la mossa con il punteggio **massimo** e l'avversario quella con il punteggio **minimo**: così i punteggi risalgono, livello per livello, dalle foglie fino alla radice.

Così nel **1997 Deep Blue**, un supercomputer dell'IBM, ha battuto il campione del mondo di scacchi **Garry Kasparov**. Deep Blue **valutava circa 200 milioni di posizioni al secondo** e la sua funzione di valutazione era stata messa a punto con l'aiuto di grandi maestri di scacchi.

> **[FOTO]** *Deep Blue* · di riconoscimento
> ![Deep Blue](https://cdn-blog.adafruit.com/uploads/2018/05/deepblue.jpg)
> Fonte: https://blog.adafruit.com/2018/05/11/machine-learning-deep-blue-ibm-time-to-open-sour

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Deep Blue ha battuto Kasparov: "capiva" gli scacchi come lui?»
> **Risposta:** no. Esplorava milioni di posizioni al secondo e le valutava con regole scritte da esperti. Gioca benissimo, ma non sa niente del gioco al di là di quelle regole, e non saprebbe giocare nemmeno a dama.

### 8.7 Pregi e limiti delle regole

Nel capitolo 1 abbiamo detto che l'IA simbolica non è l'unico modo di fare intelligenza artificiale. Ora che sappiamo come funziona, la si può confrontare con l'altro.

#### Due modi di fare IA

> **[CONCETTO]** *IA connessionista*
> L'**IA connessionista** è l'approccio all'intelligenza artificiale in cui la conoscenza **non è scritta** come regole, ma **appresa da esempi** da una **rete neurale artificiale**: tante unità semplici collegate da connessioni con **pesi numerici**, che si regolano durante l'addestramento.
>
> In altre parole: invece di scrivere le regole, si mostra alla macchina un'enorme quantità di esempi e la si lascia «imparare» da sola a riconoscere le somiglianze. È l'IA dei riconoscitori di immagini, dei traduttori automatici e dei chatbot.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima dell'animazione)
> «Arriva un'email "H4i v1nt0 un iPh0ne!!": la ferma prima un filtro a regole o un filtro che ha imparato da milioni di email?»
> **Risposta:** probabilmente quello che ha imparato. La regola cerca «hai vinto» scritto giusto e si fa ingannare dai numeri al posto delle lettere; il filtro che ha imparato ha visto migliaia di email truffaldine scritte in tutti i modi.

> **[ANIMAZIONE]** *Due filtri antispam*
> **Fa capire:** la differenza tra una regola scritta da una persona e un modello che ha imparato dagli esempi: la regola è fragile ma sa spiegarsi, il modello si adatta ma non sa dire perché.
> **Scena iniziale (passo 0):** al centro una busta in arrivo. A sinistra il «filtro a regole»: un riquadro con due regole scritte («SE il testo contiene "hai vinto" ALLORA spam», «SE il mittente è sconosciuto E c'è un link ALLORA spam»). A destra il «filtro che ha imparato»: un riquadro con una piccola rete di nodi collegati e, dietro, una pila di mille email con l'etichetta «esempi: spam / non spam». Descrizione: «Due filtri antispam: uno con regole scritte da una persona, uno che ha imparato da mille email.»
> **Passo 1:** arriva l'email «Hai vinto un iPhone! Clicca qui»; entrambi i filtri si illuminano di rosso: «spam». Descrizione: «Un'email truffaldina classica: tutti e due la fermano.»
> **Passo 2:** arriva l'email «H4i v1nt0 un iPh0ne!!»; il filtro a regole resta grigio («non spam»: la regola non la riconosce), il filtro che ha imparato si illumina di rosso. Descrizione: «Con i numeri al posto delle lettere la regola non scatta; il modello, che ha visto tanti esempi simili, la riconosce lo stesso.»
> **Passo 3:** su entrambi compare il pulsante «perché?». Il filtro a regole mostra la regola che è scattata nel passo 1; il filtro che ha imparato mostra solo dei numeri sui collegamenti della rete e la scritta «0,97 spam». Descrizione: «Ma perché hanno deciso così? Il filtro a regole sa indicare la regola; il modello sa dire solo quanto è sicuro, non perché.»

| | IA simbolica | IA connessionista |
|---|---|---|
| Da dove viene la conoscenza | la scrivono le persone, come fatti e regole | la macchina la ricava da moltissimi esempi |
| Quanti dati servono | pochi: basta la conoscenza dell'esperto | moltissimi esempi |
| Sa spiegare le sue decisioni? | sì: mostra le regole usate | di solito no: è una «scatola nera» |
| Casi nuovi, imprevisti | si blocca o sbaglia | spesso se la cava |
| Può sbagliare? | solo se le regole o i fatti sono sbagliati | sì, anche in modi difficili da prevedere |
| Esempi | sistemi esperti, DLV, antifrode, configuratori | riconoscimento di immagini, traduttori, chatbot |

#### I pregi delle regole

Un sistema a regole è una **scatola trasparente**: **si può seguire passo per passo il ragionamento che ha portato a una decisione** e controllare quale regola è scattata. Una rete neurale invece è spesso una **scatola nera**: dà una risposta, ma non sa dire perché.

> **[SCHEMA]** *Scatola trasparente e scatola nera*
> La stessa domanda («concedo il prestito a Mario?») entra in due scatole. A sinistra una scatola di vetro: dentro si vedono tre regole, e quella che scatta («SE reddito sotto la soglia E altri debiti ALLORA prestito negato») è evidenziata; esce «no, per questa regola». A destra una scatola nera, chiusa: esce solo «no (91%)».

Gli altri pregi vengono dallo stesso fatto, che le conclusioni sono dedotte con la logica. C'è la **precisione**: se le regole e i fatti sono giusti, le conclusioni sono **sicuramente giuste**. Bastano **pochi dati**: non servono milioni di esempi, basta la conoscenza degli esperti. E c'è la **certificazione**: un sistema a regole si può controllare regola per regola, ed è per questo che si usa dove una decisione va **giustificata e certificata**, nell'aviazione, nelle ferrovie, nel diritto, nelle banche.

È anche ciò che chiede la legge. La **legge europea sull'intelligenza artificiale** (*AI Act*, 2024) stabilisce che i sistemi di IA **ad alto rischio** (per esempio quelli che decidono su un prestito, un'assunzione o l'ammissione a una scuola) siano **trasparenti** e **sotto il controllo di una persona**: chi subisce una decisione deve poter capire come è stata presa.

> **[ERRORE TIPICO]**
> ✗ «Le reti neurali sono meglio delle regole in tutto.»
> ✓ Dove una decisione va **spiegata, controllata e certificata**, si preferiscono ancora le regole. I due approcci sono bravi in cose diverse.

#### I limiti delle regole

I sistemi a regole hanno anche limiti seri:

| Limite | Che cosa vuol dire | Esempio |
|---|---|---|
| **rigidità** | **funzionano solo nei casi previsti da chi ha scritto le regole**; davanti a una situazione nuova si bloccano o sbagliano | il filtro antispam con «H4i v1nt0» |
| **collo di bottiglia della conoscenza** | **scrivere le regole è lento e costoso**: bisogna ricavarle dagli esperti una per una, e gli esperti spesso non sanno spiegare come ragionano | l'ingegnere della conoscenza di MYCIN |
| **niente apprendimento** | **un sistema a regole non migliora con l'esperienza**: se il mondo cambia, qualcuno deve riscrivere le regole | un sistema esperto che sbaglia sempre allo stesso modo |
| **esplosione combinatoria** | con molte regole e molti fatti, le combinazioni da provare diventano troppe | l'albero degli scacchi |
| **buon senso** | le cose «ovvie» che ogni persona sa sono tantissime, e nessuno riesce a scriverle tutte | l'acqua bagna, un bicchiere che cade si rompe |

> **[SCHEMA]** *Il collo di bottiglia della conoscenza*
> Un imbuto. Sopra, una nuvola grande con la conoscenza di un medico esperto (icone di libri, casi, esperienza, intuizioni). Nel collo stretto, l'ingegnere della conoscenza al lavoro. Sotto, poche gocce: «3 regole al giorno».

C'è poi una sorpresa, che prende il nome dal ricercatore di robotica Hans Moravec (1988): il **paradosso di Moravec**. **Ciò che per noi è difficile, per un computer è facile, e ciò che per noi è facile, per un computer è difficilissimo.**

| Per noi difficile, per il computer facile | Per noi facile, per il computer difficile |
|---|---|
| giocare a scacchi da campione | riconoscere la faccia di un amico |
| fare calcoli enormi | camminare su un terreno accidentato |
| dimostrare un teorema di logica | piegare una maglietta |
| ricordare milioni di dati | capire una battuta |

Il motivo è che le abilità «facili» le abbiamo imparate in milioni di anni di evoluzione e le usiamo senza sapere come: per questo nessuno le sa scrivere in regole.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Che cosa è più difficile per un computer: battere il campione del mondo di scacchi o piegare una maglietta?»
> **Risposta:** piegare una maglietta. Il campione di scacchi è stato battuto nel 1997; i robot che piegano bene i vestiti sono ancora una sfida.

> **[NELLA STORIA]** *Gli inverni dell'IA*
> Questi limiti hanno avuto conseguenze anche nella storia dell'IA. Due volte, a metà degli anni '70 e alla fine degli anni '80, le promesse non mantenute fecero crollare la fiducia e i finanziamenti: sono gli **inverni dell'IA**. Il secondo arrivò dopo la grande stagione dei sistemi esperti e il fallimento del progetto giapponese della **Quinta generazione** (1982–1992), che voleva costruire computer intelligenti basati su Prolog e sui sistemi a regole. Nel 1984 lo scienziato Douglas Lenat iniziò invece **Cyc**, il tentativo di scrivere a mano **tutto il buon senso** in una gigantesca base di conoscenza: dopo decenni di lavoro e milioni di regole, il traguardo è ancora lontano.

> **[RICORDA]**
> - L'IA nasce nel 1956 a Dartmouth; per l'**ipotesi del sistema fisico di simboli** di Newell e Simon, una macchina che manipola simboli secondo regole ha i mezzi necessari e sufficienti per l'intelligenza. I primi successi (*Logic Theorist*, SHRDLU) arrivano in mondi piccoli e ben definiti.
> - Una **base di conoscenza** contiene **fatti** (formule atomiche senza variabili) e **regole** (condizioni in AND → una conclusione), e a differenza di un database **ricava fatti che nessuno ha scritto**. Le regole sono **clausole di Horn**, scritte «**testa se corpo**»; la **risoluzione** è la regola con cui i computer dimostrano in automatico.
> - La conoscenza si può organizzare anche in **reti semantiche** (con l'**ereditarietà** lungo le relazioni «è un»), ***frame*** (schede con valori predefiniti) e **ontologie**; i **grafi della conoscenza** come Wikidata ne sono la versione gigante.
> - Il **motore inferenziale** applica le regole qualunque sia il contenuto: logica e controllo sono separati. Il ***forward chaining*** parte dai fatti e si ferma quando un giro non aggiunge niente (ciclo riconoscimento, scelta, esecuzione); il ***backward chaining*** parte dalla domanda, la divide in sotto-obiettivi e fa ***backtracking*** se un tentativo fallisce.
> - Un **sistema esperto** imita uno specialista in un campo ristretto: base di conoscenza, memoria di lavoro, motore inferenziale, interfaccia e modulo di spiegazione. Le regole le ricava l'**ingegnere della conoscenza**; i **fattori di certezza** dicono quanto l'esperto si fida di una regola, come in **MYCIN**.
> - I tentativi si esplorano **in profondità** o **in ampiezza**. Un gioco è uno **spazio degli stati**: il computer esplora l'albero delle mosse, valuta le posizioni con una **funzione di valutazione** e sceglie con il **minimax**. Così Deep Blue ha battuto Kasparov nel 1997.
> - Le regole sono **trasparenti**, **precise**, richiedono **pochi dati** e si possono **certificare**; l'**IA connessionista** impara dagli esempi e si adatta, ma è una scatola nera. Le regole però sono **rigide**, costose da scrivere (**collo di bottiglia**), **non imparano** e non catturano il **buon senso**; per il **paradosso di Moravec** ciò che per noi è facile è difficile per un computer.

---

## 9. DLV: costruire una base di conoscenza

*Scrivere fatti e regole in un vero linguaggio e lasciare che il computer ricavi tutto ciò che ne segue. Un unico esempio accompagna tutto il capitolo: lo zoo.*

> **Nota per la fase 2:** tutto il codice di questo capitolo è stato provato con il DLV classico (build del 17 dicembre 2012), che si scarica dal sito di DLVSystem; le risposte riportate sono quelle stampate da DLV.

### 9.1 Programmare descrivendo: DLV

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «In Flowgorithm dici al computer che cosa fare, passo per passo. In DLV non scrivi nessun passo: come fa a trovare la risposta?»
> **Risposta:** dentro DLV c'è un motore inferenziale (capitolo 8) che applica le regole ai fatti finché non ricava più niente di nuovo.

#### Imperativo e dichiarativo

> **[CONCETTO]** *Programmazione imperativa e dichiarativa*
> La **programmazione imperativa** e la **programmazione dichiarativa** sono due **paradigmi** di programmazione. Nella prima il programma è una **sequenza di istruzioni** che dicono **come** calcolare il risultato; nella seconda il programma descrive **che cosa è vero**, con fatti e regole, e il risultato lo ricava da solo l'**interprete** del linguaggio.
>
> In altre parole: in Flowgorithm si scrivono istruzioni in ordine, cicli, condizioni. In DLV si scrivono fatti e regole, in qualunque ordine: **il programma descrive il mondo, e il computer ricava da solo tutto ciò che ne segue**.

| | Flowgorithm (imperativo) | DLV (dichiarativo) |
|---|---|---|
| Che cosa si scrive | i passi da eseguire | fatti e regole |
| L'ordine conta? | sì | no |
| Problema: «quali animali sono mammiferi?» | un ciclo su tutti gli animali, con un «Se ha il pelo…» e una variabile da stampare | `mammifero(X) :- ha_pelo(X).` |
| Chi trova la risposta | il programma, seguendo i passi | il motore di DLV |

DLV appartiene a una famiglia di linguaggi logici: **Prolog** (1972), il primo; **Datalog**, usato nelle basi di dati; e l'***Answer Set Programming***, nato negli anni '90, di cui DLV è uno dei sistemi più importanti. DLV è stato sviluppato a partire dalla fine degli anni '90 all'**Università della Calabria**, dal gruppo di Nicola Leone, insieme al Politecnico di Vienna.

#### Il programma e la sua risposta

Un programma DLV è un semplice **file di testo** con estensione `.dl` (per esempio `zoo.dl`), scritto con qualunque editor, anche il Blocco note. Si esegue dal terminale con il comando `dlv zoo.dl`. Le righe che iniziano con `%` sono **commenti**: DLV le ignora, servono a chi legge.

> **[CONCETTO]** *Answer set*
> Un ***answer set*** di un programma è un insieme di formule atomiche che **contiene tutti i fatti** del programma, **rispetta ogni regola** (se il corpo è vero, c'è anche la testa) e ogni vincolo, e **non contiene niente che non sia necessario**.
>
> In altre parole: è l'insieme di tutto ciò che è vero secondo il programma, cioè i fatti scritti più quelli ricavati dalle regole. DLV lo stampa tra parentesi graffe.

> **[SCHEMA]** *Come si usa DLV*
> Da sinistra a destra: un foglio «zoo.dl» con alcune righe di fatti e regole; una freccia verso una finestra del terminale con il comando `dlv zoo.dl`; una freccia verso un riquadro con l'*answer set* tra parentesi graffe, `{ha_pelo(leone), …, mammifero(leone), …}`, con i fatti scritti in grigio e quelli ricavati evidenziati in verde acqua.

### 9.2 I fatti

Un **fatto** si scrive come una formula atomica (capitolo 5) seguita da un **punto**:

```
% caratteristiche degli animali (predicati con un argomento)
ha_pelo(leone).    ha_pelo(gazzella).   ha_pelo(topo).    ha_pelo(orso).
ha_piume(aquila).  ha_piume(canarino).  ha_piume(pinguino).
ha_squame(serpente).
allatta(delfino).
depone_uova(aquila).  depone_uova(canarino).  depone_uova(pinguino).  depone_uova(serpente).
pianta(erba).  pianta(grano).  pianta(bacche).

% relazioni (predicati con più argomenti)
mangia(leone, gazzella).   mangia(gazzella, erba).   mangia(aquila, serpente).
mangia(serpente, topo).    mangia(topo, grano).      mangia(canarino, grano).
peso(leone, 190).   peso(gazzella, 25).   peso(aquila, 5).   peso(topo, 1).
vive_in(leone, savana).   vive_in(gazzella, savana).   vive_in(aquila, montagna).
```

Le regole di scrittura sono poche e rigide:
- **predicati e costanti si scrivono in minuscolo** (`ha_pelo`, `leone`); le parole composte si uniscono con il trattino basso (`depone_uova`);
- **ogni fatto termina con un punto**;
- un predicato può avere **un argomento** (una proprietà: `ha_pelo(leone)`) o **più argomenti** (una relazione: `mangia(leone, gazzella)`), e **l'ordine degli argomenti conta** (capitolo 5): `mangia(leone, gazzella)` non è `mangia(gazzella, leone)`;
- gli argomenti possono essere anche **numeri interi**, come in `peso(leone, 190)`. Nel DLV classico i numeri devono essere **positivi o zero**: un numero negativo non è accettato, perché il segno `-` serve alla negazione forte (9.5). Per una temperatura sotto zero conviene usare un'altra scala, per esempio i gradi Kelvin.

Senza regole, DLV risponde con un *answer set* che contiene soltanto i fatti scritti.

> **[ERRORE TIPICO]**
> ✗ «Scrivo `Mammifero(Leone).`»
> ✓ In DLV predicati e costanti vanno **in minuscolo**: con la maiuscola, `Leone` sarebbe una **variabile** (9.3). E ogni fatto e ogni regola finiscono con il **punto**: senza, DLV segnala un errore di sintassi.

### 9.3 Le regole

Una **regola** si scrive **testa `:-` corpo, punto**: a sinistra la conclusione, a destra le condizioni. Il simbolo `:-` si legge «**se**». È la forma «testa se corpo» delle clausole di Horn (capitolo 8).

```
mammifero(X) :- ha_pelo(X).
```

«X è un mammifero **se** X ha il pelo.» **Le variabili si scrivono con la maiuscola** (`X`, `Y`, `P`) e **valgono per tutti** (capitolo 6): DLV applica la regola a ogni animale che ha il pelo.

#### I connettivi con le regole

Con le regole si costruiscono tutti i connettivi del capitolo 2.

> **[ESEMPIO]** *AND nelle condizioni*
> Le condizioni del corpo si separano con la **virgola**, che vale «e». «X è un rettile se ha le squame **e** depone le uova.»

```
rettile(X) :- ha_squame(X), depone_uova(X).
```

> **[ESEMPIO]** *OR nelle condizioni*
> Si scrivono **più regole con la stessa testa**: basta che una delle due scatti. «X è un mammifero se ha il pelo **oppure** se allatta»: così anche il delfino, che non ha il pelo, risulta un mammifero.

```
mammifero(X) :- ha_pelo(X).
mammifero(X) :- allatta(X).
```

> **[ESEMPIO]** *AND nella conclusione*
> In DLV la testa di una regola **non può contenere un «e»**. Per dire che dalle stesse condizioni seguono due conclusioni si scrivono **due regole con lo stesso corpo**. «Un carnivoro che pesa più di 100 kg è grande **e** pericoloso.»

```
grande(X) :- carnivoro(X), peso(X, P), P > 100.
pericoloso(X) :- carnivoro(X), peso(X, P), P > 100.
```

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Se scrivo due regole con la stessa testa, DLV le usa tutte e due o solo la prima, come in un "Se… altrimenti"?»
> **Risposta:** tutte e due: in DLV l'ordine delle regole non conta, e basta che una delle due scatti. Insieme fanno un OR.

#### Regole a strati e confronti

Le regole possono usare le conclusioni di altre regole, e così si costruisce la conoscenza a strati:

```
animale(X) :- mammifero(X).
animale(X) :- uccello(X).
animale(X) :- rettile(X).
uccello(X) :- ha_piume(X).
carnivoro(X) :- mangia(X, Y), animale(Y).
erbivoro(X) :- mangia(X, Y), pianta(Y).
```

**I confronti** si scrivono nel corpo con `<`, `>`, `<=`, `>=`, `=` e `!=` («diverso da»):
- `piccolo(X) :- peso(X, P), P < 10.` «X è piccolo se pesa meno di 10 kg.»
- `competono(X, Y) :- mangia(X, Z), mangia(Y, Z), X != Y.` «Due animali competono se mangiano la stessa cosa e **sono diversi**.» Senza `X != Y` ogni animale risulterebbe in competizione con sé stesso.

> **[ANIMAZIONE]** *DLV al lavoro*
> **Fa capire:** che DLV applica tutte le regole ai fatti, giro dopo giro, aggiungendo all'*answer set* ogni fatto ricavato, finché non cambia più niente.
> **Scena iniziale (passo 0):** a sinistra un piccolo programma: i fatti `ha_pelo(leone).`, `allatta(delfino).`, `ha_piume(aquila).`, `mangia(leone, gazzella).`, `ha_pelo(gazzella).` e le regole `mammifero(X) :- ha_pelo(X).`, `mammifero(X) :- allatta(X).`, `uccello(X) :- ha_piume(X).`, `animale(X) :- mammifero(X).`, `carnivoro(X) :- mangia(X, Y), animale(Y).`. A destra l'*answer set* con i soli fatti, in grigio. In alto «giro 1». Descrizione: «All'inizio l'*answer set* contiene solo i fatti.»
> **Passo 1:** si evidenziano le due regole di `mammifero`; nell'*answer set* compaiono in verde acqua `mammifero(leone)`, `mammifero(gazzella)`, `mammifero(delfino)`, e con la regola di `uccello` anche `uccello(aquila)`. Descrizione: «Primo giro: scattano le regole che usano solo fatti. Il delfino è un mammifero grazie alla seconda regola.»
> **Passo 2:** «giro 2»; si evidenzia la regola di `animale`: compaiono `animale(leone)`, `animale(gazzella)`, `animale(delfino)`. Descrizione: «Secondo giro: ora ci sono i mammiferi, e scatta la regola degli animali.»
> **Passo 3:** «giro 3»; si evidenzia la regola di `carnivoro`: compare `carnivoro(leone)`. Descrizione: «Terzo giro: il leone mangia la gazzella, che ora risulta un animale: il leone è carnivoro.»
> **Passo 4:** «giro 4»; nessuna regola aggiunge niente; l'*answer set* si incornicia. Descrizione: «Un giro senza novità: DLV si ferma e stampa l'*answer set*.»

#### Le regole sicure

> **[CONCETTO]** *Regola sicura*
> Una regola è **sicura** se **ogni sua variabile compare almeno una volta in una condizione «normale» del corpo**, cioè senza `not` davanti e fuori dai confronti.
>
> In altre parole: è quella condizione che dice a DLV **tra quali oggetti cercare** i valori della variabile. Se manca, DLV non sa a chi applicare la regola: prenderebbe in considerazione qualunque costante del programma, anche il numero 190 o la parola «savana». Per questo **rifiuta la regola** con l'errore «Rule is not safe».

> **[ERRORE TIPICO]**
> ✗ «`selvatico(X) :- not domestico(X).` va bene: è selvatico ciò che non è domestico.»
> ✓ È una **regola non sicura**: X compare solo dopo `not`, e DLV non sa tra quali oggetti cercarlo (dovrebbe dire che anche la savana e il numero 190 sono selvatici?). Bisogna aggiungere una condizione normale che dica di chi si parla: `selvatico(X) :- animale(X), not domestico(X).`

### 9.4 Regole riflessive, simmetriche e transitive

Le proprietà delle relazioni del capitolo 5 si scrivono come regole. Ognuna aggiunge alla relazione le coppie che le mancano.

#### Riflessiva

Due animali diversi sono nello stesso habitat se vivono nello stesso posto; la regola riflessiva aggiunge che ogni animale è nello stesso habitat di sé stesso.

```
stesso_habitat(X, Y) :- vive_in(X, H), vive_in(Y, H), X != Y.
stesso_habitat(X, X) :- vive_in(X, H).
```

#### Simmetrica

Se la relazione vale in un verso, vale anche nell'altro. Con i fatti `confina(savana, foresta).` e `confina(foresta, montagna).`, la regola simmetrica ricava anche `confina(foresta, savana)` e `confina(montagna, foresta)`, che nessuno ha scritto.

```
confina(X, Y) :- confina(Y, X).
```

#### Transitiva e ricorsiva

Se la relazione vale tra X e Y e tra Y e Z, vale anche tra X e Z. «Se X sta sopra Y nella catena alimentare e Y sta sopra Z, allora X sta sopra Z.»

```
sopra(X, Y) :- mangia(X, Y).
sopra(X, Z) :- sopra(X, Y), sopra(Y, Z).
```

La regola transitiva è **ricorsiva**: una regola è **ricorsiva** quando usa nel corpo lo stesso predicato che ha nella testa. Insieme alla regola di partenza, che trasforma ogni `mangia` in un `sopra`, basta a ricavare **tutta la catena alimentare** da pochi fatti «mangia».

> **[ANIMAZIONE]** *La catena alimentare*
> **Fa capire:** come una regola ricorsiva ricava, giro dopo giro, tutte le relazioni che seguono dai fatti, e che DLV si ferma quando non c'è più niente di nuovo.
> **Scena iniziale (passo 0):** a sinistra il programma: `mangia(aquila, serpente).`, `mangia(serpente, topo).`, `mangia(topo, grano).`, la regola 1 `sopra(X, Y) :- mangia(X, Y).` e la regola 2 (ricorsiva) `sopra(X, Z) :- sopra(X, Y), sopra(Y, Z).`. A destra quattro riquadri in colonna, aquila, serpente, topo, grano, ancora senza frecce; in basso il contatore «*answer set*: solo i fatti». Descrizione: «Tre fatti su chi mangia chi e due regole. La regola 2 usa sopra anche nel corpo: è ricorsiva.»
> **Passo 1:** si evidenzia la regola 1; compaiono tre frecce ambra tra elementi vicini (aquila → serpente, serpente → topo, topo → grano); contatore «giro 1: +3 fatti». Descrizione: «Giro 1, regola 1: ogni mangia diventa un sopra. Tre fatti nuovi.»
> **Passo 2:** si evidenzia la regola 2; le frecce vecchie diventano grigie, compaiono due frecce ambra più lunghe (aquila → topo, serpente → grano); «giro 2: +2 fatti». Descrizione: «Giro 2, regola 2: aquila sta sopra serpente e serpente sta sopra topo, quindi aquila sta sopra topo. Allo stesso modo serpente sta sopra grano.»
> **Passo 3:** compare la freccia più lunga (aquila → grano); «giro 3: +1 fatto». Descrizione: «Giro 3, di nuovo la regola 2: aquila sta sopra topo e topo sta sopra grano, quindi aquila sta sopra grano.»
> **Passo 4:** tutte le frecce grigie, il contatore diventa verde acqua: «giro 4: nessun fatto nuovo, fine». Descrizione: «Giro 4: nessuna regola aggiunge fatti nuovi. DLV si ferma: la ricorsione non è un ciclo infinito.»

> **[ERRORE TIPICO]**
> ✗ «Una regola che usa sé stessa va in loop, come un ciclo infinito.»
> ✓ DLV **si ferma quando un giro non aggiunge fatti nuovi** (capitolo 8): i fatti possibili sono in numero finito, quindi prima o poi non ce ne sono più da aggiungere.

### 9.5 Negazione debole e negazione forte

In DLV ci sono **due modi di dire «non»**, e non vanno confusi.

#### Due «non»

> **[CONCETTO]** *Negazione debole e negazione forte*
> La **negazione debole**, **`not a`**, è vera quando **a non appartiene all'*answer set***: vuol dire «**non risulta**». La **negazione forte**, **`-a`**, è una formula che afferma che **a è falsa**: vuol dire «**è falso che**», e come ogni altra formula deve **risultare** dai fatti o dalle regole.
>
> In altre parole: la negazione debole è l'ipotesi del mondo chiuso del capitolo 7: ciò che non si può ricavare si considera falso. La negazione forte invece va scritta esplicitamente: dice che una cosa **non** vale, non solo che non si sa.

```
domestico(canarino).
selvatico(X) :- animale(X), not domestico(X).
```

«X è selvatico se è un animale e **non risulta** che sia domestico.» Il leone è selvatico non perché qualcuno l'abbia scritto, ma perché da nessuna parte risulta domestico. `not` si può usare **solo nel corpo** delle regole.

```
-vola(pinguino).
```

«È falso che il pinguino voli.» A differenza di `not`, la negazione forte si può usare anche nei fatti e nelle teste delle regole.

#### Non risulta o è falso?

La differenza si vede con una domanda su cui il programma non dice niente. Nello zoo non c'è nessuna informazione sul volo del leone: `vola(leone)` non risulta, ma non risulta nemmeno `-vola(leone)`. Per `not` il leone «non vola», perché non risulta; con la negazione forte, invece, **non sappiamo**.

| | `not vola(X)` (negazione debole) | `-vola(X)` (negazione forte) |
|---|---|---|
| Significa | «non risulta che X voli» | «è falso che X voli» |
| Dove si usa | solo nel corpo delle regole | nei fatti, nelle teste e nei corpi |
| Per il leone (nessuna informazione) | vero: non risulta | falso: nessuno ha detto che non vola |

Insieme permettono di scrivere la regola del pinguino del capitolo 7:

```
vola(X) :- uccello(X), not -vola(X).
```

«Un uccello vola, **a meno che non risulti che non vola**.» L'aquila e il canarino volano; il pinguino no, perché `-vola(pinguino)` è un fatto. Se domani si scopre un altro uccello che non vola, basta aggiungere un fatto, senza toccare la regola.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Il programma non dice niente sul fatto che il leone voli. Chiedendo a DLV "vola il leone?", che cosa risponde? E chiedendo "è falso che il leone voli?"»
> **Risposta:** risponde «no» a tutte e due: `vola(leone)` non risulta, ma non risulta nemmeno `-vola(leone)`. Il programma semplicemente non lo sa.

> **[ERRORE TIPICO]**
> ✗ «`not vola(leone)` e `-vola(leone)` sono la stessa cosa.»
> ✓ `not` vuol dire «**non risulta**», `-` vuol dire «**è falso che**». Se il programma non dice niente sul leone, `not vola(leone)` è vero, mentre `-vola(leone)` non risulta.

### 9.6 Più mondi possibili: disgiunzione e vincoli

Finora ogni programma aveva un solo *answer set*. Con la disgiunzione nella testa le cose cambiano: DLV costruisce più mondi possibili, e i vincoli scartano quelli che non devono esistere.

#### La disgiunzione

La **disgiunzione** si scrive con la lettera **`v`** («vel», il «o» del capitolo 2):

```
diurno(X) v notturno(X) :- uccello(X).
```

«Ogni uccello è diurno **oppure** notturno.» DLV non sa quale delle due sia vera, e allora **costruisce un *answer set* per ogni scelta possibile**: uno in cui l'aquila è diurna, uno in cui è notturna, e così via per ogni uccello. Con tre uccelli e due scelte ciascuno, gli *answer set* sono 2 × 2 × 2 = **8**. Ogni *answer set* è **un mondo possibile**, coerente con tutto ciò che il programma dice.

DLV sceglie sempre **il minimo indispensabile**: in un *answer set* un uccello è diurno **o** notturno, mai tutte e due le cose, perché nessuna regola lo obbliga.

> **[SCHEMA]** *Un mondo per ogni scelta*
> In alto la regola `diurno(X) v notturno(X) :- uccello(X).` e i tre uccelli (aquila, canarino, pinguino). Sotto, otto riquadri piccoli in due file, numerati da 1 a 8: in ognuno i tre uccelli con un sole (diurno) o una luna (notturno), in tutte le combinazioni possibili.

#### I vincoli

> **[CONCETTO]** *Vincolo*
> Un **vincolo** è una **regola senza testa**: inizia direttamente con `:-` e **scarta ogni *answer set* in cui il suo corpo è vero**.
>
> In altre parole: un vincolo dice **che cosa non deve mai succedere**, e si legge «non può essere che…».

```
canta_di_giorno(canarino).
:- notturno(X), canta_di_giorno(X).
```

«Non può essere che un animale che canta di giorno sia notturno.» Il vincolo elimina i mondi possibili sbagliati nati dalla disgiunzione: degli 8 *answer set* restano solo i 4 in cui il canarino è diurno.

> **[SCHEMA]** *Il vincolo che scarta*
> Gli 8 riquadri dello schema precedente. Il vincolo `:- notturno(X), canta_di_giorno(X).` passa sopra come un filtro: i 4 riquadri in cui il canarino ha la luna si sbarrano in rosso, i 4 in cui ha il sole restano in verde acqua.

I vincoli servono anche a **controllare che la base di conoscenza sia coerente**:
- `:- peso(X, P), P <= 0.` «Nessun animale può pesare zero o meno.»
- `:- pianta(X), animale(X).` «Niente può essere insieme una pianta e un animale.»

Se un vincolo è violato in **tutti** i casi, DLV **non trova nessun *answer set* e non stampa niente**: la base di conoscenza è **incoerente**. Di solito vuol dire che c'è un errore, nei fatti o nel vincolo stesso.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Il programma ha il vincolo `:- carnivoro(X), erbivoro(X).` Aggiungo l'orso, che mangia sia pesce sia bacche, e DLV non stampa più niente. Perché?»
> **Risposta:** l'orso risulta sia carnivoro sia erbivoro e viola il vincolo: non esiste più nessun *answer set*. Ma l'errore è nel vincolo, non nell'orso: esistono gli animali onnivori.

### 9.7 Le query: chiedere a DLV

Un *answer set* può essere molto lungo. Per avere una risposta precisa si fa una **domanda**, la **query**, che si scrive **in fondo al programma** e termina con il **punto interrogativo**.

#### Query chiuse e aperte

> **[CONCETTO]** *Query chiusa e query aperta*
> Una **query** è una formula atomica seguita dal **punto interrogativo**. È **chiusa** se **non ha variabili** e chiede se una cosa è vera; è **aperta** se **ha una variabile** e chiede **per quali oggetti** è vera.
>
> In altre parole: `carnivoro(leone)?` chiede «il leone è carnivoro?»; `carnivoro(X)?` chiede «chi è carnivoro?».

#### *Brave* e *cautious*

Quando gli *answer set* sono più di uno (9.6), una cosa può essere vera in alcuni mondi possibili e falsa in altri. Per questo, quando si fa una query, si dice a DLV **come ragionare**, con un'opzione nel comando:
- il ragionamento ***brave*** («coraggioso»), con `dlv -brave zoo.dl`: la risposta è sì se la query è vera **in almeno un** *answer set*. «È possibile?»
- il ragionamento ***cautious*** («prudente»), con `dlv -cautious zoo.dl`: la risposta è sì solo se la query è vera **in tutti** gli *answer set*. «È sicuro?»

Le risposte di DLV sono molto chiare. Per una query chiusa scrive se è vera o falsa nel modo scelto; per una query aperta elenca gli oggetti per cui è vera.

| Query | `dlv -brave zoo.dl` | `dlv -cautious zoo.dl` |
|---|---|---|
| `carnivoro(leone)?` | `carnivoro(leone) is bravely true.` | `carnivoro(leone) is cautiously true.` |
| `diurno(pinguino)?` | `diurno(pinguino) is bravely true.` | `diurno(pinguino) is cautiously false.` |
| `carnivoro(X)?` | `leone aquila pinguino serpente delfino` | `leone aquila pinguino serpente delfino` |
| `notturno(X)?` | `aquila pinguino` | (nessuno) |

La tabella mostra il punto chiave: **quando un fatto non dipende dalla disgiunzione** (il leone è carnivoro in ogni mondo possibile) **le due risposte coincidono**; **quando dipende da una scelta**, *brave* e *cautious* rispondono in modo diverso. Il pinguino è diurno in qualche mondo possibile (*brave*: sì), ma non in tutti (*cautious*: no).

Due cose da ricordare:
- DLV considera **una sola query per volta**: se ce ne sono due nel programma, usa l'ultima. Per fare un'altra domanda si cambia la query e si esegue di nuovo;
- la query si scrive come un fatto con il punto interrogativo al posto del punto: `carnivoro(leone)?`, senza altri simboli davanti.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Nello zoo il canarino canta di giorno, quindi è diurno; aquila e pinguino possono essere diurni o notturni. "Il pinguino è notturno?": che cosa risponde DLV con *brave*? E con *cautious*?»
> **Risposta:** con *brave* sì, perché c'è almeno un mondo possibile in cui il pinguino è notturno; con *cautious* no, perché non lo è in tutti.

> **[ERRORE TIPICO]**
> ✗ «Con *cautious* DLV ha risposto "false": quindi il pinguino non è diurno.»
> ✓ «*Cautiously false*» vuol dire che **non è diurno in tutti** i mondi possibili, non che è notturno. Con *brave* la stessa query risponde «true»: il pinguino **può** essere diurno.

#### Il programma completo

> **[ESEMPIO]** *Il programma completo dello zoo*
> Tutti i pezzi del capitolo messi insieme (provato con il DLV classico: 4 *answer set*; le risposte della tabella del 9.7 vengono da questo programma, con la query aggiunta in fondo).

```
% ----- FATTI -----
ha_pelo(leone). ha_pelo(gazzella). ha_pelo(topo). ha_pelo(orso).
ha_piume(aquila). ha_piume(canarino). ha_piume(pinguino).
ha_squame(serpente).
allatta(delfino).
depone_uova(aquila). depone_uova(canarino). depone_uova(pinguino). depone_uova(serpente).
pianta(erba). pianta(grano). pianta(bacche).
animale(pesce).
domestico(canarino).
canta_di_giorno(canarino).
-vola(pinguino).
mangia(leone, gazzella). mangia(gazzella, erba). mangia(aquila, serpente).
mangia(serpente, topo). mangia(topo, grano). mangia(canarino, grano).
mangia(pinguino, pesce). mangia(delfino, pesce).
peso(leone, 190). peso(gazzella, 25). peso(aquila, 5). peso(serpente, 2).
peso(topo, 1). peso(canarino, 1). peso(pinguino, 30). peso(delfino, 150).
vive_in(leone, savana). vive_in(gazzella, savana). vive_in(pinguino, antartide).
vive_in(aquila, montagna). vive_in(serpente, montagna). vive_in(delfino, mare).
confina(savana, foresta). confina(foresta, montagna).
% ----- REGOLE -----
mammifero(X) :- ha_pelo(X).
mammifero(X) :- allatta(X).
uccello(X) :- ha_piume(X).
rettile(X) :- ha_squame(X), depone_uova(X).
animale(X) :- mammifero(X).
animale(X) :- uccello(X).
animale(X) :- rettile(X).
carnivoro(X) :- mangia(X, Y), animale(Y).
erbivoro(X) :- mangia(X, Y), pianta(Y).
grande(X) :- carnivoro(X), peso(X, P), P > 100.
pericoloso(X) :- carnivoro(X), peso(X, P), P > 100.
piccolo(X) :- peso(X, P), P < 10.
competono(X, Y) :- mangia(X, Z), mangia(Y, Z), X != Y.
stesso_habitat(X, Y) :- vive_in(X, H), vive_in(Y, H), X != Y.
stesso_habitat(X, X) :- vive_in(X, H).
confina(X, Y) :- confina(Y, X).
sopra(X, Y) :- mangia(X, Y).
sopra(X, Z) :- sopra(X, Y), sopra(Y, Z).
selvatico(X) :- animale(X), not domestico(X).
vola(X) :- uccello(X), not -vola(X).
diurno(X) v notturno(X) :- uccello(X).
% ----- VINCOLI -----
:- notturno(X), canta_di_giorno(X).
:- peso(X, P), P <= 0.
:- pianta(X), animale(X).
```

> **[RICORDA]**
> - DLV è un linguaggio **dichiarativo**: si scrivono fatti e regole, e DLV ricava l'***answer set***, l'insieme di tutto ciò che è vero secondo il programma.
> - I **fatti** si scrivono in minuscolo con il punto finale; i predicati possono avere uno o più argomenti, anche numeri interi non negativi.
> - Una **regola** si scrive **testa `:-` corpo**: la virgola vale AND, più regole con la stessa testa valgono OR, due regole con lo stesso corpo danno un AND nella conclusione. Le variabili sono maiuscole e ogni regola deve essere **sicura**.
> - Le proprietà **riflessiva**, **simmetrica** e **transitiva** si scrivono come regole; la transitiva è **ricorsiva** e DLV si ferma quando non ricava più niente.
> - **`not`** vuol dire «non risulta» (negazione debole), **`-`** vuol dire «è falso che» (negazione forte).
> - La **disgiunzione** `v` nella testa crea **più *answer set***, uno per ogni mondo possibile; i **vincoli** (regole senza testa) scartano quelli che non devono esistere.
> - Una **query** si scrive in fondo con il `?`: **chiusa** senza variabili, **aperta** con una variabile. Con ***brave*** è vera se lo è in almeno un *answer set*, con ***cautious*** se lo è in tutti.
