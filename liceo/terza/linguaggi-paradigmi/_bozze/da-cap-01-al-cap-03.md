# Materiale tolto dal capitolo 1 il 18/11/2026

Il capitolo 1 è diventato «Dal problema al programma» e il capitolo 2 «Dal programma all'esecuzione». I paragrafi su tipizzazione e scopo (compresa la SQL injection) vanno nel **capitolo 3, «Classificazione dei linguaggi»** (insieme ai paradigmi). Il nome delle figure è quello vecchio (F1.5.x, F1.6.x): si rinumera quando il capitolo 3 si scrive. Il «1.7» (stesso programma in C, Java e Python) è stato riscritto come 2.4.

---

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


---

## Il vecchio 1.7 (ora 2.4, riscritto)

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


---

## Voci del vecchio «Ricorda» che vanno nel capitolo 3

- La **tipizzazione** si descrive con due domande: **quando** si controllano i tipi (statica o dinamica) e **quanto severamente** (forte o debole). **Python è dinamico e forte.**
- Molti linguaggi sono **specializzati**: si sceglie in base al lavoro da fare, alle prestazioni, alle librerie e alla comunità; Python è **di uso generale**.
