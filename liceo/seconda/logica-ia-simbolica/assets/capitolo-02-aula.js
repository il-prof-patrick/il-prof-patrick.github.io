window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "02",
 "titolo": "La logica proposizionale",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "La logica proposizionale",
   "sotto": "Frasi vere o false e le parole che le uniscono",
   "foto": {
    "src": "assets/copertine/cap-02.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "2.1",
   "titolo": "Le proposizioni",
   "sotto": "Che cosa hanno in comune «è sera», «fuori è buio», «Marco è in casa»?",
   "icona": "toggle-left"
  },
  {
   "tipo": "definizione",
   "titolo": "La proposizione",
   "frase": "Una **proposizione** è un **enunciato dichiarativo** a cui si può attribuire, **in modo oggettivo**, **uno e un solo valore di verità**: vero (V) oppure falso (F).",
   "parti": [
    [
     "message-square",
     "Dichiarativo: afferma che le cose stanno in un certo modo"
    ]
   ],
   "parafrasi": "Chiunque la controlli arriva allo stesso verdetto. Il verdetto può cambiare nel tempo («è sera» alle otto di mattina è falsa), ma in ogni momento è uno solo.",
   "occhiello": "2.1 · Le proposizioni"
  },
  {
   "tipo": "domanda",
   "testo": "“7 è un numero pari” è una proposizione?",
   "risposta": "Sì. È falsa, ma è una proposizione: conta che abbia un valore di verità, non che sia vera."
  },
  {
   "tipo": "casi",
   "titolo": "Che cosa non è una proposizione",
   "casi": [
    {
     "testo": "«7 è un numero pari» **è** una proposizione: è falsa, ma ha un valore di verità",
     "icona": "circle-check",
     "tono": "si",
     "etichetta": "Anche se falsa"
    },
    {
     "testo": "«Che ore sono?», «Chiudi la porta!»: non affermano niente",
     "icona": "circle-help",
     "tono": "no",
     "etichetta": "Domande e ordini"
    },
    {
     "testo": "«La pizza è il cibo più buono»: il valore cambia da persona a persona, non è **oggettivo**",
     "icona": "heart",
     "tono": "no",
     "etichetta": "Giudizi personali"
    },
    {
     "testo": "«Questa frase è falsa»: qualunque valore le si dia, si arriva a una contraddizione",
     "icona": "repeat",
     "tono": "no",
     "etichetta": "Paradossi"
    }
   ],
   "aClic": true,
   "occhiello": "2.1 · Le proposizioni"
  },
  {
   "tipo": "gettoni",
   "titolo": "I paradossi",
   "gettoni": [],
   "perche": [
    [
     "quote",
     "Il mentitore",
     "Eubulide (IV secolo a.C.): «Io sto mentendo». Se è vera è falsa, se è falsa è vera"
    ],
    [
     "circle-x",
     "Non è una proposizione",
     "sarebbe vera e falsa insieme, contro il principio di non contraddizione"
    ],
    [
     "scissors",
     "Il barbiere (Russell, 1918)",
     "rade tutti e soli gli uomini che non si radono da soli: chi rade il barbiere?"
    ],
    [
     "ban",
     "Un barbiere così non può esistere",
     "la storia spiegava un paradosso della teoria degli insiemi (1901)"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Bertrand_Russell_in_1936.jpg",
    "tit": "Bertrand Russell (1872–1970)",
    "alt": "Bertrand Russell (1872–1970)"
   },
   "occhiello": "2.1 · Nella storia"
  },
  {
   "tipo": "widget",
   "titolo": "È una proposizione?",
   "w": "proposizione",
   "occhiello": "2.1 · Le proposizioni"
  },
  {
   "tipo": "errore",
   "no": "«“La pizza è il cibo più buono” è una proposizione: per me è vera.»",
   "si": "Non è una proposizione: è un **giudizio personale**. Per qualcuno è vera, per qualcun altro falsa: non ha un valore di verità uguale per tutti."
  },
  {
   "tipo": "bivio",
   "titolo": "Ogni condizione di un «Se» è una proposizione",
   "frase": "«voto ≥ 6»",
   "rami": [
    {
     "titolo": "Vera",
     "testo": "il programma prende il ramo «sì». Nel computer è il bit **1**, il valore booleano `true`",
     "icona": "circle-check",
     "tono": "si"
    },
    {
     "titolo": "Falsa",
     "testo": "il programma prende il ramo «no». Nel computer è il bit **0**, il valore booleano `false`",
     "icona": "circle-x",
     "tono": "no"
    }
   ],
   "occhiello": "2.1 · Le proposizioni"
  },
  {
   "tipo": "gettoni",
   "titolo": "L’algebra del pensiero",
   "gettoni": [],
   "perche": [
    [
     "school",
     "Figlio di un calzolaio",
     "studia quasi da solo e diventa professore di matematica a Cork, in Irlanda"
    ],
    [
     "book",
     "*Le leggi del pensiero* (1854)",
     "il ragionamento diventa un calcolo con due soli valori, 1 e 0"
    ],
    [
     "binary",
     "L’algebra di Boole",
     "da lui prendono il nome i valori e il tipo booleani"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/George_Boole_color.jpg",
    "tit": "George Boole (1815–1864)",
    "alt": "George Boole (1815–1864)"
   },
   "occhiello": "2.1 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "2.2",
   "titolo": "Proposizioni atomiche e composte",
   "sotto": "Non tutte le proposizioni sono semplici come «è sera»: che cosa c’è dentro le altre?",
   "icona": "puzzle"
  },
  {
   "tipo": "definizione",
   "titolo": "Atomiche e composte",
   "frase": "Una proposizione è **atomica** se **non contiene altre proposizioni** («piove»).\n\nUna proposizione è **composta** se è **ottenuta da altre proposizioni per mezzo di connettivi** («se piove e non ho l’ombrello, mi bagno»).",
   "parafrasi": "Le atomiche sono i mattoni e i connettivi il modo di unirli. Anche «non piove» è composta: è «piove» con davanti «non».",
   "occhiello": "2.2 · Atomiche e composte"
  },
  {
   "tipo": "definizione",
   "titolo": "Il connettivo",
   "frase": "Un **connettivo logico** è un **operatore** che, applicato a una o più proposizioni, ne forma una nuova, il cui valore di verità **dipende solo dai valori di quelle**: «non», «e», «o», «se… allora».",
   "parafrasi": "Per sapere se «se piove e non ho l’ombrello, mi bagno» è stata rispettata basta sapere se pioveva, se avevo l’ombrello e se mi sono bagnato: non serve sapere altro.",
   "occhiello": "2.2 · Atomiche e composte"
  },
  {
   "tipo": "errore",
   "no": "«“Marco e Luca sono fratelli” è una proposizione composta, perché c’è la “e”.»",
   "si": "È **atomica**: qui «e» indica una **relazione** tra due persone, non unisce due proposizioni. Prova a dividerla: «Marco è fratello» da sola non ha senso. Invece «Marco e Luca sono alti» è composta: «Marco è alto» **e** «Luca è alto»."
  },
  {
   "tipo": "definizione",
   "titolo": "La variabile proposizionale",
   "frase": "Una **variabile proposizionale** è un **simbolo**, di solito una lettera minuscola (p, q, r…), che **sta al posto di una proposizione atomica**.",
   "parafrasi": "Come la x in algebra sta al posto di un numero. Con p = «piove», q = «ho l’ombrello», r = «mi bagno», la frase diventa «se p e non q, allora r».",
   "occhiello": "2.2 · Atomiche e composte"
  },
  {
   "tipo": "schema",
   "titolo": "Smontare una frase",
   "sel": "#s-smonta",
   "occhiello": "2.2 · Atomiche e composte"
  },
  {
   "tipo": "definizione",
   "titolo": "La logica proposizionale",
   "frase": "La **logica proposizionale** è la parte della logica classica che studia i ragionamenti la cui validità dipende **soltanto dai connettivi**: le proposizioni atomiche sono **unità non analizzate**.",
   "parti": [
    [
     "variable",
     "Le atomiche sono indicate con variabili proposizionali"
    ],
    [
     "search",
     "Dentro le frasi guarderà la logica dei predicati (capitolo 5)"
    ]
   ],
   "parafrasi": "Ogni proposizione composta ha un valore di verità **determinato da quelli delle atomiche**.",
   "occhiello": "2.2 · Atomiche e composte"
  },
  {
   "tipo": "casi",
   "titolo": "Che cosa vede la logica proposizionale",
   "casi": [
    {
     "titolo": "p → q · p · quindi q",
     "testo": "«Se piove, la strada è bagnata; piove; quindi la strada è bagnata». Lo rende valido il **«se… allora»**, che è un connettivo: la logica proposizionale lo vede.",
     "tono": "si",
     "etichetta": "Riconosce che è valido"
    },
    {
     "titolo": "p · q · quindi r",
     "testo": "«Tutti gli uomini sono mortali; Socrate è un uomo; quindi Socrate è mortale». Nessun connettivo: tre frasi, tre lettere scollegate. Ciò che lo rende valido sta **dentro** le frasi, in «tutti» e in «Socrate».",
     "tono": "no",
     "etichetta": "Non riconosce che è valido"
    }
   ],
   "aClic": true,
   "occhiello": "2.2 · Atomiche e composte"
  },
  {
   "tipo": "sezione",
   "num": "2.3",
   "titolo": "I connettivi NOT, AND, OR e XOR",
   "sotto": "Basta una parola a cambiare una regola: come si calcola il valore di una composta?",
   "icona": "toggle-right"
  },
  {
   "tipo": "definizione",
   "titolo": "La tavola di verità",
   "frase": "La **tavola di verità** di un connettivo è la tabella che, per **ogni combinazione possibile** dei valori delle proposizioni a cui si applica, dà il **valore della composta**.\n\nL’**arietà** di un connettivo è il **numero di proposizioni** a cui si applica: è **unario** se si applica a una sola, **binario** se a due.",
   "parafrasi": "La tavola è la carta d’identità del connettivo. Con due proposizioni i casi sono quattro, sempre nello stesso ordine, partendo dal falso: F F, F V, V F, V V.",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "tavola",
   "titolo": "NOT · la negazione",
   "intest": [
    "p",
    "¬p"
   ],
   "righe": [
    [
     "F",
     "V"
    ],
    [
     "V",
     "F"
    ]
   ],
   "esempi": [
    {
     "titolo": "«Non è vero che 7 è pari»",
     "testo": "è vera, perché «7 è pari» è falsa",
     "icona": "circle-slash-2"
    }
   ],
   "regola": "¬p è vera quando p è falsa e falsa quando p è vera: **rovescia** il valore di verità",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "tavola",
   "titolo": "AND · la congiunzione",
   "intest": [
    "p",
    "q",
    "p ∧ q"
   ],
   "righe": [
    [
     "F",
     "F",
     "F"
    ],
    [
     "F",
     "V",
     "F"
    ],
    [
     "V",
     "F",
     "F"
    ],
    [
     "V",
     "V",
     "V"
    ]
   ],
   "chiave": [
    3
   ],
   "esempi": [
    {
     "titolo": "«e»",
     "testo": "«Puoi uscire prima se hai l’autorizzazione dei genitori **e** il permesso della presidenza»: non ne basta una",
     "icona": "door-open"
    },
    {
     "titolo": "Anche «ma», «però», «eppure»",
     "testo": "«È bravo ma pigro» afferma che è bravo **e** che è pigro: la sfumatura di contrasto si perde",
     "icona": "quote"
    }
   ],
   "regola": "p ∧ q è vera **soltanto** quando p e q sono **entrambe vere**",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "domanda",
   "testo": "“Sconto per chi ha meno di 18 anni o è studente” e “il menù comprende primo o secondo”: in tutti e due i casi posso avere entrambe le cose?",
   "risposta": ""
  },
  {
   "tipo": "tavola",
   "titolo": "OR · la disgiunzione inclusiva",
   "intest": [
    "p",
    "q",
    "p ∨ q"
   ],
   "righe": [
    [
     "F",
     "F",
     "F"
    ],
    [
     "F",
     "V",
     "V"
    ],
    [
     "V",
     "F",
     "V"
    ],
    [
     "V",
     "V",
     "V"
    ]
   ],
   "chiave": [
    3
   ],
   "esempi": [
    {
     "titolo": "«Sconto per chi ha meno di 18 anni o è studente»",
     "testo": "chi ha 16 anni ed è studente ha lo sconto",
     "icona": "ticket"
    },
    {
     "titolo": "«Serve la tessera o un documento»",
     "testo": "se li hai entrambi, entri lo stesso",
     "icona": "id-card"
    }
   ],
   "regola": "p ∨ q è vera quando **almeno una** fra p e q è vera, anche entrambe (latino *vel*)",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "tavola",
   "titolo": "XOR · la disgiunzione esclusiva",
   "intest": [
    "p",
    "q",
    "p ⊕ q"
   ],
   "righe": [
    [
     "F",
     "F",
     "F"
    ],
    [
     "F",
     "V",
     "V"
    ],
    [
     "V",
     "F",
     "V"
    ],
    [
     "V",
     "V",
     "F"
    ]
   ],
   "chiave": [
    3
   ],
   "esempi": [
    {
     "titolo": "«Il menù comprende primo o secondo»",
     "testo": "si sceglie uno solo dei due piatti; anche «testa o croce»",
     "icona": "utensils"
    },
    {
     "titolo": "«Domani c’è la verifica o l’interrogazione»",
     "testo": "l’ambiguità del capitolo 1: se possono esserci entrambe è un OR, se una sola è uno XOR",
     "icona": "split"
    }
   ],
   "regola": "p ⊕ q è vera quando **esattamente una** è vera: rispetto all’OR cambia solo l’ultima riga (latino *aut aut*)",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "errore",
   "no": "«“Sconto per chi ha meno di 18 anni o è studente”: se ho 16 anni e sono studente lo sconto non vale, perché la “o” vuol dire una sola delle due.»",
   "si": "In logica **«o» è inclusiva**, salvo che si dica esplicitamente il contrario: la proposizione è vera anche quando sono vere entrambe. Lo sconto vale."
  },
  {
   "tipo": "definizione",
   "titolo": "La porta logica",
   "frase": "Una **porta logica** è un **circuito elettronico che realizza un connettivo**: riceve in ingresso **bit** (1 = vero, 0 = falso) e produce in uscita il bit del **valore del connettivo**.",
   "parti": [
    [
     "microchip",
     "Gli interruttori sono transistor: un processore ne ha miliardi"
    ]
   ],
   "parafrasi": "Una porta AND dà 1 solo quando riceve due 1. Tutto ciò che fa un computer, anche sommare due numeri, nasce dal combinare porte logiche.",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "schema",
   "titolo": "Interruttori in serie e in parallelo",
   "sel": "#s-circuiti",
   "occhiello": "2.3 · I connettivi"
  },
  {
   "tipo": "gettoni",
   "titolo": "L’algebra di Boole diventa un circuito",
   "gettoni": [],
   "perche": [
    [
     "graduation-cap",
     "Una tesi al MIT (1937)",
     "l’algebra di Boole descrive proprio i circuiti fatti di interruttori"
    ],
    [
     "git-compare",
     "Formula e circuito",
     "un circuito si progetta scrivendo una formula, una formula si costruisce come circuito"
    ],
    [
     "zap",
     "Più di ottant’anni dopo Boole",
     "il calcolo con 1 e 0 diventa elettricità: l’idea alla base di ogni computer"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/ClaudeShannon_MFO3807.jpg",
    "tit": "Claude Shannon (1916–2001)",
    "alt": "Claude Shannon (1916–2001)"
   },
   "occhiello": "2.3 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "2.4",
   "titolo": "Implicazione e doppia implicazione",
   "sotto": "«Se prendi 8, ti porto al cinema»: quando si può dire che la promessa è stata tradita?",
   "icona": "handshake"
  },
  {
   "tipo": "definizione",
   "titolo": "L’implicazione",
   "frase": "L’**implicazione** (p → q) è la proposizione composta **falsa soltanto quando p è vera e q è falsa**, vera in tutti gli altri casi.\n\nIn «se p allora q» la prima proposizione si chiama **antecedente** (p), la seconda **conseguente** (q).",
   "parafrasi": "È come una promessa o una regola: la smentisce soltanto un caso in cui la condizione si verifica e la conseguenza no.",
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "tavola",
   "titolo": "IMPLICAZIONE · se… allora",
   "intest": [
    "p",
    "q",
    "p → q"
   ],
   "righe": [
    [
     "F",
     "F",
     "V"
    ],
    [
     "F",
     "V",
     "V"
    ],
    [
     "V",
     "F",
     "F"
    ],
    [
     "V",
     "V",
     "V"
    ]
   ],
   "chiave": [
    2
   ],
   "esempi": [
    {
     "titolo": "«Se prendi 8, ti porto al cinema»",
     "testo": "è tradita solo se prendi 8 e non vai al cinema",
     "icona": "handshake"
    },
    {
     "titolo": "Antecedente falso: vera a vuoto",
     "testo": "se prendi 5 la promessa non dice niente, quindi nessun caso la può smentire: per la bivalenza «non tradita» vuol dire **vera**",
     "icona": "shield-check"
    }
   ],
   "tonoChiave": "no",
   "regola": "p → q è **falsa soltanto** quando p è vera e q è falsa",
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "domanda",
   "testo": "Prendi 5, ma ti porto al cinema lo stesso: ho tradito la promessa?",
   "risposta": ""
  },
  {
   "tipo": "anim",
   "titolo": "La promessa è stata mantenuta?",
   "id": "f-promessa",
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "anim",
   "titolo": "Una regola sui numeri",
   "id": "f-numeri",
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "errore",
   "no": "«“Se piove prendo l’ombrello”: oggi non piove, quindi la frase è falsa.»",
   "si": "Con l’**antecedente falso** l’implicazione è **vera**: la regola dice che cosa faccio quando piove, e oggi non è stata violata. È il principio ***ex falso quodlibet***, «dal falso segue qualunque cosa»: se l’antecedente è falso, l’implicazione è vera qualunque sia il conseguente."
  },
  {
   "tipo": "tavola",
   "titolo": "La doppia implicazione",
   "intest": [
    "p",
    "q",
    "p ↔ q"
   ],
   "righe": [
    [
     "F",
     "F",
     "V"
    ],
    [
     "F",
     "V",
     "F"
    ],
    [
     "V",
     "F",
     "F"
    ],
    [
     "V",
     "V",
     "V"
    ]
   ],
   "chiave": [
    0,
    3
   ],
   "esempi": [
    {
     "titolo": "Nei due sensi",
     "testo": "«Un numero è pari se e solo se è divisibile per 2»; «puoi uscire se e solo se hai finito i compiti»",
     "icona": "arrow-left-right"
    },
    {
     "titolo": "La differenza con →",
     "testo": "«divisibile per 4 → pari» vale, «divisibile per 4 ↔ pari» no: 6 è pari ma non divisibile per 4",
     "icona": "circle-x",
     "tono": "no"
    }
   ],
   "regola": "p ↔ q è vera quando p e q hanno **lo stesso valore** di verità: equivale a (p → q) ∧ (q → p)",
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "bivio",
   "titolo": "«Se finisci i compiti, puoi uscire»",
   "frase": "«**Se** finisci i compiti, puoi uscire»: e se non li finisci?",
   "rami": [
    {
     "titolo": "Implicazione · f → u",
     "testo": "non dice niente su chi non finisce i compiti: potrebbe uscire lo stesso",
     "icona": "arrow-right"
    },
    {
     "titolo": "Doppia implicazione · f ↔ u",
     "testo": "senza compiti finiti non si esce: è ciò che di solito intendiamo, perché nella lingua «se» vuol dire spesso «se e solo se». In logica no.",
     "icona": "arrow-left-right"
    }
   ],
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "widget",
   "titolo": "Interruttori e lampadina",
   "w": "interruttori",
   "occhiello": "2.4 · Implicazione"
  },
  {
   "tipo": "sezione",
   "num": "2.5",
   "titolo": "Dalla lingua alle formule",
   "sotto": "Con proposizioni e connettivi, come si traduce in simboli una frase qualunque?",
   "icona": "languages"
  },
  {
   "tipo": "anim",
   "titolo": "Traduci la frase",
   "id": "f-traduci",
   "occhiello": "2.5 · Dalla lingua alle formule"
  },
  {
   "tipo": "tabella",
   "titolo": "Connettivi nascosti",
   "righe": [
    [
     "Nella lingua",
     "In logica",
     "Esempio"
    ],
    [
     "ma, però, anche se, eppure",
     "∧",
     "«È bravo ma pigro» → b ∧ p"
    ],
    [
     "né… né…",
     "¬p ∧ ¬q",
     "«Né piove né nevica» → ¬p ∧ ¬n"
    ],
    [
     "o… o…, oppure ma non entrambi",
     "⊕",
     "«O vieni o resti» → v ⊕ r"
    ],
    [
     "se, quando, ogni volta che",
     "p → q",
     "«Quando piove prendo l’ombrello» → p → o"
    ],
    [
     "p solo se q",
     "p → q",
     "«Esci solo se hai finito i compiti» → e → c"
    ],
    [
     "p a meno che q",
     "¬q → p",
     "«Esco, a meno che piova» → ¬p → e"
    ]
   ],
   "occhiello": "2.5 · Dalla lingua alle formule"
  },
  {
   "tipo": "domanda",
   "testo": "“Né piove né nevica”: come si scrive con i connettivi?",
   "risposta": "¬p ∧ ¬n: non piove **e** non nevica."
  },
  {
   "tipo": "bivio",
   "titolo": "Precedenza e parentesi",
   "frase": "¬p ∧ q",
   "rami": [
    {
     "titolo": "(¬p) ∧ q",
     "testo": "così si legge: prima ¬, poi ∧, poi ∨, poi → e infine ↔, come in algebra la moltiplicazione si fa prima dell’addizione",
     "icona": "list-ordered",
     "tono": "si"
    },
    {
     "titolo": "¬(p ∧ q)",
     "testo": "per dire questo servono le parentesi: quando c’è un dubbio, **tolgono ogni ambiguità**",
     "icona": "parentheses",
     "tono": "forse"
    }
   ],
   "occhiello": "2.5 · Dalla lingua alle formule"
  },
  {
   "tipo": "errore",
   "no": "«“Non è vero che piove e fa freddo” si scrive ¬p ∧ f.»",
   "si": "Si scrive **¬(p ∧ f)**: il «non è vero che» vale per tutta la frase «piove e fa freddo». Senza parentesi il ¬ vale solo per p, e la formula direbbe «non piove e fa freddo»."
  },
  {
   "tipo": "definizione",
   "titolo": "Le formule ben formate",
   "frase": "Le **formule ben formate** della logica proposizionale sono le sequenze di simboli costruite con le **regole di sintassi**, e soltanto queste.",
   "parti": [
    [
     "variable",
     "Ogni variabile è una formula ben formata"
    ],
    [
     "circle-slash-2",
     "Se A lo è, lo è anche ¬A"
    ],
    [
     "plus",
     "Se A e B lo sono, lo sono (A ∧ B), (A ∨ B), (A ⊕ B), (A → B), (A ↔ B)"
    ]
   ],
   "parafrasi": "Sono le formule che il linguaggio accetta, come le righe di codice senza errori di sintassi: «p ∧ ∨ q» e «(p ∧ q» non vogliono dire niente.",
   "occhiello": "2.5 · Dalla lingua alle formule"
  },
  {
   "tipo": "errore",
   "no": "«In Flowgorithm scrivo la condizione `voto == 6 or 7 or 8`.»",
   "si": "Ogni parte di un OR deve essere una proposizione completa: `voto == 6 or voto == 7 or voto == 8`. In italiano «il voto è 6, 7 o 8» sottintende «il voto è» davanti a ogni numero; in un linguaggio formale non si sottintende niente."
  },
  {
   "tipo": "flusso",
   "titolo": "La logica proposizionale è un linguaggio formale",
   "blocchi": [
    {
     "titolo": "Simboli",
     "testo": "variabili, connettivi, parentesi",
     "icona": "shapes"
    },
    {
     "titolo": "Formula ben formata",
     "testo": "(s ∧ b) → l",
     "icona": "code"
    },
    {
     "titolo": "Valore di verità",
     "testo": "V o F, dalle tavole",
     "icona": "toggle-left",
     "tono": "fine"
    }
   ],
   "frecce": [
    "sintassi",
    "semantica"
   ],
   "occhiello": "2.5 · Dalla lingua alle formule"
  },
  {
   "tipo": "esercizi",
   "titolo": "Dall’italiano alla formula (1/2)",
   "occhiello": "2.5 · Esercizi",
   "w": "traduci",
   "voci": [
    [
     "«Piove e fa freddo»",
     "p = «piove», f = «fa freddo»",
     "p ∧ f"
    ],
    [
     "«Non piove, ma fa freddo»",
     "p = «piove», f = «fa freddo»",
     "¬p ∧ f"
    ],
    [
     "«Né studio né ascolto musica»",
     "s = «studio», m = «ascolto musica»",
     "¬s ∧ ¬m"
    ],
    [
     "«Non è vero che studio e ascolto musica»",
     "s = «studio», m = «ascolto musica»",
     "¬(s ∧ m)"
    ],
    [
     "«O prendi il bus o vai a piedi»",
     "b = «prendi il bus», a = «vai a piedi»",
     "b ⊕ a"
    ],
    [
     "«Esci solo se hai finito i compiti»",
     "e = «esci», c = «hai finito i compiti»",
     "e → c"
    ]
   ]
  },
  {
   "tipo": "esercizi",
   "titolo": "Dall’italiano alla formula (2/2)",
   "occhiello": "2.5 · Esercizi",
   "w": "traduci",
   "voci": [
    [
     "«Hai lo sconto se hai meno di 18 anni o sei studente»",
     "s = «hai lo sconto», m = «hai meno di 18 anni», t = «sei studente»",
     "(m ∨ t) → s"
    ],
    [
     "«Vado al mare, a meno che piova»",
     "m = «vado al mare», p = «piove»",
     "¬p → m"
    ],
    [
     "«Se suona la sveglia e non è domenica, mi alzo»",
     "s = «suona la sveglia», d = «è domenica», a = «mi alzo»",
     "(s ∧ ¬d) → a"
    ],
    [
     "«Se non studi, non passi la verifica»",
     "s = «studi», v = «passi la verifica»",
     "¬s → ¬v"
    ],
    [
     "«Il telefono si sblocca se e solo se l’impronta è giusta»",
     "t = «il telefono si sblocca», i = «l’impronta è giusta»",
     "t ↔ i"
    ],
    [
     "«Esco anche se piove»",
     "e = «esco», p = «piove»",
     "e ∧ p"
    ]
   ]
  },
  {
   "tipo": "esercizi",
   "titolo": "Dalla formula all’italiano (1/2)",
   "occhiello": "2.5 · Esercizi",
   "w": "leggi",
   "voci": [
    [
     "p ∧ ¬o",
     "p = «piove», o = «prendo l’ombrello»",
     "«Piove e non prendo l’ombrello»"
    ],
    [
     "¬(p ∧ f)",
     "p = «piove», f = «fa freddo»",
     "«Non è vero che piove e fa freddo»"
    ],
    [
     "¬p ∧ ¬f",
     "p = «piove», f = «fa freddo»",
     "«Né piove né fa freddo»"
    ],
    [
     "s → v",
     "s = «studi», v = «passi la verifica»",
     "«Se studi, passi la verifica»"
    ],
    [
     "v → s",
     "s = «studi», v = «passi la verifica»",
     "«Passi la verifica solo se studi»"
    ],
    [
     "b ⊕ a",
     "b = «prendo il bus», a = «vado a piedi»",
     "«O prendo il bus o vado a piedi»"
    ]
   ]
  },
  {
   "tipo": "esercizi",
   "titolo": "Dalla formula all’italiano (2/2)",
   "occhiello": "2.5 · Esercizi",
   "w": "leggi",
   "voci": [
    [
     "t ∨ d",
     "t = «hai la tessera», d = «hai un documento»",
     "«Hai la tessera o un documento, anche tutti e due»"
    ],
    [
     "¬p → m",
     "p = «piove», m = «vado al mare»",
     "«Vado al mare, a meno che piova»"
    ],
    [
     "(a ∧ p) → u",
     "a = «hai l’autorizzazione dei genitori», p = «hai il permesso della presidenza», u = «puoi uscire prima»",
     "«Se hai l’autorizzazione dei genitori e il permesso della presidenza, puoi uscire prima»"
    ],
    [
     "t ↔ i",
     "t = «il telefono si sblocca», i = «l’impronta è giusta»",
     "«Il telefono si sblocca se e solo se l’impronta è giusta»"
    ],
    [
     "¬(s ∨ g)",
     "s = «guardo una serie», g = «gioco ai videogiochi»",
     "«Non è vero che guardo una serie o gioco ai videogiochi»"
    ],
    [
     "p → ¬e",
     "p = «piove», e = «esco»",
     "«Se piove, non esco»"
    ]
   ]
  }
 ],
 "stile": "schema"
};
