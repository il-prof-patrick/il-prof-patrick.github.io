## 8. La logica dentro la macchina: i sistemi a regole

*Che cosa succede quando la logica entra in un programma: si scrivono fatti e regole, un motore inferenziale li applica con le regole di inferenza, e il risultato ha pregi e limiti precisi.*

Nei capitoli precedenti la logica è stata un **linguaggio** per scrivere frasi precise e un insieme di **regole** per ragionare. In questo capitolo la mettiamo dentro una macchina, e seguiamo tre passi:
- come si scrive ciò che la macchina sa: **fatti e regole**;
- come la macchina li usa per ragionare: il **motore inferenziale**;
- che cosa sa fare una macchina che ragiona così, e che cosa no.

Alla fine vedremo altri modi, oltre a fatti e regole, di rappresentare la conoscenza.

### 8.1 La base di conoscenza: fatti e regole

> **[NELLA STORIA]** *Pensare è manipolare simboli*
> Nel 1956 Allen Newell, Herbert Simon e Cliff Shaw presentarono il ***Logic Theorist***, un programma che **dimostrava teoremi di logica** applicando regole di inferenza. Newell e Simon ne ricavarono un'idea più generale, l'**ipotesi del sistema fisico di simboli**: una macchina che conserva simboli e li trasforma secondo regole **ha i mezzi necessari e sufficienti per un'azione intelligente**, e la mente umana funziona proprio così. È l'idea su cui si fonda tutta l'IA simbolica.
>
> I pionieri erano molto ottimisti: nel 1965 Herbert Simon scriveva che «entro vent'anni le macchine saranno capaci di fare qualunque lavoro possa fare un uomo».
> **[FOTO]** *The Shape of Automation for Men and Management* · di riconoscimento
> ![The Shape of Automation for Men and Management](https://archive.org/download/shapeofautomatio00simo/page/cover_w800.jpg)
> Fonte: https://archive.org/details/shapeofautomatio00simo

Se pensare è manipolare simboli, la prima cosa da fare è scrivere con i simboli ciò che la macchina sa. Nel capitolo 1 la base di conoscenza della casa smart era fatta di frasi in italiano. Con la logica dei predicati si può scrivere con precisione, per esempio per descrivere una famiglia.

> **[SCHEMA F8.2.1]** *La famiglia in fatti e regole*
> A sinistra un albero genealogico disegnato (persone a fumetto): Mario in alto; sotto, i suoi figli Anna e Luigi; sotto Luigi, i figli Carla e Paolo. A destra, in un riquadro «Fatti»: Genitore(mario, anna), Genitore(mario, luigi), Genitore(luigi, carla), Genitore(luigi, paolo). Sotto, in un riquadro «Regola»: «Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z)». In basso, con l'etichetta «ricavati, non scritti»: Nonno(mario, carla), Nonno(mario, paolo).

#### Fatti e regole

> **[CONCETTO]** *Fatto e regola*
> Un **fatto** è un **predicato con i suoi argomenti, senza variabili**: i suoi argomenti sono tutti costanti. Una **regola** (o **regola di produzione**) è un'**implicazione** che ha come antecedente una **congiunzione di predicati**, le condizioni, e come conseguente **un solo predicato**, la conclusione; le sue variabili valgono implicitamente **«per ogni»**.
>
> In altre parole: Genitore(mario, luigi) è un fatto: dice qualcosa di preciso su oggetti precisi. «Se X è genitore di Y e Y è genitore di Z, allora X è nonno di Z» è una regola: per intero sarebbe ∀X ∀Y ∀Z (Genitore(X, Y) ∧ Genitore(Y, Z) → Nonno(X, Z)), ma il ∀ non si scrive. Varrà lo stesso in DLV.

Una regola si scrive spesso al contrario rispetto all'implicazione, **«testa se corpo»**: la **testa** è la conclusione, il **corpo** sono le condizioni. Nonno(X, Z) **se** Genitore(X, Y) **e** Genitore(Y, Z). È la forma che useremo in DLV.

> **[SCHEMA F8.2.2]** *Anatomia di una regola*
> In grande: «Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z)». Sopra la parte sinistra l'etichetta «testa: la conclusione (una sola)»; sopra la parte destra «corpo: le condizioni (in AND)»; sopra la freccia «se».

#### Ricavare fatti che nessuno ha scritto

Il punto chiave è che **una base di conoscenza ricava fatti che nessuno ha scritto**: nessuno ha scritto «Mario è nonno di Carla», eppure segue dai fatti e dalla regola.

### 8.2 Il motore inferenziale: in avanti e all'indietro

Una base di conoscenza, da sola, non ragiona: serve un programma che la usi.

#### Il motore inferenziale

