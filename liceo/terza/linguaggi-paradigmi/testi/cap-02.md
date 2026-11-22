## 2. Dal programma all'esecuzione

*Che cosa succede a un programma dopo che lo abbiamo scritto: come il traduttore lo analizza, come diventa un processo e come occupa la memoria mentre gira.*

### 2.1 Dentro il traduttore

Compilatore e interprete non si limitano a sostituire ogni parola del sorgente con un'altra: prima di produrre qualsiasi istruzione devono **capire che cosa dice il programma**. Lo fanno per fasi, e ogni fase parte dal risultato della precedente.

Per vederle seguiamo una riga sola, `z = x + y * 2`.

> **[ANIMAZIONE F2.1.1]** *Una riga attraversa le fasi della traduzione*
> **Fa capire:** che il traduttore non legge la riga come la leggiamo noi: la spezza in parole, ne ricava una struttura, controlla che abbia senso e solo alla fine produce le istruzioni.
> **Scena iniziale (passo 0):** in alto quattro tappe in fila, «1 · lessicale», «2 · sintattica», «3 · semantica», «4 · codice», tutte spente. Al centro la riga `z = x + y * 2`. Descrizione: «Una riga del programma, ancora solo testo.»
> **Passo 1:** si accende la tappa 1; la riga si spezza in sette riquadri (`z`, `=`, `x`, `+`, `y`, `*`, `2`), ciascuno con il suo tipo sotto (nome, simbolo, nome, operatore, nome, operatore, numero). Descrizione: «Analisi lessicale: il testo è spezzato in token, le parole del linguaggio. Ogni token ha un tipo: nome, simbolo, operatore, numero.»
> **Passo 2:** si accende la tappa 2; i token si dispongono in un albero: `=` in cima, con `z` e `+` sotto; `+` ha sotto `x` e `*`; `*` ha sotto `y` e `2`. Descrizione: «Analisi sintattica: i token diventano un albero. La moltiplicazione sta più in basso della somma: si fa prima, anche se nel testo non ci sono parentesi.»
> **Passo 3:** si accende la tappa 3; l'albero resta e a sinistra compaiono tre controlli con la spunta: «x e y esistono», «i tipi sono compatibili», «z può ricevere il valore». Descrizione: «Analisi semantica: si controlla che il programma abbia senso. Se manca qualcosa, qui nasce l'errore.»
> **Passo 4:** si accende la tappa 4; l'albero sparisce e compare un elenco di sei istruzioni: `carica x`, `carica y`, `carica 2`, `moltiplica`, `somma`, `memorizza in z`. Descrizione: «Generazione del codice: dall'albero si ricavano le istruzioni di arrivo, qui scritte come bytecode semplificato. Si fa prima la moltiplicazione, poi la somma.»

Il traduttore lavora quindi in quattro fasi, una dopo l'altra:
- l'**analisi lessicale** spezza il testo in **token**, le «parole» del linguaggio (nomi, numeri, operatori, parole riservate), e scarta spazi e commenti;
- l'**analisi sintattica** controlla che i token siano in un ordine permesso dalla **grammatica** del linguaggio e ne ricava la struttura del programma, l'**albero sintattico**;
- l'**analisi semantica** controlla che il programma abbia senso: per esempio che le variabili usate esistano e che le operazioni siano possibili sui loro tipi;
- la **generazione del codice** percorre l'albero e produce le istruzioni di arrivo, in linguaggio macchina o in bytecode; prima, molti compilatori **ottimizzano** il programma, cioè lo riscrivono in una forma più veloce che dice la stessa cosa.

> **[CONCETTO]** *Albero sintattico*
> L'**albero sintattico** è **la rappresentazione ad albero della struttura grammaticale di un programma: ogni nodo è un costrutto del linguaggio (un'istruzione, un'espressione, un operatore) e i suoi figli sono i costrutti di cui è composto**.
>
> In altre parole: dice quali operazioni ci sono e in che ordine vanno fatte; per `x + y * 2` dice che la moltiplicazione va prima della somma, senza che il testo lo scriva.

Ogni fase può accorgersi di un errore, e il tipo di errore dipende da quale fase lo trova. Ne esistono quattro tipi.

