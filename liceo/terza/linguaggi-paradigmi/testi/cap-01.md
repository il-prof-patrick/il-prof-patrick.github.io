## 1. I linguaggi di programmazione

*Perché esistono tanti linguaggi di programmazione, in che cosa si distinguono (livello, modo di esecuzione, tipi, scopo) e come si sceglie quello adatto a un problema.*

### 1.1 Di che cosa parliamo

In Prima abbiamo visto che, per risolvere un problema, si scrive un **algoritmo** e che un **programma** è un algoritmo scritto in un linguaggio che il computer può eseguire. Resta una domanda: quale linguaggio?

Il problema è questo. **La macchina sa eseguire solo istruzioni elementari**: sommare due numeri, spostare un dato da un punto della memoria a un altro, confrontare due valori. **Noi ragioniamo per problemi**: «ordina questa lista», «trova il percorso più breve». Tra i due livelli servono dei traduttori, e i linguaggi di programmazione stanno proprio in mezzo.

> **[SCHEMA F1.1.1]** *Dal problema alla macchina*
> **Fa capire:** che il linguaggio di programmazione è il passaggio che porta da un problema ragionato dalle persone alle istruzioni elementari della macchina.
> Schema in una riga: Problema (ordina questa lista) → Algoritmo (i passi da fare) → Programma (scritto in un linguaggio) → Istruzioni macchina (sommare, spostare, confrontare). Sulle frecce: si descrive, si scrive, si traduce.

> **[CONCETTO]** *Linguaggio di programmazione*
> Un **linguaggio di programmazione** è **un linguaggio formale, con sintassi e semantica stabilite in modo esplicito, i cui enunciati descrivono un algoritmo in una forma che un computer può eseguire, direttamente o dopo una traduzione**.
>
> In altre parole: è il modo preciso in cui scriviamo ciò che il computer deve fare, abbastanza vicino al nostro modo di ragionare da poterlo leggere e abbastanza rigoroso da poter essere eseguito.

Esistono centinaia di linguaggi perché **nessuno è il migliore per ogni lavoro**. Ognuno nasce per uno scopo (gestire dati, costruire pagine web, controllare un microcontrollore, fare calcolo scientifico) e sceglie che cosa nascondere al programmatore e che cosa lasciargli controllare. Un programmatore non cerca «il linguaggio più bello» ma **quello adatto al problema**: per riuscirci deve sapere in che cosa i linguaggi si differenziano.

C'è anche una ragione pratica per studiarlo: **chi capisce come sono fatti i linguaggi impara il successivo molto più in fretta**. Un esempio. Uno *script* Python funziona su Windows, Mac e Linux purché sul computer ci sia l'**interprete** Python, mentre un programma eseguibile per Windows non parte su un Mac. Perché? Lo scopriremo nel 1.4. Le differenze tra linguaggi non sono dettagli da specialisti: decidono dove un programma gira, quanto è veloce e che errori si possono fare.

Il modulo ha tre tappe:
- **capitolo 1**: come si classificano i linguaggi, per livello, per modo di esecuzione, per tipi e per scopo;
- **capitolo 2**: come funziona Python, il linguaggio che useremo;
- **capitolo 3**: i **paradigmi**, cioè i diversi modi di pensare e organizzare un programma.

Cominciamo dal gradino più basso, il linguaggio che la macchina capisce davvero.

### 1.2 Linguaggio macchina e assembly

Ogni **CPU** (*Central Processing Unit*, il processore) è costruita per eseguire un insieme preciso di istruzioni, chiamato **ISA** (*Instruction Set Architecture*, «architettura del set di istruzioni»).

> **[CONCETTO]** *Linguaggio macchina*
> Il **linguaggio macchina** è **il linguaggio formato dalle istruzioni dell'ISA di una CPU, codificate in sequenze di bit, che quella CPU esegue direttamente**.
>
> In altre parole: è l'unico linguaggio che il processore capisce senza traduzioni, ed è fatto solo di 0 e 1.

Lo abbiamo incontrato in Prima, parlando dell'architettura di von Neumann: la CPU ripete il ciclo *fetch–execute*, cioè preleva un'istruzione dalla memoria e la esegue. Qui ci interessa un fatto: **CPU diverse hanno linguaggi macchina diversi**. Quello dei PC (famiglia *x86*) non è quello dei telefoni (famiglia *ARM*).

