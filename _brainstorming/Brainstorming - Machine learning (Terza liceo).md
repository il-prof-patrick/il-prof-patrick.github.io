# Brainstorming – Machine learning (Terza liceo)

> **Legenda** · **grassetto** = idee chiave · *corsivo* = termini inglesi · blocchi tra parentesi quadre: **[CONCETTO]** (le idee principali), **[MATEMATICA]** (riquadro «Sotto il cofano»: lo strumento matematico spiegato in breve, nel punto in cui serve la prima volta), **[FOTO]**, **[ANIMAZIONE]**, **[SCHEMA]**, **[WIDGET]**, **[ESEMPIO]**, **[NELLA STORIA]**, **[DOMANDA ALLA CLASSE]**, **[ERRORE TIPICO]**, **[RICORDA]**. Correggi scrivendo direttamente nel testo.

---

## Indice approvato (10 novembre 2026)

*Promemoria di lavoro: si cancella quando tutti i capitoli sono scritti. ◆ matematica = il sottocapitolo ha un riquadro «Sotto il cofano».*

**1. Che cos'è il machine learning e come impara** (scritto sotto)
1.1 Definizione di machine learning · 1.2 Dalle regole ai dati: il ponte con la logica · 1.3 Quando serve il machine learning e quando no · 1.4 Apprendimento supervisionato · 1.5 Differenza tra classificazione e regressione ◆ matematica · 1.6 Apprendimento non supervisionato · 1.7 Apprendimento per rinforzo · 1.8 Quale tipo di apprendimento? ◆ applicazioni · 1.9 La pipeline del machine learning

**2. I dati** (scritto sotto)

**3. Gli strumenti: Python e scikit-learn**
3.1 L'ecosistema – NumPy · pandas · matplotlib · scikit-learn · il notebook
3.2 L'interfaccia comune – *estimator* · fit · predict · transform · score
3.3 Dataset di esempio – i pinguini di Palmer · Iris e Fisher ◆ storia
3.4 Che cosa scikit-learn non fa

**4. Che cosa significa imparare**
4.1 Il modello come funzione con parametri – la retta come esempio guida ◆ matematica
4.2 Differenza tra parametri e iperparametri
4.3 La funzione di costo – errore da minimizzare ◆ matematica
4.4 La discesa del gradiente – idea intuitiva · passo (*learning rate*) · epoche ◆ matematica

**5. Valutare un modello**
5.1 Overfitting e underfitting – generalizzazione · bias e varianza
5.2 Train, validation e test – addestramento (*training*) e verifica (*testing*): le definizioni · perché non si valuta sui dati di addestramento · fuga di dati (*data leakage*)
5.3 Cross-validation
5.4 Metriche di regressione – MAE · MSE · RMSE · R² ◆ matematica
5.5 Metriche di classificazione – matrice di confusione · accuracy · precision · recall · F1 · più di due classi ◆ matematica
5.6 Il paradosso dell'accuratezza ◆ applicazioni – 99% di accuracy e modello inutile
5.7 Il modello di base (*baseline*)
5.8 Curva ROC e AUC – soglia di decisione ◆ matematica

**6. Algoritmi supervisionati: regressione**
6.1 Regressione lineare semplice e multipla – minimi quadrati (idea) · leggere i coefficienti · residui · Legendre e Gauss ◆ storia · Galton e il nome «regressione» ◆ storia ◆ matematica
6.2 Regressione polinomiale – il grado come iperparametro
6.3 Regolarizzazione – Ridge · Lasso ◆ matematica

**7. Algoritmi supervisionati: classificazione**
7.1 Regressione logistica ◆ matematica
7.2 Il percettrone – classificatore lineare · separabilità lineare · il problema dello XOR · Rosenblatt e Minsky–Papert ◆ storia ◆ matematica
7.3 k-nearest neighbors – distanza · scelta di k · perché serve lo scaling · Cover e Hart ◆ storia ◆ matematica
7.4 Alberi di decisione – indice di Gini · entropia · profondità e potatura · Quinlan ◆ storia ◆ matematica
7.5 Random forest e metodi ensemble – bagging · boosting (AdaBoost, gradient boosting) · Breiman ◆ storia ◆ matematica
7.6 Naive Bayes – probabilità condizionata · teorema di Bayes · filtri antispam ◆ applicazioni ◆ matematica
7.7 Support vector machine – margine · kernel · Vapnik ◆ storia ◆ matematica
7.8 Confronto tra gli algoritmi – quale scegliere
7.9 Interpretabilità e importanza delle caratteristiche

**8. Apprendimento non supervisionato**
8.1 Clustering con k-means – centroidi · scelta di k (metodo del gomito) ◆ matematica
8.2 Clustering gerarchico – dendrogramma
8.3 Clustering per densità – DBSCAN
8.4 Valutare un clustering – silhouette ◆ matematica
8.5 Rilevamento di anomalie ◆ applicazioni – antifrode
8.6 Sistemi di raccomandazione ◆ applicazioni – filtri collaborativi ◆ matematica

**9. Ridurre le dimensioni dei dati**
9.1 La maledizione della dimensionalità ◆ matematica
9.2 Differenza tra selezione ed estrazione delle caratteristiche
9.3 PCA – Pearson e Hotelling ◆ storia ◆ matematica
9.4 t-SNE

**10. Apprendimento per rinforzo**
10.1 Stato, politica e ricompensa cumulata ◆ matematica
10.2 Esplorazione e sfruttamento
10.3 Q-learning – tabella Q · regola di aggiornamento · Watkins ◆ storia ◆ matematica
10.4 Esempi – giochi · robot