| Errore | Che cosa non va | Esempio | Quando emerge |
| --- | --- | --- | --- |
| **Di sintassi** | il testo non rispetta la grammatica del linguaggio | `print("ciao"` (manca la parentesi) | prima dell'esecuzione, nelle fasi di analisi |
| **Semantico** | la riga è scritta bene ma non ha senso | usare una variabile che non esiste | dipende dal linguaggio: prima dell'esecuzione in C e in Java, quando la riga viene eseguita in Python |
| **A tempo di esecuzione** | il programma è corretto, ma incontra una situazione impossibile | `10 / 0`; leggere il settimo voto di un elenco di cinque | solo durante l'esecuzione |
| **Logico** | il programma gira, ma fa una cosa diversa da quella voluta | `voto < massimo` al posto di `voto > massimo`: trova il voto più basso | mai da solo: lo scopre chi controlla il risultato |

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «In un programma Python c'è `voti = [6, 8, 7]` e poi `print(voti[3])`. Di che tipo è l'errore e quale fase lo trova?»
> **Risposta:** è un errore **a tempo di esecuzione** (in Python un `IndexError`). La sintassi è giusta e anche il senso della riga lo è; ma l'elenco ha tre voti, in posizione 0, 1 e 2, e la posizione 3 non esiste. Il traduttore non può saperlo in generale, perché la lunghezza di un elenco può cambiare mentre il programma gira: lo scopre solo l'esecuzione.

Superate le analisi, il traduttore ha il programma nella forma che serve alla macchina. Per un linguaggio compilato questo ancora non basta per avviarlo.

### 2.2 Dal file al processo

Il compilatore ha tradotto il sorgente in **codice oggetto**, ma il codice oggetto non è ancora un programma che si può avviare. Un programma quasi mai fa tutto da solo: per stampare chiama `printf`, scritta da altri e già compilata in una **libreria**, e può essere diviso in più file sorgente, ciascuno tradotto per conto suo. Qualcuno deve mettere insieme i pezzi.

> **[CONCETTO]** *Collegamento*
> Il **collegamento** (*linking*) è **la fase in cui un programma chiamato collegatore (*linker*) unisce i file oggetto e le librerie in un unico eseguibile, sostituendo a ogni chiamata a una funzione esterna l'indirizzo in cui quella funzione si trova**.
>
> In altre parole: è il lavoro di mettere insieme i pezzi e far sì che ogni «chiamo la funzione X» punti davvero a X.

Una libreria può essere copiata dentro l'eseguibile oppure restare in un file a parte, condiviso da più programmi (le *DLL* di Windows, i file *.so* di Linux): in questo caso il collegamento si completa quando il programma parte.

Il risultato è un file **eseguibile**, che però sta ancora sul disco, e un file fermo non fa niente. Per farlo girare deve caricarlo in memoria il **sistema operativo**: quando avviamo il programma (con un doppio clic o scrivendone il nome in un terminale) il sistema copia il codice nella memoria, prepara l'area di cui il programma ha bisogno e dice alla CPU di partire dalla sua prima istruzione.

> **[CONCETTO]** *Processo*
> Un **processo** è **un programma in esecuzione: l'eseguibile caricato in memoria insieme alle risorse che il sistema operativo gli assegna (un'area di memoria, i file aperti, il tempo di CPU)**.
>
> In altre parole: il programma è il file che sta fermo sul disco, il processo è quel programma mentre gira; dallo stesso programma si possono avviare più processi, per esempio due finestre dello stesso editor di testo.

> **[SCHEMA F2.2.1]** *Dal sorgente al processo*
> **Fa capire:** che dal file sorgente al programma che gira ci sono tre passaggi, fatti da tre programmi diversi: il compilatore, il collegatore e il sistema operativo.
> Schema in una riga: Sorgente (somma.c) → Codice oggetto (somma.o) → Eseguibile (somma) → Processo (in memoria, in esecuzione). Sulle frecce: si compila, si collega, si carica.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Apro due volte lo stesso editor di testo e ho due finestre. Quanti programmi e quanti processi ci sono?»
> **Risposta:** un programma e due processi. Il programma è uno solo, il file eseguibile; ogni avvio crea un processo nuovo, con la sua memoria, indipendente dall'altro.

Ogni processo, appena nasce, riceve una memoria tutta sua. Com'è organizzata?

### 2.3 Il programma in memoria

Il sistema operativo assegna a ogni processo uno **spazio di memoria** che gli altri processi non possono toccare. Il processo lo divide in quattro aree:
- il **codice**: le istruzioni del programma, copiate dall'eseguibile;
- i **dati**: le variabili globali, che esistono per tutta la durata del programma;
- lo **stack** (*pila*): quello che serve a ogni funzione finché è in esecuzione, cioè variabili locali e punto in cui tornare;
- l'**heap**: la memoria che il programma chiede mentre gira, quando non sa in anticipo quanta ne servirà.

