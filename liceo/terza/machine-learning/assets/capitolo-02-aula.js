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
   "titolo": "L’analisi esplorativa dei dati",
   "gettoni": [],
   "perche": [
    [
     "grid-3x3",
     "Che cosa c’è",
     "quanti esempi e quali caratteristiche, di che tipo sono"
    ],
    [
     "filter",
     "Che cosa non va",
     "quali valori mancano o sembrano sbagliati"
    ],
    [
     "layers",
     "Come sono fatti",
     "come sono distribuiti i valori di ogni colonna"
    ],
    [
     "trending-up",
     "Come si legano",
     "quali colonne sono legate tra loro"
    ]
   ],
   "occhiello": "2.4 · Prima di addestrare, si esplora (EDA)"
  },
  {
   "tipo": "casi",
   "titolo": "Perché non si salta",
   "casi": [
    {
     "testo": "un difetto non visto nei dati diventa un difetto del modello (2.6)",
     "icona": "filter",
     "tono": "no",
     "etichetta": "Senza esplorare"
    },
    {
     "testo": "ciò che si scopre guida la preparazione dei dati (2.7) e la scelta dell’algoritmo",
     "icona": "scan-face",
     "tono": "si",
     "etichetta": "Esplorando"
    }
   ],
   "occhiello": "2.4 · Analisi esplorativa",
   "aClic": true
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
   "titolo": "Guardare i dati",
   "sotto": "Perché i dati si guardano prima di calcolare?",
   "icona": "scan-face",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Anscombe%27s%20quartet%203.svg?width=960",
    "tit": "",
    "alt": "I quattro grafici del quartetto di Anscombe"
   }
  },
  {
   "tipo": "gettoni",
   "titolo": "Il quartetto di Anscombe",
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
   "occhiello": "2.5 · Nella storia"
  },
  {
   "tipo": "schema",
   "titolo": "Stessi numeri, quattro storie",
   "sel": "#s-anscombe",
   "occhiello": "2.5 · Guardare i dati"
  },
  {
   "tipo": "casi",
   "titolo": "L’istogramma",
   "casi": [
    {
     "testo": "si divide l’intervallo dei valori in fasce uguali; per ogni fascia, una barra alta quanto il numero di esempi che vi cadono",
     "icona": "layers",
     "tono": "si",
     "etichetta": "Come si disegna"
    },
    {
     "testo": "media 201 mm, ma **due gobbe**, attorno a 190 e a 215 mm: **ci sono due gruppi, e la media cade nel vuoto tra i due**",
     "icona": "bird",
     "tono": "forse",
     "etichetta": "La pinna dei pinguini"
    }
   ],
   "occhiello": "2.5 · Come si distribuisce una colonna",
   "aClic": true
  },
  {
   "tipo": "anim",
   "titolo": "Il becco dei pinguini: un colore cambia tutto",
   "id": "f-becco",
   "occhiello": "2.5 · Guardare i dati"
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
   "occhiello": "2.5 · Matematica"
  },
  {
   "tipo": "schema",
   "titolo": "Come si legge un box plot",
   "sel": "#s-boxplot",
   "occhiello": "2.5 · Guardare i dati"
  },
  {
   "tipo": "sezione",
   "num": "2.6",
   "titolo": "Qualità dei dati",
   "sotto": "Che cosa succede al modello se i dati hanno dei difetti?",
   "icona": "filter",
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Abraham_Wald.jpg",
    "tit": "Abraham Wald",
    "alt": "Abraham Wald"
   }
  },
  {
   "tipo": "tabella",
   "titolo": "Garbage in, garbage out: i sei difetti",
   "righe": [
    [
     "Difetto",
     "Che cos’è",
     "Nei pinguini"
    ],
    [
     "**Valori mancanti**",
     "celle vuote",
     "di 2 pinguini mancano tutte le misure, di altri 9 solo il sesso"
    ],
    [
     "**Rumore**",
     "piccoli errori casuali nelle misure o nelle etichette",
     "il calibro letto con mezzo millimetro di errore"
    ],
    [
     "***Outlier***",
     "valori molto lontani da tutti gli altri",
     "una massa digitata 37 500 g invece di 3750 g"
    ],
    [
     "**Duplicati**",
     "lo stesso esempio registrato più volte",
     "un pinguino inserito due volte"
    ],
    [
     "**Dati sbilanciati**",
     "una categoria dell’etichetta ha molti meno esempi delle altre",
     "68 antartici contro 152 di Adelia"
    ],
    [
     "**Bias di campionamento**",
     "gli esempi raccolti non rappresentano i casi su cui il modello sarà usato",
     "solo tre isole, solo adulti, solo tre anni"
    ]
   ],
   "occhiello": "2.6 · Qualità dei dati"
  },
  {
   "tipo": "definizione",
   "titolo": "*Outlier*",
   "frase": "Un ***outlier*** (valore anomalo) è **un valore che si discosta dagli altri della stessa colonna molto più di quanto si discostino tra loro**.",
   "parti": [
    [
     "wrench",
     "Può essere un **errore**, di misura o di trascrizione: un pinguino da 37 chili va corretto"
    ],
    [
     "database",
     "Può essere un **caso raro ma reale**: un pagamento da 20 000 € tra migliaia da 30 € è vero, e forse è proprio la frode che si cerca"
    ]
   ],
   "occhiello": "2.6 · Qualità dei dati"
  },
  {
   "tipo": "anim",
   "titolo": "Sei difetti, sei danni",
   "id": "f-difetti",
   "occhiello": "2.6 · Qualità dei dati"
  },
  {
   "tipo": "domanda",
   "testo": "1943. Gli aerei che rientrano dalle missioni hanno i fori dei proiettili soprattutto su ali e coda, quasi mai sui motori. Avete poca corazza: dove la mettete?",
   "risposta": "Sui motori. Gli aerei esaminati sono solo quelli tornati: i fori su ali e coda mostrano dove un aereo può essere colpito e rientrare lo stesso. Quelli colpiti ai motori non sono tornati, quindi nei dati non ci sono."
  },
  {
   "tipo": "gettoni",
   "titolo": "Abraham Wald e gli aerei che non tornano",
   "gettoni": [],
   "perche": [
    [
     "1943",
     "Il problema",
     "il matematico Abraham Wald (1902–1950) lavora per lo *Statistical Research Group* della Columbia University, a New York"
    ],
    [
     "shield-check",
     "I militari",
     "volevano rinforzare le zone più colpite"
    ],
    [
     "scan-face",
     "Wald",
     "fece notare che **il campione conteneva solo i sopravvissuti**: è il *bias del sopravvissuto*"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Abraham_Wald.jpg",
    "tit": "Abraham Wald",
    "alt": "Abraham Wald"
   },
   "occhiello": "2.6 · Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "I fori sugli aerei rientrati",
   "gettoni": [],
   "perche": [
    [
     "bot",
     "I punti rossi",
     "sono i fori sugli aerei tornati alla base"
    ],
    [
     "slash",
     "Le zone senza punti",
     "motori e cabina: i colpi lì non lasciavano tornare"
    ],
    [
     "wand",
     "Una ricostruzione",
     "il disegno non mostra i dati originali"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Survivorship-bias.svg",
    "tit": "I fori sugli aerei rientrati",
    "alt": "I fori sugli aerei rientrati"
   },
   "occhiello": "2.6 · Nella storia"
  },
  {
   "tipo": "definizione",
   "titolo": "Bias di campionamento",
   "frase": "Il **bias di campionamento** è **l’errore sistematico che nasce quando gli esempi raccolti non rappresentano l’insieme dei casi** a cui il modello sarà applicato, perché alcuni tipi di casi avevano meno probabilità di entrare nella raccolta.",
   "parti": [
    [
     "database",
     "Il modello impara bene il mondo che ha visto, ma quel mondo è solo una parte di quello vero"
    ]
   ],
   "occhiello": "2.6 · Qualità dei dati"
  },
  {
   "tipo": "errore",
   "no": "«Più dati ho, meglio è: anche se sono sporchi, il numero compensa.»",
   "si": "Il numero compensa solo il rumore, che è casuale e in media si annulla. **Un bias di campionamento resta identico con cento esempi o con un milione**: esaminare diecimila aerei rientrati invece di cento non fa comparire quelli abbattuti."
  },
  {
   "tipo": "sezione",
   "num": "2.7",
   "titolo": "Preparazione",
   "sotto": "Come si prepara la tabella perché l’algoritmo la possa usare?",
   "icona": "wrench",
   "foto": {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sieve%28flour%20sifter%29.jpg?width=960",
    "tit": "",
    "alt": "Un setaccio"
   }
  },
  {
   "tipo": "flusso",
   "titolo": "I tre passi della preparazione",
   "blocchi": [
    {
     "titolo": "Pulire",
     "testo": "si eliminano i duplicati, si correggono gli *outlier* che sono errori, si gestiscono i valori mancanti",
     "icona": "filter"
    },
    {
     "titolo": "Scalare",
     "testo": "si portano i numeri delle colonne sulla stessa scala",
     "icona": "ruler"
    },
    {
     "titolo": "Codificare",
     "testo": "si trasformano le categorie in numeri",
     "icona": "tag"
    }
   ],
   "occhiello": "2.7 · La preparazione (*preprocessing*)"
  },
  {
   "tipo": "casi",
   "titolo": "Valori mancanti: due strade",
   "casi": [
    {
     "testo": "le righe incomplete: è semplice, ma si perdono esempi (i pinguini completi sono 333 su 344)",
     "icona": "filter",
     "tono": "no",
     "etichetta": "Eliminare"
    },
    {
     "testo": "riempire la cella vuota con un valore plausibile: la **mediana** della colonna per un dato numerico, la categoria più frequente per un dato categorico",
     "icona": "wand",
     "tono": "si",
     "etichetta": "Imputare"
    }
   ],
   "occhiello": "2.7 · Pulizia",
   "aClic": true
  },
  {
   "tipo": "anim",
   "titolo": "Chi è il vicino più simile?",
   "id": "f-scala",
   "occhiello": "2.7 · Preparazione"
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
   "occhiello": "2.7 · Preparazione"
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
     "testo": "dipende dal minimo e dal massimo: **un solo *outlier* schiaccia tutti gli altri valori vicino a 0**",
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
   "occhiello": "2.7 · Scaling",
   "aClic": true
  },
  {
   "tipo": "errore",
   "no": "«Codifico le isole con un numero: Biscoe = 1, Dream = 2, Torgersen = 3.»",
   "si": "Così si **inventa un ordine e una distanza che non esistono**: per l’algoritmo Torgersen diventa «il triplo» di Biscoe, e Dream sta «a metà» tra le altre due."
  },
  {
   "tipo": "definizione",
   "titolo": "Codifica *one-hot*",
   "frase": "La codifica ***one-hot*** trasforma una categoria nominale in **una colonna nuova per ogni categoria**, con **1** nella colonna della categoria giusta e **0** nelle altre.",
   "parti": [
    [
     "tag",
     "Per una categoria **ordinale** (basso, medio, alto) i numeri 1, 2, 3 vanno bene, perché l’ordine esiste davvero"
    ]
   ],
   "occhiello": "2.7 · Preparazione"
  },
  {
   "tipo": "schema",
   "titolo": "La codifica one-hot",
   "sel": "#s-onehot",
   "occhiello": "2.7 · Preparazione"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
