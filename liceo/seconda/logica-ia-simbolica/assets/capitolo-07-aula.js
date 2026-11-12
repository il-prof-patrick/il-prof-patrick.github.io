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
   "titolo": "Le eccezioni",
   "sotto": "«Tutti gli uccelli volano»: e i pinguini?",
   "icona": "bird"
  },
  {
   "tipo": "anim",
   "titolo": "La regola che non finisce mai",
   "id": "f-eccezioni",
   "msg": "Ogni eccezione va **scritta a mano nella condizione**, e chi scrive la regola deve conoscerle tutte in anticipo",
   "occhiello": "7.1 · Le eccezioni"
  },
  {
   "tipo": "sezione",
   "num": "7.2",
   "titolo": "Il pinguino: mondo chiuso e ragionamento non monotono",
   "sotto": "Tweety è un uccello, quindi vola. Poi si scopre che è un pinguino: e adesso?",
   "icona": "trending-up"
  },
  {
   "tipo": "definizione",
   "titolo": "Monotono e non monotono",
   "frase": "Una logica è **monotona** se ogni conseguenza logica di un insieme di premesse **resta** conseguenza logica quando si **aggiungono premesse nuove**. Un ragionamento è **non monotono** se una premessa in più può **far ritirare** una conclusione.",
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
   "parafrasi": "Nella logica classica un fatto nuovo non toglie mai una conclusione già ricavata.",
   "occhiello": "7.2 · Mondo chiuso e non monotonia"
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
   "parafrasi": "Regole che valgono «di solito, salvo eccezioni»: per questo il ragionamento per *default* è non monotono.",
   "occhiello": "7.2 · Mondo chiuso e non monotonia"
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
   "occhiello": "7.2 · Mondo chiuso e non monotonia"
  },
  {
   "tipo": "definizione",
   "titolo": "L’ipotesi del mondo chiuso",
   "frase": "L’**ipotesi del mondo chiuso** è l’assunzione per cui ogni formula atomica che **non si può ricavare** dalla base di conoscenza si considera **falsa**.",
   "parti": [
    [
     "train-front",
     "Un treno per Milano alle 10:15 non è in orario: non esiste"
    ],
    [
     "door-closed",
     "Molti sistemi a regole la usano per dire «a meno che non risulti»"
    ]
   ],
   "parafrasi": "Ciò che non risulta, non è.",
   "occhiello": "7.2 · Mondo chiuso e non monotonia"
  },
  {
   "tipo": "codice",
   "titolo": "La regola del pinguino in DLV",
   "msg": "Con il mondo chiuso la regola diventa semplice (capitolo 9)",
   "html": "<span class=\"k\">vola</span>(<span class=\"s\">X</span>) <span class=\"k\">:-</span> <span class=\"k\">uccello</span>(<span class=\"s\">X</span>), <span class=\"k\">not</span> <span class=\"k\">pinguino</span>(<span class=\"s\">X</span>).",
   "note": [
    [
     "bird",
     "«X vola se X è un uccello…»"
    ],
    [
     "door-closed",
     "«…e **non risulta** che X sia un pinguino»"
    ]
   ],
   "occhiello": "7.2 · Mondo chiuso e non monotonia"
  },
  {
   "tipo": "errore",
   "no": "«Se la base di conoscenza non sa che Marco è in casa, allora di sicuro Marco non è in casa.»",
   "si": "È un’**ipotesi**, quella del mondo chiuso: comoda, ma sbaglia se la base di conoscenza è incompleta, per esempio se il sensore non ha visto entrare Marco."
  },
  {
   "tipo": "sezione",
   "num": "7.3",
   "titolo": "Tra vero e falso: parole vaghe e probabilità",
   "sotto": "Vero o falso: due valori bastano sempre?",
   "icona": "thermometer"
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
   "parafrasi": "Le parole vaghe, «caldo», «alto», «vicino», non costringono più a scegliere una soglia.",
   "occhiello": "7.3 · Parole vaghe e probabilità"
  },
  {
   "tipo": "linea",
   "titolo": "La logica *fuzzy* al lavoro",
   "punti": [
    [
     "1965",
     "l’ingegnere Lotfi Zadeh propone la logica *fuzzy*"
    ],
    [
     "1987",
     "la metropolitana di Sendai, in Giappone, frena e accelera dolcemente con un controllo *fuzzy*"
    ],
    [
     "Oggi",
     "lavatrici, condizionatori e altri controlli automatici"
    ]
   ],
   "occhiello": "7.3 · Parole vaghe e probabilità"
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
   "msg": "Logica classica: un gradino a 40 °C. Logica *fuzzy*: una rampa",
   "occhiello": "7.3 · Parole vaghe e probabilità"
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
   "occhiello": "7.3 · Parole vaghe e probabilità"
  },
  {
   "tipo": "sezione",
   "num": "7.4",
   "titolo": "Che cosa può fare un algoritmo",
   "sotto": "Le regole bastano a dimostrare tutto ciò che segue? E un programma può sempre dire se una conclusione segue?",
   "icona": "cpu"
  },
  {
   "tipo": "casi",
   "titolo": "Due strade, la stessa risposta?",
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
   "msg": "Le due strade del capitolo 4",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "definizione",
   "titolo": "Logica corretta e completa",
   "frase": "Una logica, con le sue regole di inferenza, è **corretta** se **tutto ciò che si dimostra** è **conseguenza logica** delle premesse; è **completa** se **tutto ciò che è conseguenza logica** delle premesse **si può dimostrare**.",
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
   "parafrasi": "Le due strade danno sempre la stessa risposta. Nella logica dei predicati, al posto delle righe della tavola, i casi sono le interpretazioni.",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "linea",
   "titolo": "Che cosa è stato dimostrato",
   "punti": [
    [
     "1921",
     "Emil Post: la logica proposizionale è **corretta e completa**"
    ],
    [
     "1929",
     "Kurt Gödel: anche la logica dei predicati lo è"
    ]
   ],
   "riga": "Le logiche del secondo ordine, che parlano anche di «ogni proprietà», non sono complete.",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "definizione",
   "titolo": "Decidibile e indecidibile",
   "frase": "Un problema è **decidibile** se esiste un **algoritmo** che, **in ogni caso**, si ferma e risponde correttamente **sì** o **no**; altrimenti è **indecidibile**. È **semidecidibile** se un algoritmo risponde **sì** quando la risposta è sì, ma quando è no **può non fermarsi mai**.",
   "parti": [
    [
     "circle-help",
     "Il problema: «questa conclusione segue da queste premesse?»"
    ]
   ],
   "parafrasi": "Decidibile: basta un programma per avere sempre la risposta, prima o poi.",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "gettoni",
   "titolo": "Semidecidibile, grazie alla completezza",
   "gettoni": [],
   "perche": [
    [
     "circle-check",
     "Se la conclusione segue",
     "una dimostrazione esiste, e provando tutte le derivazioni prima o poi la si trova"
    ],
    [
     "infinity",
     "Se non segue",
     "il programma potrebbe cercare per sempre, senza mai poter dire «no»"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg",
    "tit": "Alan Turing",
    "alt": "Alan Turing"
   },
   "msg": "Nel 1936 Alonzo Church e Alan Turing: nessun programma dice sempre se una conclusione segue",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "tabella",
   "titolo": "Decidibile o no?",
   "righe": [
    [
     "",
     "Logica proposizionale",
     "Logica dei predicati"
    ],
    [
     "Corretta e completa?",
     "sì (Post, 1921)",
     "sì (Gödel, 1929)"
    ],
    [
     "Decidibile?",
     "**sì**: la tavola ha 2ⁿ righe e prima o poi risponde",
     "**no**: solo semidecidibile (Church e Turing, 1936)"
    ]
   ],
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "definizione",
   "titolo": "Teoria",
   "frase": "Una **teoria** (o sistema di assiomi) è un insieme di formule prese come punto di partenza, gli **assiomi**, da cui si ricavano le altre con le regole di inferenza. È **coerente** se non dimostra una formula e anche la sua negazione; è **completa** se, per ogni formula chiusa, dimostra **o la formula o la sua negazione**.",
   "parti": [
    [
     "ruler",
     "La geometria di Euclide, l’aritmetica"
    ],
    [
     "triangle-alert",
     "Logica completa e teoria completa: due cose diverse"
    ]
   ],
   "parafrasi": "Gli assiomi sono le premesse fisse da cui si dimostrano tutti i teoremi.",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "gettoni",
   "titolo": "Il teorema di incompletezza",
   "gettoni": [],
   "perche": [
    [
     "puzzle",
     "Ogni teoria coerente",
     "abbastanza potente da contenere l’aritmetica è incompleta"
    ],
    [
     "circle-help",
     "Affermazioni vere",
     "che non si possono dimostrare dentro quella teoria"
    ],
    [
     "shield-check",
     "Non un difetto della logica",
     "la logica dei predicati è completa"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Kurt_G%C3%B6del.png",
    "tit": "Kurt Gödel",
    "alt": "Kurt Gödel"
   },
   "msg": "Kurt Gödel, 1931",
   "occhiello": "7.4 · Che cosa può fare un algoritmo"
  },
  {
   "tipo": "errore",
   "no": "«Gödel ha dimostrato che la matematica è sbagliata.»",
   "si": "Ha dimostrato che in ogni teoria coerente abbastanza potente **esistono affermazioni vere che non si possono dimostrare**. La matematica non è sbagliata: è incompleta."
  },
  {
   "tipo": "errore",
   "no": "«Gödel ha dimostrato che la logica è incompleta.»",
   "si": "La **logica dei predicati è completa**: lo ha dimostrato Gödel stesso nel 1929. Incomplete sono le **teorie** coerenti abbastanza potenti da contenere l’aritmetica."
  }
 ],
 "stile": "schema"
};
