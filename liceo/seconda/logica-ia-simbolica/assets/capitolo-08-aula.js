window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "08",
 "titolo": "La logica dentro la macchina: i sistemi a regole",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "La logica dentro la macchina: i sistemi a regole",
   "sotto": "Come una macchina ragiona con la logica",
   "foto": {
    "src": "assets/copertine/cap-08.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "8.1",
   "titolo": "La base di conoscenza: fatti e regole",
   "sotto": "Come si scrive, con i simboli, ciò che una macchina sa?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-08-albero.jpg",
    "tit": "",
    "alt": "Un albero genealogico dipinto nel Seicento"
   }
  },
  {
   "tipo": "gettoni",
   "titolo": "Pensare è manipolare simboli",
   "gettoni": [],
   "perche": [
    [
     "1956",
     "Il *Logic Theorist*",
     "Newell, Simon e Shaw: un programma che **dimostrava teoremi di logica** applicando regole di inferenza"
    ],
    [
     "shapes",
     "L’ipotesi del sistema fisico di simboli",
     "conservare simboli e trasformarli secondo regole: i mezzi **necessari e sufficienti** per un’azione intelligente"
    ],
    [
     "quote",
     "Nel 1965 Herbert Simon scriveva",
     "«entro vent’anni le macchine saranno capaci di fare qualunque lavoro possa fare un uomo»"
    ]
   ],
   "foto": {
    "src": "assets/foto-slide/cap-08-simon.jpg",
    "tit": "Herbert Simon, 1965",
    "alt": "Copertina di The Shape of Automation for Men and Management di Herbert Simon"
   },
   "occhiello": "8.1 · Nella storia"
  },
  {
   "tipo": "schema",
   "titolo": "La famiglia in fatti e regole",
   "sel": "#s-famiglia",
   "occhiello": "8.1 · Fatti e regole"
  },
  {
   "tipo": "definizione",
   "titolo": "Fatto e regola",
   "frase": "Un **fatto** è un **predicato con i suoi argomenti, senza variabili**: i suoi argomenti sono tutti costanti.\n\nUna **regola** (o **regola di produzione**) è un’**implicazione** che ha come antecedente una **congiunzione di predicati**, le condizioni, e come conseguente **un solo predicato**, la conclusione; le sue variabili valgono implicitamente **«per ogni»**.",
   "parti": [
    [
     "users",
     "Fatto: Genitore(mario, luigi)"
    ]
   ],
   "occhiello": "8.1 · Fatti e regole"
  },
  {
   "tipo": "schema",
   "titolo": "Testa se corpo",
   "sel": "#s-anatomia8",
   "occhiello": "8.1 · Fatti e regole"
  },
  {
   "tipo": "sezione",
   "num": "8.2",
   "titolo": "Il motore inferenziale: in avanti e all'indietro",
   "sotto": "Chi usa fatti e regole per ragionare?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-08-ingranaggi.jpg",
    "tit": "",
    "alt": "Gli ingranaggi di un orologio"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Motore inferenziale",
   "frase": "Un **motore inferenziale** è il componente di un sistema a regole che **applica le regole di inferenza** ai fatti e alle regole della base di conoscenza, **qualunque ne sia il contenuto**, per ricavare fatti nuovi o rispondere a domande.",
   "parti": [
    [
     "cog",
     "Sa applicare regole, ma non sa niente di famiglie, case o malattie"
    ],
    [
     "arrow-right-left",
     "Parte dai fatti o parte dalla domanda"
    ]
   ],
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "gettoni",
   "titolo": "La logica diventa un programma",
   "gettoni": [],
   "perche": [
    [
     "variable",
     "Istanziazione universale",
     "mette delle **costanti** al posto delle variabili di una regola (capitolo 6)"
    ],
    [
     "link",
     "*Modus ponens*",
     "se tutte le condizioni sono tra i fatti, ne **ricava la conclusione** (capitolo 4)"
    ]
   ],
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "definizione",
   "titolo": "*Forward chaining*",
   "frase": "Il ***forward chaining*** (ragionamento in avanti) è la strategia di inferenza **guidata dai dati**: si parte dai fatti, si applicano tutte le regole che possono scattare, si aggiungono le conclusioni e **si ripete finché un giro non aggiunge più niente**.",
   "parti": [
    [
     "house",
     "Il ragionamento a catena della casa smart, ora con le variabili"
    ],
    [
     "repeat",
     "Una regola scatta per ogni combinazione di fatti che la soddisfa"
    ],
    [
     "plus",
     "I fatti ricavati si aggiungono: al giro dopo fanno scattare altre regole"
    ]
   ],
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "anim",
   "titolo": "La casa che ragiona a catena",
   "id": "f-catena",
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "errore",
   "no": "«Il *forward chaining* si ferma appena trova una conclusione.»",
   "si": "Continua finché un giro intero non aggiunge **nessun** fatto nuovo, perché ogni conclusione può far scattare altre regole."
  },
  {
   "tipo": "domanda",
   "testo": "Per sapere se la casa deve avvisare Sara, conviene ricavare tutti i fatti possibili o partire dalla domanda?",
   "risposta": "Se la domanda è una sola, conviene partire dalla domanda: si controllano solo i fatti che servono, e non tutti quelli della base di conoscenza."
  },
  {
   "tipo": "definizione",
   "titolo": "*Backward chaining*",
   "frase": "Il ***backward chaining*** (ragionamento all’indietro) è la strategia di inferenza **guidata dall’obiettivo**: si parte da una domanda, si cerca una regola che abbia quella conclusione, e **le sue condizioni diventano sotto-obiettivi**, da cercare tra i fatti o da trattare a loro volta come domande per altre regole.",
   "parti": [
    [
     "search-check",
     "Si controlla soltanto ciò che serve per rispondere"
    ],
    [
     "git-fork",
     "Un sotto-obiettivo che non è un fatto diventa una domanda per un’altra regola"
    ],
    [
     "circle-x",
     "Se un sotto-obiettivo non si dimostra, la risposta è «no»"
    ]
   ],
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "anim",
   "titolo": "Bisogna avvisare Sara? E Antonio?",
   "id": "f-backward",
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "tabella",
   "titolo": "In avanti o all’indietro?",
   "righe": [
    [
     "",
     "*Forward chaining*",
     "*Backward chaining*"
    ],
    [
     "Parte da",
     "I fatti",
     "Una domanda"
    ],
    [
     "Arriva a",
     "Tutte le conclusioni possibili",
     "La risposta a quella domanda"
    ],
    [
     "Conviene quando",
     "I fatti cambiano e bisogna reagire",
     "C’è una domanda precisa da verificare"
    ],
    [
     "Esempi",
     "Casa smart, sistemi di allarme, monitoraggio",
     "Diagnosi («è influenza?»), «bisogna avvisare Sara?»"
    ]
   ],
   "occhiello": "8.2 · Il motore inferenziale"
  },
  {
   "tipo": "sezione",
   "num": "8.3",
   "titolo": "Pregi e limiti delle regole",
   "sotto": "Che cosa sanno fare le regole, e che cosa no?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-08-bilancia.jpg",
    "tit": "",
    "alt": "Una bilancia a due piatti"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "IA connessionista",
   "frase": "L’**IA connessionista** è l’approccio all’intelligenza artificiale in cui la conoscenza **non è scritta** come regole, ma **appresa da esempi** da una **rete neurale artificiale**: tante unità semplici collegate da connessioni con **pesi numerici**, che si regolano durante l’addestramento.",
   "parti": [
    [
     "images",
     "Riconoscitori di immagini, traduttori automatici, chatbot"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "domanda",
   "testo": "Arriva un’email “H4i v1nt0 un iPh0ne!!”: la ferma prima un filtro a regole o un filtro che ha imparato da milioni di email?",
   "risposta": "Probabilmente quello che ha imparato. La regola cerca «hai vinto» scritto giusto e si fa ingannare dai numeri al posto delle lettere; il filtro che ha imparato ha visto migliaia di email truffaldine scritte in tutti i modi."
  },
  {
   "tipo": "anim",
   "titolo": "Due filtri antispam",
   "id": "f-antispam",
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "gettoni",
   "titolo": "I pregi delle regole",
   "gettoni": [],
   "perche": [
    [
     "eye",
     "Una scatola trasparente",
     "si segue **passo per passo** il ragionamento e si vede quale regola è scattata"
    ],
    [
     "circle-check",
     "Precisione",
     "se le regole e i fatti sono giusti, le conclusioni sono **sicuramente giuste**"
    ],
    [
     "database",
     "Pochi dati",
     "non servono milioni di esempi: basta la conoscenza degli esperti"
    ],
    [
     "shield-check",
     "Certificazione",
     "si controlla regola per regola: aviazione, ferrovie, diritto, banche"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "gettoni",
   "titolo": "Lo chiede anche la legge",
   "gettoni": [],
   "perche": [
    [
     "landmark",
     "*AI Act* (2024)",
     "i sistemi **ad alto rischio** (un prestito, un’assunzione, l’ammissione a una scuola) devono essere **trasparenti** e **sotto il controllo di una persona**"
    ],
    [
     "user-check",
     "Chi subisce una decisione",
     "deve poter capire come è stata presa"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "errore",
   "no": "«Le reti neurali sono meglio delle regole in tutto.»",
   "si": "Dove una decisione va **spiegata, controllata e certificata**, si preferiscono ancora le regole. I due approcci sono bravi in cose diverse."
  },
  {
   "tipo": "gettoni",
   "titolo": "I limiti delle regole",
   "gettoni": [],
   "perche": [
    [
     "lock",
     "Rigidità",
     "funziona solo nei **casi previsti** da chi ha scritto le regole: «H4i v1nt0» passa il filtro"
    ],
    [
     "hourglass",
     "Collo di bottiglia",
     "scrivere le regole è **lento e costoso**: l’**ingegnere della conoscenza** le ricava dagli esperti, che spesso non sanno spiegare come ragionano"
    ],
    [
     "ban",
     "Niente apprendimento",
     "**non migliora con l’esperienza**: una regola sbagliata sbaglia sempre allo stesso modo"
    ],
    [
     "glass-water",
     "Buon senso",
     "le cose «ovvie» sono tantissime (l’acqua bagna) e nessuno riesce a scriverle tutte"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "domanda",
   "testo": "Che cosa è più difficile per un computer: battere il campione del mondo di scacchi o piegare una maglietta?",
   "risposta": "Piegare una maglietta. Il campione di scacchi è stato battuto nel 1997; i robot che piegano bene i vestiti sono ancora una sfida."
  },
  {
   "tipo": "definizione",
   "titolo": "Il paradosso di Moravec",
   "frase": "**Ciò che per noi è difficile, per un computer è facile, e ciò che per noi è facile, per un computer è difficilissimo.**",
   "parti": [
    [
     "quote",
     "Hans Moravec (1988): è facile far giocare un computer a dama come un adulto, difficile dargli le capacità di un bambino di un anno nel vedere e nel muoversi"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "schema",
   "titolo": "Facile per noi, difficile per un computer",
   "sel": "#s-moravec",
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "gettoni",
   "titolo": "Un limite in più per le regole",
   "gettoni": [],
   "perche": [
    [
     "footprints",
     "Vedere e muoversi",
     "li abbiamo affinati in **centinaia di milioni di anni**: li facciamo senza sapere come, e nessuno li sa scrivere in regole"
    ],
    [
     "sigma",
     "Ragionare con i simboli",
     "è una conquista **recente**: lo facciamo un passo alla volta, e per questo sappiamo descriverlo"
    ],
    [
     "images",
     "Riconoscere immagini e voci",
     "è arrivato con l’**IA connessionista**, che impara dagli esempi; muoversi come un bambino resta difficile anche per lei"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "tabella",
   "titolo": "Simbolica e connessionista a confronto",
   "righe": [
    [
     "",
     "IA simbolica",
     "IA connessionista"
    ],
    [
     "La conoscenza",
     "La scrivono le persone",
     "La ricava dagli esempi"
    ],
    [
     "Dati",
     "Pochi",
     "Moltissimi"
    ],
    [
     "Sa spiegarsi?",
     "Sì: mostra le regole",
     "Di solito no: scatola nera"
    ],
    [
     "Casi imprevisti",
     "Si blocca o sbaglia",
     "Spesso se la cava"
    ],
    [
     "Vedere, muoversi (Moravec)",
     "Difficilissimo",
     "Immagini e voci sì, muoversi ancora no"
    ],
    [
     "Sbaglia?",
     "Solo con regole o fatti sbagliati",
     "Sì, in modi difficili da prevedere"
    ],
    [
     "Esempi",
     "Sistemi esperti, DLV, antifrode",
     "Immagini, traduttori, chatbot"
    ]
   ],
   "occhiello": "8.3 · Pregi e limiti"
  },
  {
   "tipo": "gettoni",
   "titolo": "I sistemi esperti",
   "gettoni": [],
   "perche": [
    [
     "briefcase",
     "Anni ’70 e ’80",
     "regole ricavate dagli **specialisti** di un campo ristretto; sanno **spiegare** come arrivano alle conclusioni"
    ],
    [
     "stethoscope",
     "MYCIN (Stanford)",
     "infezioni del sangue e scelta dell’antibiotico: circa **600 regole**, ciascuna con un **fattore di certezza**"
    ],
    [
     "scale",
     "Bravo quanto gli specialisti",
     "ma mai usato negli ospedali: chi sarebbe stato responsabile di un suo errore?"
    ]
   ],
   "foto": {
    "src": "assets/foto-slide/cap-08-mycin.jpg",
    "tit": "MYCIN",
    "alt": "Copertina di Computer-Based Medical Consultations: MYCIN di Edward Shortliffe"
   },
   "occhiello": "8.3 · Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "Gli inverni dell’IA",
   "gettoni": [],
   "perche": [
    [
     "snowflake",
     "Metà anni ’70 e fine anni ’80",
     "le promesse non mantenute fanno crollare la fiducia e i finanziamenti"
    ],
    [
     "briefcase",
     "Il secondo inverno",
     "arriva proprio dopo la stagione dei sistemi esperti"
    ],
    [
     "book",
     "Cyc (1984)",
     "Douglas Lenat prova a scrivere a mano **tutto il buon senso**: dopo milioni di regole il traguardo è ancora lontano"
    ]
   ],
   "occhiello": "8.3 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "8.4",
   "titolo": "Altri modi di rappresentare la conoscenza",
   "sotto": "In quali altri modi si può organizzare la conoscenza?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-08-canarino.jpg",
    "tit": "",
    "alt": "Un canarino giallo su una roccia"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Rete semantica ed ereditarietà",
   "frase": "Una **rete semantica** è un **grafo orientato** in cui i nodi rappresentano **concetti** e gli archi, ciascuno con un’etichetta, rappresentano **relazioni** tra concetti.\n\nL’**ereditarietà** è l’inferenza per cui un concetto **acquisisce le proprietà** dei concetti più generali a cui è collegato da archi «è un».",
   "parti": [
    [
     "arrow-up",
     "«è un»: il canarino è un uccello"
    ],
    [
     "plus",
     "«ha»: l’uccello ha le ali"
    ],
    [
     "repeat",
     "Funziona perché «è un» è transitiva (capitolo 9)"
    ]
   ],
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "domanda",
   "testo": "La rete sa che “il canarino è un uccello” e che “gli uccelli hanno le ali”. Nessuno ha scritto “il canarino ha le ali”: il sistema lo sa?",
   "risposta": "Sì, per ereditarietà: il sistema risale la relazione «è un» e trova la proprietà nel concetto «uccello»."
  },
  {
   "tipo": "anim",
   "titolo": "La rete che eredita",
   "id": "f-rete",
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "anim",
   "titolo": "La rete che risponde",
   "id": "f-rete2",
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "definizione",
   "titolo": "Ontologia",
   "frase": "Un’**ontologia** è una **descrizione formale e condivisa** dei concetti di un campo: le **classi** e le **sottoclassi**, le **relazioni** tra classi, le **istanze** e gli **assiomi**, cioè le regole sempre vere.",
   "parti": [
    [
     "shapes",
     "Classi: malattia, sintomo"
    ],
    [
     "user",
     "Istanze: Mario Rossi"
    ],
    [
     "link",
     "Relazioni: ha come sintomo"
    ],
    [
     "shield-check",
     "Assiomi: regole sempre vere"
    ]
   ],
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "anim",
   "titolo": "Un’ontologia della medicina",
   "id": "f-ontologia",
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "tabella",
   "titolo": "Rete semantica e ontologia",
   "righe": [
    [
     "",
     "Rete semantica",
     "Ontologia"
    ],
    [
     "Che cos’è",
     "Un disegno di concetti e relazioni",
     "Il vocabolario formale di un campo"
    ],
    [
     "Classi e istanze",
     "Non distinte: tutto è un nodo",
     "Distinte: Paziente è una classe, Mario Rossi un’istanza"
    ],
    [
     "Relazioni",
     "Qualunque etichetta, tra qualunque coppia di nodi",
     "Stabilite prima, con le classi che possono collegare"
    ],
    [
     "Controlli",
     "Nessuno",
     "Gli assiomi segnalano le contraddizioni"
    ],
    [
     "Chi la usa",
     "Di solito chi l’ha disegnata",
     "Tanti programmi, con lo stesso significato"
    ]
   ],
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "gettoni",
   "titolo": "I grafi della conoscenza",
   "gettoni": [],
   "perche": [
    [
     "search",
     "Il *Knowledge Graph* di Google (2012)",
     "il riquadro con data di nascita, opere e parenti di una persona famosa"
    ],
    [
     "globe",
     "Wikidata",
     "più di cento milioni di voci: la Gioconda è collegata a Leonardo da Vinci da «creatore» e a Parigi"
    ],
    [
     "layers",
     "Rete semantica + ontologia",
     "i dati sono una rete gigante; le etichette vengono da un’ontologia (Wikidata, schema.org)"
    ],
    [
     "network",
     "Il Web semantico",
     "dati sul web scritti perché anche le macchine possano ragionarci sopra"
    ]
   ],
   "occhiello": "8.4 · Altri modi di rappresentare"
  },
  {
   "tipo": "foto",
   "titolo": "La Gioconda su Wikidata e su Google",
   "foto": [
    {
     "src": "assets/immagini/wikidata-gioconda.png",
     "tit": "Wikidata",
     "alt": "La Gioconda su Wikidata"
    },
    {
     "src": "assets/immagini/google-gioconda.png",
     "tit": "Google",
     "alt": "La Gioconda su Google"
    }
   ],
   "occhiello": "8.4 · Altri modi di rappresentare"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