> **[CONCETTO]** *Motore inferenziale*
> Un **motore inferenziale** è il componente di un sistema a regole che **applica le regole di inferenza** ai fatti e alle regole della base di conoscenza, **qualunque ne sia il contenuto**, per ricavare fatti nuovi o rispondere a domande.
>
> In altre parole: sa applicare regole, ma non sa niente di famiglie, case o malattie. Può usare la base di conoscenza in due modi: partendo dai fatti o partendo dalla domanda.

Le regole di inferenza che applica sono quelle dei capitoli 4 e 6. Con l'**istanziazione universale** mette delle costanti al posto delle variabili di una regola; con il ***modus ponens***, se tutte le condizioni sono tra i fatti, ne ricava la conclusione. È qui che la logica diventa un programma.

#### Il *forward chaining*

> **[CONCETTO]** *Forward chaining*
> Il ***forward chaining*** (ragionamento in avanti) è la strategia di inferenza **guidata dai dati**: si parte dai fatti, si applicano tutte le regole che possono scattare, si aggiungono le conclusioni e **si ripete finché un giro non aggiunge più niente**.
>
> In altre parole: è il ragionamento a catena della casa smart del capitolo 1, ora con le variabili: una regola scatta per **ogni** combinazione di fatti che la soddisfa, sostituendo le variabili come nel capitolo 6. E **i fatti ricavati si aggiungono agli altri**: al giro dopo possono far scattare altre regole.

Per vederlo all'opera prendiamo una casa smart con un sensore in ogni stanza. La sua base di conoscenza ha sette fatti e tre regole: R1 riconosce un incendio, R2 dice quali stanze sono in pericolo, R3 decide chi avvisare.

> **[ANIMAZIONE F8.4.1]** *La casa che ragiona a catena*
> **Fa capire:** che nel *forward chaining* i fatti ricavati a un giro diventano fatti come gli altri e al giro dopo fanno scattare altre regole: una conclusione ne porta un'altra, finché un giro intero non aggiunge niente.
> **Scena iniziale (passo 0):** a sinistra il pannello «Fatti» con Fumo(cucina), Caldo(cucina), Fumo(bagno), Accanto(cucina, salotto), Accanto(bagno, camera), In(sara, salotto), In(antonio, camera) e, sotto, tre caselle tratteggiate vuote «ricavati»; a destra il pannello «Regole» con R1 «Incendio(X) se Fumo(X) e Caldo(X)», R2 «Pericolo(Y) se Accanto(X, Y) e Incendio(X)», R3 «Avvisa(P) se In(P, Y) e Pericolo(Y)». In alto il contatore «giro 1». Descrizione: «Sette fatti e tre regole. A ogni giro il motore prova tutte le regole su tutti i fatti.»
> **Passo 1:** si accendono Fumo(cucina), Caldo(cucina) e R1, con X = cucina; Incendio(cucina) vola dalla regola nella prima casella dei ricavati. Descrizione: «Giro 1. In cucina ci sono fumo e caldo: R1 scatta con X = cucina e il motore aggiunge ai fatti Incendio(cucina).»
> **Passo 2:** si accende Fumo(bagno) con una croce grigia e, accanto a R1, «X = bagno: manca Caldo(bagno)». Descrizione: «Nel bagno c'è fumo ma non caldo (è il vapore della doccia): con il bagno R1 non scatta. R2 e R3, per ora, non trovano i fatti che servono.»
> **Passo 3:** il contatore passa a «giro 2»; si accendono Accanto(cucina, salotto), il fatto ricavato Incendio(cucina) e R2, con X = cucina, Y = salotto; Pericolo(salotto) vola nella seconda casella. Descrizione: «Giro 2. Ora tra i fatti c'è Incendio(cucina), ricavato al giro prima: insieme ad Accanto(cucina, salotto) fa scattare R2. Il salotto è in pericolo.»
> **Passo 4:** il contatore passa a «giro 3»; si accendono In(sara, salotto), Pericolo(salotto) e R3, con P = sara, Y = salotto; Avvisa(sara) vola nella terza casella. Descrizione: «Giro 3. Il nuovo fatto Pericolo(salotto) fa scattare R3: Sara è in salotto, quindi la casa la avvisa.»
> **Passo 5:** il contatore passa a «giro 4»; le tre regole si accendono una dopo l'altra senza aggiungere niente; compare la scritta «nessun fatto nuovo: fine». Descrizione: «Giro 4: nessuna regola aggiunge fatti nuovi e il motore si ferma. Nessuno aveva scritto "avvisa Sara": ci si è arrivati a catena, da un fatto ricavato all'altro.»

> **[ERRORE TIPICO]**
> ✗ «Il *forward chaining* si ferma appena trova una conclusione.»
> ✓ Continua finché un giro intero non aggiunge **nessun** fatto nuovo, perché ogni conclusione può far scattare altre regole.

