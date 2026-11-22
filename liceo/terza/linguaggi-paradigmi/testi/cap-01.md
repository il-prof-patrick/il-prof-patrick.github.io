## 1. Dal problema al programma

*Come da un problema si arriva a un programma: che cosa sono un algoritmo e un linguaggio di programmazione, che cosa capisce davvero la macchina, a che livello si scrive e come un programma di alto livello viene tradotto.*

### 1.1 Dal problema al programma

Chi programma non parte dal codice: parte da un **problema** da risolvere.

> **[CONCETTO]** *Problema*
> Un **problema** è **un obiettivo da raggiungere: ottenere un risultato in uscita** (*output*) **con determinate caratteristiche, a partire da certi dati in ingresso** (*input*).
>
> In altre parole: si sa che cosa si ha e che cosa si vuole ottenere; manca il modo per arrivarci.

Un esempio che ci accompagna per tutto il paragrafo: dato l'elenco dei voti di una classe, **trovare il voto più alto**. L'input è l'elenco dei voti, l'output è un voto, la condizione è che nessun voto dell'elenco sia maggiore di quello trovato.

Risolvere il problema vuol dire trovare un procedimento che funzioni **per qualunque elenco di voti**, non solo per quello che abbiamo davanti: un **algoritmo**.

> **[CONCETTO]** *Algoritmo*
> Un **algoritmo** è un **procedimento finito**, formato da una **sequenza ordinata di passi elementari**, che **trasforma dati in ingresso** (*input*) **in dati in uscita** (*output*) per risolvere un problema.
>
> In altre parole: è un procedimento preciso, che chiunque (una persona o una macchina) può seguire senza dover decidere niente da sé e che prima o poi finisce.

> **[ESEMPIO]** *L'algoritmo del voto più alto*
> 1. Prendi il primo voto e tienilo da parte come «il più alto finora».
> 2. Guarda uno per uno gli altri voti: se uno è maggiore di quello che tieni da parte, tieni da parte quello.
> 3. Quando i voti sono finiti, quello che tieni da parte è il voto più alto.

Questo è un **algoritmo generico**: è scritto in italiano (si potrebbe scrivere anche in *pseudocodice* o con un *diagramma di flusso*) e **non dipende da nessun linguaggio di programmazione**. Nella pratica questo passaggio spesso si salta e si scrive subito il codice; ma l'algoritmo c'è comunque, ed è la parte che resta uguale in qualunque linguaggio lo si scriva.

L'italiano, però, non basta a un computer: una frase come «tieni da parte quello» va interpretata, e la macchina non interpreta. Serve la **formalizzazione**: riscrivere l'algoritmo in un linguaggio in cui ogni istruzione ha una forma stabilita e **un solo significato**.

> **[CONCETTO]** *Linguaggio di programmazione*
> Un **linguaggio di programmazione** è **un linguaggio formale, con sintassi e semantica stabilite in modo esplicito, i cui enunciati descrivono un algoritmo in una forma che un computer può eseguire, direttamente o dopo una traduzione**.
>
> In altre parole: è il modo preciso in cui scriviamo ciò che il computer deve fare, abbastanza vicino al nostro modo di ragionare da poterlo leggere e abbastanza rigoroso da poter essere eseguito.

Un algoritmo scritto in un linguaggio di programmazione è un **programma**.

> **[ESEMPIO]** *Il programma del voto più alto*
> Lo stesso algoritmo scritto in Python: la prima riga è l'elenco dei voti (l'input), le altre seguono i tre passi di prima.

```python
voti = [6, 8, 7, 9, 5]
massimo = voti[0]
for voto in voti:
    if voto > massimo:
        massimo = voto
print(massimo)
```

Il programma, però, **non è ancora qualcosa che il computer può eseguire direttamente**. Il processore sa eseguire solo **istruzioni elementari**: sommare due numeri, spostare un dato da un punto della memoria a un altro, confrontare due valori. Una riga come `for voto in voti:` per lui non significa niente finché non viene **tradotta** in quelle istruzioni.

> **[SCHEMA F1.1.1]** *Dal problema alla macchina*
> **Fa capire:** che dal problema si arriva alle istruzioni della macchina in tre passaggi, e che il programma non è ancora l'ultimo.
> Schema in una riga: Problema (il voto più alto) → Algoritmo (i passi, in italiano) → Programma (in un linguaggio) → Istruzioni macchina (sommare, spostare, confrontare). Sulle frecce: si risolve, si formalizza, si traduce.

Esistono centinaia di linguaggi perché **nessuno è il migliore per ogni lavoro**. Ognuno nasce per uno scopo (gestire dati, costruire pagine web, controllare un microcontrollore, fare calcolo scientifico) e sceglie che cosa nascondere al programmatore e che cosa lasciargli controllare. Un programmatore non cerca «il linguaggio più bello» ma **quello adatto al problema**: per riuscirci deve sapere in che cosa i linguaggi si differenziano.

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

Il linguaggio macchina e l'assembly sono vicinissimi alla macchina. Quasi tutti gli altri linguaggi cercano invece di avvicinarsi alle persone: la loro distanza dalla macchina si misura con il **livello**.

### 1.3 I livelli dei linguaggi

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

Questo risponde alla domanda aperta nel 1.1: lo script Python gira ovunque ci sia l'interprete, mentre l'eseguibile per Windows no. Esistono anche soluzioni miste: il sorgente viene tradotto in un codice intermedio, il **bytecode**, che una macchina virtuale esegue. È il caso di Java e di Python (il funzionamento di Python è nel capitolo 4).

> **[SCHEMA F1.4.2]** *Tre strade dal sorgente alla CPU*
> **Fa capire:** che il codice sorgente può arrivare alla CPU per tre strade: compilato (eseguibile), interpretato (riga per riga) o misto (bytecode e macchina virtuale).
> Tre corsie, ciascuna con i passaggi dal codice sorgente alla CPU: compilato (C), interpretato (uno script della shell), misto (Java, Python).

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Il C è un linguaggio compilato e Python è un linguaggio interpretato. È una proprietà del linguaggio?»
> **Risposta:** no, è una proprietà dell'**implementazione**, cioè del programma che lo esegue. Per Python esiste CPython (la versione standard), ma anche PyPy, che compila durante l'esecuzione; per il C esistono anche interpreti. Si dice «Python è interpretato» per comodità, perché l'implementazione più usata lo è.

Compilatore e interprete dicono *chi* traduce e *quando*. Che cosa succede dentro la traduzione e dopo, fino a un programma che gira davvero, è il tema del capitolo 2.

> **[RICORDA]**
> - Da un **problema** si passa a un **algoritmo** (i passi, indipendenti dal linguaggio) e, formalizzandolo in un **linguaggio di programmazione**, a un **programma**, che il computer non esegue ancora direttamente; di linguaggi ce ne sono tanti perché ognuno è adatto a certi problemi.
> - Il **linguaggio macchina** è l'unico che la CPU esegue direttamente ed è **diverso per ogni famiglia di CPU**; l'**assembly** ne è la versione leggibile, con un nome per ogni istruzione.
> - Il **livello** misura la distanza dalla macchina: salendo si guadagna **astrazione e leggibilità**, scendendo si guadagna **controllo dell'hardware**.
> - Il **compilatore** traduce **tutto prima** e produce un eseguibile; l'**interprete** traduce **mentre esegue**. Compilato o interpretato dipende dall'**implementazione**, non dal linguaggio.
