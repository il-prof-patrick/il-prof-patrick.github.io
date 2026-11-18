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

> **[WIDGET F2.1.1]** *Prova tu · è una proposizione?*
> Sei carte con una frase ciascuna; lo studente sceglie «sì» o «no» e al clic compare la spiegazione.
> 1. «Roma è la capitale d’Italia» → **sì**, ed è vera.
> 2. «7 è un numero pari» → **sì**, ed è falsa: anche le frasi false sono proposizioni.
> 3. «Che ore sono?» → **no**: è una domanda, non afferma niente.
> 4. «Chiudi la porta!» → **no**: è un ordine.
> 5. «La pizza è il cibo più buono» → **no**: è un giudizio personale, il valore cambia da persona a persona.
> 6. «Questa frase è falsa» → **no**: se fosse vera sarebbe falsa e viceversa, quindi non può avere un valore di verità.
> Alla fine: Una proposizione afferma qualcosa e ha un solo valore di verità, uguale per tutti: vero o falso.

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

> **[SCHEMA F2.2.1]** *Smontare una frase*
> In alto la frase «Se piove e non ho l'ombrello, mi bagno», con le parole «se… allora», «e», «non» evidenziate in ambra (i connettivi) e le tre parti «piove», «ho l'ombrello», «mi bagno» sottolineate in verde acqua (le proposizioni atomiche). Sotto, da ogni parte verde una freccia verso la sua lettera: p, q, r. In fondo la frase riscritta: «se p e non q, allora r».

#### Che cos'è la logica proposizionale

Ora c'è tutto ciò che serve per dire con precisione di che cosa si occupa questo capitolo.

> **[CONCETTO]** *Logica proposizionale*
> La **logica proposizionale** è la parte della logica classica che studia i ragionamenti la cui validità dipende **soltanto dai connettivi**. Le **proposizioni atomiche** sono **unità non analizzate**, indicate con variabili proposizionali, e ogni proposizione composta ha un valore di verità **determinato da quelli delle atomiche**.
>
> In altre parole: «Se piove, la strada è bagnata; piove; quindi la strada è bagnata» è valido grazie al solo «se… allora», e la logica proposizionale lo riconosce. «Tutti gli uomini sono mortali; Socrate è un uomo; quindi Socrate è mortale» per lei diventa «p, q, quindi r» e **non risulta valido**: ciò che lo rende valido sta *dentro* le frasi, in «tutti» e in «Socrate», e lei non lo vede. Servirà la **logica dei predicati** (capitolo 5).

> **[SCHEMA F2.2.2]** *Dalle atomiche alla composta* · in una riga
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

> **[SCHEMA F2.3.1]** *Interruttori in serie e in parallelo*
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

> **[ANIMAZIONE F2.4.1]** *La promessa è stata mantenuta?*
> **Fa capire:** che l'implicazione è falsa solo quando l'antecedente è vero e il conseguente falso, riempiendo la tavola di verità un caso alla volta con una situazione concreta.
> **Nota:** la tavola è ordinata partendo dal falso (F F, F V, V F, V V); ogni caso, quando viene raccontato, va a occupare la sua riga.
> **Scena iniziale (passo 0):** in alto il fumetto «Se prendi 8, ti porto al cinema». A sinistra un foglio di verifica senza voto; a destra una tavola vuota con le colonne p, q, «se p allora q» e la legenda «p = prendi 8 · q = vai al cinema». Descrizione: «La promessa collega due proposizioni: p "prendi 8" e q "ti porto al cinema". Vediamo i quattro casi possibili.»
> **Passo 1:** sul foglio compare 5, accanto una casa («niente cinema»); fascia verde acqua «promessa non tradita»; nella tavola la riga F F V. Descrizione: «Prendi 5 e niente cinema: la promessa parlava dell'8, e nessuno l'ha tradita. Vero.»
> **Passo 2:** 8 e un biglietto del cinema; fascia verde acqua; riga V V V. Descrizione: «Prendi 8 e vai al cinema: la promessa è mantenuta. Vero.»
> **Passo 3:** 8 e la casa; fascia rossa «promessa tradita»; riga V F F in rosso. Descrizione: «Prendi 8 ma non vai al cinema: la promessa è tradita. È l'unico caso in cui l'implicazione è falsa.»
> **Passo 4:** 5 e il biglietto del cinema; fascia verde acqua; riga F V V. Descrizione: «Prendi 5 e ti porto lo stesso al cinema: la promessa parlava solo dell'8, quindi non è tradita. Vero. Con l'antecedente falso, l'implicazione è sempre vera.»

> **[ANIMAZIONE F2.4.2]** *Una regola sui numeri*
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

