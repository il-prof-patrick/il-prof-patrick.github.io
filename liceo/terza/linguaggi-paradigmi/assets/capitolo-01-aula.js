window.AULA = {
 "modulo": "Linguaggi e paradigmi",
 "n": "01",
 "titolo": "I linguaggi di programmazione",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "I linguaggi di programmazione",
   "sotto": "Perché esistono tanti linguaggi, in che cosa si distinguono e come si sceglie quello adatto.",
   "foto": {
    "src": "assets/foto-slide/cap-01-copertina.svg",
    "tit": "",
    "alt": "La stessa somma in Python, in assembly e in linguaggio macchina"
   }
  },
  {
   "tipo": "sezione",
   "num": "1.1",
   "titolo": "Di che cosa parliamo",
   "sotto": "Che cosa sta tra il nostro modo di ragionare e le istruzioni della macchina?",
   "icona": "code"
  },
  {
   "tipo": "flusso",
   "titolo": "Tra le persone e la macchina",
   "blocchi": [
    {
     "titolo": "Noi",
     "testo": "ragioniamo **per problemi**: «ordina questa lista», «trova il percorso più breve»",
     "icona": "user"
    },
    {
     "titolo": "Il linguaggio",
     "testo": "di programmazione: il traduttore che sta **in mezzo**",
     "icona": "code",
     "tono": "fine"
    },
    {
     "titolo": "La macchina",
     "testo": "sa eseguire solo **istruzioni elementari**: sommare, spostare un dato, confrontare due valori",
     "icona": "cpu"
    }
   ],
   "occhiello": "1.1 · Di che cosa parliamo"
  },
  {
   "tipo": "definizione",
   "titolo": "Linguaggio di programmazione",
   "frase": "Un **linguaggio di programmazione** è **un linguaggio formale, con sintassi e semantica stabilite in modo esplicito, i cui enunciati descrivono un algoritmo in una forma che un computer può eseguire, direttamente o dopo una traduzione**.",
   "occhiello": "1.1 · Di che cosa parliamo"
  },
  {
   "tipo": "gettoni",
   "titolo": "Perché conoscere le differenze",
   "gettoni": [],
   "perche": [
    [
     "map-pin",
     "Dove un programma gira",
     "uno *script* Python funziona su Windows, Mac e Linux; un eseguibile per Windows non parte su un Mac"
    ],
    [
     "gauge",
     "Quanto è veloce",
     "dipende da come il linguaggio viene tradotto ed eseguito"
    ],
    [
     "bug",
     "Che errori si possono fare",
     "alcuni si scoprono prima di partire, altri a metà esecuzione"
    ]
   ],
   "occhiello": "1.1 · Di che cosa parliamo"
  },
  {
   "tipo": "flusso",
   "titolo": "Le tre tappe del modulo",
   "blocchi": [
    {
     "titolo": "Capitolo 1",
     "testo": "come si classificano i linguaggi: livello, esecuzione, tipi, scopo",
     "icona": "layers"
    },
    {
     "titolo": "Capitolo 2",
     "testo": "come funziona **Python**, il linguaggio che useremo",
     "icona": "file-code"
    },
    {
     "titolo": "Capitolo 3",
     "testo": "i **paradigmi**: i diversi modi di pensare e organizzare un programma",
     "icona": "git-branch"
    }
   ],
   "occhiello": "1.1 · Di che cosa parliamo"
  },
  {
   "tipo": "sezione",
   "num": "1.2",
   "titolo": "Linguaggio macchina e assembly",
   "sotto": "Qual è il linguaggio che la macchina capisce davvero?",
   "icona": "cpu"
  },
  {
   "tipo": "definizione",
   "titolo": "Linguaggio macchina",
   "frase": "Il **linguaggio macchina** è **il linguaggio formato dalle istruzioni dell’ISA di una CPU, codificate in sequenze di bit, che quella CPU esegue direttamente**.",
   "parti": [
    [
     "cpu",
     "**CPU diverse hanno linguaggi macchina diversi**: quello dei PC (famiglia *x86*) non è quello dei telefoni (famiglia *ARM*)"
    ]
   ],
   "occhiello": "1.2 · Macchina e assembly"
  },
  {
   "tipo": "definizione",
   "titolo": "Assembly",
   "frase": "L’**assembly** è **un linguaggio che rappresenta ogni istruzione macchina con un nome leggibile, il *mnemonico*, e i suoi dati con nomi di registri o di valori**. Un programma chiamato **assemblatore** lo traduce in linguaggio macchina.",
   "occhiello": "1.2 · Macchina e assembly"
  },
  {
   "tipo": "anatomia",
   "titolo": "Un’istruzione assembly",
   "codice": "add x5, x6, x7",
   "parti": [
    [
     "add",
     "codice operativo (*opcode*)",
     "che cosa fare: sommare"
    ],
    [
     "x5",
     "operando",
     "il registro dove va il risultato"
    ],
    [
     "x6",
     "operando",
     "il primo addendo"
    ],
    [
     "x7",
     "operando",
     "il secondo addendo"
    ]
   ],
   "effetto": "somma i registri x6 e x7 e metti il risultato in x5",
   "occhiello": "1.2 · Macchina e assembly"
  },
  {
   "tipo": "tabella",
   "titolo": "La stessa somma in tre forme",
   "righe": [
    [
     "Forma",
     "Come si scrive",
     "Che cosa dice"
    ],
    [
     "**Python** (alto livello)",
     "`z = x + y`",
     "somma x e y e metti il risultato in z"
    ],
    [
     "**Assembly** RISC-V",
     "`add x5, x6, x7`",
     "somma i registri x6 e x7 e metti il risultato nel registro x5"
    ],
    [
     "**Linguaggio macchina** RISC-V (32 bit)",
     "`0000000 00111 00110 000 00101 0110011`",
     "i campi, da sinistra: *funct7*, *rs2* (x7), *rs1* (x6), *funct3*, *rd* (x5), *opcode*"
    ],
    [
     "**x86** (un’altra CPU)",
     "`add eax, ebx`",
     "in linguaggio macchina `01 D8`: la stessa operazione, con un’altra codifica"
    ]
   ],
   "occhiello": "1.2 · Macchina e assembly"
  },
  {
   "tipo": "schema",
   "titolo": "Dentro l’istruzione di 32 bit",
   "sel": "#s-campi",
   "occhiello": "1.2 · Macchina e assembly"
  },
  {
   "tipo": "domanda",
   "testo": "Un programma in linguaggio macchina scritto per un PC può girare anche sul telefono?",
   "risposta": "No, di norma. PC e telefono hanno CPU con ISA diverse (per esempio x86 e ARM): le stesse sequenze di bit significano istruzioni diverse o non significano nulla. Per questo i programmi vanno ricompilati o riscritti per ogni famiglia di CPU."
  },
  {
   "tipo": "sezione",
   "num": "1.3",
   "titolo": "Classificazione per livello",
   "sotto": "Quanto un linguaggio nasconde della macchina?",
   "icona": "layers"
  },
  {
   "tipo": "definizione",
   "titolo": "Livello di un linguaggio",
   "frase": "Il **livello** di un linguaggio di programmazione è **il grado di astrazione rispetto all’hardware, cioè quanto il linguaggio nasconde i dettagli della macchina (registri, indirizzi di memoria, istruzioni della CPU)**.",
   "parti": [
    [
     "arrow-up",
     "**Alto livello**: vicino al modo di ragionare delle persone"
    ],
    [
     "arrow-down",
     "**Basso livello**: vicino alla macchina, dà più controllo sull’hardware"
    ]
   ],
   "occhiello": "1.3 · Per livello"
  },
  {
   "tipo": "schema",
   "titolo": "La scala dei livelli",
   "sel": "#s-scala",
   "occhiello": "1.3 · Per livello"
  },
  {
   "tipo": "tabella",
   "titolo": "Basso livello e alto livello",
   "righe": [
    [
     "",
     "Basso livello (assembly, C)",
     "Alto livello (Python, Java)"
    ],
    [
     "**Astrazione**",
     "poca: si gestiscono registri, memoria, indirizzi",
     "molta: la macchina è nascosta"
    ],
    [
     "**Portabilità**",
     "scarsa: legato alla CPU (assembly) o da ricompilare (C)",
     "buona: lo stesso programma su macchine diverse"
    ],
    [
     "**Leggibilità**",
     "bassa",
     "alta"
    ],
    [
     "**Controllo dell’hardware**",
     "massimo",
     "limitato"
    ],
    [
     "**Quanto codice serve**",
     "molto",
     "poco"
    ]
   ],
   "occhiello": "1.3 · Per livello"
  },
  {
   "tipo": "casi",
   "titolo": "Il tempo del programmatore costa più di quello della macchina",
   "casi": [
    {
     "testo": "il massimo controllo, ma **molto codice**, più errori e difficile da leggere",
     "icona": "wrench",
     "tono": "no",
     "etichetta": "Tutto in assembly"
    },
    {
     "testo": "si rinuncia a un po’ di controllo per **scrivere meno codice**, con meno errori e leggibile da altri",
     "icona": "graduation-cap",
     "tono": "si",
     "etichetta": "Un linguaggio di alto livello"
    }
   ],
   "aClic": true,
   "occhiello": "1.3 · Per livello"
  },
  {
   "tipo": "sezione",
   "num": "1.4",
   "titolo": "Compilatore e interprete",
   "sotto": "Come si traduce un linguaggio di alto livello nel linguaggio della CPU?",
   "icona": "file-cog"
  },
  {
   "tipo": "definizione",
   "titolo": "Compilatore e interprete",
   "frase": "Un **compilatore** è **un programma che traduce l’intero codice sorgente in un file eseguibile, prima dell’esecuzione**.\n\nUn **interprete** è **un programma che legge il codice sorgente ed esegue le istruzioni una alla volta, traducendole mentre le esegue**.",
   "parti": [
    [
     "file-code",
     "**Codice sorgente**: il testo scritto dal programmatore"
    ],
    [
     "file-cog",
     "**Codice oggetto** o **eseguibile**: il risultato della traduzione"
    ]
   ],
   "occhiello": "1.4 · Compilatore e interprete"
  },
  {
   "tipo": "anim",
   "titolo": "Lo stesso programma, compilato e interpretato",
   "id": "f-compila",
   "occhiello": "1.4 · Compilatore e interprete"
  },
  {
   "tipo": "tabella",
   "titolo": "Compilatore e interprete a confronto",
   "righe": [
    [
     "",
     "Compilatore",
     "Interprete"
    ],
    [
     "**Velocità di esecuzione**",
     "alta: il programma è già in linguaggio macchina",
     "più bassa: si traduce mentre si esegue"
    ],
    [
     "**Errori**",
     "molti si trovano **prima** dell’esecuzione",
     "si scoprono **quando** l’istruzione viene eseguita"
    ],
    [
     "**Portabilità**",
     "l’eseguibile è legato a una CPU e a un sistema operativo; si ricompila il sorgente",
     "lo stesso sorgente gira ovunque ci sia l’interprete"
    ],
    [
     "**Distribuzione**",
     "si consegna l’eseguibile, senza sorgente né compilatore",
     "si consegna il sorgente e serve l’interprete installato"
    ]
   ],
   "occhiello": "1.4 · Compilatore e interprete"
  },
  {
   "tipo": "schema",
   "titolo": "Tre strade dal sorgente alla CPU",
   "sel": "#s-strade",
   "occhiello": "1.4 · Compilatore e interprete"
  },
  {
   "tipo": "domanda",
   "testo": "Il C è «compilato» e Python «interpretato»: è una proprietà del linguaggio?",
   "risposta": "No, è una proprietà dell’**implementazione**, cioè del programma che lo esegue. Per Python esiste CPython (la versione standard), ma anche PyPy, che compila durante l’esecuzione; per il C esistono anche interpreti. Si dice «Python è interpretato» per comodità, perché l’implementazione più usata lo è."
  },
  {
   "tipo": "sezione",
   "num": "1.5",
   "titolo": "Classificazione per tipizzazione",
   "sotto": "Che cosa controlla un linguaggio sui tipi, e quando?",
   "icona": "shield-check"
  },
  {
   "tipo": "definizione",
   "titolo": "Tipizzazione",
   "frase": "La **tipizzazione** di un linguaggio è **l’insieme delle regole con cui il linguaggio assegna i tipi ai valori e controlla che le operazioni siano compatibili con essi**.\n\nLe regole si descrivono con due domande indipendenti: **quando** si controllano i tipi e **quanto severamente**.",
   "occhiello": "1.5 · Per tipizzazione"
  },
  {
   "tipo": "casi",
   "titolo": "Quando si controllano i tipi",
   "casi": [
    {
     "testo": "**prima dell’esecuzione** (in compilazione); ogni variabile ha un tipo dichiarato",
     "icona": "shield-check",
     "tono": "si",
     "etichetta": "Tipizzazione statica"
    },
    {
     "testo": "**durante l’esecuzione**; a una variabile si possono assegnare di volta in volta valori di tipo diverso",
     "icona": "clock",
     "tono": "forse",
     "etichetta": "Tipizzazione dinamica"
    }
   ],
   "aClic": true,
   "occhiello": "1.5 · Per tipizzazione"
  },
  {
   "tipo": "casi",
   "titolo": "Quanto severamente si controllano",
   "casi": [
    {
     "testo": "un’operazione tra tipi incompatibili è un **errore**",
     "icona": "shield-check",
     "tono": "si",
     "etichetta": "Tipizzazione forte"
    },
    {
     "testo": "il linguaggio **converte i tipi da sé**, a volte con risultati sorprendenti",
     "icona": "refresh-cw",
     "tono": "forse",
     "etichetta": "Tipizzazione debole"
    }
   ],
   "aClic": true,
   "occhiello": "1.5 · Per tipizzazione"
  },
  {
   "tipo": "schema",
   "titolo": "Le due domande sui tipi",
   "sel": "#s-tipi",
   "occhiello": "1.5 · Per tipizzazione"
  },
  {
   "tipo": "domanda",
   "testo": "Che cosa stampa `“3” + 5` in Python? E in JavaScript?",
   "risposta": "In Python un errore (`TypeError`), in JavaScript `“35”`. Serve a far emergere l’idea di tipizzazione forte e debole prima di vedere l’animazione."
  },
  {
   "tipo": "anim",
   "titolo": "Un testo dove serve un numero",
   "id": "f-tipi",
   "occhiello": "1.5 · Per tipizzazione"
  },
  {
   "tipo": "anatomia",
   "titolo": "Tipi senza scriverli",
   "codice": "var x = 5;",
   "parti": [
    [
     "var",
     "il tipo non è scritto",
     "il compilatore lo **deduce** (*type inference*)"
    ],
    [
     "x",
     "la variabile",
     "avrà un tipo fisso"
    ],
    [
     "5",
     "un numero intero",
     "da qui il compilatore ricava che `x` è un intero"
    ]
   ],
   "effetto": "in Java la tipizzazione resta statica: il tipo c’è ed è fisso, ma lo ha capito il compilatore",
   "occhiello": "1.5 · Esempio"
  },
  {
   "tipo": "gettoni",
   "titolo": "TypeScript",
   "gettoni": [],
   "perche": [
    [
     "scroll-text",
     "JavaScript",
     "tipizzazione dinamica e debole: comodo per piccoli script, scomodo nei grandi progetti, dove gli errori di tipo emergono solo a programma avviato"
    ],
    [
     "shield-check",
     "TypeScript",
     "il 1° ottobre 2012 Microsoft lo presenta: lo ha progettato Anders Hejlsberg. È JavaScript con **tipi facoltativi**, controllati prima dell’esecuzione e poi tradotti in JavaScript normale"
    ],
    [
     "history",
     "Il segno",
     "i tipi statici servono anche dove non erano previsti"
    ]
   ],
   "occhiello": "1.5 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "1.6",
   "titolo": "Classificazione per scopo",
   "sotto": "Un linguaggio è fatto per tutto, o per un lavoro preciso?",
   "icona": "target"
  },
  {
   "tipo": "tabella",
   "titolo": "Un linguaggio per ogni lavoro",
   "righe": [
    [
     "Lavoro",
     "Linguaggio",
     "Esempio"
    ],
    [
     "Descrivere la **struttura** di una pagina web",
     "HTML",
     "`&lt;h1&gt;Ciao&lt;/h1&gt;`"
    ],
    [
     "Descrivere l’**aspetto** di una pagina",
     "CSS",
     "`h1 { color: teal; }`"
    ],
    [
     "**Interrogare** una base di dati",
     "SQL",
     "`SELECT nome FROM studenti WHERE voto &gt; 6;`"
    ],
    [
     "**Automatizzare** operazioni del sistema operativo",
     "linguaggio di *scripting* (shell)",
     "`mv *.txt archivio/`"
    ],
    [
     "Fare **quasi qualsiasi cosa** (dati, web, automazione, intelligenza artificiale)",
     "Python (uso generale)",
     "`print(sum(range(1, 11)))`"
    ]
   ],
   "occhiello": "1.6 · Per scopo"
  },
  {
   "tipo": "schema",
   "titolo": "Quando i dati diventano codice",
   "sel": "#s-iniezione",
   "occhiello": "1.6 · Per scopo"
  },
  {
   "tipo": "gettoni",
   "titolo": "Come si sceglie un linguaggio",
   "gettoni": [],
   "perche": [
    [
     "target",
     "Il dominio",
     "che cosa devo costruire"
    ],
    [
     "gauge",
     "Le prestazioni",
     "quanto deve essere veloce il programma"
    ],
    [
     "library",
     "Le librerie",
     "che cosa è già pronto da usare"
    ],
    [
     "users",
     "La comunità",
     "chi può aiutare quando serve"
    ]
   ],
   "occhiello": "1.6 · Per scopo"
  },
  {
   "tipo": "casi",
   "titolo": "Dal lavoro al linguaggio",
   "casi": [
    {
     "testo": "**Swift**",
     "icona": "smartphone",
     "tono": "si",
     "etichetta": "App per iPhone"
    },
    {
     "testo": "**JavaScript**",
     "icona": "globe",
     "tono": "si",
     "etichetta": "Pagina web interattiva"
    },
    {
     "testo": "**Python**",
     "icona": "chart-bar",
     "tono": "si",
     "etichetta": "Analisi di dati"
    }
   ],
   "occhiello": "1.6 · Esempio",
   "aClic": true
  },
  {
   "tipo": "sezione",
   "num": "1.7",
   "titolo": "Lo stesso programma in C, Java e Python",
   "sotto": "Che cosa cambia scrivendo lo stesso programma in tre linguaggi?",
   "icona": "columns-3"
  },
  {
   "tipo": "schema",
   "titolo": "Somma da 1 a n in tre linguaggi",
   "sel": "#s-somma",
   "occhiello": "1.7 · C, Java e Python"
  },
  {
   "tipo": "tabella",
   "titolo": "Che cosa cambia da un linguaggio all’altro",
   "righe": [
    [
     "",
     "C",
     "Java",
     "Python"
    ],
    [
     "**Tipi**",
     "dichiarati (statici, deboli)",
     "dichiarati (statici, forti)",
     "non dichiarati (dinamici, forti)"
    ],
    [
     "**Blocchi**",
     "parentesi graffe",
     "parentesi graffe",
     "**rientro** (indentazione)"
    ],
    [
     "**Esecuzione**",
     "eseguibile nativo",
     "bytecode e macchina virtuale (JVM)",
     "bytecode e interprete CPython"
    ]
   ],
   "occhiello": "1.7 · C, Java e Python"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
