window.AULA = {
 "modulo": "Logica e IA simbolica",
 "n": "05",
 "titolo": "La logica dei predicati",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "La logica dei predicati",
   "sotto": "Oggetti, proprietà e relazioni",
   "foto": {
    "src": "assets/copertine/cap-05.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "sezione",
   "num": "5.1",
   "titolo": "Quando le proposizioni non bastano",
   "sotto": "Che cosa non vede la logica proposizionale dentro una frase?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-05-scatola.jpg",
    "tit": "",
    "alt": "Una scatola di cartone aperta"
   }
  },
  {
   "tipo": "anim",
   "titolo": "Aprire i blocchi",
   "id": "f-blocchi",
   "occhiello": "5.1 · La logica dei predicati"
  },
  {
   "tipo": "definizione",
   "titolo": "La logica dei predicati",
   "frase": "La **logica dei predicati** (o **logica del primo ordine**) è la parte della logica classica che **analizza la struttura interna delle proposizioni**.\n\nVi distingue gli **oggetti** di cui si parla, le loro **proprietà** e le **relazioni** tra loro, e con i **quantificatori** («per ogni», «esiste», capitolo 6) parla di molti oggetti in una volta.",
   "parti": [
    [
     "layers",
     "«Del primo ordine»: i quantificatori parlano soltanto di **oggetti**, non di proprietà (quello è il **secondo ordine**)"
    ]
   ],
   "occhiello": "5.1 · La logica dei predicati"
  },
  {
   "tipo": "casi",
   "titolo": "Una sola regola per tutti",
   "casi": [
    {
     "testo": "una proposizione per ogni persona, «Marco è in casa», «Anna è in casa», «Luca è in casa»…, e **una regola diversa per ciascuna**",
     "icona": "list",
     "tono": "no",
     "etichetta": "Logica proposizionale"
    },
    {
     "titolo": "InCasa(x)",
     "testo": "**una sola regola vale per tutti**: per questo le basi di conoscenza si scrivono con la logica dei predicati",
     "tono": "si",
     "etichetta": "Logica dei predicati"
    }
   ],
   "aClic": true,
   "occhiello": "5.1 · La logica dei predicati"
  },
  {
   "tipo": "sezione",
   "num": "5.2",
   "titolo": "Il linguaggio dei predicati",
   "sotto": "Per parlare di oggetti servono simboli nuovi: quali?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-05-genitore.jpg",
    "tit": "",
    "alt": "Una madre con il suo bambino"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "I simboli della logica dei predicati",
   "frase": "Una **costante** è un simbolo che indica **un oggetto determinato**.\n\nUna **variabile** è un simbolo che può indicare **un oggetto qualsiasi**.\n\nUn **predicato** è un simbolo che, applicato a un numero fissato di argomenti, forma una frase vera o falsa: con un argomento esprime una **proprietà**, con più argomenti una **relazione**.",
   "parti": [
    [
     "tag",
     "Costanti: anna, roma, 7 · con la minuscola"
    ],
    [
     "variable",
     "Variabili: x, y, z · come la x in algebra"
    ],
    [
     "shapes",
     "Predicati: Abbonato(anna), Genitore(anna, marco) · con la maiuscola"
    ]
   ],
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "schema",
   "titolo": "Il predicato e i suoi argomenti",
   "sel": "#s-anatomia",
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "tabella",
   "titolo": "Uno, due, tre argomenti",
   "fissa": 1,
   "righe": [
    [
     "Argomenti",
     "Esempio",
     "Che cosa dice"
    ],
    [
     "1 (proprietà)",
     "Abbonato(anna)",
     "Anna è abbonata"
    ],
    [
     "2 (relazione)",
     "Genitore(anna, marco)",
     "Anna è genitore di Marco"
    ],
    [
     "3 (relazione)",
     "Tra(firenze, bologna, roma)",
     "Firenze sta tra Bologna e Roma"
    ]
   ],
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "disegno",
   "titolo": "L’ordine degli argomenti",
   "svg": "<svg viewBox=\"0 0 1136 440\" role=\"img\" aria-label=\"Genitore(anna, marco): la freccia va da Anna a Marco, Anna è genitore di Marco. Genitore(marco, anna): la freccia va da Marco ad Anna. Le due formule sono diverse: l’ordine degli argomenti conta.\"><defs><marker id=\"or-fr\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--brand-600)\"/></marker></defs><rect x=\"40\" y=\"48\" width=\"500\" height=\"84\" rx=\"42\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text class=\"f\" x=\"290\" y=\"102\" text-anchor=\"middle\" font-size=\"36\" fill=\"var(--ink)\">Genitore(<tspan font-weight=\"700\" fill=\"var(--pl-k)\">anna</tspan>, marco)</text><circle cx=\"700\" cy=\"90\" r=\"54\" fill=\"var(--pl-tinta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"700\" y=\"99\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\">Anna</text><circle cx=\"1000\" cy=\"90\" r=\"54\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"1000\" y=\"99\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\">Marco</text><path d=\"M758 90 H938\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#or-fr)\"/><text x=\"850\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--pl-k)\">è genitore di</text><g class=\"rv\"><rect x=\"40\" y=\"228\" width=\"500\" height=\"84\" rx=\"42\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text class=\"f\" x=\"290\" y=\"282\" text-anchor=\"middle\" font-size=\"36\" fill=\"var(--ink)\">Genitore(<tspan font-weight=\"700\" fill=\"var(--pl-k)\">marco</tspan>, anna)</text><circle cx=\"700\" cy=\"270\" r=\"54\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"700\" y=\"279\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\">Anna</text><circle cx=\"1000\" cy=\"270\" r=\"54\" fill=\"var(--pl-tinta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"1000\" y=\"279\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"600\" fill=\"var(--ink)\">Marco</text><path d=\"M942 270 H762\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#or-fr)\"/><text x=\"850\" y=\"252\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--pl-k)\">è genitore di</text><text x=\"290\" y=\"196\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"700\" fill=\"var(--errore-ink)\">≠</text></g><g class=\"rv\"><text class=\"f\" x=\"568\" y=\"412\" text-anchor=\"middle\" font-size=\"34\" fill=\"var(--ink)\">L’<tspan font-weight=\"700\" fill=\"var(--pl-k)\">ordine degli argomenti</tspan> conta</text></g></svg>",
   "occhiello": "5.2 · Il linguaggio dei predicati"
  },
  {
   "tipo": "domanda",
   "testo": "Segue(luca, giulia): vuol dire anche che Giulia segue Luca?",
   "risposta": "No. Dice che Luca segue Giulia (per esempio su Instagram); Giulia può non seguire Luca. L’ordine degli argomenti cambia il significato."
  },
  {
   "tipo": "gettoni",
   "titolo": "Frege e la nascita della logica moderna",
   "gettoni": [],
   "perche": [
    [
     "1848–1925",
     "Il matematico tedesco Gottlob Frege",
     "il fondatore della logica moderna"
    ],
    [
     "1879",
     "L’*Ideografia*",
     "inventa la logica dei predicati e i quantificatori: «tutti» e «qualcuno» scritti con simboli"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Young_frege.jpg",
    "tit": "Gottlob Frege",
    "alt": "Gottlob Frege"
   },
   "occhiello": "5.2 · Nella storia"
  },
  {
   "tipo": "gettoni",
   "titolo": "Peano e i simboli della matematica",
   "gettoni": [],
   "perche": [
    [
     "1858–1932",
     "Il matematico italiano Giuseppe Peano",
     "professore a Torino: voleva scrivere tutta la matematica con simboli precisi"
    ],
    [
     "sigma",
     "∈ ed ∃: segni che usiamo ancora oggi",
     "«appartiene a» ed «esiste»"
    ],
    [
     "users",
     "Bertrand Russell",
     "quello del paradosso del barbiere, partì dai lavori di Frege e Peano"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Giuseppe_Peano.jpg",
    "tit": "Giuseppe Peano",
    "alt": "Giuseppe Peano"
   },
   "occhiello": "5.2 · Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "5.3",
   "titolo": "Formule aperte e insiemi",
   "sotto": "«x è maggiore di 3»: è vera o falsa?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-05-puzzle.jpg",
    "tit": "",
    "alt": "Un puzzle a metà, con i buchi dei pezzi mancanti"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "La formula aperta",
   "frase": "Una **formula aperta** è una formula in cui compare almeno una **variabile non legata** da «per ogni» o da «esiste» (una variabile *libera*, capitolo 6).\n\n**Non è una proposizione**, ma **lo diventa** quando al posto di ogni variabile si mette un oggetto del dominio.",
   "parti": [
    [
     "circle-check",
     "«7 è maggiore di 3»: vera"
    ],
    [
     "circle-x",
     "«2 è maggiore di 3»: falsa"
    ]
   ],
   "occhiello": "5.3 · Formule aperte e insiemi"
  },
  {
   "tipo": "flusso",
   "titolo": "Dalla formula aperta alla proposizione",
   "blocchi": [
    {
     "titolo": "x è maggiore di 3",
     "testo": "formula aperta: né vera né falsa",
     "icona": "square-dashed"
    },
    {
     "titolo": "7 è maggiore di 3",
     "testo": "proposizione: **vera**",
     "icona": "circle-check",
     "tono": "fine"
    }
   ],
   "frecce": [
    "x = 7"
   ],
   "occhiello": "5.3 · Formule aperte e insiemi"
  },
  {
   "tipo": "tabella",
   "titolo": "I connettivi come operazioni tra insiemi",
   "fissa": 0,
   "righe": [
    [
     "Connettivo",
     "Operazione tra insiemi",
     "Nel diagramma"
    ],
    [
     "P(x) ∧ Q(x)",
     "intersezione P ∩ Q",
     "la parte comune ai due cerchi"
    ],
    [
     "P(x) ∨ Q(x)",
     "unione P ∪ Q",
     "tutto ciò che sta in almeno un cerchio"
    ],
    [
     "¬P(x)",
     "complementare",
     "tutto ciò che sta fuori dal cerchio P"
    ],
    [
     "P(x) ⊕ Q(x)",
     "differenza simmetrica",
     "i due cerchi senza la parte comune"
    ],
    [
     "P(x) → Q(x) per ogni x",
     "inclusione P ⊆ Q",
     "il cerchio P sta dentro il cerchio Q: Roma dentro l’Italia (capitolo 4)"
    ]
   ],
   "occhiello": "5.3 · Formule aperte e insiemi"
  },
  {
   "tipo": "anim",
   "titolo": "La classe e gli insiemi",
   "id": "f-insiemi",
   "occhiello": "5.3 · Formule aperte e insiemi"
  },
  {
   "tipo": "errore",
   "no": "«“x è maggiore di 3” è falsa.»",
   "si": "Non è né vera né falsa: è una **formula aperta**, non una proposizione. Diventa vera o falsa solo quando al posto di x si mette un numero."
  },
  {
   "tipo": "sezione",
   "num": "5.4",
   "titolo": "Interpretazioni e mondi",
   "sotto": "La stessa formula può essere vera in un mondo e falsa in un altro?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-05-blocchi.jpg",
    "tit": "",
    "alt": "Blocchi di legno da costruzione"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "L’interpretazione",
   "frase": "Un’**interpretazione** è la scelta di un **dominio** e di un **significato** per i simboli: a ogni costante si assegna un **oggetto** del dominio, a ogni predicato la **proprietà** o la **relazione** che esprime.",
   "parti": [
    [
     "moon",
     "InCasa(marco) è vera stasera"
    ],
    [
     "sun",
     "e falsa domattina"
    ],
    [
     "table",
     "Nella logica proposizionale: una riga della tavola di verità"
    ]
   ],
   "occhiello": "5.4 · Interpretazioni e mondi"
  },
  {
   "tipo": "flusso",
   "titolo": "Una base di conoscenza descrive un mondo",
   "blocchi": [
    {
     "titolo": "Il mondo",
     "testo": "una casa, una famiglia, uno zoo",
     "icona": "globe"
    },
    {
     "titolo": "La descrizione",
     "testo": "un elenco di formule **vere in quel mondo**",
     "icona": "list"
    },
    {
     "titolo": "Il ragionamento",
     "testo": "sulla descrizione, non sul mondo reale: se è **sbagliata o incompleta**, anche le conclusioni lo saranno",
     "icona": "cog",
     "tono": "fine"
    }
   ],
   "occhiello": "5.4 · Interpretazioni e mondi"
  },
  {
   "tipo": "foto",
   "titolo": "*Tarski’s World*",
   "foto": [
    {
     "src": "https://www.gradegrinder.net/images/static-page-img/Tarskis-main-win7.png",
     "tit": "Tarski’s World",
     "alt": "Tarski's World"
    }
   ],
   "occhiello": "5.4 · Interpretazioni e mondi"
  },
  {
   "tipo": "widget",
   "titolo": "Il mondo dei blocchi",
   "w": "blocchi",
   "occhiello": "5.4 · Interpretazioni e mondi"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
