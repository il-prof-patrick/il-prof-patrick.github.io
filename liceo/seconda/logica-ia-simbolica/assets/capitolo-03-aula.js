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
   "sotto": "Come si scopre in quali casi una formula è vera?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-03-cavaliere.jpg",
    "tit": "",
    "alt": "Un cavaliere con l’elmo da giostra"
   }
  },
  {
   "tipo": "casi",
   "titolo": "L’isola dei cavalieri e dei furfanti",
   "casi": [
    {
     "testo": "dicono **sempre il vero**",
     "icona": "shield-check",
     "tono": "si",
     "etichetta": "Cavalieri",
     "foto": {
      "src": "assets/foto-slide/cap-03-armatura.jpg",
      "tit": "",
      "alt": "Un’armatura da cavaliere"
     }
    },
    {
     "testo": "**mentono sempre**",
     "icona": "drama",
     "tono": "no",
     "etichetta": "Furfanti",
     "foto": {
      "src": "assets/foto-slide/cap-03-pinocchio.jpg",
      "tit": "",
      "alt": "Pinocchio, che dice le bugie"
     }
    },
    {
     "testo": "Incontri due abitanti, A e B, e A dice: «**Siamo entrambi furfanti**». Che cosa sono A e B?",
     "icona": "message-circle-question",
     "tono": "forse",
     "etichetta": "L’enigma"
    }
   ],
   "aClic": true,
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "anatomia",
   "titolo": "Prima si formalizza",
   "codice": "a ↔ (¬a ∧ ¬b)",
   "parti": [
    [
     "a",
     "a",
     "A è un cavaliere"
    ],
    [
     "↔",
     "la regola dell’isola",
     "A è un cavaliere **se e solo se** ciò che dice è vero"
    ],
    [
     "¬a ∧ ¬b",
     "ciò che dice A",
     "«siamo entrambi furfanti»"
    ],
    [
     "b",
     "b",
     "B è un cavaliere"
    ]
   ],
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "definizione",
   "titolo": "La tavola di una formula",
   "frase": "La **tavola di verità** di una formula è la tabella che, per **ogni combinazione possibile dei valori di verità delle sue variabili**, dà il **valore della formula**, calcolato applicando le tavole dei connettivi dalle **sottoformule** più interne fino alla formula intera.\n\nUna **sottoformula** è una **formula ben formata che compare dentro un’altra**.",
   "tavola": {
    "intest": [
     "p",
     "q",
     "p ∧ q",
     "¬(p ∧ q)"
    ],
    "righe": [
     [
      "F",
      "F",
      "F",
      "V"
     ],
     [
      "F",
      "V",
      "F",
      "V"
     ],
     [
      "V",
      "F",
      "F",
      "V"
     ],
     [
      "V",
      "V",
      "V",
      "F"
     ]
    ],
    "did": "Per esempio ¬(p ∧ q): prima la colonna della sottoformula p ∧ q, poi la formula intera."
   },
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
   "tipo": "anatomia",
   "titolo": "La regola 1 della casa smart",
   "codice": "(s ∧ b) → l",
   "parti": [
    [
     "s",
     "s",
     "è sera"
    ],
    [
     "b",
     "b",
     "fuori è buio"
    ],
    [
     "→",
     "se… allora",
     "«**se** è sera e fuori è buio, **allora** serve la luce»"
    ],
    [
     "l",
     "l",
     "serve la luce"
    ]
   ],
   "occhiello": "3.1 · La tavola di una formula"
  },
  {
   "tipo": "schema",
   "titolo": "Tre variabili, otto righe",
   "sel": "#s-regola",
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
    "tit": "Gottfried Wilhelm Leibniz (1646–1716)",
    "alt": "Gottfried Wilhelm Leibniz (1646–1716)"
   },
   "occhiello": "3.1 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "3.2",
   "titolo": "Tautologie, contraddizioni e formule soddisfacibili",
   "sotto": "Che cosa ci dice la colonna finale di una tavola?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-03-pioggia.jpg",
    "tit": "",
    "alt": "Gocce di pioggia su un vetro"
   }
  },
  {
   "tipo": "domanda",
   "testo": "“Domani piove oppure domani non piove”: è una previsione utile?",
   "risposta": "No. È sempre vera, qualunque tempo faccia: è una tautologia, quindi non dà nessuna informazione sul tempo di domani."
  },
  {
   "tipo": "definizione",
   "titolo": "Tautologia, contraddizione, soddisfacibile",
   "frase": "Una formula è una **tautologia** se è **vera in ogni riga** della sua tavola di verità.\n\nUna formula è una **contraddizione** se è **falsa in ogni riga**.\n\nUna formula è **soddisfacibile** se è **vera in almeno una riga**.",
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
   "occhiello": "3.2 · Tautologie e contraddizioni"
  },
  {
   "tipo": "casi",
   "titolo": "I principi della logica classica in formule",
   "casi": [
    {
     "titolo": "p ∨ ¬p",
     "testo": "il **terzo escluso** del capitolo 1: «piove o non piove»",
     "tono": "si",
     "etichetta": "Tautologia"
    },
    {
     "titolo": "¬(p ∧ ¬p)",
     "testo": "la **non contraddizione** del capitolo 1: «non è vero che piove e non piove»",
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
   "aClic": true,
   "occhiello": "3.2 · Tautologie e contraddizioni"
  },
  {
   "tipo": "schema",
   "titolo": "Tre formule, tre colonne finali",
   "sel": "#s-tre-formule",
   "occhiello": "3.2 · Tautologie e contraddizioni"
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
   "sotto": "Due formule scritte in modo diverso possono dire la stessa cosa?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-03-cinema.jpg",
    "tit": "",
    "alt": "Una sala del cinema"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "L’equivalenza logica",
   "frase": "Due formule A e B sono **logicamente equivalenti** (A ≡ B) se hanno **lo stesso valore di verità per ogni combinazione dei valori delle variabili** che compaiono in almeno una delle due.",
   "parti": [
    [
     "repeat",
     "Una si può sempre sostituire con l’altra"
    ],
    [
     "clapperboard",
     "p → q ≡ ¬p ∨ q: tutte e due escludono soltanto «prendi 8 e niente cinema»"
    ]
   ],
   "occhiello": "3.3 · Equivalenza logica"
  },
  {
   "tipo": "schema",
   "titolo": "Stessa colonna, stessa formula",
   "sel": "#s-stessa-colonna",
   "occhiello": "3.3 · Equivalenza logica"
  },
  {
   "tipo": "disegno",
   "titolo": "≡ non è un connettivo",
   "svg": "<svg viewBox=\"0 0 1136 490\" role=\"img\" aria-label=\"A sinistra un riquadro con dentro A ↔ B: il connettivo sta dentro la formula. A destra due riquadri, A e B, con ≡ tra i due, fuori: è un'affermazione sulle due formule. Sotto: A ≡ B vuol dire che A ↔ B è vera in ogni riga, cioè è una tautologia.\">\n <defs><marker id=\"ds-fr\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink-muted)\"/></marker></defs>\n <text x=\"270\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"var(--brand-600)\" letter-spacing=\"2\">UN CONNETTIVO</text>\n <rect x=\"70\" y=\"70\" width=\"400\" height=\"140\" rx=\"8\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n <text class=\"f\" x=\"270\" y=\"160\" text-anchor=\"middle\" font-size=\"64\" fill=\"var(--ink)\">A <tspan fill=\"var(--brand-600)\" font-weight=\"700\">↔</tspan> B</text>\n <text x=\"270\" y=\"260\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink)\">sta <tspan font-weight=\"700\">dentro</tspan> una formula,</text>\n <text x=\"270\" y=\"294\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink)\">che può essere vera o falsa</text>\n <g class=\"rv\">\n  <text x=\"850\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"var(--accent-ink)\" letter-spacing=\"2\">UN’AFFERMAZIONE SULLE FORMULE</text>\n  <rect x=\"620\" y=\"70\" width=\"170\" height=\"140\" rx=\"8\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n  <text class=\"f\" x=\"705\" y=\"160\" text-anchor=\"middle\" font-size=\"64\" fill=\"var(--ink)\">A</text>\n  <rect x=\"910\" y=\"70\" width=\"170\" height=\"140\" rx=\"8\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n  <text class=\"f\" x=\"995\" y=\"160\" text-anchor=\"middle\" font-size=\"64\" fill=\"var(--ink)\">B</text>\n  <text class=\"f\" x=\"850\" y=\"162\" text-anchor=\"middle\" font-size=\"70\" font-weight=\"700\" fill=\"var(--accent-ink)\">≡</text>\n  <text x=\"850\" y=\"260\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink)\">si fa <tspan font-weight=\"700\">su</tspan> due formule,</text>\n  <text x=\"850\" y=\"294\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink)\">e dice che sono equivalenti</text>\n </g>\n <g class=\"rv\">\n  <text class=\"f\" x=\"190\" y=\"396\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"700\" fill=\"var(--accent-ink)\">A ≡ B</text>\n  <path d=\"M290 380 H418\" stroke=\"var(--ink-muted)\" stroke-width=\"3\" marker-end=\"url(#ds-fr)\"/>\n  <text x=\"354\" y=\"364\" text-anchor=\"middle\" font-size=\"21\" fill=\"var(--ink-muted)\">vuol dire</text>\n  <rect x=\"430\" y=\"330\" width=\"490\" height=\"100\" rx=\"8\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n  <text class=\"f\" x=\"540\" y=\"396\" text-anchor=\"middle\" font-size=\"44\" fill=\"var(--ink)\">A <tspan fill=\"var(--brand-600)\" font-weight=\"700\">↔</tspan> B</text>\n  <rect x=\"650\" y=\"354\" width=\"52\" height=\"52\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2\"/><text class=\"f\" x=\"676\" y=\"391\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">V</text>\n  <rect x=\"712\" y=\"354\" width=\"52\" height=\"52\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2\"/><text class=\"f\" x=\"738\" y=\"391\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">V</text>\n  <rect x=\"774\" y=\"354\" width=\"52\" height=\"52\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2\"/><text class=\"f\" x=\"800\" y=\"391\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">V</text>\n  <rect x=\"836\" y=\"354\" width=\"52\" height=\"52\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2\"/><text class=\"f\" x=\"862\" y=\"391\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">V</text>\n  <text x=\"675\" y=\"470\" text-anchor=\"middle\" font-size=\"24\" fill=\"var(--ink)\">vera in ogni riga: è una <tspan font-weight=\"700\">tautologia</tspan></text>\n </g>\n</svg>",
   "occhiello": "3.3 · Equivalenza logica"
  },
  {
   "tipo": "sezione",
   "num": "3.4",
   "titolo": "Le leggi della logica",
   "sotto": "Alcune equivalenze tornano sempre: si può trasformare una formula senza rifare la tavola?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-03-de-morgan.jpg",
    "tit": "",
    "alt": "Augustus De Morgan"
   }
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
   "titolo": "Ogni legge si verifica con una tavola",
   "w": "leggi",
   "occhiello": "3.4 · Le leggi della logica"
  },
  {
   "tipo": "domanda",
   "testo": "“Non è vero che hai studiato storia e geografia”: quindi non hai studiato né l’una né l’altra?",
   "risposta": "No. Vuol dire che almeno una delle due non l’hai studiata (magari storia sì e geografia no): per De Morgan ¬(p ∧ q) ≡ ¬p ∨ ¬q."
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
     "tono": "fine"
    }
   ],
   "frecce": [
    "implicazione",
    "De Morgan"
   ],
   "occhiello": "3.4 · Esempio",
   "sotto": [
    "solo ¬ e ∨, e lo stesso unico caso escluso",
    "è la forma che usa la **risoluzione** (capitolo 8)"
   ]
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
