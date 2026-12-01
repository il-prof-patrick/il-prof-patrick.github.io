window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "09",
 "titolo": "DLV: costruire una base di conoscenza",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "DLV: costruire una base di conoscenza",
   "sotto": "Fatti e regole in un vero linguaggio",
   "foto": {
    "src": "assets/copertine/cap-09.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "9.1",
   "titolo": "Programmare descrivendo: DLV",
   "sotto": "In Flowgorithm si scrivono i passi: si può programmare senza scriverne nessuno?",
   "icona": "code"
  },
  {
   "tipo": "domanda",
   "testo": "In Flowgorithm dici al computer che cosa fare, passo per passo. In DLV non scrivi nessun passo: come fa a trovare la risposta?",
   "risposta": "Dentro DLV c’è un motore inferenziale (capitolo 8) che applica le regole ai fatti finché non ricava più niente di nuovo."
  },
  {
   "tipo": "definizione",
   "titolo": "Imperativo e dichiarativo",
   "frase": "La **programmazione imperativa** e la **programmazione dichiarativa** sono due **paradigmi**: nella prima il programma è una **sequenza di istruzioni** che dicono **come** calcolare il risultato; nella seconda descrive **che cosa è vero**, con fatti e regole, e il risultato lo ricava l’**interprete**.",
   "parti": [
    [
     "list-ordered",
     "Flowgorithm: istruzioni in ordine, cicli, condizioni"
    ],
    [
     "scroll-text",
     "DLV: fatti e regole, in qualunque ordine"
    ]
   ],
   "parafrasi": "**Il programma descrive il mondo, e il computer ricava da solo tutto ciò che ne segue.**",
   "occhiello": "9.1 · Programmare descrivendo"
  },
  {
   "tipo": "tabella",
   "titolo": "Flowgorithm e DLV",
   "righe": [
    [
     "",
     "Flowgorithm (imperativo)",
     "DLV (dichiarativo)"
    ],
    [
     "Che cosa si scrive",
     "i passi da eseguire",
     "fatti e regole"
    ],
    [
     "L’ordine conta?",
     "sì",
     "no"
    ],
    [
     "«Quali animali sono mammiferi?»",
     "un ciclo su tutti gli animali, con un «Se ha il pelo…»",
     "`mammifero(X) :- ha_pelo(X).`"
    ],
    [
     "Chi trova la risposta",
     "il programma, seguendo i passi",
     "il motore di DLV"
    ]
   ],
   "occhiello": "9.1 · Programmare descrivendo"
  },
  {
   "tipo": "linea",
   "titolo": "La famiglia dei linguaggi logici",
   "punti": [
    [
     "1972",
     "**Prolog**, il primo; poi **Datalog**, usato nelle basi di dati"
    ],
    [
     "Anni ’90",
     "nasce l’***Answer Set Programming***"
    ],
    [
     "Fine anni ’90",
     "**DLV**: Università della Calabria (gruppo di Nicola Leone) e Politecnico di Vienna"
    ]
   ],
   "occhiello": "9.1 · Programmare descrivendo"
  },
  {
   "tipo": "definizione",
   "titolo": "L’*answer set*",
   "frase": "Un ***answer set*** di un programma è un insieme di fatti che **contiene tutti i fatti** del programma, **rispetta ogni regola** (se il corpo è vero, c’è anche la testa) e ogni vincolo, e **non contiene niente che non sia necessario**.",
   "parti": [
    [
     "braces",
     "DLV lo stampa tra parentesi graffe"
    ]
   ],
   "parafrasi": "È l’insieme di tutto ciò che è vero secondo il programma: i fatti scritti più quelli ricavati dalle regole.",
   "occhiello": "9.1 · Programmare descrivendo"
  },
  {
   "tipo": "flusso",
   "titolo": "Come si usa DLV",
   "blocchi": [
    {
     "titolo": "zoo.dl",
     "testo": "un file di testo con fatti e regole, scritto anche con il Blocco note",
     "icona": "file-code"
    },
    {
     "titolo": "dlv zoo.dl",
     "testo": "il comando, dal terminale",
     "icona": "terminal"
    },
    {
     "titolo": "L’answer set",
     "testo": "{ ha_pelo(leone), …, mammifero(leone), … }: i fatti scritti e quelli ricavati",
     "icona": "braces",
     "tono": "fine"
    }
   ],
   "riga": "Le righe che iniziano con % sono commenti: DLV le ignora, servono a chi legge.",
   "occhiello": "9.1 · Programmare descrivendo"
  },
  {
   "tipo": "sezione",
   "num": "9.2",
   "titolo": "I fatti",
   "sotto": "Come si scrive un fatto perché DLV lo capisca?",
   "icona": "tag"
  },
  {
   "tipo": "codice",
   "titolo": "I fatti dello zoo",
   "html": "<span class=\"c\">% proprietà: un argomento</span>\n<span class=\"k\">ha_pelo</span>(leone).   <span class=\"k\">ha_piume</span>(aquila).   <span class=\"k\">allatta</span>(delfino).\n<span class=\"c\">% relazioni: più argomenti</span>\n<span class=\"k\">mangia</span>(leone, gazzella).   <span class=\"k\">mangia</span>(serpente, topo).\n<span class=\"k\">peso</span>(leone, <span class=\"a\">190</span>).   <span class=\"k\">vive_in</span>(leone, savana).",
   "msg": "Un fatto è un predicato con i suoi argomenti (capitolo 5) seguito da un **punto**",
   "occhiello": "9.2 · I fatti"
  },
  {
   "tipo": "casi",
   "titolo": "Le regole di scrittura",
   "casi": [
    {
     "testo": "predicati e costanti: `ha_pelo`, `leone`; le parole composte con il trattino basso",
     "icona": "case-lower",
     "tono": "si",
     "etichetta": "Minuscolo"
    },
    {
     "testo": "ogni fatto termina con un punto",
     "icona": "circle-dot",
     "tono": "si",
     "etichetta": "Il punto"
    },
    {
     "testo": "`mangia(leone, gazzella)` non è `mangia(gazzella, leone)`",
     "icona": "arrow-left-right",
     "tono": "si",
     "etichetta": "L’ordine conta"
    },
    {
     "testo": "nel DLV classico niente negativi: il segno `-` è la negazione forte",
     "icona": "hash",
     "tono": "forse",
     "etichetta": "Numeri ≥ 0"
    }
   ],
   "riga": "Senza regole, DLV risponde con un answer set che contiene soltanto i fatti scritti.",
   "occhiello": "9.2 · I fatti"
  },
  {
   "tipo": "errore",
   "no": "«Scrivo `Mammifero(Leone).`»",
   "si": "In DLV predicati e costanti vanno **in minuscolo**: con la maiuscola, `Leone` sarebbe una **variabile** (9.3). E ogni fatto e ogni regola finiscono con il **punto**: senza, DLV segnala un errore di sintassi."
  },
  {
   "tipo": "sezione",
   "num": "9.3",
   "titolo": "Le regole",
   "sotto": "E le regole? Come si dice a DLV «se… allora…»?",
   "icona": "git-merge"
  },
  {
   "tipo": "anatomia",
   "titolo": "Anatomia di una regola DLV",
   "codice": "mammifero(X) :- ha_pelo(X).",
   "parti": [
    [
     "mammifero(X)",
     "Testa",
     "la conclusione"
    ],
    [
     ":-",
     "Si legge «se»",
     "testa se corpo, come le clausole di Horn"
    ],
    [
     "ha_pelo(X)",
     "Corpo",
     "le condizioni"
    ],
    [
     "X",
     "Variabile",
     "maiuscola, vale per tutti (capitolo 6)"
    ]
   ],
   "msg": "«X è un mammifero **se** X ha il pelo»: DLV la applica a ogni animale che ha il pelo",
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "codice",
   "titolo": "I connettivi con le regole",
   "html": "<span class=\"k\">rettile</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">ha_squame</span>(<span class=\"s\">X</span>), <span class=\"k\">depone_uova</span>(<span class=\"s\">X</span>).\n\n<span class=\"k\">mammifero</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">ha_pelo</span>(<span class=\"s\">X</span>).\n<span class=\"k\">mammifero</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">allatta</span>(<span class=\"s\">X</span>).\n\n<span class=\"k\">grande</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">carnivoro</span>(<span class=\"s\">X</span>), <span class=\"k\">peso</span>(<span class=\"s\">X</span>, <span class=\"s\">P</span>), <span class=\"s\">P</span> &gt; <span class=\"a\">100</span>.\n<span class=\"k\">pericoloso</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">carnivoro</span>(<span class=\"s\">X</span>), <span class=\"k\">peso</span>(<span class=\"s\">X</span>, <span class=\"s\">P</span>), <span class=\"s\">P</span> &gt; <span class=\"a\">100</span>.",
   "note": [
    [
     "plus",
     "AND nelle condizioni: la **virgola** vale «e»"
    ],
    [
     "split",
     "OR: **più regole con la stessa testa**, basta che una scatti"
    ],
    [
     "copy",
     "AND nella conclusione: **due regole con lo stesso corpo** (la testa non può contenere un «e»)"
    ]
   ],
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "domanda",
   "testo": "Se scrivo due regole con la stessa testa, DLV le usa tutte e due o solo la prima, come in un “Se… altrimenti”?",
   "risposta": "Tutte e due: in DLV l’ordine delle regole non conta, e basta che una delle due scatti. Insieme fanno un OR."
  },
  {
   "tipo": "codice",
   "titolo": "Regole a strati e confronti",
   "html": "<span class=\"k\">animale</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">mammifero</span>(<span class=\"s\">X</span>).\n<span class=\"k\">animale</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">uccello</span>(<span class=\"s\">X</span>).\n<span class=\"k\">carnivoro</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>), <span class=\"k\">animale</span>(<span class=\"s\">Y</span>).\n<span class=\"k\">piccolo</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">peso</span>(<span class=\"s\">X</span>, <span class=\"s\">P</span>), <span class=\"s\">P</span> &lt; <span class=\"a\">10</span>.\n<span class=\"k\">competono</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Z</span>), <span class=\"k\">mangia</span>(<span class=\"s\">Y</span>, <span class=\"s\">Z</span>), <span class=\"s\">X</span> != <span class=\"s\">Y</span>.",
   "note": [
    [
     "layers",
     "Le regole usano le conclusioni di altre regole"
    ],
    [
     "equal-not",
     "`!=` vuol dire «diverso da»: senza, ogni animale competerebbe con sé stesso"
    ]
   ],
   "msg": "Confronti nel corpo: `&lt;`, `&gt;`, `&lt;=`, `&gt;=`, `=`, `!=`",
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "anim",
   "titolo": "DLV al lavoro",
   "id": "f-dlv",
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "definizione",
   "titolo": "La regola sicura",
   "frase": "Una regola è **sicura** se **ogni sua variabile compare almeno una volta in una condizione «normale» del corpo**, cioè senza `not` davanti e fuori dai confronti.",
   "parti": [
    [
     "search",
     "Quella condizione dice tra quali oggetti cercare"
    ],
    [
     "circle-x",
     "Altrimenti: «Rule is not safe»"
    ]
   ],
   "parafrasi": "Senza, DLV prenderebbe in considerazione qualunque costante del programma, anche il numero 190 o la parola «savana».",
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "errore",
   "no": "«`selvatico(X) :- not domestico(X).` va bene: è selvatico ciò che non è domestico.»",
   "si": "È una **regola non sicura**: X compare solo dopo `not`, e DLV non sa tra quali oggetti cercarlo (dovrebbe dire che anche la savana e il numero 190 sono selvatici?). Bisogna aggiungere una condizione normale che dica di chi si parla: `selvatico(X) :- animale(X), not domestico(X).`"
  },
  {
   "tipo": "sezione",
   "num": "9.4",
   "titolo": "Regole riflessive, simmetriche e transitive",
   "sotto": "Anna è più alta di Bea e Bea di Carla: serve scrivere che Anna è più alta di Carla?",
   "icona": "repeat"
  },
  {
   "tipo": "definizione",
   "titolo": "Le proprietà delle relazioni",
   "frase": "Una relazione R tra gli oggetti di un dominio è **riflessiva** se **R(x, x)** vale per ogni oggetto x del dominio.\n\nÈ **simmetrica** se, per ogni x e y, **da R(x, y) segue R(y, x)**.\n\nÈ **transitiva** se, per ogni x, y e z, **da R(x, y) e R(y, z) segue R(x, z)**.",
   "occhiello": "9.4 · Regole ricorsive"
  },
  {
   "tipo": "casi",
   "titolo": "Tre relazioni",
   "casi": [
    {
     "titolo": "è nella stessa classe di",
     "testo": "ognuno è nella stessa classe di sé stesso; se Anna con Bea, Bea con Anna",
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
   "aClic": true,
   "occhiello": "9.4 · Regole ricorsive"
  },
  {
   "tipo": "widget",
   "titolo": "Che proprietà ha?",
   "w": "relazioni",
   "occhiello": "9.4 · Regole ricorsive"
  },
  {
   "tipo": "domanda",
   "testo": "Anna è amica di Bea e Bea è amica di Carla: allora Anna è amica di Carla?",
   "risposta": "Non per forza: l’amicizia non è transitiva (Anna e Carla potrebbero non conoscersi). «Più alto di», invece, è transitiva."
  },
  {
   "tipo": "codice",
   "titolo": "Riflessiva e simmetrica",
   "html": "<span class=\"k\">stesso_habitat</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">vive_in</span>(<span class=\"s\">X</span>, <span class=\"s\">H</span>), <span class=\"k\">vive_in</span>(<span class=\"s\">Y</span>, <span class=\"s\">H</span>), <span class=\"s\">X</span> != <span class=\"s\">Y</span>.\n<span class=\"k\">stesso_habitat</span>(<span class=\"s\">X</span>, <span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">vive_in</span>(<span class=\"s\">X</span>, <span class=\"s\">H</span>).\n\n<span class=\"k\">confina</span>(savana, foresta).   <span class=\"k\">confina</span>(foresta, montagna).\n<span class=\"k\">confina</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">confina</span>(<span class=\"s\">Y</span>, <span class=\"s\">X</span>).",
   "note": [
    [
     "refresh-cw",
     "Riflessiva: ogni animale è nello stesso habitat di sé stesso"
    ],
    [
     "arrow-left-right",
     "Simmetrica: ricava `confina(foresta, savana)` e `confina(montagna, foresta)`, che nessuno ha scritto"
    ]
   ],
   "msg": "Ogni regola aggiunge alla relazione le coppie che le mancano",
   "occhiello": "9.4 · Regole ricorsive"
  },
  {
   "tipo": "codice",
   "titolo": "Transitiva e ricorsiva",
   "html": "<span class=\"k\">sopra</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>).\n<span class=\"k\">sopra</span>(<span class=\"s\">X</span>, <span class=\"s\">Z</span>) <span class=\"k\">:-</span> <span class=\"k\">sopra</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>), <span class=\"k\">sopra</span>(<span class=\"s\">Y</span>, <span class=\"s\">Z</span>).",
   "note": [
    [
     "repeat",
     "Una regola è **ricorsiva** quando usa nel corpo lo stesso predicato che ha nella testa"
    ],
    [
     "link",
     "Da pochi fatti «mangia», tutta la catena alimentare"
    ]
   ],
   "msg": "«Se X sta sopra Y e Y sta sopra Z, allora X sta sopra Z»",
   "occhiello": "9.4 · Regole ricorsive"
  },
  {
   "tipo": "anim",
   "titolo": "La catena alimentare",
   "id": "f-catena",
   "occhiello": "9.4 · Regole ricorsive"
  },
  {
   "tipo": "errore",
   "no": "«Una regola che usa sé stessa va in loop, come un ciclo infinito.»",
   "si": "DLV **si ferma quando un giro non aggiunge fatti nuovi** (capitolo 8): i fatti possibili sono in numero finito, quindi prima o poi non ce ne sono più da aggiungere."
  },
  {
   "tipo": "sezione",
   "num": "9.5",
   "titolo": "Negazione debole e negazione forte",
   "sotto": "In DLV ci sono due modi di dire «non»: che differenza c’è?",
   "icona": "circle-slash"
  },
  {
   "tipo": "definizione",
   "titolo": "Negazione debole e forte",
   "frase": "La **negazione debole**, **`not a`**, è vera quando **a non appartiene all’answer set**: «**non risulta**». La **negazione forte**, **`-a`**, afferma che **a è falsa**: «**è falso che**», e come ogni altra formula deve **risultare** dai fatti o dalle regole.",
   "parti": [
    [
     "door-closed",
     "`not`: il mondo chiuso del capitolo 7, solo nel corpo"
    ],
    [
     "circle-slash",
     "`-`: nei fatti, nelle teste e nei corpi"
    ]
   ],
   "parafrasi": "La negazione debole dice che non si sa; la negazione forte dice che una cosa **non** vale.",
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "codice",
   "titolo": "Non risulta, è falso che",
   "html": "<span class=\"k\">domestico</span>(canarino).\n<span class=\"k\">selvatico</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">animale</span>(<span class=\"s\">X</span>), <span class=\"k\">not</span> <span class=\"k\">domestico</span>(<span class=\"s\">X</span>).\n\n-<span class=\"k\">vola</span>(pinguino).",
   "note": [
    [
     "door-closed",
     "Il leone è selvatico perché da nessuna parte **risulta** domestico"
    ],
    [
     "circle-slash",
     "«**È falso che** il pinguino voli»"
    ]
   ],
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "tabella",
   "titolo": "Non risulta o è falso?",
   "msg": "Nello zoo non c’è nessuna informazione sul volo del leone",
   "righe": [
    [
     "",
     "`not vola(X)` (debole)",
     "`-vola(X)` (forte)"
    ],
    [
     "Significa",
     "«non risulta che X voli»",
     "«è falso che X voli»"
    ],
    [
     "Dove si usa",
     "solo nel corpo delle regole",
     "nei fatti, nelle teste e nei corpi"
    ],
    [
     "Per il leone",
     "**vero**: non risulta",
     "**falso**: nessuno ha detto che non vola"
    ]
   ],
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "codice",
   "titolo": "La regola del pinguino",
   "html": "<span class=\"k\">vola</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">uccello</span>(<span class=\"s\">X</span>), <span class=\"k\">not</span> -<span class=\"k\">vola</span>(<span class=\"s\">X</span>).",
   "note": [
    [
     "bird",
     "«Un uccello vola, **a meno che non risulti che non vola**»"
    ],
    [
     "plus",
     "Un altro uccello che non vola? Basta un fatto, senza toccare la regola"
    ]
   ],
   "msg": "Le due negazioni insieme: aquila e canarino volano, il pinguino no",
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "domanda",
   "testo": "Il programma non dice niente sul fatto che il leone voli. Chiedendo a DLV “vola il leone?”, che cosa risponde? E chiedendo “è falso che il leone voli?”",
   "risposta": "Risponde «no» a tutte e due: `vola(leone)` non risulta, ma non risulta nemmeno `-vola(leone)`. Il programma semplicemente non lo sa."
  },
  {
   "tipo": "errore",
   "no": "«`not vola(leone)` e `-vola(leone)` sono la stessa cosa.»",
   "si": "`not` vuol dire «**non risulta**», `-` vuol dire «**è falso che**». Se il programma non dice niente sul leone, `not vola(leone)` è vero, mentre `-vola(leone)` non risulta."
  },
  {
   "tipo": "sezione",
   "num": "9.6",
   "titolo": "Più mondi possibili: disgiunzione e vincoli",
   "sotto": "Ogni uccello è diurno oppure notturno: e se DLV non sa quale dei due?",
   "icona": "split"
  },
  {
   "tipo": "codice",
   "titolo": "La disgiunzione",
   "html": "<span class=\"k\">diurno</span>(<span class=\"s\">X</span>) <span class=\"k\">v</span> <span class=\"k\">notturno</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">uccello</span>(<span class=\"s\">X</span>).",
   "note": [
    [
     "split",
     "`v` («vel») è il «o» del capitolo 2, nella testa"
    ],
    [
     "globe",
     "DLV costruisce **un answer set per ogni scelta**: un mondo possibile"
    ],
    [
     "minimize-2",
     "Il minimo indispensabile: diurno **o** notturno, mai tutti e due"
    ]
   ],
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "schema",
   "titolo": "Un mondo per ogni scelta",
   "sel": "#s-mondi",
   "msg": "Tre uccelli, due scelte ciascuno: 2 × 2 × 2 = **8** answer set",
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "definizione",
   "titolo": "Il vincolo",
   "frase": "Un **vincolo** è una **regola senza testa**: inizia direttamente con `:-` e **scarta ogni answer set in cui il suo corpo è vero**.",
   "parti": [
    [
     "ban",
     "Dice che cosa non deve mai succedere: «non può essere che…»"
    ]
   ],
   "parafrasi": "`:- notturno(X), canta_di_giorno(X).` «Non può essere che un animale che canta di giorno sia notturno.»",
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "schema",
   "titolo": "Il vincolo che scarta",
   "sel": "#s-vincolo",
   "msg": "Degli 8 answer set restano i 4 in cui il canarino è diurno",
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "codice",
   "titolo": "Vincoli di coerenza",
   "html": "<span class=\"k\">:-</span> <span class=\"k\">peso</span>(<span class=\"s\">X</span>, <span class=\"s\">P</span>), <span class=\"s\">P</span> &lt;= <span class=\"a\">0</span>.\n<span class=\"k\">:-</span> <span class=\"k\">pianta</span>(<span class=\"s\">X</span>), <span class=\"k\">animale</span>(<span class=\"s\">X</span>).",
   "note": [
    [
     "scale",
     "«Nessun animale può pesare zero o meno»; «niente è insieme pianta e animale»"
    ],
    [
     "circle-x",
     "Violato in **tutti** i casi: nessun answer set, la base è **incoerente**"
    ]
   ],
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "domanda",
   "testo": "Il programma ha il vincolo `:- carnivoro(X), erbivoro(X).` Aggiungo l’orso, che mangia sia pesce sia bacche, e DLV non stampa più niente. Perché?",
   "risposta": "L’orso risulta sia carnivoro sia erbivoro e viola il vincolo: non esiste più nessun *answer set*. Ma l’errore è nel vincolo, non nell’orso: esistono gli animali onnivori."
  },
  {
   "tipo": "sezione",
   "num": "9.7",
   "titolo": "Le query: chiedere a DLV",
   "sotto": "L’answer set può essere lunghissimo: come si fa a DLV una domanda precisa?",
   "icona": "search"
  },
  {
   "tipo": "definizione",
   "titolo": "Query chiusa e aperta",
   "frase": "Una **query** è un predicato con i suoi argomenti seguito dal **punto interrogativo**, in fondo al programma. È **chiusa** se **non ha variabili** e chiede se una cosa è vera; è **aperta** se **ha una variabile** e chiede **per quali oggetti** è vera.",
   "parti": [
    [
     "circle-help",
     "`carnivoro(leone)?` «il leone è carnivoro?»"
    ],
    [
     "search",
     "`carnivoro(X)?` «chi è carnivoro?»"
    ]
   ],
   "parafrasi": "DLV considera **una sola query per volta**: se ce ne sono due, usa l’ultima.",
   "occhiello": "9.7 · Le query"
  },
  {
   "tipo": "casi",
   "titolo": "*Brave* e *cautious*",
   "casi": [
    {
     "titolo": "«È possibile?»",
     "testo": "sì se la query è vera **in almeno un** answer set",
     "tono": "forse",
     "etichetta": "`dlv -brave zoo.dl`"
    },
    {
     "titolo": "«È sicuro?»",
     "testo": "sì solo se la query è vera **in tutti** gli answer set",
     "tono": "si",
     "etichetta": "`dlv -cautious zoo.dl`"
    }
   ],
   "msg": "Con più answer set una cosa può essere vera in alcuni mondi e falsa in altri",
   "occhiello": "9.7 · Le query"
  },
  {
   "tipo": "tabella",
   "titolo": "Le risposte di DLV",
   "msg": "Se un fatto non dipende dalla disgiunzione le risposte coincidono; se dipende da una scelta, no",
   "righe": [
    [
     "Query",
     "`-brave`",
     "`-cautious`"
    ],
    [
     "`carnivoro(leone)?`",
     "bravely true",
     "cautiously true"
    ],
    [
     "`diurno(pinguino)?`",
     "bravely true",
     "cautiously **false**"
    ],
    [
     "`carnivoro(X)?`",
     "leone aquila pinguino serpente delfino",
     "leone aquila pinguino serpente delfino"
    ],
    [
     "`notturno(X)?`",
     "aquila pinguino",
     "(nessuno)"
    ]
   ],
   "occhiello": "9.7 · Le query"
  },
  {
   "tipo": "domanda",
   "testo": "Nello zoo il canarino canta di giorno, quindi è diurno; aquila e pinguino possono essere diurni o notturni. “Il pinguino è notturno?”: che cosa risponde DLV con *brave*? E con *cautious*?",
   "risposta": "Con *brave* sì, perché c’è almeno un mondo possibile in cui il pinguino è notturno; con *cautious* no, perché non lo è in tutti."
  },
  {
   "tipo": "errore",
   "no": "«Con *cautious* DLV ha risposto “false”: quindi il pinguino non è diurno.»",
   "si": "«*Cautiously false*» vuol dire che **non è diurno in tutti** i mondi possibili, non che è notturno. Con *brave* la stessa query risponde «true»: il pinguino **può** essere diurno."
  }
 ],
 "stile": "schema"
};
