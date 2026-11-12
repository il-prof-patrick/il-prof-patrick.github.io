window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "04",
 "titolo": "Implicazione e ragionamenti",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Implicazione e ragionamenti",
   "sotto": "Ragionamenti validi e ragionamenti che ingannano",
   "foto": {
    "src": "assets/copertine/cap-04.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "4.1",
   "titolo": "Condizione necessaria e condizione sufficiente",
   "sotto": "«Se hai almeno 18 anni, puoi giustificarti da solo»: che cosa basta, e che cosa serve?",
   "icona": "key-round"
  },
  {
   "tipo": "definizione",
   "titolo": "Condizione sufficiente e condizione necessaria",
   "frase": "In un’implicazione vera p → q, l’antecedente p è **condizione sufficiente** per q: la verità di p **garantisce** quella di q. Il conseguente q è **condizione necessaria** per p: se q è falsa, **p non può essere vera**.",
   "parti": [
    [
     "circle-check",
     "Sufficiente: **basta**. Se c’è p, c’è anche q"
    ],
    [
     "lock",
     "Necessaria: **serve**. Senza q niente p, ma q da sola non basta"
    ]
   ],
   "msg": "Il regolamento della scuola è pieno di implicazioni: per leggerle bene servono due parole",
   "parafrasi": "Roma → Italia: Roma è sufficiente per l’Italia, l’Italia è necessaria per Roma.",
   "occhiello": "4.1 · Necessaria e sufficiente"
  },
  {
   "tipo": "schema",
   "titolo": "Roma e l’Italia",
   "sel": "#s-roma",
   "msg": "Essere a Roma **basta** per essere in Italia; essere in Italia **serve** per essere a Roma",
   "occhiello": "4.1 · Necessaria e sufficiente"
  },
  {
   "tipo": "casi",
   "titolo": "Necessaria e sufficiente insieme",
   "casi": [
    {
     "titolo": "divisibile per 2 → pari",
     "testo": "ogni numero divisibile per 2 è pari",
     "tono": "si",
     "etichetta": "Basta"
    },
    {
     "titolo": "pari → divisibile per 2",
     "testo": "ogni numero pari è divisibile per 2",
     "tono": "si",
     "etichetta": "Serve"
    }
   ],
   "msg": "Vale l’implicazione nei due sensi: è la **doppia implicazione** del capitolo 2, «se e solo se»",
   "riga": "«Un numero è pari **se e solo se** è divisibile per 2»: essere divisibile per 2 basta e serve.",
   "occhiello": "4.1 · Necessaria e sufficiente"
  },
  {
   "tipo": "domanda",
   "testo": "Per essere promossi serve la sufficienza in tutte le materie. Se ho la sufficienza in tutte, sono promosso per forza?",
   "risposta": "No. La sufficienza in tutte le materie è una condizione **necessaria**, non sufficiente: serve anche, per esempio, aver frequentato abbastanza ore di lezione."
  },
  {
   "tipo": "errore",
   "no": "«L’ossigeno è sufficiente per accendere un fuoco.»",
   "si": "L’ossigeno è **necessario** (senza ossigeno il fuoco non si accende), ma non sufficiente: servono anche qualcosa che bruci e una fonte di calore."
  },
  {
   "tipo": "sezione",
   "num": "4.2",
   "titolo": "Inversa, contraria e contronominale",
   "sotto": "Da «se è un gatto, ha quattro zampe» si costruiscono altre tre frasi: dicono la stessa cosa?",
   "icona": "shuffle"
  },
  {
   "tipo": "definizione",
   "titolo": "Inversa, contraria, contronominale",
   "frase": "Data un’implicazione p → q, si chiamano **inversa** l’implicazione **q → p**, **contraria** l’implicazione **¬p → ¬q** e **contronominale** l’implicazione **¬q → ¬p**.",
   "parti": [
    [
     "arrow-left-right",
     "Inversa: scambia antecedente e conseguente"
    ],
    [
     "circle-slash",
     "Contraria: li nega"
    ],
    [
     "repeat",
     "Contronominale: li scambia e li nega"
    ]
   ],
   "parafrasi": "Tre modi di rimescolare le stesse due parti: si somigliano tanto da sembrare la stessa frase, ma non lo sono.",
   "occhiello": "4.2 · Inversa, contraria, contronominale"
  },
  {
   "tipo": "schema",
   "titolo": "Il quadrato delle quattro frasi",
   "sel": "#s-quadrato",
   "msg": "**Solo la contronominale è equivalente** all’originale: ha la stessa colonna nella tavola",
   "occhiello": "4.2 · Inversa, contraria, contronominale"
  },
  {
   "tipo": "domanda",
   "testo": "“Chi ha la patente ha almeno 18 anni”. Quindi chi non ha la patente ha meno di 18 anni?",
   "risposta": "No: quella è la contraria e non vale (tanti maggiorenni non hanno la patente). Vale la contronominale: chi ha meno di 18 anni non ha la patente."
  },
  {
   "tipo": "sezione",
   "num": "4.3",
   "titolo": "Le regole di inferenza",
   "sotto": "Come si controlla, una volta per tutte, che uno schema di ragionamento è valido?",
   "icona": "stamp"
  },
  {
   "tipo": "definizione",
   "titolo": "La conseguenza logica",
   "frase": "Una formula C è **conseguenza logica** di alcune formule, le premesse, se **in ogni riga** della tavola di verità in cui **le premesse sono tutte vere** è vera anche C.",
   "parti": [
    [
     "table",
     "Si guardano solo le righe con le premesse vere"
    ],
    [
     "circle-check",
     "In nessuna la conclusione è falsa: il ragionamento è valido"
    ]
   ],
   "parafrasi": "È la validità del capitolo 1, controllata con la tavola.",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "tavola",
   "titolo": "Il *modus ponens* con la tavola",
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
    3
   ],
   "esempi": [
    {
     "titolo": "Premesse p → q e p",
     "testo": "vere tutte e due in **una sola riga**",
     "icona": "list"
    },
    {
     "titolo": "Conclusione q",
     "testo": "in quella riga è **vera**",
     "icona": "circle-check",
     "tono": "si"
    }
   ],
   "msg": "Premesse p → q e p: in quali righe sono vere tutte e due?",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "definizione",
   "titolo": "Le regole di inferenza",
   "frase": "Una **regola di inferenza** è uno **schema di argomento** in cui la conclusione è **conseguenza logica** delle premesse **qualunque formula si metta al posto delle lettere**.",
   "parti": [
    [
     "stamp",
     "Gli «stampi» validi del capitolo 1"
    ],
    [
     "cog",
     "Gli strumenti del *motore inferenziale* (capitolo 8)"
    ]
   ],
   "parafrasi": "Basta controllarle una volta con la tavola, e poi valgono per sempre, qualunque cosa ci sia al posto di p e di q.",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "schema",
   "titolo": "Le regole come stampi",
   "sel": "#s-stampi",
   "msg": "Premesse sopra, conclusione sotto; ∴ si legge «quindi»",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "casi",
   "titolo": "Due regole già viste all’opera",
   "casi": [
    {
     "titolo": "p → q, p ∴ q",
     "testo": "è ciò che fa la **casa smart** quando una regola scatta",
     "tono": "si",
     "etichetta": "*Modus ponens*"
    },
    {
     "titolo": "p → q, q → r ∴ p → r",
     "testo": "è il **ragionamento a catena** del capitolo 1: dalla sera alle luci accese",
     "tono": "si",
     "etichetta": "Sillogismo ipotetico"
    }
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "sezione",
   "num": "4.4",
   "titolo": "La derivazione",
   "sotto": "Con 10 variabili la tavola ha 1024 righe: c’è un’altra strada per arrivare alla conclusione?",
   "icona": "link"
  },
  {
   "tipo": "casi",
   "titolo": "Due strade per la stessa domanda",
   "casi": [
    {
     "testo": "prova **tutti i casi**: sicura, ma le righe sono **2ⁿ**",
     "icona": "table",
     "tono": "forse",
     "etichetta": "La tavola"
    },
    {
     "testo": "applica le **regole di inferenza**, un passo alla volta",
     "icona": "link",
     "tono": "si",
     "etichetta": "La derivazione"
    }
   ],
   "msg": "La conclusione segue dalle premesse?",
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "definizione",
   "titolo": "La derivazione",
   "frase": "Una **derivazione** (o **dimostrazione**) di una conclusione da certe premesse è una **sequenza finita di formule** in cui ognuna è **una premessa** oppure è **ottenuta dalle precedenti con una regola di inferenza**, e l’ultima è la conclusione.",
   "parti": [
    [
     "link",
     "Una catena di passi, ciascuno giustificato da una regola"
    ],
    [
     "graduation-cap",
     "«Dimostrazione» è la parola dei matematici"
    ]
   ],
   "parafrasi": "È così che ragiona un motore inferenziale: non prova tutti i casi, applica regole.",
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "anim",
   "titolo": "L’indagine del detective",
   "id": "f-detective",
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "sezione",
   "num": "4.5",
   "titolo": "Le fallacie",
   "sotto": "Alcuni ragionamenti «suonano» giusti ma non lo sono: come si smascherano?",
   "icona": "triangle-alert"
  },
  {
   "tipo": "domanda",
   "testo": "“Se piove, la strada è bagnata”. La strada è bagnata: quindi piove?",
   "risposta": ""
  },
  {
   "tipo": "definizione",
   "titolo": "Le fallacie",
   "frase": "Una **fallacia** è un **argomento non valido** che **ha l’apparenza di un argomento valido**. È **formale** se l’errore sta nella **forma**, **informale** se sta nel **contenuto**.",
   "parti": [
    [
     "shapes",
     "Formale: lo schema somiglia a una regola di inferenza, ma non è valido"
    ],
    [
     "message-circle-warning",
     "Informale: premesse false, che non c’entrano o che non bastano"
    ]
   ],
   "parafrasi": "Una fallacia «suona» giusta, ed è per questo che inganna.",
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "tabella",
   "titolo": "Le fallacie formali",
   "msg": "La forma di una regola valida, ma «storta»",
   "fissa": 1,
   "righe": [
    [
     "Fallacia",
     "Schema",
     "Somiglia a",
     "Esempio"
    ],
    [
     "**affermazione del conseguente**",
     "p → q, q ∴ p",
     "il *modus ponens*, ma parte dal conseguente",
     "«Se piove la strada è bagnata; è bagnata; quindi piove»"
    ],
    [
     "**negazione dell’antecedente**",
     "p → q, ¬p ∴ ¬q",
     "il *modus tollens*, ma nega l’antecedente",
     "«Se studi passi la verifica; non hai studiato; quindi non la passi»"
    ],
    [
     "**affermazione di un disgiunto**",
     "p ∨ q, p ∴ ¬q",
     "il sillogismo disgiuntivo, ma legge l’OR come uno XOR",
     "«Serve la tessera o un documento; ho la tessera; quindi non ho un documento»"
    ]
   ],
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "definizione",
   "titolo": "Il controesempio",
   "frase": "Un **controesempio** a un argomento è un **caso** in cui **le premesse sono tutte vere** e **la conclusione è falsa**. Ne basta **uno** per dimostrare che l’argomento non è valido.",
   "parti": [
    [
     "history",
     "L’affermazione del conseguente è lo stampo non valido del capitolo 1 (Fido ha quattro zampe, quindi è un gatto): ora ha un nome"
    ]
   ],
   "parafrasi": "Nella tavola un controesempio è una riga con le premesse vere e la conclusione falsa: se uno schema ne ha anche una sola, non è una regola di inferenza.",
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "tavola",
   "titolo": "La riga che smonta l’affermazione del conseguente",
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
    1
   ],
   "esempi": [
    {
     "titolo": "Premesse vere",
     "testo": "p → q (vera a vuoto) e q",
     "icona": "list",
     "tono": "si",
     "riga": "A parole: non piove, ma la strada è bagnata perché è passata la macchina che lava le strade."
    },
    {
     "titolo": "Conclusione falsa",
     "testo": "p",
     "icona": "circle-x",
     "tono": "no"
    }
   ],
   "msg": "Premesse p → q e q, conclusione p",
   "tonoChiave": "no",
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "tabella",
   "titolo": "Le fallacie informali",
   "msg": "La forma sembra a posto: a non reggere è il contenuto",
   "righe": [
    [
     "Fallacia",
     "Esempio",
     "Perché non regge"
    ],
    [
     "**falso dilemma**",
     "«O sei con me o sei contro di me»",
     "come uno XOR con due sole possibilità, quando ce ne sono altre"
    ],
    [
     "**generalizzazione affrettata**",
     "«Due ragazzi dell’altra classe copiano, quindi copiano tutti»",
     "un’induzione fatta con pochissimi esempi"
    ],
    [
     "***post hoc*** (falsa causa)",
     "«Da quando ho il braccialetto portafortuna prendo voti migliori»",
     "scambia la correlazione per una causa"
    ]
   ],
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "tabella",
   "titolo": "Le fallacie informali",
   "msg": "Anche un modello che impara dai dati trova **correlazioni, non cause**",
   "righe": [
    [
     "Fallacia",
     "Esempio",
     "Perché non regge"
    ],
    [
     "***ad hominem***",
     "«Cosa ne sai tu di matematica, che hai 5?»",
     "attacca la persona invece dell’argomento"
    ],
    [
     "**uomo di paglia**",
     "«Vuoi meno compiti? Allora vuoi che non si studi più niente»",
     "deforma la tesi dell’altro per attaccarla meglio"
    ],
    [
     "**appello alla maggioranza e all’autorità**",
     "«Lo fanno tutti», «l’ha detto un influencer»",
     "che molti lo facciano, o che lo dica uno famoso, non lo rende vero"
    ]
   ],
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "widget",
   "titolo": "Valido o fallacia?",
   "w": "fallacie",
   "msg": "Per ogni ragionamento: valido o fallacia? Poi il nome e il controesempio",
   "occhiello": "4.5 · Le fallacie"
  },
  {
   "tipo": "errore",
   "no": "«Tutti i campioni bevono questa bibita: se la bevo divento un campione.»",
   "si": "È un’**affermazione del conseguente** («campione → beve la bibita; bevo la bibita; quindi sono un campione») e insieme una **falsa causa**: la pubblicità fa passare per una causa del successo una cosa che, al massimo, lo accompagna."
  },
  {
   "tipo": "sezione",
   "num": "4.6",
   "titolo": "Deduzione, induzione e abduzione",
   "sotto": "Non tutti i ragionamenti sono deduzioni: il medico e il detective come ragionano?",
   "icona": "split"
  },
  {
   "tipo": "definizione",
   "titolo": "Deduzione, induzione, abduzione",
   "frase": "Sono tre tipi di **inferenza**: nella **deduzione** la conclusione è **conseguenza logica** delle premesse; l’**induzione** ricava una **regola generale** da **casi osservati**; l’**abduzione** ricava, da una regola e da un fatto, l’**ipotesi che meglio lo spiega**.",
   "parti": [
    [
     "circle-check",
     "Deduzione: se le premesse sono vere, conclusione **certa**"
    ],
    [
     "circle-help",
     "Induzione e abduzione: conclusione solo **probabile**"
    ]
   ],
   "parafrasi": "L’induzione va dai casi alla regola; l’abduzione cerca la spiegazione più probabile di ciò che si vede: è il ragionamento del medico e del detective.",
   "occhiello": "4.6 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "anim",
   "titolo": "I fagioli di Peirce",
   "id": "f-fagioli",
   "occhiello": "4.6 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "gettoni",
   "titolo": "Peirce e i fagioli",
   "gettoni": [],
   "perche": [
    [
     "split",
     "Tre tipi di ragionamento",
     "il primo a distinguerli con chiarezza"
    ],
    [
     "newspaper",
     "Un articolo del 1878",
     "con proprio l’esempio del sacco di fagioli"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Charles_Sanders_Peirce.jpg",
    "tit": "Charles S. Peirce",
    "alt": "Charles S. Peirce"
   },
   "msg": "Charles S. Peirce (1839–1914), filosofo e logico americano",
   "occhiello": "4.6 · Nella storia"
  },
  {
   "tipo": "anim",
   "titolo": "Il tacchino induttivista",
   "id": "f-tacchino",
   "occhiello": "4.6 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "gettoni",
   "titolo": "Da un pollo a un tacchino",
   "gettoni": [],
   "perche": [
    [
     "egg",
     "Bertrand Russell, 1912",
     "un pollo nutrito ogni giorno, finché il fattore gli tira il collo"
    ],
    [
     "book-open",
     "Alan Chalmers, 1976",
     "il «tacchino induttivista» nel libro *Che cos’è questa scienza?*"
    ],
    [
     "flask-conical",
     "Il metodo scientifico",
     "il libro spiega come funziona"
    ]
   ],
   "foto": {
    "src": "https://d3f44jafdqsrtg.cloudfront.net/authors/author-1135/_1600x1600_crop_center-center_none/Chalmers-pic.jpg",
    "tit": "Alan Chalmers",
    "alt": "Alan Chalmers"
   },
   "msg": "Il limite dell’induzione in una storia famosa",
   "occhiello": "4.6 · Nella storia"
  },
  {
   "tipo": "tabella",
   "titolo": "I tre ragionamenti a confronto",
   "righe": [
    [
     "",
     "Deduzione",
     "Induzione",
     "Abduzione"
    ],
    [
     "Parte da",
     "una regola e un caso",
     "tanti casi osservati",
     "una regola e un fatto osservato"
    ],
    [
     "Arriva a",
     "un risultato",
     "una regola generale",
     "la spiegazione più probabile"
    ],
    [
     "La conclusione è",
     "**certa**",
     "**probabile**",
     "**probabile**"
    ],
    [
     "Esempio",
     "«Tutti gli abbonati entrano gratis; Anna è abbonata; quindi Anna entra gratis»",
     "il tacchino",
     "il medico: «febbre e mal di gola: probabilmente è influenza»"
    ],
    [
     "Nell’IA",
     "l’IA simbolica, che applica regole",
     "l’apprendimento automatico, che ricava regole dagli esempi",
     "i sistemi di diagnosi"
    ]
   ],
   "occhiello": "4.6 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "casi",
   "titolo": "L’abduzione ha la forma di una fallacia",
   "casi": [
    {
     "titolo": "influenza → febbre, febbre ∴ influenza",
     "testo": "è un’**affermazione del conseguente**: la febbre può avere tante altre cause",
     "tono": "no",
     "etichetta": "Non è valida"
    },
    {
     "testo": "**usata con prudenza**, sceglie l’ipotesi da verificare: medici e detective",
     "icona": "stethoscope",
     "tono": "forse",
     "etichetta": "Ma è utile"
    }
   ],
   "occhiello": "4.6 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "domanda",
   "testo": "Il medico vede febbre e mal di gola e dice “è influenza”: ha fatto una deduzione?",
   "risposta": "No, un’abduzione: ha scelto la spiegazione più probabile, che potrebbe essere sbagliata. Per questo a volte servono altri esami."
  },
  {
   "tipo": "errore",
   "no": "«Il tacchino aveva visto il cibo arrivare per 300 giorni di fila: la sua regola era sicura.»",
   "si": "Era un’**induzione**, quindi solo **probabile**: per quanti siano i casi osservati, il caso successivo può smentire la regola."
  }
 ],
 "stile": "schema"
};
