## 4. Implicazione e ragionamenti

*Gli schemi di ragionamento sempre validi, che si possono concatenare fino a una conclusione sicura, e quelli che sembrano validi ma non lo sono.*

### 4.1 Condizione necessaria e condizione sufficiente

Il regolamento della scuola è pieno di implicazioni: «se hai almeno 18 anni, puoi giustificarti da solo», «se superi il limite di assenze, non puoi essere scrutinato». Per leggerle bene servono due parole.

#### Che cosa basta e che cosa serve

> **[CONCETTO]** *Condizione sufficiente e condizione necessaria*
> In un'implicazione vera p → q, l'antecedente p è **condizione sufficiente** per q: la verità di p **garantisce** quella di q. Il conseguente q è **condizione necessaria** per p: se q è falsa, **p non può essere vera**.
>
> In altre parole: sufficiente vuol dire che **basta**: se c'è p, c'è anche q. Necessaria vuol dire che **serve**: senza q non può esserci p, ma q da sola non basta.

> **[SCHEMA F4.1.1]** *Roma e l'Italia*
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

> **[SCHEMA F4.2.1]** *Il quadrato delle quattro frasi*
> Quattro riquadri disposti a quadrato, con l'esempio «Se un animale è un gatto, allora ha quattro zampe». In alto a sinistra l'originale p → q (vera, verde acqua); in alto a destra l'inversa «se ha quattro zampe, è un gatto» (falsa, rossa: un cane); in basso a sinistra la contraria «se non è un gatto, non ha quattro zampe» (falsa, rossa: un cane); in basso a destra la contronominale «se non ha quattro zampe, non è un gatto» (vera, verde acqua). Una freccia ≡ collega originale e contronominale. Sotto, la tavola con righe F F, F V, V F, V V e tutte e quattro le frasi: p → q (V, V, F, V) e ¬q → ¬p (V, V, F, V), uguali, in verde; q → p (V, F, V, V) e ¬p → ¬q (V, F, V, V), diverse dall'originale, con le celle che cambiano in rosso.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «"Chi ha la patente ha almeno 18 anni". Quindi chi non ha la patente ha meno di 18 anni?»
> **Risposta:** no: quella è la contraria e non vale (tanti maggiorenni non hanno la patente). Vale la contronominale: chi ha meno di 18 anni non ha la patente.

### 4.3 Le regole di inferenza

Nel capitolo 1 un argomento era valido quando è impossibile che le premesse siano vere e la conclusione falsa. Con le tavole di verità del capitolo 3 questa idea si può controllare caso per caso.

#### La conseguenza logica

> **[CONCETTO]** *Conseguenza logica*
> Una formula C è **conseguenza logica** di alcune formule, le premesse, se **in ogni riga** della tavola di verità in cui **le premesse sono tutte vere** è vera anche C.
>
> In altre parole: è la validità del capitolo 1, controllata con la tavola. La tavola non trova la conclusione da sola: la conclusione si **propone**, e la tavola dice se segue dalle premesse oppure no.

Il controllo si fa sempre allo stesso modo. Si scrive la tavola con **una colonna per ogni premessa** e **una per la conclusione** proposta. Poi si guardano **solo le righe in cui le premesse sono tutte vere**: nelle altre il ragionamento non parte nemmeno, e non contano. Se in tutte queste righe anche la conclusione è vera, la conclusione segue dalle premesse.

> **[ESEMPIO]** *Il modus ponens con la tavola*
> Premesse p → q e p, conclusione proposta q. Le due premesse sono vere insieme in una sola riga, quella con p vero e q vero, e lì anche q è vera. Quindi q è conseguenza logica di p → q e p: lo schema è valido, qualunque cosa ci sia al posto di p e di q.
>
> In quella riga è vera anche p, ma p è già una premessa: concluderla non direbbe niente di nuovo. La conclusione utile è quella che **prima non si sapeva**, cioè q.
> **[SCHEMA F4.3.1]** *Il modus ponens nella tavola*
> Tavola con le righe F F, F V, V F, V V; colonne p, q, poi le premesse p → q e p, poi la conclusione q. La quarta riga, l'unica in cui le premesse sono vere tutte e due, è evidenziata in verde acqua, con la scritta «conclusione vera»; le altre sono sbiadite, con la scritta «premesse non tutte vere».

#### Il controesempio