#### Il *backward chaining*

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Per sapere se la casa deve avvisare Sara, conviene ricavare tutti i fatti possibili o partire dalla domanda?»
> **Risposta:** se la domanda è una sola, conviene partire dalla domanda: si controllano solo i fatti che servono, e non tutti quelli della base di conoscenza.

> **[CONCETTO]** *Backward chaining*
> Il ***backward chaining*** (ragionamento all'indietro) è la strategia di inferenza **guidata dall'obiettivo**: si parte da una domanda, si cerca una regola che abbia quella conclusione, e **le sue condizioni diventano sotto-obiettivi**, da cercare tra i fatti o da trattare a loro volta come domande per altre regole.
>
> In altre parole: invece di ricavare tutto ciò che si può, si controlla soltanto ciò che serve per rispondere.

> **[ANIMAZIONE F8.4.3]** *Bisogna avvisare Sara? E Antonio?*
> **Fa capire:** come il *backward chaining* trasforma una domanda in sotto-obiettivi, e un sotto-obiettivo che non è un fatto in una nuova domanda per un'altra regola, fino ad arrivare ai fatti; e che, se un sotto-obiettivo non è un fatto e nessuna regola lo ricava, il «no» risale fino alla domanda.
> **Scena iniziale (passo 0):** a sinistra i fatti e le tre regole della casa smart; a destra, in alto, la domanda «Avvisa(sara)?» in ambra. Descrizione: «La stessa casa, ma ora il motore parte da una domanda: Avvisa(sara)? Bisogna avvisare Sara?»
> **Passo 1:** si accende R3; sotto la domanda compaiono due sotto-obiettivi: «In(sara, Y)?» e «Pericolo(Y)?». Descrizione: «R3 ha come conclusione Avvisa(P): con P = sara, le sue due condizioni diventano sotto-obiettivi.»
> **Passo 2:** si accende il fatto In(sara, salotto); il primo sotto-obiettivo diventa verde, il secondo diventa «Pericolo(salotto)?». Descrizione: «Il primo sotto-obiettivo è un fatto: Sara è in salotto, quindi Y = salotto. Resta da sapere: Pericolo(salotto)?»
> **Passo 3:** si accende R2; sotto Pericolo(salotto)? compaiono «Accanto(X, salotto)?» e «Incendio(X)?»; il fatto Accanto(cucina, salotto) li trasforma in «Accanto(cucina, salotto)» (verde) e «Incendio(cucina)?». Descrizione: «Pericolo(salotto) non è tra i fatti: diventa una nuova domanda per R2. Accanto(cucina, salotto) è un fatto, quindi X = cucina; resta Incendio(cucina)?»
> **Passo 4:** si accende R1; sotto Incendio(cucina)? compaiono Fumo(cucina) e Caldo(cucina), tutti e due verdi. Descrizione: «Incendio(cucina) diventa una domanda per R1: Fumo(cucina) e Caldo(cucina) sono tutti e due fatti.»
> **Passo 5:** le risposte risalgono: Incendio(cucina), Pericolo(salotto) e Avvisa(sara) diventano verdi; in basso «Sì: avvisa Sara»; accanto a Fumo(bagno), Accanto(bagno, camera) e In(antonio, camera) la scritta «mai guardato». Descrizione: «Le risposte risalgono l'albero: sì, bisogna avvisare Sara. Il motore ha guardato solo i fatti che servivano: gli altri tre non li ha mai controllati.»
> **Passo 6:** l'albero di Sara sparisce; compare la domanda «Avvisa(antonio)?» e, con R3, i sotto-obiettivi «In(antonio, Y)?» e «Pericolo(Y)?»; il fatto In(antonio, camera) li trasforma in «In(antonio, camera)» (verde) e «Pericolo(camera)?». Descrizione: «Nuova domanda: Avvisa(antonio)? Si parte di nuovo da R3. Antonio è in camera, quindi resta da sapere: Pericolo(camera)?»
> **Passo 7:** con R2 compaiono «Accanto(bagno, camera)» (verde, è un fatto) e «Incendio(bagno)?»; con R1 compaiono «Fumo(bagno)» (verde) e «Caldo(bagno)?» in ambra. Descrizione: «Con R2: il bagno è accanto alla camera, quindi serve Incendio(bagno). Con R1: nel bagno c'è fumo, ma c'è anche caldo?»
> **Passo 8:** Caldo(bagno)? diventa rosso con la scritta «non è un fatto, nessuna regola lo ricava»; il rosso risale: Incendio(bagno), Pericolo(camera) e Avvisa(antonio) diventano rossi; in alto «No: non avvisa Antonio». Descrizione: «Caldo(bagno) non è tra i fatti e nessuna regola lo ricava: il sotto-obiettivo fallisce, e con lui tutti quelli sopra. No: Antonio non va avvisato.»

Per Antonio il motore risponde «no» anche se nessuno ha scritto che nel bagno non fa caldo: **ciò che non riesce a dimostrare con i fatti e le regole, lo considera falso**. È il modo di ragionare di quasi tutti i sistemi a regole, e funziona finché la base di conoscenza contiene tutto ciò che serve.

#### Quale strategia

| | *Forward chaining* | *Backward chaining* |
|---|---|---|
| Parte da | I fatti | Una domanda |
| Arriva a | Tutte le conclusioni possibili | La risposta a quella domanda |
| Conviene quando | I fatti cambiano e bisogna reagire | C'è una domanda precisa da verificare |
| Esempi | Casa smart, sistemi di allarme, monitoraggio | Diagnosi («è influenza?»), «bisogna avvisare Sara?» |

### 8.3 Pregi e limiti delle regole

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

#### I pregi delle regole

Un sistema a regole è una **scatola trasparente**: **si può seguire passo per passo il ragionamento che ha portato a una decisione** e controllare quale regola è scattata. Una rete neurale invece è spesso una **scatola nera**: dà una risposta, ma non sa dire perché.

Gli altri pregi vengono dallo stesso fatto, che le conclusioni sono dedotte con la logica. C'è la **precisione**: se le regole e i fatti sono giusti, le conclusioni sono **sicuramente giuste**. Bastano **pochi dati**: non servono milioni di esempi, basta la conoscenza degli esperti. E c'è la **certificazione**: un sistema a regole si può controllare regola per regola, ed è per questo che si usa dove una decisione va **giustificata e certificata**, nell'aviazione, nelle ferrovie, nel diritto, nelle banche.

È anche ciò che chiede la legge. La **legge europea sull'intelligenza artificiale** (*AI Act*, 2024) stabilisce che i sistemi di IA **ad alto rischio** (per esempio quelli che decidono su un prestito, un'assunzione o l'ammissione a una scuola) siano **trasparenti** e **sotto il controllo di una persona**: chi subisce una decisione deve poter capire come è stata presa.

> **[ERRORE TIPICO]**
> ✗ «Le reti neurali sono meglio delle regole in tutto.»
> ✓ Dove una decisione va **spiegata, controllata e certificata**, si preferiscono ancora le regole. I due approcci sono bravi in cose diverse.

#### I limiti delle regole

I sistemi a regole hanno anche limiti seri, e vengono quasi tutti dallo stesso fatto: la conoscenza la deve scrivere qualcuno, regola per regola.

Il primo è la **rigidità**: un sistema a regole **funziona solo nei casi previsti da chi ha scritto le regole**, e davanti a una situazione nuova si blocca o sbaglia. È quello che è successo al filtro antispam con «H4i v1nt0 un iPh0ne!!»: nessuno aveva previsto i numeri al posto delle lettere.

Poi c'è il **collo di bottiglia della conoscenza**: **scrivere le regole è lento e costoso**. Le ricava dagli esperti, una per una, l'**ingegnere della conoscenza**, e gli esperti spesso non sanno spiegare come ragionano: un medico esperto riconosce una malattia «per esperienza», ma non sa dire quali regole ha seguito.

Un sistema a regole, inoltre, **non impara**: **non migliora con l'esperienza**. Se il mondo cambia, qualcuno deve riscrivere le regole, e una regola sbagliata sbaglia sempre allo stesso modo, finché qualcuno non la corregge.

Infine c'è il **buon senso**: le cose «ovvie» che ogni persona sa sono tantissime (l'acqua bagna, un bicchiere che cade si rompe), e nessuno riesce a scriverle tutte.

