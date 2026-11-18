## 1. Macchine che ragionano: che cos'è la logica

*Dalle macchine che seguono regole alla logica: un linguaggio senza ambiguità per scrivere ciò che si sa, e lo studio di quando un ragionamento è valido.*

### 1.1 Macchine che seguono regole

Una sera d'inverno entri in casa e la luce del soggiorno si accende da sola. Nessuno ha premuto un interruttore: **l'app della casa ha applicato una regola scritta da una persona**, del tipo «se è sera e c'è qualcuno in casa, accendi le luci». Le app per la casa permettono a chiunque di scrivere regole di questo tipo: in quella della foto, per esempio, una regola comanda l'impianto che annaffia il giardino.

> **[FOTO F1.1.1]** *Una regola in un'app per la casa* · da guardare nei dettagli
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

> **[ANIMAZIONE F1.1.2]** *La casa che ragiona*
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

> **[SCHEMA F1.2.1]** *Una regola, due significati*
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

> **[SCHEMA F1.2.2]** *Dal linguaggio naturale al linguaggio formale* · in una riga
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

> **[SCHEMA F1.3.1]** *Dalla base di conoscenza ai fatti nuovi* · in una riga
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

> **[SCHEMA F1.3.2]** *Tre argomenti, una stessa forma di scrittura*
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

> **[ANIMAZIONE F1.4.1]** *Lo stampo del ragionamento*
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
