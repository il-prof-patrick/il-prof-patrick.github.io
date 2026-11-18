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

Prima di addestrare un modello, un dataset si esplora. Questa fase si chiama **analisi esplorativa dei dati** (*exploratory data analysis*, EDA) e serve a conoscere i dati prima di usarli: quanti esempi e quali caratteristiche ci sono, di che tipo sono, quali valori mancano o sembrano sbagliati, come sono distribuiti i valori di ogni colonna, quali colonne sono legate tra loro.

Saltarla è un errore, perché **un difetto non visto nei dati diventa un difetto del modello** (2.6), e ciò che si scopre qui guida la preparazione dei dati (2.7) e la scelta dell'algoritmo.

Esplorare, però, non significa leggere 344 valori per colonna: una colonna così non si legge a occhio. È qui che aiuta la **statistica descrittiva**: riassume la colonna in pochi numeri, che rispondono a tre domande: dove sta il centro, quanto sono sparsi i valori, se due colonne sono legate.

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

### 2.5 Guardare i dati

Media, deviazione standard e correlazione riassumono, e riassumendo nascondono. **Prima di calcolare, i dati si guardano.**

> **[NELLA STORIA]** *Il quartetto di Anscombe*
> Nel 1973 lo statistico inglese Francis Anscombe costruì quattro piccoli dataset di undici punti ciascuno. Tutti e quattro hanno **la stessa media, la stessa varianza e la stessa correlazione** (r = 0,82). Disegnati, sono quattro figure che non si somigliano. Li pubblicò per convincere i colleghi che un grafico va fatto sempre, prima di qualsiasi calcolo.
> **[IMMAGINE DA CERCARE]** ritratto di Francis Anscombe (1918–2001) · di riconoscimento

> **[SCHEMA F2.5.1]** *Stessi numeri, quattro storie*
> Quattro piani cartesiani affiancati con i dati originali di Anscombe, ognuno con la stessa retta y = 3 + 0,5x: (1) una nuvola allungata attorno alla retta; (2) un arco di parabola; (3) dieci punti perfettamente allineati e uno molto più in alto; (4) dieci punti in colonna sopra lo stesso x e uno solo lontano a destra. Sotto ciascuno, identici: «media di x 9 · media di y 7,5 · r = 0,82».

Tre grafici bastano per la maggior parte dei casi.

**Istogramma: come si distribuisce una colonna.** Si divide l'intervallo dei valori in fasce uguali e si disegna, per ogni fascia, una barra alta quanto il numero di esempi che vi cadono. La lunghezza media della pinna dei pinguini è 201 mm, ma l'istogramma mostra **due gobbe**, una attorno a 190 mm e una attorno a 215 mm, e pochi pinguini proprio a 201: **nella colonna ci sono due gruppi diversi, e la media cade nel vuoto tra i due**.

**Diagramma a dispersione: il legame tra due colonne.** È la nuvola di punti del sottocapitolo precedente (*scatter plot*). Colorare i punti secondo una categoria può rovesciare ciò che si vede.

> **[ANIMAZIONE F2.5.2]** *Il becco dei pinguini: un colore cambia tutto*
> **Fa capire:** che un legame calcolato su tutti i dati insieme può essere l'opposto di quello che vale dentro ogni gruppo.
> **Scena iniziale (passo 0):** diagramma a dispersione dei 342 pinguini, lunghezza del becco in orizzontale e altezza del becco in verticale, tutti i punti grigi. Descrizione: «Ogni punto è un pinguino. Becco più lungo vuol dire becco più alto o più basso?»
> **Passo 1:** compare una retta che scende attraverso la nuvola, con la scritta r = −0,24. Descrizione: «Su tutti i pinguini insieme il legame è negativo: becco più lungo, becco più basso.»
> **Passo 2:** i punti si colorano per specie: si vedono tre nuvole separate, due in alto e una in basso a destra. La retta resta. Descrizione: «Coloriamo per specie: le nuvole sono tre.»
> **Passo 3:** la retta grigia sbiadisce e compaiono tre rette, una per nuvola, tutte in salita, con r = 0,39 (Adelia), 0,65 (antartico), 0,64 (papua). Descrizione: «Dentro ogni specie il legame è positivo: becco più lungo, becco più alto.»
> **Passo 4:** una freccia indica la nuvola dei papua, in basso a destra, con la scritta «becco lungo ma basso». Descrizione: «Il legame negativo nasceva dal mescolare specie diverse. È il paradosso di Simpson.»

**Box plot: centro, dispersione e valori estremi in un colpo d'occhio.**

> **[MATEMATICA]** *Quartili e scarto interquartile*
> Messi i valori in ordine, i **quartili** li dividono in quattro parti con lo stesso numero di valori: sotto il primo quartile Q₁ sta un quarto dei valori, sotto il secondo (la mediana) la metà, sotto il terzo Q₃ i tre quarti. Lo **scarto interquartile** è Q₃ − Q₁: l'ampiezza della fascia che contiene la metà centrale dei valori.
> Massa dei pinguini: Q₁ = 3550 g, mediana 4050 g, Q₃ = 4750 g, scarto interquartile 1200 g.