> **[WIDGET F2.4.3]** *Prova tu · interruttori e lampadina*
> Due interruttori, p e q (acceso = vero, spento = falso), un menu per scegliere il connettivo (NOT, AND, OR, XOR, se… allora, se e solo se) e una lampadina che si accende quando la proposizione composta è vera. Accanto, la tavola di verità del connettivo scelto con la riga corrispondente agli interruttori evidenziata (come tutte le tavole del modulo, ordinata partendo dal falso). Con NOT si usa solo l'interruttore p.

Con le proposizioni e i connettivi si può finalmente tradurre in simboli una frase qualunque.

### 2.5 Dalla lingua alle formule

Tradurre una frase in una formula, cioè **formalizzare**, si fa in tre mosse: **trovare le proposizioni atomiche** e dar loro una lettera, **riconoscere i connettivi**, anche quando sono nascosti in altre parole, e **mettere le parentesi** dove servono.

> **[ANIMAZIONE F2.5.1]** *Traduci la frase*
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

> **[SCHEMA F2.5.2]** *Il linguaggio della logica proposizionale* · in una riga
> Blocco «simboli» (sottotitolo «variabili, connettivi, parentesi») ⟶ freccia con sotto «sintassi» ⟶ blocco «formula ben formata» (sottotitolo «(s ∧ b) → l») ⟶ freccia con sotto «semantica» ⟶ blocco «valore di verità» (sottotitolo «V o F, dalle tavole»).

#### Prova tu: tradurre

Formalizzare si impara facendolo, nelle due direzioni: dall’italiano alla formula e dalla formula all’italiano, cioè leggere a parole una formula.

> **[WIDGET F2.5.3]** *Prova tu · dall’italiano alla formula*
> Dodici carte con una frase e la legenda delle lettere. Lo studente scrive la formula (con i tasti dei connettivi o con la tastiera) e la controlla: il widget la confronta con la soluzione riga per riga della tavola di verità, quindi va bene anche ogni formula equivalente. Se sbaglia può riprovare o vedere la soluzione.
> 1. «Piove e fa freddo» (p = «piove», f = «fa freddo») → **p ∧ f**. «e» è la congiunzione: la frase è vera solo se sono vere tutte e due.
> 2. «Non piove, ma fa freddo» (p = «piove», f = «fa freddo») → **¬p ∧ f**. «ma» è un ∧ con una sfumatura di contrasto, che in logica si perde. Il «non» vale solo per «piove».
> 3. «Né studio né ascolto musica» (s = «studio», m = «ascolto musica») → **¬s ∧ ¬m**. «né… né…» vuol dire «non… e non…»: non studio e non ascolto musica.
> 4. «Non è vero che studio e ascolto musica» (s = «studio», m = «ascolto musica») → **¬(s ∧ m)**. «non è vero che» vale per tutta la frase: servono le parentesi. Senza, ¬s ∧ m direbbe «non studio e ascolto musica».
> 5. «O prendi il bus o vai a piedi» (b = «prendi il bus», a = «vai a piedi») → **b ⊕ a**. «o… o…» indica che si fa una cosa sola delle due: è lo XOR.
> 6. «Esci solo se hai finito i compiti» (e = «esci», c = «hai finito i compiti») → **e → c**. «p solo se q» è p → q: finire i compiti serve per uscire, ma non basta. c → e direbbe «se hai finito i compiti, esci».
> 7. «Hai lo sconto se hai meno di 18 anni o sei studente» (s = «hai lo sconto», m = «hai meno di 18 anni», t = «sei studente») → **(m ∨ t) → s**. la condizione, dopo il «se», è tutta «m o t»: le parentesi la tengono insieme. È un OR inclusivo: chi ha 16 anni ed è studente ha lo sconto.
> 8. «Vado al mare, a meno che piova» (m = «vado al mare», p = «piove») → **¬p → m**. «a meno che piova» vuol dire «se non piove»: ¬p → m.
> 9. «Se suona la sveglia e non è domenica, mi alzo» (s = «suona la sveglia», d = «è domenica», a = «mi alzo») → **(s ∧ ¬d) → a**. la condizione è tutta «s e non d»: le parentesi la racchiudono, e la conclusione è a.
> 10. «Se non studi, non passi la verifica» (s = «studi», v = «passi la verifica») → **¬s → ¬v**. ogni «non» vale per la sua proposizione: ¬s nella condizione, ¬v nella conclusione. ¬(s → v) negherebbe tutta la regola.
> 11. «Il telefono si sblocca se e solo se l’impronta è giusta» (t = «il telefono si sblocca», i = «l’impronta è giusta») → **t ↔ i**. «se e solo se» è la doppia implicazione: l’impronta giusta basta e serve.
> 12. «Esco anche se piove» (e = «esco», p = «piove») → **e ∧ p**. come «ma», «anche se» afferma tutte e due le cose: esco, e piove. È un ∧.
> Alla fine: Atomiche con la loro lettera, connettivi anche nascosti, parentesi dove servono.

