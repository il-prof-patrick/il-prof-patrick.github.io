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

> **[FOTO F8.1.1]** *Allen Newell e Herbert Simon* · di riconoscimento
> ![Allen Newell e Herbert Simon](https://www.letr.ai/_astro/67077c7bcd7ce44bad4703e5.CoPvmsMc_11u0Lm.webp)
> Fonte: https://www.letr.ai/en/blog/story-20211126-3

#### Mondi piccoli

I pionieri erano molto ottimisti: nel 1965 Herbert Simon prevedeva che entro vent'anni le macchine sarebbero state capaci di fare qualunque lavoro di un essere umano. I risultati migliori arrivarono invece in **mondi piccoli e ben definiti**. Il più famoso è **SHRDLU**, il programma scritto da Terry Winograd al MIT tra il 1968 e il 1970: un braccio virtuale muoveva cubi, piramidi e scatole in un mondo dei blocchi, come quello del capitolo 5, e **capiva comandi e domande in inglese**.

> **[FOTO F8.1.2]** *SHRDLU* · da guardare nei dettagli
> Didascalia: lo schermo di SHRDLU: in alto il comando «Pick up a big red block» («prendi un blocco rosso grande») e la risposta «OK»; sotto, il mondo dei blocchi disegnato al computer.
> ![SHRDLU](https://www.galaxus.at/Files/7/7/1/3/5/5/8/2/SHRDLU%20Demo21.png)
> Fonte: https://www.galaxus.at/en/page/chatgpt-2025-is-dumber-than-shrdlu-1970-39759

> **[ESEMPIO]** *Un dialogo con SHRDLU (1970)*
> - «Prendi un blocco rosso grande.» — «OK.»
> - «Afferra la piramide.» — «Non capisco quale piramide intendi.»
> - «Trova un blocco più alto di quello che tieni in mano e mettilo nella scatola.» — «Con "lo" suppongo che tu intenda il blocco più alto di quello che tengo in mano. OK.»
>
> Fuori dal suo piccolo mondo, però, SHRDLU non capiva nulla.

> **[SCHEMA F8.1.3]** *La nascita dell'IA simbolica*
> Una linea del tempo con quattro tappe: 1956 Dartmouth («nasce l'espressione "intelligenza artificiale"»); 1956 *Logic Theorist* («dimostra teoremi di logica»); 1957 *General Problem Solver* («risolve problemi con sotto-obiettivi»); 1970 SHRDLU («capisce comandi nel mondo dei blocchi»).

Il cuore di tutti questi programmi è lo stesso: una conoscenza scritta con simboli, e un modo di ragionarci sopra.

### 8.2 La base di conoscenza: fatti e regole

Nel capitolo 1 la base di conoscenza della casa smart era fatta di frasi in italiano. Con la logica dei predicati si può scrivere con precisione, per esempio per descrivere una famiglia.

> **[SCHEMA F8.2.1]** *La famiglia in fatti e regole*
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

> **[SCHEMA F8.2.2]** *Anatomia di una regola*
> In grande: «Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z)». Sopra la parte sinistra l'etichetta «testa: la conclusione (una sola)» (ambra); sopra la parte destra «corpo: le condizioni (in AND)» (verde acqua); sopra la freccia «se». Sotto, tre esempi con una spunta o una croce: «Luce ← Sera ∧ Buio» ✓ di Horn; «Genitore(mario, luigi)» ✓ di Horn (un fatto: testa senza corpo); «Cane(X) ∨ Gatto(X) ← AnimaleDomestico(X)» ✗ non di Horn (due conclusioni in OR).

Anche **i fatti sono clausole di Horn**, con la testa e senza corpo («è vero e basta»), e anche **le domande** lo sono, con il corpo e senza testa («è vero che…?»). Il motivo per cui si usano è che **con le clausole di Horn il ragionamento è veloce e non deve mai «provare i casi»**: ogni regola, se le condizioni sono vere, dà una sola conclusione certa. Con un OR nella conclusione («è un cane o un gatto») il sistema dovrebbe invece seguire due strade.

#### La risoluzione

> **[CONCETTO]** *Risoluzione*
> La **risoluzione** è una regola di inferenza che, da due clausole in cui compaiono una formula e la sua negazione, ricava la clausola formata da **tutte le altre** formule delle due.
>
> In altre parole: le due formule opposte si cancellano e resta il resto. È spesso l'unica regola di inferenza dei programmi che dimostrano teoremi in automatico: la propose J. A. Robinson nel 1965, e la usa anche il linguaggio Prolog.

> **[SCHEMA F8.2.3]** *La risoluzione*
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

> **[ANIMAZIONE F8.3.1]** *La rete che eredita*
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

> **[FOTO F8.3.2]** *Una voce di Wikidata* · da guardare nei dettagli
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

> **[ANIMAZIONE F8.4.1]** *Tutti i nonni della famiglia*
> **Fa capire:** che il *forward chaining* applica una regola con variabili a tutte le combinazioni di fatti che la soddisfano e si ferma solo quando un giro intero non aggiunge niente.
> **Scena iniziale (passo 0):** a sinistra i quattro fatti Genitore(mario, anna), Genitore(mario, luigi), Genitore(luigi, carla), Genitore(luigi, paolo); al centro la regola «Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z)»; a destra un riquadro vuoto «Fatti ricavati». In alto un contatore «giro 1». Descrizione: «Il motore parte dai fatti e prova la regola su tutte le coppie di fatti.»
> **Passo 1:** si evidenziano Genitore(mario, luigi) e Genitore(luigi, carla); sulla regola compaiono X = mario, Y = luigi, Z = carla; nei fatti ricavati compare Nonno(mario, carla). Descrizione: «Due fatti si incastrano: la Y del primo è la stessa persona del secondo. La regola scatta: Mario è nonno di Carla.»
> **Passo 2:** stessa cosa con Genitore(luigi, paolo): compare Nonno(mario, paolo). Descrizione: «La stessa regola scatta di nuovo, con altre persone: Mario è nonno anche di Paolo.»
> **Passo 3:** si evidenziano per un attimo Genitore(mario, anna) e i fatti di Luigi, con una croce grigia. Descrizione: «Anna non ha figli nella base di conoscenza: con lei la regola non scatta.»
> **Passo 4:** il contatore passa a «giro 2»; il motore riprova tutto e non aggiunge niente; compare la scritta «nessun fatto nuovo: fine». Descrizione: «Un giro intero senza fatti nuovi: il motore si ferma. Ha ricavato tutti i nonni della famiglia.»

Dentro un sistema a regole, il ragionamento in avanti è un ciclo di tre fasi, detto **ciclo riconoscimento-azione**. Nel **riconoscimento** (*matching*) il motore confronta i fatti con le condizioni di tutte le regole e trova quelle che possono scattare. Nella **scelta** (*conflict resolution*), se più regole possono scattare e danno ordini in contrasto, ne sceglie una con un criterio: la **priorità** decisa da chi ha scritto le regole, la **regola più specifica** (con più condizioni) o quella che usa il **fatto più recente**. Nell'**esecuzione** la regola scelta scatta, la conclusione si aggiunge ai fatti e il ciclo ricomincia.

> **[SCHEMA F8.4.2]** *Il ciclo riconoscimento-azione* · in una riga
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

> **[ANIMAZIONE F8.4.3]** *Mario è nonno di Carla?*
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

> **[SCHEMA F8.4.4]** *Un motore, tante basi di conoscenza*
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

> **[SCHEMA F8.5.1]** *Com'è fatto un sistema esperto*
> Al centro il motore inferenziale (ingranaggio). Sopra, collegata, la base di conoscenza (scaffale con le regole); a destra la memoria di lavoro (lavagna con i fatti del caso); a sinistra l'interfaccia (schermo), collegata all'utente (persona con volto minimo); sotto il modulo di spiegazione (fumetto «perché?» / «come?»). Frecce: utente ↔ interfaccia ↔ motore; motore ↔ base di conoscenza; motore ↔ memoria di lavoro; motore → modulo di spiegazione → interfaccia.

> **[WIDGET F8.5.2]** *Prova tu · il meccanico dello scooter*
> Un piccolo sistema esperto con cinque regole sui guasti di uno scooter (per esempio: «se non si accende e la spia della batteria è accesa, allora la batteria è scarica»; «se si accende ma non parte e c'è benzina, allora controlla la candela»; «se non c'è benzina, allora fai il pieno»). Il widget fa una domanda alla volta («Lo scooter si accende?», «La spia della batteria è accesa?», «C'è benzina?») con i pulsanti sì/no e alla fine dà la diagnosi. Accanto a ogni domanda un pulsante «perché?» mostra la regola che il sistema sta cercando di verificare; accanto alla diagnosi un pulsante «come?» mostra la catena di regole usate.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Un sistema esperto di medicina, bravo come uno specialista, sa consigliarti anche un buon film?»
> **Risposta:** no. Sa ragionare solo nel suo campo ristretto: fuori dalle sue regole non sa niente.

> **[ERRORE TIPICO]**
> ✗ «Un sistema esperto impara dai casi che vede.»
> ✓ Non impara niente: la sua conoscenza l'hanno scritta gli esperti, sotto forma di regole. Se una regola è sbagliata, sbaglia sempre allo stesso modo finché qualcuno non la corregge.

#### Dall'esperto alla regola

Le regole di un sistema esperto non si inventano: si **ricavano dagli esperti**. Lo fa l'**ingegnere della conoscenza**, che intervista lo specialista, gli fa risolvere dei casi ad alta voce, trasforma il suo modo di ragionare in regole e poi le controlla con lui su casi nuovi. È un lavoro lungo e difficile, perché gli esperti spesso **non sanno spiegare** come prendono le decisioni: «lo so per esperienza».

> **[SCHEMA F8.5.3]** *Dall'esperto alla regola*
> Tre passi da sinistra a destra. 1) Un fumetto del medico: «Di solito, se un paziente ha la febbre alta e il batterio nel sangue ha una certa forma, sospetto uno streptococco». 2) L'ingegnere della conoscenza (persona con un blocco note) evidenzia le condizioni e la conclusione. 3) La regola scritta: «SE febbre alta E batterio di forma rotonda in catenelle ALLORA streptococco (certezza 0,7)».