> **[SCHEMA F2.5.3]** *Come si legge un box plot*
> In alto l'istogramma della massa dei pinguini; sotto, allineato sulla stessa scala, il box plot orizzontale della stessa colonna. Etichette con linee: bordo sinistro della scatola «Q₁ = 3550 g», linea interna «mediana = 4050 g», bordo destro «Q₃ = 4750 g», graffa sulla scatola «metà dei pinguini», estremità dei due baffi «minimo 2700 g» e «massimo 6300 g». A destra, staccato, un pallino disegnato a tratteggio con la scritta «un valore oltre i baffi si disegna come punto isolato».

### 2.6 Qualità dei dati

Un modello non sa distinguere un dato giusto da uno sbagliato: **impara tutto ciò che trova nei dati, difetti compresi**. Gli informatici lo dicono con la formula *garbage in, garbage out*: se entra spazzatura, esce spazzatura. I difetti da cercare sono sei.

| Difetto | Che cos'è | Nei pinguini |
| --- | --- | --- |
| valori mancanti | celle vuote | di 2 pinguini mancano tutte le misure, di altri 9 solo il sesso |
| rumore | piccoli errori casuali nelle misure o nelle etichette | il calibro letto con mezzo millimetro di errore |
| *outlier* | valori molto lontani da tutti gli altri | una massa digitata 37 500 g invece di 3750 g |
| duplicati | lo stesso esempio registrato più volte | un pinguino inserito due volte |
| dati sbilanciati | una categoria dell'etichetta ha molti meno esempi delle altre | 68 antartici contro 152 di Adelia |
| bias di campionamento | gli esempi raccolti non rappresentano i casi su cui il modello sarà usato | solo tre isole, solo adulti, solo tre anni |

> **[CONCETTO]** *Outlier*
> Un ***outlier*** (valore anomalo) è **un valore che si discosta dagli altri della stessa colonna molto più di quanto si discostino tra loro**. Può essere un **errore**, di misura o di trascrizione, oppure un **caso raro ma reale**.
>
> In altre parole: è il punto isolato lontano dalla nuvola. Un pinguino da 37 chili è un errore di battitura e va corretto; un pagamento da 20 000 € tra migliaia da 30 € è vero, e forse è proprio la frode che si cerca.

> **[ANIMAZIONE F2.6.1]** *Sei difetti, sei danni*
> **Fa capire:** che cosa va storto nel modello per ciascun difetto dei dati.
> **Scena iniziale (passo 0):** a sinistra la tabella dei pinguini con sei righe; a destra un diagramma a dispersione pinna–massa con i punti di due specie in due colori e una retta che le separa bene. Descrizione: «Dati puliti: la retta separa le due specie.»
> **Passo 1 – valori mancanti:** in due righe della tabella alcune celle diventano vuote (tratteggiate); nel diagramma i punti corrispondenti spariscono. Descrizione: «Una cella vuota non si può disegnare né calcolare: quell'esempio è perso, oppure va riempito.»
> **Passo 2 – rumore:** tutti i punti tremano e si spostano di poco; alcuni finiscono dal lato sbagliato della retta. Descrizione: «Piccoli errori di misura confondono il confine tra le specie.»
> **Passo 3 – outlier:** in una riga la massa diventa 37 500; il diagramma si rimpicciolisce per farci stare un punto altissimo e tutti gli altri si schiacciano in basso. Descrizione: «Un solo valore sbagliato cambia la scala di tutto il resto.»
> **Passo 4 – duplicati:** una riga si copia tre volte; nel diagramma quel punto si ingrossa e la retta ruota verso di lui. Descrizione: «Un esempio ripetuto conta più degli altri senza motivo.»
> **Passo 5 – dati sbilanciati:** i punti di una specie si riducono a tre; la retta scivola fino a lasciarli tutti dalla parte dell'altra specie. Descrizione: «Con pochi esempi di una specie, al modello conviene ignorarla.»
> **Passo 6 – bias di campionamento:** attorno ai punti compare un recinto con la scritta «isola Dream»; fuori dal recinto appaiono punti grigi di un'altra isola, mescolati rispetto alla retta. Descrizione: «Il modello ha visto una sola isola: sulle altre la sua retta non vale.»

Il bias di campionamento è il difetto più difficile da vedere, perché **riguarda i dati che mancano, non quelli che ci sono**.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «1943. Gli aerei che rientrano dalle missioni hanno i fori dei proiettili soprattutto su ali e coda, quasi mai sui motori. Avete poca corazza: dove la mettete?»
> **Risposta:** sui motori. Gli aerei esaminati sono solo quelli tornati: i fori su ali e coda mostrano dove un aereo può essere colpito e rientrare lo stesso. Quelli colpiti ai motori non sono tornati, quindi nei dati non ci sono.

