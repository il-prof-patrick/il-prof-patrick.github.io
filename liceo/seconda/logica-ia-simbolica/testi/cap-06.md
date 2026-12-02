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

In un dominio finito, **∀ è come un grande AND** e **∃ è come un grande OR**:
- «tutti hanno la giustificazione» vuol dire «Anna ce l'ha **e** Bea ce l'ha **e** Carla ce l'ha…»;
- «qualcuno ce l'ha» vuol dire «Anna **o** Bea **o** Carla…».

#### Variabili vincolate e libere

> **[CONCETTO]** *Variabile vincolata e libera, formula chiusa*
> Il **campo d'azione** di un quantificatore è la formula a cui si applica, e si indica con le parentesi. Una variabile è **vincolata** se compare nel campo d'azione di un quantificatore sulla stessa variabile, **libera** altrimenti. Una formula **senza variabili libere** si dice **chiusa**.
>
> In altre parole: in ∀x Giustificato(x) la x è vincolata, perché il quantificatore dice di quali oggetti si parla; in Giustificato(x) da sola è libera, e la formula è una formula aperta (capitolo 5). Una formula chiusa, come ∀x Giustificato(x) o Giustificato(anna), è una **proposizione**: in un'interpretazione è vera o falsa.

#### Oggetti, non proprietà

I quantificatori parlano solo di **oggetti**: la variabile x sta al posto di Anna, di Bea, di uno studente del dominio, **mai al posto di una proprietà**. Per questo la logica dei predicati si dice **del primo ordine**: si può dire «per ogni persona», non «per ogni proprietà».

> **[ESEMPIO]** *«Hanno qualcosa in comune»*
> «Anna e Bea hanno qualcosa in comune» vuol dire «esiste una proprietà P che vale sia per Anna sia per Bea»: **∃P (P(anna) ∧ P(bea))**. Qui il quantificatore sta davanti a un predicato, e nella logica dei predicati non si può.

Una logica che permette di quantificare anche sulle proprietà si dice **del secondo ordine**.

### 6.2 Tradurre con i quantificatori

Quasi tutte le frasi con «tutti», «nessuno», «qualcuno» seguono uno di quattro schemi, che risalgono ad Aristotele.

#### Le forme categoriche

> **[CONCETTO]** *Forme categoriche*
> Le **forme categoriche** sono le quattro forme di proposizione che collegano **due classi** con un quantificatore: **universali** («tutti», «nessuno») o **particolari** («qualche»), **affermative** o **negative**.
>
> In altre parole: «tutti gli studenti sono promossi» è universale e affermativa, «qualche studente non è promosso» è particolare e negativa. Ogni forma ha la sua formula.

| Forma | Frase | Formula |
|---|---|---|
| universale affermativa | «Tutti gli studenti sono promossi» | ∀x(Studente(x) → Promosso(x)) |
| universale negativa | «Nessuno studente è bocciato» | ∀x(Studente(x) → ¬Bocciato(x)) |
| particolare affermativa | «Qualche studente è promosso» | ∃x(Studente(x) ∧ Promosso(x)) |
| particolare negativa | «Qualche studente non è promosso» | ∃x(Studente(x) ∧ ¬Promosso(x)) |

> **[ANIMAZIONE F6.2.1]** *Le quattro forme nel diagramma*
> **Fa capire:** come stanno le due classi in ciascuna delle quattro forme categoriche.
> **Scena iniziale (passo 0):** due cerchi uno accanto all'altro: gli studenti, con quattro studenti disegnati dentro, e i promossi. In alto le quattro forme, spente. Descrizione: «Due classi, gli studenti e i promossi: ogni forma categorica dice come stanno l'una rispetto all'altra.»
> **Passo 1:** si accende «universale affermativa»; il cerchio degli studenti entra tutto dentro quello dei promossi. Descrizione: «"Tutti gli studenti sono promossi": il cerchio degli studenti sta dentro quello dei promossi. Nessuno studente resta fuori.»
> **Passo 2:** si accende «universale negativa»; il secondo cerchio diventa quello dei bocciati e i due cerchi si allontanano. Descrizione: «"Nessuno studente è bocciato": i due cerchi non si toccano. Nessuno sta in tutti e due.»
> **Passo 3:** si accende «particolare affermativa»; il secondo cerchio torna quello dei promossi, i due cerchi si sovrappongono in parte e si illumina uno studente nella parte comune. Descrizione: «"Qualche studente è promosso": i due cerchi hanno almeno un punto in comune, e lì c'è uno studente.»
> **Passo 4:** si accende «particolare negativa»; si illumina uno studente che sta nel cerchio degli studenti ma fuori da quello dei promossi. Descrizione: «"Qualche studente non è promosso": almeno uno studente sta fuori dal cerchio dei promossi.»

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

