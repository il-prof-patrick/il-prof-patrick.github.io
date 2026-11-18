## 1. Che cos'è il machine learning e come impara

*Che cosa vuol dire, con precisione, che un programma impara, perché non bastano le regole scritte a mano e i tre modi in cui una macchina impara.*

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

> **[SCHEMA F1.1.1]** *I tre pezzi della definizione*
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

> **[ANIMAZIONE F1.2.1]** *Chi scrive le regole?*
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

> **[WIDGET F1.3.1]** *Regole o machine learning?*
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

> **[ANIMAZIONE F1.5.1]** *Il confine di decisione*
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

> **[ANIMAZIONE F1.5.2]** *La retta di regressione*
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

> **[ANIMAZIONE F1.6.1]** *Gruppi senza etichette*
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

> **[ANIMAZIONE F1.7.1]** *Il ciclo agente–ambiente*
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

> **[SCHEMA F1.8.1]** *Due domande per scegliere*
> Albero di decisione dall'alto verso il basso. Prima domanda: «Gli esempi hanno la risposta giusta?». Ramo «sì» → «Apprendimento supervisionato», che si divide ancora con la domanda «La risposta è una categoria o un numero?» → «classificazione» / «regressione». Ramo «no» → seconda domanda: «C'è un agente che agisce e riceve ricompense?». Ramo «sì» → «Apprendimento per rinforzo». Ramo «no» → «Apprendimento non supervisionato». Sotto ogni foglia un esempio: filtro antispam · prezzo di una casa · robot nel labirinto · gruppi di ascoltatori.

| Tipo | Che cosa riceve | Che cosa produce | Dove lo incontri |
| --- | --- | --- | --- |
| supervisionato, classificazione | esempi con etichetta a categorie | la categoria di un caso nuovo | filtro antispam, sblocco con il volto |
| supervisionato, regressione | esempi con etichetta numerica | un numero per un caso nuovo | tempo di arrivo sul navigatore, prezzo stimato di un'auto usata |
| non supervisionato | esempi senza etichetta | gruppi di esempi simili | album di foto per persona, gruppi di clienti |
| per rinforzo | ricompense dopo le azioni | una strategia di azione | programmi che giocano, robot che imparano a camminare |

> **[WIDGET F1.8.2]** *Che tipo di apprendimento è?*
> Otto carte, una alla volta, con quattro pulsanti: «Classificazione», «Regressione», «Non supervisionato», «Per rinforzo». Dopo la scelta compare la risposta con le due domande dello schema applicate al caso. Carte: riconoscere se una radiografia mostra una frattura (classificazione) · stimare tra quanti minuti arriva l'autobus (regressione) · dividere gli articoli di un giornale per argomento, senza un elenco di argomenti (non supervisionato) · un programma che impara a giocare a un videogioco guardando solo il punteggio (rinforzo) · prevedere quanta energia produrrà domani un pannello solare (regressione) · riconoscere chi parla da un messaggio vocale (classificazione) · trovare i pagamenti che non somigliano a nessun altro (non supervisionato) · un braccio robotico che impara ad afferrare oggetti provando (rinforzo).

### 1.9 La pipeline del machine learning

Un modello non si ottiene in un colpo solo. Dai dati al modello in uso si passa per una serie di fasi, sempre nello stesso ordine. Quelle che seguono sono le fasi dell'apprendimento supervisionato, il più usato.

> **[CONCETTO]** *Pipeline*
> Una ***pipeline*** di machine learning è **la sequenza ordinata delle fasi che portano dai dati grezzi a un modello in uso, nella quale il risultato di ogni fase è l'ingresso della successiva**.
>
> In altre parole: è una catena di montaggio. A un capo entrano i dati così come sono stati raccolti, all'altro esce un modello che risponde sui casi nuovi.

> **[DISEGNO F1.9.1]** *Le sei fasi della pipeline* · da guardare nei dettagli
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
