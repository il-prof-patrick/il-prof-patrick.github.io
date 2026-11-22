# Brainstorming – Linguaggi di programmazione e paradigmi (Terza liceo)

> **Legenda** · **grassetto** = idee chiave · *corsivo* = termini inglesi · blocchi tra parentesi quadre: **[FOTO]**, **[ANIMAZIONE]**, **[SCHEMA]**, **[TABELLA]**, **[ESEMPIO]**, **[NELLA STORIA]**, **[DOMANDA ALLA CLASSE]**, **[ERRORE TIPICO]**, **[RICORDA]** · **↺** = richiamo di una sola frase a ciò che è già stato fatto (Prima, Seconda) · **◆ storia** / **◆ applicazioni** = riferimento storico o angolo applicativo integrato nel sottocapitolo. Correggi scrivendo direttamente nel testo.

> **Nota di impostazione** · Il modulo è **snello e centrato su Python**. Algoritmo, programma ed elementi del linguaggio (alfabeto, lessico, sintassi, semantica) sono già nel modulo di Prima «Introduzione a informatica ed AI»: qui compaiono solo come richiami di una frase. Computabilità e complessità sono nel modulo di Quarta.

> **Nota sulla struttura attuale (18/11/2026)** · Il modulo sul sito è passato a quattro capitoli: **1. Dal problema al programma** (macchina, livelli, compilatore e interprete), **2. Dal programma all'esecuzione** (fasi della traduzione, collegamento e processo, memoria, C/Java/Python a confronto), **3. Classificazione dei linguaggi** (livelli richiamati, tipi, scopo, paradigmi, scelta del linguaggio; da scrivere), **4. Python** (da scrivere). Il vecchio capitolo 2 (Python) diventa il 4; il vecchio capitolo 3 (paradigmi) confluisce nel nuovo 3. I testi vivi stanno in `liceo/terza/linguaggi-paradigmi/testi/`; questo file resta come traccia delle idee. Il materiale tolto dal capitolo 1 per il 3 è in `_bozze/`.

---

## 1. I linguaggi di programmazione

*Capitolo introduttivo: perché esistono tanti linguaggi, come si distinguono e come si sceglie. Python verrà dopo, nel capitolo 2, e i paradigmi nel capitolo 3.*

### 1.1 Di che cosa parliamo

↺ In Prima abbiamo visto che per risolvere un problema scriviamo un **algoritmo** e che un **programma** è un algoritmo scritto in un linguaggio che il computer può eseguire. Ora ci chiediamo con quale linguaggio.

Il problema è questo: **la macchina sa eseguire solo istruzioni elementari** (sommare due numeri, spostare un dato, confrontare due valori), mentre **noi ragioniamo per problemi** («ordina questa lista», «trova il percorso più breve»). Tra i due livelli servono dei traduttori, e i **linguaggi di programmazione** stanno proprio in mezzo: ci permettono di scrivere in una forma vicina al nostro modo di pensare un programma che la macchina potrà poi eseguire.

Esistono centinaia di linguaggi perché **nessun linguaggio è il migliore per ogni lavoro**. Ognuno nasce per uno scopo (gestire dati, costruire pagine web, controllare un microcontrollore, fare calcolo scientifico) e fa scelte diverse su che cosa nascondere al programmatore e che cosa lasciargli controllare. Un programmatore non sceglie «il linguaggio più bello», ma **quello adatto al problema**: per farlo bisogna sapere in che cosa i linguaggi si differenziano.

C'è anche una ragione pratica per cui lo studiamo: **chi capisce come sono fatti i linguaggi impara il successivo molto più in fretta**. Un esempio concreto: uno *script* Python funziona su Windows, Mac e Linux purché sul computer ci sia l'**interprete** Python, mentre un programma eseguibile per Windows non parte su un Mac. Perché? Lo scopriremo nel sottocapitolo 1.4. Le differenze tra linguaggi non sono dettagli da specialisti: decidono dove un programma gira, quanto è veloce e che errori si possono fare.

Il modulo ha tre tappe:
- **capitolo 1**: come si classificano i linguaggi (per livello, per modo di esecuzione, per tipi, per scopo);
- **capitolo 2**: come funziona Python, il linguaggio che useremo;
- **capitolo 3**: i **paradigmi**, cioè i diversi modi di pensare e organizzare un programma.

> **[RICORDA]**
> - I linguaggi di programmazione stanno **tra il modo di ragionare delle persone e le istruzioni elementari della macchina**; ce ne sono tanti perché ognuno è adatto a certi problemi.

### 1.2 Linguaggio macchina e assembly

Ogni **CPU** (*Central Processing Unit*, il processore) è costruita per eseguire un insieme preciso di istruzioni, chiamato **ISA** (*Instruction Set Architecture*, «architettura del set di istruzioni»). Il **linguaggio macchina** è **il linguaggio formato da quelle istruzioni, codificate in sequenze di bit, che una CPU esegue direttamente**.
In altre parole: è l'unico linguaggio che il processore capisce senza traduzioni, ed è fatto solo di 0 e 1.

↺ Lo abbiamo incontrato in Prima, parlando dell'architettura di von Neumann: la CPU ripete il ciclo **fetch–execute** (preleva un'istruzione dalla memoria, la esegue). Qui ci interessa che **CPU diverse hanno linguaggi macchina diversi**: quello dei PC (famiglia x86) non è quello dei telefoni (famiglia ARM).

Scrivere direttamente in binario è però impraticabile. Per questo esiste l'**assembly**, **un linguaggio che rappresenta ogni istruzione macchina con un nome (mnemonico) leggibile dalle persone**. In altre parole: è il linguaggio macchina scritto con parole al posto dei bit. Un programma chiamato **assemblatore** lo traduce in bit. Un'istruzione è formata da un **codice operativo** (*opcode*, che cosa fare) e dagli **operandi** (su che cosa farlo).

> **[SCHEMA]** *La stessa somma in tre forme*
> **Fa capire:** che dallo stesso calcolo si può scendere di livello fino ai bit, e che ogni forma dice la stessa cosa con più o meno dettagli.
> Tre righe una sotto l'altra, con una freccia verso il basso etichettata «più vicino alla macchina»:
> - **Python** (alto livello): `z = x + y`
> - **Assembly RISC-V** (mnemonico): `add x5, x6, x7`, cioè «somma il contenuto dei registri x6 e x7 e metti il risultato nel registro x5»
> - **Linguaggio macchina RISC-V** (32 bit): `0000000 00111 00110 000 00101 0110011`, con i campi sottolineati e nominati: *funct7* · *rs2* (x7) · *rs1* (x6) · *funct3* · *rd* (x5) · *opcode*
> Sotto, per contrasto, la stessa operazione sulla famiglia x86: `add eax, ebx` che in macchina è `01 D8` (due byte, in esadecimale): **un'altra CPU, un'altra codifica**.
> Didascalia: le tre righe vanno lette come equivalenza di significato, non come traduzione reale di quella riga Python (un compilatore produrrebbe più istruzioni, perché `x`, `y` e `z` devono prima essere caricate dalla memoria nei registri).

