window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "08",
 "titolo": "Sistemi a regole e sistemi esperti",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Sistemi a regole e sistemi esperti",
   "sotto": "Programmi che ragionano come uno specialista",
   "foto": {
    "src": "assets/copertine/cap-08.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "8.1",
   "titolo": "La nascita dell'IA simbolica",
   "sotto": "Estate 1956: si può far «pensare» una macchina?",
   "icona": "brain"
  },
  {
   "tipo": "gettoni",
   "titolo": "Newell, Simon e Shaw",
   "gettoni": [],
   "perche": [
    [
     "book-open",
     "*Logic Theorist* (1956)",
     "dimostrò 38 dei primi 52 teoremi dei *Principia Mathematica* applicando regole di inferenza"
    ],
    [
     "git-fork",
     "*General Problem Solver* (1957)",
     "problemi di qualunque tipo, scomposti in sotto-obiettivi"
    ]
   ],
   "foto": {
    "src": "https://www.letr.ai/_astro/67077c7bcd7ce44bad4703e5.CoPvmsMc_11u0Lm.webp",
    "tit": "Allen Newell e Herbert Simon",
    "alt": "Allen Newell e Herbert Simon"
   },
   "msg": "Dartmouth, estate 1956: John McCarthy inventa l’espressione «**intelligenza artificiale**». Lo stesso anno, i primi programmi",
   "occhiello": "8.1 · La nascita dell’IA simbolica"
  },
  {
   "tipo": "definizione",
   "titolo": "L’ipotesi del sistema fisico di simboli",
   "frase": "L’**ipotesi del sistema fisico di simboli** (Newell e Simon) afferma che un sistema fisico di simboli, cioè una macchina che conserva simboli e li trasforma secondo regole, **ha i mezzi necessari e sufficienti per un’azione intelligente**.",
   "parti": [
    [
     "lock",
     "Necessari: senza simboli e regole niente intelligenza"
    ],
    [
     "circle-check",
     "Sufficienti: simboli e regole bastano"
    ],
    [
     "brain",
     "E la mente umana funzionerebbe così"
    ]
   ],
   "parafrasi": "È l’idea su cui si fonda tutta l’IA simbolica.",
   "occhiello": "8.1 · La nascita dell’IA simbolica"
  },
  {
   "tipo": "gettoni",
   "titolo": "Mondi piccoli: SHRDLU",
   "gettoni": [],
   "perche": [
    [
     "message-square",
     "«Prendi un blocco rosso grande»",
     "«OK»"
    ],
    [
     "message-square",
     "«Afferra la piramide»",
     "«Non capisco quale piramide intendi»"
    ],
    [
     "message-square",
     "«…e mettilo nella scatola»",
     "«Con “lo” suppongo che tu intenda il blocco più alto di quello che tengo in mano. OK»"
    ]
   ],
   "foto": {
    "src": "https://www.galaxus.at/Files/7/7/1/3/5/5/8/2/SHRDLU%20Demo21.png",
    "tit": "SHRDLU",
    "alt": "SHRDLU"
   },
   "msg": "Terry Winograd, MIT, 1968–1970: un mondo piccolo e ben definito. Fuori, SHRDLU non capiva nulla",
   "occhiello": "8.1 · La nascita dell’IA simbolica"
  },
  {
   "tipo": "linea",
   "titolo": "La nascita dell’IA simbolica",
   "punti": [
    [
     "1956",
     "Dartmouth: John McCarthy inventa l’espressione «**intelligenza artificiale**»"
    ],
    [
     "1956",
     "*Logic Theorist*: dimostra teoremi di logica"
    ],
    [
     "1957",
     "*General Problem Solver*: risolve problemi con sotto-obiettivi"
    ],
    [
     "1965",
     "Herbert Simon prevede macchine capaci di qualunque lavoro umano entro vent’anni"
    ],
    [
     "1970",
     "SHRDLU: capisce comandi nel mondo dei blocchi"
    ]
   ],
   "occhiello": "8.1 · La nascita dell’IA simbolica"
  },
  {
   "tipo": "sezione",
   "num": "8.2",
   "titolo": "La base di conoscenza: fatti e regole",
   "sotto": "Con la logica dei predicati, come si scrive ciò che un sistema sa?",
   "icona": "list"
  },
  {
   "tipo": "schema",
   "titolo": "La famiglia in fatti e regole",
   "sel": "#s-famiglia",
   "msg": "Nessuno ha scritto «Mario è nonno di Carla», eppure segue dai fatti e dalla regola",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "definizione",
   "titolo": "Fatti e regole",
   "frase": "Un **fatto** è una **formula atomica senza variabili**. Una **regola** (o regola di produzione) è un’**implicazione** che ha come antecedente una **congiunzione di formule atomiche** e come conseguente **una formula atomica**; le sue variabili valgono implicitamente **«per ogni»**.",
   "parti": [
    [
     "tag",
     "Genitore(mario, luigi): un fatto"
    ],
    [
     "scroll-text",
     "Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z): una regola"
    ]
   ],
   "parafrasi": "Per intero la regola sarebbe ∀X ∀Y ∀Z (Genitore(X, Y) ∧ Genitore(Y, Z) → Nonno(X, Z)), ma il ∀ non si scrive. Varrà lo stesso in DLV.",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "tabella",
   "titolo": "Database e base di conoscenza",
   "msg": "Una base di conoscenza **ricava fatti che nessuno ha scritto**",
   "righe": [
    [
     "",
     "Database",
     "Base di conoscenza"
    ],
    [
     "Che cosa contiene",
     "dati (nomi, voti, date)",
     "fatti **e regole**"
    ],
    [
     "Che cosa sa fare",
     "restituire ciò che contiene",
     "**ricavare fatti nuovi**"
    ],
    [
     "Se l’informazione non c’è",
     "«nessun risultato»",
     "prova a ricavarla dalle regole"
    ]
   ],
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "errore",
   "no": "«Una base di conoscenza è un database con tante informazioni.»",
   "si": "Un database restituisce solo ciò che contiene; una base di conoscenza contiene anche **regole** e **ricava fatti nuovi** che nessuno ha scritto."
  },
  {
   "tipo": "definizione",
   "titolo": "Le clausole di Horn",
   "frase": "Una **clausola** è una **disgiunzione** di formule atomiche e di negazioni di formule atomiche. Una clausola è **di Horn** se contiene **al più una** formula **non negata**.",
   "parti": [
    [
     "history",
     "(s ∧ b) → l è diventata ¬s ∨ ¬b ∨ l nel capitolo 3"
    ],
    [
     "circle-check",
     "Una sola formula non negata: la conclusione"
    ]
   ],
   "parafrasi": "Ogni regola con le condizioni unite da AND e una sola conclusione, senza OR, è una clausola di Horn (Alfred Horn, 1951).",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "anatomia",
   "titolo": "Anatomia di una regola",
   "codice": "Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z)",
   "parti": [
    [
     "Nonno(X, Z)",
     "Testa",
     "la conclusione, una sola"
    ],
    [
     "←",
     "Se",
     "si legge al contrario: «testa se corpo»"
    ],
    [
     "Genitore(X, Y) ∧ Genitore(Y, Z)",
     "Corpo",
     "le condizioni, in AND"
    ]
   ],
   "msg": "È la forma che useremo in DLV",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "casi",
   "titolo": "Di Horn o no?",
   "casi": [
    {
     "titolo": "Luce ← Sera ∧ Buio",
     "testo": "una regola",
     "tono": "si",
     "etichetta": "Di Horn"
    },
    {
     "titolo": "Genitore(mario, luigi)",
     "testo": "un fatto: testa senza corpo",
     "tono": "si",
     "etichetta": "Di Horn"
    },
    {
     "titolo": "Cane(X) ∨ Gatto(X) ← AnimaleDomestico(X)",
     "testo": "due conclusioni in OR: il sistema dovrebbe seguire due strade",
     "tono": "no",
     "etichetta": "Non di Horn"
    }
   ],
   "riga": "Anche le domande sono di Horn (corpo senza testa). Con le clausole di Horn il ragionamento è veloce e non deve mai «provare i casi».",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "definizione",
   "titolo": "La risoluzione",
   "frase": "La **risoluzione** è una regola di inferenza che, da due clausole in cui compaiono una formula e la sua negazione, ricava la clausola formata da **tutte le altre** formule delle due.",
   "parti": [
    [
     "scissors",
     "Le due formule opposte si cancellano"
    ],
    [
     "cpu",
     "J. A. Robinson, 1965; la usa anche Prolog"
    ]
   ],
   "parafrasi": "È spesso l’unica regola di inferenza dei programmi che dimostrano teoremi in automatico.",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "schema",
   "titolo": "La risoluzione",
   "sel": "#s-risoluzione",
   "msg": "«Piove o nevica; non nevica o fa freddo; quindi piove o fa freddo»",
   "occhiello": "8.2 · Fatti e regole"
  },
  {
   "tipo": "sezione",
   "num": "8.3",
   "titolo": "Reti semantiche, frame, ontologie",
   "sotto": "Oltre a fatti e regole: come organizziamo noi la conoscenza?",
   "icona": "network"
  },
  {
   "tipo": "definizione",
   "titolo": "Rete semantica ed ereditarietà",
   "frase": "Una **rete semantica** è un **grafo orientato** in cui i nodi rappresentano **concetti** e gli archi, con un’etichetta, **relazioni** tra concetti. L’**ereditarietà** è l’inferenza per cui un concetto **acquisisce le proprietà** dei concetti più generali a cui è collegato da archi «è un».",
   "parti": [
    [
     "arrow-up",
     "«è un» (*is-a*): il canarino è un uccello"
    ],
    [
     "paperclip",
     "«ha» (*has-a*): l’uccello ha le ali"
    ],
    [
     "repeat",
     "Funziona perché «è un» è transitiva (capitolo 5)"
    ]
   ],
   "parafrasi": "Un concetto ha le proprietà di quelli più generali senza che nessuno debba scriverle.",
   "occhiello": "8.3 · Reti, frame, ontologie"
  },
  {
   "tipo": "domanda",
   "testo": "La rete sa che “il canarino è un uccello” e che “gli uccelli hanno le ali”. Nessuno ha scritto “il canarino ha le ali”: il sistema lo sa?",
   "risposta": ""
  },
  {
   "tipo": "anim",
   "titolo": "La rete che eredita",
   "id": "f-rete",
   "occhiello": "8.3 · Reti, frame, ontologie"
  },
  {
   "tipo": "casi",
   "titolo": "Frame e ontologie",
   "casi": [
    {
     "testo": "struttura che rappresenta un **tipo di oggetto** con **attributi** (*slot*) e **valori predefiniti**: «uccello» → ali: 2, copertura: piume, vola: sì",
     "icona": "square-pen",
     "tono": "si",
     "etichetta": "Frame (Minsky, 1974)"
    },
    {
     "testo": "**descrizione formale e condivisa** dei concetti di un campo: **classi**, **relazioni**, **istanze**, **assiomi**",
     "icona": "book-marked",
     "tono": "si",
     "etichetta": "Ontologia"
    }
   ],
   "riga": "Il canarino eredita tutte le caselle del frame «uccello»; per il pinguino bisogna correggere «vola», come nel capitolo 7.",
   "occhiello": "8.3 · Reti, frame, ontologie"
  },
  {
   "tipo": "foto",
   "titolo": "I grafi della conoscenza",
   "msg": "**Knowledge Graph** di Google (2012), **Wikidata**: oltre cento milioni di voci collegate. È l’idea del **Web semantico**",
   "foto": [
    {
     "src": "https://librarycarpentry.github.io/lc-wikidata/fig/l03-Mae_Jemison_03_Official_Wikidata_entry_full.png",
     "tit": "Una voce di Wikidata",
     "alt": "Una voce di Wikidata"
    }
   ],
   "occhiello": "8.3 · Reti, frame, ontologie"
  },
  {
   "tipo": "sezione",
   "num": "8.4",
   "titolo": "Il motore inferenziale: in avanti e all'indietro",
   "sotto": "Fatti e regole, da soli, non ragionano: chi li usa, e come?",
   "icona": "cog"
  },
  {
   "tipo": "definizione",
   "titolo": "Il motore inferenziale",
   "frase": "Un **motore inferenziale** è il componente di un sistema a regole che **applica le regole di inferenza** ai fatti e alle regole della base di conoscenza, **qualunque ne sia il contenuto**, per ricavare fatti nuovi o rispondere a domande.",
   "parti": [
    [
     "arrow-right",
     "Partendo dai fatti"
    ],
    [
     "undo-2",
     "Partendo dalla domanda"
    ]
   ],
   "parafrasi": "Sa applicare regole, ma non sa niente di famiglie, case o malattie.",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "definizione",
   "titolo": "Il *forward chaining*",
   "frase": "Il ***forward chaining*** (ragionamento in avanti) è la strategia di inferenza **guidata dai dati**: si parte dai fatti, si applicano tutte le regole che possono scattare, si aggiungono le conclusioni e **si ripete finché un giro non aggiunge più niente**.",
   "parti": [
    [
     "house",
     "Il ragionamento a catena della casa smart"
    ],
    [
     "variable",
     "Con le variabili: la regola scatta per ogni combinazione di fatti"
    ]
   ],
   "parafrasi": "Si ricava tutto ciò che si può, giro dopo giro.",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "anim",
   "titolo": "Tutti i nonni della famiglia",
   "id": "f-nonni",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "flusso",
   "titolo": "Il ciclo riconoscimento-azione",
   "blocchi": [
    {
     "titolo": "Riconoscimento",
     "testo": "quali regole possono scattare?",
     "icona": "search",
     "righe": [
      "*matching*: i fatti contro le condizioni"
     ]
    },
    {
     "titolo": "Scelta",
     "testo": "se sono più di una e in contrasto",
     "icona": "split",
     "righe": [
      "la **priorità**",
      "la regola **più specifica**",
      "il **fatto più recente**"
     ]
    },
    {
     "titolo": "Esecuzione",
     "testo": "la conclusione è un fatto nuovo: si ricomincia",
     "icona": "refresh-cw",
     "tono": "fine"
    }
   ],
   "frecce": [
    "più di una?",
    "scatta"
   ],
   "msg": "Dentro un sistema a regole il ragionamento in avanti è un ciclo",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "domanda",
   "testo": "La casa ha due regole: “se è sera e c’è qualcuno in casa, accendi le luci” e “se è dopo le 23 e nessuno si muove da un’ora, spegni tutto”. Sono le 23:30 e Marco si è addormentato sul divano: che cosa fa la casa?",
   "risposta": "Scattano tutte e due, e danno ordini opposti. Il motore deve avere un criterio per scegliere, per esempio dare la priorità alla seconda: è la risoluzione dei conflitti."
  },
  {
   "tipo": "errore",
   "no": "«Il *forward chaining* si ferma appena trova una conclusione.»",
   "si": "Continua finché un giro intero non aggiunge **nessun** fatto nuovo, perché ogni conclusione può far scattare altre regole."
  },
  {
   "tipo": "domanda",
   "testo": "Per sapere se Mario è nonno di Carla, conviene calcolare tutti i nonni della famiglia o partire dalla domanda?",
   "risposta": "Se la domanda è una sola, conviene partire dalla domanda: si controllano solo i fatti che servono, e non tutti quelli della base di conoscenza."
  },
  {
   "tipo": "definizione",
   "titolo": "Il *backward chaining*",
   "frase": "Il ***backward chaining*** (ragionamento all’indietro) è la strategia di inferenza **guidata dall’obiettivo**: si parte da una domanda, si cerca una regola con quella conclusione, e **le sue condizioni diventano sotto-obiettivi**. Il ***backtracking*** è il **ritorno all’ultima scelta fatta** per provare l’alternativa successiva.",
   "parti": [
    [
     "target",
     "Si controlla solo ciò che serve"
    ],
    [
     "undo-2",
     "Se una strada fallisce, se ne prova un’altra"
    ]
   ],
   "parafrasi": "Invece di ricavare tutto ciò che si può, si cerca soltanto la risposta alla domanda.",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "anim",
   "titolo": "Mario è nonno di Carla?",
   "id": "f-backward",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "tabella",
   "titolo": "Quale strategia?",
   "righe": [
    [
     "",
     "*Forward chaining*",
     "*Backward chaining*"
    ],
    [
     "Parte da",
     "i fatti",
     "una domanda"
    ],
    [
     "Arriva a",
     "tutte le conclusioni possibili",
     "la risposta a quella domanda"
    ],
    [
     "Conviene quando",
     "i fatti cambiano e bisogna reagire",
     "c’è una domanda precisa da verificare"
    ],
    [
     "Esempi",
     "casa smart, allarmi, monitoraggio",
     "diagnosi, «Mario è nonno di Carla?»"
    ]
   ],
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "schema",
   "titolo": "Un motore, tante basi di conoscenza",
   "sel": "#s-motore",
   "msg": "**La conoscenza (la logica) e il modo di usarla (il controllo) sono separati**",
   "riga": "Robert Kowalski, uno dei creatori di Prolog, 1979: «Algoritmo = Logica + Controllo».",
   "occhiello": "8.4 · Il motore inferenziale"
  },
  {
   "tipo": "sezione",
   "num": "8.5",
   "titolo": "I sistemi esperti",
   "sotto": "Un medico fa domande, scarta ipotesi e alla fine fa una diagnosi: può farlo un programma?",
   "icona": "stethoscope"
  },
  {
   "tipo": "definizione",
   "titolo": "Il sistema esperto",
   "frase": "Un **sistema esperto** è un **sistema a regole** che rappresenta la conoscenza di **specialisti** di un **campo ristretto** e la usa per risolvere i problemi di quel campo, **spiegando** come arriva alle sue conclusioni.",
   "parti": [
    [
     "stethoscope",
     "La diagnosi di una malattia"
    ],
    [
     "wrench",
     "La ricerca di un guasto"
    ],
    [
     "settings",
     "La configurazione di un prodotto"
    ]
   ],
   "parafrasi": "Imita il ragionamento di uno specialista umano: il medico fa un *backward chaining*.",
   "occhiello": "8.5 · I sistemi esperti"
  },
  {
   "tipo": "schema",
   "titolo": "Com’è fatto un sistema esperto",
   "sel": "#s-esperto",
   "msg": "Base di conoscenza, **memoria di lavoro** (i fatti del caso), motore, interfaccia e **modulo di spiegazione**",
   "occhiello": "8.5 · I sistemi esperti"
  },
  {
   "tipo": "widget",
   "titolo": "Il meccanico dello scooter",
   "w": "scooter",
   "msg": "Rispondi sì o no; «perché?» mostra la regola che sta verificando, «come?» la catena usata",
   "occhiello": "8.5 · I sistemi esperti"
  },
  {
   "tipo": "domanda",
   "testo": "Un sistema esperto di medicina, bravo come uno specialista, sa consigliarti anche un buon film?",
   "risposta": "No. Sa ragionare solo nel suo campo ristretto: fuori dalle sue regole non sa niente."
  },
  {
   "tipo": "errore",
   "no": "«Un sistema esperto impara dai casi che vede.»",
   "si": "Non impara niente: la sua conoscenza l’hanno scritta gli esperti, sotto forma di regole. Se una regola è sbagliata, sbaglia sempre allo stesso modo finché qualcuno non la corregge."
  },
  {
   "tipo": "flusso",
   "titolo": "Dall’esperto alla regola",
   "blocchi": [
    {
     "titolo": "Il medico",
     "testo": "«di solito, se la febbre è alta e il batterio ha una certa forma, sospetto uno streptococco»",
     "icona": "stethoscope"
    },
    {
     "titolo": "L’ingegnere della conoscenza",
     "testo": "intervista, fa risolvere casi ad alta voce, controlla su casi nuovi",
     "icona": "user-pen"
    },
    {
     "titolo": "La regola",
     "testo": "SE febbre alta E batterio rotondo in catenelle ALLORA streptococco (certezza 0,7)",
     "icona": "scroll-text",
     "tono": "fine"
    }
   ],
   "msg": "Le regole non si inventano: si ricavano dagli esperti, che spesso non sanno spiegare come decidono",
   "occhiello": "8.5 · I sistemi esperti"
  },
  {
   "tipo": "definizione",
   "titolo": "Il fattore di certezza",
   "frase": "Un **fattore di certezza** è un **numero** associato a una regola che esprime **quanto l’esperto si fida** della sua conclusione: 1 vuol dire «sicuro», 0 «non so», i valori in mezzo «abbastanza sicuro».",
   "parti": [
    [
     "percent",
     "Il «di solito» dell’esperto dentro la regola"
    ],
    [
     "minus",
     "In MYCIN anche negativo, fino a −1: «probabilmente falso»"
    ]
   ],
   "parafrasi": "Serve quando l’esperto non è sicuro: «di solito», «probabilmente».",
   "occhiello": "8.5 · I sistemi esperti"
  },
  {
   "tipo": "gettoni",
   "titolo": "MYCIN",
   "gettoni": [],
   "perche": [
    [
     "building-2",
     "Stanford, primi anni ’70",
     "riconosce i batteri delle infezioni del sangue e sceglie l’antibiotico"
    ],
    [
     "list",
     "Circa 600 regole",
     "ognuna con il suo fattore di certezza; sa spiegare il suo ragionamento"
    ],
    [
     "circle-help",
     "Mai usato negli ospedali",
     "bravo come gli specialisti, ma chi sarebbe stato responsabile di un suo errore?"
    ]
   ],
   "foto": {
    "src": "https://m.media-amazon.com/images/I/51vM2FWtduL._UF1000,1000_QL80_.jpg",
    "tit": "MYCIN",
    "alt": "MYCIN"
   },
   "msg": "Il sistema esperto più famoso",
   "occhiello": "8.5 · I sistemi esperti"
  },
  {
   "tipo": "errore",
   "no": "«Fattore di certezza 0,7 vuol dire che il 70% dei pazienti ha quella malattia.»",
   "si": "È **quanto l’esperto si fida della regola**, non una percentuale misurata sui pazienti."
  },
  {
   "tipo": "sezione",
   "num": "8.6",
   "titolo": "Cercare: in profondità, in ampiezza, negli scacchi",
   "sotto": "Le chiavi di casa: si cerca stanza per stanza, o prima un’occhiata a tutte le stanze?",
   "icona": "git-fork"
  },
  {
   "tipo": "definizione",
   "titolo": "In profondità e in ampiezza",
   "frase": "La **ricerca in profondità** e la **ricerca in ampiezza** sono due ordini di visita di un albero di tentativi: in profondità si segue **un ramo fino in fondo** prima di provare il successivo; in ampiezza si visitano **tutti i nodi di un livello** prima di scendere.",
   "parti": [
    [
     "zap",
     "Profondità: veloce, poca memoria, ma può perdersi"
    ],
    [
     "layers",
     "Ampiezza: trova la soluzione più vicina, ma ricorda molte strade"
    ]
   ],
   "parafrasi": "Il motore le usa quando i tentativi possibili sono tanti, come nel *backtracking*.",
   "occhiello": "8.6 · Cercare"
  },
  {
   "tipo": "schema",
   "titolo": "Cercare le chiavi",
   "sel": "#s-chiavi",
   "msg": "Lo stesso albero, due ordini di visita",
   "occhiello": "8.6 · Cercare"
  },
  {
   "tipo": "definizione",
   "titolo": "Spazio degli stati e funzione di valutazione",
   "frase": "Lo **spazio degli stati** di un problema è l’**insieme degli stati** raggiungibili da quello iniziale, collegati dalle **mosse** possibili. Una **funzione di valutazione** assegna a ogni stato un **numero** che stima quanto è **favorevole** per chi deve muovere.",
   "parti": [
    [
     "gamepad-2",
     "In un gioco: posizioni e mosse, l’albero delle mosse"
    ],
    [
     "star",
     "La funzione la scrivono esperti del gioco"
    ]
   ],
   "parafrasi": "Per scegliere una mossa il computer esplora l’albero, in profondità, e dà un punteggio alle posizioni che trova.",
   "occhiello": "8.6 · Cercare"
  },
  {
   "tipo": "anim",
   "titolo": "L’albero del tris",
   "id": "f-tris",
   "occhiello": "8.6 · Cercare"
  },
  {
   "tipo": "definizione",
   "titolo": "Il minimax",
   "frase": "Il **minimax** è la strategia di scelta della mossa in cui si suppone che chi muove scelga sempre la mossa con il punteggio **massimo** e l’avversario quella con il punteggio **minimo**.",
   "parti": [
    [
     "arrow-up",
     "I punteggi risalgono, livello per livello, dalle foglie alla radice"
    ]
   ],
   "parafrasi": "È il passo 3 dell’albero del tris: la mossa migliore anche se l’avversario risponde nel modo migliore.",
   "occhiello": "8.6 · Cercare"
  },
  {
   "tipo": "gettoni",
   "titolo": "Deep Blue batte Kasparov",
   "gettoni": [],
   "perche": [
    [
     "calendar",
     "1997",
     "un supercomputer dell’IBM batte il campione del mondo di scacchi, Garry Kasparov"
    ],
    [
     "gauge",
     "200 milioni di posizioni al secondo",
     "valutate con una funzione messa a punto con grandi maestri"
    ]
   ],
   "foto": {
    "src": "https://cdn-blog.adafruit.com/uploads/2018/05/deepblue.jpg",
    "tit": "Deep Blue",
    "alt": "Deep Blue"
   },
   "msg": "Esplorare l’albero e valutare le posizioni",
   "occhiello": "8.6 · Cercare"
  },
  {
   "tipo": "domanda",
   "testo": "Deep Blue ha battuto Kasparov: “capiva” gli scacchi come lui?",
   "risposta": "No. Esplorava milioni di posizioni al secondo e le valutava con regole scritte da esperti. Gioca benissimo, ma non sa niente del gioco al di là di quelle regole, e non saprebbe giocare nemmeno a dama."
  },
  {
   "tipo": "sezione",
   "num": "8.7",
   "titolo": "Pregi e limiti delle regole",
   "sotto": "Regole scritte da una persona, o esempi da cui la macchina impara da sola?",
   "icona": "scale"
  },
  {
   "tipo": "definizione",
   "titolo": "L’IA connessionista",
   "frase": "L’**IA connessionista** è l’approccio all’intelligenza artificiale in cui la conoscenza **non è scritta** come regole, ma **appresa da esempi** da una **rete neurale artificiale**: tante unità semplici collegate da connessioni con **pesi numerici**, regolati durante l’addestramento.",
   "parti": [
    [
     "image",
     "Riconoscitori di immagini"
    ],
    [
     "languages",
     "Traduttori automatici"
    ],
    [
     "message-circle",
     "Chatbot"
    ]
   ],
   "parafrasi": "Invece di scrivere le regole, si mostrano alla macchina moltissimi esempi e la si lascia «imparare» da sola.",
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "domanda",
   "testo": "Arriva un’email “H4i v1nt0 un iPh0ne!!”: la ferma prima un filtro a regole o un filtro che ha imparato da milioni di email?",
   "risposta": ""
  },
  {
   "tipo": "anim",
   "titolo": "Due filtri antispam",
   "id": "f-antispam",
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "tabella",
   "titolo": "Due modi di fare IA",
   "righe": [
    [
     "",
     "IA simbolica",
     "IA connessionista"
    ],
    [
     "Da dove viene la conoscenza",
     "la scrivono le persone",
     "da moltissimi esempi"
    ],
    [
     "Quanti dati servono",
     "pochi",
     "moltissimi"
    ],
    [
     "Sa spiegare le sue decisioni?",
     "sì: mostra le regole",
     "di solito no: «scatola nera»"
    ],
    [
     "Casi nuovi, imprevisti",
     "si blocca o sbaglia",
     "spesso se la cava"
    ],
    [
     "Può sbagliare?",
     "solo con regole o fatti sbagliati",
     "sì, anche in modi imprevedibili"
    ],
    [
     "Esempi",
     "sistemi esperti, DLV, antifrode",
     "immagini, traduttori, chatbot"
    ]
   ],
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "schema",
   "titolo": "Scatola trasparente e scatola nera",
   "sel": "#s-scatole",
   "msg": "In un sistema a regole **si segue passo per passo il ragionamento** che ha portato alla decisione",
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "casi",
   "titolo": "I pregi delle regole",
   "casi": [
    {
     "testo": "regole e fatti giusti → conclusioni **sicuramente giuste**",
     "icona": "target",
     "tono": "si",
     "etichetta": "Precisione"
    },
    {
     "testo": "basta la conoscenza degli esperti",
     "icona": "database",
     "tono": "si",
     "etichetta": "Pochi dati"
    },
    {
     "testo": "si controlla regola per regola: aviazione, ferrovie, diritto, banche",
     "icona": "badge-check",
     "tono": "si",
     "etichetta": "Certificazione"
    }
   ],
   "riga": "L’*AI Act* europeo (2024): i sistemi ad alto rischio (prestiti, assunzioni, ammissioni a scuola) devono essere trasparenti e sotto il controllo di una persona.",
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "errore",
   "no": "«Le reti neurali sono meglio delle regole in tutto.»",
   "si": "Dove una decisione va **spiegata, controllata e certificata**, si preferiscono ancora le regole. I due approcci sono bravi in cose diverse."
  },
  {
   "tipo": "tabella",
   "titolo": "I limiti delle regole",
   "righe": [
    [
     "Limite",
     "Che cosa vuol dire",
     "Esempio"
    ],
    [
     "**rigidità**",
     "funzionano solo nei casi previsti",
     "«H4i v1nt0»"
    ],
    [
     "**collo di bottiglia**",
     "scrivere le regole è lento e costoso",
     "l’ingegnere della conoscenza di MYCIN"
    ],
    [
     "**niente apprendimento**",
     "non migliorano con l’esperienza",
     "sbaglia sempre allo stesso modo"
    ],
    [
     "**esplosione combinatoria**",
     "troppe combinazioni da provare",
     "l’albero degli scacchi"
    ],
    [
     "**buon senso**",
     "le cose «ovvie» sono troppe per scriverle",
     "l’acqua bagna"
    ]
   ],
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "schema",
   "titolo": "Il collo di bottiglia della conoscenza",
   "sel": "#s-imbuto",
   "msg": "Gli esperti spesso non sanno spiegare come ragionano",
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "tabella",
   "titolo": "Il paradosso di Moravec",
   "msg": "Hans Moravec, 1988: **ciò che per noi è difficile per un computer è facile, e viceversa**",
   "righe": [
    [
     "Per noi difficile, per il computer facile",
     "Per noi facile, per il computer difficile"
    ],
    [
     "giocare a scacchi da campione",
     "riconoscere la faccia di un amico"
    ],
    [
     "fare calcoli enormi",
     "camminare su un terreno accidentato"
    ],
    [
     "dimostrare un teorema di logica",
     "piegare una maglietta"
    ],
    [
     "ricordare milioni di dati",
     "capire una battuta"
    ]
   ],
   "riga": "Le abilità «facili» le abbiamo imparate in milioni di anni di evoluzione e le usiamo senza sapere come.",
   "occhiello": "8.7 · Pregi e limiti delle regole"
  },
  {
   "tipo": "domanda",
   "testo": "Che cosa è più difficile per un computer: battere il campione del mondo di scacchi o piegare una maglietta?",
   "risposta": "Piegare una maglietta. Il campione di scacchi è stato battuto nel 1997; i robot che piegano bene i vestiti sono ancora una sfida."
  },
  {
   "tipo": "linea",
   "titolo": "Gli inverni dell’IA",
   "occhiello": "8.7 · Nella storia",
   "punti": [
    [
     "Metà anni ’70",
     "il primo inverno: le promesse non mantenute fanno crollare fiducia e finanziamenti"
    ],
    [
     "1982",
     "il Giappone avvia la **Quinta generazione**: computer basati su Prolog e regole (fino al 1992)"
    ],
    [
     "1984",
     "Douglas Lenat inizia **Cyc**: tutto il buon senso scritto a mano; dopo decenni il traguardo è ancora lontano"
    ],
    [
     "Fine anni ’80",
     "il secondo inverno, dopo la stagione dei sistemi esperti"
    ]
   ]
  }
 ],
 "stile": "schema"
};
