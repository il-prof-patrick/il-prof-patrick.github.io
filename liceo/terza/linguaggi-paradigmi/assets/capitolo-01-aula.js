window.AULA = {
 "modulo": "Python e linguaggi di programmazione",
 "n": "01",
 "titolo": "Dal problema al programma",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Dal problema al programma",
   "sotto": "Da un problema a un programma: che cosa capisce la macchina e come si traduce un linguaggio di alto livello.",
   "foto": {
    "src": "assets/foto-slide/cap-01-copertina.svg",
    "tit": "",
    "alt": "La stessa somma in Python, in assembly e in linguaggio macchina"
   }
  },
  {
   "tipo": "sezione",
   "num": "1.1",
   "titolo": "Dal problema al programma",
   "sotto": "Come si passa da un problema a un programma?",
   "icona": "code"
  },
  {
   "tipo": "definizione",
   "titolo": "Problema",
   "frase": "Un **problema** è **un obiettivo da raggiungere: ottenere un risultato in uscita** (*output*) **con determinate caratteristiche, a partire da certi dati in ingresso** (*input*).",
   "parti": [
    [
     "list",
     "**Input**: l’elenco dei voti di una classe"
    ],
    [
     "award",
     "**Output**: il voto più alto"
    ],
    [
     "check",
     "**Condizione**: nessun voto dell’elenco è maggiore di quello trovato"
    ]
   ],
   "occhiello": "1.1 · Dal problema al programma"
  },
  {
   "tipo": "definizione",
   "titolo": "Algoritmo",
   "frase": "Un **algoritmo** è un **procedimento finito**, formato da una **sequenza ordinata di passi elementari**, che **trasforma dati in ingresso** (*input*) **in dati in uscita** (*output*) per risolvere un problema.",
   "occhiello": "1.1 · Dal problema al programma"
  },
  {
   "tipo": "flusso",
   "titolo": "L’algoritmo del voto più alto",
   "blocchi": [
    {
     "titolo": "1",
     "testo": "prendi il primo voto e tienilo da parte come «il più alto finora»",
     "icona": "hand"
    },
    {
     "titolo": "2",
     "testo": "guarda uno per uno gli altri voti: se uno è maggiore, tieni da parte quello",
     "icona": "search"
    },
    {
     "titolo": "3",
     "testo": "quando i voti sono finiti, quello che tieni da parte è il voto più alto",
     "icona": "award",
     "tono": "fine"
    }
   ],
   "sotto": [
    "un **algoritmo generico**: in italiano, **non dipende da nessun linguaggio**; spesso si salta, ma c’è comunque"
   ],
   "occhiello": "1.1 · Dal problema al programma"
  },
  {
   "tipo": "definizione",
   "titolo": "Linguaggio di programmazione",
   "frase": "Un **linguaggio di programmazione** è **un linguaggio formale, con sintassi e semantica stabilite in modo esplicito, i cui enunciati descrivono un algoritmo in una forma che un computer può eseguire, direttamente o dopo una traduzione**.",
   "parti": [
    [
     "languages",
     "**Formalizzare**: ogni istruzione ha una forma stabilita e **un solo significato**"
    ],
    [
     "file-code",
     "un algoritmo scritto in un linguaggio di programmazione è un **programma**"
    ]
   ],
   "occhiello": "1.1 · Dal problema al programma"
  },
  {
   "tipo": "codice",
   "titolo": "Il programma del voto più alto",
   "html": "voti = [6, 8, 7, 9, 5]\nmassimo = voti[0]\nfor voto in voti:\n    if voto &gt; massimo:\n        massimo = voto\nprint(massimo)",
   "note": [
    [
     "list",
     "la prima riga è l’elenco dei voti (l’input)"
    ],
    [
     "list-ordered",
     "le altre seguono i tre passi dell’algoritmo"
    ]
   ],
   "occhiello": "1.1 · Dal problema al programma"
  },
  {
   "tipo": "flusso",
   "titolo": "Dal problema alla macchina",
   "blocchi": [
    {
     "titolo": "Problema",
     "testo": "il voto più alto"
    },
    {
     "titolo": "Algoritmo",
     "testo": "i passi, in italiano"
    },
    {
     "titolo": "Programma",
     "testo": "in un linguaggio"
    },
    {
     "titolo": "Macchina",
     "testo": "istruzioni elementari: sommare, spostare, confrontare",
     "tono": "fine"
    }
   ],
   "frecce": [
    "si risolve",
    "si formalizza",
    "si traduce"
   ],
   "sotto": [
    "il programma **non è ancora eseguibile direttamente**: va **tradotto** nelle istruzioni elementari del processore"
   ],
   "occhiello": "1.1 · Dal problema al programma"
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
   "titolo": "I livelli dei linguaggi",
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
   "occhiello": "1.3 · I livelli"
  },
  {
   "tipo": "schema",
   "titolo": "La scala dei livelli",
   "sel": "#s-scala",
   "occhiello": "1.3 · I livelli"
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
   "occhiello": "1.3 · I livelli"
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
   "occhiello": "1.3 · I livelli"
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
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