> **[DOMANDA ALLA CLASSE]** · scopo: errore tipico
> «Un programma in linguaggio macchina scritto per un PC può girare anche sul telefono?»
> **Risposta:** no, di norma. PC e telefono hanno CPU con ISA diverse (per esempio x86 e ARM): le stesse sequenze di bit significano istruzioni diverse o non significano nulla. Per questo i programmi vanno ricompilati o riscritti per ogni famiglia di CPU.

> **[RICORDA]**
> - Il **linguaggio macchina** è l'unico che la CPU esegue direttamente ed è **diverso per ogni famiglia di CPU**; l'**assembly** ne è la versione leggibile, con un nome per ogni istruzione.

### 1.3 Classificazione per livello

Il **livello** di un linguaggio indica **quanto è lontano dalla macchina e quanto nasconde i suoi dettagli**. Più un linguaggio è di alto livello, più è vicino al modo di ragionare delle persone e più nasconde cose come i registri, gli indirizzi di memoria, le istruzioni della CPU; più è di basso livello, più è vicino alla macchina e più dà controllo diretto sull'hardware.
In altre parole: **alto livello = scrivi «che cosa» vuoi fare, basso livello = scrivi «come» lo fa la macchina**.

I livelli, dal più basso al più alto, si chiamano anche **generazioni** (*1GL, 2GL, …*): il **linguaggio macchina** (1GL), l'**assembly** (2GL), i linguaggi **di alto livello** come C, Java e Python (3GL), i linguaggi **di altissimo livello** come SQL, in cui si descrive il risultato voluto e non i passi (4GL), fino ai linguaggi di intelligenza artificiale e a vincoli (5GL). Il **C** è un caso particolare: ha costrutti di alto livello ma permette di accedere direttamente alla memoria, perciò lo si dice **di livello medio**.

> **[SCHEMA]** *La scala dei livelli*
> **Fa capire:** dove si colloca ogni linguaggio rispetto alla macchina, e che salendo si guadagna in leggibilità e si perde in controllo.
> Scala verticale con freccia a sinistra «più astratto, più vicino alle persone» verso l'alto e «più vicino alla macchina» verso il basso. Dall'alto: **altissimo** (SQL · 4GL) · **alto** (Python, Java · 3GL) · **medio** (C) · **basso** (assembly · 2GL) · **macchina** (0 e 1 · 1GL). Accanto ad ogni gradino, la stessa operazione scritta in quel livello (se disponibile) oppure una riga di descrizione.

> **[TABELLA]** *Basso livello e alto livello a confronto*
> | | Basso livello (assembly, C) | Alto livello (Python, Java) |
> |---|---|---|
> | **Astrazione** | poca: si gestiscono registri, memoria, indirizzi | molta: la macchina è nascosta |
> | **Portabilità** | scarsa: legato alla CPU (assembly) o da ricompilare (C) | buona: lo stesso programma su macchine diverse |
> | **Leggibilità** | bassa | alta |
> | **Controllo dell'hardware** | massimo | limitato |
> | **Quanto codice serve** | molto | poco |
>
> Domanda guida: perché non scriviamo tutto in assembly? Perché per la maggior parte dei programmi **il tempo del programmatore costa più del tempo della macchina**.

> **[SCHEMA]** *Quali linguaggi si usano di più* (grafico a barre)
> Barre orizzontali con i primi linguaggi dell'indice **TIOBE** di novembre 2026, con data e fonte scritte sotto il grafico. **I valori vanno copiati da tiobe.com al momento di costruire il sito**: qui il grafico serve a mostrare che la maggior parte dei linguaggi più usati è di alto livello e che il C, di livello medio, è ancora ai primissimi posti. Fonte: https://www.tiobe.com/tiobe-index/ (l'indice misura la popolarità dei linguaggi nelle ricerche, **non** quanto siano buoni).

> **[RICORDA]**
> - Il **livello** misura la distanza dalla macchina: salendo si guadagna **astrazione e leggibilità**, scendendo si guadagna **controllo dell'hardware**.

### 1.4 Compilatore e interprete

La CPU capisce solo il linguaggio macchina, quindi un programma scritto in un linguaggio di alto livello va **tradotto**. Esistono due strategie.
Un **compilatore** è **un programma che traduce l'intero programma sorgente in un file eseguibile, prima dell'esecuzione**. In altre parole: traduce tutto una volta sola e consegna un programma che gira da solo.
Un **interprete** è **un programma che legge il sorgente ed esegue le istruzioni una alla volta, traducendole mentre le esegue**. In altre parole: non produce nessun file eseguibile, è lui stesso che «fa girare» il programma ogni volta.

Il testo scritto dal programmatore si chiama **codice sorgente**; il risultato della traduzione, **codice oggetto** o **eseguibile**. Il primo traduttore della storia è l'assemblatore (1.2): traduce da assembly a macchina.

> **[ANIMAZIONE]** *Lo stesso programma, compilato e interpretato*
> **Fa capire:** che il compilatore trova gli errori prima di far partire il programma e produce un eseguibile indipendente, mentre l'interprete esegue subito ma scopre l'errore solo quando ci arriva.
> **Scena iniziale (passo 0):** in alto il programma di 5 righe numerate: `1 stampa "Inizio"` · `2 a = 2 + 3` · `3 stampa a` · `4 stampa b` · `5 stampa "Fine"`. Sotto, due corsie affiancate: **Compilatore** a sinistra, **Interprete** a destra, entrambe con uno spazio «Output» vuoto. Descrizione: «Lo stesso programma, eseguito in due modi. Nella riga 4 c'è un errore: la variabile b non esiste.»
> **Passo 1:** nella corsia del compilatore si evidenziano tutte e 5 le righe insieme. Descrizione: «Il compilatore legge tutto il programma prima di far partire qualsiasi cosa.»
> **Passo 2:** il compilatore segnala l'errore alla riga 4 (rosso); l'output resta vuoto e compare «nessun eseguibile prodotto». Descrizione: «Trova l'errore: l'eseguibile non viene creato e il programma non parte nemmeno.»
> **Passo 3:** nella corsia dell'interprete si evidenzia la riga 1 e nell'output compare «Inizio». Descrizione: «L'interprete esegue subito la prima riga.»
> **Passo 4:** si evidenziano le righe 2 e 3; output: «Inizio», «5». Descrizione: «Esegue le righe 2 e 3 una dopo l'altra.»
> **Passo 5:** alla riga 4 l'interprete si ferma con l'errore (rosso); la riga 5 resta grigia. Descrizione: «Solo alla riga 4 scopre l'errore: le righe 1–3 erano già state eseguite, la riga 5 non parte.»
> **Passo 6:** il programma viene corretto (riga 4: `stampa a * 2`). A sinistra il compilatore produce `programma.exe` e l'esecuzione stampa «Inizio, 5, 10, Fine»; a destra l'interprete stampa lo stesso. Descrizione: «Corretto, il risultato è lo stesso. Ma il file eseguibile del compilatore funziona anche senza compilatore; l'interprete deve esserci a ogni esecuzione.»