> **[SCHEMA F2.3.1]** *Le aree di memoria di un processo*
> **Fa capire:** come è divisa la memoria di un processo e che stack e heap crescono l'uno verso l'altro.
> Cinque fasce una sopra l'altra: in alto lo stack (con una freccia verso il basso), poi lo spazio libero, poi l'heap (con una freccia verso l'alto), poi i dati, in basso il codice.

Cominciamo dallo stack, perché lo usa ogni funzione.

> **[CONCETTO]** *Stack*
> Lo **stack** è **l'area di memoria in cui il processo conserva, per ogni funzione in esecuzione, un blocco (il *frame*) con i parametri, le variabili locali e l'indirizzo a cui tornare; i frame si impilano a ogni chiamata e si tolgono a ogni ritorno, e l'ultimo arrivato è il primo a uscire**.
>
> In altre parole: è la pila di «promemoria» delle funzioni chiamate e non ancora finite; in cima c'è quella che sta girando adesso.

> **[ESEMPIO]** *Tre funzioni che si chiamano a catena*
> Il programma calcola la somma dei quadrati di 3 e di 4: `main` chiama `somma_quadrati`, che chiama due volte `quadrato`.

```c
#include <stdio.h>

int quadrato(int n) {
    return n * n;
}

int somma_quadrati(int a, int b) {
    return quadrato(a) + quadrato(b);
}

int main(void) {
    printf("%d\n", somma_quadrati(3, 4));
    return 0;
}
```

> **[ANIMAZIONE F2.3.2]** *La pila durante le chiamate*
> **Fa capire:** che a ogni chiamata si aggiunge un blocco in cima allo stack e a ogni ritorno si toglie, e che le variabili locali esistono solo finché il loro blocco c'è.
> **Scena iniziale (passo 0):** a sinistra il codice del programma, a destra uno stack vuoto con la scritta «in cima, la funzione in esecuzione». Descrizione: «Il programma sta per partire: lo stack è vuoto.»
> **Passo 1:** compare il blocco di `main`; la riga con la chiamata a `somma_quadrati` è evidenziata. Descrizione: «Parte main: sullo stack c'è il suo blocco.»
> **Passo 2:** sopra `main` compare il blocco di `somma_quadrati` con `a = 3` e `b = 4`. Descrizione: «main chiama somma_quadrati(3, 4): nuovo blocco in cima, con i suoi parametri.»
> **Passo 3:** sopra compare il blocco di `quadrato` con `n = 3`. Descrizione: «somma_quadrati chiama quadrato(3): lo stack ha tre blocchi, quello in cima è l'unico che lavora.»
> **Passo 4:** il blocco di `quadrato` sparisce; nel blocco di `somma_quadrati` compare «9». Descrizione: «quadrato restituisce 9 e il suo blocco viene tolto: la sua variabile n non esiste più.»
> **Passo 5:** compare un nuovo blocco di `quadrato`, con `n = 4`, nello stesso posto di prima. Descrizione: «somma_quadrati chiama quadrato(4): lo spazio appena liberato viene riusato.»
> **Passo 6:** il blocco di `quadrato` sparisce; nel blocco di `somma_quadrati` compare «9 + 16 = 25». Descrizione: «quadrato restituisce 16; somma_quadrati ha tutto quello che serve: 9 + 16 = 25.»
> **Passo 7:** sparisce il blocco di `somma_quadrati`; resta solo quello di `main` e nell'output compare «25». Descrizione: «somma_quadrati restituisce 25 e il suo blocco viene tolto: main può stampare il risultato.»

Ogni chiamata aggiunge un blocco in cima e ogni ritorno lo toglie: la funzione che finisce per prima è sempre l'ultima che era stata chiamata. Per questo le variabili locali «vivono» solo quanto la funzione che le possiede.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Che cosa succede se una funzione richiama sé stessa senza mai fermarsi?»
> **Risposta:** a ogni chiamata si aggiunge un blocco allo stack, e lo stack ha una dimensione limitata: prima o poi si riempie. È lo *stack overflow*: in C il sistema operativo interrompe il programma, in Python compare un `RecursionError`. È un errore a tempo di esecuzione, di quelli del 2.1.

Lo stack va bene per ciò che vive quanto una chiamata. Un elenco che cresce mentre il programma gira, o un dato che deve restare dopo il ritorno della funzione che lo ha creato, non ci sta: per questo esiste l'heap.

> **[CONCETTO]** *Heap*
> L'**heap** è **l'area di memoria da cui il programma ottiene, durante l'esecuzione, blocchi di dimensione e durata scelte da lui, che restano occupati finché non vengono liberati**.
>
> In altre parole: lo stack si svuota da solo a ogni ritorno di funzione; sull'heap si mette ciò che deve sopravvivere alla funzione che lo ha creato, o di cui non si conosce in anticipo la dimensione.

Lo stack si libera da solo, l'heap no. Chi libera la memoria che non serve più dipende dal linguaggio.

In **C** la libera il programmatore: chiede un blocco con `malloc` e lo restituisce con `free`. Se dimentica di restituirlo, la memoria resta occupata fino alla fine del programma (*memory leak*, «perdita di memoria»); se lo usa dopo averlo restituito, il programma può comportarsi in modo imprevedibile.

In **Java** e in **Python** se ne occupa il linguaggio: un **garbage collector** («raccoglitore di spazzatura») libera da solo gli oggetti che nessuna parte del programma può più raggiungere. In questi linguaggi gli oggetti, gli elenchi compresi, stanno nell'heap, e le variabili nello stack contengono solo riferimenti a essi.

È uno dei «dettagli della macchina» di cui parlava il 1.3: un linguaggio di alto livello nasconde la gestione della memoria, il C la lascia a chi programma.

### 2.4 Lo stesso programma in C, Java e Python

Rimettiamo insieme i pezzi con un problema solo, risolto in tre linguaggi: la **somma dei numeri da 1 a n**, con n = 10, che stampa **55**.

> **[SCHEMA F2.4.1]** *Somma da 1 a n in tre linguaggi*
> **Fa capire:** che la logica (un ciclo che accumula) è identica nei tre linguaggi e che cambia la quantità di codice.
> Tre blocchi di codice affiancati, già eseguiti e verificati: Python in 6 righe, C in 12, Java in 12.

La logica è la stessa; cambia ciò che succede dal sorgente al processo, perché i tre linguaggi seguono le tre strade del 1.4.

| | C | Java | Python |
| --- | --- | --- | --- |
| **Come si avvia** | `gcc somma.c -o somma`, poi `./somma` | `javac Somma.java`, poi `java Somma` | `python somma.py` |
| **Che cosa produce la traduzione** | un **eseguibile nativo**, in linguaggio macchina | un file di **bytecode** (`Somma.class`) | **bytecode**, in memoria, a ogni avvio |
| **Processo che parte** | il programma stesso | la **macchina virtuale** Java (JVM), che esegue il bytecode | l'**interprete** Python (CPython), che esegue il bytecode |
| **Memoria dell'heap** | liberata dal programmatore | liberata dal garbage collector | liberata dal garbage collector |

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Nel sorgente cambi n da 10 a 20. Che cosa devi fare, in C e in Python, per vedere il nuovo risultato?»
> **Risposta:** in C bisogna **ricompilare** (e ricollegare): l'eseguibile contiene ancora il vecchio programma, quindi rilanciarlo non basta. In Python basta salvare e rilanciare, perché l'interprete traduce di nuovo il sorgente a ogni avvio. In Java bisogna ricompilare con `javac` e poi rilanciare.

> **[RICORDA]**
> - Il traduttore lavora per **fasi**: analisi **lessicale** (i token), **sintattica** (l'albero sintattico), **semantica** (il senso) e **generazione del codice**.
> - Gli errori sono di quattro tipi: di **sintassi**, **semantici**, **a tempo di esecuzione** e **logici**; i logici non li trova mai il traduttore, quelli a tempo di esecuzione solo l'esecuzione.
> - Il compilatore produce il **codice oggetto**, il **collegatore** lo unisce alle librerie in un **eseguibile**, il **sistema operativo** lo carica in memoria: nasce un **processo**, cioè un programma in esecuzione.
> - Un processo ha quattro aree di memoria: **codice**, **dati**, **stack** e **heap**. Lo stack contiene un blocco per ogni funzione chiamata e non finita; l'heap contiene ciò che il programma chiede mentre gira.
> - L'heap in C si libera **a mano**; in Java e in Python se ne occupa il **garbage collector**.
> - Lo stesso programma in C, Java e Python ha la stessa logica ma strade diverse dal sorgente al processo: **eseguibile nativo**, oppure **bytecode** eseguito dalla **JVM** o dall'**interprete** Python.