Spesso l'esperto **non è sicuro**: «di solito», «probabilmente».

> **[CONCETTO]** *Fattore di certezza*
> Un **fattore di certezza** è un **numero** associato a una regola che esprime **quanto l'esperto si fida** della sua conclusione: 1 vuol dire «sicuro», 0 «non so», i valori in mezzo «abbastanza sicuro».
>
> In altre parole: è il modo di scrivere il «di solito» dell'esperto dentro la regola. In MYCIN i fattori potevano essere anche negativi, fino a −1, per dire che una conclusione è probabilmente falsa.

È il metodo usato da **MYCIN**, il sistema esperto più famoso, sviluppato all'Università di Stanford nei primi anni '70. MYCIN aiutava i medici a riconoscere i batteri responsabili di **infezioni del sangue** e a scegliere l'**antibiotico**; aveva circa **600 regole**, ciascuna con il suo fattore di certezza, e sapeva spiegare il suo ragionamento. Nelle prove si dimostrò bravo quanto gli specialisti, ma **non fu mai usato negli ospedali**, anche perché non era chiaro chi sarebbe stato responsabile di un suo errore.

> **[FOTO F8.5.4]** *MYCIN* · di riconoscimento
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

> **[SCHEMA F8.6.1]** *Cercare le chiavi*
> Due alberi uguali affiancati: alla radice «casa», al primo livello tre stanze (cucina, camera, soggiorno), al secondo livello i mobili di ogni stanza (tavolo, cassetto, divano…). Nell'albero di sinistra, «in profondità», i nodi sono numerati nell'ordine in cui si visitano: cucina, poi tutti i mobili della cucina, poi la camera e i suoi mobili…; didascalia «smonto una stanza alla volta». In quello di destra, «in ampiezza», prima tutte le stanze, poi tutti i mobili; didascalia «prima un'occhiata a tutte le stanze, poi i cassetti».

