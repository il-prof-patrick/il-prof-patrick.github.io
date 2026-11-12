window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "03",
 "titolo": "Tavole di verità",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Tavole di verità",
   "sotto": "Il valore di una formula in tutti i casi possibili",
   "foto": {
    "src": "assets/copertine/cap-03.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "3.1",
   "titolo": "Costruire la tavola di una formula",
   "sotto": "Su un’isola c’è chi dice sempre il vero e chi mente sempre: come si scopre chi è chi?",
   "icona": "table"
  },
  {
   "tipo": "casi",
   "titolo": "L’isola dei cavalieri e dei furfanti",
   "casi": [
    {
     "testo": "dicono **sempre il vero**",
     "icona": "shield-check",
     "tono": "si",
     "etichetta": "Cavalieri"
    },
    {
     "testo": "**mentono sempre**",
     "icona": "drama",
     "tono": "no",
     "etichetta": "Furfanti"
    }
   ],
   "msg": "Incontri due abitanti, A e B, e A dice: «**Siamo entrambi furfanti**». Che cosa sono A e B?",
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "formula",
   "titolo": "Prima si formalizza",
   "msg": "A è un cavaliere **se e solo se** ciò che dice è vero",
   "formula": "a ↔ (¬a ∧ ¬b)",
   "righe": [
    [
     "a",
     "A è un cavaliere"
    ],
    [
     "b",
     "B è un cavaliere"
    ],
    [
     "¬a ∧ ¬b",
     "ciò che dice A: «siamo entrambi furfanti»"
    ]
   ],
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "definizione",
   "titolo": "La tavola di una formula",
   "frase": "La **tavola di verità** di una formula è la tabella che, per **ogni combinazione possibile dei valori di verità delle sue variabili**, dà il **valore della formula**, calcolato applicando le tavole dei connettivi dalle **sottoformule** più interne fino alla formula intera.",
   "parti": [
    [
     "package",
     "Sottoformula: formula ben formata che compare dentro un’altra"
    ]
   ],
   "parafrasi": "È la tavola dei connettivi del capitolo 2, estesa a una formula intera: ogni riga è un caso possibile, e la tavola li prova tutti, uno per uno.",
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "flusso",
   "titolo": "Le tre mosse",
   "blocchi": [
    {
     "titolo": "Le righe",
     "testo": "**2ⁿ** per n variabili, partendo dal falso",
     "icona": "rows-3",
     "righe": [
      "1 → 2, 2 → 4, 3 → 8, 10 → 1024",
      "metà F e metà V, poi blocchi di un quarto…",
      "nell’ultima colonna F e V alternati"
     ]
    },
    {
     "titolo": "Le colonne intermedie",
     "testo": "una per ogni sottoformula, **dall’interno verso l’esterno**",
     "icona": "columns-3",
     "righe": [
      "come le parentesi più interne di un’espressione"
     ]
    },
    {
     "titolo": "La colonna finale",
     "testo": "il valore della formula intera in ogni caso",
     "icona": "flag",
     "tono": "fine"
    }
   ],
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "anim",
   "titolo": "La tavola risolve l’enigma",
   "id": "f-enigma",
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "schema",
   "titolo": "Tre variabili, otto righe",
   "sel": "#s-regola",
   "msg": "La regola 1 della casa, (s ∧ b) → l: s quattro F e quattro V, b a blocchi di due, l alternata",
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "gettoni",
   "titolo": "Leibniz: «*Calculemus!*»",
   "gettoni": [],
   "perche": [
    [
     "languages",
     "Una lingua di simboli precisi",
     "per scrivere ogni ragionamento e risolvere le discussioni facendo i conti"
    ],
    [
     "calculator",
     "«*Calculemus!*», «calcoliamo!»",
     "davanti a un disaccordo basterebbe sedersi e dirlo"
    ],
    [
     "table",
     "Le tavole di verità",
     "realizzano una piccola parte del suo sogno"
    ],
    [
     "binary",
     "Il sistema binario (1703)",
     "lo stesso che, con 0 e 1, rappresenta falso e vero nei computer"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Gottfried_Wilhelm_Leibniz%2C_Bernhard_Christoph_Francke.jpg",
    "tit": "Gottfried Wilhelm Leibniz",
    "alt": "Gottfried Wilhelm Leibniz"
   },
   "msg": "Gottfried Wilhelm Leibniz (1646–1716)",
   "occhiello": "3.1 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "3.2",
   "titolo": "Tautologie, contraddizioni e formule soddisfacibili",
   "sotto": "L’enigma è vero in una riga, la regola è falsa in una riga: e se una formula fosse vera in tutte?",
   "icona": "scale"
  },
  {
   "tipo": "definizione",
   "titolo": "Tautologia, contraddizione, soddisfacibile",
   "frase": "Una formula è una **tautologia** se è **vera in ogni riga** della sua tavola di verità; è una **contraddizione** se è **falsa in ogni riga**; è **soddisfacibile** se è **vera in almeno una riga**.",
   "parti": [
    [
     "puzzle",
     "L’enigma è soddisfacibile: vero in una sola riga, per questo ha una soluzione"
    ],
    [
     "house",
     "La regola della casa esclude un caso: per questo dice qualcosa sulla casa"
    ]
   ],
   "parafrasi": "Tutta V: tautologia. Tutta F: contraddizione. Almeno una V: soddisfacibile. Una tautologia è anche soddisfacibile; una contraddizione è proprio una formula **non** soddisfacibile.",
   "occhiello": "3.2 · Tautologie e contraddizioni"
  },
  {
   "tipo": "casi",
   "titolo": "I principi della logica in formule",
   "casi": [
    {
     "titolo": "p ∨ ¬p",
     "testo": "il **terzo escluso**: «piove o non piove»",
     "tono": "si",
     "etichetta": "Tautologia"
    },
    {
     "titolo": "¬(p ∧ ¬p)",
     "testo": "la **non contraddizione**: «non è vero che piove e non piove»",
     "tono": "si",
     "etichetta": "Tautologia"
    },
    {
     "titolo": "p ∧ ¬p",
     "testo": "«piove e non piove»",
     "tono": "no",
     "etichetta": "Contraddizione"
    }
   ],
   "msg": "I principi della logica classica del capitolo 1 si scrivono come tautologie",
   "aClic": true,
   "occhiello": "3.2 · Tautologie e contraddizioni"
  },
  {
   "tipo": "schema",
   "titolo": "Tre formule, tre colonne finali",
   "sel": "#s-tre-formule",
   "msg": "Si guarda soltanto la colonna finale",
   "occhiello": "3.2 · Tautologie e contraddizioni"
  },
  {
   "tipo": "domanda",
   "testo": "“Domani piove oppure domani non piove”: è una previsione utile?",
   "risposta": "No. È sempre vera, qualunque tempo faccia: è una tautologia, quindi non dà nessuna informazione sul tempo di domani."
  },
  {
   "tipo": "errore",
   "no": "«Una tautologia è una formula che dice una cosa vera.»",
   "si": "Una tautologia è vera **in ogni caso**, qualunque siano i valori delle variabili. Proprio per questo **non dice niente sul mondo**: «piove o non piove» è vera sia che piova sia che non piova."
  },
  {
   "tipo": "sezione",
   "num": "3.3",
   "titolo": "Equivalenza logica",
   "sotto": "«Se prendi 8 ti porto al cinema» e «non prendi 8, oppure ti porto al cinema»: dicono la stessa cosa?",
   "icona": "equal"
  },
  {
   "tipo": "definizione",
   "titolo": "L’equivalenza logica",
   "frase": "Due formule A e B sono **logicamente equivalenti** (A ≡ B) se hanno **lo stesso valore di verità per ogni combinazione dei valori delle variabili** che compaiono in almeno una delle due.",
   "parti": [
    [
     "repeat",
     "Una si può sempre sostituire con l’altra"
    ]
   ],
   "parafrasi": "Costruite le due tavole sulle stesse righe, la colonna finale è identica: le due formule **dicono la stessa cosa in modi diversi**.",
   "occhiello": "3.3 · Equivalenza logica"
  },
  {
   "tipo": "schema",
   "titolo": "Stessa colonna, stessa formula",
   "sel": "#s-stessa-colonna",
   "msg": "p → q e ¬p ∨ q: in tutti e due i casi l’unica situazione esclusa è «prendi 8 e niente cinema»",
   "occhiello": "3.3 · Equivalenza logica"
  },
  {
   "tipo": "casi",
   "titolo": "≡ non è un connettivo",
   "casi": [
    {
     "titolo": "A ↔ B",
     "testo": "sta **dentro** una formula, e la formula può essere vera o falsa",
     "tono": "si",
     "etichetta": "Un connettivo"
    },
    {
     "titolo": "A ≡ B",
     "testo": "si fa **su** due formule, e dice che sono equivalenti",
     "tono": "forse",
     "etichetta": "Un’affermazione sulle formule"
    }
   ],
   "msg": "**A ≡ B** vuol dire che la formula **A ↔ B** è una tautologia",
   "riga": "Alcuni libri usano ≡ anche per il connettivo ↔: in questo modulo ≡ indica soltanto l’equivalenza.",
   "occhiello": "3.3 · Equivalenza logica"
  },
  {
   "tipo": "sezione",
   "num": "3.4",
   "titolo": "Le leggi della logica",
   "sotto": "Alcune equivalenze tornano sempre: si può trasformare una formula senza rifare la tavola?",
   "icona": "tag"
  },
  {
   "tipo": "definizione",
   "titolo": "Le leggi della logica",
   "frase": "Le **leggi della logica** sono **equivalenze logiche fondamentali**, ciascuna con un nome, che restano valide **qualunque formula si metta al posto delle variabili**, purché al posto della stessa lettera ci sia sempre la stessa formula.",
   "parti": [
    [
     "calculator",
     "Come in algebra le proprietà delle operazioni"
    ],
    [
     "package",
     "Al posto di p anche una formula intera, come s ∧ b"
    ]
   ],
   "parafrasi": "**Servono a riscrivere e semplificare le formule** senza cambiarne il valore e senza rifare la tavola.",
   "occhiello": "3.4 · Le leggi della logica"
  },
  {
   "tipo": "tabella",
   "titolo": "Le leggi della logica",
   "msg": "Ognuna si verifica con una tavola: le colonne finali delle due formule sono uguali",
   "fissa": 1,
   "righe": [
    [
     "Legge",
     "Formula",
     "Esempio in italiano"
    ],
    [
     "doppia negazione",
     [
      "¬¬p ≡ p"
     ],
     "«Non è vero che non piove» = «piove»"
    ],
    [
     "commutativa",
     [
      "p ∧ q ≡ q ∧ p",
      "p ∨ q ≡ q ∨ p"
     ],
     "«È sera e fuori è buio» = «fuori è buio ed è sera»"
    ],
    [
     "associativa",
     [
      "(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)",
      "(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)"
     ],
     "con un solo tipo di connettivo le parentesi non contano"
    ]
   ],
   "occhiello": "3.4 · Le leggi della logica"
  },
  {
   "tipo": "tabella",
   "titolo": "Le leggi della logica",
   "fissa": 1,
   "righe": [
    [
     "Legge",
     "Formula",
     "Esempio in italiano"
    ],
    [
     "distributiva",
     [
      "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)",
      "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)"
     ],
     "«Studio e (ascolto musica o guardo la TV)» = «(studio e ascolto musica) o (studio e guardo la TV)»"
    ],
    [
     "idempotenza",
     [
      "p ∧ p ≡ p",
      "p ∨ p ≡ p"
     ],
     "«Piove e piove» = «piove»"
    ],
    [
     "assorbimento",
     [
      "p ∧ (p ∨ q) ≡ p",
      "p ∨ (p ∧ q) ≡ p"
     ],
     "«Porto il libro, e porto il libro o il quaderno» = «porto il libro»"
    ]
   ],
   "occhiello": "3.4 · Le leggi della logica"
  },
  {
   "tipo": "tabella",
   "titolo": "Le leggi della logica",
   "msg": "Le leggi di **De Morgan** sono quelle che si sbagliano più spesso",
   "fissa": 1,
   "righe": [
    [
     "Legge",
     "Formula",
     "Esempio in italiano"
    ],
    [
     "De Morgan",
     [
      "¬(p ∧ q) ≡ ¬p ∨ ¬q",
      "¬(p ∨ q) ≡ ¬p ∧ ¬q"
     ],
     [
      "«Non è vero che piove e fa freddo» = «non piove o non fa freddo»",
      "«Non è vero che il bus è in ritardo o è pieno» = «il bus non è in ritardo e non è pieno»"
     ]
    ],
    [
     "implicazione",
     [
      "p → q ≡ ¬p ∨ q"
     ],
     "«Se prendi 8 ti porto al cinema» = «non prendi 8, oppure ti porto al cinema»"
    ]
   ],
   "occhiello": "3.4 · Le leggi della logica"
  },
  {
   "tipo": "widget",
   "titolo": "Verifica la legge",
   "w": "leggi",
   "msg": "Negando un AND si ottiene un OR delle negazioni, negando un OR un AND delle negazioni",
   "occhiello": "3.4 · Le leggi della logica"
  },
  {
   "tipo": "domanda",
   "testo": "“Non è vero che hai studiato storia e geografia”: quindi non hai studiato né l’una né l’altra?",
   "risposta": "No. Vuol dire che almeno una delle due non l’hai studiata (magari storia sì e geografia no): per De Morgan ¬(p ∧ q) ≡ ¬p ∨ ¬q."
  },
  {
   "tipo": "errore",
   "no": "«¬(p ∨ q) ≡ ¬p ∨ ¬q»",
   "si": "Negando un OR si ottiene un **AND** delle negazioni: **¬(p ∨ q) ≡ ¬p ∧ ¬q**. «Non è vero che piove o nevica» vuol dire «non piove **e** non nevica»."
  },
  {
   "tipo": "flusso",
   "titolo": "Riscrivere una regola",
   "blocchi": [
    {
     "titolo": "(s ∧ b) → l",
     "testo": "la regola 1 della casa",
     "icona": "house"
    },
    {
     "titolo": "¬(s ∧ b) ∨ l",
     "testo": "s ∧ b al posto di p, l al posto di q",
     "icona": "arrow-right"
    },
    {
     "titolo": "¬s ∨ ¬b ∨ l",
     "testo": "«non è sera, o fuori non è buio, o serve la luce»",
     "icona": "circle-check",
     "tono": "fine",
     "riga": "Solo ¬ e ∨, e lo stesso unico caso escluso. È la forma che usa la **risoluzione** (capitolo 8)."
    }
   ],
   "frecce": [
    "implicazione",
    "De Morgan"
   ],
   "msg": "Le leggi si applicano una dopo l’altra, come i passaggi di un’espressione",
   "occhiello": "3.4 · Esempio"
  }
 ],
 "stile": "schema"
};