> **[ANIMAZIONE F6.3.2]** *La negazione entra*
> **Fa capire:** che per negare una frase con un quantificatore la negazione passa dentro e il quantificatore si scambia.
> **Scena iniziale (passo 0):** la formula «¬∀x Giustificato(x)», con sotto «non tutti hanno la giustificazione». Descrizione: «"Non tutti hanno la giustificazione": come si porta la negazione dentro la formula?»
> **Passo 1:** il ¬ salta oltre ∀x e si mette davanti a Giustificato(x); intanto ∀ diventa ∃, e sotto la frase diventa «qualcuno non ce l'ha». Descrizione: «La negazione salta dentro e ∀ diventa ∃: "non tutti ce l'hanno" vuol dire "qualcuno non ce l'ha".»
> **Passo 2:** sotto compare «¬∃x Giustificato(x)», «nessuno ha la giustificazione»; il ¬ salta dentro ed ∃ diventa ∀, «ognuno ne è senza». Descrizione: «Lo stesso con ∃: "nessuno ce l'ha" vuol dire "ognuno ne è senza", ∀x ¬Giustificato(x).»

Sono le **leggi di De Morgan** del capitolo 3, allargate a tutto il dominio: ∀ è un grande AND, ∃ un grande OR, e negando un AND si ottiene un OR delle negazioni.

### 6.4 Più quantificatori nella stessa frase

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «"Ognuno ha qualcuno che lo segue su Instagram" e "c'è qualcuno che segue tutti": dicono la stessa cosa?»
> **Risposta:** no. La prima dice che ognuno ha almeno un follower, magari diverso per ciascuno; la seconda che esiste una persona che segue tutti. L'ordine dei quantificatori cambia il significato.

Molte frasi contengono più di un quantificatore: «a ciascuno piace una ragazza», «c'è una ragazza che piace a tutti». Con Piace(x, y), «a x piace y» (x è un ragazzo, y una ragazza), si scrivono con gli stessi quantificatori in ordine diverso, e **l'ordine dei quantificatori cambia il significato**:
- **∀x ∃y Piace(x, y)**: per ogni x esiste una y che gli piace, **a ciascuno piace una ragazza**, magari diversa per ognuno;
- **∃y ∀x Piace(x, y)**: esiste una y che piace a ogni x, **c'è una ragazza che piace a tutti**, la stessa per tutti.

> **[ANIMAZIONE F6.4.1]** *Una ragazza per ciascuno, una ragazza per tutti*
> **Fa capire:** la differenza tra ∀x ∃y ed ∃y ∀x.
> **Scena iniziale (passo 0):** tre ragazzi a sinistra e tre ragazze a destra. In alto due formule spente: «∀x ∃y Piace(x, y)» e «∃y ∀x Piace(x, y)». Descrizione: «Due formule con gli stessi quantificatori, in ordine diverso.»
> **Passo 1:** la prima formula si illumina; da ogni ragazzo parte una freccia verso una ragazza diversa. Descrizione: «∀x ∃y: per ogni ragazzo esiste una ragazza che gli piace. A ciascuno la sua: le ragazze possono essere diverse.»
> **Passo 2:** la seconda formula si illumina; le frecce si spostano e vanno tutte verso la stessa ragazza. Descrizione: «∃y ∀x: esiste una ragazza che piace a tutti. La stessa per tutti: un'affermazione molto più forte.»

> **[ERRORE TIPICO]**
> ✗ «∀x ∃y Mamma(y, x) e ∃y ∀x Mamma(y, x) dicono la stessa cosa.»
> ✓ La prima dice che **ognuno ha una mamma**; la seconda che **esiste una mamma di tutti**. Cambiando l'ordine dei quantificatori cambia il significato.

### 6.5 Ragionare con i quantificatori

«Tutti gli abbonati entrano gratis. Anna è abbonata. Quindi Anna entra gratis.» Nel capitolo 5 questo ragionamento non si poteva dimostrare; ora sì. Per usare una regola che vale **per ogni x** su un caso preciso, **si sostituisce la variabile con l'oggetto di cui si parla**, e poi si applica il *modus ponens*.

Qui servono due regole di derivazione: una **elimina ∀**, cioè passa da una frase con il quantificatore a un caso preciso, e una **introduce ∃**, cioè passa da un caso alla frase con il quantificatore.

#### Eliminare ∀: dalla regola al caso

> **[CONCETTO]** *Istanziazione universale*
> L'**istanziazione universale** (o eliminazione di ∀) è la regola di inferenza che da **∀x P(x)** permette di ricavare **P(c)** per **qualunque costante c**.
>
> In altre parole: se una cosa vale per tutti, vale anche per ciascuno. Da «per ogni x, se x è abbonato entra gratis» si passa a «se Anna è abbonata, Anna entra gratis».