#### I giochi: lo spazio degli stati

Anche i giochi da tavolo si possono affrontare con l'IA simbolica, cercando in un albero.

> **[CONCETTO]** *Spazio degli stati e funzione di valutazione*
> Lo **spazio degli stati** di un problema è l'**insieme degli stati** raggiungibili da quello iniziale, collegati dalle **mosse** possibili. Una **funzione di valutazione** assegna a ogni stato un **numero** che stima quanto è **favorevole** per chi deve muovere.
>
> In altre parole: in un gioco da tavolo ogni posizione è uno stato, e tutte le partite possibili formano un **albero delle mosse**. Per scegliere una mossa il computer esplora l'albero, in profondità, e dà un punteggio alle posizioni che trova con una formula scritta da esperti del gioco.

> **[ANIMAZIONE F8.6.2]** *L'albero del tris*
> **Fa capire:** che un gioco si rappresenta come un albero di stati, che l'albero cresce in fretta e che il computer sceglie la mossa valutando le posizioni.
> **Scena iniziale (passo 0):** una griglia del tris a metà partita, con tre X e due O; sotto, il contatore «posizioni esplorate: 1». Descrizione: «Una partita a tris: tocca alla X. Che mossa scegliere?»
> **Passo 1:** dalla griglia scendono quattro rami, uno per ogni casella libera, ciascuno con la griglia risultante; il contatore sale. Descrizione: «Primo livello: tutte le mosse possibili della X.»
> **Passo 2:** da ogni griglia scendono i rami delle risposte della O; il contatore sale ancora. Descrizione: «Secondo livello: per ogni mossa, tutte le risposte dell'avversario. L'albero si allarga in fretta.»
> **Passo 3:** sotto le foglie compaiono dei punteggi (+1 vittoria, 0 pareggio, −1 sconfitta) e risalgono verso la radice; una delle quattro mosse si illumina in verde acqua. Descrizione: «La funzione di valutazione dà un punteggio a ogni posizione; il computer sceglie la mossa che porta al punteggio migliore, anche se l'avversario risponde nel modo migliore.»
> **Passo 4:** a lato compare un confronto: «tris: al massimo 255.168 partite possibili» / «scacchi: più partite possibili che atomi nell'universo». Descrizione: «Nel tris si può esplorare tutto l'albero; negli scacchi no: bisogna fermarsi a qualche mossa di distanza e fidarsi della funzione di valutazione.»

Il modo in cui, nel passo 3, i punteggi risalgono ha un nome: **minimax**. Il **minimax** è la strategia di scelta della mossa in cui si suppone che chi muove scelga sempre la mossa con il punteggio **massimo** e l'avversario quella con il punteggio **minimo**: così i punteggi risalgono, livello per livello, dalle foglie fino alla radice.

Così nel **1997 Deep Blue**, un supercomputer dell'IBM, ha battuto il campione del mondo di scacchi **Garry Kasparov**. Deep Blue **valutava circa 200 milioni di posizioni al secondo** e la sua funzione di valutazione era stata messa a punto con l'aiuto di grandi maestri di scacchi.

> **[FOTO F8.6.3]** *Deep Blue* · di riconoscimento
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

> **[ANIMAZIONE F8.7.1]** *Due filtri antispam*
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

> **[SCHEMA F8.7.2]** *Scatola trasparente e scatola nera*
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

> **[SCHEMA F8.7.3]** *Il collo di bottiglia della conoscenza*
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