#### Il paradosso di Moravec

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Che cosa è più difficile per un computer: battere il campione del mondo di scacchi o piegare una maglietta?»
> **Risposta:** piegare una maglietta. Il campione di scacchi è stato battuto nel 1997; i robot che piegano bene i vestiti sono ancora una sfida.

C'è poi una sorpresa, che prende il nome dal ricercatore di robotica Hans Moravec (1988): il **paradosso di Moravec**. **Ciò che per noi è difficile, per un computer è facile, e ciò che per noi è facile, per un computer è difficilissimo.** Moravec scriveva che è relativamente facile far giocare un computer a dama come un adulto, ed è difficile o impossibile dargli le capacità di un bambino di un anno nel vedere e nel muoversi.

Fare calcoli lunghi, giocare a scacchi, dimostrare un teorema sono cose che a noi costano anni di studio, eppure i computer le hanno imparate presto: il *Logic Theorist* dimostrava teoremi già nel 1956. Riconoscere il volto di un amico, camminare su un sentiero di sassi, piegare una maglietta li sa fare un bambino, ma per una macchina sono ancora una sfida.

Il motivo è che le abilità «facili» le abbiamo imparate in milioni di anni di evoluzione e le usiamo senza sapere come: per questo nessuno le sa scrivere in regole. Vedere e muoversi li abbiamo affinati per **centinaia di milioni di anni**: il cervello lo fa da solo, senza che ce ne accorgiamo. Il ragionamento astratto, invece, è una conquista **recente**, di qualche decina di migliaia di anni: lo facciamo con fatica, un passo alla volta, e proprio per questo **sappiamo descriverlo**.