Lo stesso controllo dice anche quando una conclusione **non** segue: basta trovare **una sola riga sbagliata**.

> **[CONCETTO]** *Controesempio*
> Un **controesempio** a un argomento è un **caso** in cui **le premesse sono tutte vere** e **la conclusione è falsa**. Ne basta **uno** per dimostrare che l'argomento non è valido.
>
> In altre parole: nella tavola di verità un controesempio è una riga con le premesse vere e la conclusione falsa. Se c'è anche una sola riga così, la conclusione non è conseguenza logica delle premesse.

> **[ESEMPIO]** *Perché da p → q e q non si ricava p*
> Premesse p → q e q, conclusione proposta p. Le premesse sono vere insieme in due righe. Nella riga con p vero e q vero anche p è vera; ma nella riga con p falso e q vero (dove p → q è vera a vuoto) p è falsa: è un controesempio, quindi p non segue.
>
> A parole è lo stampo non valido del capitolo 1: «se è un gatto, ha quattro zampe; Fido ha quattro zampe; quindi Fido è un gatto». Fido è un cane: ha quattro zampe (q vera), ma non è un gatto (p falsa).
> **[SCHEMA F4.5.1]** *La riga del controesempio*
> Tavola con le righe F F, F V, V F, V V; colonne p, q, poi le premesse p → q e q, poi la conclusione p. La seconda riga (p falso, q vero) è evidenziata in rosso con la scritta «controesempio»; la quarta in verde acqua; le altre sbiadite.

#### Con qualunque connettivo

Il controllo non riguarda solo l'implicazione: funziona con **qualunque connettivo**, perché ogni premessa, qualunque forma abbia, ha la sua colonna nella tavola.

> **[ESEMPIO]** *Il sillogismo disgiuntivo con la tavola*
> Premesse p ∨ q e ¬p, conclusione proposta q. ¬p è vera solo nelle righe con p falso; di queste, p ∨ q è vera solo in quella con q vero. Le premesse sono vere insieme in una sola riga, e lì q è vera: q è conseguenza logica di p ∨ q e ¬p.
> **[SCHEMA F4.3.3]** *Il sillogismo disgiuntivo nella tavola*
> Tavola con le righe F F, F V, V F, V V; colonne p, q, poi le premesse p ∨ q e ¬p, poi la conclusione q. La seconda riga (p falso, q vero), l'unica con le premesse vere tutte e due, è evidenziata in verde acqua; le altre sono sbiadite.

#### Gli stampi sempre validi

Uno schema come il *modus ponens* o il sillogismo disgiuntivo, in cui la conclusione è conseguenza logica delle premesse **qualunque formula si metta al posto delle lettere**, si chiama **regola di inferenza**. Basta controllarlo una volta con la tavola, e poi vale per sempre. Le regole di inferenza sono gli «stampi» validi del capitolo 1, e sono gli strumenti con cui ragiona il programma che applica le regole di un sistema a regole (il *motore inferenziale*, come diremo nel capitolo 8).

Nella tabella ogni regola è scritta come nel capitolo 1: **le premesse sopra la riga, la conclusione sotto**.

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

### 4.4 La derivazione

Con la tavola la conseguenza logica si controlla in modo sicuro, ma **le righe sono 2ⁿ**: con molte variabili diventano troppe. C'è un'altra strada: invece di provare tutti i casi, si applicano le regole di inferenza una dopo l'altra.

#### Una catena di regole

> **[CONCETTO]** *Derivazione*
> Una **derivazione** (o **dimostrazione**) di una conclusione da certe premesse è una **sequenza finita di formule** in cui ognuna è **una premessa** oppure è **ottenuta dalle formule precedenti con una regola di inferenza**, e l'ultima è la conclusione.
>
> In altre parole: è una catena di passi, ciascuno giustificato da una regola. «Dimostrazione» è la parola dei matematici: un teorema si dimostra proprio così, un passo alla volta. **È così che ragiona un motore inferenziale**: non prova tutti i casi, applica regole.

