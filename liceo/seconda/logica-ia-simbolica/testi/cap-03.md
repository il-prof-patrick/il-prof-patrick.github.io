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

> **[ANIMAZIONE F3.1.1]** *La tavola risolve l'enigma*
> **Fa capire:** come si costruisce una tavola di verità passo per passo, e che la tavola esamina tutti i casi possibili: le righe in cui la formula è vera sono le soluzioni.
> **Scena iniziale (passo 0):** in alto la legenda «a = "A è un cavaliere" · b = "B è un cavaliere" · A dice: "Siamo entrambi furfanti"». Sotto, la griglia vuota della tavola con sei colonne; l'intestazione di ogni colonna (a, b, ¬a, ¬b, ¬a ∧ ¬b, a ↔ (¬a ∧ ¬b)) compare con la sua colonna. Descrizione: «L'enigma diventa una formula: A è un cavaliere se e solo se ciò che dice è vero, cioè a ↔ (¬a ∧ ¬b). Due variabili: 2² = 4 righe.»
> **Passo 1:** si riempiono le colonne a e b: F F, F V, V F, V V (V in verde, F in rosso). Descrizione: «Prima le combinazioni, partendo dal falso: nella colonna a metà F e metà V, nella colonna b F e V alternati. Ci sono tutti i casi possibili.»
> **Passo 2:** si riempiono ¬a e ¬b. Descrizione: «Poi le colonne più interne: ¬a e ¬b rovesciano a e b.»
> **Passo 3:** si riempie ¬a ∧ ¬b (V solo nella prima riga). Descrizione: «Poi la congiunzione: ¬a ∧ ¬b è vera solo quando sono vere entrambe.»
> **Passo 4:** si riempie la colonna finale (V solo nella seconda riga). Descrizione: «Infine la formula intera: a ↔ (¬a ∧ ¬b) è vera quando a e ¬a ∧ ¬b hanno lo stesso valore.»
> **Passo 5:** la seconda riga (a = F, b = V) si evidenzia in verde acqua e sotto compare la fascia «Unica riga vera: a falso, b vero → A è un furfante, B è un cavaliere». Descrizione: «Una sola riga rende vera la formula: è la soluzione dell'enigma.»

#### Tre variabili, otto righe

Con due variabili l'ordine delle righe si vede appena; con tre si vede tutto. Prendiamo la regola 1 della casa smart, «se è sera e fuori è buio, allora serve la luce»: con s = «è sera», b = «fuori è buio» e l = «serve la luce» diventa **(s ∧ b) → l**. Ecco la sua tavola.

> **[SCHEMA F3.1.2]** *La tavola della regola 1*
> Tavola con le colonne s, b, l, s ∧ b, (s ∧ b) → l e otto righe ordinate partendo dal falso: nella colonna s quattro F e poi quattro V, nella colonna b blocchi di due, nella colonna l F e V alternati. La colonna s ∧ b è V solo nelle ultime due righe; la colonna finale è F solo nella settima riga (s = V, b = V, l = F), evidenziata in rosso con accanto «è sera, è buio e la luce non serve».

La formula è falsa in **una sola riga**: quella in cui è sera, fuori è buio e la luce non serve. È proprio **il caso che la regola esclude**; in tutte le altre righe la regola è rispettata.

