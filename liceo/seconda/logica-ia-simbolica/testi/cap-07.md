## 7. I limiti della logica classica

*Le eccezioni che non finiscono mai, le parole vaghe, l'incertezza e ciò che nessun programma può fare: dove la logica classica si ferma, e che cosa si è inventato per andare oltre.*

Nei capitoli precedenti abbiamo costruito una logica che dà **conclusioni certe e definitive**: ogni affermazione è vera o falsa, una regola vale sempre, e ciò che si è dimostrato resta dimostrato. È la logica delle basi di conoscenza. Basta per far ragionare una macchina come ragioniamo noi?

Questo capitolo mostra **cinque limiti**, di due tipi:
- tre riguardano il modo di descrivere il mondo di tutti i giorni, cioè le **eccezioni**, le **parole vaghe** e l'**incertezza**, e si aggirano cambiando logica;
- due sono **limiti di principio**, cioè l'**incompletezza** e l'**indecidibilità**, e nessuna logica li supera.

### 7.1 Le eccezioni e il ragionamento non monotono

#### Una regola con un'eccezione

«Tutti gli uccelli volano» è falsa: i pinguini non volano. Per scrivere una regola con un'eccezione, **l'eccezione si aggiunge alla condizione**:

**∀x(Uccello(x) ∧ ¬Pinguino(x) → Vola(x))**: «ogni uccello che non è un pinguino vola».

Il problema è che le eccezioni non finiscono mai: gli struzzi, i kiwi, un uccello con l'ala rotta, un pulcino appena nato… **Ogni eccezione va scritta a mano nella condizione**, e chi scrive la regola deve conoscerle tutte in anticipo.

> **[ANIMAZIONE F7.1.1]** *La regola che non finisce mai*
> **Fa capire:** che con la logica classica ogni eccezione va aggiunta a mano alla condizione della regola, e che le eccezioni non finiscono mai.
> **Scena iniziale (passo 0):** in alto la regola «∀x(Uccello(x) → Vola(x))», con accanto un uccello in volo. Descrizione: «Una regola semplice: tutti gli uccelli volano.»
> **Passo 1:** la condizione si allunga: «∧ ¬Pinguino(x)», con la piccola icona del pinguino. Descrizione: «Ma i pinguini non volano: l'eccezione va aggiunta alla condizione.»
> **Passo 2:** si aggiungono «∧ ¬Struzzo(x)» e «∧ ¬Kiwi(x)», con le loro icone. Descrizione: «E nemmeno gli struzzi e i kiwi.»
> **Passo 3:** si aggiungono «∧ ¬AlaRotta(x)» e «∧ ¬AppenaNato(x)». Descrizione: «Né un uccello con l'ala rotta, né un pulcino appena nato.»
> **Passo 4:** in fondo compare «∧ …?» in ambra. Descrizione: «E chissà quante altre: chi scrive la regola dovrebbe conoscerle tutte in anticipo.»

E non è l'unico problema. Nella regola ¬Pinguino(x) vuol dire «**è falso che** x sia un pinguino», e la regola si applica solo se la base di conoscenza **lo sa**. Per concludere che un pappagallo vola, bisognerebbe scrivere che non è un pinguino, che non è uno struzzo, che non è un kiwi… e lo stesso per ogni altro uccello.