> **[ANIMAZIONE F4.4.1]** *L'indagine del detective*
> **Fa capire:** che una derivazione è una catena di regole di inferenza, ognuna delle quali usa premesse o risultati già ottenuti, fino alla conclusione.
> **Scena iniziale (passo 0):** a sinistra il riquadro «Indizi (premesse)» con quattro schede: «1. porta ∨ finestra — entrato dalla porta o dalla finestra»; «2. porta → serratura rotta — se dalla porta, serratura rotta»; «3. ¬ serratura rotta — la serratura è intatta»; «4. finestra → impronte — se dalla finestra, impronte in giardino». A destra il riquadro vuoto «Derivazione». Descrizione: «Un furto: il detective ha quattro indizi. Ognuno è una proposizione, scritta anche in formula.»
> **Passo 1:** gli indizi 2 e 3 si colorano d'ambra; a destra compare «5. ¬ porta — *modus tollens* (2, 3)». Descrizione: «Dagli indizi 2 e 3: se fosse entrato dalla porta, la serratura sarebbe rotta; ma è intatta. Quindi non è entrato dalla porta.»
> **Passo 2:** si colorano l'indizio 1 e il passo 5; compare «6. finestra — sillogismo disgiuntivo (1, 5)». Descrizione: «Dagli indizi 1 e 5: o porta o finestra; non dalla porta. Quindi dalla finestra.»
> **Passo 3:** si colorano l'indizio 4 e il passo 6; compare «7. impronte in giardino — *modus ponens* (4, 6)». Descrizione: «Dagli indizi 4 e 6: se dalla finestra, ci sono impronte in giardino. Conclusione: cercate in giardino!»
> **Passo 4:** la conclusione 7 si illumina in verde acqua. Descrizione: «Ogni passo usa una regola di inferenza valida: la conclusione è conseguenza logica degli indizi. È così che ragiona un motore inferenziale.»

> **[WIDGET F4.4.2]** *Prova tu · quale regola?*
> Tre derivazioni nuove (la gita, la verifica, il telefono), spezzate in passi: ogni carta è un passo, con le formule da cui parte («Sai che») e quella che ricava («Ricavi»). Lo studente sceglie quale regola di inferenza giustifica il passo; al clic compare la spiegazione. Bottoni: *modus ponens*, *modus tollens*, sillogismo ipotetico, sillogismo disgiuntivo, eliminazione della congiunzione.
> 1. «La gita. Sai che: p → q (se piove, la gita è rinviata) e p (piove). Ricavi: q (la gita è rinviata).» → **modus ponens**: c’è la regola p → q e c’è il suo antecedente p, quindi segue q.
> 2. «La gita. Sai che: q → r (se la gita è rinviata, si fa lezione) e q (la gita è rinviata, ricavato al passo prima). Ricavi: r (si fa lezione).» → **modus ponens**: di nuovo una regola e il suo antecedente. La conclusione r arriva in due passi, ciascuno con una regola: è una derivazione.
> 3. «La gita, un’altra strada. Sai che: p → q (se piove, la gita è rinviata) e q → r (se la gita è rinviata, si fa lezione). Ricavi: p → r (se piove, si fa lezione).» → **sillogismo ipotetico**: due implicazioni in fila, la seconda parte da dove arriva la prima. Poi, con p e un modus ponens, si arriva a r anche così.
> 4. «La verifica. Sai che: s ∧ c (ho studiato e ho capito). Ricavi: c (ho capito).» → **eliminazione della congiunzione**: se è vera una congiunzione, è vera ciascuna delle sue parti.
> 5. «La verifica. Sai che: c → v (se ho capito, passo la verifica) e c (ho capito, ricavato al passo prima). Ricavi: v (passo la verifica).» → **modus ponens**: la regola c → v e il suo antecedente c danno v.
> 6. «Il telefono. Sai che: s → l (se è scarico, la spia lampeggia) e ¬l (la spia non lampeggia). Ricavi: ¬s (non è scarico).» → **modus tollens**: il conseguente l è falso, quindi è falso anche l’antecedente s.
> 7. «Il telefono. Sai che: s ∨ r (è scarico o è rotto) e ¬s (non è scarico, ricavato al passo prima). Ricavi: r (è rotto).» → **sillogismo disgiuntivo**: delle due possibilità una è esclusa, resta l’altra. Il telefono va portato a riparare.
> Alla fine: Ogni passo usa una sola regola, applicata a premesse o a formule già ricavate: messe in fila, formano una derivazione.

Una derivazione è una deduzione: se le premesse sono vere, la conclusione è certa. Ma non tutti i ragionamenti che facciamo sono deduzioni.

### 4.5 Deduzione, induzione e abduzione

Accanto alla deduzione ci sono altri due modi di ragionare, e uno dei due usa proprio la forma di uno schema non valido.

