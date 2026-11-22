window.AULA = {
 "modulo": "Python e linguaggi di programmazione",
 "n": "02",
 "titolo": "Dal programma all'esecuzione",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Dal programma all’esecuzione",
   "sotto": "Che cosa succede a un programma dopo che lo abbiamo scritto.",
   "foto": {
    "src": "assets/foto-slide/cap-02-copertina.svg",
    "tit": "",
    "alt": "Dal sorgente al processo: il file, l’eseguibile e lo stack"
   }
  },
  {
   "tipo": "sezione",
   "num": "2.1",
   "titolo": "Dentro il traduttore",
   "sotto": "Che cosa fa il traduttore prima di produrre qualsiasi istruzione?",
   "icona": "scan-text"
  },
  {
   "tipo": "anim",
   "titolo": "Una riga attraversa le fasi della traduzione",
   "id": "f-fasi",
   "occhiello": "2.1 · Il traduttore"
  },
  {
   "tipo": "flusso",
   "titolo": "Le quattro fasi della traduzione",
   "blocchi": [
    {
     "titolo": "Analisi lessicale",
     "testo": "spezza il testo in **token**: nomi, numeri, operatori, parole riservate"
    },
    {
     "titolo": "Analisi sintattica",
     "testo": "controlla l’ordine dei token con la **grammatica** e ricava l’**albero sintattico**"
    },
    {
     "titolo": "Analisi semantica",
     "testo": "controlla che il programma abbia senso: variabili esistenti, operazioni possibili"
    },
    {
     "titolo": "Generazione del codice",
     "testo": "produce le istruzioni di arrivo: linguaggio macchina o bytecode",
     "tono": "fine"
    }
   ],
   "sotto": [
    "prima, molti compilatori **ottimizzano**: riscrivono il programma in una forma più veloce che dice la stessa cosa"
   ],
   "occhiello": "2.1 · Il traduttore"
  },
  {
   "tipo": "definizione",
   "titolo": "Albero sintattico",
   "frase": "L’**albero sintattico** è **la rappresentazione ad albero della struttura grammaticale di un programma: ogni nodo è un costrutto del linguaggio (un’istruzione, un’espressione, un operatore) e i suoi figli sono i costrutti di cui è composto**.",
   "occhiello": "2.1 · Il traduttore"
  },
  {
   "tipo": "tabella",
   "titolo": "I quattro tipi di errore",
   "righe": [
    [
     "Errore",
     "Che cosa non va",
     "Esempio",
     "Quando emerge"
    ],
    [
     "**Di sintassi**",
     "il testo non rispetta la grammatica del linguaggio",
     "`print(\"ciao\"` (manca la parentesi)",
     "prima dell’esecuzione, nelle fasi di analisi"
    ],
    [
     "**Semantico**",
     "la riga è scritta bene ma non ha senso",
     "usare una variabile che non esiste",
     "dipende dal linguaggio: prima in C e in Java, quando la riga viene eseguita in Python"
    ],
    [
     "**A tempo di esecuzione**",
     "il programma è corretto, ma incontra una situazione impossibile",
     "`10 / 0`; leggere il settimo voto di un elenco di cinque",
     "solo durante l’esecuzione"
    ],
    [
     "**Logico**",
     "il programma gira, ma fa una cosa diversa da quella voluta",
     "`voto &lt; massimo` al posto di `voto &gt; massimo`",
     "mai da solo: lo scopre chi controlla il risultato"
    ]
   ],
   "occhiello": "2.1 · Il traduttore"
  },
  {
   "tipo": "domanda",
   "testo": "Di che tipo è l’errore se si stampa voti[3] e l’elenco ha solo tre voti?",
   "risposta": "È un errore **a tempo di esecuzione** (in Python un `IndexError`). La sintassi è giusta e anche il senso della riga lo è; ma l’elenco ha tre voti, in posizione 0, 1 e 2, e la posizione 3 non esiste. Il traduttore non può saperlo in generale, perché la lunghezza di un elenco può cambiare mentre il programma gira: lo scopre solo l’esecuzione."
  },
  {
   "tipo": "sezione",
   "num": "2.2",
   "titolo": "Dal file al processo",
   "sotto": "Che cosa serve, dopo la compilazione, perché il programma parta?",
   "icona": "link"
  },
  {
   "tipo": "definizione",
   "titolo": "Collegamento",
   "frase": "Il **collegamento** (*linking*) è **la fase in cui un programma chiamato collegatore (*linker*) unisce i file oggetto e le librerie in un unico eseguibile, sostituendo a ogni chiamata a una funzione esterna l’indirizzo in cui quella funzione si trova**.",
   "parti": [
    [
     "package",
     "**Dentro l’eseguibile**: la libreria è copiata nel file"
    ],
    [
     "share-2",
     "**In un file a parte**, condiviso da più programmi (le *DLL* di Windows, i file *.so* di Linux): il collegamento si completa quando il programma parte"
    ]
   ],
   "occhiello": "2.2 · Dal file al processo"
  },
  {
   "tipo": "flusso",
   "titolo": "Che cosa fa il sistema operativo all’avvio",
   "blocchi": [
    {
     "titolo": "1",
     "testo": "copia il codice dell’eseguibile nella memoria",
     "icona": "hard-drive"
    },
    {
     "titolo": "2",
     "testo": "prepara l’area di cui il programma ha bisogno",
     "icona": "layout-panel-top"
    },
    {
     "titolo": "3",
     "testo": "dice alla CPU di partire dalla prima istruzione",
     "icona": "play",
     "tono": "fine"
    }
   ],
   "sotto": [
    "un file fermo sul disco non fa niente: per farlo girare lo deve **caricare in memoria** il sistema operativo"
   ],
   "occhiello": "2.2 · Dal file al processo"
  },
  {
   "tipo": "definizione",
   "titolo": "Processo",
   "frase": "Un **processo** è **un programma in esecuzione: l’eseguibile caricato in memoria insieme alle risorse che il sistema operativo gli assegna (un’area di memoria, i file aperti, il tempo di CPU)**.",
   "occhiello": "2.2 · Dal file al processo"
  },
  {
   "tipo": "flusso",
   "titolo": "Dal sorgente al processo",
   "blocchi": [
    {
     "titolo": "Sorgente",
     "testo": "somma.c"
    },
    {
     "titolo": "Codice oggetto",
     "testo": "somma.o"
    },
    {
     "titolo": "Eseguibile",
     "testo": "somma"
    },
    {
     "titolo": "Processo",
     "testo": "in memoria, in esecuzione",
     "tono": "fine"
    }
   ],
   "frecce": [
    "si compila",
    "si collega",
    "si carica"
   ],
   "occhiello": "2.2 · Dal file al processo"
  },
  {
   "tipo": "domanda",
   "testo": "Apro due volte lo stesso editor di testo e ho due finestre. Quanti programmi e quanti processi ci sono?",
   "risposta": "Un programma e due processi. Il programma è uno solo, il file eseguibile; ogni avvio crea un processo nuovo, con la sua memoria, indipendente dall’altro."
  },
  {
   "tipo": "sezione",
   "num": "2.3",
   "titolo": "Il programma in memoria",
   "sotto": "Come occupa la memoria un programma mentre gira?",
   "icona": "memory-stick"
  },
  {
   "tipo": "schema",
   "titolo": "Le aree di memoria di un processo",
   "sel": "#s-memoria",
   "occhiello": "2.3 · La memoria"
  },
  {
   "tipo": "definizione",
   "titolo": "Stack",
   "frase": "Lo **stack** è **l’area di memoria in cui il processo conserva, per ogni funzione in esecuzione, un blocco (il *frame*) con i parametri, le variabili locali e l’indirizzo a cui tornare; i frame si impilano a ogni chiamata e si tolgono a ogni ritorno, e l’ultimo arrivato è il primo a uscire**.",
   "occhiello": "2.3 · La memoria"
  },
  {
   "tipo": "codice",
   "titolo": "Tre funzioni che si chiamano a catena",
   "html": "<span class=\"k\">#include</span> &lt;stdio.h&gt;\n\n<span class=\"k\">int</span> quadrato(<span class=\"k\">int</span> n) {\n    <span class=\"k\">return</span> n * n;\n}\n\n<span class=\"k\">int</span> somma_quadrati(<span class=\"k\">int</span> a, <span class=\"k\">int</span> b) {\n    <span class=\"k\">return</span> quadrato(a) + quadrato(b);\n}\n\n<span class=\"k\">int</span> main(<span class=\"k\">void</span>) {\n    <span class=\"k\">printf</span>(<span class=\"s\">\"%d\\n\"</span>, somma_quadrati(<span class=\"a\">3</span>, <span class=\"a\">4</span>));\n    <span class=\"k\">return</span> <span class=\"a\">0</span>;\n}",
   "note": [
    [
     "phone-call",
     "`main` chiama `somma_quadrati`"
    ],
    [
     "repeat",
     "che chiama due volte `quadrato`"
    ]
   ],
   "occhiello": "2.3 · La memoria"
  },
  {
   "tipo": "anim",
   "titolo": "La pila durante le chiamate",
   "id": "f-pila",
   "occhiello": "2.3 · La memoria"
  },
  {
   "tipo": "domanda",
   "testo": "Che cosa succede se una funzione richiama sé stessa senza mai fermarsi?",
   "risposta": "A ogni chiamata si aggiunge un blocco allo stack, e lo stack ha una dimensione limitata: prima o poi si riempie. È lo *stack overflow*: in C il sistema operativo interrompe il programma, in Python compare un `RecursionError`. È un errore a tempo di esecuzione, di quelli del 2.1."
  },
  {
   "tipo": "definizione",
   "titolo": "Heap",
   "frase": "L’**heap** è **l’area di memoria da cui il programma ottiene, durante l’esecuzione, blocchi di dimensione e durata scelte da lui, che restano occupati finché non vengono liberati**.",
   "occhiello": "2.3 · La memoria"
  },
  {
   "tipo": "casi",
   "titolo": "Chi libera la memoria dell’heap?",
   "casi": [
    {
     "testo": "la libera il **programmatore**: *malloc* chiede un blocco, *free* lo restituisce. Se dimentica, resta occupato (*memory leak*); se lo usa dopo, il programma è imprevedibile",
     "icona": "wrench",
     "tono": "forse",
     "etichetta": "In C (livello medio)"
    },
    {
     "testo": "il **garbage collector** libera da solo gli oggetti che nessuna parte del programma può più raggiungere; gli oggetti stanno nell’heap e le variabili nello stack contengono solo riferimenti",
     "icona": "recycle",
     "tono": "si",
     "etichetta": "In Java e Python (alto livello)"
    }
   ],
   "aClic": true,
   "occhiello": "2.3 · La memoria"
  },
  {
   "tipo": "sezione",
   "num": "2.4",
   "titolo": "Lo stesso programma in C, Java e Python",
   "sotto": "Che cosa cambia scrivendo lo stesso programma in tre linguaggi?",
   "icona": "columns-3"
  },
  {
   "tipo": "schema",
   "titolo": "Somma da 1 a n in tre linguaggi",
   "sel": "#s-somma",
   "occhiello": "2.4 · C, Java e Python"
  },
  {
   "tipo": "tabella",
   "titolo": "Dal sorgente al processo, nei tre linguaggi",
   "righe": [
    [
     "",
     "C",
     "Java",
     "Python"
    ],
    [
     "**Come si avvia**",
     "`gcc somma.c -o somma`, poi `./somma`",
     "`javac Somma.java`, poi `java Somma`",
     "`python somma.py`"
    ],
    [
     "**Che cosa produce la traduzione**",
     "un **eseguibile nativo**, in linguaggio macchina",
     "un file di **bytecode** (`Somma.class`)",
     "**bytecode**, in memoria, a ogni avvio"
    ],
    [
     "**Processo che parte**",
     "il programma stesso",
     "la **macchina virtuale** Java (JVM), che esegue il bytecode",
     "l’**interprete** Python (CPython), che esegue il bytecode"
    ],
    [
     "**Memoria dell’heap**",
     "liberata dal programmatore",
     "liberata dal garbage collector",
     "liberata dal garbage collector"
    ]
   ],
   "occhiello": "2.4 · C, Java e Python"
  },
  {
   "tipo": "domanda",
   "testo": "Nel sorgente cambi n da 10 a 20. Che cosa devi fare, in C e in Python, per vedere il nuovo risultato?",
   "risposta": "In C bisogna **ricompilare** (e ricollegare): l’eseguibile contiene ancora il vecchio programma, quindi rilanciarlo non basta. In Python basta salvare e rilanciare, perché l’interprete traduce di nuovo il sorgente a ogni avvio. In Java bisogna ricompilare con `javac` e poi rilanciare."
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
