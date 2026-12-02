window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "06",
 "titolo": "I quantificatori",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "I quantificatori",
   "sotto": "«Tutti» e «qualcuno» in formula",
   "foto": {
    "src": "assets/copertine/cap-06.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "6.1",
   "titolo": "Tutti e qualcuno: ∀ ed ∃",
   "sotto": "Come si scrivono in formula «tutti» e «qualcuno»?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-06-classe.jpg",
    "tit": "",
    "alt": "Studenti in classe, seduti ai banchi"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "I quantificatori",
   "frase": "Il **quantificatore universale ∀** e il **quantificatore esistenziale ∃** sono simboli che, messi davanti a una variabile x e a una formula, ne formano una nuova.\n\n**∀x P(x)** è vera se P(x) è vera **per ogni oggetto del dominio**; **∃x P(x)** è vera se lo è **per almeno un oggetto**.",
   "parti": [
    [
     "users",
     "∀ «per ogni»: una A rovesciata, da *All*"
    ],
    [
     "user-check",
     "∃ «esiste almeno un»: una E rovesciata, da *Exists* (Peano)"
    ]
   ],
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "anim",
   "titolo": "Il controllore",
   "id": "f-controllore",
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "casi",
   "titolo": "Un grande AND, un grande OR",
   "casi": [
    {
     "titolo": "un grande AND",
     "testo": "«tutti ce l’hanno» = Anna ce l’ha **e** Bea ce l’ha **e** Carla ce l’ha…",
     "tono": "si",
     "etichetta": "∀ in un dominio finito"
    },
    {
     "titolo": "un grande OR",
     "testo": "«qualcuno ce l’ha» = Anna **o** Bea **o** Carla…",
     "tono": "si",
     "etichetta": "∃ in un dominio finito"
    }
   ],
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "definizione",
   "titolo": "Vincolata, libera, chiusa",
   "frase": "Il **campo d’azione** di un quantificatore è la formula a cui si applica. Una variabile è **vincolata** se compare nel campo d’azione di un quantificatore sulla stessa variabile, **libera** altrimenti.\n\nUna formula **senza variabili libere** si dice **chiusa**: è una **proposizione**, vera o falsa.",
   "parti": [
    [
     "lock",
     "∀x Giustificato(x): chiusa"
    ],
    [
     "tag",
     "Giustificato(anna): chiusa"
    ],
    [
     "square-dashed",
     "Giustificato(x): aperta (capitolo 5)"
    ]
   ],
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "anatomia",
   "titolo": "Variabili vincolate e libere",
   "codice": "∀x Giustificato(x)",
   "parti": [
    [
     "∀x",
     "Quantificatore",
     "dice di quali oggetti si parla"
    ],
    [
     "Giustificato(x)",
     "Campo d’azione",
     "la formula a cui si applica"
    ],
    [
     "x",
     "Variabile vincolata",
     "sta nel campo d’azione di ∀x",
     1
    ]
   ],
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "casi",
   "titolo": "Oggetti, non proprietà",
   "casi": [
    {
     "titolo": "«per ogni persona»",
     "testo": "la variabile x sta al posto di **oggetti**: Anna, Bea, uno studente del dominio",
     "icona": "user",
     "tono": "si",
     "etichetta": "Primo ordine: sì"
    },
    {
     "titolo": "∃P (P(anna) ∧ P(bea))",
     "testo": "«Anna e Bea hanno qualcosa in comune»: il quantificatore sta davanti a una **proprietà**. Serve una logica **del secondo ordine**",
     "icona": "layers",
     "tono": "no",
     "etichetta": "Primo ordine: no"
    }
   ],
   "aClic": true,
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "sezione",
   "num": "6.2",
   "titolo": "Tradurre con i quantificatori",
   "sotto": "Tutti, nessuno, qualcuno: in quanti modi si possono collegare due classi?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-06-aristotele.jpg",
    "tit": "",
    "alt": "Busto di Aristotele"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Le forme categoriche",
   "frase": "Le **forme categoriche** sono le quattro forme di proposizione che collegano **due classi** con un quantificatore: **universali** («tutti», «nessuno») o **particolari** («qualche»), **affermative** o **negative**.",
   "parti": [
    [
     "history",
     "Risalgono ad Aristotele"
    ],
    [
     "shapes",
     "Quasi tutte le frasi con «tutti», «nessuno», «qualcuno» seguono una delle quattro"
    ]
   ],
   "occhiello": "6.2 · Tradurre"
  },
  {
   "tipo": "tabella",
   "titolo": "Le quattro forme",
   "fissa": 2,
   "righe": [
    [
     "Forma",
     "Frase",
     "Formula"
    ],
    [
     "universale affermativa",
     "«Tutti gli studenti sono promossi»",
     "∀x(Studente(x) → Promosso(x))"
    ],
    [
     "universale negativa",
     "«Nessuno studente è bocciato»",
     "∀x(Studente(x) → ¬Bocciato(x))"
    ],
    [
     "particolare affermativa",
     "«Qualche studente è promosso»",
     "∃x(Studente(x) ∧ Promosso(x))"
    ],
    [
     "particolare negativa",
     "«Qualche studente non è promosso»",
     "∃x(Studente(x) ∧ ¬Promosso(x))"
    ]
   ],
   "occhiello": "6.2 · Tradurre"
  },
  {
   "tipo": "anim",
   "titolo": "Le quattro forme nel diagramma",
   "id": "f-forme",
   "occhiello": "6.2 · Tradurre"
  },
  {
   "tipo": "casi",
   "titolo": "∀ va con →, ∃ va con ∧",
   "casi": [
    {
     "titolo": "∀x(Studente(x) → …)",
     "testo": "«**se** qualcosa è uno studente, allora…»: non pretende che tutto il dominio sia fatto di studenti",
     "tono": "si",
     "etichetta": "∀ con →"
    },
    {
     "titolo": "∃x(Studente(x) ∧ …)",
     "testo": "«c’è qualcosa che è uno studente **e**…»",
     "tono": "si",
     "etichetta": "∃ con ∧"
    }
   ],
   "occhiello": "6.2 · Tradurre"
  },
  {
   "tipo": "casi",
   "titolo": "Due parole che ingannano",
   "casi": [
    {
     "titolo": "∀x(EntraGratis(x) → Abbonato(x))",
     "testo": "la freccia al contrario: essere abbonato è condizione **necessaria**, come nel capitolo 4",
     "tono": "forse",
     "etichetta": "«Solo gli abbonati entrano gratis»"
    },
    {
     "titolo": "¬∃x(Studente(x) ∧ Bocciato(x))",
     "testo": "«non esiste uno studente bocciato»: come ∀x(Studente(x) → ¬Bocciato(x))",
     "tono": "forse",
     "etichetta": "«Nessuno studente è bocciato»"
    }
   ],
   "occhiello": "6.2 · Esempio"
  },
  {
   "tipo": "errore",
   "no": "«“Tutti gli studenti sono promossi” si scrive ∀x(Studente(x) ∧ Promosso(x)).»",
   "si": "Così si dice che **ogni oggetto del dominio** è uno studente ed è promosso: se nel dominio c’è anche un professore, la formula è falsa. Ci vuole la freccia: **∀x(Studente(x) → Promosso(x))**."
  },
  {
   "tipo": "errore",
   "no": "«“Qualche studente è promosso” si scrive ∃x(Studente(x) → Promosso(x)).»",
   "si": "Questa formula è vera anche se **nessuno studente è promosso**: basta un oggetto che non sia uno studente, perché un’implicazione con l’antecedente falso è vera. Ci vuole **∧**: ∃x(Studente(x) ∧ Promosso(x))."
  },
  {
   "tipo": "sezione",
   "num": "6.3",
   "titolo": "Negare i quantificatori",
   "sotto": "Qual è il contrario di una frase con «tutti»?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-06-telefono.jpg",
    "tit": "",
    "alt": "Uno smartphone in mano"
   }
  },
  {
   "tipo": "domanda",
   "testo": "Il contrario di “tutti i miei compagni hanno lo smartphone” è “nessuno ha lo smartphone”?",
   "risposta": "No. La negazione è «**almeno uno** non ce l’ha». «Nessuno ce l’ha» è un’altra frase, che può essere falsa insieme alla prima (per esempio se metà della classe ha lo smartphone)."
  },
  {
   "tipo": "anim",
   "titolo": "La negazione entra",
   "id": "f-negare",
   "occhiello": "6.3 · Negare i quantificatori"
  },
  {
   "tipo": "casi",
   "titolo": "De Morgan su tutto il dominio",
   "casi": [
    {
     "titolo": "¬(p ∧ q) ≡ ¬p ∨ ¬q",
     "testo": "negando un AND si ottiene un OR delle negazioni",
     "tono": "si",
     "etichetta": "Capitolo 3"
    },
    {
     "titolo": "¬∀x P(x) ≡ ∃x ¬P(x)",
     "testo": "∀ è un grande AND, ∃ un grande OR: è la stessa legge, **allargata a tutto il dominio**",
     "tono": "si",
     "etichetta": "Con i quantificatori"
    }
   ],
   "occhiello": "6.3 · Negare i quantificatori"
  },
  {
   "tipo": "sezione",
   "num": "6.4",
   "titolo": "Più quantificatori nella stessa frase",
   "sotto": "Se in una frase i quantificatori sono due, l’ordine conta?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-06-valzer.jpg",
    "tit": "",
    "alt": "Una coppia che balla il valzer"
   }
  },
  {
   "tipo": "domanda",
   "testo": "“Ognuno ha qualcuno che lo segue su Instagram” e “c’è qualcuno che segue tutti”: dicono la stessa cosa?",
   "risposta": "No. La prima dice che ognuno ha almeno un follower, magari diverso per ciascuno; la seconda che esiste una persona che segue tutti. L’ordine dei quantificatori cambia il significato."
  },
  {
   "tipo": "casi",
   "titolo": "L’ordine dei quantificatori",
   "casi": [
    {
     "titolo": "∀x ∃y Piace(x, y)",
     "testo": "per ogni x esiste una y che gli piace: **a ciascuno piace una ragazza**, magari diversa",
     "tono": "si",
     "etichetta": "A ciascuno la sua"
    },
    {
     "titolo": "∃y ∀x Piace(x, y)",
     "testo": "esiste una y che piace a ogni x: **c’è una ragazza che piace a tutti**",
     "tono": "forse",
     "etichetta": "La stessa per tutti"
    }
   ],
   "occhiello": "6.4 · Più quantificatori"
  },
  {
   "tipo": "anim",
   "titolo": "Una ragazza per ciascuno, una per tutti",
   "id": "f-ragazze",
   "occhiello": "6.4 · Più quantificatori"
  },
  {
   "tipo": "errore",
   "no": "«∀x ∃y Mamma(y, x) e ∃y ∀x Mamma(y, x) dicono la stessa cosa.»",
   "si": "La prima dice che **ognuno ha una mamma**; la seconda che **esiste una mamma di tutti**. Cambiando l’ordine dei quantificatori cambia il significato."
  },
  {
   "tipo": "sezione",
   "num": "6.5",
   "titolo": "Ragionare con i quantificatori",
   "sotto": "Come si ragiona con le frasi che dicono «tutti» e «qualcuno»?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-06-socrate.jpg",
    "tit": "",
    "alt": "Busto di Socrate"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Eliminare ∀: l’istanziazione universale",
   "frase": "L’**istanziazione universale** (o eliminazione di ∀) è la regola di inferenza che da **∀x P(x)** permette di ricavare **P(c)** per **qualunque costante c**.",
   "parti": [
    [
     "arrow-down",
     "da ∀x(Uomo(x) → Mortale(x)) a Uomo(socrate) → Mortale(socrate)"
    ]
   ],
   "occhiello": "6.5 · Ragionare con i quantificatori"
  },
  {
   "tipo": "anim",
   "titolo": "Dalla regola al caso",
   "id": "f-istanza",
   "occhiello": "6.5 · Ragionare con i quantificatori"
  },
  {
   "tipo": "definizione",
   "titolo": "Introdurre ∃: la generalizzazione esistenziale",
   "frase": "La **generalizzazione esistenziale** (o introduzione di ∃) è la regola di inferenza che da **P(c)**, per una costante c, permette di ricavare **∃x P(x)**.",
   "parti": [
    [
     "arrow-up",
     "da EntraGratis(anna) a ∃x EntraGratis(x)"
    ]
   ],
   "occhiello": "6.5 · Ragionare con i quantificatori"
  },
  {
   "tipo": "anim",
   "titolo": "Da Anna a qualcuno",
   "id": "f-esiste",
   "occhiello": "6.5 · Ragionare con i quantificatori"
  },
  {
   "tipo": "disegno",
   "titolo": "Il cuore dei motori inferenziali",
   "svg": "<svg viewBox=\"0 0 1136 470\" role=\"img\" aria-label=\"La regola per ogni x, se x è un uomo allora è mortale. Si sostituisce x con socrate: se Socrate è un uomo, è mortale. Con il fatto Uomo(socrate), il modus ponens dà Mortale(socrate). Così lavorano i motori inferenziali e DLV.\"><defs><marker id=\"mo-fr\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--brand-600)\"/></marker></defs><rect x=\"230\" y=\"12\" width=\"676\" height=\"76\" rx=\"38\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"210\" y=\"56\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">REGOLA</text><text class=\"f\" x=\"568\" y=\"62\" text-anchor=\"middle\" font-size=\"34\" fill=\"var(--ink)\">∀x ( Uomo(x) → Mortale(x) )</text><g class=\"rv\"><path d=\"M568 92 V132\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#mo-fr)\"/><text x=\"596\" y=\"120\" font-size=\"22\" fill=\"var(--pl-k)\">x = socrate</text><rect x=\"230\" y=\"140\" width=\"676\" height=\"76\" rx=\"38\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"210\" y=\"184\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">CASO</text><text class=\"f\" x=\"568\" y=\"190\" text-anchor=\"middle\" font-size=\"34\" fill=\"var(--ink)\">Uomo(socrate) → Mortale(socrate)</text></g><g class=\"rv\"><path d=\"M568 220 V260\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#mo-fr)\"/><text x=\"596\" y=\"248\" font-size=\"22\" fill=\"var(--pl-k)\">con il fatto Uomo(socrate): <tspan font-style=\"italic\">modus ponens</tspan></text><rect x=\"230\" y=\"268\" width=\"676\" height=\"76\" rx=\"38\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"210\" y=\"312\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">CONCLUSIONE</text><text class=\"f\" x=\"568\" y=\"318\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"var(--pl-k)\">Mortale(socrate)</text></g><g class=\"rv\"><text x=\"568\" y=\"420\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink)\">Così lavorano i <tspan font-weight=\"700\" fill=\"var(--pl-k)\">motori inferenziali</tspan> (capitolo 8) e <tspan font-weight=\"700\" fill=\"var(--pl-k)\">DLV</tspan> (capitolo 9):</text><text x=\"568\" y=\"454\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink)\">ogni regola con le variabili si applica a tutti i fatti che le corrispondono</text></g></svg>",
   "occhiello": "6.5 · Ragionare con i quantificatori"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
