window.AULA = {
 "modulo": "Sviluppo Web - Front end",
 "n": "01",
 "titolo": "Come funziona il Web",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Come funziona il Web",
   "sotto": "Che cosa succede tra il clic e la pagina sullo schermo",
   "foto": {
    "src": "assets/copertine/cap-01.jpg",
    "tit": "",
    "alt": "Fibre ottiche illuminate"
   }
  },
  {
   "tipo": "sezione",
   "num": "1.1",
   "titolo": "Internet e Web",
   "sotto": "Che cos’è il Web, e chi c’è dall’altra parte?",
   "foto": {
    "src": "assets/foto-slide/cap-01-strade.jpg",
    "tit": "",
    "alt": "Un’autostrada con i camion"
   }
  },
  {
   "tipo": "domanda",
   "testo": "Internet e Web sono la stessa cosa? Fate un esempio di qualcosa che usa Internet ma non è il Web.",
   "risposta": "No: il Web è uno dei servizi che funzionano su Internet. WhatsApp, le e-mail, i videogiochi online e lo streaming di Spotify usano Internet senza passare dal Web."
  },
  {
   "tipo": "definizione",
   "titolo": "Internet e Web",
   "frase": "**Internet** è la **rete mondiale di reti** che collega fra loro miliardi di dispositivi e permette di scambiare dati con regole comuni, i protocolli **TCP/IP**.\n\nIl **Web** (*World Wide Web*) è **un servizio che funziona sopra Internet**: un insieme enorme di documenti, le **pagine web**, collegati fra loro da **link**."
  },
  {
   "tipo": "casi",
   "titolo": "Le strade e i corrieri",
   "casi": [
    {
     "testo": "la rete delle **strade**",
     "icona": "route",
     "tono": "",
     "etichetta": "Internet"
    },
    {
     "testo": "uno dei servizi che usano quelle strade, come i **corrieri** che consegnano pacchi",
     "icona": "truck",
     "tono": "",
     "etichetta": "Il Web"
    },
    {
     "testo": "autobus, ambulanze e taxi: **e-mail, chat, giochi online, videochiamate**",
     "icona": "bus",
     "tono": "",
     "etichetta": "Altri servizi"
    },
    {
     "testo": "su Internet i servizi usano **tutti gli stessi pacchetti** di dati, con protocolli diversi",
     "icona": "package",
     "tono": "forse",
     "etichetta": "Il limite"
    }
   ],
   "occhiello": "Esempio",
   "aClic": true
  },
  {
   "tipo": "gettoni",
   "titolo": "Internet nasce da ARPANET",
   "gettoni": [],
   "perche": [
    [
     "1969",
     "ARPANET collega università e centri di ricerca; i dati viaggiano in **pacchetti**. Il primo messaggio, il 29 ottobre: doveva essere LOGIN, arrivò «LO»",
     ""
    ],
    [
     "1983",
     "Il 1° gennaio ARPANET passa a **TCP/IP** (Vint Cerf e Bob Kahn): nasce Internet, la **rete di reti**",
     ""
    ],
    [
     "1986",
     "Il 30 aprile il primo collegamento italiano, dal CNUCE di Pisa",
     ""
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/First-arpanet-imp-log.jpg",
    "tit": "Il registro di ARPANET",
    "alt": "Il registro di ARPANET"
   },
   "occhiello": "Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "Il Web nasce al CERN",
   "gettoni": [],
   "perche": [
    [
     "1989",
     "La proposta: documenti collegati da link (ipertesto). «*Vague but exciting*»",
     ""
    ],
    [
     "1990",
     "Il primo browser, il primo web server, il primo sito: info.cern.ch",
     ""
    ],
    [
     "1993",
     "Annunciato nel 1991, il 30 aprile 1993 il CERN lo rende di pubblico dominio, gratis e senza brevetti",
     ""
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Sir_Tim_Berners-Lee_%28cropped%29.jpg",
    "tit": "Tim Berners-Lee",
    "alt": "Tim Berners-Lee"
   },
   "occhiello": "Nella storia"
  },
  {
   "tipo": "foto",
   "titolo": "Il primo web server",
   "foto": [
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/First_Web_Server.jpg",
     "tit": "L’etichetta: «Questa macchina è un server. NON SPEGNERLA!!»",
     "alt": "Il primo web server"
    }
   ]
  },
  {
   "tipo": "foto",
   "titolo": "La prima pagina web",
   "foto": [
    {
     "src": "assets/immagini/cap-01-prima-pagina.png",
     "tit": "Solo titoli, testo e link sottolineati",
     "alt": "La prima pagina web"
    }
   ]
  },
  {
   "tipo": "tabella",
   "titolo": "Internet e Web a confronto",
   "righe": [
    [
     "",
     "Internet",
     "Web"
    ],
    [
     "Che cos’è",
     "la rete fisica e logica che collega i dispositivi",
     "un servizio: pagine collegate da link"
    ],
    [
     "Nasce",
     "1969 (ARPANET), TCP/IP dal 1983",
     "1989–1991 (Tim Berners-Lee, CERN)"
    ],
    [
     "Regole principali",
     "TCP/IP",
     "HTTP/HTTPS, URL, HTML"
    ],
    [
     "Programma per usarlo",
     "dipende dal servizio (app di chat, client di posta…)",
     "il browser"
    ]
   ]
  },
  {
   "tipo": "errore",
   "no": "«Se non funziona Google, non funziona Internet.»",
   "si": "Google è **un sito**, cioè un servizio del Web ospitato su certi server. Se quei server hanno un problema, **Internet continua a funzionare**: WhatsApp, la posta e gli altri siti funzionano lo stesso. Se invece manca la connessione, non funziona nessun servizio."
  },
  {
   "tipo": "definizione",
   "titolo": "Client e server",
   "frase": "Il **client** è il programma che **chiede una risorsa** (una pagina, un’immagine, un video): nel Web è il **browser**, come Chrome, Edge, Firefox o Safari.\n\nIl **server** è il programma che **resta in attesa delle richieste e risponde inviando la risorsa**: nel Web è il **web server** (Nginx, Apache)."
  },
  {
   "tipo": "foto",
   "titolo": "Il modello client-server",
   "foto": [
    {
     "src": "https://office.sysracks.com/storage/kgbsr4DUTuJzCkNw8eXpMZsSyD8pSxpc0kmjFxhh.jpg",
     "tit": "Un data center: le macchine dei server, accese giorno e notte",
     "alt": "Un data center"
    }
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Ruolo e macchina",
   "casi": [
    {
     "testo": "il client **prende l’iniziativa e chiede**, il server **risponde**: se nessuno chiede, non succede niente",
     "icona": "arrow-left-right",
     "tono": "",
     "etichetta": "Il modello client-server"
    },
    {
     "testo": "con **Live Server** di VS Code il computer dello studente fa da web server e il suo stesso browser gli fa da client",
     "icona": "laptop",
     "tono": "",
     "etichetta": "Ruolo e macchina sono cose diverse"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "schema",
   "titolo": "Il modello client-server",
   "sel": "#s-clientserver"
  },
  {
   "tipo": "sezione",
   "num": "1.2",
   "titolo": "La richiesta",
   "sotto": "Che cosa parte dal browser quando si preme Invio?",
   "foto": {
    "src": "assets/foto-slide/cap-01-rubrica.jpg",
    "tit": "",
    "alt": "Un elenco telefonico aperto"
   }
  },
  {
   "tipo": "flusso",
   "titolo": "Tre passi prima della pagina",
   "blocchi": [
    {
     "titolo": "L’indirizzo",
     "testo": "il browser legge l’URL: **a chi** chiedere e **che cosa**",
     "icona": "link"
    },
    {
     "titolo": "Il server",
     "testo": "il DNS trova l’**indirizzo IP** del server",
     "icona": "book-open"
    },
    {
     "titolo": "La richiesta",
     "testo": "il browser la manda con **HTTP** e aspetta la risposta",
     "icona": "send"
    }
   ]
  },
  {
   "tipo": "definizione",
   "titolo": "L’URL",
   "frase": "Un **URL** (*Uniform Resource Locator*) è **l’indirizzo unico di una risorsa del Web**: dice **con quale protocollo** chiederla, **a quale server** e **dove si trova** sul server."
  },
  {
   "tipo": "anatomia",
   "titolo": "Le parti di un URL",
   "codice": "https://www.scuola.it:443/corsi/informatica/index.html?classe=5#programma",
   "parti": [
    [
     "https://",
     "protocollo",
     "le regole con cui chiedere"
    ],
    [
     "www.scuola.it",
     "dominio",
     "il server a cui chiedere"
    ],
    [
     ":443",
     "porta",
     "il «numero di sportello» (80 HTTP, 443 HTTPS)"
    ],
    [
     "/corsi/informatica/index.html",
     "percorso",
     "cartelle e file sul server"
    ],
    [
     "?classe=5",
     "parametri",
     "dati nella forma nome=valore"
    ],
    [
     "#programma",
     "frammento",
     "un punto della pagina: non va al server"
    ]
   ],
   "effetto": "Il percorso finisce con una cartella? Il server manda il file predefinito: **index.html**"
  },
  {
   "tipo": "definizione",
   "titolo": "Il DNS",
   "frase": "I dispositivi su Internet si identificano con **indirizzi IP**, numeri come 193.205.86.10.\n\nIl **DNS** (*Domain Name System*) è **il servizio di Internet che traduce un nome di dominio nell’indirizzo IP del server** a cui corrisponde."
  },
  {
   "tipo": "casi",
   "titolo": "Come la rubrica del telefono",
   "casi": [
    {
     "testo": "si cerca il **nome** della persona e la rubrica restituisce il **numero** da chiamare",
     "icona": "book-open",
     "tono": "",
     "etichetta": "La rubrica"
    },
    {
     "testo": "la rubrica del DNS è **distribuita su migliaia di server**, e le risposte restano per un po’ in **cache**",
     "icona": "network",
     "tono": "forse",
     "etichetta": "Il limite"
    }
   ],
   "occhiello": "Esempio",
   "aClic": true
  },
  {
   "tipo": "definizione",
   "titolo": "HTTP",
   "frase": "**HTTP** (*HyperText Transfer Protocol*) è **il protocollo con cui il browser chiede le risorse e il server le invia**.\n\nOgni scambio è una **richiesta** (il metodo, per esempio **GET** «dammi», e il percorso) e una **risposta**, con un **codice di stato** e, se tutto va bene, il file."
  },
  {
   "tipo": "codice",
   "titolo": "Richiesta e risposta",
   "html": "GET /corsi/index.html HTTP/1.1\nHost: www.scuola.it\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\n\n<span class=\"k\">&lt;!DOCTYPE html&gt;</span>\n<span class=\"k\">&lt;html</span> <span class=\"a\">lang</span>=<span class=\"s\">\"it\"</span><span class=\"k\">&gt;</span> ..."
  },
  {
   "tipo": "casi",
   "titolo": "HTTP è senza memoria",
   "casi": [
    {
     "testo": "(*stateless*) ogni richiesta è **indipendente**: il server, di per sé, non ricorda chi ha chiesto che cosa",
     "icona": "history",
     "tono": "",
     "etichetta": "Senza memoria"
    },
    {
     "testo": "per «ricordare» un utente (il carrello, il login) piccoli dati che il browser **rimanda al server a ogni richiesta**",
     "icona": "cookie",
     "tono": "",
     "etichetta": "I cookie"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "tabella",
   "titolo": "I codici di stato",
   "righe": [
    [
     "Codice",
     "Significato",
     "Quando capita"
    ],
    [
     "**200** OK",
     "tutto bene, ecco la risorsa",
     "quasi sempre"
    ],
    [
     "**301** / **302**",
     "spostata a un altro indirizzo",
     "un sito cambia dominio o passa a https"
    ],
    [
     "**304** Not Modified",
     "non è cambiata: usa la copia che hai",
     "ricaricando, per immagini e CSS"
    ],
    [
     "**403** Forbidden",
     "vietato",
     "area riservata"
    ],
    [
     "**404** Not Found",
     "non trovata",
     "link sbagliato, file rinominato"
    ],
    [
     "**500** Internal Server Error",
     "errore del server",
     "il programma sul server si è bloccato"
    ],
    [
     "**503** Service Unavailable",
     "server non disponibile",
     "sovraccarico o manutenzione"
    ]
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Le famiglie: la prima cifra",
   "casi": [
    {
     "testo": "**successo**",
     "icona": "circle-check",
     "tono": "si",
     "etichetta": "2xx"
    },
    {
     "testo": "**reindirizzamento**",
     "icona": "arrow-right",
     "tono": "",
     "etichetta": "3xx"
    },
    {
     "testo": "errore del **client**: la richiesta è sbagliata",
     "icona": "circle-x",
     "tono": "no",
     "etichetta": "4xx"
    },
    {
     "testo": "errore del **server**",
     "icona": "server-crash",
     "tono": "no",
     "etichetta": "5xx"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "errore",
   "no": "«Errore 404: il sito è rotto, il server non funziona.»",
   "si": "Il 404 è un errore **della richiesta**: il server funziona benissimo, tanto che risponde, ma **il file chiesto non esiste a quell’indirizzo** (link sbagliato, file rinominato). Se il server fosse guasto si avrebbe un 5xx, oppure nessuna risposta."
  },
  {
   "tipo": "bivio",
   "titolo": "La stanza 404",
   "frase": "Da dove viene il codice 404?",
   "rami": [
    {
     "titolo": "Si racconta",
     "testo": "dalla «**stanza 404**» del CERN in cui stava il primo server",
     "icona": "door-open",
     "tono": "forse"
    },
    {
     "titolo": "In realtà",
     "testo": "non ci sono prove: i codici sono **a famiglie**, il 4 indica gli errori del client e 04 è il quarto della serie",
     "icona": "list-ordered",
     "tono": "si"
    }
   ],
   "occhiello": "Nella storia"
  },
  {
   "tipo": "flusso",
   "titolo": "La cache del browser",
   "blocchi": [
    {
     "titolo": "Prima visita",
     "testo": "il browser scarica i file e ne **tiene una copia**: la **cache**",
     "icona": "download"
    },
    {
     "titolo": "Visita dopo",
     "testo": "i file che ha già **non li riscarica**, oppure chiede se sono cambiati",
     "icona": "history"
    },
    {
     "titolo": "304",
     "testo": "«non è cambiato»: usa la sua copia, e la pagina si apre **più in fretta**",
     "icona": "zap",
     "tono": "fine"
    }
   ]
  },
  {
   "tipo": "errore",
   "no": "«Ho cambiato il CSS ma la pagina è uguale: il server non ha preso il file nuovo.»",
   "si": "Il file nuovo c’è, ma **il browser sta usando la copia che ha nella cache**. Si ricarica la pagina senza cache con **Ctrl+F5** (sul Mac Cmd+Maiusc+R), oppure, negli strumenti per sviluppatori, scheda *Network*, si spunta *Disable cache*."
  },
  {
   "tipo": "casi",
   "titolo": "HTTPS",
   "casi": [
    {
     "testo": "**HTTP con i dati cifrati**: nessuno in mezzo può leggere o modificare; il server dimostra chi è con un **certificato digitale**",
     "icona": "lock",
     "tono": "si",
     "etichetta": "HTTPS"
    },
    {
     "testo": "dice che la **connessione è cifrata**, non che il sito è **onesto**: anche un sito truffa può avere HTTPS",
     "icona": "triangle-alert",
     "tono": "forse",
     "etichetta": "Il lucchetto"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "anim",
   "titolo": "Dall’indirizzo alla pagina",
   "id": "f-chiamata"
  },
  {
   "tipo": "sezione",
   "num": "1.3",
   "titolo": "La risposta: il browser costruisce la pagina",
   "sotto": "Che cosa arriva al browser, e chi disegna la pagina?",
   "foto": {
    "src": "assets/foto-slide/cap-01-schermi.jpg",
    "tit": "",
    "alt": "La stessa pagina su un portatile e su un telefono"
   }
  },
  {
   "tipo": "domanda",
   "testo": "Quando aprite una pagina, secondo voi il browser riceve dal server un’“immagine” della pagina già pronta?",
   "risposta": "No: riceve file di testo con le istruzioni (HTML, CSS, JavaScript) e i file delle immagini, e la pagina la disegna lui. Per questo la stessa pagina appare diversa su un telefono e su un computer."
  },
  {
   "tipo": "casi",
   "titolo": "Nessuna fotografia",
   "casi": [
    {
     "testo": "**file di testo con istruzioni**, più i file di immagini, video e caratteri",
     "icona": "file-code",
     "tono": "",
     "etichetta": "Il server manda"
    },
    {
     "testo": "**costruisce e disegna la pagina**: per questo appare diversa su schermi e browser diversi",
     "icona": "monitor",
     "tono": "si",
     "etichetta": "Il browser"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "flusso",
   "titolo": "I passi del browser · 1",
   "blocchi": [
    {
     "titolo": "Riceve l’HTML",
     "testo": "lo legge dall’alto in basso: **quali elementi** e come sono annidati",
     "icona": "file-code"
    },
    {
     "titolo": "Chiede gli altri file",
     "testo": "CSS, immagini, script, caratteri: **uno per uno**, ogni file è una richiesta",
     "icona": "download"
    },
    {
     "titolo": "Applica gli stili",
     "testo": "per ogni elemento: colore, dimensione, carattere, margini",
     "icona": "palette"
    }
   ]
  },
  {
   "tipo": "flusso",
   "titolo": "I passi del browser · 2",
   "blocchi": [
    {
     "titolo": "Impagina",
     "testo": "**layout**: dove va ogni elemento e quanto spazio occupa",
     "icona": "layout-template"
    },
    {
     "titolo": "Disegna",
     "testo": "**rendering**: i pixel sullo schermo",
     "icona": "monitor"
    },
    {
     "titolo": "Esegue gli script",
     "testo": "JavaScript cambia la pagina anche dopo: il browser **ricalcola e ridisegna**",
     "icona": "braces"
    }
   ]
  },
  {
   "tipo": "anim",
   "titolo": "Dai file ai pixel",
   "id": "f-costruzione"
  },
  {
   "tipo": "cifra",
   "titolo": "Molte richieste",
   "a": [
    "file-code",
    "Una pagina",
    "ogni file collegato è una richiesta in più"
   ],
   "b": [
    "image",
    "Il peso",
    "soprattutto le immagini decidono la velocità (3.4)"
   ],
   "cifra": "100+",
   "testo": "file per una pagina di un sito di notizie"
  },
  {
   "tipo": "errore",
   "no": "«Il mio sito è uguale su tutti i computer, perché l’ho visto sul mio.»",
   "si": "Ogni browser **disegna la pagina da solo**, con la larghezza della sua finestra, i caratteri installati e le sue regole predefinite. Una pagina va **provata su più browser e più larghezze di schermo**, a partire dal telefono."
  },
  {
   "tipo": "definizione",
   "titolo": "Il motore di rendering",
   "frase": "Il **motore di rendering** è **il componente del browser che legge HTML e CSS e disegna la pagina**.\n\nÈ affiancato dal **motore JavaScript**, il componente che esegue gli script."
  },
  {
   "tipo": "cifra",
   "titolo": "Chi naviga, e con che cosa",
   "a": [
    "globe",
    "Chrome",
    "circa due terzi della navigazione mondiale"
   ],
   "b": [
    "compass",
    "Safari",
    "intorno al 15–20%; Edge e Firefox sotto il 10%"
   ],
   "cifra": "&gt; 50%",
   "testo": "del traffico web arriva dai **telefoni**: si progetta prima per lo schermo piccolo (7.3)",
   "cautela": "quote indicative, 2025–2026"
  },
  {
   "tipo": "sezione",
   "num": "1.4",
   "titolo": "I tre linguaggi del front-end",
   "sotto": "Con quali linguaggi si scrive una pagina web?",
   "foto": {
    "src": "assets/foto-slide/cap-01-muri.jpg",
    "tit": "",
    "alt": "I muri di una casa in costruzione"
   }
  },
  {
   "tipo": "tabella",
   "titolo": "Tre linguaggi, tre compiti",
   "righe": [
    [
     "Linguaggio",
     "Compito",
     "Risponde alla domanda",
     "Esempio"
    ],
    [
     "**HTML**",
     "struttura e contenuto",
     "che cosa c’è nella pagina?",
     "«questo è un titolo, questo un paragrafo»"
    ],
    [
     "**CSS**",
     "presentazione",
     "come appare?",
     "«il titolo è blu, grande 32 pixel, centrato»"
    ],
    [
     "**JavaScript**",
     "comportamento",
     "che cosa fa quando…?",
     "«quando clicchi il pulsante, mostra il menu»"
    ]
   ]
  },
  {
   "tipo": "definizione",
   "titolo": "Markup, stile, programmazione",
   "frase": "Un **linguaggio di markup** è un linguaggio artificiale che **etichetta le parti di un testo dicendo che cosa sono**: **HTML** è quello del Web.\n\nUn **linguaggio di stile** è un linguaggio artificiale che **descrive l’aspetto degli elementi**: **CSS** è quello del Web.\n\nUn **linguaggio di programmazione** è un linguaggio artificiale **con cui si scrivono algoritmi**, con variabili, condizioni, cicli e funzioni: **JavaScript** è quello del Web."
  },
  {
   "tipo": "errore",
   "no": "«Programmo in HTML.»",
   "si": "HTML **non è un linguaggio di programmazione**: non ha variabili, condizioni né cicli e non esegue calcoli; **descrive la struttura di un documento**. Si dice “scrivo una pagina in HTML”. Anche il CSS non è un linguaggio di programmazione; lo è JavaScript."
  },
  {
   "tipo": "casi",
   "titolo": "La casa",
   "casi": [
    {
     "testo": "la **struttura in muratura**: muri, stanze, porte, finestre",
     "icona": "house",
     "tono": "",
     "etichetta": "HTML"
    },
    {
     "testo": "l’**arredamento** e la tinteggiatura",
     "icona": "paintbrush",
     "tono": "",
     "etichetta": "CSS"
    },
    {
     "testo": "l’**impianto elettrico** e la domotica: la luce si accende quando premi l’interruttore",
     "icona": "zap",
     "tono": "",
     "etichetta": "JavaScript"
    },
    {
     "testo": "l’impianto non sposta i muri, **JavaScript può aggiungere e togliere elementi HTML**",
     "icona": "triangle-alert",
     "tono": "forse",
     "etichetta": "Il limite"
    }
   ],
   "occhiello": "Esempio",
   "aClic": true
  },
  {
   "tipo": "widget",
   "titolo": "Prova tu: e se spegnessi un linguaggio?",
   "w": "linguaggi"
  },
  {
   "tipo": "errore",
   "no": "«Java e JavaScript sono lo stesso linguaggio, o almeno parenti stretti.»",
   "si": "Sono **due linguaggi diversi**, con regole e usi diversi. Il nome “JavaScript” fu scelto nel 1995 per **ragioni di marketing**, sfruttando la popolarità che Java aveva allora. Come si dice tra programmatori: Java sta a JavaScript come *car* sta a *carpet*."
  },
  {
   "tipo": "sezione",
   "num": "1.5",
   "titolo": "Front-end e back-end",
   "sotto": "Dove gira il codice di un sito, e come si mette online?",
   "foto": {
    "src": "assets/foto-slide/cap-01-server.jpg",
    "tit": "",
    "alt": "Armadi di server in un data center"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Front-end e back-end",
   "frase": "Il **front-end** è **la parte di un sito che arriva al browser e viene eseguita lì**: HTML, CSS, JavaScript, immagini.\n\nIl **back-end** è **la parte di un sito che gira sul server**: programmi in PHP, Python, Java o JavaScript (Node.js) che usano i database e preparano le risposte."
  },
  {
   "tipo": "casi",
   "titolo": "Il front-end è pubblico",
   "casi": [
    {
     "testo": "chiunque lo legge: «Visualizza sorgente» o gli strumenti per sviluppatori",
     "icona": "eye",
     "tono": "",
     "etichetta": "Il front-end"
    },
    {
     "testo": "**resta sul server**: l’utente vede solo il risultato",
     "icona": "server",
     "tono": "",
     "etichetta": "Il back-end"
    },
    {
     "testo": "nel codice del front-end **mai password o dati riservati**",
     "icona": "key",
     "tono": "no",
     "etichetta": "La regola"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "domanda",
   "testo": "Volete vedere il codice HTML di Instagram o di Wikipedia. Si può fare? E quello che gestisce le password degli utenti?",
   "risposta": "Il codice HTML, CSS e JavaScript sì, perché arriva al nostro browser (Ctrl+U o F12). Il codice che controlla le password no: è nel back-end, sul server, e non viene mai inviato."
  },
  {
   "tipo": "definizione",
   "titolo": "Sito statico e sito dinamico",
   "frase": "Un **sito statico** è formato da **file già pronti che il server invia così come sono**, uguali per tutti.\n\nUn **sito dinamico** **costruisce la pagina al momento della richiesta**: un programma sul server legge i dati da un **database** e genera l’HTML."
  },
  {
   "tipo": "tabella",
   "titolo": "Statico e dinamico a confronto",
   "righe": [
    [
     "",
     "Sito statico",
     "Sito dinamico"
    ],
    [
     "Pagina",
     "file già pronto",
     "generata a ogni richiesta"
    ],
    [
     "Contenuto",
     "uguale per tutti",
     "può cambiare per ogni utente"
    ],
    [
     "Sul server",
     "solo un web server che invia file",
     "web server + programma + database"
    ],
    [
     "Velocità e costo",
     "molto veloce, hosting anche gratuito",
     "più lento e costoso da ospitare"
    ],
    [
     "Sicurezza",
     "poche parti attaccabili",
     "più parti da proteggere"
    ],
    [
     "Esempi",
     "portfolio, documentazione, sito di un evento",
     "social, e-commerce, registro elettronico"
    ]
   ]
  },
  {
   "tipo": "anim",
   "titolo": "Sito statico e sito dinamico",
   "id": "f-statico"
  },
  {
   "tipo": "errore",
   "no": "«Un sito statico è un sito dove non si muove niente.»",
   "si": "“Statico” si riferisce **a come il server fornisce le pagine** (file già pronti), non all’aspetto. Un sito statico può avere animazioni, giochi, quiz e menu interattivi, perché **tutto questo lo fa JavaScript nel browser**. Non può invece salvare dati sul server o mostrare a ogni utente contenuti diversi presi da un database."
  },
  {
   "tipo": "domanda",
   "testo": "Il sito che costruiremo noi: statico o dinamico? E il registro elettronico?",
   "risposta": "Il nostro è statico: file HTML, CSS e JS pubblicati così come sono. Il registro elettronico è dinamico, perché mostra a ogni utente i suoi voti presi da un database."
  },
  {
   "tipo": "casi",
   "titolo": "Molti siti sono ibridi",
   "casi": [
    {
     "testo": "le pagine sono file statici e JavaScript chiede i dati a un servizio esterno, un’**API** (cap. 8)",
     "icona": "download",
     "tono": "",
     "etichetta": "Pagine statiche + dati"
    },
    {
     "testo": "blog e documentazione preparano tutte le pagine come file statici: **più veloci e sicure**",
     "icona": "zap",
     "tono": "",
     "etichetta": "Generate in anticipo"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "definizione",
   "titolo": "Hosting e nome di dominio",
   "frase": "L’**hosting** è **il servizio con cui un fornitore tiene i file di un sito su un server sempre acceso e collegato a Internet**.\n\nUn **nome di dominio** è **un nome unico sul Web, come scuola.it, che si registra a pagamento** presso un fornitore autorizzato (*registrar*), di solito per un anno; il **DNS** lo collega all’IP del server."
  },
  {
   "tipo": "flusso",
   "titolo": "Dal computer al Web",
   "blocchi": [
    {
     "titolo": "I file del sito",
     "testo": "sul tuo computer: li vede **solo il tuo browser**",
     "icona": "laptop"
    },
    {
     "titolo": "Server dell’hosting",
     "testo": "**sempre acceso** e collegato a Internet",
     "icona": "server"
    },
    {
     "titolo": "Il sito online",
     "testo": "il **DNS** porta da www.miosito.it al server: **raggiungibile da tutti**",
     "icona": "globe",
     "tono": "fine"
    }
   ],
   "frecce": [
    "caricare",
    "DNS"
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Quanto costa",
   "casi": [
    {
     "testo": "anche **gratis**, per esempio con **GitHub Pages**: un indirizzo come nome.github.io (capitolo 9)",
     "icona": "git-branch",
     "tono": "si",
     "etichetta": "Sito statico"
    },
    {
     "testo": "un nome come www.miosito.it si registra a parte: **qualche euro l’anno**",
     "icona": "globe",
     "tono": "",
     "etichetta": "Dominio proprio"
    },
    {
     "testo": "serve un hosting **più costoso**, che faccia girare anche il programma e il database",
     "icona": "database",
     "tono": "forse",
     "etichetta": "Sito dinamico"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "errore",
   "no": "«Il mio sito è online: lo vedo con Live Server.»",
   "si": "Live Server è **un web server che gira sul tuo computer**: l’indirizzo comincia con 127.0.0.1 o localhost, e quel sito lo vede **solo il tuo browser**. Per gli altri il sito esiste quando i file stanno sul server di un hosting."
  }
 ],
 "stile": "tema",
 "supporto": "browser",
 "carattere": "JetBrains Mono",
 "url": "il-prof-patrick.github.io/liceo/quinta/sviluppo-web-frontend/capitolo-01.html"
};