> **[ANIMAZIONE F7.1.2]** *Un pappagallo vola?*
> **Fa capire:** che con la logica classica, per applicare una regola con le eccezioni, bisogna scrivere per ogni uccello che non è nessuna delle eccezioni, e che non ha senso.
> **Scena iniziale (passo 0):** in alto la regola «∀x ( Uccello(x) ∧ ¬Pinguino(x) ∧ ¬Struzzo(x) ∧ ¬Kiwi(x) ∧ … → Vola(x) )»; a sinistra il pappagallo Polly; al centro la base di conoscenza con il solo fatto «Uccello(polly)»; a destra, nelle conclusioni, «Vola(polly)?» in grigio. Descrizione: «La base di conoscenza sa soltanto che Polly è un uccello. Con la regola classica, si può concludere che vola?»
> **Passo 1:** nella base di conoscenza compare, in ambra, il fatto «¬Pinguino(polly)». Descrizione: «No: la regola chiede che Polly non sia un pinguino, e la base di conoscenza deve saperlo. Va scritto un fatto.»
> **Passo 2:** compaiono, uno dopo l'altro, «¬Struzzo(polly)», «¬Kiwi(polly)», «¬AlaRotta(polly)», «¬AppenaNato(polly)». Descrizione: «E poi che non è uno struzzo, né un kiwi, che non ha l'ala rotta, che non è appena nato…»
> **Passo 3:** nelle conclusioni «Vola(polly)» diventa verde; sotto, il conto «5 fatti per un solo pappagallo» e, accanto a tre altri uccelli, «× ogni altro uccello». Descrizione: «Solo ora la regola si applica. E lo stesso elenco andrebbe scritto per ogni canarino, ogni passero, ogni aquila: non ha senso.»

Con la logica classica, quindi, le eccezioni costano due volte: vanno **elencate tutte nella regola**, in anticipo, e per ogni uccello bisogna **scrivere che non è nessuna di esse**. Noi non ragioniamo così. Diciamo «gli uccelli volano» senza elencare le eccezioni e, quando ne incontriamo una, cambiamo idea. Proviamo a far fare lo stesso a una base di conoscenza.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima del passo 3 dell'animazione)
> «La base di conoscenza ha concluso "Tweety vola". Poi scopre che Tweety è un pinguino: che cosa deve fare?»
> **Risposta:** ritirare la conclusione. Nella logica classica non si può (si arriva a una contraddizione); nel ragionamento per *default* sì.

> **[ANIMAZIONE F7.2.1]** *Tweety vola?*
> **Fa capire:** che nella logica classica un fatto nuovo non toglie le conclusioni vecchie e porta a una contraddizione, mentre una regola di *default* permette di ritirarle.
> **Scena iniziale (passo 0):** a sinistra il riquadro «Base di conoscenza» con «Uccello(tweety)» e «Regola: Uccello(x) → Vola(x)»; a destra il riquadro vuoto «Conclusioni» e, sbiadito, un uccello disegnato. Descrizione: «La base di conoscenza sa che Tweety è un uccello e ha una regola: gli uccelli volano.»
> **Passo 1:** nelle conclusioni compare «Vola(tweety)» (verde acqua). Descrizione: «Con il *modus ponens* la conclusione è immediata: Tweety vola.»
> **Passo 2:** nella base di conoscenza compaiono, in ambra, «Pinguino(tweety)» e «Pinguino(x) → ¬Vola(x)»; l'uccello disegnato si rivela un pinguino. Descrizione: «Arriva un fatto nuovo: Tweety è un pinguino, e i pinguini non volano.»
> **Passo 3:** nelle conclusioni, in rosso, «Vola(tweety)», «¬Vola(tweety)» e «contraddizione!». Descrizione: «Nella logica classica le conclusioni vecchie restano: ora la base dice che Tweety vola e che non vola. È una contraddizione.»
> **Passo 4:** la regola diventa, in ambra e su due righe, «Default: Uccello(x) e non risulta ¬Vola(x) → Vola(x)»; nelle conclusioni «Vola(tweety)» si sbiadisce e viene barrato («ritirata») e compare «Tweety non vola». Descrizione: «Con una regola di *default*, "un uccello vola, a meno che non risulti che non vola", la conclusione vecchia viene ritirata. Il ragionamento non è monotono.»

#### La logica classica è monotona

Al passo 3 la base di conoscenza non riesce a ritirare «Vola(tweety)»: nella logica classica ciò che si è dimostrato resta dimostrato, qualunque fatto si aggiunga. È una proprietà che ha un nome.