Scrivere direttamente in binario è però impraticabile. Per questo si usa l'**assembly**.

> **[CONCETTO]** *Assembly*
> L'**assembly** è **un linguaggio che rappresenta ogni istruzione macchina con un nome leggibile, il *mnemonico*, e i suoi dati con nomi di registri o di valori**. Un programma chiamato **assemblatore** lo traduce in linguaggio macchina.
>
> In altre parole: è il linguaggio macchina scritto con parole al posto dei bit, una riga per ogni istruzione.

Un'istruzione è formata da un **codice operativo** (*opcode*, che cosa fare) e dagli **operandi** (su che cosa farlo).

> **[SCHEMA F1.2.1]** *La stessa somma in tre forme*
> **Fa capire:** che dallo stesso calcolo si può scendere di livello fino ai bit, e che ogni forma dice la stessa cosa con più o meno dettagli.
> Righe una sotto l'altra con una freccia «più vicino alla macchina». Python (alto livello): `z = x + y`. Assembly RISC-V: `add x5, x6, x7` (somma i registri x6 e x7 e metti il risultato in x5). Linguaggio macchina RISC-V, 32 bit: `0000000 00111 00110 000 00101 0110011`, con i campi nominati (funct7, rs2, rs1, funct3, rd, opcode). Per contrasto, la stessa operazione su x86: `add eax, ebx`, in macchina `01 D8`. Le righe vanno lette come equivalenza di significato, non come traduzione reale di quella riga Python.

La stessa somma, vista dall'alto verso il basso, perde le parole e acquista i dettagli: in Python basta dire *che cosa* si vuole, in assembly si dice *quali registri* usare, in linguaggio macchina resta solo la codifica in bit. E su un'altra CPU, la stessa operazione ha un'altra codifica.

> **[SCHEMA F1.2.2]** *Dentro l'istruzione di 32 bit*
> **Fa capire:** che un'istruzione in linguaggio macchina è una sequenza di bit divisa in campi, e che tre campi indicano i registri.
> La parola di 32 bit di `add x5, x6, x7` in RISC-V divisa nei sei campi funct7, rs2, rs1, funct3, rd, opcode, con i bit di ciascuno; i campi dei tre registri evidenziati (rs2 = x7, rs1 = x6, rd = x5).

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Un programma in linguaggio macchina scritto per un PC può girare anche sul telefono?»
> **Risposta:** no, di norma. PC e telefono hanno CPU con ISA diverse (per esempio x86 e ARM): le stesse sequenze di bit significano istruzioni diverse o non significano nulla. Per questo i programmi vanno ricompilati o riscritti per ogni famiglia di CPU.

Il linguaggio macchina e l'assembly sono vicinissimi alla macchina. Quasi tutti gli altri linguaggi cercano invece di avvicinarsi alle persone: si classificano dal **livello**.

### 1.3 Classificazione per livello

> **[CONCETTO]** *Livello di un linguaggio*
> Il **livello** di un linguaggio di programmazione è **il grado di astrazione rispetto all'hardware, cioè quanto il linguaggio nasconde i dettagli della macchina (registri, indirizzi di memoria, istruzioni della CPU)**. Un linguaggio di **alto livello** è vicino al modo di ragionare delle persone; uno di **basso livello** è vicino alla macchina e dà più controllo sull'hardware.
>
> In altre parole: alto livello vuol dire scrivere *che cosa* si vuole ottenere, basso livello vuol dire scrivere *come* lo fa la macchina.

I livelli, dal più basso al più alto, si chiamano anche **generazioni** (*1GL*, *2GL*…). Il **linguaggio macchina** è di prima generazione e l'**assembly** di seconda. I linguaggi **di alto livello** come C, Java e Python sono di terza generazione. I linguaggi **di altissimo livello**, come SQL, sono di quarta: si descrive il risultato voluto e non i passi per ottenerlo. Alla quinta stanno i linguaggi che si basano su vincoli e logica. Il **C** è un caso particolare: ha costrutti di alto livello ma permette di accedere direttamente alla memoria, per questo lo si dice **di livello medio**.

