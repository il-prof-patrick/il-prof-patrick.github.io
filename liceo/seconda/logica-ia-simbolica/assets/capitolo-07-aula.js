window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "07",
 "titolo": "I limiti della logica classica",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "I limiti della logica classica",
   "sotto": "Dove la logica classica si ferma",
   "foto": {
    "src": "assets/copertine/cap-07.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "7.1",
   "titolo": "Le eccezioni e il ragionamento non monotono",
   "sotto": "Che cosa fa la logica quando una regola ha delle eccezioni?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-07-pinguino.jpg",
    "tit": "",
    "alt": "Un pinguino imperatore sul ghiaccio"
   }
  },
  {
   "tipo": "anim",
   "titolo": "La regola che non finisce mai",
   "id": "f-eccezioni",
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "anim",
   "titolo": "Un pappagallo vola?",
   "id": "f-pappagallo",
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "domanda",
   "testo": "La base di conoscenza ha concluso “Tweety vola”. Poi scopre che Tweety è un pinguino: che cosa deve fare?",
   "risposta": ""
  },
  {
   "tipo": "anim",
   "titolo": "Tweety vola?",
   "id": "f-tweety",
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "definizione",
   "titolo": "Monotono e non monotono",
   "frase": "Una logica è **monotona** se ogni conseguenza logica di un insieme di premesse **resta** conseguenza logica quando si **aggiungono premesse nuove**.\n\nUn ragionamento è **non monotono** se una premessa in più può **far ritirare** una conclusione.",
   "parti": [
    [
     "trending-up",
     "La logica classica è monotona"
    ],
    [
     "undo-2",
     "Il buon senso no"
    ]
   ],
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "definizione",
   "titolo": "Il ragionamento per *default*",
   "frase": "Il **ragionamento per *default*** è un’inferenza che usa regole valide **in mancanza di informazioni contrarie** e **ritira le conclusioni** quando un’eccezione si presenta.",
   "parti": [
    [
     "bird",
     "«Gli uccelli volano», di solito"
    ],
    [
     "undo-2",
     "Ritirata se l’uccello è un pinguino"
    ]
   ],
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "definizione",
   "titolo": "L’ipotesi del mondo chiuso",
   "frase": "L’**ipotesi del mondo chiuso** è l’assunzione per cui ogni fatto che **non si può ricavare** dalla base di conoscenza si considera **falso**.",
   "parti": [
    [
     "train-front",
     "Nell’orario non c’è un treno per Milano alle 10:15: pensiamo che non esista, anche se l’orario non lo dice"
    ],
    [
     "door-closed",
     "Molti sistemi a regole la usano per dire «a meno che non risulti»"
    ]
   ],
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "gettoni",
   "titolo": "I due problemi, risolti",
   "gettoni": [],
   "perche": [
    [
     "list",
     "Le eccezioni nella regola",
     "la regola dice «a meno che non risulti che **non vola**»; le eccezioni diventano **regole a parte** («i pinguini non volano»…), da aggiungere quando le si scopre"
    ],
    [
     "bird",
     "Le negazioni per ogni uccello",
     "con il mondo chiuso basta che ¬Vola(polly) **non risulti**: per Polly basta Uccello(polly)"
    ]
   ],
   "occhiello": "7.1 · Eccezioni e non monotonia"
  },
  {
   "tipo": "errore",
   "no": "«Se la base di conoscenza non sa che Marco è in casa, allora di sicuro Marco non è in casa.»",
   "si": "È un’**ipotesi**, quella del mondo chiuso: comoda, ma sbaglia se la base di conoscenza è incompleta, per esempio se il sensore non ha visto entrare Marco."
  },
  {
   "tipo": "sezione",
   "num": "7.2",
   "titolo": "Tra vero e falso: parole vaghe e incertezza",
   "sotto": "Vero o falso: due valori bastano sempre?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-07-termometro.jpg",
    "tit": "",
    "alt": "Un termometro a 38,7 gradi"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "La logica *fuzzy*",
   "frase": "La **logica *fuzzy*** («sfumata») è una **logica non classica** che rinuncia al principio di **bivalenza**: il valore di verità di una proposizione è un **numero reale tra 0 e 1**, il suo **grado di verità**.",
   "parti": [
    [
     "thermometer",
     "L’acqua a 39 °C è calda «al 70%»"
    ],
    [
     "scale",
     "La logica non classica promessa nel capitolo 1"
    ]
   ],
   "occhiello": "7.2 · Parole vaghe e incertezza"
  },
  {
   "tipo": "domanda",
   "testo": "“L’acqua a 39 gradi è calda”: vera o falsa?",
   "risposta": "Non c’è una risposta netta, perché «calda» è una parola vaga. La logica classica obbliga a scegliere una soglia; la logica *fuzzy* dà un grado di verità."
  },
  {
   "tipo": "widget",
   "titolo": "L’acqua è calda?",
   "w": "calda",
   "occhiello": "7.2 · Parole vaghe e incertezza"
  },
  {
   "tipo": "casi",
   "titolo": "Il «probabilmente»",
   "casi": [
    {
     "testo": "una proposizione è vera o falsa, **non «probabile»**",
     "icona": "scale",
     "tono": "no",
     "etichetta": "Logica classica"
    },
    {
     "testo": "i **fattori di certezza** dei sistemi esperti (capitolo 8) e i modelli basati sulle **probabilità**",
     "icona": "percent",
     "tono": "si",
     "etichetta": "Per l’incertezza"
    }
   ],
   "occhiello": "7.2 · Parole vaghe e incertezza"
  },
  {
   "tipo": "definizione",
   "titolo": "Probabilità",
   "frase": "La **probabilità** di un evento è un **numero tra 0 e 1** che misura **quanto ci si può aspettare** che l’evento si verifichi: 0 se è impossibile, 1 se è certo.",
   "parti": [
    [
     "percent",
     "«Domani pioverà»: vera o falsa, ma oggi non si sa. «70% di pioggia» = 0,7"
    ],
    [
     "trending-up",
     "Cambia con i dati: se il cielo si copre, sale"
    ]
   ],
   "occhiello": "7.2 · Parole vaghe e incertezza"
  },
  {
   "tipo": "errore",
   "no": "«L’acqua calda “al 70%” e il 70% di probabilità di pioggia sono la stessa cosa.»",
   "si": "«Calda» è una parola **vaga**: la logica *fuzzy* dice **quanto è vera**. «Domani pioverà» invece è vera o falsa, ma **non si sa ancora**: la probabilità dice **quanto ci si può aspettare** che lo sia. Vago e incerto sono due cose diverse."
  },
  {
   "tipo": "sezione",
   "num": "7.3",
   "titolo": "I limiti di principio: il sogno di Hilbert",
   "sotto": "Si può ridurre tutta la matematica a un calcolo?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-07-hilbert.jpg",
    "tit": "",
    "alt": "Ritratto di David Hilbert"
   }
  },
  {
   "tipo": "disegno",
   "titolo": "Le tre domande di Hilbert",
   "svg": "<svg viewBox=\"0 0 1136 440\" role=\"img\" aria-label=\"Le tre domande di Hilbert, ognuna con la risposta ancora da scoprire: con le regole di inferenza si dimostra ogni conclusione che segue dalle premesse? Partendo dagli assiomi, si dimostra ogni affermazione vera? Esiste un algoritmo che dice sempre se una conclusione segue?\"><rect x=\"40\" y=\"14\" width=\"1056\" height=\"112\" rx=\"18\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text class=\"f\" x=\"100\" y=\"90\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"700\" fill=\"var(--pl-k)\">1</text><text x=\"160\" y=\"62\" font-size=\"31\" font-weight=\"700\" fill=\"var(--ink)\">Le regole bastano?</text><text x=\"160\" y=\"100\" font-size=\"23\" fill=\"var(--ink)\">a dimostrare ogni conclusione che segue dalle premesse</text><rect x=\"962\" y=\"34\" width=\"104\" height=\"72\" rx=\"12\" fill=\"none\" stroke=\"var(--pl-k)\" stroke-width=\"3\" stroke-dasharray=\"8 6\"/><text class=\"f\" x=\"1014\" y=\"86\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"700\" fill=\"var(--pl-k)\">?</text><g class=\"rv\"><rect x=\"40\" y=\"162\" width=\"1056\" height=\"112\" rx=\"18\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text class=\"f\" x=\"100\" y=\"238\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"700\" fill=\"var(--pl-k)\">2</text><text x=\"160\" y=\"210\" font-size=\"31\" font-weight=\"700\" fill=\"var(--ink)\">Si dimostra ogni verità?</text><text x=\"160\" y=\"248\" font-size=\"23\" fill=\"var(--ink)\">partendo dagli assiomi, ogni affermazione vera</text><rect x=\"962\" y=\"182\" width=\"104\" height=\"72\" rx=\"12\" fill=\"none\" stroke=\"var(--pl-k)\" stroke-width=\"3\" stroke-dasharray=\"8 6\"/><text class=\"f\" x=\"1014\" y=\"234\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"700\" fill=\"var(--pl-k)\">?</text></g><g class=\"rv\"><rect x=\"40\" y=\"310\" width=\"1056\" height=\"112\" rx=\"18\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text class=\"f\" x=\"100\" y=\"386\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"700\" fill=\"var(--pl-k)\">3</text><text x=\"160\" y=\"358\" font-size=\"31\" font-weight=\"700\" fill=\"var(--ink)\">Un algoritmo che decide?</text><text x=\"160\" y=\"396\" font-size=\"23\" fill=\"var(--ink)\">un procedimento meccanico che dica sempre se una conclusione segue</text><rect x=\"962\" y=\"330\" width=\"104\" height=\"72\" rx=\"12\" fill=\"none\" stroke=\"var(--pl-k)\" stroke-width=\"3\" stroke-dasharray=\"8 6\"/><text class=\"f\" x=\"1014\" y=\"382\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"700\" fill=\"var(--pl-k)\">?</text></g></svg>",
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "casi",
   "titolo": "Le due strade del capitolo 4",
   "casi": [
    {
     "testo": "vera **in tutti i casi** in cui lo sono le premesse",
     "icona": "table",
     "tono": "si",
     "etichetta": "Conseguenza logica"
    },
    {
     "testo": "una **catena di regole** dalle premesse alla conclusione",
     "icona": "link",
     "tono": "si",
     "etichetta": "Derivazione"
    }
   ],
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "definizione",
   "titolo": "Logica corretta e completa",
   "frase": "Una logica, con le sue regole di inferenza, è **corretta** se **tutto ciò che si dimostra** è **conseguenza logica** delle premesse.\n\nÈ **completa** se **tutto ciò che è conseguenza logica** delle premesse **si può dimostrare**.",
   "parti": [
    [
     "shield-check",
     "Corretta: le regole non sbagliano mai"
    ],
    [
     "circle-check",
     "Completa: le regole bastano"
    ]
   ],
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "anim",
   "titolo": "Corretta e completa",
   "id": "f-corcom",
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "linea",
   "titolo": "Prima domanda: sì",
   "punti": [
    [
     "1921",
     "Emil Post: la logica proposizionale è **corretta e completa**"
    ],
    [
     "1929",
     "Kurt Gödel: anche la logica dei predicati lo è. Il **secondo ordine** («ogni proprietà», capitolo 6) invece no"
    ]
   ],
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "definizione",
   "titolo": "Teoria",
   "frase": "Una **teoria** (o sistema di assiomi) è un insieme di formule prese come punto di partenza, gli **assiomi**, da cui si ricavano le altre con le regole di inferenza.\n\nÈ **coerente** se non dimostra una formula e anche la sua negazione; è **completa** se, per ogni formula chiusa, dimostra **o la formula o la sua negazione**.",
   "parti": [
    [
     "ruler",
     "La geometria di Euclide"
    ],
    [
     "book-open",
     "Anche una base di conoscenza: fatti e regole fanno da assiomi"
    ],
    [
     "triangle-alert",
     "Logica completa e teoria completa: due cose diverse"
    ]
   ],
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "gettoni",
   "titolo": "Seconda domanda: no",
   "gettoni": [],
   "perche": [
    [
     "1931",
     "Il teorema di incompletezza",
     "qualunque insieme di assiomi si scelga, resta qualche affermazione vera che **non si dimostra**: ogni teoria coerente **abbastanza potente**, cioè capace di esprimere somme e prodotti di numeri, è **incompleta**"
    ],
    [
     "circle-help",
     "Non un difetto della logica",
     "la logica dei predicati è completa; il limite vale per le teorie, anche per le basi di conoscenza abbastanza ricche"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Kurt_G%C3%B6del.png",
    "tit": "Kurt Gödel",
    "alt": "Kurt Gödel"
   },
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "anim",
   "titolo": "La frase di Gödel",
   "id": "f-godel",
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "errore",
   "no": "«Gödel ha dimostrato che la matematica è sbagliata.»",
   "si": "Ha dimostrato che in ogni teoria coerente abbastanza potente **esistono affermazioni vere che non si possono dimostrare**. La matematica non è sbagliata: è incompleta."
  },
  {
   "tipo": "errore",
   "no": "«Gödel ha dimostrato che la logica è incompleta.»",
   "si": "La **logica dei predicati è completa**: lo ha dimostrato Gödel stesso nel 1929. Incomplete sono certe **teorie**, cioè certi insiemi di assiomi scritti con quella logica."
  },
  {
   "tipo": "definizione",
   "titolo": "Decidibile e indecidibile",
   "frase": "Un problema è **decidibile** se esiste un **algoritmo** che, **in ogni caso**, si ferma e risponde correttamente **sì** o **no**; altrimenti è **indecidibile**.\n\nÈ **semidecidibile** se un algoritmo risponde **sì** quando la risposta è sì, ma quando è no **può non fermarsi mai**.",
   "parti": [
    [
     "circle-help",
     "Il problema: «questa conclusione segue da queste premesse?»"
    ]
   ],
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "gettoni",
   "titolo": "Terza domanda: no",
   "gettoni": [],
   "perche": [
    [
     "1936",
     "Church e Turing",
     "non può esistere un programma che dica sempre se una conclusione segue"
    ],
    [
     "infinity",
     "Il problema dell’arresto",
     "Turing partì da qui: nessun programma dice sempre se un programma qualsiasi **si ferma** o **va avanti all’infinito**"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg",
    "tit": "Alan Turing",
    "alt": "Alan Turing"
   },
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "anim",
   "titolo": "Cercare una dimostrazione",
   "id": "f-cerca",
   "occhiello": "7.3 · I limiti di principio"
  },
  {
   "tipo": "tabella",
   "titolo": "Le tre risposte",
   "righe": [
    [
     "",
     "Logica proposizionale",
     "Logica dei predicati"
    ],
    [
     "1. Corretta e completa?",
     "Sì (Post, 1921)",
     "Sì (Gödel, 1929)"
    ],
    [
     "2. Dagli assiomi si dimostra ogni affermazione vera?",
     "**Sì**: non è abbastanza potente da contenere l’aritmetica in nessun modo (il limite di Gödel non si presenta)",
     "**No**, per le teorie abbastanza potenti da esprimere somme e prodotti di numeri (Gödel, 1931)"
    ],
    [
     "3. Decidibile?",
     "**Sì**: la tavola ha 2ⁿ righe e prima o poi risponde",
     "**No**: solo semidecidibile (Church e Turing, 1936)"
    ]
   ],
   "occhiello": "7.3 · I limiti di principio"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