> **[CONCETTO]** *Logica monotona e ragionamento non monotono*
> Una logica è **monotona** se ogni conseguenza logica di un insieme di premesse **resta** conseguenza logica quando si **aggiungono premesse nuove**. Un ragionamento è **non monotono** se una premessa in più può **far ritirare** una conclusione.
>
> In altre parole: nella logica classica, che è monotona, aggiungere fatti nuovi non toglie mai una conclusione già ricavata: ciò che segue da certe premesse segue anche da premesse in più. Il buon senso invece funziona in un altro modo.

#### Il ragionamento per *default*

Il passo 4 mostra l'altra strada, quella del buon senso: una regola che vale «di solito» permette di concludere con ciò che si sa, **senza conoscere le eccezioni in anticipo**, e di **ritirare la conclusione** quando l'eccezione arriva.

> **[CONCETTO]** *Ragionamento per default*
> Il **ragionamento per *default*** è un'inferenza che usa regole valide **in mancanza di informazioni contrarie** e **ritira le conclusioni** quando un'eccezione si presenta.
>
> In altre parole: sono le regole che valgono «di solito, salvo eccezioni». «Gli uccelli volano» si usa finché non si scopre che l'uccello è un pinguino; allora la conclusione si ritira. Per questo il ragionamento per *default* è non monotono.

Così si risolve il primo problema. La regola di *default* non nomina le eccezioni: dice «un uccello vola, **a meno che non risulti che non vola**». Le eccezioni escono dalla regola e diventano **regole a parte**, una per eccezione: «i pinguini non volano», «gli struzzi non volano»… La regola principale **non cambia mai**, e un'eccezione nuova si aggiunge quando la si scopre: le conclusioni che non valgono più si ritirano.

#### L'ipotesi del mondo chiuso

Resta il secondo problema: come può una macchina usare «a meno che non risulti», senza che per ogni uccello si scriva che non è un'eccezione? Una regola di *default* chiede di meno della logica classica: basta che **non risulti** che l'uccello non vola. Per passare da «non risulta» a «è falso» serve un'ipotesi.

> **[CONCETTO]** *Ipotesi del mondo chiuso*
> L'**ipotesi del mondo chiuso** è l'assunzione per cui ogni fatto che **non si può ricavare** dalla base di conoscenza si considera **falso**.
>
> In altre parole: ciò che non risulta, non è. È ciò che facciamo leggendo l'orario dei treni: se un treno per Milano alle 10:15 non c'è, diamo per scontato che non esista, anche se l'orario non lo dice esplicitamente.

Con questa ipotesi la regola «un uccello vola, a meno che non risulti che non vola» funziona anche per una macchina, e risolve il secondo problema. Per Polly basta il fatto Uccello(polly): nessuna regola dice che Polly non vola, quindi ¬Vola(polly) **non risulta**, e Polly vola.

> **[ERRORE TIPICO]**
> ✗ «Se la base di conoscenza non sa che Marco è in casa, allora di sicuro Marco non è in casa.»
> ✓ È un'**ipotesi**, quella del mondo chiuso: comoda, ma sbaglia se la base di conoscenza è incompleta, per esempio se il sensore non ha visto entrare Marco.

### 7.2 Tra vero e falso: parole vaghe e incertezza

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

> **[WIDGET F7.3.1]** *Prova tu · l'acqua è calda?*
> Un termometro con un cursore della temperatura da 0 a 80 °C. Sotto, due indicatori per «l'acqua è calda». «Logica classica»: una lampadina spenta (falso) fino a 39 °C, che a 40 °C si accende di colpo (vero). «Logica *fuzzy*»: una barra che si riempie gradualmente, con il grado di verità scritto accanto (0 sotto i 25 °C, che sale fino a 1 dai 45 °C in su: a 39 °C vale 0,7). Accanto, un piccolo grafico con le due curve: un gradino e una rampa.

#### Il «probabilmente»

La logica classica non sa esprimere nemmeno l'**incertezza**: una proposizione è vera o falsa, non «probabile». Per questo i sistemi esperti hanno inventato i **fattori di certezza** (capitolo 8), e oggi si usano modelli basati sul calcolo delle probabilità.