> **[SCHEMA F1.3.1]** *La scala dei livelli*
> **Fa capire:** dove si colloca ogni linguaggio rispetto alla macchina, e che salendo si guadagna in leggibilità e si perde in controllo.
> Scala verticale, dal basso: macchina (1GL), assembly (2GL), medio (C), alto (Python, Java: 3GL), altissimo (SQL: 4GL). A sinistra una freccia «più vicino alle persone» verso l'alto e «più vicino alla macchina» verso il basso.

Salire di livello ha un prezzo e un vantaggio, che si leggono nella tabella.

| | Basso livello (assembly, C) | Alto livello (Python, Java) |
| --- | --- | --- |
| **Astrazione** | poca: si gestiscono registri, memoria, indirizzi | molta: la macchina è nascosta |
| **Portabilità** | scarsa: legato alla CPU (assembly) o da ricompilare (C) | buona: lo stesso programma su macchine diverse |
| **Leggibilità** | bassa | alta |
| **Controllo dell'hardware** | massimo | limitato |
| **Quanto codice serve** | molto | poco |

Allora perché non si scrive tutto in assembly? Perché per la maggior parte dei programmi **il tempo del programmatore costa più del tempo della macchina**: si rinuncia a un po' di controllo per scrivere meno codice, con meno errori e leggibile da altri.