> **[WIDGET F2.5.4]** *Prova tu · dalla formula all’italiano*
> Dodici carte con una formula e la legenda delle lettere. Lo studente scrive la frase in italiano, poi la confronta con la soluzione e la spiegazione e dice lui se la sua diceva la stessa cosa.
> 1. p ∧ ¬o (p = «piove», o = «prendo l’ombrello») → **«Piove e non prendo l’ombrello»**. ∧ si legge «e», e il ¬ vale solo per o.
> 2. ¬(p ∧ f) (p = «piove», f = «fa freddo») → **«Non è vero che piove e fa freddo»**. il ¬ davanti alla parentesi nega tutto «piove e fa freddo»: si legge «non è vero che…». Va bene anche «non è vero che piove e insieme fa freddo».
> 3. ¬p ∧ ¬f (p = «piove», f = «fa freddo») → **«Né piove né fa freddo»**. «non p e non f» si dice, in italiano, «né… né…».
> 4. s → v (s = «studi», v = «passi la verifica») → **«Se studi, passi la verifica»**. s è l’antecedente, quello dopo il «se»; v è il conseguente. Va bene anche «quando studi, passi la verifica».
> 5. v → s (s = «studi», v = «passi la verifica») → **«Passi la verifica solo se studi»**. p → q si legge anche «p solo se q»: studiare serve per passare la verifica. «Passi la verifica se studi» sarebbe s → v.
> 6. b ⊕ a (b = «prendo il bus», a = «vado a piedi») → **«O prendo il bus o vado a piedi»**. lo XOR si dice «o… o…»: una cosa sola delle due. Va bene anche «prendo il bus oppure vado a piedi, ma non tutte e due».
> 7. t ∨ d (t = «hai la tessera», d = «hai un documento») → **«Hai la tessera o un documento, anche tutti e due»**. l’OR è inclusivo: basta una delle due, ma vanno bene anche tutte e due.
> 8. ¬p → m (p = «piove», m = «vado al mare») → **«Vado al mare, a meno che piova»**. «se non piove, vado al mare» va bene così com’è; si dice anche «vado al mare, a meno che piova».
> 9. (a ∧ p) → u (a = «hai l’autorizzazione dei genitori», p = «hai il permesso della presidenza», u = «puoi uscire prima») → **«Se hai l’autorizzazione dei genitori e il permesso della presidenza, puoi uscire prima»**. la parentesi dice che la condizione è tutta «a e p»: servono tutte e due.
> 10. t ↔ i (t = «il telefono si sblocca», i = «l’impronta è giusta») → **«Il telefono si sblocca se e solo se l’impronta è giusta»**. ↔ si legge «se e solo se»: vale nei due sensi. «Se l’impronta è giusta, il telefono si sblocca» è solo i → t.
> 11. ¬(s ∨ g) (s = «guardo una serie», g = «gioco ai videogiochi») → **«Non è vero che guardo una serie o gioco ai videogiochi»**. il ¬ davanti alla parentesi nega tutto l’OR. «Non guardo una serie, oppure gioco ai videogiochi» sarebbe ¬s ∨ g, l’altra ¬s ∨ ¬g.
> 12. p → ¬e (p = «piove», e = «esco») → **«Se piove, non esco»**. il ¬ vale solo per e, nella conclusione. Va bene anche «quando piove, non esco».
> Alla fine: Ogni connettivo ha il suo modo di dirlo in italiano; il ¬ davanti a una parentesi nega tutto ciò che c’è dentro.

> **[RICORDA]**
> - Una **proposizione** è un enunciato dichiarativo con **uno e un solo valore di verità**, vero o falso, attribuito in modo oggettivo; può anche essere falsa. Domande, ordini, giudizi personali e paradossi non sono proposizioni. Vero e falso sono i due valori del **tipo booleano**.
> - Una proposizione è **atomica** se non contiene altre proposizioni, **composta** se è ottenuta da altre con i **connettivi**, il cui valore dipende solo da quello delle proposizioni a cui si applicano. Le atomiche si indicano con **variabili proposizionali** (p, q, r).
> - La **logica proposizionale** è la parte della logica classica che studia i ragionamenti la cui validità dipende soltanto dai connettivi: le atomiche sono unità non analizzate.
> - La **tavola di verità** di un connettivo dà il valore della composta per ogni combinazione di valori. **NOT** rovescia il valore; **AND** è vero solo se sono vere entrambe; **OR** se ne è vera almeno una; **XOR** se ne è vera esattamente una. Nel computer i connettivi sono **porte logiche**.
> - **p → q** è falsa solo quando p è vera e q è falsa (con l'antecedente falso è vera a vuoto); **p ↔ q** è vera quando p e q hanno lo stesso valore.
> - **Formalizzare** significa trovare le atomiche, riconoscere i connettivi anche nascosti e mettere le parentesi; senza parentesi vale la **precedenza** ¬, ∧, ∨, →, ↔. Le **formule ben formate** sono quelle costruite con le regole di sintassi; con le tavole di verità come semantica, la logica proposizionale è un linguaggio formale.