**11. Migliorare e usare un modello**
11.1 Ottimizzare gli iperparametri – grid search · random search
11.2 Pipeline di preprocessing e modello
11.3 Salvare e riusare un modello
11.4 Il ciclo di vita di un progetto – CRISP-DM
11.5 Monitoraggio e deriva dei dati (*data drift*)
11.6 Limiti del machine learning – dati fuori dalla distribuzione · il modello non conosce le cause

**Linea del tempo**

---

## 1. Che cos'è il machine learning e come impara

*Un computer può applicare regole scritte da una persona, oppure ricavarle da solo dagli esempi. Qui si definisce con precisione che cosa vuol dire «imparare», in quanti modi una macchina lo fa e per quali fasi si passa dai dati a un modello in uso.*

### 1.1 Definizione di machine learning

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «La tastiera del telefono oggi vi suggerisce parole che un anno fa non suggeriva: il nome di un amico, un modo di dire vostro. Qualcuno ha riscritto il programma?»
> **Risposta:** no, il programma è lo stesso. Sono cambiati i suoi suggerimenti, perché tiene conto di ciò che avete scritto in quest'anno: ha imparato dall'uso.

Dire che un programma «impara» è vago. Nel 1997 l'informatico Tom Mitchell ne ha dato la definizione che si usa ancora oggi.