> **[SCHEMA F8.7.4]** *Il paradosso di Moravec*
> In alto un grafico a barre con sei abilità, ognuna con la sua icona: calcolare, giocare a scacchi, dimostrare un teorema, riconoscere un volto, camminare, piegare una maglietta. Per ognuna due barre: «per noi» (blu) e «per un computer» (arancio). Nelle prime tre la barra blu è alta e quella arancio bassa, nelle ultime tre il contrario. In basso una linea del tempo «da quanto tempo lo sappiamo fare»: una barra lunghissima «vedere e muoversi: centinaia di milioni di anni» e, in fondo, una tacca sottilissima «ragionare con i simboli: qualche decina di migliaia di anni».

Per l'IA simbolica il paradosso è un limite in più: funziona bene dove anche noi ragioniamo con regole consapevoli, e si blocca dove le regole non le conosce nessuno. Riconoscere immagini e voci è diventato possibile con l'IA connessionista, che impara dagli esempi senza bisogno di regole scritte; ma muoversi nel mondo come un bambino resta difficile anche per lei.

#### Simbolica e connessionista a confronto

Ora che abbiamo visto pregi e limiti, si possono mettere a confronto i due modi di fare IA:

| | IA simbolica | IA connessionista |
|---|---|---|
| Da dove viene la conoscenza | La scrivono le persone, come fatti e regole | La macchina la ricava da moltissimi esempi |
| Quanti dati servono | Pochi: basta la conoscenza dell'esperto | Moltissimi esempi |
| Sa spiegare le sue decisioni? | Sì: mostra le regole usate | Di solito no: è una «scatola nera» |
| Casi nuovi, imprevisti | Si blocca o sbaglia | Spesso se la cava |
| Vedere, muoversi, riconoscere (Moravec) | Difficilissimo: nessuno sa scriverne le regole | Riconosce immagini e voci; muoversi resta difficile |
| Può sbagliare? | Solo se le regole o i fatti sono sbagliati | Sì, anche in modi difficili da prevedere |
| Esempi | Sistemi esperti, DLV, antifrode, configuratori | Riconoscimento di immagini, traduttori, chatbot |