#### Tre tipi di inferenza

> **[NELLA STORIA]** *Peirce e i fagioli*
> Il filosofo e logico americano Charles S. Peirce (1839–1914) fu il primo a distinguere con chiarezza i tre tipi di ragionamento, in un articolo del 1878 in cui usava proprio l'esempio del sacco di fagioli.
> **[FOTO]** *Charles S. Peirce* · di riconoscimento
> ![Charles S. Peirce](https://upload.wikimedia.org/wikipedia/commons/5/58/Charles_Sanders_Peirce.jpg)
> Fonte: commons:Charles Sanders Peirce.jpg

Per confrontare i tre ragionamenti si usa proprio il suo esempio, il sacco di fagioli. Ogni ragionamento mette insieme tre pezzi:
- la **regola**, un'affermazione generale: «tutti i fagioli di questo sacco sono bianchi» (p → q);
- il **caso**, che dice che un oggetto particolare rientra nella regola: «questi fagioli vengono da questo sacco» (p);
- il **risultato**, la proprietà che quell'oggetto ha: «questi fagioli sono bianchi» (q).

I tre tipi di ragionamento partono da due di questi pezzi e ricavano il terzo.

> **[CONCETTO]** *Deduzione, induzione e abduzione*
> Deduzione, induzione e abduzione sono tre tipi di **inferenza**, che si distinguono per il pezzo che ricavano:
> - la **deduzione** ricava il **risultato** dalla regola e dal caso;
> - l'**induzione** ricava la **regola generale** da tanti casi di cui si conosce il risultato;
> - l'**abduzione** ricava il **caso**, cioè l'**ipotesi che meglio spiega** un risultato osservato, dalla regola e dal risultato.
>
> In altre parole: la deduzione va da una regola generale a un caso particolare, ed è quella di cui abbiamo parlato finora: da p → q e p ricava q, è il *modus ponens*. L'induzione fa il cammino opposto, dai casi alla regola. L'abduzione è il ragionamento del medico e del detective: cerca la spiegazione più probabile di ciò che vede.

> **[ANIMAZIONE F4.6.1]** *I fagioli di Peirce*
> **Fa capire:** che deduzione, induzione e abduzione usano gli stessi tre elementi (regola, caso, risultato), ma partono da due diversi e ricavano il terzo.
> **Scena iniziale (passo 0):** un sacco di fagioli e una manciata di fagioli bianchi sul tavolo. Tre schede vuote: «Regola», «Caso», «Risultato». Descrizione: «Un sacco, una manciata di fagioli: tre ragionamenti diversi con gli stessi elementi.»
> **Passo 1 (deduzione):** le schede «Regola: tutti i fagioli di questo sacco sono bianchi» e «Caso: questi fagioli vengono da questo sacco» si riempiono; una freccia porta a «Risultato: questi fagioli sono bianchi», con l'etichetta «certo». Descrizione: «Deduzione: dalla regola e dal caso ricavo il risultato. È certo.»
> **Passo 2 (induzione):** si riempiono «Caso» e «Risultato» (prendo dal sacco una manciata: sono tutti bianchi); la freccia porta a «Regola: tutti i fagioli del sacco sono bianchi», con l'etichetta «probabile». Descrizione: «Induzione: da tanti casi ricavo una regola generale. È solo probabile: in fondo al sacco potrebbe esserci un fagiolo nero.»
> **Passo 3 (abduzione):** si riempiono «Regola» e «Risultato» (trovo dei fagioli bianchi vicino al sacco); la freccia porta a «Caso: questi fagioli vengono da quel sacco», con l'etichetta «probabile». Descrizione: «Abduzione: dalla regola e dal risultato immagino la spiegazione più probabile. Ma potrebbero venire da un altro sacco.»

#### Il limite dell'induzione

Il limite dell'induzione lo racconta una storia famosa: il **tacchino induttivista**.

> **[ANIMAZIONE F4.6.2]** *Il tacchino induttivista*
> **Fa capire:** che l'induzione, anche con tantissimi esempi, non dà mai una certezza.
> **Scena iniziale (passo 0):** un tacchino nel recinto di una fattoria e, accanto, un calendario e una barra vuota «quanto è sicuro il tacchino». Descrizione: «Un tacchino arriva in una fattoria e osserva quello che succede.»
> **Passo 1:** sul calendario «giorno 1»; alle 9 arriva il contadino con il cibo; la barra sale appena. Descrizione: «Il primo giorno, alle 9, gli portano da mangiare. Il tacchino prende nota.»
> **Passo 2:** il calendario scorre: giorno 2, 10, 50; una volta piove, una volta c'è il sole, una volta è domenica, e il cibo arriva sempre alle 9; la barra sale. Descrizione: «Il cibo arriva alle 9 con la pioggia e con il sole, di lunedì e di domenica. Il tacchino raccoglie sempre più osservazioni.»
> **Passo 3:** giorno 300; sopra il tacchino compare il fumetto «Ogni giorno alle 9 mi danno da mangiare»; la barra è quasi piena. Descrizione: «Dopo tante osservazioni, il tacchino ricava una regola generale. Ne è sicurissimo.»
> **Passo 4:** sul calendario «24 dicembre»; sono le 9, ma il cibo non arriva; la barra crolla; in un riquadro a lato, una tavola apparecchiata per il pranzo di Natale. Descrizione: «La vigilia di Natale il cibo non arriva: il tacchino finisce sulla tavola di Natale. Nessun numero di osservazioni rende certa una regola ricavata per induzione.»

#### I tre ragionamenti a confronto

Per confrontarli usiamo un solo esempio, con i suoi tre pezzi:
- la **regola**: «chi nasce a Roma è italiano» (p → q);
- il **caso**: «Mario è nato a Roma» (p);
- il **risultato**: «Mario è italiano» (q).

| | Deduzione | Induzione | Abduzione |
|---|---|---|---|
| Parte da | una regola e un caso: «chi nasce a Roma è italiano» e «Mario è nato a Roma» | tanti casi e i loro risultati: «Mario è nato a Roma ed è italiano», «Giulia è nata a Roma ed è italiana», … | una regola e un risultato osservato: «chi nasce a Roma è italiano» e «Mario è italiano» |
| Arriva a | un risultato: «Mario è italiano» | una regola generale: «chi nasce a Roma è italiano» | un caso, la spiegazione più probabile: «Mario è nato a Roma» |
| La conclusione è | **certa**: il risultato è conseguenza logica della regola e del caso, quindi, se queste premesse sono vere, non può essere falso | **probabile**: basta un caso che non rispetta la regola per smentirla (una persona nata a Roma da genitori stranieri, che non è italiana) | **probabile**: basta scoprire un'altra spiegazione dello stesso risultato per smentirla (Mario è nato a Milano) |
| Quanto è potente | poco: non dice niente che non fosse già nelle premesse | molto: una regola che vale anche per i casi mai visti | moltissimo: un'idea nuova, che prima non c'era, per spiegare il fatto |
| Nell'IA | l'IA simbolica, che applica regole | l'apprendimento automatico, che ricava regole dagli esempi | i sistemi di diagnosi |

Certezza e potenza vanno in direzioni opposte: **più un ragionamento dice di nuovo, meno è sicuro**.

L'abduzione ha la forma dello **schema non valido** del paragrafo 4.3, quello smontato con il controesempio: da p → q e q ricava p. «Chi ha l'influenza ha la febbre; ho la febbre; quindi ho l'influenza». Non è valida, perché la febbre può avere tante altre cause, ma **usata con prudenza** è il modo in cui medici e detective scelgono l'ipotesi da verificare.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Il medico vede febbre e mal di gola e dice "è influenza": ha fatto una deduzione?»
> **Risposta:** no, un'abduzione: ha scelto la spiegazione più probabile, che potrebbe essere sbagliata. Per questo a volte servono altri esami.

> **[ERRORE TIPICO]**
> ✗ «Il tacchino aveva visto il cibo arrivare per 300 giorni di fila: la sua regola era sicura.»
> ✓ Era un'**induzione**, quindi solo **probabile**: per quanti siano i casi osservati, il caso successivo può smentire la regola.

Usate senza prudenza, induzione e abduzione diventano errori di ragionamento: è uno dei modi in cui nascono le fallacie.

### 4.6 Le fallacie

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

L'affermazione del conseguente è lo schema smontato nel paragrafo 4.3 (Fido ha quattro zampe, quindi è un gatto), ed è la forma dell'abduzione (paragrafo 4.5): ora ha un nome. Le altre due si smontano allo stesso modo, con un **controesempio**: una riga della tavola in cui le premesse sono vere e la conclusione è falsa.

#### Le fallacie informali

Le fallacie della vita di tutti i giorni hanno spesso una forma che sembra a posto: a non reggere è il contenuto. Molte sono **induzioni o abduzioni fatte male** (paragrafo 4.5).

| Fallacia | Esempio | Perché non regge |
|---|---|---|
| **falso dilemma** | «O mi passi i compiti o non sei un vero amico» | presenta come uno XOR due sole possibilità, quando ce ne sono altre: si può essere amici e dire di no |
| **generalizzazione affrettata** | «Ho perso tre partite con questo personaggio: è il più scarso del gioco» | è un'induzione fatta con pochissimi esempi: tre partite dicono poco, magari erano avversari forti |
| ***post hoc*** (falsa causa) | «Ho guardato la partita con la maglia fortunata e abbiamo vinto: domenica la rimetto» | scambia la correlazione per una causa: che due cose capitino insieme non vuol dire che una causi l'altra |
| **bias del sopravvissuto** | «Tanti miliardari hanno lasciato l'università: lasciarla aiuta ad avere successo» | guarda solo chi ce l'ha fatta: i tantissimi che hanno lasciato e non sono diventati ricchi non finiscono sui giornali |
| **euristica della disponibilità** | «Meglio andare in macchina che in aereo: al telegiornale parlano sempre di incidenti aerei» | giudica quanto è probabile una cosa da quanto è facile ricordarne un esempio: un incidente aereo fa notizia per giorni, i tanti incidenti stradali no, eppure in auto il rischio è molto più alto |

> **[WIDGET F4.5.2]** *Prova tu · valido o fallacia?*
> Una serie di carte con un ragionamento ciascuna, prese dalla scuola, dalla pubblicità e dai social. Per ogni carta lo studente sceglie «valido» o «fallacia»; al clic compare il nome della regola o della fallacia e, per le fallacie, un controesempio. Carte: un *modus ponens*, un *modus tollens*, un sillogismo disgiuntivo, un'affermazione del conseguente, una negazione dell'antecedente, un'affermazione di un disgiunto, un falso dilemma, una generalizzazione affrettata, un *post hoc*, un'euristica della disponibilità, un bias del sopravvissuto.
> 1. «Se c’è lo sciopero dei bus, arrivo in ritardo. Oggi c’è lo sciopero dei bus. Quindi arrivo in ritardo.» → **valido** (modus ponens): c’è la regola, c’è l’antecedente, quindi segue il conseguente.
> 2. «Chi usa questa crema ha la pelle liscia. Giulia ha la pelle liscia. Quindi usa questa crema.» → **fallacia** (affermazione del conseguente): controesempio: Giulia può avere la pelle liscia per tutt’altro motivo, senza aver mai usato la crema.
> 3. «Se il telefono fosse carico, si accenderebbe. Non si accende. Quindi non è carico.» → **valido** (modus tollens): il conseguente è falso, quindi lo è anche l’antecedente.
> 4. «O compri il telefono nuovo, o resterai indietro rispetto a tutti.» → **fallacia** (falso dilemma): presenta due sole possibilità, ma ce ne sono altre: per esempio tenere il telefono che hai.
> 5. «Se studi, prendi la sufficienza. Non hai studiato. Quindi non prenderai la sufficienza.» → **fallacia** (negazione dell’antecedente): controesempio: conoscevi già l’argomento e prendi la sufficienza lo stesso.
> 6. «La password è “gatto” oppure “cane”. Non è “gatto”. Quindi è “cane”.» → **valido** (sillogismo disgiuntivo): delle due possibilità una è esclusa, resta l’altra.
> 7. «Per iscriverti serve l’email o il numero di telefono. Hai dato l’email. Quindi non hai un numero di telefono.» → **fallacia** (affermazione di un disgiunto): controesempio: si possono avere tutti e due. L’«o» è inclusivo, non è uno XOR.
> 8. «Ho visto due video di gatti che odiano l’acqua: tutti i gatti odiano l’acqua.» → **fallacia** (generalizzazione affrettata): due casi sono troppo pochi per una regola generale: basta un gatto a cui piace l’acqua per smentirla.
> 9. «Da quando ho la cover nuova la batteria dura meno: è colpa della cover.» → **fallacia** (post hoc (falsa causa)): le due cose capitano insieme, ma magari la batteria si è consumata con il tempo o è arrivato un aggiornamento.
> 10. «Quest’estate niente bagni al mare: al telegiornale parlano sempre di squali.» → **fallacia** (euristica della disponibilità): le notizie sugli squali restano in mente proprio perché sono rare; il rischio vero di un attacco è bassissimo.
> 11. «I ristoranti del centro aperti da più di cinquant’anni sono tutti buonissimi: una volta si cucinava meglio.» → **fallacia** (bias del sopravvissuto): vediamo solo i ristoranti rimasti aperti; quelli dove si cucinava male hanno chiuso da tempo e nessuno li ricorda.
> Alla fine: Le fallacie formali si smontano con un controesempio, un caso con le premesse vere e la conclusione falsa; quelle informali mostrando che cosa non regge nelle premesse.

> **[ERRORE TIPICO]**
> ✗ «Tutti i campioni bevono questa bibita: se la bevo divento un campione.»
> ✓ È un'**affermazione del conseguente** («campione → beve la bibita; bevo la bibita; quindi sono un campione») e insieme una **falsa causa**: la pubblicità fa passare per una causa del successo una cosa che, al massimo, lo accompagna.

#### Le fallacie e l'IA

Le fallacie non sono un problema solo delle persone. Un sistema a regole applica solo regole di inferenza valide, quindi **non commette fallacie formali**: il suo punto debole sono le **regole**, che non mette mai in dubbio. Se chi le ha scritte ha fatto una fallacia informale, per esempio una **generalizzazione affrettata**, il sistema la ripete ogni volta. Chi, dopo aver visto qualche email truffaldina, scrive la regola «se nel testo c'è "gratis", è spam» ottiene un filtro che scarta anche l'avviso della scuola sulla visita gratuita al museo.

Le fallacie informali riguardano ancora di più l'**apprendimento automatico**, in cui un programma ricava le regole da tanti esempi (è un'induzione, paragrafo 4.5). Qui il punto debole sono gli **esempi**: se in quelli due cose capitano spesso insieme, il modello le collega, anche se una non è la causa dell'altra. Un modello che impara dai dati **trova correlazioni, non cause**: è il *post hoc* fatto da una macchina. In un esperimento del 2016, un modello addestrato a distinguere nelle foto i lupi dai cani husky sembrava funzionare bene, ma in realtà guardava lo sfondo: nelle foto con cui aveva imparato, i lupi stavano quasi sempre sulla neve.

