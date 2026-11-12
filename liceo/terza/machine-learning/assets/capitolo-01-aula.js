window.AULA = {
 "modulo": "Machine learning",
 "n": "01",
 "titolo": "Che cos'è il machine learning e come impara",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Che cos’è il machine learning e come impara",
   "sotto": "Che cosa vuol dire che un programma impara, e in quali modi lo fa.",
   "foto": {
    "src": "../../../assets/immagini/modulo-machine-learning.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "1.1",
   "titolo": "Definizione di machine learning",
   "sotto": "Che cosa vuol dire, con precisione, che un programma «impara»?",
   "icona": "graduation-cap"
  },
  {
   "tipo": "domanda",
   "testo": "La tastiera del telefono oggi vi suggerisce parole che un anno fa non suggeriva: il nome di un amico, un modo di dire vostro. Qualcuno ha riscritto il programma?",
   "risposta": "No, il programma è lo stesso. Sono cambiati i suoi suggerimenti, perché tiene conto di ciò che avete scritto in quest’anno: ha imparato dall’uso."
  },
  {
   "tipo": "definizione",
   "titolo": "Il *machine learning* in simboli",
   "frase": "**⟨T, P, E⟩**<br>**E₁ ⊂ E₂ ⟹ p(E₂) &gt; p(E₁)**",
   "msg": "La definizione di Tom Mitchell (1997), che si usa ancora oggi",
   "ruolo": "formula",
   "occhiello": "1.1 · La definizione"
  },
  {
   "tipo": "gettoni",
   "titolo": "I tre pezzi: ⟨T, P, E⟩",
   "gettoni": [],
   "perche": [
    [
     "target",
     "T · il compito",
     "ciò che il programma deve fare"
    ],
    [
     "gauge",
     "P · la misura di prestazione",
     "dice con un numero quanto bene il programma svolge T"
    ],
    [
     "database",
     "E · l’esperienza",
     "gli esempi o le prove su cui il programma si esercita"
    ]
   ],
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/ASSA%202025%20-%20Tom%20Mitchell%2001.jpg?width=500",
    "tit": "Tom Mitchell",
    "alt": "Tom Mitchell"
   },
   "msg": "⟨T, P, E⟩ è la terna che descrive un **problema di apprendimento**",
   "occhiello": "1.1 · La definizione"
  },
  {
   "tipo": "gettoni",
   "titolo": "Come si legge la formula",
   "gettoni": [],
   "perche": [
    [
     "ruler",
     "p(E)",
     "il valore che la misura P assegna al programma nel compito T dopo l’esperienza E"
    ],
    [
     "layers",
     "E₁ ⊂ E₂",
     "l’esperienza E₂ comprende tutta E₁ e qualcosa in più"
    ],
    [
     "arrow-right",
     "⟹",
     "si legge «allora»: il programma **impara** se, quando l’esperienza cresce, il valore della prestazione cresce"
    ]
   ],
   "ruolo": "simboli",
   "occhiello": "1.1 · La definizione"
  },
  {
   "tipo": "definizione",
   "titolo": "Il *machine learning*",
   "frase": "Un programma **impara dall’esperienza E**, rispetto a un **compito T** e a una **misura di prestazione P**, se la sua prestazione nel compito T, misurata da P, **migliora con l’esperienza E**.",
   "nota": "Il *machine learning* (apprendimento automatico) è il settore dell’IA che studia i programmi capaci di migliorare la propria prestazione attraverso l’esperienza.",
   "parafrasi": "Per dire che un programma ha imparato bisogna saper indicare il compito, l’esperienza e la prestazione. Se una delle tre manca, non si può parlare di apprendimento.",
   "occhiello": "1.1 · La definizione"
  },
  {
   "tipo": "tabella",
   "titolo": "I tre pezzi della definizione",
   "msg": "La prestazione è **un numero**: il programma ha imparato se, dopo l’esperienza, quel numero è migliore di prima",
   "righe": [
    [
     "",
     "Compito T",
     "Esperienza E",
     "Prestazione P"
    ],
    [
     "**Tastiera del telefono**",
     "proporre la parola successiva",
     "i messaggi che hai scritto",
     "quante volte scegli la parola proposta"
    ],
    [
     "**Filtro antispam**",
     "decidere se una mail è spam",
     "le mail che gli utenti hanno segnalato",
     "percentuale di mail classificate bene"
    ],
    [
     "**Programma di dama**",
     "giocare a dama",
     "le partite giocate",
     "percentuale di partite vinte"
    ]
   ],
   "occhiello": "1.1 · La definizione"
  },
  {
   "tipo": "gettoni",
   "titolo": "Arthur Samuel e la dama",
   "gettoni": [],
   "perche": [
    [
     "gamepad-2",
     "1952",
     "Arthur Samuel, ingegnere dell’IBM, comincia un programma che gioca a dama e **migliora giocando**"
    ],
    [
     "tag",
     "1959",
     "il termine *machine learning* compare nel titolo di un suo articolo"
    ],
    [
     "trophy",
     "1962",
     "il programma vince una partita contro Robert Nealey, un forte giocatore del Connecticut"
    ]
   ],
   "foto": {
    "src": "https://www.ibm.com/content/dam/connectedassets-adobe-cms/worldwide-content/arc/cf/ul/g/7d/e9/1959_ibm7090_as_checkers.jpg/_jcr_content/renditions/cq5dam.medium.1584.1584.jpeg",
    "tit": "Arthur Samuel e un IBM 7090 (1959)",
    "alt": "Arthur Samuel e un IBM 7090 (1959)"
   },
   "msg": "Dopo qualche anno il programma batteva regolarmente il suo autore",
   "occhiello": "1.1 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "1.2",
   "titolo": "Dalle regole ai dati: il ponte con la logica",
   "sotto": "Le regole le può scrivere una persona. E se le eccezioni non finiscono mai?",
   "icona": "bird"
  },
  {
   "tipo": "gettoni",
   "titolo": "Il limite delle regole scritte a mano",
   "gettoni": [],
   "perche": [
    [
     "scroll-text",
     "Sistema a regole",
     "una persona scrive i fatti e le regole, il computer le applica"
    ],
    [
     "bird",
     "Le eccezioni",
     "«gli uccelli volano», ma non i pinguini. E poi gli struzzi, i kiwi, un passero con un’ala ferita"
    ],
    [
     "hourglass",
     "Il collo di bottiglia",
     "ogni eccezione deve essere prevista e scritta da una persona"
    ]
   ],
   "msg": "È il collo di bottiglia dell’acquisizione della conoscenza: tutto ciò che il programma sa passa da qualcuno che lo scrive",
   "occhiello": "1.2 · Dalle regole ai dati"
  },
  {
   "tipo": "anim",
   "titolo": "Chi scrive le regole?",
   "id": "f-regole",
   "msg": "Il machine learning rovescia il procedimento: **le regole non si scrivono, si ricavano dagli esempi**",
   "occhiello": "1.2 · Dalle regole ai dati"
  },
  {
   "tipo": "tabella",
   "titolo": "Il cambio ha un prezzo",
   "msg": "Ciò che il programma ricava dagli esempi si chiama **modello** (1.4). Un modello dà **la risposta più probabile**, e spesso non sa dire perché",
   "righe": [
    [
     "",
     "Sistema a regole",
     "Modello di machine learning"
    ],
    [
     "Da dove viene la conoscenza",
     "da un esperto, che la scrive",
     "dagli esempi"
    ],
    [
     "Che cosa serve",
     "un esperto e molto tempo",
     "molti dati"
    ],
    [
     "Risposta",
     "**certa**: segue dalle regole",
     "**probabile**: può essere sbagliata"
    ],
    [
     "Spiegazione",
     "la catena delle regole applicate",
     "spesso difficile da ottenere"
    ],
    [
     "Caso mai previsto",
     "nessuna risposta, o risposta sbagliata",
     "una risposta per somiglianza con i casi visti"
    ]
   ],
   "occhiello": "1.2 · Dalle regole ai dati"
  },
  {
   "tipo": "sezione",
   "num": "1.3",
   "titolo": "Quando serve il machine learning e quando no",
   "sotto": "Conviene sempre far imparare la macchina?",
   "icona": "scale"
  },
  {
   "tipo": "errore",
   "no": "«Il machine learning è più moderno, quindi è sempre meglio delle regole.»",
   "si": "Dove esiste una regola esatta, **la regola dà sempre la risposta giusta e il modello quasi sempre**. Nessuno vuole una calcolatrice che fa 2 + 2 = 4 «con il 98% di probabilità»."
  },
  {
   "tipo": "gettoni",
   "titolo": "Quando il machine learning serve",
   "gettoni": [],
   "perche": [
    [
     "scan-face",
     "La regola esiste ma nessuno la sa scrivere",
     "riconoscere un volto, capire una frase detta a voce"
    ],
    [
     "refresh-cw",
     "La regola cambia nel tempo",
     "chi manda spam cambia le parole appena un filtro le blocca"
    ],
    [
     "users",
     "I casi sono troppi e troppo personali",
     "quale video proporre a ciascuno di milioni di utenti"
    ]
   ],
   "occhiello": "1.3 · Quando serve"
  },
  {
   "tipo": "gettoni",
   "titolo": "Quando non serve, o è sbagliato usarlo",
   "gettoni": [],
   "perche": [
    [
     "calculator",
     "La regola è nota ed esatta",
     "calcolare l’IVA, ordinare una rubrica: un modello lo farebbe peggio e con più fatica"
    ],
    [
     "database",
     "I dati sono pochi",
     "senza esempi non c’è nulla da cui imparare"
    ],
    [
     "shield-check",
     "Serve una risposta certa o spiegabile",
     "il dosaggio di un farmaco che ha una formula, una decisione che per legge va motivata"
    ]
   ],
   "occhiello": "1.3 · Quando serve"
  },
  {
   "tipo": "widget",
   "titolo": "Regole o machine learning?",
   "w": "regoleoml",
   "occhiello": "1.3 · Quando serve"
  },
  {
   "tipo": "sezione",
   "num": "1.4",
   "titolo": "Apprendimento supervisionato",
   "sotto": "Come si impara da esempi che hanno già la risposta giusta?",
   "icona": "tag"
  },
  {
   "tipo": "definizione",
   "titolo": "Il modello in simboli",
   "frase": "**D = {(x₁, y₁), (x₂, y₂), …, (xₙ, yₙ)}**<br>**f : X → Y,  f(xᵢ) ≈ yᵢ**<br>**ŷₙ₊₁ = f(xₙ₊₁)**",
   "msg": "Dagli esempi con la risposta giusta il programma ricava un modello. Che cos’è, con precisione?",
   "ruolo": "formula",
   "occhiello": "1.4 · Supervisionato"
  },
  {
   "tipo": "gettoni",
   "titolo": "Come si legge",
   "gettoni": [],
   "perche": [
    [
     "database",
     "D = {(x₁, y₁), …, (xₙ, yₙ)}",
     "i **dati**: n esempi, ciascuno un ingresso xᵢ con la sua risposta giusta yᵢ"
    ],
    [
     "function-square",
     "f : X → Y,  f(xᵢ) ≈ yᵢ",
     "il **modello**: una funzione dagli ingressi possibili X alle risposte possibili Y, scelta perché sugli esempi dia la risposta giusta il più spesso possibile"
    ],
    [
     "wand",
     "ŷₙ₊₁ = f(xₙ₊₁)",
     "la **risposta del modello** per un ingresso nuovo, il numero n + 1, che in D non c’è. Il cappello dice che è calcolata, e può essere sbagliata"
    ]
   ],
   "ruolo": "simboli",
   "occhiello": "1.4 · Supervisionato"
  },
  {
   "tipo": "definizione",
   "titolo": "Modello",
   "frase": "Un **modello** è una **funzione f : X → Y ricavata da un insieme di esempi D**, scelta in modo da dare sugli esempi la risposta giusta il più spesso possibile, che si usa per ottenere la risposta **ŷₙ₊₁ = f(xₙ₊₁)** per un ingresso nuovo xₙ₊₁.",
   "parafrasi": "È ciò che resta al programma dopo aver esaminato gli esempi, e che userà per rispondere sui casi nuovi.",
   "occhiello": "1.4 · Supervisionato"
  },
  {
   "tipo": "casi",
   "titolo": "Il modello dell’animazione del 1.2",
   "casi": [
    {
     "testo": "**D** = {(passero, vola),<br>(pinguino, non vola),<br>(aquila, vola), …}",
     "icona": "database",
     "tono": "si",
     "etichetta": "I dati"
    },
    {
     "testo": "**X** = {uccelli}<br>**Y** = {vola, non vola}<br>**f**(pinguino) = non vola",
     "icona": "function-square",
     "tono": "si",
     "etichetta": "Il modello"
    },
    {
     "testo": "non era tra le schede: è xₙ₊₁<br>**ŷₙ₊₁ = f(xₙ₊₁)** = non vola",
     "icona": "bird",
     "tono": "si",
     "etichetta": "Un uccello nuovo"
    }
   ],
   "msg": "Una risposta che nessuno aveva scritto, calcolata dalla funzione",
   "occhiello": "1.4 · Esempio"
  },
  {
   "tipo": "definizione",
   "titolo": "Apprendimento supervisionato",
   "frase": "L’**apprendimento supervisionato** è il tipo di apprendimento automatico in cui il modello si costruisce a partire da **esempi accompagnati dall’uscita corretta y**, detta **etichetta** (*label*).",
   "parti": [
    [
     "tag",
     "Etichetta y: la risposta giusta di ogni esempio"
    ],
    [
     "wand",
     "Predizione: applicare il modello a un esempio nuovo xₙ₊₁, senza etichetta, per ottenere ŷₙ₊₁ = f(xₙ₊₁)"
    ]
   ],
   "parafrasi": "È studiare su un eserciziario con le soluzioni: qualcuno, prima, ha scritto la soluzione di ogni esercizio.",
   "occhiello": "1.4 · Supervisionato"
  },
  {
   "tipo": "sezione",
   "num": "1.5",
   "titolo": "Differenza tra classificazione e regressione",
   "sotto": "La risposta da predire è una categoria o un numero?",
   "icona": "binary"
  },
  {
   "tipo": "tabella",
   "titolo": "Classificazione e regressione",
   "msg": "La differenza sta **solo nel tipo di etichetta**",
   "righe": [
    [
     "",
     "Classificazione",
     "Regressione"
    ],
    [
     "L’etichetta è",
     "una **categoria**, scelta in un insieme finito",
     "un **numero**"
    ],
    [
     "La domanda è",
     "«quale?»",
     "«quanto?»"
    ],
    [
     "Con gli studenti e una verifica",
     "la verifica sarà superata o no?",
     "che voto prenderà?"
    ],
    [
     "Altri esempi",
     "spam o non spam · quale cifra è scritta",
     "prezzo di una casa · temperatura di domani"
    ],
    [
     "Il modello produce",
     "un confine tra le categorie",
     "una linea che passa tra i punti"
    ]
   ],
   "occhiello": "1.5 · Classificazione e regressione"
  },
  {
   "tipo": "casi",
   "titolo": "Quante classi?",
   "casi": [
    {
     "testo": "le classi sono **due**: spam o non spam",
     "icona": "toggle-left",
     "tono": "si",
     "etichetta": "Binaria"
    },
    {
     "testo": "le classi sono **più di due**: quale cifra è scritta",
     "icona": "layers",
     "tono": "si",
     "etichetta": "Multiclasse"
    }
   ],
   "msg": "Le categorie di una classificazione si chiamano **classi**",
   "occhiello": "1.5 · Classificazione e regressione"
  },
  {
   "tipo": "anim",
   "titolo": "Il confine di decisione",
   "id": "f-confine",
   "msg": "Il **confine di decisione** è la linea che divide il piano nelle regioni a cui il modello assegna **classi diverse**",
   "occhiello": "1.5 · Classificazione e regressione"
  },
  {
   "tipo": "definizione",
   "titolo": "La retta che divide il piano",
   "frase": "Una retta di equazione **y = mx + q** divide il piano in due semipiani: i punti con **y &gt; mx + q** stanno **sopra** la retta, quelli con **y &lt; mx + q** stanno **sotto**.",
   "parti": [
    [
     "arrow-up",
     "Retta y = −2x + 12 e studente (3; 8): −2·3 + 12 = 6, e 8 &gt; 6: sta sopra"
    ],
    [
     "arrow-down",
     "Studente (1; 7): −2·1 + 12 = 10, e 7 &lt; 10: sta sotto"
    ]
   ],
   "occhiello": "1.5 · Sotto il cofano"
  },
  {
   "tipo": "anim",
   "titolo": "La retta di regressione",
   "id": "f-retta",
   "msg": "Regressione: non c’è un confine, il modello cerca **una linea che passi il più vicino possibile ai punti**",
   "occhiello": "1.5 · Classificazione e regressione"
  },
  {
   "tipo": "domanda",
   "testo": "Stimare l’età di una persona da una foto: classificazione o regressione? E se voglio sapere solo se è maggiorenne?",
   "risposta": "Stimare l’età è regressione, perché la risposta è un numero. Decidere se è maggiorenne è classificazione, perché le risposte possibili sono due categorie. La foto è la stessa: il tipo di problema dipende dalla risposta che si chiede, non dai dati in ingresso."
  },
  {
   "tipo": "sezione",
   "num": "1.6",
   "titolo": "Apprendimento non supervisionato",
   "sotto": "Le etichette costano, e spesso non ci sono. Che cosa si può imparare senza?",
   "icona": "shapes"
  },
  {
   "tipo": "anim",
   "titolo": "Gruppi senza etichette",
   "id": "f-gruppi",
   "msg": "Un servizio di musica sa che cosa ascolta ogni utente, ma nessuno ha scritto «che tipo di ascoltatore è»",
   "occhiello": "1.6 · Non supervisionato"
  },
  {
   "tipo": "definizione",
   "titolo": "Apprendimento non supervisionato",
   "frase": "L’**apprendimento non supervisionato** è il tipo di apprendimento automatico in cui **gli esempi non hanno etichetta** e l’algoritmo ne **ricerca la struttura**.",
   "parti": [
    [
     "shapes",
     "*Clustering*: dividere gli esempi in gruppi (*cluster*) di esempi simili tra loro e diversi dagli altri"
    ]
   ],
   "parafrasi": "È riordinare un cassetto senza che nessuno abbia detto quali categorie usare: si mettono insieme le cose che si somigliano.",
   "occhiello": "1.6 · Non supervisionato"
  },
  {
   "tipo": "errore",
   "no": "«Il clustering mi dice che tipo di clienti ho.»",
   "si": "Il clustering dice **quali esempi stanno insieme**, non che cosa sono. I gruppi escono senza nome: darglielo, e decidere se hanno senso, tocca a una persona."
  },
  {
   "tipo": "sezione",
   "num": "1.7",
   "titolo": "Apprendimento per rinforzo",
   "sotto": "Come si impara quando nessuno sa dire qual è la mossa giusta?",
   "icona": "gamepad-2"
  },
  {
   "tipo": "anim",
   "titolo": "Il ciclo agente–ambiente",
   "id": "f-labirinto",
   "msg": "Il programma di Samuel sapeva solo, a fine partita, se aveva vinto o perso",
   "occhiello": "1.7 · Per rinforzo"
  },
  {
   "tipo": "definizione",
   "titolo": "Apprendimento per rinforzo",
   "frase": "L’**apprendimento per rinforzo** (*reinforcement learning*) è il tipo di apprendimento automatico in cui un **agente** impara quali **azioni** compiere in un **ambiente**, sulla base delle **ricompense** che riceve in conseguenza delle proprie azioni.",
   "parti": [
    [
     "bot",
     "Agente: il programma che decide e agisce"
    ],
    [
     "grid-3x3",
     "Ambiente: tutto ciò con cui l’agente interagisce"
    ],
    [
     "move",
     "Azione: una delle mosse che l’agente può compiere"
    ],
    [
     "trophy",
     "Ricompensa (*reward*): il numero con cui l’ambiente valuta l’effetto di un’azione"
    ]
   ],
   "parafrasi": "È imparare per tentativi, come si impara ad andare in bicicletta: si prova, si cade, e si ripete ciò che ha funzionato.",
   "occhiello": "1.7 · Per rinforzo"
  },
  {
   "tipo": "gettoni",
   "titolo": "Il programma che gioca contro se stesso",
   "gettoni": [],
   "perche": [
    [
     "copy",
     "Una copia di se stesso",
     "Samuel non poteva giocare migliaia di partite di persona: fa giocare il programma contro una sua copia"
    ],
    [
     "trophy",
     "Chi vince resta",
     "la versione che vinceva veniva tenuta, l’altra scartata"
    ],
    [
     "history",
     "*Self-play*",
     "l’idea è ancora alla base dei programmi che giocano meglio degli esseri umani"
    ]
   ],
   "occhiello": "1.7 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "1.8",
   "titolo": "Quale tipo di apprendimento?",
   "sotto": "Davanti a un problema, come si riconosce il tipo di apprendimento?",
   "icona": "git-branch"
  },
  {
   "tipo": "schema",
   "titolo": "Due domande per scegliere",
   "sel": "#s-albero",
   "msg": "Gli esempi hanno la risposta giusta? C’è un agente che riceve ricompense?",
   "occhiello": "1.8 · Quale tipo?"
  },
  {
   "tipo": "tabella",
   "titolo": "I tipi a confronto",
   "righe": [
    [
     "Tipo",
     "Che cosa riceve",
     "Che cosa produce",
     "Dove lo incontri"
    ],
    [
     "**Classificazione**",
     "esempi con etichetta a categorie",
     "la categoria di un caso nuovo",
     "filtro antispam, sblocco con il volto"
    ],
    [
     "**Regressione**",
     "esempi con etichetta numerica",
     "un numero per un caso nuovo",
     "tempo di arrivo sul navigatore, prezzo di un’auto usata"
    ],
    [
     "**Non supervisionato**",
     "esempi senza etichetta",
     "gruppi di esempi simili",
     "album di foto per persona, gruppi di clienti"
    ],
    [
     "**Per rinforzo**",
     "ricompense dopo le azioni",
     "una strategia di azione",
     "programmi che giocano, robot che imparano a camminare"
    ]
   ],
   "occhiello": "1.8 · Quale tipo?"
  },
  {
   "tipo": "widget",
   "titolo": "Che tipo di apprendimento è?",
   "w": "tipoml",
   "occhiello": "1.8 · Quale tipo?"
  },
  {
   "tipo": "sezione",
   "num": "1.9",
   "titolo": "La pipeline del machine learning",
   "sotto": "Dai dati al modello in uso: per quali fasi si passa?",
   "icona": "workflow"
  },
  {
   "tipo": "schema",
   "titolo": "Le sei fasi della pipeline",
   "sel": "#d-pipeline",
   "msg": "Sono le fasi dell’apprendimento supervisionato, sempre nello stesso ordine",
   "occhiello": "1.9 · La pipeline"
  },
  {
   "tipo": "tabella",
   "titolo": "Che cosa si fa in ogni fase",
   "righe": [
    [
     "Fase",
     "Che cosa si fa",
     "Dove si approfondisce"
    ],
    [
     "**Dati**",
     "si raccolgono gli esempi, ciascuno con la sua etichetta",
     "capitolo 2"
    ],
    [
     "**Preparazione** (*preprocessing*)",
     "si puliscono i dati grezzi e si portano in una forma che l’algoritmo sa leggere",
     "2.6 e 2.7"
    ],
    [
     "**Divisione** (*split*)",
     "una parte grande per costruire il modello (*training set*), una piccola messa da parte per controllarlo (*test set*)",
     "5.2"
    ],
    [
     "**Addestramento** (*training*)",
     "un algoritmo di apprendimento costruisce il modello dagli esempi del *training set*",
     "capitolo 4"
    ],
    [
     "**Valutazione** (*testing*)",
     "si misura la prestazione sugli esempi del *test set*, che il modello non ha mai visto",
     "capitolo 5"
    ],
    [
     "**Utilizzo**",
     "il modello riceve casi nuovi, senza etichetta, e ne predice l’uscita",
     "capitolo 11"
    ]
   ],
   "occhiello": "1.9 · La pipeline"
  },
  {
   "tipo": "definizione",
   "titolo": "*Pipeline*",
   "frase": "Una ***pipeline*** di machine learning è la **sequenza ordinata delle fasi** che portano dai dati grezzi a un modello in uso, nella quale **il risultato di ogni fase è l’ingresso della successiva**.",
   "parafrasi": "È una catena di montaggio: a un capo entrano i dati così come sono stati raccolti, all’altro esce un modello che risponde sui casi nuovi.",
   "occhiello": "1.9 · La pipeline"
  }
 ],
 "stile": "schema"
};