> **[TABELLA]** *Compilatore e interprete a confronto*
> | | Compilatore | Interprete |
> |---|---|---|
> | **Velocità di esecuzione** | alta: il programma è già in linguaggio macchina | più bassa: si traduce mentre si esegue |
> | **Errori** | molti si trovano **prima** dell'esecuzione | si scoprono **quando** l'istruzione viene eseguita |
> | **Portabilità** | l'eseguibile è legato a una CPU e a un sistema operativo; si ricompila il sorgente | lo stesso sorgente gira ovunque ci sia l'interprete |
> | **Distribuzione** | si consegna l'eseguibile, senza sorgente né compilatore | si consegna il sorgente e serve l'interprete installato |

Questo risponde alla domanda aperta in 1.1: lo script Python gira ovunque ci sia l'interprete; l'eseguibile per Windows no. Esistono anche **soluzioni miste**: il sorgente viene tradotto in un codice intermedio (**bytecode**) che una macchina virtuale esegue. È il caso di Java e di Python; il funzionamento di Python lo vediamo nel capitolo 2.

> **[DOMANDA ALLA CLASSE]** · scopo: errore tipico
> «C è un linguaggio compilato e Python è un linguaggio interpretato. È una proprietà del linguaggio?»
> **Risposta:** no, è una proprietà dell'**implementazione**, cioè del programma che lo esegue. Per Python esiste CPython (la versione standard), ma anche PyPy, che compila durante l'esecuzione; per il C esistono anche interpreti. Si dice «Python è interpretato» per comodità, perché l'implementazione più usata lo è.

> **[RICORDA]**
> - Il **compilatore** traduce **tutto prima** e produce un eseguibile; l'**interprete** traduce **mentre esegue**. Compilato o interpretato dipende dall'**implementazione**, non dal linguaggio.

### 1.5 Classificazione per tipizzazione

Ogni valore in un programma ha un **tipo** (numero intero, numero decimale, testo, vero/falso) che dice quali operazioni si possono fare su di esso. La **tipizzazione** è **l'insieme delle regole con cui un linguaggio assegna e controlla i tipi dei valori**. Le regole si descrivono con due domande indipendenti: **quando** si controllano i tipi e **quanto severamente**.

Quando: in un linguaggio a **tipizzazione statica** i tipi sono controllati **prima dell'esecuzione** (in fase di compilazione) e ogni variabile ha un tipo dichiarato; in un linguaggio a **tipizzazione dinamica** i tipi sono controllati **durante l'esecuzione**, e a una variabile si può assegnare di volta in volta valori di tipo diverso.
Quanto severamente: in un linguaggio a **tipizzazione forte** un'operazione tra tipi incompatibili è un errore; in uno a **tipizzazione debole** il linguaggio converte i tipi da sé, a volte con risultati sorprendenti.

> **[SCHEMA]** *Le due domande sui tipi*
> **Fa capire:** che «statico/dinamico» e «forte/debole» sono due scelte diverse e che i linguaggi si dispongono nelle quattro combinazioni.
> Quadrato 2×2. Asse orizzontale: **statica ← → dinamica** (quando si controllano i tipi). Asse verticale: **forte ↑ ↓ debole** (quanto severamente). In ogni casella un linguaggio con un esempio: **statica + forte**: Java (`int x = "3";` non compila) · **statica + debole**: C (`int x = 3.7;` accetta e memorizza 3) · **dinamica + forte**: Python (`"3" + 5` dà errore) · **dinamica + debole**: JavaScript (`"3" + 5` dà `"35"`).
> Didascalia: la collocazione è una semplificazione: ogni linguaggio ha eccezioni.

> **[ANIMAZIONE]** *Un testo dove serve un numero*
> **Fa capire:** che lo stesso errore (somma tra testo e numero) viene gestito in modo diverso: bloccato prima (Java), scoperto a metà esecuzione (Python), «sistemato» in silenzio (JavaScript).
> **Scena iniziale (passo 0):** tre corsie: **Java**, **Python**, **JavaScript**, ciascuna con il proprio codice: Java `int x = "3";` · Python `x = "3"` poi `print(x + 5)` (con una riga prima `print("Inizio")`) · JavaScript `console.log("3" + 5)`. Descrizione: «In tutti e tre i linguaggi si prova a usare un testo, "3", dove serve un numero.»
> **Passo 1:** Java: errore di compilazione evidenziato (rosso), «il programma non parte». Descrizione: «Java controlla i tipi prima: l'errore viene bloccato prima dell'esecuzione.»
> **Passo 2:** Python: si esegue `print("Inizio")` (output «Inizio»), poi la riga `x + 5` va in errore: `TypeError: can only concatenate str (not "int") to str`. Descrizione: «Python parte ed esegue le righe prima; si ferma solo quando arriva all'operazione impossibile. Non converte da sé: è un linguaggio forte.»
> **Passo 3:** JavaScript: output `35`. Descrizione: «JavaScript converte il numero in testo e unisce i due: nessun errore, ma probabilmente non è ciò che volevi.»

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Che cosa stampa `"3" + 5` in Python? E in JavaScript?»
> **Risposta:** in Python un errore (`TypeError`), in JavaScript `"35"`. Si usa per far emergere l'idea di tipizzazione forte e debole prima di definirla.

> **[ESEMPIO]** *Tipi senza scriverli*
> Tipizzazione statica non vuol dire sempre scrivere il tipo: in Java con `var x = 5;` il compilatore **deduce** (*type inference*) che `x` è un intero. Il tipo c'è ed è fisso, ma lo ha capito il compilatore.

> **[NELLA STORIA]** *TypeScript*
> Il **JavaScript** è a tipizzazione dinamica e debole: comodo per piccoli script, scomodo nei grandi progetti dove gli errori di tipo emergono solo a programma avviato. Nel 2012 Microsoft (Anders Hejlsberg e Steve Hoban) presenta **TypeScript** (1 ottobre 2012): JavaScript con **tipi facoltativi**, controllati prima dell'esecuzione, poi tradotti in JavaScript normale. È il segno che i tipi statici servono anche dove non erano previsti.

> **[RICORDA]**
> - La **tipizzazione** si descrive con due domande: **quando** si controllano i tipi (statica/dinamica) e **quanto severamente** (forte/debole). **Python è dinamico e forte.**

### 1.6 Classificazione per scopo

Un'ultima classificazione guarda **a che lavoro serve il linguaggio**. Alcuni linguaggi **non sono di uso generale**: sono costruiti per un solo compito e questo li rende molto efficaci in quel compito e inutili fuori.

> **[TABELLA]** *Cinque lavori, cinque linguaggi*
> | Lavoro | Linguaggio | Esempio |
> |---|---|---|
> | Descrivere la **struttura** di una pagina web | HTML | `<h1>Ciao</h1>` |
> | Descrivere l'**aspetto** di una pagina | CSS | `h1 { color: teal; }` |
> | **Interrogare** una base di dati | SQL | `SELECT nome FROM studenti WHERE voto > 6;` |
> | **Automatizzare** operazioni del sistema operativo | linguaggio di *scripting* (shell) | `mv *.txt archivio/` |
> | Fare **quasi qualsiasi cosa** (dati, web, automazione, IA) | Python (uso generale) | `print(sum(range(1, 11)))` |

