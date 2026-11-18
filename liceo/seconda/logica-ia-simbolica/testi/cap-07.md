## 7. I limiti della logica classica

*Le eccezioni che non finiscono mai, le parole vaghe, l'incertezza e ciò che nessun programma può fare: dove la logica classica si ferma, e che cosa si è inventato per andare oltre.*

### 7.1 Le eccezioni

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

> **[ANIMAZIONE F7.2.1]** *Tweety vola?*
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

> **[WIDGET F7.3.1]** *Prova tu · l'acqua è calda?*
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

> **[FOTO F7.4.1]** *Alan Turing* · di riconoscimento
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

> **[FOTO F7.4.2]** *Kurt Gödel* · di riconoscimento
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