Con **pochi esempi**, o esempi tutti simili tra loro, il modello fa una **generalizzazione affrettata**. Con esempi presi solo dai casi «rimasti» cade nel **bias del sopravvissuto**: un modello che decide a chi concedere un prestito, se impara solo dai prestiti concessi in passato, non ha mai visto che cosa sarebbe successo con le persone a cui il prestito era stato rifiutato.

> **[RICORDA]**
> - In **p → q**, p è condizione **sufficiente** per q (basta) e q è condizione **necessaria** per p (serve); se valgono entrambe, è un «se e solo se».
> - Da p → q si ricavano inversa (q → p), contraria (¬p → ¬q) e contronominale (¬q → ¬p): **solo la contronominale è equivalente** all'originale.
> - Una conclusione è **conseguenza logica** delle premesse se è vera in ogni riga in cui lo sono tutte le premesse. Una **regola di inferenza** (*modus ponens*, *modus tollens*, sillogismi…) è uno schema in cui la conclusione è sempre conseguenza logica delle premesse. Un **controesempio**, una riga con le premesse vere e la conclusione falsa, basta a dimostrare che una conclusione non segue.
> - Una **derivazione** (o dimostrazione) è una sequenza di formule in cui ognuna è una premessa o segue dalle precedenti con una regola di inferenza: è così che ragiona un motore inferenziale, senza provare tutte le 2ⁿ righe.
> - La **deduzione** è certa; l'**induzione** (dai casi alla regola) e l'**abduzione** (la spiegazione più probabile) danno conclusioni solo probabili, ma dicono di più: più un ragionamento è potente, meno è sicuro.
> - Una **fallacia** è un argomento non valido che sembra valido: **formale** se sbaglia la forma (affermazione del conseguente, negazione dell'antecedente…), **informale** se sbaglia il contenuto (falso dilemma, falsa causa, bias del sopravvissuto…). Un modello che impara dai dati può cadere nelle fallacie informali: trova correlazioni, non cause.