Un caso istruttivo è l'**SQL injection**. Se un'applicazione incolla nel testo di una richiesta SQL ciò che l'utente ha scritto in un campo, un utente malintenzionato può scrivere al posto del suo nome dei pezzi di istruzione SQL: il testo diventa **codice**. Il problema nasce dal fatto che dati e istruzioni viaggiano nello stesso testo. È un ottimo esempio di come lo scopo del linguaggio (SQL serve a comandare una base di dati) influisce sulla sicurezza. Per chi vuole la versione a fumetti: xkcd n. 327 (solo come link: https://xkcd.com/327/).

**Come si sceglie.** Si parte dal **dominio** (che cosa devo costruire), poi si guardano le **prestazioni** richieste, le **librerie** già disponibili e la **comunità** che aiuta. Esempi: per un'app per iPhone si usa Swift; per una pagina web interattiva, JavaScript; per l'analisi di dati, Python.

> **[RICORDA]**
> - Molti linguaggi sono **specializzati**: si sceglie in base al **lavoro da fare**, alle prestazioni, alle librerie disponibili e alla comunità; Python è **di uso generale**.

### 1.7 Lo stesso programma in C, Java e Python

Per vedere insieme livello, tipi e modo di esecuzione, scriviamo lo stesso programma in tre linguaggi: la **somma dei numeri da 1 a n**, con n = 10, che stampa **55**.

> **[SCHEMA]** *Somma da 1 a n in tre linguaggi* (tre blocchi di codice affiancati, ognuno verificato)
> **Python** (6 righe):
> ```python
> def somma(n):
>     s = 0
>     for i in range(1, n + 1):
>         s += i
>     return s
>
> print(somma(10))
> ```
> **C** (12 righe):
> ```c
> #include <stdio.h>
>
> int somma(int n) {
>     int s = 0;
>     for (int i = 1; i <= n; i++) {
>         s += i;
>     }
>     return s;
> }
>
> int main(void) {
>     printf("%d\n", somma(10));
>     return 0;
> }
> ```
> **Java** (12 righe):
> ```java
> public class Somma {
>     static int somma(int n) {
>         int s = 0;
>         for (int i = 1; i <= n; i++) {
>             s += i;
>         }
>         return s;
>     }
>
>     public static void main(String[] args) {
>         System.out.println(somma(10));
>     }
> }
> ```
> **Riga di sintesi sotto i tre blocchi:**
> | | C | Java | Python |
> |---|---|---|---|
> | **Tipi** | dichiarati (statici, deboli) | dichiarati (statici, forti) | non dichiarati (dinamici, forti) |
> | **Blocchi** | parentesi graffe | parentesi graffe | **rientro** (indentazione) |
> | **Esecuzione** | eseguibile nativo | bytecode + macchina virtuale (JVM) | bytecode + interprete CPython |
> Didascalia: osserva che la logica (un ciclo che accumula) è identica; cambiano la quantità di scrittura, i tipi e il modo in cui il programma viene eseguito.

> **[RICORDA]**
> - Lo **stesso algoritmo** si scrive in linguaggi diversi: cambiano **quantità di codice, tipi e modo di esecuzione**, non la logica.


---

## 2. Python

*Dopo aver visto come si classificano i linguaggi, guardiamo da vicino uno solo: da dove viene Python, che cosa succede quando un suo programma viene eseguito, come gestisce i tipi e dove nascono gli errori.*

### 2.1 Carta d'identità

**Python** è **un linguaggio di programmazione di alto livello, a uso generale, a tipizzazione dinamica e forte, eseguito da un interprete**. In altre parole: è un linguaggio leggibile, adatto a molti lavori e che si può provare riga per riga.

