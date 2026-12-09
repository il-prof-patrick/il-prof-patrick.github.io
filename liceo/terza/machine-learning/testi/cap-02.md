## 2. I dati

*Come sono fatti i dati da cui un algoritmo impara, quanto valgono e come si preparano.*

### 2.1 Esempi, caratteristiche (*feature*) ed etichette

Tra il 2007 e il 2009 la biologa Kristen Gorman ha misurato 344 pinguini su tre isole vicino alla stazione Palmer, in Antartide. Per ogni pinguino ha annotato la specie, l'isola, quattro misure del corpo e il sesso. Queste annotazioni, messe in una tabella, sono i **pinguini di Palmer**: la tabella che useremo in tutto il modulo.

Le tre specie sono il pinguino di Adelia (152 esemplari), il pinguino papua (*Gentoo*, 124) e il pigoscelide antartico (*Chinstrap*, 68).

> **[FOTO F2.1.4]** *Pinguino di Adelia* · di riconoscimento
> ![Pinguino di Adelia](https://upload.wikimedia.org/wikipedia/commons/e/e3/Hope_Bay-2016-Trinity_Peninsula%E2%80%93Ad%C3%A9lie_penguin_(Pygoscelis_adeliae)_04.jpg)
> Fonte: commons:Hope Bay-2016-Trinity Peninsula–Adélie penguin (Pygoscelis adeliae) 04.jpg

> **[FOTO F2.1.5]** *Pinguino papua* · di riconoscimento
> ![Pinguino papua](https://upload.wikimedia.org/wikipedia/commons/0/00/Brown_Bluff-2016-Tabarin_Peninsula%E2%80%93Gentoo_penguin_(Pygoscelis_papua)_03.jpg)
> Fonte: commons:Brown Bluff-2016-Tabarin Peninsula–Gentoo penguin (Pygoscelis papua) 03.jpg

> **[FOTO F2.1.6]** *Pigoscelide antartico* · di riconoscimento
> ![Pigoscelide antartico](https://upload.wikimedia.org/wikipedia/commons/0/08/South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_(Pygoscelis_antarctica)_04.jpg)
> Fonte: commons:South Shetland-2016-Deception Island–Chinstrap penguin (Pygoscelis antarctica) 04.jpg

| specie | isola | lunghezza becco (mm) | altezza becco (mm) | lunghezza pinna (mm) | massa (g) | sesso |
| --- | --- | --- | --- | --- | --- | --- |
| Adelia | Torgersen | 39,1 | 18,7 | 181 | 3750 | maschio |
| Adelia | Torgersen | 39,5 | 17,4 | 186 | 3800 | femmina |
| Adelia | Torgersen | 40,3 | 18,0 | 195 | 3250 | femmina |
| Antartico | Dream | 51,3 | 18,2 | 197 | 3750 | maschio |
| … | … | … | … | … | … | … |

> **[FOTO F2.1.2]** *Le misure del becco* · da guardare nei dettagli
> Didascalia: la lunghezza del becco si misura dalla base alla punta, l'altezza dal bordo superiore a quello inferiore. Nella tabella originale le due colonne si chiamano *bill length* e *bill depth*.
> ![Le misure del becco](https://allisonhorst.github.io/palmerpenguins/reference/figures/culmen_depth.png)
> Fonte: https://allisonhorst.github.io/palmerpenguins/

> **[CONCETTO]** *Dataset, esempio, caratteristica, etichetta*
> Un **dataset** è una **raccolta di dati organizzata in una tabella**, in cui:
> - ogni riga è un **esempio** (o osservazione): **un singolo oggetto descritto dai dati**, qui un pinguino;
> - ogni colonna è una **caratteristica** (*feature*): **una proprietà misurata o osservata allo stesso modo su tutti gli esempi**, qui la massa o l'isola;
> - l'**etichetta** (*label*) è **la colonna che il modello deve imparare a predire** a partire dalle caratteristiche.
>
> In altre parole: una riga per ogni pinguino, una colonna per ogni cosa che sappiamo di lui, e una colonna speciale con la risposta che vogliamo ottenere dal modello.

**Quale colonna sia l'etichetta non è scritto nei dati: lo decide il problema.** Se vogliamo riconoscere la specie dalle misure, l'etichetta è la specie (classificazione). Se vogliamo stimare la massa dalla lunghezza della pinna, l'etichetta è la massa (regressione). La stessa tabella serve a problemi diversi.

Per convenzione le caratteristiche si raccolgono in una tabella chiamata **X** e l'etichetta in una colonna a parte chiamata **y**.

> **[MATEMATICA]** *Tabelle, indici e vettori*
> Una tabella di soli numeri con n righe e m colonne si chiama **matrice** e si indica con una lettera maiuscola, **X**. Il numero nella riga i e nella colonna j si scrive x con due indici, xᵢⱼ: x₂₃ è la terza caratteristica del secondo esempio.
> Una lista ordinata di numeri si chiama **vettore** e si indica con una lettera minuscola, **y**: yᵢ è l'etichetta dell'esempio i. Anche una riga di X è un vettore: (39,1; 18,7; 181; 3750) è il primo pinguino.

> **[SCHEMA F2.1.3]** *Anatomia di un dataset*
> La tabella dei pinguini con cinque righe. Una riga è incorniciata e porta l'etichetta «esempio»; una colonna (massa) è incorniciata e porta l'etichetta «caratteristica». Le quattro colonne delle misure sono raccolte da una graffa con la scritta «X: n righe × m colonne»; la colonna specie è staccata a destra, in un altro colore, con la scritta «y: l'etichetta». Sulla cella 181 la scritta «x₁₃».

### 2.2 Tipi di dato

Le colonne dei pinguini non sono tutte dello stesso tipo: la massa è un numero, l'isola è un nome. La differenza conta, perché **sulle colonne di tipo diverso si possono fare operazioni diverse**.

> **[CONCETTO]** *Dato numerico e dato categorico*
> Un dato è **numerico** (o quantitativo) quando è **un numero che esprime una quantità**, sul quale hanno senso le operazioni aritmetiche e il confronto. Un dato è **categorico** (o qualitativo) quando è **un valore scelto in un insieme finito di categorie**, che indicano una qualità e non una quantità.
>
> In altre parole: della massa si può calcolare la media, dell'isola no. Chiedersi «quanto fa Biscoe più Dream» non ha senso.

| Tipo | Che cos'è | Esempio |
| --- | --- | --- |
| numerico continuo | può assumere qualsiasi valore in un intervallo | lunghezza del becco: 39,1 mm |
| numerico discreto | assume solo valori interi, frutto di un conteggio | numero di uova nel nido |
| categorico nominale | categorie senza un ordine | specie, isola |
| categorico ordinale | categorie con un ordine, ma senza distanze misurabili | giudizio: basso, medio, alto |

Non tutti i dati nascono in tabella. Testi, immagini e suoni sono **dati non strutturati**: prima di darli a un algoritmo vanno trasformati in numeri, perché **un algoritmo di machine learning calcola solo su numeri**.

- **Immagine**: è una griglia di *pixel*, e ogni pixel è un numero che dice quanto è chiaro. Un'immagine di 8 × 8 pixel diventa una riga di 64 caratteristiche.
- **Testo**: un commento su Facebook, una mail o una recensione sono una sequenza di parole, e le parole non sono numeri. Nel modo più semplice si conta: si fa una colonna per ogni parola del vocabolario e in ogni colonna si scrive quante volte quella parola compare nel testo. Il commento «che bella giornata, bella davvero» ha 2 nella colonna «bella», 1 nelle colonne «che», «giornata» e «davvero» e 0 in tutte le altre: un testo diventa una riga di numeri, lunga quanto il vocabolario.
- **Suono**: un microfono misura la pressione dell'aria e la trasforma in un numero, e la misura si ripete migliaia di volte al secondo (44 100 in un CD). Un secondo di suono diventa così una riga di 44 100 numeri per ogni canale: più il suono dura, più caratteristiche ha l'esempio.

> **[ANIMAZIONE F2.2.1]** *Un'immagine è una riga di numeri*
> **Fa capire:** che un'immagine, per l'algoritmo, è una riga di una tabella come quella dei pinguini.
> **Scena iniziale (passo 0):** a sinistra una cifra «3» scritta a mano, ingrandita, in una griglia di 8 × 8 pixel in toni di grigio (una cifra del dataset *digits* di scikit-learn). Descrizione: «Una cifra scritta a mano, fotografata a 8 × 8 pixel.»
> **Passo 1:** dentro ogni pixel compare il suo numero, da 0 (bianco) a 16 (nero). Descrizione: «Ogni pixel è un numero: più è scuro, più è alto.»
> **Passo 2:** le otto righe della griglia si staccano una alla volta e si mettono in fila, una dopo l'altra, formando una sola riga di 64 caselle. Descrizione: «Le righe messe in fila danno 64 numeri: 64 caratteristiche.»
> **Passo 3:** la riga da 64 caselle scende dentro una tabella con altre righe uguali (altre cifre); a destra compare la colonna y con la cifra corrispondente (3, 7, 0…). Descrizione: «Ogni immagine è un esempio, la cifra che rappresenta è l'etichetta.»

### 2.3 Da dove arrivano i dati

I dati di un progetto arrivano da quattro fonti principali:

- **misure e sensori**: i pinguini pesati e misurati a mano, la temperatura registrata da una centralina, i battiti contati da uno smartwatch;
- **archivi**: i dati che un'organizzazione raccoglie già per lavorare, come i pagamenti di una banca o le cartelle di un ospedale;
- **comportamento degli utenti**: ricerche, clic, acquisti, canzoni saltate dopo dieci secondi;
- **dataset pubblici**: raccolte già pronte, messe a disposizione per studio e ricerca. I pinguini di Palmer sono una di queste. Alcuni siti dove trovarne:
  - **UCI Machine Learning Repository** (archive.ics.uci.edu): l'archivio dell'università della California a Irvine, nato nel 1987 e usato da studenti e ricercatori di tutto il mondo; ci sono anche i pinguini di Palmer;
  - **Kaggle** (kaggle.com): piattaforma di data science con migliaia di dataset caricati da utenti e organizzazioni;
  - **Hugging Face** (huggingface.co/datasets): dataset condivisi dalla comunità, molti di testi, immagini e audio;
  - **OpenML** (openml.org): piattaforma aperta per condividere dataset ed esperimenti di machine learning;
  - **dati.gov.it**: il portale nazionale dei dati aperti della pubblica amministrazione italiana.

Raccogliere le caratteristiche oggi costa poco: una fotocamera scatta migliaia di foto al giorno. **Il costo sta nell'etichetta, perché di solito la può mettere solo una persona**: un medico che guarda la radiografia e scrive la diagnosi, un biologo che riconosce la specie. L'operazione si chiama **etichettatura** (*labeling*). Le etichette si ottengono in tre modi:

| Chi etichetta | Come | Limite |
| --- | --- | --- |
| un esperto | esamina ogni esempio | lento e costoso |
| molte persone comuni | compiti semplici distribuiti a migliaia di persone | etichette meno affidabili |
| gli utenti, usando un servizio | il pulsante «Segnala come spam» etichetta una mail | si etichetta solo ciò che gli utenti notano |

> **[ESEMPIO]** *Hai etichettato dati anche tu*
> Quando un sito chiede di selezionare tutte le immagini con un semaforo, controlla che tu sia una persona e intanto **raccoglie etichette**: se molte persone scelgono gli stessi riquadri, quei riquadri ricevono l'etichetta «semaforo» e gli altri «non semaforo». Il sistema si chiama reCAPTCHA: è nato nel 2007 all'università Carnegie Mellon e dal 2009 è di Google. Le risposte degli utenti sono servite prima a trascrivere le parole di libri e giornali digitalizzati: nella figura, una pagina scansionata con due parole segnate, la prima letta dal programma e la seconda no; la prima serviva a controllare che tu fossi una persona, la seconda era da trascrivere. Poi sono servite a etichettare immagini di strade.
> **[FOTO]** *Una pagina scansionata con due parole segnate* · da guardare nei dettagli
> Didascalia: la prima parola è letta dal programma, la seconda no: quella la trascrive una persona.
> ![Una pagina scansionata con due parole segnate](https://upload.wikimedia.org/wikipedia/commons/6/6d/ReCAPTCHA_idea.jpg)
> Fonte: commons:ReCAPTCHA idea.jpg

### 2.4 Statistica descrittiva essenziale

Una colonna di 344 valori non si legge a occhio. È qui che aiuta la **statistica descrittiva**: riassume la colonna in pochi numeri, che rispondono a tre domande: dove sta il centro, quanto sono sparsi i valori, se due colonne sono legate.

> **[MATEMATICA]** *Il simbolo Σ*
> La lettera greca Σ (sigma maiuscola) significa «somma di tutti». Σxᵢ si legge «somma degli x con i»: x₁ + x₂ + … + xₙ. La media di n valori si scrive μ = (1/n)·Σxᵢ.

**Il centro.**

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Dieci persone in una stanza guadagnano 1500 € al mese. Entra un miliardario che ne guadagna un milione. Lo stipendio tipico della stanza è cambiato?»
> **Risposta:** no: dieci persone su undici guadagnano ancora 1500 €. La media però è salita a circa 92 000 €, una cifra che non descrive nessuno dei presenti. La mediana è rimasta 1500 €.

La **media** è la somma dei valori divisa per il loro numero. La **mediana** è il valore che sta a metà quando i valori sono messi in ordine. **Un solo valore molto lontano dagli altri sposta la media ma non la mediana**: per questo, quando i dati hanno valori estremi, il centro si descrive con la mediana.

> **[WIDGET F2.4.1]** *Media e mediana*
> Una linea dei numeri da 0 a 100 con sette punti trascinabili. Sopra la linea due segnalini che si spostano mentre si trascina: un triangolo «media» e un rombo «mediana», ciascuno con il suo valore. All'inizio i sette punti sono vicini e i due segnalini quasi coincidono. Pulsante «Aggiungi un valore estremo»: compare un punto a 100 e si vede la media spostarsi verso destra mentre la mediana resta quasi ferma.

**La dispersione.** Due colonne possono avere la stessa media e valori sparsi in modo molto diverso.

> **[MATEMATICA]** *Varianza e deviazione standard*
> La **varianza** misura quanto i valori sono sparsi attorno alla media: è la media dei quadrati degli scarti dalla media, σ² = (1/n)·Σ(xᵢ − μ)². La **deviazione standard** σ è la sua radice quadrata e ha la stessa unità di misura dei dati.
> Voti 4, 6, 8: media 6, scarti −2, 0, +2, quadrati 4, 0, 4, varianza 8/3 ≈ 2,67, σ ≈ 1,63. Voti 6, 6, 6: σ = 0.

Per i pinguini la massa ha media 4202 g e deviazione standard circa 800 g: **un pinguino «tipico» dista dalla media qualche centinaio di grammi**, non pochi grammi e non chili.

**Il legame tra due colonne.** I pinguini con la pinna più lunga pesano di più? Si mette un punto per ogni pinguino, con la lunghezza della pinna in orizzontale e la massa in verticale: la nuvola di punti sale da sinistra a destra.

> **[MATEMATICA]** *Il coefficiente di correlazione*
> Il **coefficiente di correlazione** r misura quanto i punti di due colonne si dispongono lungo una retta. Vale sempre tra −1 e +1:
> - r vicino a +1: quando una colonna cresce, cresce anche l'altra;
> - r vicino a −1: quando una cresce, l'altra diminuisce;
> - r vicino a 0: nessun legame lungo una retta.
>
> Si calcola come media dei prodotti degli scarti dalle due medie, divisa per il prodotto delle due deviazioni standard. Tra lunghezza della pinna e massa dei pinguini r = 0,87.

> **[WIDGET F2.4.2]** *Quanto vale r?*
> Una nuvola di 60 punti in un piano cartesiano e un cursore «r» da −1 a +1. Muovendo il cursore la nuvola cambia forma: una retta che sale a +1, una nuvola rotonda a 0, una retta che scende a −1. Sotto, il valore di r. Pulsante «Pinguini»: mostra la nuvola vera pinna–massa con r = 0,87.

> **[ERRORE TIPICO]**
> ✗ «Nei mesi in cui si vendono più gelati ci sono più annegamenti: i gelati fanno annegare.»
> ✓ **La correlazione dice che due colonne variano insieme, non che una causa l'altra.** Qui entrambe dipendono da una terza cosa che nei dati non c'è: il caldo, che fa vendere gelati e porta le persone a fare il bagno.

### 2.5 Qualità dei dati: che cosa può andare storto

Un modello non sa distinguere un dato giusto da uno sbagliato: **impara tutto ciò che trova nei dati, difetti compresi**. Gli informatici lo dicono con una formula diventata un principio.

> **[CONCETTO]** *Garbage in, garbage out*
> ***Garbage in, garbage out*** (spazzatura dentro, spazzatura fuori: in sigla **GIGO**) è **il principio per cui i risultati di un programma non possono essere migliori dei dati che riceve**.
>
> In altre parole: se entra spazzatura, esce spazzatura, e nessun algoritmo, per quanto bravo, la trasforma in qualcosa di buono.

Per il machine learning il principio pesa ancora di più. Un programma normale che riceve un dato sbagliato sbaglia quella risposta; un modello che **impara da dati sbagliati diventa sbagliato lui**, e sbaglia anche sui casi nuovi, che di difetti non ne hanno.

> **[DISEGNO F2.5.11]** *Garbage in, garbage out* · da guardare nei dettagli
> Didascalia: lo stesso algoritmo, con dati puliti, dà previsioni affidabili; con una cella vuota, un'età impossibile, la stessa città scritta in un altro modo e una riga ripetuta dà previsioni quasi tutte sbagliate.
> File: _brainstorming/disegni/machine-learning/garbage.svg

Per questo **i dati sono di buona qualità quando sono adatti allo scopo** per cui si usano, non quando sono perfetti. Gli stessi dati possono andare bene per un problema e male per un altro: i pinguini di Palmer bastano per riconoscere le tre specie su quelle isole, non per studiare i pinguini di tutta l'Antartide.

I problemi da cercare sono sette.

#### 1. Valori mancanti

Sono **celle vuote**. Nell'archivio di un negozio online, per esempio, manca l'età di molti clienti, perché inserirla era facoltativo.

**Conseguenze.** Se i vuoti si concentrano in un gruppo di righe, **i valori statistici calcolati sui dati che restano sono alterati**, e il modello **rischia di sbagliare proprio sui casi da cui non ha imparato**.

**Come accorgersene.** Si contano le celle vuote di ogni colonna e si guarda **se si concentrano in un gruppo di righe**: tutte nello stesso mese, tutte nello stesso tipo di cliente.

> **[SCHEMA F2.5.4]** *L'età che manca*
> A sinistra la tabella di otto clienti con le colonne cliente, età, città, spesa. Tre celle dell'età sono vuote, con il bordo tratteggiato; dentro, in grigio chiaro, l'età vera che nessuno ha scritto: 68, 74, 66. A destra, in alto, le celle vuote contate per colonna: solo l'età ne ha, 3 su 8. Sotto, due barre: età media delle righe complete 29 anni, età media di tutti i clienti 44 anni.

#### 2. *Outlier*

> **[CONCETTO]** *Outlier*
> Un ***outlier*** (valore anomalo) è **un valore che si discosta dagli altri della stessa colonna molto più di quanto si discostino tra loro**. Può essere un **errore**, di misura o di trascrizione, oppure un **caso raro ma reale**.
>
> In altre parole: è il punto isolato lontano dalla nuvola. Una persona alta 17 metri è un errore di battitura; un pagamento da 20.000 € in mezzo a migliaia da 30 € può essere vero.

**Conseguenze.** Basta un solo *outlier* per **spostare la media e la deviazione standard**, cambiare la scala dei grafici e tirare verso di sé la retta del modello.

**Come accorgersene.** Si guardano **il minimo e il massimo** di ogni colonna e, nel box plot, **i punti isolati oltre i baffi**; poi ci si chiede se quel valore è possibile. Un'età di 250 anni in un archivio di pazienti non lo è: è un errore. Un pagamento da 20.000 € in mezzo a migliaia da 30 € sì: è un *outlier* sensato, un caso raro ma reale.

> **[ANIMAZIONE F2.5.6]** *Un outlier sbagliato e due veri*
> **Fa capire:** che un solo valore sbagliato cambia la scala dei grafici, la media e la retta del modello, mentre un *outlier* sensato è un caso vero, lontano dagli altri ma possibile.
> **Scena iniziale (passo 0):** diagramma a dispersione con altezza (m) in orizzontale e peso (kg) in verticale: dodici persone e la retta del modello che segue i punti; in alto a sinistra «altezza media 1,73 m». Descrizione: «Altezza e peso di dodici persone: la retta del modello segue i punti.»
> **Passo 1 – il valore sbagliato:** un punto, 1,70 m, scivola fino a 17 m; l'asse orizzontale cambia scala da 1,5–2 m a 0–18 m e gli altri undici punti si schiacciano a sinistra; l'altezza media diventa 3,01 m. Descrizione: «Qualcuno scrive 17 invece di 1,7: il grafico cambia scala per farci stare quel punto e la media sale di più di un metro.»
> **Passo 2 – la retta:** la retta del modello si ricalcola e ruota fino a diventare quasi piatta, tirata verso il punto lontano. Descrizione: «La retta si piega verso l'outlier e non segue più le altre undici persone: un solo valore sbagliato cambia il modello per tutti.»
> **Passo 3 – due outlier sensati:** il 17 torna 1,70 m e la scala torna 1,5–2,1 m; compaiono in ambra due persone vere: un cestista di 2,05 m e 99 kg, lontano a destra, e una persona di 1,62 m e 95 kg, lontana in alto. La retta si sposta di poco; l'altezza media diventa 1,75 m. Descrizione: «Questi invece sono outlier sensati: un cestista di 2,05 m e una persona di 1,62 m che pesa 95 kg. Sono lontani dagli altri ma possibili: sono casi veri, e la media cambia appena.»

#### 3. Duplicati

Sono **lo stesso esempio registrato più volte**: un ordine salvato due volte perché il cliente ha premuto due volte «Paga», un paziente registrato da due ospedali.

**Conseguenze.** Un esempio ripetuto **pesa più degli altri senza motivo**. E se una copia finisce tra i dati di addestramento e l'altra tra quelli di prova, **il modello sembra più bravo di quanto è**, perché viene interrogato su un esempio che ha già visto (capitolo 5).

**Come accorgersene.** Si contano **le righe identiche** e quelle con **lo stesso codice identificativo**.

> **[SCHEMA F2.5.7]** *Un ordine salvato due volte*
> A sinistra la tabella degli ordini, con numero d'ordine, cliente e importo: l'ordine 1043 di Verdi, 40,00 €, compare due volte, evidenziato. Due frecce portano le righe in due riquadri, «dati di addestramento» e «dati di prova»: una copia dell'ordine 1043 finisce in ciascuno. Nel riquadro di prova, accanto alla copia, il segno di risposta giusta e la scritta «giusto, ma l'aveva già visto».

#### 4. Incoerenze

Sono di due tipi.

- **Lo stesso dato scritto in formati diversi**: «Milano», «milano» e «MI» nella stessa colonna, che sono la stessa città; un peso in chili in mezzo a pesi in grammi, che è la stessa misura con un'altra unità.
- **Valori che si contraddicono**: ognuno da solo è possibile, ma insieme non possono essere veri. Una data di nascita del 2009 e una data di iscrizione del 2004 sono due date normali, ma nella stessa riga dicono che quella persona si è iscritta prima di nascere.

**Conseguenze.** Con i formati diversi il computer **vede tre città dove ce n'è una** e **confronta numeri che non sono confrontabili**; ogni categoria divisa in pezzi ha meno esempi da cui imparare. Con i valori che si contraddicono **almeno uno dei due è sbagliato**, e dalla riga non si capisce quale.

**Come accorgersene.** Per i formati si leggono **i valori distinti di ogni colonna categorica** e si controllano le unità di misura; per le contraddizioni si fa il **controllo di coerenza**, con le regole che i dati devono rispettare, come «la nascita viene prima dell'iscrizione».

> **[SCHEMA F2.5.8]** *Formati diversi e valori che si contraddicono*
> Due riquadri. A sinistra, «1 · Formati diversi»: un diagramma a barre con i valori distinti della colonna città, Milano 52, milano 9, MI 6, Roma 47, Torino 30; le tre barre di Milano sono in ambra e una graffa le unisce: «la stessa città: 67 clienti». Sotto, la colonna del peso in grammi, 3250, 2900, 3,1, 3400, con 3,1 in rosso e la scritta «chili, non grammi». A destra, «2 · Valori che si contraddicono»: una riga con nascita 12/05/2009 e iscrizione 03/09/2004, in rosso, con la scritta «iscritto prima di nascere».

#### 5. Dati sbilanciati

Una categoria dell'etichetta ha **molti meno esempi delle altre**: tra un milione di pagamenti con la carta, le frodi possono essere poche centinaia.

**Conseguenze.** **Al modello conviene trascurare la categoria rara**, perché sbagliarla costa poco sul totale degli errori. Ma spesso la categoria rara è proprio quella che interessa: le frodi, le malattie rare, i guasti. Perché un modello così possa sembrare comunque bravo si vede nel capitolo 5.

**Come accorgersene.** Si contano gli esempi di ogni categoria dell'etichetta, con un **diagramma a barre**.

> **[SCHEMA F2.5.9]** *Un milione di pagamenti, trecento frodi*
> A sinistra il diagramma a barre delle due categorie dell'etichetta: «regolare», 999 700, una barra altissima; «frode», 300, una barra così bassa che non si vede, indicata da una freccia. A destra un diagramma a dispersione con molti punti verdi (pagamenti regolari) e tre punti rossi (frodi) in mezzo: tutta l'area è colorata come «regolare» e le tre frodi sono cerchiate con la scritta «sbagliarle costa poco: sono tre su centinaia».

#### 6. Rumore

Sono **piccoli errori casuali nelle misure o nelle etichette**: un termometro che sbaglia di mezzo grado, una persona stanca che etichetta come «gatto» la foto di un cane.

**Conseguenze.** Il rumore **confonde il confine tra le categorie**: il modello impara anche gli errori, e le sue previsioni non possono essere più precise delle misure da cui ha imparato.

**Come accorgersene.** Si cercano **esempi quasi uguali con etichette diverse** e, nel diagramma a dispersione, punti molto sparsi attorno all'andamento. Misurando due volte la stessa cosa si ottengono due valori diversi.

> **[SCHEMA F2.5.5]** *Gatti e cani, con e senza rumore*
> Due diagrammi a dispersione affiancati, peso in orizzontale e altezza in verticale, gatti in ambra e cani in blu. A sinistra, «misure ed etichette giuste»: due nuvole separate da una retta. A destra, «con il rumore»: gli stessi animali con i punti spostati di poco a caso e due etichette sbagliate, cerchiate in rosso («gatto» su un cane, «cane» su un gatto); al posto della retta una fascia in cui le due nuvole si mescolano, con la scritta «il confine non è più chiaro».

#### 7. Bias di campionamento

Gli esempi raccolti **non rappresentano i casi su cui il modello sarà usato**: un modello che riconosce le malattie della pelle addestrato quasi solo con foto di pelle chiara; un sondaggio fatto solo tra chi ha il telefono fisso.

**Conseguenze.** Il modello **funziona sui casi che ha visto e sbaglia sugli altri**, e le prove non se ne accorgono, perché anche i dati di prova vengono dalla stessa raccolta.

**Come accorgersene.** È il problema più difficile da vedere, perché **riguarda i dati che mancano, non quelli che ci sono**: guardando la tabella non si nota niente. Bisogna chiedersi **come sono stati raccolti gli esempi**, contarli per luogo, periodo e gruppo e confrontare i conteggi con ciò che si sa dei casi veri.

> **[SCHEMA F2.5.10]** *Chi c'è nelle foto*
> Tre righe, una per tipo di pelle (chiara, media, scura), ciascuna con un pallino del suo colore. Prima colonna, «casi veri»: tre barre quasi uguali. Seconda colonna, «foto raccolte»: una barra lunghissima per la pelle chiara, una corta per la media, una cortissima per la scura. Terza colonna, «il modello»: «riconosce» in verde sulla pelle chiara, «sbaglia spesso» in rosso sulle altre due.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Un sondaggio ha milioni di risposte, un altro poche decine di migliaia. Quale dei due è più affidabile?»
> **Risposta:** non si può dire dal numero: dipende da come sono stati scelti i rispondenti, non da quanti sono. Milioni di risposte di persone scelte male sbagliano più di poche migliaia di persone scelte bene: è successo nel 1936.

> **[NELLA STORIA]** *Il sondaggio del Literary Digest*
> Nel 1936, negli Stati Uniti, il presidente Franklin D. Roosevelt si ricandidava contro il repubblicano Alf Landon. La rivista *Literary Digest*, che dal 1916 aveva sempre indovinato il vincitore, spedì dieci milioni di schede e ne ricevette indietro circa 2,4 milioni: **prevedeva la vittoria di Landon, con il 57% dei voti**. Gli indirizzi venivano dagli elenchi degli abbonati alla rivista, dagli elenchi del telefono e dai registri delle automobili: in piena Grande Depressione, persone più ricche della media, che votavano più spesso per Landon.
>
> Lo statistico George Gallup (1901–1984) intervistò circa 50 000 persone, scelte in modo che il campione somigliasse agli elettori, e previde la vittoria di Roosevelt. Roosevelt vinse con circa il 61% dei voti, in 46 stati su 48. **Milioni di risposte da un campione sbagliato valevano meno di cinquantamila da un campione scelto bene.** Due anni dopo il *Literary Digest* chiuse.
> **[FOTO]** *Il Literary Digest dopo le elezioni* · di riconoscimento
> ![Il Literary Digest dopo le elezioni](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4FIujitOTlEj_DYBobb1LXZysRAoCgOiwWIhFCVqAGZiSS8_8rhL3loKXIPXQKRnbufpqMs0FlhEOWyJ7BxgPf0Wx0icd3P2tQgnmLPNIhd5pL_KCgIU0KUeUb6RjPHaJDkmXn4sjtkTv/s1600/literary_digest.jpg)
> Fonte: https://www.publiusthegeek.com/2018/06/a-history-of-polling-1936-landon.html
> **[FOTO]** *George Gallup* · di riconoscimento
> ![George Gallup](https://upload.wikimedia.org/wikipedia/commons/e/ec/George_Gallup_1961_%2801%29.jpg)
> Fonte: commons:George Gallup 1961 (01).jpg

> **[CONCETTO]** *Bias di campionamento*
> Il **bias di campionamento** è **l'errore sistematico che nasce quando gli esempi raccolti non rappresentano l'insieme dei casi** a cui il modello sarà applicato, perché alcuni tipi di casi avevano meno probabilità di entrare nella raccolta.
>
> In altre parole: il modello impara bene il mondo che ha visto, ma quel mondo è solo una parte di quello vero.

Con più esempi **l'effetto del rumore si riduce**, perché il rumore è casuale e in media si compensa; **quello del bias di campionamento no**: resta identico con mille esempi o con un milione, e i 2,4 milioni di risposte del *Literary Digest* lo dimostrano.

### 2.6 Esplorare il dataset

I problemi del 2.5 non si annunciano da soli: in una tabella di migliaia di righe bisogna andarli a cercare. Per questo, **prima di costruire un modello, il dataset si esplora**.

> **[CONCETTO]** *Analisi esplorativa dei dati*
> L'**analisi esplorativa dei dati** (*exploratory data analysis*, **EDA**) è **la fase di un progetto in cui si esaminano i dati con riassunti numerici e grafici, prima di costruire un modello**, per stabilire **se sono adatti allo scopo** e **che cosa suggeriscono**.
>
> In altre parole: prima di chiedere qualcosa ai dati, si guarda com'è fatta la tabella, che cosa non va e che cosa sembra dire.

Saltarla è un errore, perché **un problema non visto nei dati diventa un problema del modello**. L'esplorazione segue sei fasi: si parte dalla domanda a cui i dati devono rispondere e si arriva a una sintesi scritta, da cui parte la costruzione del modello.

> **[DISEGNO F2.6.4]** *Le sei fasi dell'esplorazione* · da guardare nei dettagli
> Didascalia: le sei fasi, nell'ordine in cui si fanno. La prima guarda la tabella da fuori, le tre centrali la guardano da vicino, le ultime due trasformano ciò che si è visto in decisioni.
> File: _brainstorming/disegni/machine-learning/esplorare.svg

#### 1. Contesto, domanda e struttura

Prima di aprire la tabella si chiarisce **da dove vengono i dati** (chi li ha raccolti, come e quando: 2.3), **che cosa rappresentano una riga e una colonna** e **qual è l'obiettivo**. In questa fase le colonne si chiamano spesso **variabili**, e la colonna che il modello dovrà prevedere, l'etichetta, si chiama **variabile *target***. Senza la domanda non si sa che cosa cercare: lo stesso dataset dei pinguini serve a riconoscere la specie se il *target* è la specie, a stimare la massa se il *target* è la massa.

Aperta la tabella, si guardano **le dimensioni** della tabella (quanti esempi, quante colonne), **le prime righe**, **i nomi e i tipi delle colonne**, distinguendo le variabili **numeriche**, **categoriche**, le **date** e il **testo** (2.2). Qui si scoprono i primi intoppi: un numero letto come testo, una data letta come parola, una categoria scritta con numeri. A colpo d'occhio possono saltare fuori anche una riga ripetuta o una cella vuota.

#### 2. Controllo della qualità dei dati

Si cercano i problemi del 2.5: **valori mancanti**, **righe duplicate**, **valori impossibili o incoerenti** e **formati sbagliati**. Si contano le celle vuote di ogni colonna e le righe identiche; si leggono il minimo e il massimo di ogni colonna numerica, dove **un valore impossibile si vede in una riga**, e i valori distinti di ogni colonna categorica, dove compare la stessa categoria scritta in due modi.

Poi si fa il **controllo di coerenza**: si scrivono le regole che i dati devono rispettare e si contano le righe che non le rispettano. Una massa deve essere positiva, una data non può stare nel futuro, ogni categoria deve appartenere all'elenco previsto, una misura deve avere sempre la stessa unità.

#### 3. Analisi univariata

Si studia **ogni variabile da sola**. Per una variabile numerica si calcolano le **statistiche descrittive** del 2.4 e si disegna la sua **distribuzione**, con l'istogramma e il box plot; per una variabile categorica si contano le **frequenze**, cioè quante volte compare ogni categoria, con un **diagramma a barre**, una barra per categoria alta quanto il numero di esempi: lì si vedono le categorie con pochi esempi.

**Istogramma: come si distribuisce una colonna.** Si divide l'intervallo dei valori in fasce uguali e si disegna, per ogni fascia, una barra alta quanto il numero di esempi che vi cadono. La lunghezza media della pinna dei pinguini è 201 mm, ma l'istogramma mostra **due gobbe**, una attorno a 190 mm e una attorno a 215 mm, e pochi pinguini proprio a 201: **nella colonna ci sono due gruppi diversi, e la media cade nel vuoto tra i due**.

**Box plot: centro, dispersione e valori estremi in un colpo d'occhio.**

> **[MATEMATICA]** *Quartili e scarto interquartile*
> Messi i valori in ordine, i **quartili** li dividono in quattro parti con lo stesso numero di valori: sotto il primo quartile Q₁ sta un quarto dei valori, sotto il secondo (la mediana) la metà, sotto il terzo Q₃ i tre quarti. Lo **scarto interquartile** è Q₃ − Q₁: l'ampiezza della fascia che contiene la metà centrale dei valori.
> Massa dei pinguini: Q₁ = 3550 g, mediana 4050 g, Q₃ = 4750 g, scarto interquartile 1200 g.

> **[SCHEMA F2.5.3]** *Come si legge un box plot*
> In alto l'istogramma della massa dei pinguini; sotto, allineato sulla stessa scala, il box plot orizzontale della stessa colonna. Etichette con linee: bordo sinistro della scatola «Q₁ = 3550 g», linea interna «mediana = 4050 g», bordo destro «Q₃ = 4750 g», graffa sulla scatola «metà dei pinguini», estremità dei due baffi «minimo 2700 g» e «massimo 6300 g». A destra, staccato, un pallino disegnato a tratteggio con la scritta «un valore oltre i baffi si disegna come punto isolato».

**Un punto isolato oltre i baffi è un candidato *outlier***: il box plot è il modo più rapido per trovarli.

> **[NELLA STORIA]** *John Tukey e l'analisi esplorativa*
> Il box plot è un'idea del matematico statunitense John Tukey (1915–2000), che lavorava all'università di Princeton e ai Bell Labs, il centro di ricerca della compagnia telefonica americana. Nel 1977 pubblicò il libro *Exploratory Data Analysis*, che diede il nome a questa fase: secondo Tukey **i dati vanno prima esplorati, per scoprire che cosa suggeriscono, e solo dopo usati per confermare un'ipotesi**. Con quel libro il box plot, che aveva ideato pochi anni prima, diventò uno strumento di tutti. A Tukey si deve anche la parola *bit* (1947), la cifra binaria.
> **[FOTO]** *John Tukey* · di riconoscimento
> ![John Tukey](https://www.amphilsoc.org/sites/default/files/2019-07/03.04.98.00.Photograph%20of%20John%20Tukey%2C%20Elizabeth%20Menzies%2C%20c.%201960_0.jpg)
> Fonte: https://www.amphilsoc.org/item-detail/john-tukey

#### 4. Analisi bivariata e multivariata

Si guardano **le relazioni tra le variabili**, a due a due (analisi **bivariata**) o più insieme (**multivariata**), e soprattutto **ogni variabile insieme al *target***: così si capisce quali potranno servire al modello. Gli strumenti sono la **correlazione** del 2.4, il **diagramma a dispersione** (*scatter plot*) e il **confronto tra gruppi**, per esempio i box plot della massa affiancati, uno per specie.

Un numero, però, non basta: **media, deviazione standard e correlazione riassumono, e riassumendo nascondono**. Nel 1973 lo statistico inglese Francis Anscombe costruì quattro piccoli dataset di undici punti ciascuno. Tutti e quattro hanno **la stessa media, la stessa varianza e la stessa correlazione** (r = 0,82). Disegnati, sono quattro figure che non si somigliano. Li pubblicò per convincere i colleghi che un grafico va fatto sempre, prima di qualsiasi calcolo.

> **[SCHEMA F2.5.1]** *Stessi numeri, quattro storie*
> Quattro piani cartesiani affiancati con i dati originali di Anscombe, ognuno con la stessa retta y = 3 + 0,5x: (1) una nuvola allungata attorno alla retta; (2) un arco di parabola; (3) dieci punti perfettamente allineati e uno molto più in alto; (4) dieci punti in colonna sopra lo stesso x e uno solo lontano a destra. Sotto ciascuno, identici: «media di x 9 · media di y 7,5 · r = 0,82».

Aggiungere una terza variabile al grafico, colorando i punti secondo una categoria, può rovesciare ciò che si vede.

> **[ANIMAZIONE F2.5.2]** *Il becco dei pinguini: un colore cambia tutto*
> **Fa capire:** che un legame calcolato su tutti i dati insieme può essere l'opposto di quello che vale dentro ogni gruppo.
> **Scena iniziale (passo 0):** diagramma a dispersione dei 342 pinguini, lunghezza del becco in orizzontale e altezza del becco in verticale, tutti i punti grigi. Descrizione: «Ogni punto è un pinguino. Becco più lungo vuol dire becco più alto o più basso?»
> **Passo 1:** compare una retta che scende attraverso la nuvola, con la scritta r = −0,24. Descrizione: «Su tutti i pinguini insieme il legame è negativo: becco più lungo, becco più basso.»
> **Passo 2:** i punti si colorano per specie: si vedono tre nuvole separate, due in alto e una in basso a destra. La retta resta. Descrizione: «Coloriamo per specie: le nuvole sono tre.»
> **Passo 3:** la retta grigia sbiadisce e compaiono tre rette, una per nuvola, tutte in salita, con r = 0,39 (Adelia), 0,65 (antartico), 0,64 (papua). Descrizione: «Dentro ogni specie il legame è positivo: becco più lungo, becco più alto.»
> **Passo 4:** una freccia indica la nuvola dei papua, in basso a destra, con la scritta «becco lungo ma basso». Descrizione: «Il legame negativo nasceva dal mescolare specie diverse. È il paradosso di Simpson.»

> **[ERRORE TIPICO]**
> ✗ «Tra queste due colonne r vale 0: non c'è nessun legame.»
> ✓ **r misura solo quanto i punti stanno lungo una retta.** Il consumo di un'auto è alto a passo d'uomo, minimo attorno ai 70–90 km/h e di nuovo alto in autostrada: i punti formano una U, r è quasi zero, eppure il consumo dipende moltissimo dalla velocità. Per questo, accanto a r, si guarda sempre il grafico.

#### 5. Prime decisioni sulla preparazione

Da ciò che si è visto si decide come preparare i dati: **come gestire i valori mancanti e gli *outlier***, **quali variabili tenere** e quali **codificare** (trasformare le categorie in numeri), **scalare** (portare sulla stessa scala) o **creare** a partire da altre, come l'età di una casa dall'anno in cui è stata costruita. I rimedi sono nel 2.7.

In questa fase bisogna stare attenti a un errore che non si vede nella tabella.

> **[CONCETTO]** *Data leakage*
> Il ***data leakage*** (fuga di dati) è **l'ingresso, nei dati da cui il modello impara, di un'informazione che non sarà disponibile quando il modello verrà usato davvero**.
>
> In altre parole: il modello impara a copiare da un indizio che nella realtà non avrà, e durante le prove sembra più bravo di quanto è.

Succede con **una colonna che contiene già la risposta**: per prevedere se un paziente ha una malattia, la colonna «farmaco prescritto» la tradisce, perché quel farmaco si prescrive solo dopo la diagnosi. E succede **preparando i dati**: se la mediana con cui riempire le celle vuote si calcola su tutto il dataset, anche sugli esempi che serviranno a mettere alla prova il modello, il modello ha già visto qualcosa di quegli esempi (capitolo 5). In tutti e due i casi **il modello va benissimo nelle prove e delude quando viene usato**.

#### 6. Sintesi

Si mettono **per iscritto le osservazioni, le ipotesi e le scelte fatte**, ognuna con il suo perché: sono il punto di partenza della costruzione del modello e permettono a chiunque di rifare lo stesso percorso. Per i pinguini, per esempio: due pinguini non hanno nessuna misura e vanno tolti; il sesso manca in undici righe; la pinna separa bene i papua dalle altre due specie; massa e pinna vanno portate sulla stessa scala, perché una è in grammi e l'altra in millimetri.

Alla fine dell'esplorazione si deve saper rispondere a otto domande, una per ciascun problema del 2.5 più quella sul tipo delle colonne.

1. **Le colonne sono del tipo giusto?** Nelle prime righe si cercano numeri scritti come testo e categorie scritte come numeri.
2. **Mancano valori?** Si contano le celle vuote di ogni colonna: preoccupano le colonne con molti vuoti e i vuoti concentrati in un gruppo di esempi.
3. **Ci sono valori anomali?** Si guardano il minimo, il massimo e il box plot: si cercano valori impossibili e punti oltre i baffi.
4. **Ci sono righe ripetute?** Si contano le righe identiche.
5. **Ogni dato è scritto sempre allo stesso modo?** Si leggono i valori distinti delle colonne categoriche e si fa il controllo di coerenza.
6. **Le categorie dell'etichetta sono equilibrate?** Il diagramma a barre dell'etichetta mostra se una categoria ha molti meno esempi delle altre.
7. **Le misure sono precise?** Nel diagramma a dispersione tra caratteristica ed etichetta si cercano esempi quasi uguali con etichette diverse e punti molto sparsi attorno all'andamento.
8. **Gli esempi somigliano ai casi su cui userò il modello?** Si contano gli esempi per luogo, periodo e gruppo e si confrontano con ciò che si sa: si cercano gruppi che mancano o che sono troppo pochi.

> **[ERRORE TIPICO]**
> ✗ «Nella tabella non c'è nessuna cella vuota: i dati sono a posto.»
> ✓ **I valori mancanti sono solo una delle otto domande.** Una tabella completa può avere righe ripetute, un pinguino da 37 chili, la stessa isola scritta in due modi o esempi presi da una sola isola: nessuno di questi problemi lascia una cella vuota.

> **[WIDGET F2.6.5]** *Trova i problemi*
> Tabella inventata di 200 case in vendita a Milano, Roma e Napoli (città, superficie, locali, età dell'edificio, prezzo) con sei problemi nascosti. Cinque schede: la struttura della tabella, il riassunto di ogni colonna, una variabile (istogramma o barre), due variabili (dispersione superficie–prezzo), il controllo di coerenza. Si clicca su ciò che sembra strano: se è un problema, entra nell'elenco a lato con il suo nome; se no, il widget dice che è normale.
> I sei problemi: due righe identiche; il 40% delle età mancante, soprattutto nelle case vecchie; una superficie di 1200 m² (120 con uno zero in più); la città scritta in tre modi (Milano, milano, MI); un'età di 1965 anni (l'anno al posto dell'età); solo 4 case di Napoli.

L'esplorazione non trova solo problemi: suggerisce anche **che cosa potrà servire al modello**. Dall'istogramma della pinna si intuisce che la pinna aiuta a distinguere le specie, dal diagramma pinna–massa che aiuta a stimare la massa. Ma **ciò che si scopre esplorando è un'ipotesi da verificare, non una prova**: il paradosso di Simpson ha mostrato quanto un legame visto su tutti i dati possa ingannare. L'ipotesi si verifica dopo, con un modello e con dati che il modello non ha mai visto (capitolo 5).

### 2.7 Sistemare i problemi dei dati

Trovati i problemi, si sistemano. Questa fase si chiama **preparazione dei dati** (*preprocessing*): trasforma la tabella raccolta in una tabella che l'algoritmo può usare.

Ogni problema ha un rimedio, ma **il rimedio giusto dipende dalla causa del problema, non solo da come si presenta**. Una cella vuota perché lo strumento si è guastato per un giorno e una cella vuota perché delle case più vecchie nessuno conosce l'anno di costruzione sembrano uguali, ma chiedono rimedi diversi. Prima di intervenire, quindi, ci si chiede perché il problema c'è.

Due problemi del 2.5 non si sistemano lavorando sulla tabella: il **rumore** si riduce solo con misure più accurate, il **bias di campionamento** solo raccogliendo esempi dei casi che mancano. Per gli altri i rimedi sono questi.

#### 1. Valori mancanti

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Nella tabella delle case il 40% delle età è vuoto. Eliminiamo le righe incomplete?»
> **Risposta:** no. Si butterebbero quattro case su dieci; e se le età mancano soprattutto nelle case vecchie, quelle che restano non rappresentano più tutte le case: un problema di valori mancanti diventerebbe un bias di campionamento. Meglio riempire le celle vuote e segnare, in una colonna nuova, dove il valore mancava.

Le strade sono tre: **eliminare le righe** incomplete, **eliminare la colonna**, oppure **imputare**, cioè **riempire la cella vuota con un valore plausibile**: la mediana della colonna per un dato numerico, la categoria più frequente per un dato categorico. Nei pinguini eliminare le righe va bene, perché sono poche: i pinguini completi sono 333 su 344. Ogni strada ha un prezzo: **eliminando si perdono esempi, imputando si inventano valori**. Quale scegliere dipende da quanti valori mancano e da perché mancano.

> **[DISEGNO F2.7.3]** *Valori mancanti: che cosa fare?* · da guardare nei dettagli
> Didascalia: tre domande, dalla più semplice. Il rimedio dipende da quanti valori mancano e da perché mancano.
> File: _brainstorming/disegni/machine-learning/mancanti.svg

#### 2. Duplicati

Le copie si eliminano, ma solo **quando due righe sono identiche in tutto, compreso il codice che identifica l'esempio**. Due pinguini diversi possono avere per caso le stesse misure: togliere uno dei due vorrebbe dire perdere un esempio vero.

#### 3. *Outlier*

Un *outlier* si può **correggere**, se è un errore e si conosce il valore giusto (la massa di 37 500 g era 3750 g); **eliminare**, se è un errore che non si può correggere; **tenere**, se è un caso vero. Il rischio è **togliere proprio i casi rari che il modello deve imparare**.

> **[ERRORE TIPICO]**
> ✗ «Gli *outlier* vanno sempre tolti: rovinano il modello.»
> ✓ **Un *outlier* si toglie o si corregge solo se è un errore.** Se è un caso vero va tenuto: tra i pagamenti di una banca le frodi sono proprio i valori anomali, e un modello addestrato senza di loro non imparerebbe mai a riconoscerle.

#### 4. Incoerenze

Si **uniforma**: un solo modo di scrivere ogni categoria, una sola unità di misura. «Adelia», «adelia» e «ADELIA» diventano una sola specie, le masse in chili si riportano in grammi. Si fa sempre, dopo aver letto i valori distinti di ogni colonna, ma prima di unire due categorie bisogna essere sicuri che siano davvero la stessa: **unire categorie diverse è un errore nuovo**.

#### 5. Dati sbilanciati

Quando la categoria rara è proprio quella che interessa, come le frodi tra i pagamenti, si riequilibrano le categorie in due modi: si **ripetono esempi della categoria rara** (sovracampionamento, *oversampling*) oppure si **tolgono esempi della categoria frequente** (sottocampionamento, *undersampling*). Tutti e due hanno un prezzo: **ripetendo, il modello rischia di imparare a memoria quei pochi esempi; togliendo, si perde informazione**.

#### 6. Scale diverse

La massa dei pinguini va da 2700 a 6300 g, la pinna da 172 a 231 mm. Molti algoritmi confrontano gli esempi calcolando una distanza, e in una distanza **la colonna con i numeri più grandi pesa di più solo perché i suoi numeri sono più grandi**.

> **[ANIMAZIONE F2.7.1]** *Perché serve riscalare*
> **Fa capire:** che senza scaling la distanza guarda quasi solo la massa, e che lo scaling cambia chi risulta più simile.
> **Scena iniziale (passo 0):** tre pinguini disegnati con le loro misure: A (Adelia, pinna 181 mm, massa 3750 g), B (Adelia, pinna 186 mm, massa 3800 g), C (antartico, pinna 197 mm, massa 3750 g). Descrizione: «Quale pinguino somiglia di più ad A: B o C?»
> **Passo 1:** i tre punti compaiono in un piano con pinna in orizzontale e massa in verticale, disegnato con la stessa scala sui due assi; un segmento A–B lungo 50 e un segmento A–C lungo 16. Descrizione: «Con i numeri così come sono, C è tre volte più vicino di B: 50 grammi contano più di 16 millimetri.»
> **Passo 2:** gli assi si trasformano: ogni colonna viene divisa per la sua deviazione standard (14 mm e 800 g). I punti si spostano. Descrizione: «Portiamo le due colonne sulla stessa scala.»
> **Passo 3:** i segmenti ricalcolati: A–B = 0,36, A–C = 1,14. Descrizione: «Ora il più vicino è B, l'altro Adelia: 16 mm di pinna sono una differenza grande, 50 g di massa no.»

Lo ***scaling*** riporta tutte le colonne numeriche su una scala comune. Si fa in due modi.

> **[MATEMATICA]** *Le due formule dello scaling*
> **Normalizzazione** (*min-max*): porta ogni valore tra 0 e 1.
> x′ = (x − min) / (max − min)
> Pinna di 181 mm: (181 − 172) / (231 − 172) = 9/59 ≈ 0,15.
> **Standardizzazione**: dice a quante deviazioni standard dalla media sta il valore. La colonna trasformata ha media 0 e deviazione standard 1.
> z = (x − μ) / σ
> Massa di 3750 g: (3750 − 4202) / 800 ≈ −0,56, cioè poco più di mezza deviazione standard sotto la media.

**La normalizzazione dipende dal minimo e dal massimo, quindi un solo *outlier* schiaccia tutti gli altri valori vicino a 0**: per questo gli *outlier* si sistemano prima dello scaling. La standardizzazione ne risente meno ed è la scelta più comune.

#### 7. Categorie

L'isola è un nome, ma l'algoritmo calcola solo su numeri.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Nella tabella delle case la città si codifica così: Milano = 1, Roma = 2, Napoli = 3. Va bene?»
> **Risposta:** no: così si inventano un ordine e una distanza che non esistono. Per l'algoritmo Napoli vale «il triplo» di Milano, e Roma sta «a metà» tra le altre due.

Per una categoria nominale si usa la codifica ***one-hot***: **una colonna nuova per ogni categoria, con 1 nella colonna della categoria giusta e 0 nelle altre**.

> **[SCHEMA F2.7.2]** *La codifica one-hot*
> A sinistra una colonna «isola» con quattro righe: Torgersen, Biscoe, Dream, Biscoe. Una freccia porta a destra a tre colonne «isola_Biscoe», «isola_Dream», «isola_Torgersen» con le righe 0 0 1 / 1 0 0 / 0 1 0 / 1 0 0; in ogni riga l'unico 1 è evidenziato.

Per una categoria ordinale (basso, medio, alto) i numeri 1, 2, 3 vanno bene, perché l'ordine esiste davvero. La codifica *one-hot* ha un costo: **con molte categorie nascono molte colonne nuove**, e una colonna con cento categorie diventa cento colonne.

#### 8. Caratteristiche inutili

Alcune colonne non aiutano il modello e si tolgono subito: gli **identificativi**, come il numero della riga o il codice di un cliente, che sono diversi per ogni esempio e non dicono niente sui casi nuovi; le colonne con **lo stesso valore in tutte le righe**, che non distinguono nessun esempio; le **copie di un'altra colonna**, come la massa in grammi e la stessa massa in chili. Il rischio è **togliere una colonna che sembrava inutile e invece serviva**: come si scelgono le caratteristiche davvero utili si vede nel capitolo 9.

#### Esplorare di nuovo

Ogni rimedio cambia la tabella e può creare problemi nuovi: imputare la mediana a molte celle crea un picco nell'istogramma, togliere righe può sbilanciare le categorie. Per questo, dopo aver sistemato, **si esplora di nuovo**.

> **[SCHEMA F2.7.4]** *Esplorare, sistemare, esplorare di nuovo*
> Schema in una riga: esplorare (si trovano i problemi), sistemare (si applica il rimedio), esplorare di nuovo (il rimedio ha funzionato? ne ha creati altri?).

> **[RICORDA]**
> - Un **dataset** è una tabella: ogni riga un **esempio**, ogni colonna una **caratteristica**; l'**etichetta** è la colonna da predire e la sceglie il problema.
> - I dati sono **numerici** o **categorici**; testi, immagini e suoni vanno prima trasformati in numeri.
> - Raccogliere dati costa poco, **etichettarli** costa molto, perché l'etichetta di solito la mette una persona.
> - Media o mediana per il centro, **deviazione standard** per la dispersione, **correlazione** per il legame tra due colonne, che non è un rapporto di causa.
> - I dati sono di buona qualità quando sono **adatti allo scopo**. Un modello impara anche i loro problemi: valori mancanti, rumore, *outlier*, duplicati, incoerenze, dati sbilanciati e **bias di campionamento**, il più insidioso perché riguarda i dati che mancano.
> - Prima di costruire un modello si fa l'**analisi esplorativa** in sei fasi: contesto, domanda e struttura, qualità dei dati, analisi univariata, analisi bivariata e multivariata, prime decisioni sulla preparazione (attenti al ***data leakage***), sintesi. I numeri riassuntivi nascondono la forma dei dati: si disegna sempre un **grafico**.
> - Ciò che si scopre esplorando è un'**ipotesi da verificare**, non una prova.
> - Ogni problema ha un **rimedio che dipende dalla sua causa**; poi si portano le colonne sulla stessa scala (***scaling***), si trasformano le categorie in numeri (***one-hot***) e **si esplora di nuovo**.
