window.AULA = {
 "modulo": "Sviluppo Web - Front end",
 "n": "06",
 "titolo": "CSS: base",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "CSS: base",
   "sotto": "Sfondi, testo, scatole e posizione: l’aspetto di ogni elemento.",
   "foto": {
    "src": "assets/immagini/atmosfera/c6.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "6.1",
   "titolo": "Sfondi, bordi e ombre",
   "sotto": "Sfondi, gradienti, bordi e ombre.",
   "foto": {
    "src": "assets/immagini/atmosfera/c6.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "domanda",
   "testo": "Su una foto di sfondo molto chiara un titolo bianco non si legge. Come si può rimediare senza cambiare la foto?",
   "risposta": "Mettendo **sopra la foto un gradiente scuro e trasparente**: con più sfondi separati da virgole, il primo sta sopra."
  },
  {
   "tipo": "gettoni",
   "titolo": "Le immagini di sfondo",
   "gettoni": [
    [
     "maximize",
     "`background-size`"
    ],
    [
     "move",
     "`background-position`"
    ],
    [
     "repeat",
     "`background-repeat`"
    ]
   ],
   "perche": [
    [
     "maximize",
     "Dimensione",
     "`auto` grandezza vera · `cover` riempie e taglia · `contain` tutta, con i vuoti"
    ],
    [
     "move",
     "Posizione",
     "`center`, `right bottom`, `20% 50%`"
    ],
    [
     "repeat",
     "Ripetizione",
     "`repeat` (iniziale), `repeat-x`, `repeat-y`, `no-repeat`"
    ],
    [
     "layers",
     "Più sfondi",
     "separati da virgole: **il primo sta sopra**"
    ]
   ],
   "foto": {
    "src": "assets/immagini/arduino.jpg",
    "tit": "Scheda Arduino",
    "alt": "Una scheda Arduino Uno"
   },
   "occhiello": "Immagini di sfondo"
  },
  {
   "tipo": "widget",
   "titolo": "La stessa foto di sfondo, sei impostazioni",
   "w": "w6_sfondo",
   "occhiello": "Immagini di sfondo"
  },
  {
   "tipo": "casi",
   "titolo": "Sfondo o immagine nell’HTML?",
   "casi": [
    {
     "titolo": "`background-image`",
     "testo": "niente testo alternativo: gli screen reader non la annunciano, in stampa spesso sparisce",
     "tono": "no",
     "etichetta": "decorazione"
    },
    {
     "titolo": "`&lt;img alt=\"…\"&gt;`",
     "testo": "la foto di un prodotto, un grafico, un ritratto: vanno nell’HTML",
     "tono": "si",
     "etichetta": "contenuto"
    }
   ],
   "occhiello": "Immagini di sfondo"
  },
  {
   "tipo": "errore",
   "no": "«L’immagine importante la metto come sfondo con il CSS.»",
   "si": "Uno sfondo **non ha testo alternativo**: chi usa uno screen reader non sa che c’è. Le immagini che portano contenuto vanno nell’HTML con `&lt;img alt=\"…\"&gt;`."
  },
  {
   "tipo": "errore",
   "no": "«`background-size: cover` mostra tutta l’immagine.»",
   "si": "`cover` riempie l’elemento e **taglia** ciò che non entra. Per vedere tutta l’immagine serve `contain`, che però può lasciare dei vuoti."
  },
  {
   "tipo": "definizione",
   "titolo": "I gradienti",
   "frase": "Un **gradiente** è un’**immagine generata dal browser** che passa in modo continuo da un colore a un altro.\n\nSi scrive in `background-image`, mai in `background-color`.",
   "parti": [
    [
     "move-right",
     "`linear-gradient()`: lungo una retta"
    ],
    [
     "circle-dot",
     "`radial-gradient()`: dal centro verso l’esterno"
    ],
    [
     "chart-pie",
     "`conic-gradient()`: intorno al centro"
    ]
   ],
   "occhiello": "Gradienti"
  },
  {
   "tipo": "anatomia",
   "titolo": "Un taglio netto",
   "codice": "linear-gradient(90deg, green 33%, white 33% 66%, red 66%)",
   "parti": [
    [
     "90deg",
     "direzione",
     "verso destra"
    ],
    [
     "green 33%",
     "verde",
     "fino al 33%"
    ],
    [
     "white 33% 66%",
     "bianco",
     "comincia dove finisce il verde"
    ],
    [
     "red 66%",
     "rosso",
     "dal 66% in fondo"
    ]
   ],
   "effetto": "Stessa posizione per due colori = nessuna sfumatura",
   "occhiello": "Gradienti"
  },
  {
   "tipo": "widget",
   "titolo": "Costruisci un gradiente",
   "w": "w6_gradiente",
   "occhiello": "Gradienti"
  },
  {
   "tipo": "errore",
   "no": "«`background-color: linear-gradient(…)` funziona.»",
   "si": "Un gradiente è un’**immagine**, non un colore: in `background-color` la dichiarazione non è valida e viene scartata. Si scrive in `background-image` o in `background`."
  },
  {
   "tipo": "anatomia",
   "titolo": "Il bordo",
   "codice": "border: 2px solid red;",
   "parti": [
    [
     "2px",
     "spessore",
     ""
    ],
    [
     "solid",
     "stile",
     "obbligatorio: l’iniziale è `none`"
    ],
    [
     "red",
     "colore",
     "se manca: `currentColor`"
    ]
   ],
   "effetto": "Un lato solo: `border-top`, `border-right`, `border-bottom`, `border-left`",
   "occhiello": "Bordi e angoli"
  },
  {
   "tipo": "schema",
   "titolo": "Gli angoli arrotondati",
   "sel": "#s6_radius",
   "occhiello": "Bordi e angoli"
  },
  {
   "tipo": "casi",
   "titolo": "border e outline",
   "casi": [
    {
     "titolo": "`border`",
     "testo": "fa parte della scatola: **occupa spazio** e allontana i vicini",
     "icona": "square",
     "righe": [
      "anche su un lato solo"
     ]
    },
    {
     "titolo": "`outline`",
     "testo": "fuori e sopra: **non occupa spazio**, non sposta nulla",
     "icona": "scan",
     "righe": [
      "segnala il fuoco: non toglierlo senza sostituirlo"
     ]
    }
   ],
   "occhiello": "Bordi e angoli"
  },
  {
   "tipo": "widget",
   "titolo": "border o outline?",
   "w": "w6_bordo",
   "occhiello": "Bordi e angoli"
  },
  {
   "tipo": "errore",
   "no": "«`outline` è un bordo come gli altri.»",
   "si": "`outline` **non occupa spazio** e non sposta i vicini, sta sopra e fuori dall’elemento e non si può dare a un lato solo. Serve soprattutto a segnalare il fuoco."
  },
  {
   "tipo": "anatomia",
   "titolo": "L’ombra",
   "codice": "box-shadow: 0 8px 24px 0 rgb(0 0 0 / 25%);",
   "parti": [
    [
     "0 8px",
     "x e y",
     "lo spostamento"
    ],
    [
     "24px",
     "sfocatura",
     "0 = netta"
    ],
    [
     " 0 ",
     "diffusione",
     "la allarga o la restringe",
     1
    ],
    [
     "rgb(0 0 0 / 25%)",
     "colore",
     "di solito un nero trasparente"
    ]
   ],
   "effetto": "`inset`: dentro · più ombre con le virgole · non sposta nulla",
   "occhiello": "Ombre"
  },
  {
   "tipo": "widget",
   "titolo": "Costruisci l’ombra",
   "w": "w6_ombra",
   "occhiello": "Ombre"
  },
  {
   "tipo": "errore",
   "no": "«Il terzo valore di `box-shadow` è la distanza dell’ombra.»",
   "si": "Il terzo valore è la **sfocatura**: con 0 l’ombra ha i bordi netti. La distanza la danno i primi due valori, gli spostamenti x e y."
  },
  {
   "tipo": "flusso",
   "titolo": "Un’immagine nel contenitore",
   "blocchi": [
    {
     "titolo": "Grandezza naturale",
     "testo": "se è più larga del contenitore, **ne esce**",
     "icona": "image",
     "tono": "no"
    },
    {
     "titolo": "La regola di sempre",
     "icona": "minimize",
     "html": "<span class=\"k\">img </span>{\n<span class=\"a\">  max-width</span>:<span class=\"s\"> 100%</span>;\n<span class=\"a\">  height</span>:<span class=\"s\"> auto</span>;\n}"
    },
    {
     "titolo": "Mai più larga del contenitore",
     "testo": "l’altezza segue, senza deformare",
     "icona": "circle-check",
     "tono": "si"
    }
   ],
   "occhiello": "Immagini nella pagina"
  },
  {
   "tipo": "domanda",
   "testo": "Una foto 4:3 con `width: 200px; height: 200px`. Come appare?",
   "risposta": "**Deformata**, schiacciata in un quadrato, perché il valore iniziale di `object-fit` è `fill`. Servono `height: auto` oppure `object-fit: cover`."
  },
  {
   "tipo": "casi",
   "titolo": "object-fit in un riquadro",
   "casi": [
    {
     "titolo": "`fill`",
     "testo": "il valore iniziale: riempie **deformando**",
     "icona": "stretch-horizontal",
     "tono": "no"
    },
    {
     "titolo": "`cover`",
     "testo": "riempie, mantiene le proporzioni e **taglia**",
     "icona": "crop"
    },
    {
     "titolo": "`contain`",
     "testo": "mostra **tutta** l’immagine, con i vuoti",
     "icona": "frame"
    }
   ],
   "occhiello": "Immagini nella pagina"
  },
  {
   "tipo": "widget",
   "titolo": "Una foto in un riquadro",
   "w": "w6_objectfit",
   "occhiello": "Immagini nella pagina"
  },
  {
   "tipo": "tabella",
   "titolo": "object-fit e background-size",
   "righe": [
    [
     "",
     "`object-fit`",
     "`background-size`"
    ],
    [
     "si usa per",
     "immagini di contenuto (`&lt;img&gt;`, `&lt;video&gt;`)",
     "immagini di sfondo (CSS)"
    ],
    [
     "riempire e tagliare",
     "`cover`",
     "`cover`"
    ],
    [
     "tutta, con i vuoti",
     "`contain`",
     "`contain`"
    ],
    [
     "valore iniziale",
     "`fill`: deforma",
     "`auto`: grandezza vera"
    ],
    [
     "testo alternativo",
     "sì, con `alt`",
     "no"
    ]
   ],
   "occhiello": "Immagini nella pagina"
  },
  {
   "tipo": "sezione",
   "num": "6.2",
   "titolo": "Testo, link e liste",
   "sotto": "Caratteri, spazi, link ed elenchi.",
   "foto": {
    "src": "assets/immagini/atmosfera/c7.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "domanda",
   "testo": "Due computer aprono la stessa pagina: su uno il titolo è in Gill Sans, sull’altro in Arial. Com’è possibile?",
   "risposta": "Il browser usa i font **installati** sul computer di chi legge: dove Gill Sans manca, passa al font successivo della lista."
  },
  {
   "tipo": "flusso",
   "titolo": "Una lista in ordine di preferenza",
   "blocchi": [
    {
     "titolo": "`\"Gill Sans\"`",
     "testo": "installato? lo usa",
     "icona": "type"
    },
    {
     "titolo": "`\"Segoe UI\"`",
     "testo": "altrimenti il successivo",
     "icona": "type"
    },
    {
     "titolo": "`sans-serif`",
     "testo": "la **famiglia generica**: c’è su ogni computer",
     "icona": "shield-check",
     "tono": "fine"
    }
   ],
   "frecce": [
    "non c’è",
    "non c’è"
   ],
   "occhiello": "Famiglie di caratteri"
  },
  {
   "tipo": "schema",
   "titolo": "Con e senza grazie",
   "sel": "#s7_grazie",
   "occhiello": "Famiglie di caratteri"
  },
  {
   "tipo": "casi",
   "titolo": "Le famiglie generiche",
   "casi": [
    {
     "titolo": "`serif`",
     "testo": "con le grazie: Times, Georgia",
     "icona": "book-open",
     "righe": [
      "i libri"
     ]
    },
    {
     "titolo": "`sans-serif`",
     "testo": "senza grazie: Arial, Helvetica, Segoe UI",
     "icona": "monitor",
     "righe": [
      "gli schermi"
     ]
    },
    {
     "titolo": "`monospace`",
     "testo": "larghezza fissa: Consolas, Courier",
     "icona": "code",
     "righe": [
      "il codice"
     ]
    }
   ],
   "occhiello": "Famiglie di caratteri"
  },
  {
   "tipo": "widget",
   "titolo": "Quale font userà il browser?",
   "w": "w7_fontstack",
   "occhiello": "Famiglie di caratteri"
  },
  {
   "tipo": "codice",
   "titolo": "Google Fonts",
   "html": "<span class=\"k\">&lt;link</span> <span class=\"a\">href</span>=<span class=\"s\">\"https://fonts.googleapis.com/css2?family=Inter:wght@400;700&amp;display=swap\"</span>\n      <span class=\"a\">rel</span>=<span class=\"s\">\"stylesheet\"</span><span class=\"k\">&gt;</span>",
   "note": [
    [
     "mouse-pointer-click",
     "su **fonts.google.com** si scelgono il carattere e i pesi"
    ],
    [
     "clipboard",
     "si copia il `&lt;link&gt;` nel `&lt;head&gt;`"
    ],
    [
     "type",
     "si usa il nome in `font-family`: `\"Inter\", sans-serif`"
    ]
   ],
   "occhiello": "Font web"
  },
  {
   "tipo": "anatomia",
   "titolo": "La regola @font-face",
   "codice": "@font-face {\n  font-family: \"Titoli\";\n  src: url(\"font/titoli.woff2\");\n  font-weight: 700;\n  font-display: swap;\n}",
   "parti": [
    [
     "\"Titoli\"",
     "il nome",
     "lo scegliamo noi"
    ],
    [
     "url(\"font/titoli.woff2\")",
     "il file",
     "formato WOFF2"
    ],
    [
     "700",
     "il peso",
     "ogni peso è un file in più"
    ],
    [
     "swap",
     "nel frattempo",
     "subito il font di riserva"
    ]
   ],
   "occhiello": "Font web"
  },
  {
   "tipo": "flusso",
   "titolo": "Mentre il font arriva",
   "blocchi": [
    {
     "titolo": "Pagina aperta",
     "testo": "il file del font non c’è ancora",
     "icona": "clock"
    },
    {
     "titolo": "Font di riserva",
     "testo": "con `swap` il testo si legge subito",
     "icona": "type",
     "tono": "si"
    },
    {
     "titolo": "Font scelto",
     "testo": "arriva il file e il browser lo sostituisce",
     "icona": "circle-check"
    }
   ],
   "occhiello": "Font web"
  },
  {
   "tipo": "widget",
   "titolo": "Mentre il font sta arrivando",
   "w": "w7_swap",
   "occhiello": "Font web"
  },
  {
   "tipo": "errore",
   "no": "«Più font e più pesi carico, più la pagina è bella.»",
   "si": "Ogni font e ogni peso è un **file da scaricare**: la pagina diventa più lenta, soprattutto sul telefono. Due famiglie e pochi pesi bastano quasi sempre."
  },
  {
   "tipo": "schema",
   "titolo": "La scala dei pesi",
   "sel": "#s7_pesi",
   "occhiello": "Dimensione, peso e stile"
  },
  {
   "tipo": "casi",
   "titolo": "Il peso che manca",
   "casi": [
    {
     "titolo": "Il font ce l’ha",
     "testo": "`font-weight: 900` → il nero più nero",
     "icona": "circle-check",
     "tono": "si"
    },
    {
     "titolo": "Il font non ce l’ha",
     "testo": "il browser usa il peso **più vicino**, o lo **simula** ispessendo le lettere",
     "icona": "circle-alert",
     "tono": "forse"
    }
   ],
   "occhiello": "Dimensione, peso e stile"
  },
  {
   "tipo": "casi",
   "titolo": "italic e oblique",
   "casi": [
    {
     "titolo": "`italic`",
     "testo": "il **corsivo vero**, disegnato apposta: forme diverse (la «a»)",
     "icona": "italic"
    },
    {
     "titolo": "`oblique`",
     "testo": "il carattere normale **inclinato**",
     "icona": "slash"
    }
   ],
   "occhiello": "Dimensione, peso e stile"
  },
  {
   "tipo": "widget",
   "titolo": "Dimensione, peso e stile",
   "w": "w7_testo",
   "occhiello": "Dimensione, peso e stile"
  },
  {
   "tipo": "errore",
   "no": "«`font-weight: 900` rende più nero qualunque font.»",
   "si": "Funziona solo se il font **ha quel peso**. Altrimenti il browser usa il peso più vicino (spesso il 700) o lo simula."
  },
  {
   "tipo": "gettoni",
   "titolo": "Spazi nel testo",
   "gettoni": [],
   "perche": [
    [
     "between-horizontal-start",
     "`line-height`",
     "l’interlinea, **senza unità**: tra 1,4 e 1,6 per il testo continuo"
    ],
    [
     "letter-text",
     "`letter-spacing` · `word-spacing`",
     "tra le lettere e tra le parole, con misura"
    ],
    [
     "indent-increase",
     "`text-indent`",
     "il rientro della prima riga, come nei libri"
    ],
    [
     "accessibility",
     "WCAG 1.4.12",
     "con l’interlinea a 1,5 il testo non deve rompersi: niente altezze fisse"
    ]
   ],
   "occhiello": "Spaziatura e allineamento"
  },
  {
   "tipo": "casi",
   "titolo": "text-align allinea il contenuto",
   "casi": [
    {
     "titolo": "Centrare il paragrafo nella pagina",
     "testo": "la scatola resta larga e ferma dov’era",
     "tono": "no",
     "etichetta": "non fa questo"
    },
    {
     "titolo": "Centrare le righe nel paragrafo",
     "testo": "per il blocco: `margin: 0 auto` o Flexbox",
     "tono": "si",
     "etichetta": "fa questo"
    }
   ],
   "occhiello": "Spaziatura e allineamento"
  },
  {
   "tipo": "widget",
   "titolo": "Spaziatura e allineamento",
   "w": "w7_spazio",
   "occhiello": "Spaziatura e allineamento"
  },
  {
   "tipo": "errore",
   "no": "«`text-align: center` centra il paragrafo nella pagina.»",
   "si": "Centra le **righe di testo** dentro il paragrafo; la scatola del paragrafo non si sposta. Per centrare un blocco servono `margin: 0 auto` con una larghezza, o Flexbox."
  },
  {
   "tipo": "gettoni",
   "titolo": "Decorazioni e trasformazioni",
   "gettoni": [],
   "perche": [
    [
     "underline",
     "`text-decoration`",
     "una linea sul testo; `text-underline-offset` la allontana dalle lettere"
    ],
    [
     "case-upper",
     "`text-transform`",
     "cambia l’**aspetto**, non il testo: chi copia trova le lettere dell’HTML"
    ],
    [
     "scissors",
     "`overflow-wrap: anywhere`",
     "spezza le parole lunghissime, come un indirizzo web"
    ]
   ],
   "occhiello": "Decorazioni e trasformazioni"
  },
  {
   "tipo": "flusso",
   "titolo": "Tre dichiarazioni per i puntini",
   "blocchi": [
    {
     "titolo": "Su una riga",
     "icona": "move-horizontal",
     "html": "<span class=\"k\">white-space: nowrap</span>;"
    },
    {
     "titolo": "Nascondi ciò che avanza",
     "icona": "eye-off",
     "html": "<span class=\"k\">overflow: hidden</span>;"
    },
    {
     "titolo": "I puntini",
     "icona": "ellipsis",
     "tono": "si",
     "html": "<span class=\"k\">text-overflow: ellipsis</span>;"
    }
   ],
   "occhiello": "Decorazioni e trasformazioni"
  },
  {
   "tipo": "widget",
   "titolo": "Tre dichiarazioni per i puntini",
   "w": "w7_ellipsis",
   "occhiello": "Decorazioni e trasformazioni"
  },
  {
   "tipo": "errore",
   "no": "«`text-overflow: ellipsis` basta per avere i puntini.»",
   "si": "Servono anche `white-space: nowrap`, perché il testo non vada a capo, e `overflow: hidden`, perché la parte in eccesso sia tagliata."
  },
  {
   "tipo": "domanda",
   "testo": "Un link già visitato, con il mouse sopra. Prima c’è `a:hover { color: red; }`, poi `a:visited { color: purple; }`. Di che colore è?",
   "risposta": "**Viola**: le due regole hanno la stessa specificità e vince l’ultima. Per questo si scrive nell’ordine LVHA."
  },
  {
   "tipo": "flusso",
   "titolo": "L’ordine LVHA",
   "blocchi": [
    {
     "titolo": "`:link`",
     "testo": "non visitato",
     "icona": "link"
    },
    {
     "titolo": "`:visited`",
     "testo": "già visitato",
     "icona": "history"
    },
    {
     "titolo": "`:hover`",
     "testo": "il mouse sopra",
     "icona": "mouse-pointer"
    },
    {
     "titolo": "`:active`",
     "testo": "mentre lo si preme",
     "icona": "pointer"
    }
   ],
   "occhiello": "Stile dei link"
  },
  {
   "tipo": "widget",
   "titolo": "L’ordine delle regole dei link",
   "w": "w7_lvha",
   "occhiello": "Stile dei link"
  },
  {
   "tipo": "gettoni",
   "titolo": "Due attenzioni e il puntatore",
   "gettoni": [],
   "perche": [
    [
     "keyboard",
     "L’`outline` del fuoco",
     "non toglierlo senza un altro segno ben visibile (6.1)"
    ],
    [
     "underline",
     "Non solo il colore",
     "chi non distingue i colori non vede il link: si tiene la sottolineatura"
    ],
    [
     "pointer",
     "`cursor: pointer`",
     "la manina dei link su ciò che si clicca"
    ]
   ],
   "occhiello": "Stile dei link"
  },
  {
   "tipo": "anatomia",
   "titolo": "Simbolo e rientro",
   "codice": "ul {\n  list-style: none;\n  padding-left: 0;\n}",
   "parti": [
    [
     "list-style: none;",
     "toglie il simbolo",
     "`disc`, `square`, `decimal`… o `none`"
    ],
    [
     "padding-left: 0;",
     "toglie il rientro",
     "il browser dà circa 40px a `ul` e `ol`"
    ]
   ],
   "occhiello": "Liste"
  },
  {
   "tipo": "schema",
   "titolo": "Il rientro degli elenchi",
   "sel": "#s7_rientro",
   "occhiello": "Liste"
  },
  {
   "tipo": "errore",
   "no": "«`list-style: none` toglie anche il rientro dell’elenco.»",
   "si": "Toglie solo il simbolo. Il rientro viene dal `padding-left` del browser: serve anche `padding-left: 0`."
  },
  {
   "tipo": "sezione",
   "num": "6.3",
   "titolo": "Il box model",
   "sotto": "Contenuto, padding, bordo e margine: ogni elemento è una scatola.",
   "foto": {
    "src": "assets/immagini/atmosfera/c8.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "domanda",
   "testo": "Un link, una parola in grassetto, un’immagine: per il browser che forma hanno?",
   "risposta": "Sono tutti **scatole rettangolari**, con contenuto, padding, bordo e margine: è il box model."
  },
  {
   "tipo": "definizione",
   "titolo": "Il box model",
   "frase": "Il **box model** è il modello con cui il CSS rappresenta **ogni elemento come una scatola rettangolare** fatta di quattro strati concentrici.\n\nLo sfondo arriva fino al bordo; il margine è sempre **trasparente**.",
   "parti": [
    [
     "type",
     "contenuto"
    ],
    [
     "square",
     "padding: spazio interno"
    ],
    [
     "square-dashed",
     "bordo: la cornice"
    ],
    [
     "move",
     "margine: spazio esterno"
    ]
   ],
   "occhiello": "Content, padding, border, margin"
  },
  {
   "tipo": "widget",
   "titolo": "La scatola",
   "w": "w8_scatola",
   "occhiello": "Content, padding, border, margin"
  },
  {
   "tipo": "gettoni",
   "titolo": "Il box model nei DevTools",
   "gettoni": [
    [
     "move",
     "margine"
    ],
    [
     "square-dashed",
     "bordo"
    ],
    [
     "square",
     "padding"
    ],
    [
     "type",
     "contenuto"
    ]
   ],
   "perche": [
    [
     "move",
     "Arancione",
     "il margine"
    ],
    [
     "square-dashed",
     "Giallo",
     "il bordo (1px)"
    ],
    [
     "square",
     "Verde",
     "il padding (16px per lato)"
    ],
    [
     "type",
     "Azzurro",
     "il contenuto (140,531 × 28 px)"
    ]
   ],
   "foto": {
    "src": "assets/immagini/devtools-box-model.png",
    "tit": "Gli stessi colori evidenziano l’elemento nella pagina",
    "alt": "Il diagramma del box model nei DevTools di Chrome"
   },
   "occhiello": "Content, padding, border, margin"
  },
  {
   "tipo": "casi",
   "titolo": "Larghezza e altezza",
   "casi": [
    {
     "titolo": "`width: auto`",
     "testo": "tutta la larghezza disponibile nel contenitore",
     "icona": "move-horizontal"
    },
    {
     "titolo": "`height: auto`",
     "testo": "l’altezza che serve al contenuto",
     "icona": "move-vertical"
    },
    {
     "titolo": "`max-width`",
     "testo": "si stringe sugli schermi piccoli, non si allarga troppo su quelli grandi",
     "icona": "arrow-left-right",
     "tono": "si"
    }
   ],
   "occhiello": "Larghezza e altezza"
  },
  {
   "tipo": "casi",
   "titolo": "height: 100%",
   "casi": [
    {
     "titolo": "`height: 100%`",
     "testo": "con il genitore `auto` la percentuale non ha niente su cui calcolarsi",
     "tono": "no",
     "etichetta": "ignorata"
    },
    {
     "titolo": "`min-height: 100vh`",
     "testo": "almeno alto quanto la finestra, e cresce se serve",
     "tono": "si",
     "etichetta": "funziona"
    }
   ],
   "occhiello": "Larghezza e altezza"
  },
  {
   "tipo": "widget",
   "titolo": "Quattro modi di dare la larghezza",
   "w": "w8_larghezze",
   "occhiello": "Larghezza e altezza"
  },
  {
   "tipo": "errore",
   "no": "«Con `width: 100%` e un padding l’elemento sta sempre nel contenitore.»",
   "si": "Con il `box-sizing` predefinito (`content-box`) il padding **si aggiunge** al 100%: l’elemento esce dal contenitore. Serve `box-sizing: border-box` (più avanti)."
  },
  {
   "tipo": "domanda",
   "testo": "Un `div` con `width: 200px; padding: 20px; border: 5px solid`. Quanto spazio occupa in orizzontale?",
   "risposta": "**250px**: con `content-box` padding (20 + 20) e bordo (5 + 5) si aggiungono ai 200px del contenuto."
  },
  {
   "tipo": "cifra",
   "titolo": "Che cosa misura width",
   "a": [
    "box",
    "`content-box`",
    "il predefinito: padding e bordo **si aggiungono**"
   ],
   "b": [
    "package",
    "`border-box`",
    "padding e bordo stanno **dentro**"
   ],
   "cifra": "250px contro 200px",
   "testo": "La stessa `width: 200px` con `padding: 20px` e un bordo di 5px: 200 + 40 + 10, oppure 200.",
   "cautela": "Per questo quasi tutti i fogli di stile cominciano con il reset di `box-sizing`.",
   "occhiello": "box-sizing: content-box contro border-box"
  },
  {
   "tipo": "widget",
   "titolo": "content-box o border-box?",
   "w": "w8_scatola2",
   "occhiello": "box-sizing: content-box contro border-box"
  },
  {
   "tipo": "codice",
   "titolo": "Il reset di box-sizing",
   "html": "<span class=\"k\">*, *::before, *::after </span>{\n<span class=\"a\">  box-sizing</span>:<span class=\"s\"> border-box</span>;\n}",
   "occhiello": "box-sizing: content-box contro border-box"
  },
  {
   "tipo": "anatomia",
   "titolo": "Quattro valori, in senso orario",
   "codice": "margin: 10px 20px 30px 40px;",
   "parti": [
    [
     "10px",
     "sopra",
     "1° valore"
    ],
    [
     "20px",
     "destra",
     "2° valore"
    ],
    [
     "30px",
     "sotto",
     "3° valore"
    ],
    [
     "40px",
     "sinistra",
     "4° valore"
    ]
   ],
   "effetto": "Come le lancette dell’orologio, a partire dall’alto",
   "occhiello": "Uno, due, tre o quattro valori"
  },
  {
   "tipo": "widget",
   "titolo": "Uno, due, tre o quattro valori",
   "w": "w2_lati",
   "occhiello": "Uno, due, tre o quattro valori"
  },
  {
   "tipo": "domanda",
   "testo": "Un paragrafo con `margin-bottom: 20px`, sotto un paragrafo con `margin-top: 30px`. Quanti pixel li separano?",
   "risposta": "**30px**: i margini verticali si fondono e vale il più grande."
  },
  {
   "tipo": "casi",
   "titolo": "Margini che si fondono",
   "casi": [
    {
     "titolo": "Verticali, nel flusso normale",
     "testo": "20px e 30px tra due blocchi: distanza **30px**",
     "icona": "merge",
     "righe": [
      "vale il più grande, non la somma"
     ]
    },
    {
     "titolo": "Orizzontali, o in flex e grid",
     "testo": "non si fondono mai: **si sommano**",
     "icona": "columns-2"
    }
   ],
   "occhiello": "Margini"
  },
  {
   "tipo": "widget",
   "titolo": "Margini che si fondono",
   "w": "w8_margini",
   "occhiello": "Margini"
  },
  {
   "tipo": "anatomia",
   "titolo": "Centrare un blocco",
   "codice": "margin: 0 auto;",
   "parti": [
    [
     "0",
     "sopra e sotto",
     ""
    ],
    [
     "auto",
     "destra e sinistra",
     "lo spazio libero diviso in parti uguali"
    ]
   ],
   "effetto": "Solo con una larghezza; in verticale `auto` vale zero",
   "occhiello": "Margini"
  },
  {
   "tipo": "schema",
   "titolo": "Margini negativi",
   "sel": "#s8_negativi",
   "occhiello": "Margini"
  },
  {
   "tipo": "domanda",
   "testo": "Due card una sopra l’altra, `margin-bottom: 24px` la prima e `margin-top: 24px` la seconda. Le metto in un contenitore con `display: flex; flex-direction: column`. La distanza cambia?",
   "risposta": "Sì: da **24px** (margini fusi) diventa **48px**, perché tra gli elementi di un contenitore flex i margini non si fondono e si sommano."
  },
  {
   "tipo": "schema",
   "titolo": "Padding e margine",
   "sel": "#s8_padmar",
   "occhiello": "Differenza tra margin e padding"
  },
  {
   "tipo": "tabella",
   "titolo": "Padding e margine a confronto",
   "righe": [
    [
     "",
     "Padding",
     "Margine"
    ],
    [
     "dove sta",
     "dentro il bordo",
     "fuori dal bordo"
    ],
    [
     "sfondo",
     "prende lo sfondo dell’elemento",
     "trasparente"
    ],
    [
     "area cliccabile",
     "ne fa parte (un link più comodo da toccare)",
     "non ne fa parte"
    ],
    [
     "si fonde con i vicini",
     "mai",
     "sì, in verticale nel flusso normale"
    ],
    [
     "valori negativi",
     "non ammessi",
     "ammessi"
    ]
   ],
   "occhiello": "Differenza tra margin e padding"
  },
  {
   "tipo": "errore",
   "no": "«Per staccare un elemento dal vicino uso il padding.»",
   "si": "Il padding allarga lo spazio **dentro** l’elemento (e il suo sfondo). Per allontanarlo dai vicini serve il **margine**."
  },
  {
   "tipo": "casi",
   "titolo": "overflow",
   "casi": [
    {
     "titolo": "`visible`",
     "testo": "il valore iniziale: il contenuto **esce** dalla scatola",
     "icona": "eye"
    },
    {
     "titolo": "`hidden`",
     "testo": "il contenuto in eccesso è **tagliato**",
     "icona": "scissors"
    },
    {
     "titolo": "`scroll`",
     "testo": "barre di scorrimento **sempre**",
     "icona": "scroll"
    },
    {
     "titolo": "`auto`",
     "testo": "barre **solo se servono**",
     "icona": "scan",
     "tono": "si"
    }
   ],
   "occhiello": "overflow"
  },
  {
   "tipo": "widget",
   "titolo": "Che cosa succede al contenuto che non entra",
   "w": "w8_overflow",
   "occhiello": "overflow"
  },
  {
   "tipo": "errore",
   "no": "«`overflow: hidden` fa scorrere il contenuto.»",
   "si": "`hidden` lo **taglia**: la parte in eccesso non si vede e non si raggiunge. Per scorrere servono `auto` o `scroll`."
  },
  {
   "tipo": "sezione",
   "num": "6.4",
   "titolo": "Flusso normale e display",
   "sotto": "Blocchi, elementi in linea e il valore che li cambia: display.",
   "foto": {
    "src": "assets/immagini/atmosfera/c9.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "domanda",
   "testo": "Due paragrafi e una parola in grassetto: perché i paragrafi vanno a capo e la parola no?",
   "risposta": "Il browser dà a ogni tag un `display`: `p` è un **blocco** (va a capo), `strong` è **in linea** (scorre nella riga)."
  },
  {
   "tipo": "definizione",
   "titolo": "Flusso normale",
   "frase": "Il **flusso normale** (*normal flow*) è **il modo predefinito con cui il browser dispone le scatole della pagina quando nessuna regola di impaginazione lo cambia**: le prende **nell’ordine in cui compaiono nell’HTML** e mette gli elementi di blocco uno sotto l’altro, quelli in linea uno dopo l’altro nella riga (2.3).",
   "occhiello": "Il flusso normale (blocco e in linea)"
  },
  {
   "tipo": "casi",
   "titolo": "Chi decide il display",
   "casi": [
    {
     "titolo": "Il foglio del browser",
     "testo": "`block` a `div`, `p`, `h1`, `ul`…; `inline` a `span`, `a`, `strong`…",
     "icona": "monitor"
    },
    {
     "titolo": "Sostituiti",
     "testo": "in linea, ma con **misure proprie**: accettano `width` e `height`",
     "icona": "image",
     "righe": [
      "`img`, `input`, `button`, `video`"
     ]
    }
   ],
   "occhiello": "Il flusso normale (blocco e in linea)"
  },
  {
   "tipo": "widget",
   "titolo": "Il browser mette in fila",
   "w": "w9_fila",
   "occhiello": "Il flusso normale (blocco e in linea)"
  },
  {
   "tipo": "foto",
   "titolo": "Il display viene dal browser",
   "foto": [
    {
     "src": "assets/immagini/devtools-user-agent.png",
     "tit": "",
     "alt": "La scheda Styles dei DevTools di Chrome con la regola div display block del foglio di stile del browser"
    }
   ],
   "occhiello": "Il flusso normale (blocco e in linea)"
  },
  {
   "tipo": "domanda",
   "testo": "Metto `width: 200px` su uno `&lt;span&gt;`. Quanto diventa largo?",
   "risposta": "**Quanto il suo contenuto**: uno `span` è in linea e gli elementi in linea ignorano `width` e `height`. Per dargli una larghezza serve `display: inline-block` o `block`."
  },
  {
   "tipo": "casi",
   "titolo": "I valori di display",
   "casi": [
    {
     "titolo": "`block`",
     "testo": "a capo, tutta la riga, **accetta tutte le misure**",
     "icona": "square"
    },
    {
     "titolo": "`inline`",
     "testo": "nella riga, **ignora** `width` e `height`",
     "icona": "type",
     "righe": [
      "padding verticale: si vede, ma non sposta le righe"
     ]
    },
    {
     "titolo": "`inline-block`",
     "testo": "nella riga, ma **accetta le misure**",
     "icona": "layout-grid",
     "righe": [
      "i pulsanti affiancati"
     ]
    },
    {
     "titolo": "`none`",
     "testo": "non esiste nell’impaginazione",
     "icona": "eye-off"
    }
   ],
   "occhiello": "display (block · inline · inline-block · none)"
  },
  {
   "tipo": "widget",
   "titolo": "display",
   "w": "w9_display",
   "occhiello": "display (block · inline · inline-block · none)"
  },
  {
   "tipo": "casi",
   "titolo": "Due spazi misteriosi",
   "casi": [
    {
     "titolo": "Tra due `inline-block`",
     "testo": "è lo **spazio tra i tag** nell’HTML, come tra due parole",
     "icona": "space",
     "righe": [
      "tag attaccati, o Flexbox con `gap`"
     ]
    },
    {
     "titolo": "Sotto un’immagine",
     "testo": "l’`img` sta sulla **linea di base**: sotto resta lo spazio per g e p",
     "icona": "image",
     "righe": [
      "`display: block`, o `vertical-align: bottom`"
     ]
    }
   ],
   "occhiello": "display (block · inline · inline-block · none)"
  },
  {
   "tipo": "casi",
   "titolo": "vertical-align",
   "casi": [
    {
     "titolo": "`baseline`",
     "testo": "il valore iniziale: sulla linea di base del testo",
     "icona": "baseline"
    },
    {
     "titolo": "`middle`",
     "testo": "a metà delle lettere: l’icona accanto alla parola",
     "icona": "align-vertical-justify-center",
     "tono": "si"
    },
    {
     "titolo": "`top` · `bottom`",
     "testo": "in cima e in fondo alla riga",
     "icona": "align-vertical-space-between"
    }
   ],
   "occhiello": "display (block · inline · inline-block · none)"
  },
  {
   "tipo": "domanda",
   "testo": "Nascondo il secondo di tre paragrafi. Con `display: none` il terzo sale? E con `visibility: hidden`?",
   "risposta": "Con `display: none` **sale** e prende il posto del secondo; con `visibility: hidden` **resta dov’era** e al posto del secondo rimane un vuoto."
  },
  {
   "tipo": "widget",
   "titolo": "Quattro modi di nascondere B",
   "w": "w9_nascondi",
   "occhiello": "Differenza tra display: none e visibility: hidden"
  },
  {
   "tipo": "tabella",
   "titolo": "Quattro modi di nascondere",
   "righe": [
    [
     "",
     "Spazio occupato",
     "Cliccabile",
     "Letto dai lettori di schermo",
     "Un figlio può riapparire"
    ],
    [
     "`display: none`",
     "no",
     "no",
     "no",
     "no"
    ],
    [
     "`visibility: hidden`",
     "sì",
     "no",
     "no",
     "sì, con `visibility: visible`"
    ],
    [
     "`opacity: 0`",
     "sì",
     "**sì**",
     "sì",
     "no (l’opacità si moltiplica)"
    ],
    [
     "attributo `hidden`",
     "no",
     "no",
     "no",
     "no (ma un `display` nel CSS lo annulla)"
    ]
   ],
   "occhiello": "Differenza tra display: none e visibility: hidden"
  },
  {
   "tipo": "sezione",
   "num": "6.5",
   "titolo": "Position e float",
   "sotto": "Togliere un elemento dal flusso: relative, absolute, fixed, sticky e i float.",
   "foto": {
    "src": "assets/immagini/atmosfera/c10.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "domanda",
   "testo": "Su un sito di notizie scorrete la pagina: il menu in alto resta lì, il banner dei cookie anche. Come fanno a non scorrere via?",
   "risposta": "Hanno `position: fixed` (o `sticky`): si collocano rispetto alla **finestra**, non alla pagina."
  },
  {
   "tipo": "domanda",
   "testo": "Un `div` con `position: absolute` sta dentro un genitore **senza** `position`. Rispetto a che cosa si colloca?",
   "risposta": "Al **più vicino antenato posizionato** (con `position` diverso da `static`). Se non c’è, alla **pagina**: il genitore, da solo, non basta."
  },
  {
   "tipo": "gettoni",
   "titolo": "I cinque valori di position",
   "gettoni": [],
   "perche": [
    [
     "minus",
     "`static`",
     "il valore iniziale: nel flusso; `top` e `left` non hanno effetto"
    ],
    [
     "move",
     "`relative`",
     "spostato rispetto al suo posto, che **resta occupato**"
    ],
    [
     "crosshair",
     "`absolute`",
     "fuori dal flusso, rispetto al più vicino **antenato posizionato**"
    ],
    [
     "pin",
     "`fixed`",
     "rispetto alla **finestra**: resta fermo quando si scorre"
    ],
    [
     "sticky-note",
     "`sticky`",
     "scorre, poi **si ferma** alla soglia, finché il genitore è visibile"
    ]
   ],
   "occhiello": "position (static · relative · absolute · fixed · sticky)"
  },
  {
   "tipo": "anatomia",
   "titolo": "Genitore relative, figlio absolute",
   "codice": ".card {\n  position: relative;\n}\n.card .etichetta {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}",
   "parti": [
    [
     "position: relative;",
     "il riferimento",
     "resta nel flusso, non si sposta"
    ],
    [
     "position: absolute;",
     "esce dal flusso",
     "si colloca rispetto alla card"
    ],
    [
     "top: 8px;",
     "dall’alto",
     "8px"
    ],
    [
     "right: 8px;",
     "da destra",
     "angolo in alto a destra"
    ]
   ],
   "occhiello": "position (static · relative · absolute · fixed · sticky)"
  },
  {
   "tipo": "widget",
   "titolo": "position",
   "w": "w10_position",
   "occhiello": "position (static · relative · absolute · fixed · sticky)"
  },
  {
   "tipo": "widget",
   "titolo": "Tre barre mentre la pagina scorre",
   "w": "w10_scroll",
   "occhiello": "position (static · relative · absolute · fixed · sticky)"
  },
  {
   "tipo": "errore",
   "no": "«`position: relative` sposta l’elemento e libera il suo posto.»",
   "si": "Con `relative` l’elemento si vede spostato, ma il suo **posto originale resta occupato**: i vicini non si muovono. A liberarlo è `absolute`."
  },
  {
   "tipo": "tabella",
   "titolo": "I quattro valori a confronto",
   "righe": [
    [
     "Valore",
     "Riferimento",
     "Spazio nel flusso",
     "Allo scroll",
     "Uso tipico"
    ],
    [
     "`relative`",
     "la sua posizione normale",
     "resta occupato",
     "scorre con la pagina",
     "riferimento per i figli `absolute`, piccoli ritocchi"
    ],
    [
     "`absolute`",
     "il più vicino antenato posizionato (o la pagina)",
     "liberato",
     "scorre con il riferimento",
     "icona o etichetta sull’angolo di un’immagine o di una card"
    ],
    [
     "`fixed`",
     "la finestra",
     "liberato",
     "**resta fermo**",
     "barra in alto, pulsante «torna su», banner dei cookie"
    ],
    [
     "`sticky`",
     "la finestra, dentro il genitore",
     "resta occupato",
     "scorre, poi **si ferma** alla soglia",
     "intestazione di una tabella o di una sezione"
    ]
   ],
   "occhiello": "Differenza tra relative, absolute, fixed e sticky"
  },
  {
   "tipo": "domanda",
   "testo": "A ha `z-index: 100` dentro un contenitore con `z-index: 1`; B ha `z-index: 5` dentro un contenitore con `z-index: 2`. Chi sta sopra?",
   "risposta": "**B**. I contenitori creano due contesti: si confrontano prima loro (2 batte 1), e tutto il contenuto del secondo sta sopra tutto il contenuto del primo."
  },
  {
   "tipo": "definizione",
   "titolo": "Il contesto di impilamento",
   "frase": "Un **contesto di impilamento** è un gruppo di elementi che il browser ordina in profondità **come un blocco unico**: dentro, `z-index` ordina i figli; fuori, il gruppo intero sta sopra o sotto gli altri.",
   "occhiello": "z-index e sovrapposizione"
  },
  {
   "tipo": "widget",
   "titolo": "Chi sta sopra?",
   "w": "w10_zindex",
   "occhiello": "z-index e sovrapposizione"
  },
  {
   "tipo": "schema",
   "titolo": "Float: il testo attorno",
   "sel": "#s10_float",
   "occhiello": "Float e clear (testo attorno a un’immagine · contenitore collassato · clearfix)"
  },
  {
   "tipo": "flusso",
   "titolo": "Il genitore che collassa",
   "blocchi": [
    {
     "titolo": "Un’immagine in float",
     "testo": "**non conta** nell’altezza del genitore",
     "icona": "image"
    },
    {
     "titolo": "Il genitore collassa",
     "testo": "il bordo avvolge solo il testo, l’immagine esce sotto",
     "icona": "triangle-alert",
     "tono": "no"
    },
    {
     "titolo": "Il rimedio",
     "testo": "`display: flow-root` sul genitore, oppure il **clearfix**",
     "icona": "wrench",
     "tono": "si"
    }
   ],
   "occhiello": "Float e clear (testo attorno a un’immagine · contenitore collassato · clearfix)"
  },
  {
   "tipo": "widget",
   "titolo": "Il genitore che collassa",
   "w": "w10_flowroot",
   "occhiello": "Float e clear (testo attorno a un’immagine · contenitore collassato · clearfix)"
  },
  {
   "tipo": "casi",
   "titolo": "A che cosa serve oggi il float",
   "casi": [
    {
     "titolo": "Le colonne della pagina",
     "testo": "si faceva prima di Flexbox e Grid, con molti trucchi",
     "tono": "no",
     "etichetta": "non più"
    },
    {
     "titolo": "Il testo attorno a un’immagine",
     "testo": "ciò per cui il float è nato",
     "tono": "si",
     "etichetta": "ancora sì"
    }
   ],
   "occhiello": "Float e clear (testo attorno a un’immagine · contenitore collassato · clearfix)"
  },
  {
   "tipo": "codice",
   "titolo": "Il clearfix",
   "html": "<span class=\"k\">.riquadro::after </span>{\n<span class=\"a\">  content</span>:<span class=\"s\"> \"\"</span>;\n<span class=\"a\">  display</span>:<span class=\"s\"> block</span>;\n<span class=\"a\">  clear</span>:<span class=\"s\"> both</span>;\n}",
   "ris": {
    "lingua": "css",
    "codice": ".riquadro::after {\n  content: \"\";\n  display: block;\n  clear: both;\n}",
    "html": "<div class=\"riquadro\" style=\"border:2px solid #0f8d80;padding:8px\">\n  <img src=\"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/500px-Cat_November_2010-1a.jpg\" alt=\"\" style=\"float:left;width:140px;margin-right:10px\">\n  <p>Il riquadro contiene la foto anche se è «float».</p>\n</div>"
   },
   "occhiello": "Float e clear (testo attorno a un’immagine · contenitore collassato · clearfix)"
  }
 ],
 "stile": "tema",
 "supporto": "browser",
 "carattere": "JetBrains Mono",
 "url": "il-prof-patrick.github.io/liceo/quinta/sviluppo-web-frontend/capitolo-06.html"
};
