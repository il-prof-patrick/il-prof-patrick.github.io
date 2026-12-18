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
   "titolo": "Che cos'è DLV",
   "sotto": "Un programma fatto solo di fatti e regole: chi trova la risposta?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-unical.jpg",
    "tit": "",
    "alt": "Il ponte dell’Università della Calabria, dove è nato DLV"
   }
  },
  {
   "tipo": "flusso",
   "titolo": "Che cos’è DLV",
   "blocchi": [
    {
     "titolo": "Il programma",
     "testo": "soltanto **fatti e regole**, scritti in qualunque ordine",
     "icona": "scroll-text"
    },
    {
     "titolo": "Il motore inferenziale",
     "testo": "capitolo 8: applica le regole ai fatti **finché non ricava più niente di nuovo**",
     "icona": "cpu",
     "tono": "fine"
    }
   ],
   "sotto": [
    "Il programma descrive il mondo, e il computer ricava da solo tutto ciò che ne segue"
   ],
   "occhiello": "9.1 · Che cos’è DLV"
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
   "occhiello": "9.1 · Che cos’è DLV"
  },
  {
   "tipo": "codice",
   "titolo": "Il programma e la sua risposta",
   "html": "<span class=\"c\">% zoo.dl: un file di testo, anche dal Blocco note</span>\n<span class=\"k\">ha_pelo</span>(leone).\n<span class=\"k\">mammifero</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">ha_pelo</span>(<span class=\"s\">X</span>).",
   "note": [
    [
     "terminal",
     "Si esegue dal terminale: `dlv zoo.dl`"
    ],
    [
     "hash",
     "Le righe con `%` sono commenti: DLV le ignora"
    ],
    [
     "file-code",
     "Si scarica dal sito di DLVSystem: per Windows `dlv.mingw.exe`, da rinominare `dlv.exe`"
    ],
    [
     "folder-open",
     "Nella cartella dei programmi; `cmd` nella barra di Esplora file apre lì il terminale"
    ]
   ],
   "sopra": true,
   "occhiello": "9.1 · Che cos’è DLV"
  },
  {
   "tipo": "definizione",
   "titolo": "L’*answer set*",
   "frase": "Quando esegue un programma, DLV risponde con il suo ***answer set***: l’insieme di **tutto ciò che è vero secondo il programma**, cioè i fatti scritti più quelli che le regole **obbligano** a ricavare, **e niente di più**.",
   "parti": [
    [
     "scroll-text",
     "Scritto: `ha_pelo(leone)`"
    ],
    [
     "cpu",
     "Ricavato: `mammifero(leone)`"
    ],
    [
     "braces",
     "DLV lo stampa tra parentesi graffe"
    ]
   ],
   "occhiello": "9.1 · Che cos’è DLV"
  },
  {
   "tipo": "sezione",
   "num": "9.2",
   "titolo": "I fatti",
   "sotto": "Come si scrive un fatto perché DLV lo capisca?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-leone.jpg",
    "tit": "",
    "alt": "Un leone sdraiato nell’erba della savana"
   }
  },
  {
   "tipo": "codice",
   "titolo": "I fatti dello zoo",
   "html": "<span class=\"c\">% proprietà: un argomento</span>\n<span class=\"k\">ha_pelo</span>(leone).   <span class=\"k\">ha_piume</span>(aquila).   <span class=\"k\">allatta</span>(delfino).\n<span class=\"c\">% relazioni: più argomenti</span>\n<span class=\"k\">mangia</span>(leone, gazzella).   <span class=\"k\">mangia</span>(serpente, topo).\n<span class=\"k\">peso</span>(leone, <span class=\"a\">190</span>).   <span class=\"k\">vive_in</span>(leone, savana).",
   "note": [
    [
     "tag",
     "Un predicato con i suoi argomenti (capitolo 5), seguito da un **punto**"
    ],
    [
     "braces",
     "Senza regole, l’*answer set* contiene soltanto i fatti scritti"
    ]
   ],
   "sopra": true,
   "occhiello": "9.2 · I fatti"
  },
  {
   "tipo": "casi",
   "titolo": "Le regole di scrittura",
   "casi": [
    {
     "testo": "predicati e costanti: `ha_pelo`, `leone`; le parole composte con il trattino basso",
     "tono": "si",
     "etichetta": "Minuscolo"
    },
    {
     "testo": "ogni fatto termina con un punto",
     "tono": "si",
     "etichetta": "Il punto"
    },
    {
     "testo": "`mangia(leone, gazzella)` non è `mangia(gazzella, leone)`",
     "tono": "si",
     "etichetta": "L’ordine conta"
    },
    {
     "testo": "nel DLV classico positivi o zero: il segno `-` serve alla negazione forte (9.5)",
     "tono": "forse",
     "etichetta": "Numeri interi"
    }
   ],
   "occhiello": "9.2 · I fatti"
  },
  {
   "tipo": "tabella",
   "titolo": "Un dato negativo",
   "righe": [
    [
     "Strategia",
     "Esempio"
    ],
    [
     "Spostare lo zero",
     "Gradi Kelvin: −60 °C = 213 K, «sotto zero» = «meno di 273»"
    ],
    [
     "Il segno a parte",
     "`temperatura(marte, 60, sotto_zero)`"
    ],
    [
     "Il predicato opposto",
     "`debito(luca, 20)`, `profondita(relitto, 10)`"
    ]
   ],
   "occhiello": "9.2 · I fatti"
  },
  {
   "tipo": "errore",
   "no": "«Scrivo `Mammifero(Leone)`»",
   "si": "In DLV predicati e costanti vanno **in minuscolo**: con la maiuscola, `Leone` sarebbe una **variabile** (9.3). E ogni fatto e ogni regola finiscono con il **punto**: senza, DLV segnala un errore di sintassi. Il fatto giusto è `mammifero(leone).`"
  },
  {
   "tipo": "sezione",
   "num": "9.3",
   "titolo": "Le regole",
   "sotto": "E le regole? Come si dice a DLV «se… allora…»?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-gazzella.jpg",
    "tit": "",
    "alt": "Una gazzella di Thomson nella savana"
   }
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
     "testa se corpo, come nel capitolo 8"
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
   "effetto": "«X è un mammifero **se** X ha il pelo»: DLV la applica a ogni animale che ha il pelo",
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
   "sopra": false,
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "domanda",
   "testo": "Se scrivo due regole con la stessa testa, DLV le usa tutte e due o solo la prima, come in un “Se… altrimenti”?",
   "risposta": "Tutte e due: in DLV l’ordine delle regole non conta, e basta che una delle due scatti. Insieme fanno un OR."
  },
  {
   "tipo": "codice",
   "titolo": "Regole a strati",
   "html": "<span class=\"k\">animale</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">mammifero</span>(<span class=\"s\">X</span>).\n<span class=\"k\">animale</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">uccello</span>(<span class=\"s\">X</span>).\n<span class=\"k\">animale</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">rettile</span>(<span class=\"s\">X</span>).\n<span class=\"k\">uccello</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">ha_piume</span>(<span class=\"s\">X</span>).\n<span class=\"k\">carnivoro</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>), <span class=\"k\">animale</span>(<span class=\"s\">Y</span>).\n<span class=\"k\">erbivoro</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>), <span class=\"k\">pianta</span>(<span class=\"s\">Y</span>).",
   "note": [
    [
     "layers",
     "**Primo strato**: la gazzella ha il pelo, quindi è un mammifero"
    ],
    [
     "layers",
     "**Secondo strato**: è un mammifero, quindi è un animale"
    ],
    [
     "layers",
     "**Terzo strato**: il leone mangia la gazzella, un animale: il leone è **carnivoro**"
    ]
   ],
   "sopra": false,
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "codice",
   "titolo": "I confronti",
   "html": "<span class=\"k\">piccolo</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">peso</span>(<span class=\"s\">X</span>, <span class=\"s\">P</span>), <span class=\"s\">P</span> &lt; <span class=\"a\">10</span>.\n<span class=\"k\">competono</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Z</span>), <span class=\"k\">mangia</span>(<span class=\"s\">Y</span>, <span class=\"s\">Z</span>), <span class=\"s\">X</span> != <span class=\"s\">Y</span>.",
   "note": [
    [
     "scale",
     "Nel corpo: `&lt;`, `&gt;`, `&lt;=`, `&gt;=`, `=` e `!=` («diverso da»)"
    ],
    [
     "equal-not",
     "Senza `X != Y` ogni animale risulterebbe in competizione con sé stesso"
    ]
   ],
   "sopra": true,
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "anim",
   "titolo": "DLV al lavoro",
   "id": "f-dlv",
   "occhiello": "9.3 · Le regole"
  },
  {
   "tipo": "sezione",
   "num": "9.4",
   "titolo": "Regole riflessive, simmetriche e transitive",
   "sotto": "Si possono ricavare fatti nuovi senza scriverli?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-aquila.jpg",
    "tit": "",
    "alt": "Un’aquila reale in volo"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Le proprietà delle relazioni",
   "frase": "Una relazione R tra gli oggetti di un dominio è **riflessiva** se **R(x, x)** vale per ogni oggetto x del dominio.\n\nÈ **simmetrica** se, per ogni x e y, **da R(x, y) segue R(y, x)**.\n\nÈ **transitiva** se, per ogni x, y e z, **da R(x, y) e R(y, z) segue R(x, z)**.",
   "occhiello": "9.4 · Proprietà delle relazioni"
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
   "occhiello": "9.4 · Proprietà delle relazioni"
  },
  {
   "tipo": "widget",
   "titolo": "Che proprietà ha?",
   "w": "relazioni",
   "occhiello": "9.4 · Proprietà delle relazioni"
  },
  {
   "tipo": "domanda",
   "testo": "Anna è amica di Bea e Bea è amica di Carla: allora Anna è amica di Carla?",
   "risposta": "Non per forza: l’amicizia non è transitiva (Anna e Carla potrebbero non conoscersi). «Più alto di», invece, è transitiva."
  },
  {
   "tipo": "codice",
   "titolo": "Riflessiva e simmetrica",
   "html": "<span class=\"k\">convive</span>(gazzella, zebra).\n<span class=\"k\">convive</span>(<span class=\"s\">X</span>, <span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">animale</span>(<span class=\"s\">X</span>).\n\n<span class=\"k\">confina</span>(savana, foresta).   <span class=\"k\">confina</span>(foresta, montagna).\n<span class=\"k\">confina</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">confina</span>(<span class=\"s\">Y</span>, <span class=\"s\">X</span>).",
   "note": [
    [
     "refresh-cw",
     "Riflessiva: ogni specie può stare nello stesso recinto con sé stessa"
    ],
    [
     "arrow-left-right",
     "Simmetrica: ricava `confina(foresta, savana)` e `confina(montagna, foresta)`, che nessuno ha scritto"
    ]
   ],
   "sopra": true,
   "occhiello": "9.4 · Proprietà delle relazioni"
  },
  {
   "tipo": "codice",
   "titolo": "Transitiva",
   "html": "<span class=\"k\">dipende_da</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>) <span class=\"k\">:-</span> <span class=\"k\">mangia</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>).\n<span class=\"k\">dipende_da</span>(<span class=\"s\">X</span>, <span class=\"s\">Z</span>) <span class=\"k\">:-</span> <span class=\"k\">dipende_da</span>(<span class=\"s\">X</span>, <span class=\"s\">Y</span>), <span class=\"k\">dipende_da</span>(<span class=\"s\">Y</span>, <span class=\"s\">Z</span>).",
   "note": [
    [
     "repeat",
     "«Se X dipende da Y per nutrirsi e Y dipende da Z, allora X dipende da Z»"
    ],
    [
     "bird",
     "L’aquila mangia il serpente, il serpente il topo: l’aquila dipende anche dal topo"
    ],
    [
     "link",
     "Da pochi fatti «mangia», tutta la catena alimentare"
    ]
   ],
   "sopra": true,
   "occhiello": "9.4 · Proprietà delle relazioni"
  },
  {
   "tipo": "anim",
   "titolo": "La catena alimentare",
   "id": "f-catena",
   "occhiello": "9.4 · Proprietà delle relazioni"
  },
  {
   "tipo": "sezione",
   "num": "9.5",
   "titolo": "Negazione debole e negazione forte",
   "sotto": "In DLV ci sono due modi di dire «non»: che differenza c’è?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-canarino.jpg",
    "tit": "",
    "alt": "Un canarino giallo in gabbia"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Negazione debole e forte",
   "frase": "La **negazione debole**, **`not a`**, è vera quando **a non appartiene all’*answer set***: vuol dire «**non risulta**».\n\nLa **negazione forte**, **`-a`**, è una formula che afferma che **a è falsa**: vuol dire «**è falso che**», e come ogni altra formula deve **risultare** dai fatti o dalle regole.",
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
   "sopra": true,
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "disegno",
   "titolo": "Non risulta o è falso?",
   "svg": "<svg viewBox=\"0 0 1136 470\" role=\"img\" aria-label=\"Nell’answer set ci sono vola(aquila), vola(canarino) e meno vola(pinguino); vola(leone) e meno vola(leone) restano fuori. Quindi not vola(leone) è vero, meno vola(leone) è falso.\"><rect x=\"6\" y=\"40\" width=\"520\" height=\"290\" rx=\"22\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"4\"/><rect x=\"30\" y=\"24\" width=\"190\" height=\"34\" fill=\"var(--pl-fondo)\"/><text class=\"f\" x=\"40\" y=\"50\" font-size=\"28\" font-weight=\"700\" font-style=\"italic\" fill=\"var(--pl-k)\">answer set</text><rect x=\"106\" y=\"84\" width=\"320\" height=\"56\" rx=\"10\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2.5\"/><text x=\"266\" y=\"121\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\" style=\"font-family:var(--font-mono)\">vola(aquila)</text><rect x=\"106\" y=\"160\" width=\"320\" height=\"56\" rx=\"10\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2.5\"/><text x=\"266\" y=\"197\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\" style=\"font-family:var(--font-mono)\">vola(canarino)</text><rect x=\"106\" y=\"236\" width=\"320\" height=\"56\" rx=\"10\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"2.5\"/><text x=\"266\" y=\"273\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\" style=\"font-family:var(--font-mono)\">-vola(pinguino)</text><text x=\"266\" y=\"384\" text-anchor=\"middle\" font-size=\"23\" fill=\"var(--ink-muted)\">Fuori: sul leone il programma non dice niente</text><rect x=\"20\" y=\"404\" width=\"236\" height=\"56\" rx=\"10\" fill=\"var(--pl-carta)\" stroke=\"var(--ink-muted)\" stroke-width=\"2.5\" stroke-dasharray=\"8 6\"/><text x=\"138\" y=\"441\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink-muted)\" style=\"font-family:var(--font-mono)\">vola(leone)</text><rect x=\"276\" y=\"404\" width=\"236\" height=\"56\" rx=\"10\" fill=\"var(--pl-carta)\" stroke=\"var(--ink-muted)\" stroke-width=\"2.5\" stroke-dasharray=\"8 6\"/><text x=\"394\" y=\"441\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink-muted)\" style=\"font-family:var(--font-mono)\">-vola(leone)</text><g class=\"rv\"><rect x=\"590\" y=\"40\" width=\"540\" height=\"200\" rx=\"16\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2.5\"/><text x=\"616\" y=\"104\" font-size=\"31\" font-weight=\"700\" fill=\"var(--ink)\" style=\"font-family:var(--font-mono)\">not vola(leone)</text><text x=\"616\" y=\"156\" font-size=\"24\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan><tspan style=\"font-family:var(--font-mono)\">vola(leone)</tspan></tspan> <tspan>non</tspan> <tspan>è</tspan> <tspan>dentro:</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">non</tspan></text><text x=\"616\" y=\"188\" font-size=\"24\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">risulta</tspan></text><rect x=\"1010\" y=\"64\" width=\"96\" height=\"72\" rx=\"12\" fill=\"var(--brand-100)\"/><text class=\"f\" x=\"1058\" y=\"114\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text></g><g class=\"rv\"><rect x=\"590\" y=\"260\" width=\"540\" height=\"200\" rx=\"16\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2.5\"/><text x=\"616\" y=\"324\" font-size=\"31\" font-weight=\"700\" fill=\"var(--ink)\" style=\"font-family:var(--font-mono)\">-vola(leone)</text><text x=\"616\" y=\"376\" font-size=\"24\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>nessuno</tspan> <tspan>ha</tspan> <tspan>scritto</tspan> <tspan>che</tspan> <tspan>il</tspan> <tspan>leone</tspan></text><text x=\"616\" y=\"408\" font-size=\"24\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">non</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">vola</tspan></text><rect x=\"1010\" y=\"284\" width=\"96\" height=\"72\" rx=\"12\" fill=\"var(--errore-bg)\"/><text class=\"f\" x=\"1058\" y=\"334\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text></g></svg>",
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
     "circle-check",
     "L’aquila e il canarino volano; il pinguino no, perché `-vola(pinguino)` è un fatto"
    ],
    [
     "plus",
     "Un altro uccello che non vola? Basta un fatto, senza toccare la regola"
    ]
   ],
   "sopra": true,
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "errore",
   "no": "«`not vola(leone)` e `-vola(leone)` sono la stessa cosa.»",
   "si": "`not` vuol dire «**non risulta**», `-` vuol dire «**è falso che**». Se il programma non dice niente sul leone, `not vola(leone)` è vero, mentre `-vola(leone)` è falso."
  },
  {
   "tipo": "codice",
   "titolo": "Le regole sicure",
   "html": "<span class=\"k\">selvatico</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">not</span> <span class=\"k\">domestico</span>(<span class=\"s\">X</span>).\n\n<span class=\"k\">selvatico</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">animale</span>(<span class=\"s\">X</span>), <span class=\"k\">not</span> <span class=\"k\">domestico</span>(<span class=\"s\">X</span>).",
   "note": [
    [
     "circle-x",
     "La prima non è sicura: «tutto» comprende anche la savana e il numero 190, e DLV si ferma: «Rule is not safe»"
    ],
    [
     "circle-check",
     "La seconda sì: `animale(X)` dice **di chi si parla**"
    ],
    [
     "search",
     "Ogni variabile deve comparire **nel corpo**, in una condizione **senza `not`**; un confronto non basta"
    ]
   ],
   "sopra": true,
   "occhiello": "9.5 · Negazione debole e forte"
  },
  {
   "tipo": "errore",
   "no": "«`pesante(X) :- P &gt; 100.` vuol dire: è pesante chi pesa più di 100 kg.»",
   "si": "Non è una regola sicura: X non compare nel corpo e P compare solo in un confronto, quindi DLV non sa né di chi si parla né quanto pesa. Serve la condizione che lo dice: `pesante(X) :- peso(X, P), P &gt; 100.`"
  },
  {
   "tipo": "sezione",
   "num": "9.6",
   "titolo": "Più mondi possibili: disgiunzione e vincoli",
   "sotto": "Che cosa fa DLV quando non sa quale di due cose è vera?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-gufo.jpg",
    "tit": "",
    "alt": "Un barbagianni di notte"
   }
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
   "sopra": true,
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "schema",
   "titolo": "Un mondo per ogni scelta",
   "sel": "#s-mondi",
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "definizione",
   "titolo": "Il vincolo",
   "frase": "Un **vincolo** è una **regola senza testa**: inizia direttamente con `:-` e **scarta ogni *answer set* in cui il suo corpo è vero**.",
   "parti": [
    [
     "ban",
     "Dice che cosa non deve mai succedere: «non può essere che…»"
    ],
    [
     "sun",
     "`:- notturno(X), canta_di_giorno(X).` «Non può essere che un animale che canta di giorno sia notturno»"
    ]
   ],
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "schema",
   "titolo": "Il vincolo che scarta",
   "sel": "#s-vincolo",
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
     "Violato in **tutti** i casi: nessun *answer set*, la base è **incoerente**"
    ]
   ],
   "sopra": true,
   "occhiello": "9.6 · Disgiunzione e vincoli"
  },
  {
   "tipo": "domanda",
   "testo": "Il programma ha il vincolo `:- carnivoro(X), erbivoro(X).` Aggiungo l’orso, che mangia sia pesce sia bacche, e DLV non stampa più niente. Perché?",
   "risposta": "L’orso risulta sia carnivoro sia erbivoro e viola il vincolo: non esiste più nessun *answer set*. Ma l’errore è nel vincolo, non nell’orso: esistono gli animali onnivori."
  },
  {
   "tipo": "errore",
   "no": "«Ho scritto `vola(pinguino).` e `-vola(pinguino).`: DLV non stampa niente.»",
   "si": "Una cosa e il suo contrario non possono essere vere insieme: un mondo in cui risultano sia `a` sia `-a` viene scartato, come quando è violato un vincolo. Se succede in tutti i mondi, DLV **non trova nessun *answer set*** e non stampa niente. Succede anche quando uno dei due viene da una regola: bisogna cercare nei fatti e nelle regole da dove nasce la contraddizione."
  },
  {
   "tipo": "sezione",
   "num": "9.7",
   "titolo": "Le query: chiedere a DLV",
   "sotto": "L’answer set può essere lunghissimo: come si fa a DLV una domanda precisa?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-09-pinguino.jpg",
    "tit": "",
    "alt": "Due pinguini imperatore con il loro piccolo"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Query chiusa e aperta",
   "frase": "Una **query** è un predicato con i suoi argomenti seguito dal **punto interrogativo**, in fondo al programma.\n\nÈ **chiusa** se **non ha variabili** e chiede se una cosa è vera; è **aperta** se **ha una variabile** e chiede **per quali oggetti** è vera.",
   "parti": [
    [
     "circle-help",
     "`carnivoro(leone)?` «il leone è carnivoro?»"
    ],
    [
     "search",
     "`carnivoro(X)?` «chi è carnivoro?»"
    ],
    [
     "hash",
     "Una sola query per volta: vale l’ultima; le altre si commentano con `%`"
    ]
   ],
   "occhiello": "9.7 · Le query"
  },
  {
   "tipo": "casi",
   "titolo": "*Brave* e *cautious*",
   "casi": [
    {
     "titolo": "«È possibile?»",
     "testo": "sì se la query è vera **in almeno un** *answer set*",
     "tono": "forse",
     "etichetta": "`dlv -brave zoo.dl`"
    },
    {
     "titolo": "«È sicuro?»",
     "testo": "sì solo se la query è vera **in tutti** gli *answer set*",
     "tono": "si",
     "etichetta": "`dlv -cautious zoo.dl`"
    }
   ],
   "occhiello": "9.7 · Le query"
  },
  {
   "tipo": "tabella",
   "titolo": "Le risposte di DLV",
   "righe": [
    [
     "Query",
     "`-brave`",
     "`-cautious`"
    ],
    [
     "`carnivoro(leone)?`",
     "Bravely true",
     "Cautiously true"
    ],
    [
     "`diurno(pinguino)?`",
     "Bravely true",
     "Cautiously **false**"
    ],
    [
     "`carnivoro(X)?`",
     "Leone aquila pinguino serpente delfino",
     "Leone aquila pinguino serpente delfino"
    ],
    [
     "`notturno(X)?`",
     "Aquila pinguino",
     "(Nessuno)"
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
  },
  {
   "tipo": "codice",
   "titolo": "Il programma in più file",
   "html": "dlv -brave fatti.dl regole.dl query.dl",
   "note": [
    [
     "files",
     "Un programma lungo si divide in più file: fatti, regole e vincoli, query"
    ],
    [
     "terminal",
     "DLV li legge tutti insieme, uno dopo l’altro nel comando"
    ]
   ],
   "sopra": true,
   "occhiello": "9.7 · Le query"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