> **[NELLA STORIA]** *I sistemi esperti e gli inverni dell'IA*
> Negli anni '70 e '80 i sistemi a regole vissero la loro grande stagione con i **sistemi esperti**: programmi che usano le regole ricavate dagli **specialisti** di un campo ristretto e sanno **spiegare** come arrivano alle loro conclusioni. Il più famoso è **MYCIN**, sviluppato all'Università di Stanford nei primi anni '70: aiutava i medici a riconoscere i batteri responsabili delle infezioni del sangue e a scegliere l'antibiotico. Aveva circa 600 regole, ciascuna con un **fattore di certezza**, un numero che diceva quanto l'esperto si fidava della regola. Nelle prove si dimostrò bravo quanto gli specialisti, ma non fu mai usato negli ospedali, anche perché non era chiaro chi sarebbe stato responsabile di un suo errore.
>
> I limiti delle regole hanno avuto conseguenze anche nella storia dell'IA. Due volte, a metà degli anni '70 e alla fine degli anni '80, le promesse non mantenute fecero crollare la fiducia e i finanziamenti: sono gli **inverni dell'IA**, e il secondo arrivò proprio dopo la stagione dei sistemi esperti. Nel 1984 lo scienziato Douglas Lenat iniziò **Cyc**, il tentativo di scrivere a mano **tutto il buon senso** in una gigantesca base di conoscenza: dopo decenni di lavoro e milioni di regole, il traguardo è ancora lontano.
> **[FOTO F8.5.4]** *MYCIN* · di riconoscimento
> ![MYCIN](https://m.media-amazon.com/images/I/51vM2FWtduL._UF1000,1000_QL80_.jpg)
> Fonte: https://www.amazon.it/Computer-Based-Medical-Consultations-Artificial-intelligence-eb

### 8.4 Altri modi di rappresentare la conoscenza

Fatti e regole non sono l'unico modo di scrivere ciò che una macchina sa. L'IA simbolica ha inventato anche altri modi per **organizzare la conoscenza**, pensati per somigliare a come la organizziamo noi.

#### Le reti semantiche

> **[CONCETTO]** *Rete semantica ed ereditarietà*
> Una **rete semantica** è un **grafo orientato** in cui i nodi rappresentano **concetti** e gli archi, ciascuno con un'etichetta, rappresentano **relazioni** tra concetti. L'**ereditarietà** è l'inferenza per cui un concetto **acquisisce le proprietà** dei concetti più generali a cui è collegato da archi «è un».
>
> In altre parole: le due relazioni più usate sono **«è un»** (*is-a*: il canarino è un uccello), che forma una gerarchia dal particolare al generale, e **«ha»** (*has-a*: l'uccello ha le ali), che descrive le proprietà. Grazie all'ereditarietà un concetto ha le proprietà di quelli più generali senza che nessuno debba scriverle. Funziona perché «è un» è **transitiva** (capitolo 9): il canarino è un uccello, l'uccello è un animale, quindi il canarino è un animale.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa (prima del passo 2 dell'animazione)
> «La rete sa che "il canarino è un uccello" e che "gli uccelli hanno le ali". Nessuno ha scritto "il canarino ha le ali": il sistema lo sa?»
> **Risposta:** sì, per ereditarietà: il sistema risale la relazione «è un» e trova la proprietà nel concetto «uccello».

> **[ANIMAZIONE F8.3.1]** *La rete che eredita*
> **Fa capire:** che in una rete semantica le proprietà si ereditano risalendo le relazioni «è un», e che così il sistema sa cose che nessuno ha scritto.
> **Scena iniziale (passo 0):** una rete con i concetti Animale (in alto), Uccello e Pesce (al centro), Canarino e Squalo (in basso), ognuno disegnato in un tondo con il nome sotto (una zampa, un uccello azzurro, un pesce, un canarino giallo, uno squalo) e collegati da frecce «è un» verso l'alto; accanto a ogni concetto, collegate da frecce tratteggiate, le sue proprietà: Animale «respira», Uccello «ali», Pesce «squame», Canarino «è giallo», Squalo «morde». Descrizione: «Una rete semantica: concetti collegati da frecce "è un" (verso il concetto più generale) e da proprietà.»
> **Passo 1:** in alto la domanda «Il canarino ha le ali?»; il nodo Canarino si illumina in ambra. Descrizione: «Domanda: il canarino ha le ali? Il sistema guarda prima il nodo Canarino: tra le sue proprietà le ali non ci sono.»
> **Passo 2:** si illuminano la freccia «è un» verso Uccello, il nodo Uccello e la proprietà «ali»; la domanda diventa verde acqua. Descrizione: «Allora risale la freccia "è un": il canarino è un uccello, e l'uccello ha le ali. Sì: il canarino eredita le ali dall'uccello.»
> **Passo 3:** nuova domanda «Il canarino respira?»; si illumina il percorso Canarino → Uccello → Animale → «respira». Descrizione: «Nuova domanda: il canarino respira? Né Canarino né Uccello lo dicono: il sistema risale ancora, fino ad Animale.»
> **Passo 4:** in alto «Ereditarietà». Descrizione: «Nessuno ha scritto "il canarino respira" né "il canarino ha le ali": il sistema lo ricava risalendo le relazioni "è un". È l'ereditarietà.»

Una rete semantica, però, non serve solo a ereditare proprietà. **Ogni arco con la sua etichetta è un fatto con due argomenti**: l'arco «dipinge» che va da Leonardo da Vinci alla Monna Lisa dice Dipinge(leonardo, monnalisa). Per rispondere a una domanda il sistema **segue gli archi con l'etichetta giusta**, anche all'indietro e anche più di uno di fila.

> **[ANIMAZIONE F8.3.3]** *La rete che risponde*
> **Fa capire:** che una rete semantica risponde alle domande seguendo gli archi con una certa etichetta, anche all'indietro e anche più di uno di fila, e che ogni arco è un fatto.
> **Scena iniziale (passo 0):** una rete con i nodi Leonardo da Vinci, Monna Lisa, Louvre, Parigi, Vinci, Pittore e Dipinto, ognuno disegnato in un tondo con il nome sotto (il ritratto di Leonardo, il quadro della Monna Lisa, la piramide del Louvre, la torre Eiffel, il borgo di Vinci, una tavolozza, un quadro con un paesaggio). Archi: Leonardo «dipinge» Monna Lisa, Monna Lisa «si trova in» Louvre, Louvre «si trova in» Parigi, Leonardo «è nato a» Vinci, Leonardo «è un» Pittore, Monna Lisa «è un» Dipinto. Descrizione: «Una rete semantica sull'arte: ogni arco ha un'etichetta che dice quale relazione lega i due nodi.»
> **Passo 1:** in alto la domanda «Chi ha dipinto la Monna Lisa?»; si accende il nodo Monna Lisa, poi l'arco «dipinge» viene percorso all'indietro fino a Leonardo, che diventa verde; la domanda diventa «Chi ha dipinto la Monna Lisa? Leonardo da Vinci». Descrizione: «Domanda: chi ha dipinto la Monna Lisa? Il sistema parte dal nodo Monna Lisa, cerca l'arco "dipinge" che arriva lì e lo percorre all'indietro: Leonardo da Vinci.»
> **Passo 2:** nuova domanda «In che città si trova la Monna Lisa?»; si accendono uno dopo l'altro l'arco verso Louvre e quello verso Parigi, che diventa verde. Descrizione: «Nessun arco collega la Monna Lisa a Parigi: il sistema segue due archi "si trova in" di fila, dalla Monna Lisa al Louvre e dal Louvre a Parigi.»
> **Passo 3:** accanto agli archi usati compaiono i fatti Dipinge(leonardo, monnalisa), SiTrovaIn(monnalisa, louvre), SiTrovaIn(louvre, parigi). Descrizione: «Ogni arco è un fatto con due argomenti: una rete semantica è un altro modo di disegnare una base di conoscenza.»

#### Le ontologie

> **[CONCETTO]** *Ontologia*
> Un'**ontologia** è una **descrizione formale e condivisa** dei concetti di un campo: le **classi** e le **sottoclassi**, le **relazioni** tra classi, le **istanze** e gli **assiomi**, cioè le regole sempre vere.
>
> In altre parole: è un vocabolario preciso che molti programmi possono usare insieme. In medicina le classi sono malattia, sintomo, paziente; una sottoclasse è «l'influenza è una malattia infettiva»; una relazione è «una malattia *ha come sintomo* la tosse»; un'istanza è il paziente Mario Rossi; un assioma è «un paziente non può essere sano e malato della stessa malattia».

> **[ANIMAZIONE F8.3.5]** *Un'ontologia della medicina*
> **Fa capire:** quali sono i pezzi di un'ontologia (classi, sottoclassi, relazioni, istanze, assiomi) e che cosa permettono di ricavare e di controllare.
> **Scena iniziale (passo 0):** in alto tre classi: Malattia, Sintomo, Paziente. Descrizione: «Un'ontologia della medicina. Le classi sono i concetti del campo: malattia, sintomo, paziente.»
> **Passo 1:** sotto Malattia compaiono Malattia infettiva e, sotto ancora, Influenza, collegate da frecce «è una sottoclasse di»; sotto Sintomo compaiono Tosse e Febbre. Descrizione: «Le sottoclassi: l'influenza è una malattia infettiva, che a sua volta è una malattia. Tosse e febbre sono sintomi.»
> **Passo 2:** compaiono le relazioni tra classi: Influenza «ha come sintomo» Tosse e Febbre, Paziente «è malato di» Malattia. Descrizione: «Le relazioni legano le classi: l'influenza ha come sintomo la tosse e la febbre; un paziente è malato di una malattia.»
> **Passo 3:** in basso compare il paziente Mario Rossi, «istanza di» Paziente, con l'arco «è malato di» verso Influenza; poi, tratteggiata in verde, la conclusione «quindi Mario Rossi ha una malattia infettiva». Descrizione: «Le istanze sono gli oggetti concreti: Mario Rossi è un paziente ed è malato di influenza. Risalendo le sottoclassi, il sistema ricava che ha una malattia infettiva.»
> **Passo 4:** a destra il riquadro dell'assioma «Nessuno può essere sano e malato della stessa malattia»; arriva il fatto «Mario Rossi è sano di influenza», che si accende di rosso con «✗ contraddizione». Descrizione: «Gli assiomi sono regole sempre vere: se qualcuno prova a scrivere che Mario Rossi è sano di influenza, l'ontologia segnala la contraddizione.»

A prima vista un'ontologia sembra una rete semantica: anche lei ha nodi e archi con un'etichetta. La differenza sta nelle **regole del gioco**. In una rete semantica ognuno disegna i nodi e gli archi che vuole, con le etichette che vuole, e un nodo può essere un concetto generale (Uccello) o un oggetto preciso (la Monna Lisa) senza che si distinguano. Un'ontologia invece **fissa prima il vocabolario** di un campo: separa le **classi** (Paziente, Malattia) dalle **istanze** (Mario Rossi), stabilisce **quali relazioni possono legare quali classi** («è malato di» va da un paziente a una malattia, non da una malattia a un sintomo) e aggiunge gli **assiomi**, che la macchina usa per **controllare** che i dati non si contraddicano. E deve essere **condivisa**: tanti programmi diversi la usano dando alle parole lo stesso significato.

| | Rete semantica | Ontologia |
|---|---|---|
| Che cos'è | Un disegno di concetti e relazioni | Il vocabolario formale di un campo |
| Classi e istanze | Non distinte: tutto è un nodo | Distinte: Paziente è una classe, Mario Rossi un'istanza |
| Relazioni | Qualunque etichetta, tra qualunque coppia di nodi | Stabilite prima, con le classi che possono collegare |
| Controlli | Nessuno | Gli assiomi segnalano le contraddizioni |
| Chi la usa | Di solito chi l'ha disegnata | Tanti programmi, con lo stesso significato |

#### I grafi della conoscenza

Le reti semantiche di oggi sono enormi e si chiamano **grafi della conoscenza**. Quando su Google cerchi una persona famosa e a destra compare un riquadro con data di nascita, opere e parenti, quelle informazioni vengono dal **Knowledge Graph** di Google (2012). **Wikidata**, la base di conoscenza libera collegata a Wikipedia, contiene più di cento milioni di voci, ognuna collegata alle altre da relazioni: la voce della Gioconda è collegata a «Leonardo da Vinci» dalla relazione «creatore» e a «Parigi» dalla relazione «unità amministrativa in cui è situato». È la rete della Monna Lisa, in grande. Se cerchi «Gioconda» su Google, il riquadro a destra mostra le stesse informazioni prese dal *Knowledge Graph*: è un dipinto, l'artista è Leonardo da Vinci, il luogo è il Louvre. Sono due modi di mostrare la stessa rete: Wikidata elenca gli archi uno per uno, Google li trasforma in una scheda da leggere.

> **[FOTO F8.3.2]** *La Gioconda su Wikidata* · da guardare nei dettagli
> Didascalia: la voce della Gioconda su Wikidata (alcune righe): la voce è un nodo del grafo; ogni riga è un arco («istanza di», «creatore», «collezione») che la collega a un'altra voce.
> ![La Gioconda su Wikidata](https://www.wikidata.org/wiki/Q12418)
> Fonte: https://www.wikidata.org/wiki/Q12418

> **[FOTO F8.3.6]** *La Gioconda su Google* · da guardare nei dettagli
> Didascalia: la stessa ricerca su Google (il riquadro a destra, senza le foto): viene dal *Knowledge Graph*; «Dipinto», «Artista» e «Luogo» sono gli archi che partono dal nodo della Gioconda.
> ![La Gioconda su Google](https://www.google.com/search?q=gioconda)
> Fonte: https://www.google.com/search?q=gioconda

Sono reti semantiche o ontologie? **Tutte e due le cose.** I dati (la Gioconda, Leonardo, il Louvre e gli archi che li collegano) formano una **gigantesca rete semantica**. Le etichette, però, non sono libere: vengono da un'**ontologia** che dice quali classi esistono (dipinto, persona, museo, città), quali sono sottoclassi di quali (un museo è un edificio) e quali relazioni si possono usare tra loro. Wikidata ha la sua ontologia, scritta insieme dai volontari con le relazioni «istanza di» e «sottoclasse di»; Google usa anche il vocabolario di **schema.org**, condiviso con gli altri motori di ricerca. Un grafo della conoscenza, quindi, è una **rete semantica che segue un'ontologia**.

È l'idea del **Web semantico**: dati sul web scritti in modo che anche le macchine possano «capirli» e ragionarci sopra.

> **[RICORDA]**
> - Per l'**ipotesi del sistema fisico di simboli** di Newell e Simon, una macchina che manipola simboli secondo regole ha i mezzi necessari e sufficienti per l'intelligenza: è l'idea dell'IA simbolica, nata con programmi come il *Logic Theorist* (1956).
> - Una **base di conoscenza** contiene **fatti** (predicati senza variabili) e **regole** (condizioni in AND → una conclusione), scritte «**testa se corpo**», e **ricava fatti che nessuno ha scritto**.
> - Il **motore inferenziale** applica le regole di inferenza (l'**istanziazione universale** e il ***modus ponens***) qualunque sia il contenuto. Il ***forward chaining*** parte dai fatti, aggiunge i fatti ricavati, che possono far scattare altre regole, e si ferma quando un giro non aggiunge niente; il ***backward chaining*** parte dalla domanda e la divide in sotto-obiettivi, che diventano a loro volta domande per altre regole. Se un sotto-obiettivo non si riesce a dimostrare, la risposta è «no».
> - Le regole sono **trasparenti**, **precise**, richiedono **pochi dati** e si possono **certificare**; l'**IA connessionista** impara dagli esempi e si adatta, ma è una scatola nera. Le regole però sono **rigide**, costose da scrivere (**collo di bottiglia**), **non imparano** e non catturano il **buon senso**; per il **paradosso di Moravec** ciò che per noi è facile (vedere, muoversi) è difficile per un computer, perché lo facciamo senza sapere come. La grande stagione delle regole è stata quella dei **sistemi esperti**, come **MYCIN**.
> - La conoscenza si può organizzare anche in **reti semantiche** (con l'**ereditarietà** lungo le relazioni «è un» e le risposte che seguono gli archi con un'etichetta) e in **ontologie**, che fissano classi, istanze, relazioni e assiomi di un campo; i **grafi della conoscenza** come Wikidata e il *Knowledge Graph* di Google sono reti semantiche giganti costruite su un'ontologia.