> **[CONCETTO]** *Machine learning*
> $⟨T, P, E⟩$
>
> $E₁ ⊂ E₂ ⟹ p(E₂) > p(E₁)$
>
> dove:
> - **T** è il **compito** (*task*): ciò che il programma deve fare;
> - **P** è la **misura di prestazione** (*performance*): il criterio che dice, con un numero, quanto bene il programma svolge T;
> - **E** è l'**esperienza** (*experience*): gli esempi o le prove su cui il programma si esercita;
> - **⟨T, P, E⟩** è la terna che descrive un **problema di apprendimento**;
> - **p(E)** è il valore che la misura P assegna al programma nel compito T dopo l'esperienza E;
> - **E₁ ⊂ E₂** dice che l'esperienza E₂ comprende tutta E₁ e qualcosa in più;
> - **⟹** si legge «allora»: il programma **impara** se, quando l'esperienza cresce, il valore della prestazione cresce.
>
> Il ***machine learning*** (apprendimento automatico) è **il settore dell'intelligenza artificiale che studia i programmi capaci di migliorare la propria prestazione attraverso l'esperienza**. Secondo la definizione di Mitchell, **un programma impara dall'esperienza E, rispetto a un compito T e a una misura di prestazione P, se la sua prestazione nel compito T, misurata da P, migliora con l'esperienza E**.
>
> In altre parole: per dire che un programma ha imparato bisogna saper indicare tre cose. Che cosa deve fare (il compito), su che cosa si esercita (l'esperienza), come si misura se sta migliorando (la prestazione). Se una delle tre manca, non si può parlare di apprendimento.
> **[FOTO]** *Tom Mitchell* · di riconoscimento
> ![Tom Mitchell](https://commons.wikimedia.org/wiki/Special:FilePath/ASSA%202025%20-%20Tom%20Mitchell%2001.jpg?width=500)
> Fonte: https://commons.wikimedia.org/wiki/File:ASSA_2025_-_Tom_Mitchell_01.jpg

> **[SCHEMA]** *I tre pezzi della definizione*
> Tre colonne con intestazione «Compito T», «Esperienza E», «Prestazione P» e tre righe, una per programma. Tastiera del telefono: «proporre la parola successiva» · «i messaggi che hai scritto» · «quante volte scegli la parola proposta». Filtro antispam: «decidere se una mail è spam» · «le mail che gli utenti hanno segnalato» · «percentuale di mail classificate bene». Programma di dama: «giocare a dama» · «le partite giocate» · «percentuale di partite vinte».

**La prestazione è un numero.** Questo distingue la definizione da un modo di dire: un programma ha imparato se quel numero, misurato dopo l'esperienza, è migliore di prima.

> **[NELLA STORIA]** *Arthur Samuel e la dama*
> Il termine *machine learning* compare nel titolo di un articolo del 1959 di Arthur Samuel (1901–1990), ingegnere dell'IBM. Samuel aveva scritto, a partire dal 1952, un programma che giocava a dama e che **migliorava giocando**: dopo qualche anno batteva regolarmente il suo autore. Nel 1962 vinse una partita contro Robert Nealey, un forte giocatore del Connecticut.
> **[FOTO]** *Arthur Samuel gioca a dama con un IBM 7090 (1959)* · di riconoscimento
> ![Arthur Samuel gioca a dama con un IBM 7090 (1959)](https://www.ibm.com/content/dam/connectedassets-adobe-cms/worldwide-content/arc/cf/ul/g/7d/e9/1959_ibm7090_as_checkers.jpg/_jcr_content/renditions/cq5dam.medium.1584.1584.jpeg)
> Fonte: https://www.ibm.com/history/early-games

### 1.2 Dalle regole ai dati: il ponte con la logica

Un **sistema a regole** è un programma in cui una persona scrive i fatti e le regole, e il computer le applica. Funziona finché le regole si riescono a scrivere tutte.

Si prenda la regola «gli uccelli volano». È falsa per i pinguini, e si corregge aggiungendo l'eccezione a mano. Ma poi ci sono gli struzzi, i kiwi, un passero con un'ala ferita. **In un sistema a regole ogni eccezione deve essere prevista e scritta da una persona**: è il **collo di bottiglia dell'acquisizione della conoscenza**, perché tutto ciò che il programma sa deve passare da qualcuno che lo scrive.

Il machine learning rovescia il procedimento: **le regole non si scrivono, si ricavano dagli esempi**.

> **[ANIMAZIONE]** *Chi scrive le regole?*
> **Fa capire:** che programmazione tradizionale e machine learning usano gli stessi tre elementi (dati, regole, risposte) ma scambiano ciò che entra e ciò che esce.
> **Scena iniziale (passo 0):** al centro una scatola «computer». Da sinistra entrano due frecce: «dati» (una scheda con la foto di un uccello) e «regole» (un foglio con «SE uccello E NON pinguino ALLORA vola», con accanto una persona che lo scrive). A destra esce «risposta» («vola»). Titolo: «Sistema a regole». Descrizione: «Una persona scrive le regole, il computer le applica ai dati.»
> **Passo 1:** il foglio delle regole si allunga: la persona aggiunge «E NON struzzo», «E NON kiwi», «E NON ferito»…, e suda. Descrizione: «Ogni eccezione è una riga in più, scritta a mano.»
> **Passo 2:** la scena si riorganizza. Il foglio delle regole esce dalla scatola verso destra; la freccia «risposte» passa a sinistra e diventa un mucchio di schede, ognuna con un uccello e la scritta «vola» o «non vola». Titolo: «Machine learning». Descrizione: «Ora nel computer entrano i dati insieme alle risposte giuste.»
> **Passo 3:** dalla scatola esce un oggetto nuovo, con la scritta «modello». La persona non scrive più: guarda. Descrizione: «Ciò che esce non è una risposta: è il modello, cioè le regole ricavate dagli esempi.»
> **Passo 4:** nel modello entra la scheda di un uccello mai visto; esce «non vola (91%)». Descrizione: «Il modello si usa poi come un programma qualsiasi, sui casi nuovi.»

Ciò che il programma ricava dagli esempi si chiama **modello** (la definizione precisa è nel 1.4). Il cambio ha un prezzo. Un sistema a regole dà **conclusioni certe** e sa **spiegarle**: basta mostrare la catena di regole applicate. Un modello dà **la risposta più probabile**, e spesso non sa dire perché.

| | Sistema a regole | Modello di machine learning |
| --- | --- | --- |
| da dove viene la conoscenza | da un esperto, che la scrive | dagli esempi |
| che cosa serve | un esperto e molto tempo | molti dati |
| risposta | certa: segue dalle regole | probabile: può essere sbagliata |
| spiegazione | la catena delle regole applicate | spesso difficile da ottenere |
| caso mai previsto | nessuna risposta, o risposta sbagliata | una risposta per somiglianza con i casi visti |

### 1.3 Quando serve il machine learning e quando no

> **[ERRORE TIPICO]**
> ✗ «Il machine learning è più moderno, quindi è sempre meglio delle regole.»
> ✓ Dove esiste una regola esatta, **la regola dà sempre la risposta giusta e il modello quasi sempre**. Nessuno vuole una calcolatrice che fa 2 + 2 = 4 «con il 98% di probabilità».

Il machine learning conviene in tre situazioni:

- **la regola esiste ma nessuno la sa scrivere**: riconoscere un volto, capire una frase detta a voce;
- **la regola cambia nel tempo**: chi manda spam cambia le parole appena un filtro le blocca;
- **i casi sono troppi e troppo personali**: quale video proporre a ciascuno di milioni di utenti.

Non conviene, o è proprio sbagliato usarlo, in altre tre:

- **la regola è nota ed esatta**: calcolare l'IVA, ordinare una rubrica, controllare che una password abbia otto caratteri. Un modello lo farebbe peggio e con più fatica;
- **i dati sono pochi**: senza esempi non c'è nulla da cui imparare;
- **serve una risposta certa o spiegabile**: il dosaggio di un farmaco che ha una formula, una decisione che per legge va motivata.

> **[WIDGET]** *Regole o machine learning?*
> Otto carte, una alla volta, ciascuna con un compito; due pulsanti «Regole scritte» e «Machine learning». Dopo la scelta compare la risposta con il perché. Carte: calcolare l'IVA di uno scontrino (regole: formula esatta) · leggere una targa in una foto (ML: nessuno sa scrivere la regola) · ordinare una rubrica in ordine alfabetico (regole) · prevedere quanti clienti avrà domani una pizzeria (ML: dipende da troppe cose insieme) · controllare che una password abbia almeno otto caratteri (regole) · capire se una recensione è positiva o negativa (ML) · verificare che un bonifico non superi il limite giornaliero (regole) · suggerire il prossimo video (ML). In fondo il punteggio.

### 1.4 Apprendimento supervisionato

Il modo di imparare più usato è quello dell'animazione del 1.2: **al programma si danno esempi che hanno già la risposta giusta**, e il programma ne ricava un modello. Prima di tutto, che cos'è con precisione un modello.

> **[CONCETTO]** *Modello*
> $D = {(x₁, y₁), (x₂, y₂), …, (xₙ, yₙ)}$
>
> $f : X → Y,  f(xᵢ) ≈ yᵢ$
>
> $ŷₙ₊₁ = f(xₙ₊₁)$
>
> dove:
> - **D** sono i **dati**: n esempi, ciascuno formato da un ingresso e dalla sua risposta giusta;
> - **xᵢ** è l'ingresso dell'esempio numero i e **yᵢ** è la sua risposta giusta;
> - **X** è l'insieme di tutti gli ingressi possibili e **Y** l'insieme di tutte le risposte possibili;
> - **f : X → Y** è il **modello**: una funzione che a ogni ingresso di X associa una risposta di Y;
> - **f(xᵢ) ≈ yᵢ** dice come si sceglie f: sugli esempi di D deve dare la risposta giusta il più spesso possibile (≈ si legge «circa uguale»);
> - **xₙ₊₁** è un ingresso nuovo, il numero n + 1: in D non c'è, perché D ne ha solo n. **ŷₙ₊₁ = f(xₙ₊₁)** è la risposta che il modello dà per xₙ₊₁ (si legge «y cappello n più 1»): il cappello distingue la risposta calcolata dal modello, che può essere sbagliata, dalla risposta giusta yₙ₊₁, che nessuno conosce.
>
> Un **modello** è **una funzione f : X → Y ricavata da un insieme di esempi D, scelta in modo da dare sugli esempi la risposta giusta il più spesso possibile, che si usa per ottenere la risposta ŷₙ₊₁ = f(xₙ₊₁) per un ingresso nuovo xₙ₊₁**.
>
> In altre parole: il modello è ciò che resta al programma dopo aver esaminato gli esempi, e che userà per rispondere sui casi nuovi.

> **[ESEMPIO]** *Il modello dell'animazione del 1.2*
> I dati sono le schede degli uccelli, ognuna con la sua risposta giusta:
>
> $D = {(passero, vola), (pinguino, non vola), (aquila, vola), …}$
>
> Gli ingressi sono uccelli e le risposte possibili sono due:
>
> $X = {uccelli},  Y = {vola, non vola}$
>
> Il modello ricavato da D dà la risposta giusta sugli esempi:
>
> $f(passero) = vola,  f(pinguino) = non vola$
>
> L'uccello dell'ultimo passo non era tra le schede: è un ingresso nuovo xₙ₊₁. Il modello calcola comunque una risposta, che nessuno aveva scritto:
>
> $ŷₙ₊₁ = f(xₙ₊₁) = non vola$

> **[CONCETTO]** *Apprendimento supervisionato*
> L'**apprendimento supervisionato** è **il tipo di apprendimento automatico in cui il modello si costruisce a partire da esempi ciascuno dei quali è accompagnato dall'uscita corretta y**, detta **etichetta** (*label*). Applicare il modello a un esempio nuovo xₙ₊₁, privo di etichetta, per ottenerne l'uscita ŷₙ₊₁ = f(xₙ₊₁) si dice **predizione**.
>
> In altre parole: è studiare su un eserciziario con le soluzioni. Si dice «supervisionato» perché qualcuno, prima, ha scritto la soluzione di ogni esercizio.

### 1.5 Differenza tra classificazione e regressione

I problemi supervisionati sono di due tipi, e **la differenza sta solo nel tipo di etichetta**.

| | Classificazione | Regressione |
| --- | --- | --- |
| l'etichetta è | una categoria, scelta in un insieme finito | un numero |
| la domanda è | «quale?» | «quanto?» |
| con gli studenti e una verifica | la verifica sarà superata o no? | che voto prenderà? |
| altri esempi | spam o non spam · quale cifra è scritta | prezzo di una casa · temperatura di domani |
| il modello produce | un confine tra le categorie | una linea che passa tra i punti |

#### Classificazione

Le categorie di una classificazione si chiamano **classi**. Se sono due la classificazione è **binaria**, se sono di più è **multiclasse**. Un esempio con dati inventati: di venti studenti si conoscono le ore di studio e le ore di sonno prima di una verifica, e si sa se l'hanno superata. Le classi sono due: «verifica superata» e «non superata». Ogni studente diventa un punto in un piano: ore di studio in orizzontale, ore di sonno in verticale, colore secondo la classe.

> **[ANIMAZIONE]** *Il confine di decisione*
> **Fa capire:** che costruire un classificatore vuol dire trovare un confine che separa le classi, e che predire vuol dire guardare da che parte del confine cade il punto nuovo.
> **Scena iniziale (passo 0):** piano cartesiano con «ore di studio» (0–8) in orizzontale e «ore di sonno» (4–10) in verticale. Venti punti: dodici verdi («verifica superata») in alto a destra, otto rossi («non superata») in basso a sinistra, con due o tre punti vicini alla zona di confine. Descrizione: «Venti studenti: ogni punto ha la sua etichetta.»
> **Passo 1:** compare una retta inclinata che prova a separare i colori ma lascia tre punti dal lato sbagliato; ruota e si sposta in due tentativi. Descrizione: «L'algoritmo cerca una retta che lasci i verdi da una parte e i rossi dall'altra.»
> **Passo 2:** la retta si ferma dove separa meglio; le due regioni si colorano di verde e rosso tenui. Un solo punto rosso resta nella regione verde. Descrizione: «Questa retta è il confine di decisione. Non è perfetta: uno studente che non ha superato la verifica resta dal lato dei promossi.»
> **Passo 3:** compare un punto grigio con un punto interrogativo (3 ore di studio, 8 di sonno), nella regione verde. Descrizione: «Uno studente nuovo, di cui non si sa l'esito.»
> **Passo 4:** il punto diventa verde. Descrizione: «Cade nella regione verde: il modello predice "verifica superata".»

Il **confine di decisione** è **la linea che divide il piano nelle regioni a cui il modello assegna classi diverse**. Qui è una retta; con altri algoritmi sarà una curva o una linea spezzata.

> **[MATEMATICA]** *La retta che divide il piano*
> Una retta di equazione y = mx + q divide il piano in due semipiani: i punti con y > mx + q stanno sopra la retta, quelli con y < mx + q stanno sotto.
> Retta y = −2x + 12 e studente (3; 8): −2·3 + 12 = 6, e 8 > 6, quindi il punto sta sopra. Studente (1; 7): −2·1 + 12 = 10, e 7 < 10, quindi sta sotto.

#### Regressione

Se degli stessi studenti si conosce il voto, la domanda diventa «che voto prenderà?» e l'etichetta è un numero. Non c'è più un confine da tracciare: il modello cerca **una linea che passi il più vicino possibile ai punti**, e su quella linea si legge il voto previsto.

> **[ANIMAZIONE]** *La retta di regressione*
> **Fa capire:** che costruire un modello di regressione vuol dire trovare la retta che passa più vicino ai punti, e che predire vuol dire leggere sulla retta il valore per un ingresso nuovo.
> **Scena iniziale (passo 0):** piano cartesiano con «ore di studio» (0–8) in orizzontale e «voto» (2–10) in verticale. Venti punti grigi, gli stessi studenti della classificazione: chi ha studiato di più tende ad avere un voto più alto, ma i punti sono sparsi. Descrizione: «Gli stessi venti studenti: ora l'etichetta di ognuno è il voto.»
> **Passo 1:** compare una retta orizzontale tratteggiata all'altezza del 7; da ogni punto parte una lineetta verticale fino alla retta. Descrizione: «L'algoritmo prova una retta. Le lineette misurano quanto ogni punto ne resta lontano: qui molte sono lunghe.»
> **Passo 2:** al posto della prima compare una retta molto ripida; le lineette cambiano, ma restano lunghe ai due estremi. Descrizione: «Seconda prova: troppo ripida. Ora sono lontani gli studenti che hanno studiato molto o poco.»
> **Passo 3:** compare la retta migliore, verde e continua; le lineette sono, nel complesso, le più corte. Descrizione: «Questa è la retta che passa più vicino ai punti: è il modello.»
> **Passo 4:** sull'asse orizzontale, a 3 ore di studio, compare un punto interrogativo. Descrizione: «Uno studente nuovo ha studiato 3 ore. Che voto prenderà?»
> **Passo 5:** da 3 ore una linea tratteggiata sale fino alla retta e poi va all'asse del voto, dove si legge 6,3. Descrizione: «Sulla retta si legge il voto previsto: 6,3.»

> **[DOMANDA ALLA CLASSE]** · scopo: applicazione
> «Stimare l'età di una persona da una foto: classificazione o regressione? E se voglio sapere solo se è maggiorenne?»
> **Risposta:** stimare l'età è regressione, perché la risposta è un numero. Decidere se è maggiorenne è classificazione, perché le risposte possibili sono due categorie. La foto è la stessa: il tipo di problema dipende dalla risposta che si chiede, non dai dati in ingresso.

### 1.6 Apprendimento non supervisionato

Le etichette costano, e spesso non ci sono. Un servizio di musica sa che cosa ascolta ogni utente, ma nessuno ha mai scritto accanto a ciascuno «che tipo di ascoltatore è».

> **[CONCETTO]** *Apprendimento non supervisionato e clustering*
> L'**apprendimento non supervisionato** è **il tipo di apprendimento automatico in cui gli esempi non hanno etichetta e l'algoritmo ne ricerca la struttura**. Il compito più comune è il ***clustering***: **suddividere gli esempi in gruppi (*cluster*) in modo che gli esempi di uno stesso gruppo siano simili tra loro e diversi da quelli degli altri gruppi**.
>
> In altre parole: è riordinare un cassetto senza che nessuno abbia detto quali categorie usare. Si mettono insieme le cose che si somigliano.

> **[ANIMAZIONE]** *Gruppi senza etichette*
> **Fa capire:** che l'algoritmo trova i gruppi ma non sa che cosa sono: il nome lo dà una persona.
> **Scena iniziale (passo 0):** piano con «ore di ascolto al giorno» in orizzontale e «canzoni diverse ascoltate in un mese» in verticale. Sessanta punti tutti grigi, che a occhio formano tre addensamenti. Descrizione: «Sessanta ascoltatori. Nessuna etichetta.»
> **Passo 1:** i punti si colorano in tre colori, uno per addensamento, e attorno a ciascun gruppo compare un contorno con la scritta «gruppo 1», «gruppo 2», «gruppo 3». Descrizione: «L'algoritmo ha trovato tre gruppi di ascoltatori simili.»
> **Passo 2:** accanto ai contorni compare una persona che guarda i tre gruppi e sostituisce le scritte: «poche canzoni, sempre le stesse», «ascolta di tutto», «ascolta poco». Descrizione: «Che cosa siano i gruppi lo decide una persona, guardandoli.»

> **[ERRORE TIPICO]**
> ✗ «Il clustering mi dice che tipo di clienti ho.»
> ✓ Il clustering dice **quali esempi stanno insieme**, non che cosa sono. I gruppi escono senza nome: darglielo, e decidere se hanno senso, tocca a una persona.

### 1.7 Apprendimento per rinforzo

Il programma di Samuel non aveva un eserciziario con le soluzioni: nessuno sa dire, per ogni posizione della dama, qual è la mossa giusta. Sapeva solo, a fine partita, se aveva vinto o perso.

> **[CONCETTO]** *Apprendimento per rinforzo*
> L'**apprendimento per rinforzo** (*reinforcement learning*) è **il tipo di apprendimento automatico in cui un agente impara quali azioni compiere in un ambiente, sulla base delle ricompense che riceve in conseguenza delle proprie azioni**:
> - l'**agente** è il programma che decide e agisce;
> - l'**ambiente** è tutto ciò con cui l'agente interagisce;
> - un'**azione** è una delle mosse che l'agente può compiere;
> - la **ricompensa** (*reward*) è il numero, positivo o negativo, con cui l'ambiente valuta l'effetto di un'azione.
>
> In altre parole: è imparare per tentativi, come si impara ad andare in bicicletta. Nessuno spiega la mossa giusta: si prova, si cade, e si ripete ciò che ha funzionato.

> **[ANIMAZIONE]** *Il ciclo agente–ambiente*
> **Fa capire:** come gira il ciclo azione → ricompensa e che il comportamento migliora ripetendo i tentativi.
> **Scena iniziale (passo 0):** un labirinto a griglia 4 × 4 visto dall'alto: un piccolo robot in basso a sinistra, una porta d'uscita in alto a destra, una buca in una casella centrale. Di fianco uno schema circolare con «agente» (il robot) e «ambiente» (il labirinto) collegati da due frecce: «azione» dall'agente all'ambiente, «ricompensa» al ritorno. Sotto, un tabellone con «tentativo 1» e il punteggio. Descrizione: «Il robot è l'agente, il labirinto è l'ambiente. Le azioni possibili sono quattro: su, giù, sinistra, destra.»
> **Passo 1:** il robot fa una mossa a caso; la freccia «azione» si illumina, poi la freccia «ricompensa» con «−1». Nella casella in cui è arrivato compare «−1», e il tabellone segna «punteggio −1». Descrizione: «Ogni passo costa −1: così conviene fare presto.»
> **Passo 2:** il robot fa un'altra mossa a caso (−1, punteggio −2) e poi cade nella buca: nella casella compare «−10» e il tabellone segna «risultato −12». Il robot torna alla partenza. Descrizione: «Nessuno gli ha detto che la buca era sbagliata: lo ha scoperto dalla ricompensa. Il primo tentativo finisce con −12.»
> **Passo 3:** tabellone «tentativo 2»: il robot evita la buca e vaga; in ogni casella in cui entra compare «−1» e il punteggio scende fino a −7; all'ottava mossa raggiunge la porta, «+10», e il tabellone segna «risultato +3». Descrizione: «Uscita trovata dopo otto mosse: sette da −1 e +10 all'uscita. Risultato: +3.»
> **Passo 4:** tabellone «tentativo 200»: il robot va dritto dalla partenza alla porta per la strada più corta, sei mosse; il punteggio scende fino a −5 e all'uscita il tabellone segna «risultato +5». Descrizione: «Dopo molti tentativi il robot sceglie le azioni che in passato hanno portato più ricompensa: sei mosse, risultato +5.»

> **[NELLA STORIA]** *Il programma che gioca contro se stesso*
> Per far accumulare esperienza al suo programma di dama, Samuel non poteva giocare migliaia di partite di persona. Lo fece allora **giocare contro una copia di se stesso**: la versione che vinceva veniva tenuta, l'altra scartata. L'idea, chiamata oggi *self-play*, è ancora alla base dei programmi che giocano meglio degli esseri umani.

### 1.8 Quale tipo di apprendimento?

Davanti a un problema, il tipo di apprendimento si riconosce con due domande.

> **[SCHEMA]** *Due domande per scegliere*
> Albero di decisione dall'alto verso il basso. Prima domanda: «Gli esempi hanno la risposta giusta?». Ramo «sì» → «Apprendimento supervisionato», che si divide ancora con la domanda «La risposta è una categoria o un numero?» → «classificazione» / «regressione». Ramo «no» → seconda domanda: «C'è un agente che agisce e riceve ricompense?». Ramo «sì» → «Apprendimento per rinforzo». Ramo «no» → «Apprendimento non supervisionato». Sotto ogni foglia un esempio: filtro antispam · prezzo di una casa · robot nel labirinto · gruppi di ascoltatori.

| Tipo | Che cosa riceve | Che cosa produce | Dove lo incontri |
| --- | --- | --- | --- |
| supervisionato, classificazione | esempi con etichetta a categorie | la categoria di un caso nuovo | filtro antispam, sblocco con il volto |
| supervisionato, regressione | esempi con etichetta numerica | un numero per un caso nuovo | tempo di arrivo sul navigatore, prezzo stimato di un'auto usata |
| non supervisionato | esempi senza etichetta | gruppi di esempi simili | album di foto per persona, gruppi di clienti |
| per rinforzo | ricompense dopo le azioni | una strategia di azione | programmi che giocano, robot che imparano a camminare |

> **[WIDGET]** *Che tipo di apprendimento è?*
> Otto carte, una alla volta, con quattro pulsanti: «Classificazione», «Regressione», «Non supervisionato», «Per rinforzo». Dopo la scelta compare la risposta con le due domande dello schema applicate al caso. Carte: riconoscere se una radiografia mostra una frattura (classificazione) · stimare tra quanti minuti arriva l'autobus (regressione) · dividere gli articoli di un giornale per argomento, senza un elenco di argomenti (non supervisionato) · un programma che impara a giocare a un videogioco guardando solo il punteggio (rinforzo) · prevedere quanta energia produrrà domani un pannello solare (regressione) · riconoscere chi parla da un messaggio vocale (classificazione) · trovare i pagamenti che non somigliano a nessun altro (non supervisionato) · un braccio robotico che impara ad afferrare oggetti provando (rinforzo).

### 1.9 La pipeline del machine learning

Un modello non si ottiene in un colpo solo. Dai dati al modello in uso si passa per una serie di fasi, sempre nello stesso ordine. Quelle che seguono sono le fasi dell'apprendimento supervisionato, il più usato.

> **[CONCETTO]** *Pipeline*
> Una ***pipeline*** di machine learning è **la sequenza ordinata delle fasi che portano dai dati grezzi a un modello in uso, nella quale il risultato di ogni fase è l'ingresso della successiva**.
>
> In altre parole: è una catena di montaggio. A un capo entrano i dati così come sono stati raccolti, all'altro esce un modello che risponde sui casi nuovi.

> **[DISEGNO]** *Le sei fasi della pipeline* · da guardare nei dettagli
> Didascalia: le sei fasi, una per scheda, nell'ordine in cui si fanno. La divisione separa gli esempi in due parti, per esempio 80% e 20%: il **training set** (blu) serve all'addestramento, il **test set** (verde) alla valutazione. Se il risultato non basta, dalla valutazione si torna alla preparazione.
> File: _brainstorming/disegni/machine-learning/pipeline.svg

1. **Dati.** Si raccolgono gli esempi, ciascuno con la sua etichetta: senza dati non c'è nulla da cui imparare (capitolo 2).
2. **Preparazione (*preprocessing*).** I dati grezzi contengono errori, valori mancanti, modi diversi di scrivere la stessa cosa: si puliscono e si portano in una forma che l'algoritmo sa leggere (2.6 e 2.7).
3. **Divisione (*split*).** Gli esempi si dividono in due parti: una più grande con cui costruire il modello (*training set*) e una più piccola, messa da parte per controllarlo (*test set*) (5.2).
4. **Addestramento (*training*).** Un algoritmo di apprendimento costruisce il modello a partire dagli esempi del *training set* (capitolo 4).
5. **Valutazione (*testing*).** Si misura la prestazione del modello sugli esempi del *test set*, che non ha mai visto: è una verifica con esercizi diversi da quelli dell'eserciziario. Se il risultato non basta, si torna alle fasi precedenti (capitolo 5).
6. **Utilizzo.** Il modello che ha superato la valutazione riceve casi nuovi, senza etichetta, e ne predice l'uscita (capitolo 11).

> **[RICORDA]**
> - Un programma **impara** se la sua **prestazione** in un **compito**, misurata con un numero, migliora con l'**esperienza**.
> - Nei sistemi a regole la conoscenza la scrive una persona; nel machine learning il **modello** la ricava dagli esempi, e dà risposte probabili e meno spiegabili.
> - Il machine learning serve quando la regola non si sa scrivere, cambia o riguarda troppi casi; **dove c'è una regola esatta, si usa la regola**.
> - Nell'apprendimento **supervisionato** ogni esempio ha la sua **etichetta**; il modello costruito su quegli esempi **predice** l'etichetta dei casi nuovi.
> - **Classificazione** se l'etichetta è una categoria, **regressione** se è un numero: dipende dalla risposta richiesta, non dai dati. Nel primo caso il modello traccia un **confine di decisione**, nel secondo una linea che passa tra i punti.
> - Nell'apprendimento **non supervisionato** non ci sono etichette: l'algoritmo trova gruppi, il significato lo dà una persona.
> - Nell'apprendimento **per rinforzo** un **agente** agisce in un **ambiente** e impara dalle **ricompense**, senza che nessuno gli indichi l'azione giusta.
> - Il tipo si riconosce da due domande: gli esempi hanno la risposta giusta? c'è un agente che riceve ricompense?
> - Una **pipeline** è la sequenza delle fasi dai dati al modello in uso: dati, preparazione, divisione, addestramento, valutazione, utilizzo.

---

## 2. I dati

*Un algoritmo di machine learning impara dagli esempi: prima di scegliere l'algoritmo bisogna capire come sono fatti i dati, quanto valgono e come si preparano.*

### 2.1 Esempi, caratteristiche (*feature*) ed etichette

Tra il 2007 e il 2009 la biologa Kristen Gorman ha misurato 344 pinguini su tre isole vicino alla stazione Palmer, in Antartide. Per ogni pinguino ha annotato la specie, l'isola, quattro misure del corpo e il sesso. Queste annotazioni, messe in una tabella, sono i **pinguini di Palmer**: la tabella che useremo in tutto il modulo.

> **[FOTO]** *Le tre specie* · di riconoscimento
> ![Le tre specie](https://allisonhorst.github.io/palmerpenguins/reference/figures/lter_penguins.png)
> Fonte: https://allisonhorst.github.io/palmerpenguins/ (illustrazione di Allison Horst)

| specie | isola | lunghezza becco (mm) | altezza becco (mm) | lunghezza pinna (mm) | massa (g) | sesso |
| --- | --- | --- | --- | --- | --- | --- |
| Adelia | Torgersen | 39,1 | 18,7 | 181 | 3750 | maschio |
| Adelia | Torgersen | 39,5 | 17,4 | 186 | 3800 | femmina |
| Adelia | Torgersen | 40,3 | 18,0 | 195 | 3250 | femmina |
| Antartico | Dream | 51,3 | 18,2 | 197 | 3750 | maschio |
| … | … | … | … | … | … | … |

Le tre specie sono il pinguino di Adelia (152 esemplari), il pinguino papua (*Gentoo*, 124) e il pigoscelide antartico (*Chinstrap*, 68).

> **[FOTO]** *Le misure del becco* · da guardare nei dettagli
> Didascalia: la lunghezza del becco si misura dalla base alla punta, l'altezza dal bordo superiore a quello inferiore. Nella tabella originale le due colonne si chiamano *bill length* e *bill depth*.
> ![Le misure del becco](https://allisonhorst.github.io/palmerpenguins/reference/figures/culmen_depth.png)
> Fonte: https://allisonhorst.github.io/palmerpenguins/ (illustrazione di Allison Horst)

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

> **[SCHEMA]** *Anatomia di un dataset*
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
- **Testo**: nel modo più semplice si conta quante volte compare ogni parola. Ogni parola del vocabolario è una colonna.
- **Suono**: è la sequenza delle misure della pressione dell'aria, prese migliaia di volte al secondo (44 100 in un CD).

> **[ANIMAZIONE]** *Un'immagine è una riga di numeri*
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
- **dataset pubblici**: raccolte già pronte, messe a disposizione per studio e ricerca. I pinguini di Palmer sono una di queste.

Raccogliere le caratteristiche oggi costa poco: una fotocamera scatta migliaia di foto al giorno. **Il costo sta nell'etichetta, perché di solito la può mettere solo una persona**: un medico che guarda la radiografia e scrive la diagnosi, un biologo che riconosce la specie. L'operazione si chiama **etichettatura** (*labeling*). Le etichette si ottengono in tre modi:

| Chi etichetta | Come | Limite |
| --- | --- | --- |
| un esperto | esamina ogni esempio | lento e costoso |
| molte persone comuni | compiti semplici distribuiti a migliaia di persone | etichette meno affidabili |
| gli utenti, usando un servizio | il pulsante «Segnala come spam» etichetta una mail | si etichetta solo ciò che gli utenti notano |

> **[ESEMPIO]** *Hai etichettato dati anche tu*
> Quando un sito chiede di selezionare tutte le immagini con un semaforo, controlla che tu sia una persona e intanto **raccoglie etichette**. Il sistema si chiama reCAPTCHA: è nato nel 2007 all'università Carnegie Mellon e dal 2009 è di Google. Le risposte degli utenti sono servite prima a trascrivere le parole di libri e giornali digitalizzati, poi a etichettare immagini di strade.
> **[IMMAGINE DA CERCARE]** schermata di un reCAPTCHA con la griglia 3 × 3 di foto di strada e la richiesta «Seleziona tutte le immagini con semafori» · da guardare nei dettagli. Didascalia: ogni casella selezionata è un'etichetta «semaforo sì / semaforo no».

### 2.4 Statistica descrittiva essenziale

Una colonna con 344 valori non si legge a occhio. La **statistica descrittiva** la riassume in pochi numeri, che rispondono a tre domande: dove sta il centro, quanto sono sparsi i valori, se due colonne sono legate.

> **[MATEMATICA]** *Il simbolo Σ*
> La lettera greca Σ (sigma maiuscola) significa «somma di tutti». Σxᵢ si legge «somma degli x con i»: x₁ + x₂ + … + xₙ. La media di n valori si scrive μ = (1/n)·Σxᵢ.

**Il centro.**

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Dieci persone in una stanza guadagnano 1500 € al mese. Entra un miliardario che ne guadagna un milione. Lo stipendio tipico della stanza è cambiato?»
> **Risposta:** no: dieci persone su undici guadagnano ancora 1500 €. La media però è salita a circa 92 000 €, una cifra che non descrive nessuno dei presenti. La mediana è rimasta 1500 €.

La **media** è la somma dei valori divisa per il loro numero. La **mediana** è il valore che sta a metà quando i valori sono messi in ordine. **Un solo valore molto lontano dagli altri sposta la media ma non la mediana**: per questo, quando i dati hanno valori estremi, il centro si descrive con la mediana.

> **[WIDGET]** *Media e mediana*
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

> **[WIDGET]** *Quanto vale r?*
> Una nuvola di 60 punti in un piano cartesiano e un cursore «r» da −1 a +1. Muovendo il cursore la nuvola cambia forma: una retta che sale a +1, una nuvola rotonda a 0, una retta che scende a −1. Sotto, il valore di r. Pulsante «Pinguini»: mostra la nuvola vera pinna–massa con r = 0,87.

> **[ERRORE TIPICO]**
> ✗ «Nei mesi in cui si vendono più gelati ci sono più annegamenti: i gelati fanno annegare.»
> ✓ **La correlazione dice che due colonne variano insieme, non che una causa l'altra.** Qui entrambe dipendono da una terza cosa che nei dati non c'è: il caldo, che fa vendere gelati e porta le persone a fare il bagno.

### 2.5 Guardare i dati

Media, deviazione standard e correlazione riassumono, e riassumendo nascondono. **Prima di calcolare, i dati si guardano.**

> **[NELLA STORIA]** *Il quartetto di Anscombe*
> Nel 1973 lo statistico inglese Francis Anscombe costruì quattro piccoli dataset di undici punti ciascuno. Tutti e quattro hanno **la stessa media, la stessa varianza e la stessa correlazione** (r = 0,82). Disegnati, sono quattro figure che non si somigliano. Li pubblicò per convincere i colleghi che un grafico va fatto sempre, prima di qualsiasi calcolo.
> **[IMMAGINE DA CERCARE]** ritratto di Francis Anscombe (1918–2001) · di riconoscimento

> **[SCHEMA]** *Stessi numeri, quattro storie*
> Quattro piani cartesiani affiancati con i dati originali di Anscombe, ognuno con la stessa retta y = 3 + 0,5x: (1) una nuvola allungata attorno alla retta; (2) un arco di parabola; (3) dieci punti perfettamente allineati e uno molto più in alto; (4) dieci punti in colonna sopra lo stesso x e uno solo lontano a destra. Sotto ciascuno, identici: «media di x 9 · media di y 7,5 · r = 0,82».

Tre grafici bastano per la maggior parte dei casi.

**Istogramma: come si distribuisce una colonna.** Si divide l'intervallo dei valori in fasce uguali e si disegna, per ogni fascia, una barra alta quanto il numero di esempi che vi cadono. La lunghezza media della pinna dei pinguini è 201 mm, ma l'istogramma mostra **due gobbe**, una attorno a 190 mm e una attorno a 215 mm, e pochi pinguini proprio a 201: **nella colonna ci sono due gruppi diversi, e la media cade nel vuoto tra i due**.

**Diagramma a dispersione: il legame tra due colonne.** È la nuvola di punti del sottocapitolo precedente (*scatter plot*). Colorare i punti secondo una categoria può rovesciare ciò che si vede.

> **[ANIMAZIONE]** *Il becco dei pinguini: un colore cambia tutto*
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

> **[SCHEMA]** *Come si legge un box plot*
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

> **[ANIMAZIONE]** *Sei difetti, sei danni*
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

> **[ANIMAZIONE]** *Chi è il vicino più simile?*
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

> **[SCHEMA]** *La codifica one-hot*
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