> **[IMMAGINE DA CERCARE]** *Grafico dei linguaggi più usati, indice TIOBE di novembre 2026*
> Barre orizzontali con i primi linguaggi, con data e fonte sotto. I valori vanno copiati da tiobe.com al momento di costruire la figura (secondo una sintesi dell'indice di novembre 2026, in testa ci sono Python, C, Java e C++, ma i valori vanno controllati sul sito). Serve a mostrare che la maggior parte dei linguaggi più usati è di alto livello e che il C, di livello medio, è ancora ai primissimi posti. L'indice misura la popolarità dei linguaggi nelle ricerche, non quanto siano buoni. Fonte: https://www.tiobe.com/tiobe-index/

Un linguaggio di alto livello deve però essere **tradotto**, perché la CPU capisce solo il linguaggio macchina: e ci sono due strategie per farlo.

### 1.4 Compilatore e interprete

> **[CONCETTO]** *Compilatore e interprete*
> Un **compilatore** è **un programma che traduce l'intero codice sorgente in un file eseguibile, prima dell'esecuzione**. Un **interprete** è **un programma che legge il codice sorgente ed esegue le istruzioni una alla volta, traducendole mentre le esegue**.
>
> In altre parole: il compilatore traduce tutto una volta sola e consegna un programma che gira da solo; l'interprete non produce nessun file eseguibile ed è lui stesso a far girare il programma, ogni volta.

Il testo scritto dal programmatore si chiama **codice sorgente**; il risultato della traduzione, **codice oggetto** o **eseguibile**. Il primo traduttore della storia è l'assemblatore del 1.2, che traduce da assembly a linguaggio macchina.

> **[ANIMAZIONE F1.4.1]** *Lo stesso programma, compilato e interpretato*
> **Fa capire:** che il compilatore trova gli errori prima di far partire il programma e produce un eseguibile indipendente, mentre l'interprete esegue subito ma scopre l'errore solo quando ci arriva.
> **Scena iniziale (passo 0):** in alto il programma di cinque righe numerate: `1 stampa "Inizio"`, `2 a = 2 + 3`, `3 stampa a`, `4 stampa b`, `5 stampa "Fine"`. Sotto, due corsie affiancate, «Compilatore» a sinistra e «Interprete» a destra, ciascuna con uno spazio «Output» vuoto. Descrizione: «Lo stesso programma, eseguito in due modi. Nella riga 4 c'è un errore: la variabile b non esiste.»
> **Passo 1:** nella corsia del compilatore si evidenziano tutte e cinque le righe insieme. Descrizione: «Il compilatore legge tutto il programma prima di far partire qualsiasi cosa.»
> **Passo 2:** il compilatore segnala l'errore alla riga 4 (in rosso); l'output resta vuoto e compare «nessun eseguibile prodotto». Descrizione: «Trova l'errore: l'eseguibile non viene creato e il programma non parte nemmeno.»
> **Passo 3:** nella corsia dell'interprete si evidenzia la riga 1 e nell'output compare «Inizio». Descrizione: «L'interprete esegue subito la prima riga.»
> **Passo 4:** si evidenziano le righe 2 e 3; output «Inizio», «5». Descrizione: «Esegue le righe 2 e 3 una dopo l'altra.»
> **Passo 5:** alla riga 4 l'interprete si ferma con l'errore (in rosso); la riga 5 resta grigia. Descrizione: «Solo alla riga 4 scopre l'errore: le righe 1–3 erano già state eseguite, la riga 5 non parte.»
> **Passo 6:** il programma viene corretto (riga 4: `stampa a * 2`). A sinistra il compilatore produce `programma.exe` e l'esecuzione stampa «Inizio», «5», «10», «Fine»; a destra l'interprete stampa lo stesso. Descrizione: «Corretto, il risultato è lo stesso. Ma il file eseguibile del compilatore funziona anche senza compilatore; l'interprete deve essere presente a ogni esecuzione.»

Le due strategie hanno vantaggi opposti.

| | Compilatore | Interprete |
| --- | --- | --- |
| **Velocità di esecuzione** | alta: il programma è già in linguaggio macchina | più bassa: si traduce mentre si esegue |
| **Errori** | molti si trovano **prima** dell'esecuzione | si scoprono **quando** l'istruzione viene eseguita |
| **Portabilità** | l'eseguibile è legato a una CPU e a un sistema operativo; si ricompila il sorgente | lo stesso sorgente gira ovunque ci sia l'interprete |
| **Distribuzione** | si consegna l'eseguibile, senza sorgente né compilatore | si consegna il sorgente e serve l'interprete installato |

Questo risponde alla domanda aperta nel 1.1: lo script Python gira ovunque ci sia l'interprete, mentre l'eseguibile per Windows no. Esistono anche soluzioni miste: il sorgente viene tradotto in un codice intermedio, il **bytecode**, che una macchina virtuale esegue. È il caso di Java e di Python (il funzionamento di Python è nel capitolo 2).

> **[SCHEMA F1.4.2]** *Tre strade dal sorgente alla CPU*
> **Fa capire:** che il codice sorgente può arrivare alla CPU per tre strade: compilato (eseguibile), interpretato (riga per riga) o misto (bytecode e macchina virtuale).
> Tre corsie, ciascuna con i passaggi dal codice sorgente alla CPU: compilato (C), interpretato (uno script della shell), misto (Java, Python).

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Il C è un linguaggio compilato e Python è un linguaggio interpretato. È una proprietà del linguaggio?»
> **Risposta:** no, è una proprietà dell'**implementazione**, cioè del programma che lo esegue. Per Python esiste CPython (la versione standard), ma anche PyPy, che compila durante l'esecuzione; per il C esistono anche interpreti. Si dice «Python è interpretato» per comodità, perché l'implementazione più usata lo è.

Compilare o interpretare dice *come* si traduce. Resta da dire *che cosa* il linguaggio controlla prima di eseguire: i tipi.

### 1.5 Classificazione per tipizzazione

Ogni valore in un programma ha un **tipo** (numero intero, numero decimale, testo, vero o falso) che dice quali operazioni si possono fare su di esso.

> **[CONCETTO]** *Tipizzazione*
> La **tipizzazione** di un linguaggio è **l'insieme delle regole con cui il linguaggio assegna i tipi ai valori e controlla che le operazioni siano compatibili con essi**. Le regole si descrivono con due domande indipendenti: **quando** si controllano i tipi e **quanto severamente**.
>
> In altre parole: un linguaggio può accorgersi di un errore di tipo prima di partire o solo a metà esecuzione, e può rifiutare i tipi sbagliati oppure sistemarli da sé.

#### Statica e dinamica

In un linguaggio a **tipizzazione statica** i tipi sono controllati **prima dell'esecuzione** (in fase di compilazione) e ogni variabile ha un tipo dichiarato. In un linguaggio a **tipizzazione dinamica** i tipi sono controllati **durante l'esecuzione**, e a una variabile si possono assegnare di volta in volta valori di tipo diverso.

#### Forte e debole

In un linguaggio a **tipizzazione forte** un'operazione tra tipi incompatibili è un errore. In uno a **tipizzazione debole** il linguaggio converte i tipi da sé, a volte con risultati sorprendenti.

> **[SCHEMA F1.5.1]** *Le due domande sui tipi*
> **Fa capire:** che «statico/dinamico» e «forte/debole» sono due scelte diverse e che i linguaggi si dispongono nelle quattro combinazioni.
> Quadrato 2×2. Asse orizzontale: statica, dinamica (quando si controllano i tipi). Asse verticale: forte, debole (quanto severamente). Statica e forte: Java (`int x = "3";` non compila). Statica e debole: C (`int x = 3.7;` accetta e memorizza 3). Dinamica e forte: Python (`"3" + 5` dà errore). Dinamica e debole: JavaScript (`"3" + 5` dà `"35"`). La collocazione è una semplificazione: ogni linguaggio ha eccezioni.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Che cosa stampa `"3" + 5` in Python? E in JavaScript?»
> **Risposta:** in Python un errore (`TypeError`), in JavaScript `"35"`. Serve a far emergere l'idea di tipizzazione forte e debole prima di vedere l'animazione.

> **[ANIMAZIONE F1.5.2]** *Un testo dove serve un numero*
> **Fa capire:** che lo stesso errore (un testo dove serve un numero) viene gestito in modo diverso: bloccato prima (Java), scoperto a metà esecuzione (Python), «sistemato» in silenzio (JavaScript).
> **Scena iniziale (passo 0):** tre corsie, Java, Python e JavaScript, ciascuna con il proprio codice: Java `int x = "3";`; Python `print("Inizio")` e `x = "3"` e `print(x + 5)`; JavaScript `console.log("3" + 5)`. Descrizione: «In tutti e tre i linguaggi si prova a usare un testo, "3", dove serve un numero.»
> **Passo 1:** Java: errore di compilazione evidenziato in rosso, «il programma non parte». Descrizione: «Java controlla i tipi prima: l'errore viene bloccato prima dell'esecuzione.»
> **Passo 2:** Python: si esegue `print("Inizio")` (output «Inizio»), poi la riga `x + 5` va in errore: `TypeError: can only concatenate str (not "int") to str`. Descrizione: «Python parte ed esegue le righe prima; si ferma solo quando arriva all'operazione impossibile. Non converte da sé: è un linguaggio forte.»
> **Passo 3:** JavaScript: output `35`. Descrizione: «JavaScript converte il numero in testo e unisce i due: nessun errore, ma probabilmente non è ciò che volevi.»

Tipizzazione statica non vuol dire scrivere sempre il tipo.

> **[ESEMPIO]** *Tipi senza scriverli*
> In Java con `var x = 5;` il compilatore **deduce** (*type inference*) che `x` è un intero. Il tipo c'è ed è fisso, ma lo ha capito il compilatore.

> **[NELLA STORIA]** *TypeScript*
> Il *JavaScript* ha tipizzazione dinamica e debole: è comodo per piccoli script e scomodo nei grandi progetti, dove gli errori di tipo emergono solo a programma avviato. Il 1° ottobre 2012 Microsoft presenta *TypeScript*, progettato da Anders Hejlsberg: JavaScript con **tipi facoltativi**, controllati prima dell'esecuzione e poi tradotti in JavaScript normale. È il segno che i tipi statici servono anche dove non erano previsti.

Dopo come si traduce e come si controllano i tipi, una classificazione guarda ciò che al programmatore interessa di più: a che cosa serve il linguaggio.

### 1.6 Classificazione per scopo

Alcuni linguaggi **non sono di uso generale**: sono costruiti per un solo compito e questo li rende molto efficaci in quel compito e inutili fuori.

| Lavoro | Linguaggio | Esempio |
| --- | --- | --- |
| Descrivere la **struttura** di una pagina web | HTML | `<h1>Ciao</h1>` |
| Descrivere l'**aspetto** di una pagina | CSS | `h1 { color: teal; }` |
| **Interrogare** una base di dati | SQL | `SELECT nome FROM studenti WHERE voto > 6;` |
| **Automatizzare** operazioni del sistema operativo | linguaggio di *scripting* (shell) | `mv *.txt archivio/` |
| Fare **quasi qualsiasi cosa** (dati, web, automazione, intelligenza artificiale) | Python (uso generale) | `print(sum(range(1, 11)))` |

Un caso istruttivo è la **SQL injection**. Se un'applicazione incolla nel testo di una richiesta SQL ciò che l'utente ha scritto in un campo, un utente malintenzionato può scrivere, al posto del suo nome, pezzi di istruzione SQL: il testo diventa **codice**. Il problema nasce dal fatto che dati e istruzioni viaggiano nello stesso testo. È un buon esempio di come lo scopo di un linguaggio (SQL serve a comandare una base di dati) influisca sulla sicurezza. Chi vuole la versione a fumetti può guardare la vignetta n. 327 di *xkcd* (https://xkcd.com/327/).

> **[SCHEMA F1.6.1]** *Quando i dati diventano codice*
> **Fa capire:** come un testo scritto dall'utente in un campo, incollato in una richiesta SQL, può diventare parte dell'istruzione.
> Due riquadri con la stessa richiesta `SELECT * FROM utenti WHERE nome = '…';`: con «Anna» cerca un utente; con il testo `' OR '1'='1` la condizione diventa sempre vera e restituisce tutti gli utenti.

**Come si sceglie.** Si parte dal **dominio** (che cosa devo costruire), poi si guardano le **prestazioni** richieste, le **librerie** già disponibili e la **comunità** che aiuta. Per un'app per iPhone si usa Swift, per una pagina web interattiva JavaScript, per l'analisi di dati Python.

Per vedere insieme livello, tipi e modo di esecuzione, mettiamo alla prova tre linguaggi sullo stesso problema.

### 1.7 Lo stesso programma in C, Java e Python

Scriviamo lo stesso programma in tre linguaggi: la **somma dei numeri da 1 a n**, con n = 10, che stampa **55**.

> **[SCHEMA F1.7.1]** *Somma da 1 a n in tre linguaggi*
> **Fa capire:** che la logica (un ciclo che accumula) è identica e che cambiano la quantità di codice, i tipi e il modo di esecuzione.
> Tre blocchi di codice affiancati, già eseguiti e verificati: Python in 6 righe, C in 12, Java in 12. Sotto una riga di sintesi sul tipo di tipizzazione, sulle parentesi graffe o il rientro e sul modo di esecuzione.

| | C | Java | Python |
| --- | --- | --- | --- |
| **Tipi** | dichiarati (statici, deboli) | dichiarati (statici, forti) | non dichiarati (dinamici, forti) |
| **Blocchi** | parentesi graffe | parentesi graffe | **rientro** (indentazione) |
| **Esecuzione** | eseguibile nativo | bytecode e macchina virtuale (JVM) | bytecode e interprete CPython |

> **[RICORDA]**
> - Un **linguaggio di programmazione** è un linguaggio formale che sta tra il modo di ragionare delle persone e le istruzioni elementari della macchina; ce ne sono tanti perché ognuno è adatto a certi problemi.
> - Il **linguaggio macchina** è l'unico che la CPU esegue direttamente ed è **diverso per ogni famiglia di CPU**; l'**assembly** ne è la versione leggibile, con un nome per ogni istruzione.
> - Il **livello** misura la distanza dalla macchina: salendo si guadagna **astrazione e leggibilità**, scendendo si guadagna **controllo dell'hardware**.
> - Il **compilatore** traduce **tutto prima** e produce un eseguibile; l'**interprete** traduce **mentre esegue**. Compilato o interpretato dipende dall'**implementazione**, non dal linguaggio.
> - La **tipizzazione** si descrive con due domande: **quando** si controllano i tipi (statica o dinamica) e **quanto severamente** (forte o debole). **Python è dinamico e forte.**
> - Molti linguaggi sono **specializzati**: si sceglie in base al lavoro da fare, alle prestazioni, alle librerie e alla comunità; Python è **di uso generale**.
> - Lo **stesso algoritmo** si scrive in linguaggi diversi: cambiano quantità di codice, tipi e modo di esecuzione, non la logica.