> **[NELLA STORIA]** *Abraham Wald e gli aerei che non tornano*
> La risposta è del matematico Abraham Wald (1902–1950), che nel 1943 lavorava per lo *Statistical Research Group* della Columbia University, a New York. I militari volevano rinforzare le zone più colpite; Wald fece notare che **il campione conteneva solo i sopravvissuti**. Questo caso di bias di campionamento si chiama *bias del sopravvissuto*.
> **[FOTO]** *Abraham Wald* · di riconoscimento
> ![Abraham Wald](https://upload.wikimedia.org/wikipedia/commons/8/85/Abraham_Wald.jpg)
> Fonte: commons:Abraham Wald.jpg
> **[FOTO]** *I fori sugli aerei rientrati* · da guardare nei dettagli
> Didascalia: i punti rossi sono i fori sugli aerei tornati alla base. Le zone senza punti (motori, cabina) sono quelle in cui un colpo non lasciava tornare. Il disegno è una ricostruzione, non i dati originali.
> ![I fori sugli aerei rientrati](https://upload.wikimedia.org/wikipedia/commons/b/b2/Survivorship-bias.svg)
> Fonte: commons:Survivorship-bias.svg

> **[CONCETTO]** *Bias di campionamento*
> Il **bias di campionamento** è **l'errore sistematico che nasce quando gli esempi raccolti non rappresentano l'insieme dei casi** a cui il modello sarà applicato, perché alcuni tipi di casi avevano meno probabilità di entrare nella raccolta.
>
> In altre parole: il modello impara bene il mondo che ha visto, ma quel mondo è solo una parte di quello vero.

> **[ERRORE TIPICO]**
> ✗ «Più dati ho, meglio è: anche se sono sporchi, il numero compensa.»
> ✓ Il numero compensa solo il rumore, che è casuale e in media si annulla. **Un bias di campionamento resta identico con cento esempi o con un milione**: esaminare diecimila aerei rientrati invece di cento non fa comparire quelli abbattuti.

### 2.7 Preparazione

La **preparazione** (*preprocessing*) trasforma la tabella raccolta in una tabella che l'algoritmo può usare. Ha tre passi: pulire, portare i numeri sulla stessa scala, trasformare le categorie in numeri.

**Pulizia.** Si eliminano i duplicati e si correggono gli *outlier* che sono errori. Per i valori mancanti le strade sono due:

- **eliminare** le righe incomplete: è semplice, ma si perdono esempi (i pinguini completi sono 333 su 344);
- **imputare**, cioè **riempire la cella vuota con un valore plausibile**: la mediana della colonna per un dato numerico, la categoria più frequente per un dato categorico.

**Scaling.** La massa dei pinguini va da 2700 a 6300 g, la pinna da 172 a 231 mm. Molti algoritmi confrontano gli esempi calcolando una distanza, e in una distanza **la colonna con i numeri più grandi pesa di più solo perché i suoi numeri sono più grandi**.

> **[ANIMAZIONE F2.7.1]** *Chi è il vicino più simile?*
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

**La normalizzazione dipende dal minimo e dal massimo, quindi un solo *outlier* schiaccia tutti gli altri valori vicino a 0**; la standardizzazione ne risente meno ed è la scelta più comune.

**Codifica delle categorie.** L'isola è un nome, ma l'algoritmo calcola solo su numeri.

> **[ERRORE TIPICO]**
> ✗ «Codifico le isole con un numero: Biscoe = 1, Dream = 2, Torgersen = 3.»
> ✓ Così si **inventa un ordine e una distanza che non esistono**: per l'algoritmo Torgersen diventa «il triplo» di Biscoe, e Dream sta «a metà» tra le altre due.

Per una categoria nominale si usa la codifica ***one-hot***: **una colonna nuova per ogni categoria, con 1 nella colonna della categoria giusta e 0 nelle altre**.

> **[SCHEMA F2.7.2]** *La codifica one-hot*
> A sinistra una colonna «isola» con quattro righe: Torgersen, Biscoe, Dream, Biscoe. Una freccia porta a destra a tre colonne «isola_Biscoe», «isola_Dream», «isola_Torgersen» con le righe 0 0 1 / 1 0 0 / 0 1 0 / 1 0 0; in ogni riga l'unico 1 è evidenziato.

Per una categoria ordinale (basso, medio, alto) i numeri 1, 2, 3 vanno bene, perché l'ordine esiste davvero.

> **[RICORDA]**
> - Un **dataset** è una tabella: ogni riga un **esempio**, ogni colonna una **caratteristica**; l'**etichetta** è la colonna da predire e la sceglie il problema.
> - I dati sono **numerici** o **categorici**; testi, immagini e suoni vanno prima trasformati in numeri.
> - Raccogliere dati costa poco, **etichettarli** costa molto, perché l'etichetta di solito la mette una persona.
> - Media o mediana per il centro, **deviazione standard** per la dispersione, **correlazione** per il legame tra due colonne, che non è un rapporto di causa.
> - I numeri riassuntivi nascondono la forma dei dati: prima di calcolare si disegna un **grafico**.
> - Un modello impara anche i **difetti** dei dati; il più insidioso è il **bias di campionamento**, perché riguarda i dati che mancano.
> - Preparare i dati significa **pulirli**, portare le colonne sulla stessa scala (***scaling***) e trasformare le categorie in numeri (***one-hot***).