> **[ANIMAZIONE F6.5.1]** *Dalla regola al caso*
> **Fa capire:** come si usa una regola con «per ogni x» su un caso preciso: prima si sostituisce la variabile, poi si applica il *modus ponens*.
> **Scena iniziale (passo 0):** in alto a sinistra la regola «∀x ( Abbonato(x) → EntraGratis(x) )», etichetta «regola»; a destra il fatto «Abbonato(anna)», etichetta «fatto». Sotto, spazio vuoto per i passi. Descrizione: «Una regola che vale per tutti e un fatto su Anna. Come si usano insieme?»
> **Passo 1:** la regola si colora d'ambra; il nome anna prende il posto di ogni x e sotto compare «1. Abbonato(anna) → EntraGratis(anna) — istanziazione universale: x diventa anna». Descrizione: «Primo passo: la regola vale per ogni x, quindi vale anche per Anna. Si sostituisce x con anna ovunque compaia.»
> **Passo 2:** il fatto si colora d'ambra; compare «2. EntraGratis(anna) — *modus ponens* con il fatto Abbonato(anna)». Descrizione: «Ora la regola parla di Anna e il fatto dice che Anna è abbonata: con il *modus ponens* si ricava che Anna entra gratis.»
> **Passo 3:** il passo 2 si illumina in verde. Descrizione: «Sostituire la variabile e poi applicare il *modus ponens*: è esattamente ciò che fa un motore inferenziale con le regole con variabili.»

#### Introdurre ∃: da un caso a «qualcuno»

> **[CONCETTO]** *Generalizzazione esistenziale*
> La **generalizzazione esistenziale** (o introduzione di ∃) è la regola di inferenza che da **P(c)**, per una costante c, permette di ricavare **∃x P(x)**.
>
> In altre parole: se una cosa vale per qualcuno di preciso, allora esiste qualcuno per cui vale. Da «Anna entra gratis» si passa a «qualcuno entra gratis»: per ∃ basta un esempio, come per il controllore del paragrafo 6.1.

> **[ANIMAZIONE F6.5.2]** *Da Anna a qualcuno*
> **Fa capire:** che da un caso preciso si può ricavare «esiste qualcuno», ma non «per ogni».
> **Scena iniziale (passo 0):** al centro il fatto «EntraGratis(anna)», con sotto «Anna entra gratis». Descrizione: «Un fatto su Anna. Che cosa se ne può ricavare con i quantificatori?»
> **Passo 1:** a sinistra, il nome anna si solleva e al suo posto compare x; davanti alla formula arriva ∃x: «∃x EntraGratis(x)», «qualcuno entra gratis», con una spunta verde. Descrizione: «Al posto di anna si mette una variabile e davanti ∃x: se Anna entra gratis, esiste qualcuno che entra gratis.»
> **Passo 2:** a destra compare «∀x EntraGratis(x)», «tutti entrano gratis», con una croce rossa. Descrizione: «Con ∀ invece no: da un caso solo non si ricava che una cosa vale per tutti. Sarebbe una generalizzazione affrettata (capitolo 4).»

#### Le due regole dei quantificatori

| Regola | Che cosa permette | Esempio |
|---|---|---|
| **eliminazione di ∀** (istanziazione universale) | da «vale per ogni x» a «vale per questo oggetto» | da ∀x(Uomo(x) → Mortale(x)) a Uomo(socrate) → Mortale(socrate) |
| **introduzione di ∃** (generalizzazione esistenziale) | da «vale per questo oggetto» a «esiste qualcuno per cui vale» | da EntraGratis(anna) a ∃x EntraGratis(x) |

La più importante è la prima: con l'**istanziazione universale** si dimostra finalmente il sillogismo di Socrate, e **la sostituzione della variabile è il cuore dei motori inferenziali** (capitolo 8) e di **DLV** (capitolo 9), dove ogni regola si scrive con le variabili e si applica a tutti i fatti che le corrispondono.

Esistono anche altre due regole: l'**introduzione di ∀** (generalizzazione universale), che da una cosa dimostrata per un oggetto qualsiasi ricava che vale per tutti, e l'**eliminazione di ∃** (istanziazione esistenziale), che a un oggetto di cui si sa solo che esiste dà un nome nuovo. Vanno oltre ciò che serve per questa trattazione.

> **[RICORDA]**
> - **∀x P(x)** è vera se P vale per ogni oggetto del dominio (basta un controesempio per falsificarla); **∃x P(x)** se vale per almeno uno (basta un esempio). ∀ è come un grande AND, ∃ un grande OR.
> - Una variabile è **vincolata** se sta nel campo d'azione di un quantificatore, **libera** altrimenti; una formula **chiusa**, senza variabili libere, è una proposizione.
> - I quantificatori parlano solo di **oggetti**: per questo la logica dei predicati è **del primo ordine**. «Per ogni proprietà» si può dire solo in una logica **del secondo ordine**.
> - Le frasi con «tutti», «nessuno», «qualcuno» seguono le quattro **forme categoriche** (universali o particolari, affermative o negative): **∀ va con →, ∃ va con ∧**; «solo» rovescia la freccia.
> - **¬∀x P(x) ≡ ∃x ¬P(x)** e **¬∃x P(x) ≡ ∀x ¬P(x)**: la negazione di «tutti» è «almeno uno no», non «nessuno».
> - Con più quantificatori **l'ordine conta**: ∀x ∃y («a ciascuno piace una ragazza») è diverso da ∃y ∀x («c'è una ragazza che piace a tutti»).
> - Le regole dei quantificatori viste qui sono due: si **elimina ∀** sostituendo la variabile con un oggetto (e poi si usa il *modus ponens*: è ciò che fa un motore inferenziale); si **introduce ∃** da un caso preciso.
