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
   "sotto": "«Tutti hanno la giustificazione», «qualcuno ha dimenticato il libretto»: come si scrivono in formula?",
   "icona": "users"
  },
  {
   "tipo": "definizione",
   "titolo": "I quantificatori",
   "frase": "Il **quantificatore universale ∀** e il **quantificatore esistenziale ∃**, messi davanti a una variabile x e a una formula, ne formano una nuova: **∀x P(x)** è vera se P(x) è vera **per ogni oggetto del dominio**; **∃x P(x)** è vera se lo è **per almeno un oggetto**.",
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
   "parafrasi": "∀x Giustificato(x): «per ogni x, x è giustificato». ∃x Giustificato(x): «esiste almeno un x tale che x è giustificato».",
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "anim",
   "titolo": "Il controllore",
   "id": "f-controllore",
   "msg": "Per falsificare «tutti» basta **un controesempio**, per verificare «qualcuno» basta **un esempio**",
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
   "frase": "Una variabile è **vincolata** se compare nel **campo d’azione** di un quantificatore sulla stessa variabile, **libera** altrimenti. Una formula **senza variabili libere** si dice **chiusa**.",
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
     "Giustificato(x): aperta"
    ]
   ],
   "parafrasi": "Una formula chiusa è una **proposizione**: in un’interpretazione è vera o falsa.",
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
     2
    ]
   ],
   "msg": "∀x Giustificato(x), pezzo per pezzo",
   "occhiello": "6.1 · ∀ ed ∃"
  },
  {
   "tipo": "sezione",
   "num": "6.2",
   "titolo": "Tradurre con i quantificatori",
   "sotto": "Tutti, nessuno, qualcuno: in quanti modi si possono collegare due classi?",
   "icona": "shapes"
  },
  {
   "tipo": "definizione",
   "titolo": "Le forme categoriche",
   "frase": "Le **forme categoriche** sono le quattro forme di proposizione che collegano **due classi** con un quantificatore: **universali** o **particolari**, **affermative** o **negative**. Si indicano con le lettere A, E, I, O.",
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
   "parafrasi": "«Tutti gli studenti sono promossi» è universale e affermativa, «qualche studente non è promosso» è particolare e negativa.",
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
     "Formula",
     "Nel diagramma"
    ],
    [
     "**A** universale affermativa",
     "«Tutti gli studenti sono promossi»",
     "∀x(Studente(x) → Promosso(x))",
     "studenti dentro promossi"
    ],
    [
     "**E** universale negativa",
     "«Nessuno studente è bocciato»",
     "∀x(Studente(x) → ¬Bocciato(x))",
     "i cerchi non si toccano"
    ],
    [
     "**I** particolare affermativa",
     "«Qualche studente è promosso»",
     "∃x(Studente(x) ∧ Promosso(x))",
     "almeno un punto in comune"
    ],
    [
     "**O** particolare negativa",
     "«Qualche studente non è promosso»",
     "∃x(Studente(x) ∧ ¬Promosso(x))",
     "uno studente fuori dai promossi"
    ]
   ],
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
   "msg": "La regola pratica per tradurre",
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
   "sotto": "Il contrario di «tutti hanno lo smartphone» è «nessuno ha lo smartphone»?",
   "icona": "repeat"
  },
  {
   "tipo": "domanda",
   "testo": "Il contrario di “tutti i miei compagni hanno lo smartphone” è “nessuno ha lo smartphone”?",
   "risposta": "No. La negazione è «**almeno uno** non ce l’ha». «Nessuno ce l’ha» è un’altra frase, che può essere falsa insieme alla prima (per esempio se metà della classe ha lo smartphone)."
  },
  {
   "tipo": "casi",
   "titolo": "Negare un quantificatore",
   "casi": [
    {
     "titolo": "¬∀x P(x) ≡ ∃x ¬P(x)",
     "testo": "«non tutti hanno la giustificazione» = «qualcuno non ce l’ha»",
     "tono": "si",
     "etichetta": "«Non tutti» = «qualcuno no»"
    },
    {
     "titolo": "¬∃x P(x) ≡ ∀x ¬P(x)",
     "testo": "«nessuno ha la giustificazione» = «ognuno ne è senza»",
     "tono": "si",
     "etichetta": "«Nessuno» = «ognuno no»"
    }
   ],
   "msg": "Si **cambia quantificatore** e si **sposta la negazione dentro**",
   "riga": "Sono le leggi di De Morgan del capitolo 3, allargate a tutto il dominio: ∀ è un grande AND, ∃ un grande OR.",
   "occhiello": "6.3 · Negare i quantificatori"
  },
  {
   "tipo": "linea",
   "titolo": "Il quadrato delle opposizioni",
   "occhiello": "6.3 · Nella storia",
   "punti": [
    [
     "Aristotele",
     "l’inventore del sillogismo studia come le forme A, E, I, O si oppongono"
    ],
    [
     "Apuleio e Boezio",
     "nella tarda antichità le dispongono ai quattro angoli di un quadrato"
    ],
    [
     "Dal Medioevo",
     "il quadrato delle opposizioni si studia nelle scuole, per secoli"
    ]
   ]
  },
  {
   "tipo": "definizione",
   "titolo": "Contraddittorie e contrarie",
   "frase": "Due proposizioni sono **contraddittorie** se una è vera **esattamente quando** l’altra è falsa; sono **contrarie** se **non possono essere vere insieme**, ma possono essere **false insieme**.",
   "parti": [
    [
     "circle-slash",
     "Contraddittorie: come una frase e la sua negazione"
    ],
    [
     "users",
     "Contrarie: «tutti» e «nessuno» sono false se ce l’ha metà della classe"
    ]
   ],
   "parafrasi": "Di due contraddittorie ne è vera sempre una e una sola; due contrarie si escludono, ma possono sbagliare tutte e due.",
   "occhiello": "6.3 · Negare i quantificatori"
  },
  {
   "tipo": "schema",
   "titolo": "Il quadrato delle opposizioni",
   "sel": "#s-opposizioni",
   "msg": "Le diagonali sono contraddittorie, il lato in alto unisce due contrarie",
   "occhiello": "6.3 · Negare i quantificatori"
  },
  {
   "tipo": "bivio",
   "titolo": "Tutti… non…",
   "frase": "«**Tutti** gli studenti **non** hanno fatto i compiti»",
   "rami": [
    {
     "titolo": "Nessuno li ha fatti",
     "testo": "∀x ¬Compiti(x)",
     "icona": "circle-x"
    },
    {
     "titolo": "Non tutti li hanno fatti",
     "testo": "¬∀x Compiti(x): qualcuno sì e qualcuno no",
     "icona": "circle-help"
    }
   ],
   "msg": "L’ambiguità del capitolo 1: la formula costringe a scegliere",
   "occhiello": "6.3 · Negare i quantificatori"
  },
  {
   "tipo": "domanda",
   "testo": "“Tutti gli studenti non hanno fatto i compiti”: quanti li hanno fatti?",
   "risposta": "La frase è ambigua. Può voler dire «nessuno li ha fatti», ∀x ¬Compiti(x), oppure «non tutti li hanno fatti», ¬∀x Compiti(x), cioè qualcuno sì e qualcuno no. La formula costringe a scegliere."
  },
  {
   "tipo": "sezione",
   "num": "6.4",
   "titolo": "Più quantificatori nella stessa frase",
   "sotto": "«Ognuno ha un compagno di banco», «c’è un professore che conosce tutti»: se i quantificatori sono due, l’ordine conta?",
   "icona": "arrow-left-right"
  },
  {
   "tipo": "casi",
   "titolo": "L’ordine dei quantificatori",
   "casi": [
    {
     "titolo": "∀x ∃y CompagnoDiBanco(y, x)",
     "testo": "per ogni studente esiste un compagno di banco",
     "tono": "si",
     "etichetta": "Ognuno ha il suo"
    },
    {
     "titolo": "∃y ∀x CompagnoDiBanco(y, x)",
     "testo": "esiste uno studente compagno di banco di tutti",
     "tono": "forse",
     "etichetta": "Uno solo per tutti"
    }
   ],
   "msg": "**L’ordine dei quantificatori cambia il significato**",
   "occhiello": "6.4 · Più quantificatori"
  },
  {
   "tipo": "domanda",
   "testo": "“Ognuno ha qualcuno che lo segue su Instagram” e “c’è qualcuno che segue tutti”: dicono la stessa cosa?",
   "risposta": "No. La prima dice che ognuno ha almeno un follower, magari diverso per ciascuno; la seconda che esiste una persona che segue tutti. L’ordine dei quantificatori cambia il significato."
  },
  {
   "tipo": "anim",
   "titolo": "Ognuno ha il suo compagno di banco",
   "id": "f-compagni",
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
   "sotto": "«Tutti gli abbonati entrano gratis; Anna è abbonata»: ora si può dimostrare che Anna entra gratis?",
   "icona": "arrow-down-to-dot"
  },
  {
   "tipo": "anim",
   "titolo": "Dalla regola al caso",
   "id": "f-istanza",
   "occhiello": "6.5 · Ragionare con i quantificatori"
  },
  {
   "tipo": "definizione",
   "titolo": "L’istanziazione universale",
   "frase": "L’**istanziazione universale** (o eliminazione di ∀) è la regola di inferenza che da **∀x P(x)** permette di ricavare **P(c)** per **qualunque costante c**.",
   "parti": [
    [
     "users",
     "Se vale per tutti…"
    ],
    [
     "user",
     "…vale anche per ciascuno"
    ]
   ],
   "parafrasi": "Da «per ogni x, se x è abbonato entra gratis» si passa a «se Anna è abbonata, Anna entra gratis»: con lei si dimostra finalmente il sillogismo di Socrate.",
   "occhiello": "6.5 · Ragionare con i quantificatori"
  },
  {
   "tipo": "tabella",
   "titolo": "Le quattro regole dei quantificatori",
   "msg": "**La sostituzione della variabile è il cuore dei motori inferenziali** (capitolo 8) e di DLV (capitolo 9)",
   "righe": [
    [
     "Regola",
     "Che cosa permette",
     "Esempio"
    ],
    [
     "**eliminazione di ∀** (istanziazione universale)",
     "da «vale per ogni x» a «vale per questo oggetto»",
     "da ∀x(Uomo(x) → Mortale(x)) a Uomo(socrate) → Mortale(socrate)"
    ],
    [
     "**introduzione di ∃** (generalizzazione esistenziale)",
     "da «vale per questo oggetto» a «esiste qualcuno per cui vale»",
     "da EntraGratis(anna) a ∃x EntraGratis(x)"
    ],
    [
     "**introduzione di ∀**",
     "dimostrata per un x **qualsiasi**, vale per tutti",
     "«preso un triangolo qualsiasi, la somma degli angoli è 180°»"
    ],
    [
     "**eliminazione di ∃**",
     "se esiste qualcuno con una proprietà, gli si dà un nome nuovo",
     "da ∃x HaDimenticatoIlLibretto(x): «chiamiamolo c»"
    ]
   ],
   "occhiello": "6.5 · Ragionare con i quantificatori"
  }
 ],
 "stile": "schema"
};
