window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "05",
 "titolo": "La logica dei predicati",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "La logica dei predicati",
   "sotto": "Oggetti, proprietà e relazioni",
   "foto": {
    "src": "assets/copertine/cap-05.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "5.1",
   "titolo": "Quando le proposizioni non bastano",
   "sotto": "«Tutti gli abbonati entrano gratis; Anna è abbonata; quindi Anna entra gratis»: perché la logica proposizionale non lo dimostra?",
   "icona": "search"
  },
  {
   "tipo": "anim",
   "titolo": "Aprire i blocchi",
   "id": "f-blocchi",
   "msg": "Per la logica proposizionale è «p, q, quindi r»: c’è una riga con p e q vere e r falsa, un controesempio",
   "occhiello": "5.1 · La logica dei predicati"
  },
  {
   "tipo": "definizione",
   "titolo": "La logica dei predicati",
   "frase": "La **logica dei predicati** (o **logica del primo ordine**) è la parte della logica classica che **analizza la struttura interna delle proposizioni**: vi distingue gli **oggetti**, le loro **proprietà** e le **relazioni** tra loro, e con i **quantificatori** parla di molti oggetti in una volta.",
   "parti": [
    [
     "box",
     "Proposizionale: un blocco chiuso, q"
    ],
    [
     "search",
     "Predicati: Abbonato(anna), un oggetto e una sua proprietà"
    ],
    [
     "layers",
     "«Primo ordine»: i quantificatori parlano solo di **oggetti**"
    ]
   ],
   "parafrasi": "Comprende tutta la logica proposizionale, perché i connettivi restano gli stessi, e in più guarda dentro le frasi.",
   "occhiello": "5.1 · La logica dei predicati"
  },
  {
   "tipo": "casi",
   "titolo": "Una sola regola per tutti",
   "casi": [
    {
     "testo": "una proposizione per ogni persona, «Marco è in casa», «Anna è in casa»…, e **una regola per ciascuna**",
     "icona": "list",
     "tono": "no",
     "etichetta": "Logica proposizionale"
    },
    {
     "titolo": "InCasa(x)",
     "testo": "**una sola regola vale per tutti**",
     "tono": "si",
     "etichetta": "Logica dei predicati"
    }
   ],
   "msg": "Per questo le basi di conoscenza si scrivono con la logica dei predicati",
   "occhiello": "5.1 · La logica dei predicati"
  },
  {
   "tipo": "sezione",
   "num": "5.2",
   "titolo": "Il linguaggio dei predicati",
   "sotto": "Per parlare di oggetti servono simboli nuovi, accanto ai connettivi: quali?",
   "icona": "shapes"
  },
  {
   "tipo": "casi",
   "titolo": "I simboli della logica dei predicati",
   "casi": [
    {
     "testo": "l’**insieme non vuoto** degli oggetti di cui parlano le formule: gli studenti della classe",
     "icona": "circle-dashed",
     "tono": "si",
     "etichetta": "Dominio"
    },
    {
     "testo": "indica **un oggetto determinato**; minuscola: anna, roma, 7",
     "icona": "tag",
     "tono": "si",
     "etichetta": "Costante"
    },
    {
     "testo": "può indicare **un oggetto qualsiasi**, come la x in algebra: x, y, z",
     "icona": "variable",
     "tono": "si",
     "etichetta": "Variabile"
    },
    {
     "testo": "con un argomento una **proprietà**, con più argomenti una **relazione**; maiuscola",
     "icona": "shapes",
     "tono": "si",
     "etichetta": "Predicato"
    }
   ],
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "definizione",
   "titolo": "Formula atomica e arità",
   "frase": "Una **formula atomica** è un **predicato** seguito, tra parentesi, da **tanti argomenti quanti ne richiede**. Il numero di argomenti di un predicato è la sua **arità**.",
   "parti": [
    [
     "atom",
     "Genitore(anna, marco) è una formula atomica"
    ],
    [
     "hash",
     "Genitore ha arità 2, come i connettivi binari"
    ]
   ],
   "parafrasi": "È il «mattone» della logica dei predicati, come la proposizione atomica lo era della logica proposizionale.",
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "anatomia",
   "titolo": "La formula atomica",
   "codice": "Genitore(anna, marco)",
   "parti": [
    [
     "Genitore",
     "Predicato",
     "una relazione tra due oggetti"
    ],
    [
     "anna",
     "Argomento 1",
     "una costante"
    ],
    [
     "marco",
     "Argomento 2",
     "una costante"
    ]
   ],
   "msg": "Una formula atomica, pezzo per pezzo",
   "effetto": "Si legge: **Anna è genitore di Marco** · arità 2",
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "tabella",
   "titolo": "L’arità",
   "msg": "**L’ordine degli argomenti conta**: chi scrive una base di conoscenza sceglie un ordine e lo usa sempre",
   "righe": [
    [
     "Arità",
     "Esempio",
     "Che cosa dice"
    ],
    [
     "1 (proprietà)",
     "Abbonato(anna)",
     "Anna è abbonata"
    ],
    [
     "2 (relazione)",
     "Genitore(anna, marco)",
     "Anna è genitore di Marco"
    ],
    [
     "3 (relazione)",
     "Tra(firenze, bologna, roma)",
     "Firenze sta tra Bologna e Roma"
    ]
   ],
   "riga": "Maiuscole per i predicati, minuscole per le costanti: è la convenzione dei libri di logica; in DLV sarà un po’ diversa.",
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "domanda",
   "testo": "Segue(luca, giulia): vuol dire anche che Giulia segue Luca?",
   "risposta": "No. Dice che Luca segue Giulia (per esempio su Instagram); Giulia può non seguire Luca. L’ordine degli argomenti cambia il significato."
  },
  {
   "tipo": "errore",
   "no": "«Genitore(anna, marco) e Genitore(marco, anna) sono la stessa cosa.»",
   "si": "**L’ordine degli argomenti conta**: la prima dice che Anna è genitore di Marco, la seconda che Marco è genitore di Anna."
  },
  {
   "tipo": "gettoni",
   "titolo": "Frege e la nascita della logica moderna",
   "gettoni": [],
   "perche": [
    [
     "book-open",
     "L’*Ideografia* (1879)",
     "inventa la logica dei predicati e i quantificatori"
    ],
    [
     "infinity",
     "«Tutti» e «qualcuno»",
     "scritti per la prima volta con simboli"
    ],
    [
     "landmark",
     "Il fondatore",
     "della logica moderna"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Young_frege.jpg",
    "tit": "Gottlob Frege",
    "alt": "Gottlob Frege"
   },
   "msg": "Gottlob Frege (1848–1925), matematico tedesco",
   "occhiello": "5.2 · Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "Peano e i simboli della matematica",
   "gettoni": [],
   "perche": [
    [
     "pencil-line",
     "Tutta la matematica in simboli",
     "precisi: era il suo obiettivo, a Torino"
    ],
    [
     "sigma",
     "∈ ed ∃",
     "«appartiene a» ed «esiste»: li usiamo ancora oggi"
    ],
    [
     "users",
     "Russell",
     "quello del paradosso del barbiere, partì dai lavori di Frege e Peano"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Giuseppe_Peano.jpg",
    "tit": "Giuseppe Peano",
    "alt": "Giuseppe Peano"
   },
   "msg": "Giuseppe Peano (1858–1932), matematico italiano",
   "occhiello": "5.2 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "5.3",
   "titolo": "Le proprietà delle relazioni",
   "sotto": "Anna è più alta di Bea e Bea di Carla: serve scrivere che Anna è più alta di Carla?",
   "icona": "repeat"
  },
  {
   "tipo": "definizione",
   "titolo": "Le proprietà delle relazioni",
   "frase": "Una relazione R tra gli oggetti di un dominio è **riflessiva** se **R(x, x)** vale per ogni x; **simmetrica** se **da R(x, y) segue R(y, x)**; **transitiva** se **da R(x, y) e R(y, z) segue R(x, z)**.",
   "parti": [
    [
     "refresh-cw",
     "Riflessiva: ognuno con sé stesso"
    ],
    [
     "arrow-left-right",
     "Simmetrica: nei due versi"
    ],
    [
     "skip-forward",
     "Transitiva: si «salta» un passaggio"
    ]
   ],
   "parafrasi": "Permettono di **ricavare fatti nuovi senza scriverli**: nel capitolo 9 una sola regola ricaverà tutta la catena alimentare di uno zoo.",
   "occhiello": "5.3 · Le proprietà delle relazioni"
  },
  {
   "tipo": "casi",
   "titolo": "Tre relazioni",
   "casi": [
    {
     "titolo": "è nella stessa classe di",
     "testo": "ognuno con sé stesso; se Anna con Bea, Bea con Anna",
     "tono": "si",
     "etichetta": "Riflessiva, simmetrica, transitiva"
    },
    {
     "titolo": "segue su Instagram",
     "testo": "Luca può seguire Giulia senza che Giulia segua lui",
     "tono": "no",
     "etichetta": "Non simmetrica"
    },
    {
     "titolo": "è più alto di",
     "testo": "Anna più alta di Bea, Bea di Carla: Anna più alta di Carla",
     "tono": "forse",
     "etichetta": "Solo transitiva"
    }
   ],
   "occhiello": "5.3 · Le proprietà delle relazioni"
  },
  {
   "tipo": "widget",
   "titolo": "Che proprietà ha?",
   "w": "relazioni",
   "msg": "Scegli la relazione: le spie dicono quali proprietà valgono",
   "occhiello": "5.3 · Le proprietà delle relazioni"
  },
  {
   "tipo": "domanda",
   "testo": "Anna è amica di Bea e Bea è amica di Carla: allora Anna è amica di Carla?",
   "risposta": "Non per forza: l’amicizia non è transitiva (Anna e Carla potrebbero non conoscersi). «Più alto di», invece, è transitiva."
  },
  {
   "tipo": "sezione",
   "num": "5.4",
   "titolo": "Formule aperte e insiemi di verità",
   "sotto": "«x è maggiore di 3»: è vera o falsa?",
   "icona": "square-dashed"
  },
  {
   "tipo": "definizione",
   "titolo": "La formula aperta",
   "frase": "Una **formula aperta** è una formula in cui compare almeno una **variabile non legata** da «per ogni» o da «esiste» (una variabile *libera*, capitolo 6). **Non è una proposizione**, ma **lo diventa** quando al posto di ogni variabile si mette un oggetto del dominio.",
   "parti": [
    [
     "circle-check",
     "«7 è maggiore di 3»: vera"
    ],
    [
     "circle-x",
     "«2 è maggiore di 3»: falsa"
    ]
   ],
   "parafrasi": "È come una frase con un buco: riempito il buco, si può dire se è vera.",
   "occhiello": "5.4 · Formule aperte e insiemi"
  },
  {
   "tipo": "flusso",
   "titolo": "Dalla formula aperta alla proposizione",
   "blocchi": [
    {
     "titolo": "x è maggiore di 3",
     "testo": "formula aperta: né vera né falsa",
     "icona": "square-dashed"
    },
    {
     "titolo": "7 è maggiore di 3",
     "testo": "proposizione: **vera**",
     "icona": "circle-check",
     "tono": "fine"
    }
   ],
   "frecce": [
    "x = 7"
   ],
   "msg": "Al posto di x si mette un oggetto del dominio",
   "occhiello": "5.4 · Formule aperte e insiemi"
  },
  {
   "tipo": "definizione",
   "titolo": "L’insieme di verità",
   "frase": "L’**insieme di verità** di una formula aperta P(x) è il **sottoinsieme del dominio** formato dagli oggetti che, messi al posto di x, **rendono vera** la formula.",
   "parti": [
    [
     "hash",
     "Dominio: i numeri da 1 a 10"
    ],
    [
     "circle-dot",
     "«x è maggiore di 3»: {4, 5, 6, 7, 8, 9, 10}"
    ]
   ],
   "parafrasi": "Gli oggetti per cui la frase con il buco diventa vera.",
   "occhiello": "5.4 · Formule aperte e insiemi"
  },
  {
   "tipo": "tabella",
   "titolo": "I connettivi come operazioni tra insiemi",
   "msg": "Con gli insiemi di verità i connettivi si vedono nei diagrammi di Venn",
   "fissa": 0,
   "righe": [
    [
     "Connettivo",
     "Operazione tra insiemi",
     "Nel diagramma"
    ],
    [
     "P(x) ∧ Q(x)",
     "intersezione P ∩ Q",
     "la parte comune ai due cerchi"
    ],
    [
     "P(x) ∨ Q(x)",
     "unione P ∪ Q",
     "tutto ciò che sta in almeno un cerchio"
    ],
    [
     "¬P(x)",
     "complementare",
     "tutto ciò che sta fuori dal cerchio P"
    ],
    [
     "P(x) ⊕ Q(x)",
     "differenza simmetrica",
     "i due cerchi senza la parte comune"
    ],
    [
     "P(x) → Q(x) per ogni x",
     "inclusione P ⊆ Q",
     "il cerchio P dentro il cerchio Q: Roma dentro l’Italia"
    ]
   ],
   "occhiello": "5.4 · Formule aperte e insiemi"
  },
  {
   "tipo": "anim",
   "titolo": "La classe e gli insiemi",
   "id": "f-insiemi",
   "occhiello": "5.4 · Formule aperte e insiemi"
  },
  {
   "tipo": "errore",
   "no": "«“x è maggiore di 3” è falsa.»",
   "si": "Non è né vera né falsa: è una **formula aperta**, non una proposizione. Diventa vera o falsa solo quando al posto di x si mette un numero."
  },
  {
   "tipo": "sezione",
   "num": "5.5",
   "titolo": "Interpretazioni e mondi",
   "sotto": "«InCasa(marco)»: è vera o falsa?",
   "icona": "globe"
  },
  {
   "tipo": "definizione",
   "titolo": "L’interpretazione",
   "frase": "Un’**interpretazione** è la scelta di un **dominio** e di un **significato** per i simboli: a ogni costante si assegna un **oggetto** del dominio, a ogni predicato la **proprietà** o la **relazione** che esprime.",
   "parti": [
    [
     "moon",
     "InCasa(marco) è vera stasera"
    ],
    [
     "sun",
     "e falsa domattina"
    ],
    [
     "table",
     "Nella proposizionale: una riga della tavola"
    ]
   ],
   "parafrasi": "È decidere di quale mondo si parla: **la stessa formula può essere vera in un’interpretazione e falsa in un’altra**.",
   "occhiello": "5.5 · Interpretazioni e mondi"
  },
  {
   "tipo": "flusso",
   "titolo": "Una base di conoscenza descrive un mondo",
   "blocchi": [
    {
     "titolo": "Il mondo",
     "testo": "una casa, una famiglia, uno zoo",
     "icona": "globe"
    },
    {
     "titolo": "La descrizione",
     "testo": "un elenco di formule vere in quel mondo",
     "icona": "list"
    },
    {
     "titolo": "Il ragionamento",
     "testo": "sulla descrizione, non sul mondo reale",
     "icona": "cog",
     "tono": "fine",
     "riga": "Se la descrizione è sbagliata o incompleta, anche le conclusioni lo saranno."
    }
   ],
   "occhiello": "5.5 · Interpretazioni e mondi"
  },
  {
   "tipo": "foto",
   "titolo": "*Tarski’s World*",
   "msg": "*Tarski’s World*: a sinistra il mondo, a destra le formule, vere o false in quel mondo",
   "foto": [
    {
     "src": "https://www.gradegrinder.net/images/static-page-img/Tarskis-main-win7.png",
     "tit": "Tarski’s World",
     "alt": "Tarski's World"
    }
   ],
   "occhiello": "5.5 · Interpretazioni e mondi"
  },
  {
   "tipo": "widget",
   "titolo": "Il mondo dei blocchi",
   "w": "blocchi",
   "msg": "La stessa formula in due mondi: vera o falsa?",
   "occhiello": "5.5 · Interpretazioni e mondi"
  }
 ],
 "stile": "schema"
};
