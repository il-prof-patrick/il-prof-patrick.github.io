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

> **[ANIMAZIONE F6.1.1]** *Il controllore*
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

> **[SCHEMA F6.3.1]** *Il quadrato delle opposizioni*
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

> **[ANIMAZIONE F6.4.1]** *Ognuno ha il suo compagno di banco*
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

> **[ANIMAZIONE F6.5.1]** *Dalla regola al caso*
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
