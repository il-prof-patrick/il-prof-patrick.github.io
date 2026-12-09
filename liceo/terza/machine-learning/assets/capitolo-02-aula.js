window.AULA = {
 "modulo": "Machine learning",
 "n": "02",
 "titolo": "I dati",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "I dati",
   "sotto": "Come sono fatti i dati da cui un algoritmo impara, quanto valgono e come si preparano.",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Palmer%20Station%20Antarctica%20seaside.jpg?width=1600",
    "tit": "",
    "alt": "La stazione di ricerca Palmer, in Antartide"
   }
  },
  {
   "tipo": "sezione",
   "num": "2.1",
   "titolo": "Esempi, caratteristiche (*feature*) ed etichette",
   "sotto": "Di che cosa è fatta la tabella da cui un algoritmo impara?",
   "icona": "grid-3x3",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gentoo%20Penguin%20at%20Cooper%20Bay%2C%20South%20Georgia.jpg?width=960",
    "tit": "",
    "alt": "Un pinguino papua"
   }
  },
  {
   "tipo": "gettoni",
   "titolo": "I pinguini di Palmer",
   "gettoni": [],
   "perche": [
    [
     "2007–2009",
     "Le misure",
     "la biologa Kristen Gorman misura 344 pinguini su tre isole vicino alla stazione Palmer, in Antartide"
    ],
    [
     "ruler",
     "Che cosa annota",
     "la specie, l’isola, la lunghezza e l’altezza del becco, la lunghezza della pinna, la massa e il sesso"
    ],
    [
     "grid-3x3",
     "La tabella",
     "queste annotazioni, messe in una tabella, sono i **pinguini di Palmer**: la useremo in tutto il modulo"
    ]
   ],
   "occhiello": "2.1 · Il dataset del modulo"
  },
  {
   "tipo": "foto",
   "titolo": "Le tre specie",
   "aClic": true,
   "foto": [
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Hope_Bay-2016-Trinity_Peninsula%E2%80%93Ad%C3%A9lie_penguin_%28Pygoscelis_adeliae%29_04.jpg",
     "tit": "Pinguino di Adelia · 152 esemplari",
     "alt": "Pinguino di Adelia"
    },
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Brown_Bluff-2016-Tabarin_Peninsula%E2%80%93Gentoo_penguin_%28Pygoscelis_papua%29_03.jpg",
     "tit": "Pinguino papua (Gentoo) · 124 esemplari",
     "alt": "Pinguino papua"
    },
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg",
     "tit": "Pigoscelide antartico (Chinstrap) · 68 esemplari",
     "alt": "Pigoscelide antartico"
    }
   ],
   "occhiello": "2.1 · La tabella"
  },
  {
   "tipo": "tabella",
   "titolo": "La tabella dei pinguini",
   "righe": [
    [
     "specie",
     "isola",
     "lunghezza becco (mm)",
     "altezza becco (mm)",
     "lunghezza pinna (mm)",
     "massa (g)",
     "sesso"
    ],
    [
     "Adelia",
     "Torgersen",
     "39,1",
     "18,7",
     "181",
     "3750",
     "maschio"
    ],
    [
     "Adelia",
     "Torgersen",
     "39,5",
     "17,4",
     "186",
     "3800",
     "femmina"
    ],
    [
     "Adelia",
     "Torgersen",
     "40,3",
     "18,0",
     "195",
     "3250",
     "femmina"
    ],
    [
     "Antartico",
     "Dream",
     "51,3",
     "18,2",
     "197",
     "3750",
     "maschio"
    ],
    [
     "**344 righe in tutto**",
     "…",
     "…",
     "…",
     "…",
     "…",
     "…"
    ]
   ],
   "occhiello": "2.1 · La tabella"
  },
  {
   "tipo": "definizione",
   "titolo": "Dataset, esempio, caratteristica, etichetta",
   "frase": "Un **dataset** è una **raccolta di dati organizzata in una tabella**.",
   "parti": [
    [
     "list",
     "**Esempio** (osservazione): un singolo oggetto descritto dai dati, qui un pinguino"
    ],
    [
     "layers",
     "**Caratteristica** (*feature*): una proprietà misurata o osservata allo stesso modo su tutti gli esempi, qui la massa o l’isola"
    ],
    [
     "tag",
     "**Etichetta** (*label*): la colonna che il modello deve imparare a predire a partire dalle caratteristiche"
    ]
   ],
   "occhiello": "2.1 · La tabella"
  },
  {
   "tipo": "casi",
   "titolo": "Quale colonna è l’etichetta?",
   "casi": [
    {
     "testo": "vogliamo riconoscere la specie dalle misure: l’etichetta è la **specie**",
     "icona": "tag",
     "tono": "si",
     "etichetta": "Classificazione"
    },
    {
     "testo": "vogliamo stimare la massa dalla lunghezza della pinna: l’etichetta è la **massa**",
     "icona": "ruler",
     "tono": "si",
     "etichetta": "Regressione"
    }
   ],
   "occhiello": "2.1 · La scelta del problema",
   "aClic": true
  },
  {
   "tipo": "schema",
   "titolo": "Anatomia di un dataset",
   "sel": "#s-anatomia",
   "occhiello": "2.1 · La tabella"
  },
  {
   "tipo": "gettoni",
   "titolo": "Tabelle, indici e vettori",
   "gettoni": [],
   "perche": [
    [
     "grid-3x3",
     "X · una matrice",
     "una tabella di soli numeri con n righe e m colonne. **xᵢⱼ** è il numero nella riga i e nella colonna j: x₂₃ è la terza caratteristica del secondo esempio"
    ],
    [
     "list",
     "y · un vettore",
     "una lista ordinata di numeri. **yᵢ** è l’etichetta dell’esempio i"
    ],
    [
     "arrow-right",
     "Una riga di X",
     "è anch’essa un vettore: (39,1; 18,7; 181; 3750) è il primo pinguino"
    ]
   ],
   "occhiello": "2.1 · Matematica",
   "ruolo": "simboli"
  },
  {
   "tipo": "sezione",
   "num": "2.2",
   "titolo": "Tipi di dato",
   "sotto": "Su quali colonne si possono fare quali operazioni?",
   "icona": "shapes",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/LCD%20Pixels%20Macro.jpg?width=960",
    "tit": "",
    "alt": "I pixel di uno schermo, ingranditi"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Dato numerico e dato categorico",
   "frase": "Un dato è **numerico** quando è **un numero che esprime una quantità**, sul quale hanno senso le operazioni aritmetiche e il confronto.\n\nUn dato è **categorico** quando è **un valore scelto in un insieme finito di categorie**, che indicano una qualità e non una quantità.",
   "parti": [
    [
     "calculator",
     "La massa è numerica: se ne può calcolare la media"
    ],
    [
     "tag",
     "L’isola è categorica: «Biscoe più Dream» non ha senso"
    ]
   ],
   "occhiello": "2.2 · Tipi di dato"
  },
  {
   "tipo": "tabella",
   "titolo": "I quattro tipi di dato",
   "righe": [
    [
     "Tipo",
     "Che cos’è",
     "Esempio"
    ],
    [
     "**Numerico continuo**",
     "può assumere qualsiasi valore in un intervallo",
     "lunghezza del becco: 39,1 mm"
    ],
    [
     "**Numerico discreto**",
     "assume solo valori interi, frutto di un conteggio",
     "numero di uova nel nido"
    ],
    [
     "**Categorico nominale**",
     "categorie senza un ordine",
     "specie, isola"
    ],
    [
     "**Categorico ordinale**",
     "categorie con un ordine, ma senza distanze misurabili",
     "giudizio: basso, medio, alto"
    ]
   ],
   "occhiello": "2.2 · Tipi di dato"
  },
  {
   "tipo": "gettoni",
   "titolo": "Dati non strutturati",
   "gettoni": [],
   "perche": [
    [
     "images",
     "Immagine",
     "una griglia di *pixel*, e ogni pixel è un numero che dice quanto è chiaro: 8 × 8 pixel diventano una riga di **64 caratteristiche**"
    ],
    [
     "scroll-text",
     "Testo",
     "un commento su Facebook, una mail, una recensione: una colonna per ogni parola del vocabolario, con quante volte compare nel testo. «che bella giornata, bella davvero» ha 2 in «bella», 1 in «che», «giornata», «davvero» e 0 nelle altre: un testo diventa una riga di numeri"
    ],
    [
     "gauge",
     "Suono",
     "un microfono misura la pressione dell’aria e la trasforma in un numero, migliaia di volte al secondo (44 100 in un CD): un secondo diventa una riga di 44 100 numeri per canale"
    ]
   ],
   "occhiello": "2.2 · Prima vanno trasformati in numeri"
  },
  {
   "tipo": "anim",
   "titolo": "Un’immagine è una riga di numeri",
   "id": "f-cifra",
   "occhiello": "2.2 · Tipi di dato"
  },
  {
   "tipo": "sezione",
   "num": "2.3",
   "titolo": "Da dove arrivano i dati",
   "sotto": "Da dove arrivano i dati, e chi mette le etichette?",
   "icona": "database",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Researcher%20measuring%20heart%20rate%20in%20king%20penguins%20%28Aptenodytes%20patagonicus%29.jpg?width=960",
    "tit": "",
    "alt": "Un ricercatore che prende misure a un pinguino"
   }
  },
  {
   "tipo": "gettoni",
   "titolo": "Le quattro fonti dei dati",
   "gettoni": [],
   "perche": [
    [
     "gauge",
     "Misure e sensori",
     "i pinguini pesati e misurati a mano, la temperatura di una centralina, i battiti contati da uno smartwatch"
    ],
    [
     "box",
     "Archivi",
     "i dati che un’organizzazione raccoglie già per lavorare, come i pagamenti di una banca o le cartelle di un ospedale"
    ],
    [
     "refresh-cw",
     "Comportamento degli utenti",
     "ricerche, clic, acquisti, canzoni saltate dopo dieci secondi"
    ],
    [
     "database",
     "Dataset pubblici",
     "raccolte già pronte per studio e ricerca: i pinguini di Palmer sono una di queste"
    ]
   ],
   "occhiello": "2.3 · Le fonti"
  },
  {
   "tipo": "gettoni",
   "titolo": "Dove trovare dataset pubblici",
   "gettoni": [],
   "perche": [
    [
     "database",
     "UCI Machine Learning Repository",
     "archive.ics.uci.edu: l’archivio dell’università della California a Irvine, nato nel 1987; ci sono anche i pinguini di Palmer"
    ],
    [
     "trophy",
     "Kaggle",
     "kaggle.com: piattaforma di data science con migliaia di dataset caricati da utenti e organizzazioni"
    ],
    [
     "bot",
     "Hugging Face",
     "huggingface.co/datasets: dataset condivisi dalla comunità, molti di testi, immagini e audio"
    ],
    [
     "workflow",
     "OpenML",
     "openml.org: piattaforma aperta per condividere dataset ed esperimenti di machine learning"
    ],
    [
     "box",
     "dati.gov.it",
     "il portale nazionale dei dati aperti della pubblica amministrazione italiana"
    ]
   ],
   "occhiello": "2.3 · Dataset pubblici"
  },
  {
   "tipo": "casi",
   "titolo": "Raccogliere costa poco, etichettare molto",
   "casi": [
    {
     "testo": "costano poco: una fotocamera scatta migliaia di foto al giorno",
     "icona": "images",
     "tono": "si",
     "etichetta": "Le caratteristiche"
    },
    {
     "testo": "costa molto, perché di solito la può mettere solo una persona: un medico che scrive la diagnosi, un biologo che riconosce la specie",
     "icona": "tag",
     "tono": "no",
     "etichetta": "L’etichetta"
    }
   ],
   "occhiello": "2.3 · L’etichettatura (*labeling*)",
   "aClic": true
  },
  {
   "tipo": "tabella",
   "titolo": "Come si ottengono le etichette",
   "righe": [
    [
     "Chi etichetta",
     "Come",
     "Limite"
    ],
    [
     "**Un esperto**",
     "esamina ogni esempio",
     "lento e costoso"
    ],
    [
     "**Molte persone comuni**",
     "compiti semplici distribuiti a migliaia di persone",
     "etichette meno affidabili"
    ],
    [
     "**Gli utenti, usando un servizio**",
     "il pulsante «Segnala come spam» etichetta una mail",
     "si etichetta solo ciò che gli utenti notano"
    ]
   ],
   "occhiello": "2.3 · Le fonti"
  },
  {
   "tipo": "gettoni",
   "titolo": "Hai etichettato dati anche tu",
   "gettoni": [],
   "perche": [
    [
     "shield-check",
     "Il test",
     "quando un sito chiede di selezionare tutte le immagini con un semaforo, controlla che tu sia una persona e intanto **raccoglie etichette**: se molte persone scelgono gli stessi riquadri, quei riquadri ricevono l’etichetta «semaforo»"
    ],
    [
     "history",
     "reCAPTCHA",
     "nato nel 2007 all’università Carnegie Mellon e dal 2009 di Google"
    ],
    [
     "tag",
     "A che cosa servono le risposte",
     "prima a trascrivere le parole di libri e giornali digitalizzati (nella figura, la parola che il programma non legge), poi a etichettare immagini di strade"
    ]
   ],
   "occhiello": "2.3 · Esempio"
  },
  {
   "tipo": "foto",
   "titolo": "reCAPTCHA: due parole di una pagina scansionata",
   "foto": [
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/ReCAPTCHA_idea.jpg",
     "tit": "La prima parola è letta dal programma, la seconda no: quella la trascrive una persona",
     "alt": "Una pagina scansionata con due parole segnate"
    }
   ],
   "occhiello": "2.3 · Le fonti"
  },
  {
   "tipo": "sezione",
   "num": "2.4",
   "titolo": "Statistica descrittiva essenziale",
   "sotto": "Come si riassume una colonna di 344 valori in pochi numeri?",
   "icona": "gauge",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Balance%20scale%20IMGP9755.jpg?width=960",
    "tit": "",
    "alt": "Una bilancia a due piatti"
   }
  },
  {
   "tipo": "gettoni",
   "titolo": "La statistica descrittiva: tre domande",
   "gettoni": [],
   "perche": [
    [
     "scale",
     "Il centro",
     "dove sta il centro dei valori"
    ],
    [
     "gauge",
     "La dispersione",
     "quanto sono sparsi i valori"
    ],
    [
     "trending-up",
     "Il legame",
     "se due colonne sono legate"
    ]
   ],
   "occhiello": "2.4 · Pochi numeri per riassumere una colonna"
  },
  {
   "tipo": "anatomia",
   "titolo": "La media e il simbolo Σ",
   "codice": "μ = (1/n)·Σxᵢ",
   "parti": [
    [
     "μ",
     "μ · la media",
     "la media di n valori"
    ],
    [
     "(1/n)",
     "1/n",
     "uno diviso il numero dei valori"
    ],
    [
     "Σxᵢ",
     "Σ · «somma di tutti»",
     "si legge «somma degli x con i», cioè x₁ + x₂ + … + xₙ: Σ è la lettera greca sigma maiuscola"
    ]
   ],
   "occhiello": "2.4 · Matematica"
  },
  {
   "tipo": "domanda",
   "testo": "Dieci persone in una stanza guadagnano 1500 € al mese. Entra un miliardario che ne guadagna un milione. Lo stipendio tipico della stanza è cambiato?",
   "risposta": "No: dieci persone su undici guadagnano ancora 1500 €. La media però è salita a circa 92 000 €, una cifra che non descrive nessuno dei presenti. La mediana è rimasta 1500 €."
  },
  {
   "tipo": "definizione",
   "titolo": "Media e mediana",
   "frase": "La **media** è la somma dei valori divisa per il loro numero.\n\nLa **mediana** è il valore che sta a metà quando i valori sono messi in ordine.",
   "parti": [
    [
     "scale",
     "Un solo valore molto lontano dagli altri sposta la media ma non la mediana"
    ],
    [
     "arrow-right",
     "Quando i dati hanno valori estremi, il centro si descrive con la mediana"
    ]
   ],
   "occhiello": "2.4 · Statistica descrittiva"
  },
  {
   "tipo": "widget",
   "titolo": "Media e mediana",
   "w": "mediamediana",
   "occhiello": "2.4 · Statistica descrittiva"
  },
  {
   "tipo": "anatomia",
   "titolo": "Varianza e deviazione standard",
   "codice": "σ² = (1/n)·Σ(xᵢ − μ)²\nσ = √σ²",
   "parti": [
    [
     "Σ(xᵢ − μ)²",
     "la somma dei quadrati degli scarti",
     "ogni scarto (xᵢ − μ) è la distanza dalla media; il quadrato toglie il segno"
    ],
    [
     "(1/n)",
     "la media",
     "divisa per il numero dei valori: è la **varianza** σ², quanto i valori sono sparsi attorno alla media"
    ],
    [
     "√σ²",
     "la deviazione standard σ",
     "la radice quadrata della varianza: ha la stessa unità di misura dei dati"
    ]
   ],
   "occhiello": "2.4 · Statistica descrittiva"
  },
  {
   "tipo": "casi",
   "titolo": "Quanto sono sparsi i valori?",
   "casi": [
    {
     "testo": "media 6 · scarti −2, 0, +2 · quadrati 4, 0, 4<br>**σ² = 8/3 ≈ 2,67 · σ ≈ 1,63**",
     "icona": "scale",
     "tono": "si",
     "etichetta": "Voti 4, 6, 8"
    },
    {
     "testo": "nessuno scarto<br>**σ = 0**",
     "icona": "scale",
     "tono": "si",
     "etichetta": "Voti 6, 6, 6"
    },
    {
     "testo": "media 4202 g · **σ ≈ 800 g**: un pinguino «tipico» dista dalla media qualche centinaio di grammi",
     "icona": "bird",
     "tono": "si",
     "etichetta": "Massa dei pinguini"
    }
   ],
   "occhiello": "2.4 · Varianza e deviazione standard",
   "aClic": true
  },
  {
   "tipo": "definizione",
   "titolo": "Il coefficiente di correlazione",
   "frase": "Il **coefficiente di correlazione r** misura quanto i punti di due colonne si dispongono **lungo una retta**. Vale sempre **tra −1 e +1**.",
   "parti": [
    [
     "trending-up",
     "r vicino a +1: quando una colonna cresce, cresce anche l’altra"
    ],
    [
     "arrow-down",
     "r vicino a −1: quando una cresce, l’altra diminuisce"
    ],
    [
     "slash",
     "r vicino a 0: nessun legame lungo una retta"
    ],
    [
     "ruler",
     "Pinna e massa dei pinguini: **r = 0,87**"
    ]
   ],
   "occhiello": "2.4 · Statistica descrittiva"
  },
  {
   "tipo": "widget",
   "titolo": "Quanto vale r?",
   "w": "correlazione",
   "occhiello": "2.4 · Statistica descrittiva"
  },
  {
   "tipo": "errore",
   "no": "«Nei mesi in cui si vendono più gelati ci sono più annegamenti: i gelati fanno annegare.»",
   "si": "**La correlazione dice che due colonne variano insieme, non che una causa l’altra.** Qui entrambe dipendono da una terza cosa che nei dati non c’è: il caldo, che fa vendere gelati e porta le persone a fare il bagno."
  },
  {
   "tipo": "sezione",
   "num": "2.5",
   "titolo": "Qualità dei dati: che cosa può andare storto",
   "sotto": "Che cosa può andare storto nei dati, e che cosa succede al modello?",
   "icona": "filter",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Rotten%20Apple%2003.jpg?width=960",
    "tit": "",
    "alt": "Una mela marcia"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "*Garbage in, garbage out*",
   "frase": "***Garbage in, garbage out*** (spazzatura dentro, spazzatura fuori: **GIGO**) è **il principio per cui i risultati di un programma non possono essere migliori dei dati che riceve**.",
   "parti": [
    [
     "triangle-alert",
     "Un modello **impara tutto ciò che trova nei dati, difetti compresi**"
    ],
    [
     "wrench",
     "Un programma normale sbaglia la risposta a un dato sbagliato; un modello che impara da dati sbagliati **diventa sbagliato lui**, anche sui casi nuovi"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "Garbage in, garbage out",
   "sel": "#d-garbage",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "definizione",
   "titolo": "Qualità dei dati",
   "frase": "I dati sono di buona qualità quando sono **adatti allo scopo** per cui si usano, non quando sono perfetti: gli stessi dati possono andare bene per un problema e male per un altro.",
   "parti": [
    [
     "bird",
     "I pinguini di Palmer bastano per riconoscere le tre specie su quelle isole"
    ],
    [
     "slash",
     "Non bastano per studiare i pinguini di tutta l’Antartide"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "1 · Valori mancanti",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Esempio",
     "celle vuote: in un negozio online manca l’età di molti clienti, perché era facoltativa"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "se i vuoti si concentrano in un gruppo di righe, **i valori statistici sono alterati** e il modello **rischia di sbagliare proprio sui casi da cui non ha imparato**"
    ],
    [
     "search",
     "Come accorgersene",
     "si contano le celle vuote di ogni colonna e si guarda **se si concentrano in un gruppo di righe**"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "L’età che manca",
   "sel": "#s-mancanti",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "definizione",
   "titolo": "*Outlier*",
   "frase": "Un ***outlier*** (valore anomalo) è **un valore che si discosta dagli altri della stessa colonna molto più di quanto si discostino tra loro**.",
   "parti": [
    [
     "wrench",
     "Può essere un **errore**, di misura o di trascrizione: una persona alta 17 metri"
    ],
    [
     "database",
     "Può essere un **caso raro ma reale**: un pagamento da 20.000 € in mezzo a migliaia da 30 €"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "2 · *Outlier*",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Esempio",
     "un’età di 250 anni in un archivio di pazienti è un errore; un pagamento da 20.000 € in mezzo a migliaia da 30 € è un *outlier* **sensato**, raro ma reale"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "un solo valore **sposta media e deviazione standard**, cambia la scala dei grafici, tira verso di sé la retta del modello"
    ],
    [
     "search",
     "Come accorgersene",
     "**il minimo e il massimo** di ogni colonna; nel box plot, **i punti isolati oltre i baffi**"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "anim",
   "titolo": "Un outlier sbagliato e due veri",
   "id": "f-outlier",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "3 · Duplicati",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Esempio",
     "un ordine salvato due volte perché il cliente ha premuto due volte «Paga»"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "pesa più degli altri senza motivo; se una copia finisce tra i dati di prova, **il modello sembra più bravo di quanto è**"
    ],
    [
     "search",
     "Come accorgersene",
     "si contano **le righe identiche** e quelle con **lo stesso codice identificativo**"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "Un ordine salvato due volte",
   "sel": "#s-duplicati",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "4 · Incoerenze",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Formati diversi",
     "lo stesso dato scritto in modi diversi: «Milano», «milano» e «MI»; chili in mezzo ai grammi"
    ],
    [
     "history",
     "Valori che si contraddicono",
     "possibili da soli, impossibili insieme: nato nel 2009, iscritto nel 2004"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "il computer **vede tre città dove ce n’è una** e confronta numeri non confrontabili; se due valori si contraddicono, **almeno uno è sbagliato**"
    ],
    [
     "search",
     "Come accorgersene",
     "**i valori distinti** e le unità di misura; per le contraddizioni il **controllo di coerenza**"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "Formati diversi e valori che si contraddicono",
   "sel": "#s-incoerenze",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "5 · Dati sbilanciati",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Esempio",
     "su un milione di pagamenti con la carta, poche centinaia di frodi"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "**al modello conviene trascurare la categoria rara**, che spesso è proprio quella che interessa"
    ],
    [
     "search",
     "Come accorgersene",
     "si contano gli esempi di ogni categoria dell’etichetta: **diagramma a barre**"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "Un milione di pagamenti, trecento frodi",
   "sel": "#s-sbilanciati",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "6 · Rumore",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Esempio",
     "piccoli errori casuali: un termometro che sbaglia di mezzo grado, la foto di un cane etichettata «gatto»"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "**confonde il confine tra le categorie**: il modello impara anche gli errori"
    ],
    [
     "search",
     "Come accorgersene",
     "**esempi quasi uguali con etichette diverse**; punti molto sparsi attorno all’andamento"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "Gatti e cani, con e senza rumore",
   "sel": "#s-rumore",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "gettoni",
   "titolo": "7 · Bias di campionamento",
   "gettoni": [],
   "perche": [
    [
     "lightbulb",
     "Esempio",
     "malattie della pelle riconosciute con foto quasi solo di pelle chiara"
    ],
    [
     "triangle-alert",
     "Conseguenze",
     "il modello **sbaglia sui casi che non ha visto**, e le prove non se ne accorgono: vengono dalla stessa raccolta"
    ],
    [
     "search",
     "Come accorgersene",
     "nella tabella non si vede: **riguarda i dati che mancano**. Ci si chiede come sono stati raccolti gli esempi"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "schema",
   "titolo": "Chi c’è nelle foto",
   "sel": "#s-bias",
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "domanda",
   "testo": "Un sondaggio ha milioni di risposte, un altro poche decine di migliaia. Quale dei due è più affidabile?",
   "risposta": "Non si può dire dal numero: dipende da come sono stati scelti i rispondenti, non da quanti sono. Milioni di risposte di persone scelte male sbagliano più di poche migliaia di persone scelte bene: è successo nel 1936."
  },
  {
   "tipo": "gettoni",
   "titolo": "Il sondaggio del Literary Digest",
   "gettoni": [],
   "perche": [
    [
     "1936",
     "Roosevelt contro Landon",
     "il *Literary Digest*, che dal 1916 aveva sempre indovinato, spedisce dieci milioni di schede e ne riceve circa 2,4 milioni"
    ],
    [
     "users",
     "A chi",
     "abbonati alla rivista, elenchi del telefono, registri delle automobili: in piena Grande Depressione, persone più ricche della media"
    ],
    [
     "trending-up",
     "La previsione",
     "**vince Landon, con il 57% dei voti**"
    ]
   ],
   "foto": {
    "src": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4FIujitOTlEj_DYBobb1LXZysRAoCgOiwWIhFCVqAGZiSS8_8rhL3loKXIPXQKRnbufpqMs0FlhEOWyJ7BxgPf0Wx0icd3P2tQgnmLPNIhd5pL_KCgIU0KUeUb6RjPHaJDkmXn4sjtkTv/s1600/literary_digest.jpg",
    "tit": "Il Literary Digest dopo le elezioni",
    "alt": "Il Literary Digest dopo le elezioni"
   },
   "occhiello": "2.5 · Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "George Gallup",
   "gettoni": [],
   "perche": [
    [
     "1901–1984",
     "Il campione",
     "circa 50 000 persone, scelte in modo che il campione somigliasse agli elettori"
    ],
    [
     "shield-check",
     "La previsione",
     "vince Roosevelt"
    ],
    [
     "scale",
     "Il risultato",
     "Roosevelt vince con circa il 61%, in 46 stati su 48: **milioni di risposte da un campione sbagliato valevano meno di cinquantamila da un campione scelto bene**"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/George_Gallup_1961_%2801%29.jpg",
    "tit": "George Gallup",
    "alt": "George Gallup"
   },
   "occhiello": "2.5 · Nella storia"
  },
  {
   "tipo": "definizione",
   "titolo": "Bias di campionamento",
   "frase": "Il **bias di campionamento** è **l’errore sistematico che nasce quando gli esempi raccolti non rappresentano l’insieme dei casi** a cui il modello sarà applicato, perché alcuni tipi di casi avevano meno probabilità di entrare nella raccolta.",
   "parti": [
    [
     "database",
     "Più esempi compensano il rumore, che è casuale, **non il bias**: resta identico con mille esempi o con un milione, come mostrano i 2,4 milioni di risposte del *Literary Digest*"
    ]
   ],
   "occhiello": "2.5 · Qualità dei dati"
  },
  {
   "tipo": "sezione",
   "num": "2.6",
   "titolo": "Esplorare il dataset",
   "sotto": "Come si trovano i problemi in una tabella di migliaia di righe?",
   "icona": "scan-face",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Magnifying%20glass%20%282026%29.jpg?width=960",
    "tit": "",
    "alt": "Una lente d’ingrandimento su un righello"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Analisi esplorativa dei dati",
   "frase": "L’**analisi esplorativa dei dati** (*exploratory data analysis*, **EDA**) è **la fase di un progetto in cui si esaminano i dati con riassunti numerici e grafici, prima di costruire un modello**, per stabilire **se sono adatti allo scopo** e **che cosa suggeriscono**.",
   "parti": [
    [
     "filter",
     "Saltarla è un errore: **un problema non visto nei dati diventa un problema del modello**"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "schema",
   "titolo": "Le sei fasi dell’esplorazione",
   "sel": "#d-esplorare",
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "1 · Contesto, domanda e struttura",
   "gettoni": [],
   "perche": [
    [
     "database",
     "Da dove vengono i dati",
     "chi li ha raccolti, come e quando; che cosa rappresentano righe e colonne (le **variabili**)"
    ],
    [
     "tag",
     "L’obiettivo",
     "che cosa dovrà prevedere il modello: la **variabile *target***, cioè l’etichetta. Pinguini: la specie o la massa"
    ],
    [
     "ruler",
     "Dimensioni e tipi",
     "quanti esempi e colonne; variabili numeriche, categoriche, date e testo (2.2)"
    ],
    [
     "triangle-alert",
     "I primi intoppi",
     "un numero letto come testo, una data letta come parola, una categoria scritta con numeri"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "2 · Controllo della qualità dei dati",
   "gettoni": [],
   "perche": [
    [
     "search",
     "Si contano",
     "le celle vuote di ogni colonna e le righe identiche"
    ],
    [
     "ruler",
     "Minimo e massimo",
     "**un valore impossibile si vede in una riga**"
    ],
    [
     "list",
     "Valori distinti",
     "la stessa categoria scritta in due modi"
    ],
    [
     "shield-check",
     "Controllo di coerenza",
     "massa positiva, data non nel futuro, categoria nell’elenco, sempre la stessa unità"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "casi",
   "titolo": "3 · Analisi univariata",
   "casi": [
    {
     "testo": "per una colonna categorica: una barra per categoria. Si vedono le categorie scritte in due modi e quelle con pochi esempi",
     "icona": "layers",
     "tono": "si",
     "etichetta": "Diagramma a barre"
    },
    {
     "testo": "per una colonna numerica: fasce uguali di valori, una barra alta quanto gli esempi della fascia",
     "icona": "layers",
     "tono": "si",
     "etichetta": "Istogramma"
    },
    {
     "testo": "media 201 mm, ma **due gobbe**, attorno a 190 e a 215 mm: **ci sono due gruppi, e la media cade nel vuoto tra i due**",
     "icona": "bird",
     "tono": "forse",
     "etichetta": "La pinna dei pinguini"
    }
   ],
   "aClic": true,
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "definizione",
   "titolo": "Quartili e scarto interquartile",
   "frase": "I **quartili** dividono i valori messi in ordine in **quattro parti con lo stesso numero di valori**: sotto Q₁ sta un quarto dei valori, sotto la mediana la metà, sotto Q₃ i tre quarti.\n\nLo **scarto interquartile** è **Q₃ − Q₁**: l’ampiezza della fascia che contiene la metà centrale dei valori.",
   "parti": [
    [
     "scale",
     "Massa dei pinguini: Q₁ = 3550 g, mediana 4050 g, Q₃ = 4750 g"
    ],
    [
     "ruler",
     "Scarto interquartile: 4750 − 3550 = 1200 g"
    ]
   ],
   "occhiello": "2.6 · Matematica"
  },
  {
   "tipo": "schema",
   "titolo": "Come si legge un box plot",
   "sel": "#s-boxplot",
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "John Tukey e l’analisi esplorativa",
   "gettoni": [],
   "perche": [
    [
     "1915–2000",
     "John Tukey",
     "matematico statunitense, all’università di Princeton e ai Bell Labs: il box plot è un’idea sua"
    ],
    [
     "1977",
     "*Exploratory Data Analysis*",
     "il libro che dà il nome a questa fase: **i dati prima si esplorano, poi si usano per confermare un’ipotesi**"
    ],
    [
     "1947",
     "La parola *bit*",
     "la cifra binaria: il nome è suo"
    ]
   ],
   "foto": {
    "src": "https://www.amphilsoc.org/sites/default/files/2019-07/03.04.98.00.Photograph%20of%20John%20Tukey%2C%20Elizabeth%20Menzies%2C%20c.%201960_0.jpg",
    "tit": "John Tukey",
    "alt": "John Tukey"
   },
   "occhiello": "2.6 · Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "4 · Analisi bivariata e multivariata",
   "gettoni": [],
   "perche": [
    [
     "trending-up",
     "Dispersione e correlazione",
     "le coppie di variabili, come la nuvola di punti del 2.4"
    ],
    [
     "tag",
     "Con il *target*",
     "ogni variabile insieme al *target*: così si capisce quali potranno servire al modello"
    ],
    [
     "layers",
     "Confronto tra gruppi",
     "per esempio i box plot della massa affiancati, uno per specie"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "Un riassunto non basta",
   "gettoni": [],
   "perche": [
    [
     "1973",
     "Quattro dataset",
     "lo statistico inglese Francis Anscombe costruisce quattro piccoli dataset di undici punti ciascuno"
    ],
    [
     "scale",
     "Gli stessi numeri",
     "tutti e quattro hanno **la stessa media, la stessa varianza e la stessa correlazione** (r = 0,82)"
    ],
    [
     "scan-face",
     "Quattro figure diverse",
     "disegnati non si somigliano: un grafico va fatto sempre, prima di qualsiasi calcolo"
    ]
   ],
   "occhiello": "2.6 · Il quartetto di Anscombe"
  },
  {
   "tipo": "schema",
   "titolo": "Stessi numeri, quattro storie",
   "sel": "#s-anscombe",
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "anim",
   "titolo": "Il becco dei pinguini: un colore cambia tutto",
   "id": "f-becco",
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "errore",
   "no": "«Tra queste due colonne r vale 0: non c’è nessun legame.»",
   "si": "**r misura solo quanto i punti stanno lungo una retta.** Il consumo di un’auto è alto a passo d’uomo, minimo attorno ai 70–90 km/h e di nuovo alto in autostrada: i punti formano una U, r è quasi zero, eppure il consumo dipende moltissimo dalla velocità. Per questo, accanto a r, si guarda sempre il grafico."
  },
  {
   "tipo": "gettoni",
   "titolo": "5 · Prime decisioni sulla preparazione",
   "gettoni": [],
   "perche": [
    [
     "wrench",
     "Mancanti e *outlier*",
     "come gestirli: i rimedi sono nel 2.7"
    ],
    [
     "filter",
     "Le variabili",
     "quali tenere, quali codificare, scalare o creare: l’età di una casa dall’anno di costruzione"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "definizione",
   "titolo": "*Data leakage*",
   "frase": "Il ***data leakage*** (fuga di dati) è **l’ingresso, nei dati da cui il modello impara, di un’informazione che non sarà disponibile quando il modello verrà usato davvero**.",
   "parti": [
    [
     "tag",
     "Una colonna che contiene la risposta: «farmaco prescritto» per prevedere una malattia"
    ],
    [
     "scale",
     "La mediana per riempire i vuoti calcolata anche sugli esempi di prova"
    ],
    [
     "triangle-alert",
     "**Benissimo nelle prove, male quando viene usato**"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "6 · Sintesi",
   "gettoni": [],
   "perche": [
    [
     "list",
     "Per iscritto",
     "osservazioni, ipotesi e scelte fatte, ognuna con il suo perché: da qui parte la costruzione del modello"
    ],
    [
     "bird",
     "Pinguini",
     "due pinguini senza misure da togliere; il sesso manca in undici righe; la pinna separa i papua; massa e pinna sulla stessa scala"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "I dati sono a posto? (1)",
   "gettoni": [],
   "perche": [
    [
     "grid-3x3",
     "1 · Le colonne sono del tipo giusto?",
     "nelle prime righe: numeri scritti come testo, categorie scritte come numeri"
    ],
    [
     "scan-face",
     "2 · Mancano valori?",
     "le celle vuote di ogni colonna: molti vuoti, o vuoti concentrati in un gruppo"
    ],
    [
     "ruler",
     "3 · Ci sono valori anomali?",
     "minimo, massimo e box plot: valori impossibili, punti oltre i baffi"
    ],
    [
     "layers",
     "4 · Ci sono righe ripetute?",
     "si contano le righe identiche"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "gettoni",
   "titolo": "I dati sono a posto? (2)",
   "gettoni": [],
   "perche": [
    [
     "list",
     "5 · Ogni dato è scritto sempre allo stesso modo?",
     "i valori distinti delle colonne categoriche e il controllo di coerenza"
    ],
    [
     "scale",
     "6 · Le categorie dell’etichetta sono equilibrate?",
     "il diagramma a barre dell’etichetta"
    ],
    [
     "trending-up",
     "7 · Le misure sono precise?",
     "dispersione tra caratteristica ed etichetta: esempi quasi uguali con etichette diverse"
    ],
    [
     "users",
     "8 · Gli esempi somigliano ai casi su cui userò il modello?",
     "esempi contati per luogo, periodo e gruppo, confrontati con ciò che si sa"
    ]
   ],
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "errore",
   "no": "«Nella tabella non c’è nessuna cella vuota: i dati sono a posto.»",
   "si": "**I valori mancanti sono solo una delle otto domande.** Una tabella completa può avere righe ripetute, un pinguino da 37 chili, la stessa isola scritta in due modi o esempi presi da una sola isola: nessuno di questi problemi lascia una cella vuota."
  },
  {
   "tipo": "widget",
   "titolo": "Trova i problemi",
   "w": "trovaproblemi",
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "casi",
   "titolo": "Che cosa suggeriscono i dati",
   "casi": [
    {
     "testo": "dall’istogramma della pinna: la pinna aiuta a distinguere le specie; dal diagramma pinna–massa: aiuta a stimare la massa",
     "icona": "scan-face",
     "tono": "si",
     "etichetta": "Un’ipotesi"
    },
    {
     "testo": "il paradosso di Simpson mostra quanto un legame visto su tutti i dati possa ingannare: l’ipotesi si verifica dopo, con un modello e con dati mai visti",
     "icona": "filter",
     "tono": "forse",
     "etichetta": "Non una prova"
    }
   ],
   "aClic": true,
   "occhiello": "2.6 · Esplorare il dataset"
  },
  {
   "tipo": "sezione",
   "num": "2.7",
   "titolo": "Sistemare i problemi dei dati",
   "sotto": "Come si sistema un problema dei dati, e come si sa che il rimedio ha funzionato?",
   "icona": "wrench",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sieve%28flour%20sifter%29.jpg?width=960",
    "tit": "",
    "alt": "Un setaccio"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Preparazione dei dati",
   "frase": "La **preparazione dei dati** (*preprocessing*) trasforma la tabella raccolta in una tabella che l’algoritmo può usare.\n\n**Il rimedio giusto dipende dalla causa del problema, non solo da come si presenta.**",
   "parti": [
    [
     "history",
     "Una cella vuota perché lo strumento si è guastato per un giorno…"
    ],
    [
     "database",
     "…e una perché delle case più vecchie nessuno conosce l’anno: sembrano uguali, chiedono rimedi diversi"
    ]
   ],
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "casi",
   "titolo": "Due problemi che non si sistemano sulla tabella",
   "casi": [
    {
     "testo": "si riduce solo con misure più accurate",
     "icona": "ruler",
     "tono": "forse",
     "etichetta": "Rumore"
    },
    {
     "testo": "si corregge solo raccogliendo esempi dei casi che mancano",
     "icona": "filter",
     "tono": "forse",
     "etichetta": "Bias di campionamento"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "domanda",
   "testo": "Nella tabella delle case il 40% delle età è vuoto. Eliminiamo le righe incomplete?",
   "risposta": "No. Si butterebbero quattro case su dieci; e se le età mancano soprattutto nelle case vecchie, quelle che restano non rappresentano più tutte le case: un problema di valori mancanti diventerebbe un bias di campionamento. Meglio riempire le celle vuote e segnare, in una colonna nuova, dove il valore mancava."
  },
  {
   "tipo": "casi",
   "titolo": "1 · Valori mancanti: tre strade",
   "casi": [
    {
     "testo": "le righe incomplete. Nei pinguini va bene, perché sono poche: i completi sono 333 su 344",
     "icona": "filter",
     "tono": "no",
     "etichetta": "Eliminare le righe"
    },
    {
     "testo": "quando nella colonna manca quasi tutto",
     "icona": "slash",
     "tono": "no",
     "etichetta": "Eliminare la colonna"
    },
    {
     "testo": "riempire la cella vuota con un valore plausibile: la **mediana** per un dato numerico, la categoria più frequente per un dato categorico",
     "icona": "wand",
     "tono": "si",
     "etichetta": "Imputare"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "schema",
   "titolo": "Valori mancanti: che cosa fare?",
   "sel": "#d-mancanti",
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "casi",
   "titolo": "2 · Duplicati",
   "casi": [
    {
     "testo": "solo **quando due righe sono identiche in tutto, compreso il codice che identifica l’esempio**",
     "icona": "layers",
     "tono": "si",
     "etichetta": "Eliminare le copie"
    },
    {
     "testo": "due pinguini diversi possono avere per caso le stesse misure: togliendone uno si perde un esempio vero",
     "icona": "bird",
     "tono": "forse",
     "etichetta": "Il rischio"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "casi",
   "titolo": "3 · *Outlier*: correggere, eliminare o tenere",
   "casi": [
    {
     "testo": "se è un errore e si conosce il valore giusto: 37 500 g era 3750 g",
     "icona": "wrench",
     "tono": "si",
     "etichetta": "Correggere"
    },
    {
     "testo": "se è un errore che non si può correggere",
     "icona": "slash",
     "tono": "no",
     "etichetta": "Eliminare"
    },
    {
     "testo": "se è un caso vero: il modello deve impararlo",
     "icona": "shield-check",
     "tono": "si",
     "etichetta": "Tenere"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "errore",
   "no": "«Gli *outlier* vanno sempre tolti: rovinano il modello.»",
   "si": "**Un *outlier* si toglie o si corregge solo se è un errore.** Se è un caso vero va tenuto: tra i pagamenti di una banca le frodi sono proprio i valori anomali, e un modello addestrato senza di loro non imparerebbe mai a riconoscerle."
  },
  {
   "tipo": "casi",
   "titolo": "4 · Incoerenze",
   "casi": [
    {
     "testo": "un solo modo di scrivere ogni categoria, una sola unità: «Adelia», «adelia» e «ADELIA» diventano una specie, i chili tornano grammi",
     "icona": "list",
     "tono": "si",
     "etichetta": "Uniformare"
    },
    {
     "testo": "**unire categorie diverse è un errore nuovo**: prima di unirle bisogna essere sicuri che siano la stessa",
     "icona": "scan-face",
     "tono": "forse",
     "etichetta": "Il rischio"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "casi",
   "titolo": "5 · Dati sbilanciati",
   "casi": [
    {
     "testo": "si **ripetono esempi della categoria rara**. Rischio: il modello impara a memoria quei pochi esempi",
     "icona": "layers",
     "tono": "si",
     "etichetta": "Sovracampionamento"
    },
    {
     "testo": "si **tolgono esempi della categoria frequente**. Rischio: si perde informazione",
     "icona": "filter",
     "tono": "si",
     "etichetta": "Sottocampionamento"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "anim",
   "titolo": "Perché serve riscalare",
   "id": "f-scala",
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "definizione",
   "titolo": "*Scaling*",
   "frase": "Lo ***scaling*** **riporta tutte le colonne numeriche su una scala comune**: in una distanza, altrimenti, la colonna con i numeri più grandi pesa di più solo perché i suoi numeri sono più grandi.",
   "parti": [
    [
     "ruler",
     "Massa dei pinguini da 2700 a 6300 g, pinna da 172 a 231 mm"
    ],
    [
     "scale",
     "Si fa in due modi: normalizzazione e standardizzazione"
    ]
   ],
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "casi",
   "titolo": "Le due formule dello scaling",
   "casi": [
    {
     "testo": "**x′ = (x − min) / (max − min)**<br>porta ogni valore tra 0 e 1<br>pinna 181 mm: (181 − 172) / (231 − 172) = 9/59 ≈ **0,15**",
     "icona": "ruler",
     "tono": "si",
     "etichetta": "Normalizzazione (*min-max*)"
    },
    {
     "testo": "**z = (x − μ) / σ**<br>a quante deviazioni standard dalla media sta il valore: media 0, deviazione standard 1<br>massa 3750 g: (3750 − 4202) / 800 ≈ **−0,56**",
     "icona": "gauge",
     "tono": "si",
     "etichetta": "Standardizzazione"
    }
   ],
   "occhiello": "2.7 · Matematica",
   "aClic": true
  },
  {
   "tipo": "casi",
   "titolo": "Quale scegliere?",
   "casi": [
    {
     "testo": "dipende dal minimo e dal massimo: **un solo *outlier* schiaccia tutti gli altri valori vicino a 0**. Per questo gli *outlier* si sistemano prima dello scaling",
     "icona": "ruler",
     "tono": "no",
     "etichetta": "Normalizzazione"
    },
    {
     "testo": "ne risente meno ed è la scelta più comune",
     "icona": "gauge",
     "tono": "si",
     "etichetta": "Standardizzazione"
    }
   ],
   "aClic": true,
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "domanda",
   "testo": "Nella tabella delle case la città si codifica così: Milano = 1, Roma = 2, Napoli = 3. Va bene?",
   "risposta": "No: così si inventano un ordine e una distanza che non esistono. Per l’algoritmo Napoli vale «il triplo» di Milano, e Roma sta «a metà» tra le altre due."
  },
  {
   "tipo": "definizione",
   "titolo": "Codifica *one-hot*",
   "frase": "La codifica ***one-hot*** trasforma una categoria nominale in **una colonna nuova per ogni categoria**, con **1** nella colonna della categoria giusta e **0** nelle altre.",
   "parti": [
    [
     "tag",
     "Per una categoria **ordinale** (basso, medio, alto) i numeri 1, 2, 3 vanno bene, perché l’ordine esiste davvero"
    ],
    [
     "layers",
     "Il costo: **con molte categorie nascono molte colonne nuove**"
    ]
   ],
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "schema",
   "titolo": "La codifica one-hot",
   "sel": "#s-onehot",
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "gettoni",
   "titolo": "8 · Caratteristiche inutili",
   "gettoni": [],
   "perche": [
    [
     "tag",
     "Identificativi",
     "il numero della riga, il codice di un cliente: diversi per ogni esempio, non dicono niente sui casi nuovi"
    ],
    [
     "slash",
     "Un solo valore",
     "una colonna con lo stesso valore in tutte le righe non distingue nessun esempio"
    ],
    [
     "layers",
     "Copie",
     "la massa in grammi e la stessa massa in chili"
    ],
    [
     "scan-face",
     "Il rischio",
     "togliere una colonna che sembrava inutile e invece serviva"
    ]
   ],
   "occhiello": "2.7 · Sistemare i problemi"
  },
  {
   "tipo": "flusso",
   "titolo": "Esplorare, sistemare, esplorare di nuovo",
   "blocchi": [
    {
     "titolo": "Esplorare",
     "testo": "si trovano i problemi",
     "icona": "scan-face"
    },
    {
     "titolo": "Sistemare",
     "testo": "si applica il rimedio",
     "icona": "wrench"
    },
    {
     "titolo": "Esplorare di nuovo",
     "testo": "ha funzionato? ci sono problemi nuovi?",
     "icona": "refresh-cw",
     "tono": "fine"
    }
   ],
   "frecce": [
    "scegliere il rimedio",
    "ricontrollare"
   ],
   "sotto": [
    "Imputare la mediana a molte celle crea un picco nell’istogramma",
    "Togliere righe può sbilanciare le categorie"
   ],
   "occhiello": "2.7 · Sistemare i problemi"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