> **[NELLA STORIA]** *Leibniz: «Calculemus!»*
> Il filosofo e matematico tedesco Gottfried Wilhelm Leibniz (1646–1716) sognava una lingua in cui ogni ragionamento si potesse scrivere con simboli precisi, così che le discussioni si potessero risolvere facendo i conti. Davanti a un disaccordo, scriveva, basterebbe sedersi e dire: «*Calculemus!*», «calcoliamo!». Le tavole di verità realizzano una piccola parte del suo sogno. Leibniz è anche l'inventore del **sistema binario** moderno, descritto in un articolo del 1703: lo stesso che, con 0 e 1, rappresenta falso e vero nei computer.
> **[FOTO]** *Gottfried Wilhelm Leibniz* · di riconoscimento
> ![Gottfried Wilhelm Leibniz](https://upload.wikimedia.org/wikipedia/commons/c/ce/Gottfried_Wilhelm_Leibniz%2C_Bernhard_Christoph_Francke.jpg)
> Fonte: commons:Gottfried Wilhelm Leibniz, Bernhard Christoph Francke.jpg

### 3.2 Tautologie, contraddizioni e formule soddisfacibili

La formula dell'enigma è vera in una sola riga, la regola della casa è falsa in una sola riga. Guardando la colonna finale, ogni formula cade in uno di tre casi.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Domani piove oppure domani non piove": è una previsione utile?»
> **Risposta:** no. È sempre vera, qualunque tempo faccia: è una tautologia, quindi non dà nessuna informazione sul tempo di domani.

#### Sempre, mai, almeno una volta

> **[CONCETTO]** *Tautologia, contraddizione, formula soddisfacibile*
> Una formula è una **tautologia** se è **vera in ogni riga** della sua tavola di verità, cioè per ogni combinazione dei valori delle sue variabili; è una **contraddizione** se è **falsa in ogni riga**; è **soddisfacibile** se è **vera in almeno una riga**.
>
> In altre parole: basta guardare la colonna finale. Tutta V: tautologia. Tutta F: contraddizione. Almeno una V: soddisfacibile, perché esiste almeno un caso che la rende vera. Una tautologia è anche soddisfacibile; una contraddizione è proprio una formula **non** soddisfacibile.

La formula dell'enigma è soddisfacibile, ma non è una tautologia: è vera in una sola riga, ed è per questo che l'enigma ha una soluzione. Anche la regola della casa è soddisfacibile e non è una tautologia: **esclude un caso**, e proprio per questo **dice qualcosa sulla casa**.

#### I principi della logica in formule

I principi della logica classica del capitolo 1 si scrivono come tautologie: il **terzo escluso** si scrive **p ∨ ¬p** («piove o non piove»), la **non contraddizione** si scrive **¬(p ∧ ¬p)** («non è vero che piove e non piove»). Invece **p ∧ ¬p** («piove e non piove») è una contraddizione.

> **[SCHEMA F3.2.1]** *Tre formule, tre colonne finali*
> Tre piccole tavole affiancate, ognuna con la colonna finale evidenziata: p ∨ ¬p (righe F, V; colonna finale V, V, tutta verde, etichetta «tautologia»); p ∧ ¬p (colonna finale F, F, tutta rossa, etichetta «contraddizione»); p ∧ q (righe F F, F V, V F, V V; colonna finale F, F, F, V, etichetta «soddisfacibile»).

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

> **[SCHEMA F3.3.1]** *Stessa colonna, stessa formula*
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

> **[WIDGET F3.4.1]** *Prova tu · verifica la legge*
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
> **[SCHEMA F3.4.2]** *Riscrivere la regola 1* · in una riga
> Blocco «(s ∧ b) → l» (sottotitolo «la regola») ⟶ freccia con sotto «implicazione» ⟶ blocco «¬(s ∧ b) ∨ l» ⟶ freccia con sotto «De Morgan» ⟶ blocco «¬s ∨ ¬b ∨ l» (sottotitolo «solo ¬ e ∨»).

Scritta così, solo con ¬ e ∨, la regola ha la forma che usa la **risoluzione**, il metodo con cui molti programmi ragionano in automatico: la incontreremo nel capitolo 8.

> **[RICORDA]**
> - La **tavola di verità** di una formula ne dà il valore in tutti i casi: **2ⁿ righe** per n variabili, ordinate partendo dal falso, e una colonna per ogni **sottoformula**, dall'interno verso l'esterno.
> - Una formula è una **tautologia** se è vera in ogni riga, una **contraddizione** se è falsa in ogni riga, **soddisfacibile** se è vera in almeno una riga. Una tautologia non esclude nessun caso, quindi non dice niente sul mondo.
> - Due formule sono **equivalenti** (≡) se hanno lo stesso valore in ogni caso, cioè la stessa colonna finale: dicono la stessa cosa in modi diversi. ≡ non è un connettivo: A ≡ B vuol dire che A ↔ B è una tautologia.
> - Le **leggi della logica** sono equivalenze fondamentali che valgono qualunque formula si metta al posto delle variabili e servono a riscrivere le formule; le più importanti sono quelle di **De Morgan**: ¬(p ∧ q) ≡ ¬p ∨ ¬q e ¬(p ∨ q) ≡ ¬p ∧ ¬q.