> **[CONCETTO]** *Probabilità*
> La **probabilità** di un evento è un **numero tra 0 e 1** che misura **quanto ci si può aspettare** che l'evento si verifichi: 0 se è impossibile, 1 se è certo.
>
> In altre parole: «domani pioverà» è vera o falsa, ma oggi non lo sappiamo; le previsioni del tempo dicono «70% di pioggia», cioè 0,7. E la probabilità cambia quando arrivano dati nuovi: se il cielo si copre, sale.

> **[ERRORE TIPICO]**
> ✗ «L'acqua calda "al 70%" e il 70% di probabilità di pioggia sono la stessa cosa.»
> ✓ «Calda» è una parola **vaga**: la logica *fuzzy* dice **quanto è vera**. «Domani pioverà» invece è vera o falsa, ma **non si sa ancora**: la probabilità dice **quanto ci si può aspettare** che lo sia. Vago e incerto sono due cose diverse.

### 7.3 I limiti di principio: il sogno di Hilbert

Le eccezioni, le parole vaghe e l'incertezza si aggirano cambiando logica. Gli ultimi due limiti invece riguardano la logica stessa, e nessuna logica li supera.

Negli anni '20 il matematico tedesco **David Hilbert** sognava di ridurre tutta la matematica a un calcolo: scrivere gli assiomi, applicare le regole e lasciare che le dimostrazioni si facessero quasi a macchina. Perché il sogno si avverasse, tre domande dovevano avere risposta sì:

> **[FOTO F7.4.3]** *David Hilbert* · di riconoscimento
> ![David Hilbert](https://upload.wikimedia.org/wikipedia/commons/7/79/Hilbert.jpg)
> Fonte: commons:Hilbert.jpg

- Con le regole di inferenza si riesce a dimostrare ogni conclusione che segue dalle premesse?
- Partendo da un insieme di formule date per vere, gli assiomi, si riesce a dimostrare ogni affermazione vera su ciò che descrivono?
- Esiste un procedimento meccanico, oggi diremmo un algoritmo, che dice sempre se una conclusione segue?

Le risposte arrivarono tra il 1921 e il 1936. Vediamole una alla volta.

#### Prima domanda: correttezza e completezza

La prima domanda mette a confronto le due strade del capitolo 4 per stabilire che una conclusione segue dalle premesse: la **conseguenza logica**, che guarda tutti i casi, e la **derivazione**, che costruisce una catena di regole. Chiede se ogni conclusione raggiunta dalla prima strada si raggiunge anche con la seconda.

> **[CONCETTO]** *Logica corretta e completa*
> Una logica, con le sue regole di inferenza, è **corretta** se **tutto ciò che si dimostra** con una derivazione è **conseguenza logica** delle premesse; è **completa** se **tutto ciò che è conseguenza logica** delle premesse **si può dimostrare** con una derivazione.
>
> In altre parole: le due strade del capitolo 4, la conseguenza logica (vera in tutti i casi in cui lo sono le premesse) e la derivazione (una catena di regole), danno sempre la stessa risposta. Corretta: le regole non portano mai a una conclusione sbagliata. Completa: le regole bastano per arrivare a ogni conclusione giusta. Nella logica dei predicati, al posto delle righe della tavola, i casi sono le interpretazioni del capitolo 5.

> **[ANIMAZIONE F7.4.4]** *Corretta e completa*
> **Fa capire:** che correttezza e completezza confrontano le risposte delle due strade, formula per formula, e che in una logica corretta e completa le due strade rispondono allo stesso modo.
> **Scena iniziale (passo 0):** in alto le premesse «p → q, p»; sotto una tabella con quattro formule, «q», «p ∧ q», «p ∨ r», «¬q», e due colonne vuote: «È conseguenza logica? · vera in ogni caso in cui lo sono le premesse» e «Si dimostra? · si ricava dalle premesse con le regole». Descrizione: «Quattro formule e due domande per ciascuna: è conseguenza logica delle premesse? Si dimostra con una derivazione?»
> **Passo 1:** si riempie la colonna della conseguenza logica: «vera in tutti i casi» con la spunta per le prime tre, «falsa se p e q sono vere» con la croce per «¬q». Descrizione: «Con la tavola di verità: q, p ∧ q e p ∨ r sono vere in tutti i casi in cui lo sono le premesse; ¬q no.»
> **Passo 2:** si riempie la colonna della derivazione: «modus ponens», «introduzione della congiunzione», «introduzione della disgiunzione» con la spunta, «nessuna catena di regole» con la croce per «¬q». Descrizione: «Con le regole del capitolo 4: q, p ∧ q e p ∨ r si dimostrano; ¬q no.»
> **Passo 3:** tra le colonne compaiono frecce verso sinistra, dalle spunte della derivazione a quelle della conseguenza logica; sotto, «Corretta». Descrizione: «Corretta: tutto ciò che si dimostra è conseguenza logica. Le regole non portano mai a una conclusione sbagliata.»
> **Passo 4:** le frecce si girano verso destra; sotto, «Completa». Descrizione: «Completa: ogni conseguenza logica si può dimostrare. Le regole bastano.»
> **Passo 5:** al posto delle frecce compare «=» su tutte e quattro le righe; sotto, «Corretta e completa: le due colonne coincidono». Descrizione: «Corretta e completa: le due strade danno sempre la stessa risposta. Lo sono la logica proposizionale e quella dei predicati.»

Alla prima domanda la risposta è **sì**. La **logica proposizionale** è corretta e completa: lo dimostrò il logico americano Emil Post nel 1921. Anche la **logica dei predicati** lo è: lo dimostrò il logico austriaco **Kurt Gödel** nel 1929, nella sua tesi di dottorato. Non vale per tutte le logiche: quelle **del secondo ordine** (capitolo 6), che parlano anche di «ogni proprietà», non sono complete.

#### Seconda domanda: l'incompletezza delle teorie

La seconda domanda non riguarda più le regole, ma gli **assiomi** da cui si parte. Con la logica si scrivono le **teorie**, come la geometria di Euclide. Anche per una teoria si parla di «completezza», ma con un significato diverso.

> **[CONCETTO]** *Teoria*
> Una **teoria** (o sistema di assiomi) è un insieme di formule prese come punto di partenza, gli **assiomi**, da cui si ricavano le altre con le regole di inferenza. È **coerente** se non permette di dimostrare una formula e anche la sua negazione; è **completa** se, per ogni formula chiusa del suo linguaggio, permette di dimostrare **o la formula o la sua negazione**.
>
> In altre parole: gli assiomi sono le premesse fisse da cui si dimostrano tutti i teoremi, come i postulati della geometria. Attenzione: una **logica completa** dimostra tutto ciò che segue dalle premesse; una **teoria completa** sa rispondere a ogni domanda del suo linguaggio. Sono due cose diverse.

Anche una **base di conoscenza** è una teoria: i fatti e le regole fanno da assiomi, e le conclusioni che se ne ricavano sono i suoi teoremi.

Alla seconda domanda la risposta è **no**: qualunque insieme di assiomi si scelga, resta sempre qualche affermazione vera che **non si riesce a dimostrare**. Nel 1931 Gödel dimostrò il **teorema di incompletezza**: **ogni teoria coerente abbastanza potente da contenere l'aritmetica è incompleta**: esistono affermazioni vere che **non si possono dimostrare** dentro quella teoria. Non è un difetto della logica dei predicati, che è completa: è un limite delle teorie, e quindi anche di ogni base di conoscenza abbastanza ricca.

> **[FOTO F7.4.2]** *Kurt Gödel* · di riconoscimento
> ![Kurt Gödel](https://upload.wikimedia.org/wikipedia/commons/d/d7/Kurt_G%C3%B6del.png)
> Fonte: commons:Kurt Gödel.png

> **[ANIMAZIONE F7.4.8]** *La frase di Gödel*
> **Fa capire:** perché in una teoria abbastanza potente esiste un'affermazione vera che non si può dimostrare, e perché aggiungerla agli assiomi non basta.
> **Scena iniziale (passo 0):** in alto la frase G: «Questa frase non si può dimostrare dagli assiomi»; sotto, due strade vuote: «Se la teoria dimostra G» e «Se la teoria non dimostra G». Descrizione: «Gödel costruì, con le formule della teoria, una frase che parla di sé stessa: "questa frase non si può dimostrare". Ricorda il paradosso del mentitore del capitolo 2.»
> **Passo 1:** a sinistra: «allora G è falsa», «la teoria ha dimostrato una cosa falsa», e una croce rossa: «impossibile, se le regole sono corrette». Descrizione: «Se la teoria dimostrasse G, dimostrerebbe una cosa falsa: con regole corrette non può succedere.»
> **Passo 2:** a destra: «allora ciò che G dice è vero», «G è vera», e in ambra: «vera, ma non si dimostra». Descrizione: «Quindi la teoria non dimostra G. Ma è proprio ciò che G dice: G è vera. Ecco un'affermazione vera che non si può dimostrare.»
> **Passo 3:** in basso: «Aggiungiamo G agli assiomi?» e la frase nuova G′: «Questa frase non si può dimostrare dai nuovi assiomi». Descrizione: «Aggiungere G agli assiomi non basta: con i nuovi assiomi si costruisce una nuova frase dello stesso tipo. Una verità sfugge sempre.»

> **[ERRORE TIPICO]**
> ✗ «Gödel ha dimostrato che la matematica è sbagliata.»
> ✓ Ha dimostrato che in ogni teoria coerente abbastanza potente **esistono affermazioni vere che non si possono dimostrare**. La matematica non è sbagliata: è incompleta.

> **[ERRORE TIPICO]**
> ✗ «Gödel ha dimostrato che la logica è incompleta.»
> ✓ La **logica dei predicati è completa**: lo ha dimostrato Gödel stesso nel 1929. Incomplete sono certe **teorie**, cioè certi insiemi di assiomi scritti con quella logica.

#### Terza domanda: decidibile e indecidibile

La terza domanda chiede un programma che, date le premesse e una conclusione, risponda sempre, prima o poi, se la conclusione segue. Per dirlo con precisione servono alcuni termini nuovi.

> **[CONCETTO]** *Problema decidibile, indecidibile, semidecidibile*
> Un problema è **decidibile** se esiste un **algoritmo** che, **in ogni caso**, si ferma e risponde correttamente **sì** o **no**; altrimenti è **indecidibile**. È **semidecidibile** se esiste un algoritmo che risponde **sì** in ogni caso in cui la risposta è sì, ma quando la risposta è no **può non fermarsi mai**.
>
> In altre parole: un problema è decidibile se basta un programma per avere sempre la risposta, prima o poi. Il problema qui è: «questa conclusione segue da queste premesse?».

> **[FOTO F7.4.1]** *Alan Turing* · di riconoscimento
> ![Alan Turing](https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg)
> Fonte: commons:Alan Turing (1951).jpg

Per la logica proposizionale il problema è **decidibile**: la tavola di verità ha un numero finito di righe, 2ⁿ, e prima o poi risponde, anche se con molte variabili ci mette moltissimo. Per la logica dei predicati no: nel 1936 **Alonzo Church** e **Alan Turing** dimostrarono che **non può esistere un programma che, date delle premesse e una conclusione, dica sempre se la conclusione segue**. Così anche alla terza domanda la risposta è **no**.

Per dimostrarlo Turing partì da un problema che oggi si chiama **problema dell'arresto**: non può esistere un programma che, dato un programma qualsiasi con i suoi dati, dica sempre se quel programma **prima o poi si ferma** o **va avanti all'infinito**. Non è una questione di computer più veloci: è impossibile in assoluto.

Qualcosa però si può fare, grazie alla risposta alla prima domanda. Il problema è **semidecidibile**: se la conclusione segue, per la completezza una dimostrazione esiste, e un programma che prova tutte le derivazioni una dopo l'altra prima o poi la trova; se non segue, il programma potrebbe cercare per sempre, senza mai poter dire «no».

> **[ANIMAZIONE F7.4.6]** *Cercare una dimostrazione*
> **Fa capire:** che un programma che prova tutte le derivazioni risponde «sì» se la conclusione segue, ma se non segue cerca per sempre e non risponde mai «no».
> **Scena iniziale (passo 0):** a sinistra le premesse «∀x (Uccello(x) → Vola(x))», «Uccello(tweety)» e la conclusione «Vola(tweety)»; al centro l'elenco vuoto delle derivazioni provate, con il conto 0; a destra la risposta, «?». Descrizione: «Un programma prova le derivazioni una dopo l'altra: ognuna parte dalle premesse e, con le regole, ricava una formula. Se ricava la conclusione, la dimostrazione è trovata.»
> **Passo 1:** nell'elenco compaiono, una per riga, le formule ricavate con la loro regola: «Uccello(tweety) ∧ Uccello(tweety)» (introduzione della congiunzione), «Uccello(tweety) ∨ Pesce(tweety)» (introduzione della disgiunzione), «Uccello(tweety) → Vola(tweety)» (dal «per ogni»), ognuna con una croce perché non è la conclusione; poi «Vola(tweety)» (modus ponens) con la spunta. La risposta diventa «sì». Descrizione: «Se la conclusione segue, una dimostrazione esiste, per la completezza: prima o poi il programma la trova e risponde sì.»
> **Passo 2:** la conclusione diventa «Nuota(tweety)»; l'elenco ricomincia e tutte le formule ricavate hanno la croce, poi «… e così via, senza fine»; il conto sale a 100, 10 000, 1 000 000; la risposta resta «…». Descrizione: «Se la conclusione non segue, il programma cerca per sempre e non arriva mai a dire no: il problema è solo semidecidibile.»

Le tre risposte, per le due logiche:

| | Logica proposizionale | Logica dei predicati |
|---|---|---|
| 1. Corretta e completa? | Sì (Post, 1921) | Sì (Gödel, 1929) |
| 2. Dagli assiomi si dimostra ogni affermazione vera? | Sì: non è abbastanza potente da contenere l'aritmetica in nessun modo (il limite di Gödel non si presenta) | No, per le teorie abbastanza potenti da esprimere somme e prodotti di numeri (Gödel, 1931) |
| 3. Decidibile? | Sì: la tavola di verità risponde sempre | No: solo semidecidibile (Church e Turing, 1936) |

> **[RICORDA]**
> - Con la logica classica ogni **eccezione** va scritta a mano nella condizione della regola, e le eccezioni non finiscono mai.
> - La logica classica è **monotona**: un fatto nuovo non toglie mai una conclusione. Il buon senso ragiona per ***default*** («un uccello vola, a meno che non risulti che non vola», con le eccezioni in regole a parte) e ritira le conclusioni: è un ragionamento **non monotono**. Con l'**ipotesi del mondo chiuso** ciò che non risulta si considera falso: non serve scrivere per ogni uccello che non è un'eccezione.
> - La logica classica non gestisce le **parole vaghe**: la logica ***fuzzy***, non classica, dà a ogni proposizione un grado di verità tra 0 e 1. Non gestisce nemmeno l'**incertezza**: la **probabilità** è un numero tra 0 e 1 che dice quanto ci si può aspettare che un evento si verifichi. Vago e incerto sono due cose diverse.
> - Le logiche proposizionale e dei predicati sono **corrette e complete**: tutto ciò che si dimostra segue dalle premesse, e tutto ciò che segue si può dimostrare (Post, 1921; Gödel, 1929).
> - Per il **teorema di incompletezza** (Gödel, 1931) ogni **teoria** coerente abbastanza potente, e quindi anche ogni base di conoscenza così ricca, ha affermazioni vere che non si possono dimostrare.
> - La logica proposizionale è **decidibile** (la tavola risponde sempre); quella dei predicati è **indecidibile**, solo **semidecidibile** (Church e Turing, 1936). Il più famoso dei problemi indecidibili è il **problema dell'arresto**.