> **[FOTO]** *Guido van Rossum, creatore di Python* · di riconoscimento
> Didascalia: Guido van Rossum nel 2014.
> ![Guido van Rossum](https://commons.wikimedia.org/wiki/Special:FilePath/Guido-portrait-2014.jpg?width=500)
> Fonte: Wikimedia Commons, File:Guido-portrait-2014.jpg (licenza da controllare sulla pagina del file prima di pubblicare)

> **[NELLA STORIA]** *Dal Natale 1989 a oggi*
> Lo crea l'olandese **Guido van Rossum** al CWI di Amsterdam: comincia a scriverlo a fine 1989 come passatempo durante le vacanze di Natale e la prima versione pubblica esce nel **1991**. Il nome viene dalla serie comica *Monty Python's Flying Circus*, non dal serpente.
> **L'evoluzione del linguaggio.** Nel **2008** esce **Python 3**, che cambia alcune regole del linguaggio (per esempio `print` diventa una funzione) e rompe la compatibilità con Python 2. La migrazione dura anni: Python 2 viene ufficialmente abbandonato il **1° gennaio 2020**. Un linguaggio non è fermo: evolve, e a volte a costo di rendere vecchi i programmi esistenti.
> **Lo «Zen di Python».** Esiste un testo di 19 principi, scritti da Tim Peters, che riassume la filosofia del linguaggio: «Bello è meglio di brutto», «Semplice è meglio di complesso», «La leggibilità conta». Si legge digitando `import this` (verificare il testo sull'interprete prima di usarlo in aula).

> **[ESEMPIO]** *Dove si usa e dove no* ◆ applicazioni
> **Dove**: analisi dei dati e intelligenza artificiale (è il linguaggio principale del *machine learning*), automazione e script, siti web lato server, calcolo scientifico, insegnamento.
> **Dove meno**: programmi che devono essere velocissimi o stare in pochissima memoria (firmware di un microcontrollore, motori di videogiochi, parti critiche di un sistema operativo), dove si preferiscono C, C++ o Rust.

> **[RICORDA]**
> - Python è un linguaggio **di alto livello, a uso generale, leggibile**, nato nel 1991 e ancora in evoluzione (Python 3 dal 2008).

### 2.2 Che cosa succede quando si esegue un programma Python

Si può usare Python in due modi: **scrivendo un file** (`programma.py`) ed eseguendolo, oppure in modo **interattivo** nel **REPL** (*Read–Eval–Print Loop*, «leggi–valuta–stampa–ripeti»), dove ogni riga digitata viene eseguita subito e il risultato mostrato. In entrambi i casi l'interprete compie gli stessi passi.

↺ Per i passi usiamo i quattro livelli del linguaggio visti in Prima:
1. **Lessico**: l'interprete spezza il testo in **token**, cioè le parole del linguaggio (nomi, numeri, operatori, parole chiave).
2. **Sintassi**: i token vengono organizzati in un **albero sintattico** (*abstract syntax tree*) che dice come sono annidate le istruzioni. Se la frase non rispetta le regole, si ferma qui con un `SyntaxError`.
3. **Semantica**: Python controlla poco **prima** dell'esecuzione, perché i tipi si controllano **durante** (1.5): il significato di `x + y` si verifica solo quando si sa che cosa valgono `x` e `y`.
4. L'albero viene tradotto in **bytecode**, un codice intermedio per una macchina immaginaria.
5. La **macchina virtuale di Python** (*PVM*, *Python Virtual Machine*) esegue il bytecode istruzione per istruzione.

↺ È la soluzione mista del 1.4: **CPython** prima **compila** in bytecode e poi **interpreta** il bytecode. Per non ripetere la compilazione ad ogni avvio, il bytecode dei moduli viene salvato in file `.pyc`, in una cartella `__pycache__`.

> **[SCHEMA]** *Dal testo all'esecuzione*
> **Fa capire:** le fasi che attraversa una riga di Python, con un esempio reale.
> Catena orizzontale di cinque riquadri con frecce, sempre sulla stessa riga `z = x + y`:
> **Testo** `z = x + y` → **Token** `NAME z` · `OP =` · `NAME x` · `OP +` · `NAME y` → **Albero sintattico** `Assign(z, BinOp(x, +, y))` → **Bytecode** `LOAD_NAME x` · `LOAD_NAME y` · `BINARY_OP +` · `STORE_NAME z` → **Esecuzione** nella macchina virtuale.
> Sotto, tre comandi per vedere i passaggi dal vivo (verificati con Python 3.13): `tokenize`, `ast.dump(ast.parse(...))`, `dis.dis(...)`. Il nome delle istruzioni di bytecode cambia da una versione all'altra: è un'informazione dell'implementazione, non una regola del linguaggio.

> **[ERRORE TIPICO]**
> ✗ «Il computer traduce il programma Python in linguaggio macchina ed esegue quello.»
> ✓ Il programma viene tradotto in **bytecode**, e a eseguirlo è **un altro programma** (la macchina virtuale, scritta in C), che a sua volta gira sulla CPU. La CPU non vede mai il bytecode come istruzioni sue.

> **[ESEMPIO]** *L'indentazione è sintassi* ◆ applicazioni
> In C e Java i blocchi sono racchiusi tra graffe e il rientro serve solo a leggere meglio. In Python **il rientro stesso è la sintassi**: sposta una riga di quattro spazi e cambia il significato del programma, o ottieni un `IndentationError`. Una scelta che obbliga tutti a scrivere codice ordinato, e che spiega perché i programmi Python si somigliano.

> **[DOMANDA ALLA CLASSE]** · scopo: errore tipico
> «Python è un linguaggio lento, eppure è il linguaggio dell'intelligenza artificiale. Come mai?»
> **Risposta:** perché le operazioni pesanti non le fa Python. Librerie come **NumPy** e **PyTorch** sono scritte in C/C++ (e altri linguaggi veloci); Python fa da «colla» che le mette insieme in modo leggibile. Conta più il tempo del programmatore che il tempo della CPU: si scrive in Python e si lascia il calcolo pesante al codice compilato.

> **[RICORDA]**
> - Un programma Python viene **analizzato** (token, albero), **tradotto in bytecode** e poi **eseguito dalla macchina virtuale**: CPython **compila e poi interpreta**.

### 2.3 I tipi in Python

↺ Python ha **tipizzazione dinamica e forte** (1.5): il tipo appartiene al **valore**, non alla variabile, e Python non converte da sé tipi incompatibili.

> **[ESEMPIO]** *Una variabile che cambia tipo*
> ```python
> x = 5          # x è un intero
> print(type(x)) # <class 'int'>
> x = "cinque"   # ora x è un testo: nessun errore
> print(type(x)) # <class 'str'>
> ```
> L'assegnazione può cambiare il tipo, ma un'**operazione** impossibile (`x + 1` con `x` testo) dà un `TypeError`.

In Python non conta tanto il **tipo** di un oggetto quanto **che cosa sa fare**. Se un oggetto ha le operazioni richieste, lo si può usare, qualunque sia il suo tipo: è il **duck typing** («se cammina come un'anatra e fa il verso dell'anatra, è un'anatra»). Per esempio `len()` funziona su testi, liste e dizionari, perché tutti hanno una lunghezza.

La tipizzazione dinamica rende il codice breve e flessibile, ma gli errori di tipo emergono solo a programma avviato. Per questo, dalla versione 3.5, si possono aggiungere **annotazioni di tipo** (*type hints*), per esempio `def somma(a: int, b: int) -> int:`. **L'interprete non le controlla**: servono a chi legge e a strumenti esterni (come *mypy*) che segnalano gli errori **prima** di eseguire. È la stessa idea di TypeScript (1.5): tipi facoltativi su un linguaggio dinamico.

> **[RICORDA]**
> - In Python il **tipo è del valore**, non della variabile; conta ciò che l'oggetto **sa fare** (*duck typing*) e i *type hints* sono **facoltativi** e non controllati dall'interprete.

### 2.4 Dove nascono gli errori

Un errore in un programma Python può nascere in **tre momenti** diversi, e capire quale è il primo passo per correggerlo.

- **Errore sintattico**: la frase non rispetta le regole del linguaggio. Viene trovato **prima che parta qualsiasi riga** del file, perché il file è analizzato per intero. Esempio: `if True` senza i due punti → `SyntaxError: expected ':'`.
- **Errore di esecuzione** (*runtime error*, o eccezione): la frase è corretta, ma l'operazione non si può fare. Viene trovato **quando quella riga viene eseguita**, dopo le righe precedenti. Esempi: `print(b)` con `b` mai definita → `NameError: name 'b' is not defined`; `1 / 0` → `ZeroDivisionError`; `5 + "a"` → `TypeError`.
- **Errore logico**: il programma gira senza segnalare nulla, ma **fa una cosa diversa da quella voluta**. Nessun messaggio lo trova: va cercato confrontando il risultato con quello atteso. Esempio: calcolare la media di due numeri con `a + b / 2` invece di `(a + b) / 2`.

> **[SCHEMA]** *I tre momenti degli errori*
> **Fa capire:** in che fase si scopre ciascun errore e che cosa vede il programmatore.
> Linea del tempo orizzontale con tre fasi: **prima dell'esecuzione** (analisi) → **durante l'esecuzione** → **dopo, guardando il risultato**. Sotto ogni fase un tipo di errore (sintattico · di esecuzione · logico) con il messaggio di esempio e un'icona: il primo e il secondo producono un messaggio, il terzo no.

> **[ESEMPIO]** *Leggere un messaggio di errore* ◆ applicazioni
> Il messaggio (*traceback*) si legge **dal fondo**: l'ultima riga dice **che tipo di errore** è e perché; sopra, il **numero di riga** e il punto in cui è accaduto. Con `print(b)` nella riga 4: `File "programma.py", line 4` · `NameError: name 'b' is not defined`. Chi impara a leggere questo messaggio risolve gran parte degli errori senza chiedere aiuto.

> **[DOMANDA ALLA CLASSE]** · scopo: errore tipico
> «Il programma parte, non dà nessun errore e stampa 7 invece di 5. Di che tipo di errore si tratta?»
> **Risposta:** un errore **logico**. Per Python il programma è corretto e l'esecuzione è riuscita: l'errore è nell'algoritmo o nella sua traduzione in codice, quindi l'interprete non può accorgersene.

> **[RICORDA]**
> - Gli errori sono **sintattici** (prima dell'esecuzione), **di esecuzione** (quando la riga viene eseguita) o **logici** (nessun messaggio: il risultato è sbagliato). Il messaggio di errore si legge **dal fondo**.


---

## 3. I paradigmi di programmazione

*Dopo aver visto come sono fatti i linguaggi, vediamo come si pensa un programma: lo stesso problema si può risolvere con modelli diversi, e Python permette di usarne più d'uno.*

### 3.1 Che cos'è un paradigma

Un **paradigma di programmazione** è **un modello di calcolo e uno stile con cui si descrive la soluzione di un problema in un programma**. In altre parole: non è un linguaggio, ma un **modo di ragionare**; un linguaggio può supportare uno o più paradigmi.

La distinzione più importante è tra due famiglie. Nei paradigmi **imperativi** il programma dice **come** arrivare al risultato: una sequenza di istruzioni che modificano i dati. Nei paradigmi **dichiarativi** il programma dice **che cosa** si vuole ottenere, e sarà il sistema a decidere come ottenerlo. ↺ Lo abbiamo già incontrato: l'SQL di 1.6 è dichiarativo («voglio i nomi degli studenti con voto maggiore di 6», senza dire come cercarli), e lo sono anche HTML e CSS (descrivono una pagina, non i passi per disegnarla).

> **[SCHEMA]** *La mappa dei paradigmi*
> **Fa capire:** come si collocano i paradigmi del capitolo e in quale famiglia stanno.
> Albero a due rami. **Imperativo** («come») → **strutturato** (3.2) → **a oggetti** (3.3). **Dichiarativo** («che cosa») → **funzionale** (3.4) e **logico** (3.5). In basso una striscia «**Python**» che attraversa i rami e li tocca tutti tranne il logico, con la scritta *multi-paradigma*.
> Didascalia: la divisione non è netta; il paradigma a oggetti viene spesso ricondotto all'imperativo, ma i suoi concetti (3.3) sono tanti da meritare uno spazio a parte.

**Python è un linguaggio multi-paradigma**: permette di scrivere in stile imperativo, a oggetti e in buona parte funzionale. Di solito si mescolano a seconda del problema; nei prossimi sottocapitoli vediamo che cosa porta ciascun paradigma.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «`SELECT nome FROM studenti WHERE voto > 6;` dice alla macchina come cercare i nomi o che cosa vogliamo ottenere?»
> **Risposta:** dice **che cosa** vogliamo. Come cercare (scorrere la tabella, usare un indice) lo decide il sistema di gestione della base di dati: è un linguaggio dichiarativo.

> **[RICORDA]**
> - Un **paradigma** è un **modo di ragionare** sul programma: **imperativo** = dico *come*, **dichiarativo** = dico *che cosa*. Python ne supporta più di uno.

### 3.2 Imperativo e strutturato

Nel paradigma **imperativo** un programma è **una sequenza di istruzioni che modificano lo stato**. Lo **stato** è l'insieme dei valori che le variabili contengono in un dato momento; l'**assegnazione** (`s = s + 1`) è l'istruzione che lo cambia. Il modello è quello della macchina di von Neumann (Prima): memoria che si modifica, istruzioni eseguite una dopo l'altra.

Il paradigma **strutturato** è **uno stile imperativo in cui il flusso di esecuzione si descrive solo con tre costrutti: sequenza, selezione (`if`) e iterazione (`while`, `for`)**. In altre parole: niente salti da un punto all'altro del programma; ogni blocco ha un inizio e una fine chiari.

> **[ESEMPIO]** *Somma dei quadrati dei numeri pari (imperativo strutturato)*
> ```python
> numeri = [1, 2, 3, 4, 5, 6]
> totale = 0
> for n in numeri:          # iterazione
>     if n % 2 == 0:        # selezione
>         totale += n * n   # cambia lo stato
> print(totale)             # 56
> ```
> Lo stesso problema tornerà in 3.3, 3.4 e 3.6 negli altri paradigmi.

> **[NELLA STORIA]** *Perché il «goto» è stato abolito*
> Nei primi linguaggi si saltava a un'altra riga con un'istruzione `goto` e i programmi complicati diventavano «spaghetti»: non si capiva più in che ordine venissero eseguiti.
> **1966**: gli italiani **Corrado Böhm** e **Giuseppe Jacopini** dimostrano che **ogni programma si può riscrivere usando solo sequenza, selezione e iterazione**: il `goto` non serve.
> **1968**: l'olandese **Edsger Dijkstra** pubblica la lettera «Go To Statement Considered Harmful» (il `goto` è pericoloso) e porta la discussione a tutta la comunità. Da qui nasce la programmazione strutturata.
> **[FOTO]** *Corrado Böhm* · di riconoscimento
> ![Corrado Böhm](https://commons.wikimedia.org/wiki/Special:FilePath/CorradoBoemETAPS2013_2013-03-22_0.33.36.jpg?width=500)
> Fonte: Wikimedia Commons, File:CorradoBoemETAPS2013 2013-03-22 0.33.36.jpg (foto di un evento, ETAPS 2013: Böhm è l'anziano che taglia la torta, non è un ritratto; da sostituire se Patrick ne ha uno migliore; licenza da controllare)
> **[FOTO]** *Edsger Dijkstra* · di riconoscimento
> ![Edsger Dijkstra](https://commons.wikimedia.org/wiki/Special:FilePath/Edsger_Wybe_Dijkstra.jpg?width=500)
> Fonte: Wikimedia Commons, File:Edsger Wybe Dijkstra.jpg
> **[IMMAGINE DA CERCARE]** *Giuseppe Jacopini*: nessun ritratto libero trovato su Commons; se Patrick ne ha uno, indicarlo, altrimenti si omette.

> **[ERRORE TIPICO]**
> ✗ «Il programma strutturato è quello che usa le funzioni.»
> ✓ Strutturato riguarda il **flusso di controllo**: si usano solo sequenza, selezione e iterazione, senza salti. Le funzioni sono un altro strumento (che serve a suddividere il programma in parti) e si usano anche negli altri paradigmi.

> **[RICORDA]**
> - Nel paradigma **imperativo** si cambia lo **stato** con istruzioni in sequenza; nello stile **strutturato** basta **sequenza, selezione e iterazione** (Böhm–Jacopini, 1966).

### 3.3 A oggetti

Nella programmazione **a oggetti** (*OOP*, *Object-Oriented Programming*) **un programma è un insieme di oggetti che contengono dati e operazioni, e che collaborano scambiandosi messaggi**. Un **oggetto** è **un'entità che unisce dati (attributi) e le funzioni che agiscono su di essi (metodi)**. Una **classe** è **il modello da cui si creano gli oggetti**: descrive quali attributi e quali metodi avranno. In altre parole: la classe è lo stampo, gli oggetti sono i biscotti.

I quattro concetti da conoscere:
- **incapsulamento**: i dati di un oggetto si modificano solo attraverso i suoi metodi, così da proteggerli da usi scorretti;
- **ereditarietà**: una classe può **derivare** da un'altra, riutilizzandone attributi e metodi e aggiungendone di nuovi;
- **polimorfismo**: lo stesso metodo (per esempio `verso()`) fa cose diverse a seconda dell'oggetto su cui viene chiamato;
- **astrazione**: dell'oggetto si usa ciò che fa, non come è fatto dentro.

> **[ESEMPIO]** *Classi e oggetti in Python*
> ```python
> class Animale:
>     def __init__(self, nome):     # costruttore: crea l'oggetto
>         self.nome = nome          # attributo
>     def verso(self):              # metodo
>         return "..."
>
> class Cane(Animale):              # ereditarietà
>     def verso(self):
>         return "Bau"
>
> class Gatto(Animale):
>     def verso(self):
>         return "Miao"
>
> for a in [Cane("Rex"), Gatto("Tom")]:
>     print(a.nome, a.verso())      # polimorfismo: Rex Bau / Tom Miao
> ```
> In Python l'incapsulamento è una **convenzione**: un attributo che comincia con `_` indica «non toccare da fuori», ma nulla lo impedisce davvero (a differenza di Java).

> **[ESEMPIO]** *Somma dei quadrati dei numeri pari, ad oggetti*
> ```python
> class Calcolatore:
>     def __init__(self, numeri):
>         self.numeri = numeri
>     def somma_quadrati_pari(self):
>         totale = 0
>         for n in self.numeri:
>             if n % 2 == 0:
>                 totale += n * n
>         return totale
>
> print(Calcolatore([1, 2, 3, 4, 5, 6]).somma_quadrati_pari())   # 56
> ```
> Il calcolo è lo stesso: cambia il modo di organizzare il codice, con dati e operazioni **riuniti nello stesso oggetto**.

> **[NELLA STORIA]** *Da Simula a Smalltalk*
> Il primo linguaggio con classi e oggetti è **Simula** (anni Sessanta, versione definitiva Simula 67), creato in Norvegia da **Ole-Johan Dahl** e **Kristen Nygaard** per simulare sistemi reali (traffico, porti). Negli anni Settanta **Alan Kay** e il suo gruppo allo Xerox PARC sviluppano **Smalltalk**, dove *tutto* è un oggetto, e Kay diffonde l'espressione «programmazione a oggetti». Da qui discendono C++, Java e, in parte, Python.
> **[FOTO]** *Kristen Nygaard* · di riconoscimento
> ![Kristen Nygaard](https://commons.wikimedia.org/wiki/Special:FilePath/Kristen-Nygaard-SBLP-1997-head.png?width=400)
> Fonte: Wikimedia Commons, File:Kristen-Nygaard-SBLP-1997-head.png
> **[FOTO]** *Alan Kay* · di riconoscimento
> ![Alan Kay](https://commons.wikimedia.org/wiki/Special:FilePath/Alan_Kay.jpg?width=400)
> Fonte: Wikimedia Commons, File:Alan Kay.jpg
> **[FOTO]** *L'ambiente Smalltalk* · da guardare nei dettagli
> Didascalia: schermata dell'ambiente Smalltalk su Xerox Alto, con finestre e menu: l'interfaccia a finestre e gli oggetti nascono insieme.
> ![Ambiente Smalltalk su Xerox Alto](https://commons.wikimedia.org/wiki/Special:FilePath/Alto-smalltalk.png?width=600)
> Fonte: Wikimedia Commons, File:Alto-smalltalk.png
> **[IMMAGINE DA CERCARE]** *Ole-Johan Dahl*: nessun ritratto trovato su Commons.

> **Da segnalare a Patrick:** qui l'OOP è scritta come **vera introduzione** (oggetti, classi, i quattro concetti). Se gli studenti la vedono già altrove (per esempio con Java), questo sottocapitolo diventa un richiamo e si accorcia.

> **[RICORDA]**
> - Nella **programmazione a oggetti** dati e operazioni stanno insieme in **oggetti**, creati da **classi**; i concetti chiave sono **incapsulamento, ereditarietà, polimorfismo**.

### 3.4 Funzionale

Nel paradigma **funzionale** **un programma è una composizione di funzioni che trasformano dei valori, senza modificare uno stato**. Il modello non è la memoria che cambia, ma la **funzione matematica**: gli stessi argomenti danno sempre lo stesso risultato.

Le idee principali:
- la **funzione è un valore**: si può memorizzare in una variabile, passare come argomento a un'altra funzione, restituire come risultato. Una funzione che accetta o restituisce funzioni si dice di **ordine superiore**;
- le **funzioni pure** non modificano nulla fuori da sé e non dipendono da nulla di esterno: per questo sono facili da verificare e da eseguire in parallelo;
- i dati sono **immutabili**: invece di cambiare una lista, se ne costruisce una nuova.

Le tre operazioni classiche sulle collezioni sono **map** (applica una funzione a ogni elemento), **filter** (tiene solo gli elementi che soddisfano una condizione) e **reduce** (riduce una collezione a un solo valore, per esempio sommandola). Una **funzione lambda** è una funzione senza nome, scritta in una riga: `lambda n: n * n`.

> **[ESEMPIO]** *Somma dei quadrati dei numeri pari, in stile funzionale*
> ```python
> numeri = [1, 2, 3, 4, 5, 6]
> pari     = filter(lambda n: n % 2 == 0, numeri)   # tiene i pari
> quadrati = map(lambda n: n * n, pari)             # li eleva al quadrato
> print(sum(quadrati))                              # 56
> ```
> Nessuna variabile viene modificata: ogni passaggio produce un valore nuovo.

In Python lo stile funzionale è spesso più leggibile con una **comprehension** (*list comprehension*): `sum(n * n for n in numeri if n % 2 == 0)`, che dà ancora 56. I **generatori** (`yield`) producono i valori **uno alla volta, solo quando servono**, senza costruire tutta la lista in memoria.

> **[NELLA STORIA]** *Il λ-calcolo*
> Negli anni Trenta il logico americano **Alonzo Church** inventa il **λ-calcolo** (*lambda calculus*), un modello di calcolo basato solo sulle funzioni, equivalente alla macchina di Turing (↺ la computabilità è nel modulo di Quarta). Su questa idea si basa **Lisp** (1958) e, molto più tardi, linguaggi come Haskell. La parola `lambda` di Python viene da qui.
> **[IMMAGINE DA CERCARE]** *Alonzo Church*: nessun ritratto libero trovato su Commons.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «In Python si può passare una funzione come argomento a un'altra funzione?»
> **Risposta:** sì, in Python le funzioni sono valori come i numeri. Per esempio `map(str.upper, ["a", "b"])` passa la funzione `str.upper` a `map` e dà `["A", "B"]`.

> **[RICORDA]**
> - Nel paradigma **funzionale** si **compongono funzioni** (*map, filter, reduce*) senza modificare lo stato: la **funzione è un valore** e le funzioni **pure** non hanno effetti nascosti.

### 3.5 Logica

↺ In Seconda abbiamo già scritto fatti e regole con **DLV**. Qui lo guardiamo come **paradigma**: un modo diverso di pensare un programma.

Nel paradigma **logico** **un programma è una base di conoscenza di fatti e regole, e la soluzione la trova un motore di inferenza**. In altre parole: il programmatore non scrive i passi, scrive **che cosa è vero** del problema; la macchina deduce il resto. È il paradigma più dichiarativo di tutti.

I pezzi sono tre:
- i **fatti**: ciò che si sa (`genitore(anna, marco).`: Anna è genitore di Marco);
- le **regole**: come dedurre fatti nuovi (`antenato(X, Y) :- genitore(X, Y).` e `antenato(X, Y) :- genitore(X, Z), antenato(Z, Y).`: X è antenato di Y se ne è genitore, oppure se è genitore di un Z che è antenato di Y);
- le **interrogazioni** (*query*): ciò che si vuole sapere (`?- antenato(anna, Y).`: di chi è antenata Anna?).

Il **motore di inferenza** prova le regole una dopo l'altra, e se una strada non porta a nulla **torna indietro** e ne prova un'altra: è il **backtracking**. Per questo il programmatore non scrive nessun ciclo.

> **[SCHEMA]** *Come ragiona il motore di inferenza*
> **Fa capire:** che il programma contiene solo conoscenza e che la risposta si ottiene per deduzione.
> Tre riquadri: **Base di conoscenza** (fatti `genitore(anna, marco)`, `genitore(marco, sara)`; regole di `antenato`) · **Motore di inferenza** (prova le regole, torna indietro) · **Risposta** (`Y = marco`, `Y = sara`). Frecce da «Base» a «Motore» e da «Motore» a «Risposta»; sopra «Domanda: `antenato(anna, Y)`».

> **[ESEMPIO]** *Quando conviene* ◆ applicazioni
> Il paradigma logico è adatto a problemi di **ragionamento su regole e relazioni**: sistemi esperti, pianificazione, orari e assegnazioni con vincoli, analisi del linguaggio naturale. È poco adatto a calcoli numerici pesanti o a programmi con molta interazione.

> **[NELLA STORIA]** *Prolog*
> Il linguaggio logico più famoso, **Prolog** (*PROgrammation en LOGique*), nasce nel **1972** a Marsiglia, per opera di **Alain Colmerauer** e Philippe Roussel, nell'ambito di studi sull'elaborazione del linguaggio naturale; la base teorica è la logica dei predicati, usata anche da Robert Kowalski.
> **[FOTO]** *Alain Colmerauer* · di riconoscimento
> ![Alain Colmerauer](https://commons.wikimedia.org/wiki/Special:FilePath/A-Colmerauer_web-800x423.jpg?width=500)
> Fonte: Wikimedia Commons, File:A-Colmerauer web-800x423.jpg (ritratto in bianco e nero; il nome del file indica Colmerauer, da riconfermare sulla pagina del file)
> **[IMMAGINE DA CERCARE]** *Una schermata di Prolog (ad esempio SWI-Prolog)*: nessuna immagine adatta trovata su Commons.

> **Da segnalare a Patrick:** la sintassi `:-` è molto simile a quella di DLV vista in Seconda. Le due tecnologie però **ragionano in modo diverso** (Prolog procede per interrogazione e backtracking, DLV calcola tutte le soluzioni insieme): in aula basta dire che l'idea di fatti-e-regole è la stessa.

> **[DOMANDA ALLA CLASSE]** · scopo: errore tipico
> «In un programma logico, il programmatore deve scrivere come cercare la risposta?»
> **Risposta:** no. Scrive i **fatti** e le **regole**, la ricerca è del motore di inferenza. Il programmatore deve però scrivere le regole in modo corretto: regole sbagliate o mancanti portano a risposte sbagliate o incomplete.

> **[RICORDA]**
> - Nel paradigma **logico** si scrivono **fatti e regole** e si pone una **domanda**: il **motore di inferenza** trova la risposta per deduzione e backtracking.

### 3.6 Lo stesso problema in più paradigmi

Mettiamo a confronto ciò che abbiamo visto con lo stesso problema: **la somma dei quadrati dei numeri pari di una lista** (risultato 56 per `[1, 2, 3, 4, 5, 6]`).

> **[SCHEMA]** *Lo stesso problema, quattro paradigmi* (tre blocchi di codice affiancati, già verificati, più uno descritto a parole)
> **Imperativo** (3.2): ciclo `for` con variabile `totale` che cambia.
> **A oggetti** (3.3): classe `Calcolatore` con il metodo `somma_quadrati_pari`.
> **Funzionale** (3.4): `sum(map(lambda n: n * n, filter(lambda n: n % 2 == 0, numeri)))`.
> **Logico** (a parole): «un numero appartiene al risultato se è nella lista ed è pari; il totale è la somma dei quadrati di questi numeri». Si descrive il problema, non i passi.
> Sotto una riga di sintesi: **imperativo** = come, passo per passo · **a oggetti** = dati e operazioni insieme · **funzionale** = funzioni che si compongono · **logico** = che cosa è vero.

**Quando conviene quale.** ◆ applicazioni Non esiste un paradigma migliore: dipende dal problema.
- **Imperativo**: programmi brevi e sequenze di operazioni, controllo diretto del flusso.
- **A oggetti**: programmi grandi con molte entità che hanno dati e comportamenti (videogiochi, interfacce grafiche, gestionali).
- **Funzionale**: trasformazione di collezioni di dati, elaborazioni da eseguire in parallelo (*data science*).
- **Logico**: ragionamento su regole e vincoli.

**Imparare un nuovo linguaggio.** Chi conosce i paradigmi non ricomincia da zero: in ogni linguaggio ritrova le stesse domande, cioè **come si dichiarano le variabili e i tipi** (1.5), **come si scrivono selezione e iterazione**, **come si definiscono le funzioni**, **quali collezioni di dati esistono**, **come si organizza il codice (classi, moduli)**, **come viene eseguito il programma** (1.4) **e come si gestiscono gli errori** (2.4). È questo il vantaggio promesso in 1.1.

> **[RICORDA]**
> - Lo **stesso problema** si può risolvere in più paradigmi; **si sceglie quello adatto** e, in Python, si possono **combinare**.

---

## Linea del tempo

*Facoltativa: si può togliere senza perdere nulla del modulo.*

> **[TABELLA]** *Dalle origini a oggi*
> | Quando | Chi | Che cosa | Cap. |
> |---|---|---|---|
> | Anni Trenta | Alonzo Church | λ-calcolo | 3.4 |
> | 1958 | John McCarthy | Lisp, linguaggio funzionale | 3.4 |
> | Anni Sessanta | Ole-Johan Dahl, Kristen Nygaard | Simula, primo linguaggio a oggetti | 3.3 |
> | 1966 | Corrado Böhm, Giuseppe Jacopini | Teorema della programmazione strutturata | 3.2 |
> | 1968 | Edsger Dijkstra | «Go To Statement Considered Harmful» | 3.2 |
> | 1972 | Alain Colmerauer (con Philippe Roussel) | Prolog | 3.5 |
> | Anni Settanta | Alan Kay e gruppo Xerox PARC | Smalltalk | 3.3 |
> | 1991 | Guido van Rossum | Prima versione pubblica di Python | 2.1 |
> | 2008 | Python Software Foundation | Python 3 | 2.1 |
> | 2012 | Microsoft (Anders Hejlsberg) | TypeScript | 1.5 |
