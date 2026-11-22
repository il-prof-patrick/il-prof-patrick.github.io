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
   "sotto": "In un’implicazione, che cosa basta e che cosa serve?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-04-colosseo.jpg",
    "tit": "",
    "alt": "Il Colosseo, a Roma"
   }
  },
  {
   "tipo": "anatomia",
   "titolo": "Il regolamento della scuola",
   "codice": "«se hai almeno 18 anni, puoi giustificarti da solo»",
   "parti": [
    [
     "se",
     "un’implicazione",
     "p → q"
    ],
    [
     "hai almeno 18 anni",
     "p",
     "l’antecedente"
    ],
    [
     "puoi giustificarti da solo",
     "q",
     "il conseguente"
    ]
   ],
   "occhiello": "4.1 · Necessaria e sufficiente"
  },
  {
   "tipo": "definizione",
   "titolo": "Condizione sufficiente e condizione necessaria",
   "frase": "In un’implicazione vera p → q, l’antecedente p è **condizione sufficiente** per q: la verità di p **garantisce** quella di q.\n\nIl conseguente q è **condizione necessaria** per p: se q è falsa, **p non può essere vera**.",
   "occhiello": "4.1 · Necessaria e sufficiente"
  },
  {
   "tipo": "schema",
   "titolo": "Roma e l’Italia",
   "sel": "#s-roma",
   "occhiello": "4.1 · Necessaria e sufficiente"
  },
  {
   "tipo": "disegno",
   "titolo": "Necessaria e sufficiente insieme",
   "svg": "<svg viewBox=\"0 0 1136 440\" role=\"img\" aria-label=\"Divisibile per 2 e pari. Da divisibile per 2 a pari: basta, ogni numero divisibile per 2 è pari. Da pari a divisibile per 2: serve, ogni numero pari è divisibile per 2. Insieme: un numero è pari se e solo se è divisibile per 2.\">\n <defs><marker id=\"bs-fr\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--brand-600)\"/></marker></defs>\n <text x=\"568\" y=\"82\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink-muted)\">ogni numero divisibile per 2 è pari</text>\n <rect x=\"60\" y=\"120\" width=\"340\" height=\"110\" rx=\"55\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n <text class=\"f\" x=\"230\" y=\"187\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" fill=\"var(--ink)\">divisibile per 2</text>\n <rect x=\"736\" y=\"120\" width=\"340\" height=\"110\" rx=\"55\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n <text class=\"f\" x=\"906\" y=\"187\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" fill=\"var(--ink)\">pari</text>\n <path d=\"M404 152 H726\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#bs-fr)\"/>\n <text x=\"568\" y=\"138\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"700\" fill=\"var(--pl-k)\">basta</text>\n <g class=\"rv\">\n  <path d=\"M732 198 H410\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#bs-fr)\"/>\n  <text x=\"568\" y=\"232\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"700\" fill=\"var(--pl-k)\">serve</text>\n  <text x=\"568\" y=\"286\" text-anchor=\"middle\" font-size=\"25\" fill=\"var(--ink-muted)\">ogni numero pari è divisibile per 2</text>\n </g>\n <g class=\"rv\">\n  <text class=\"f\" x=\"568\" y=\"374\" text-anchor=\"middle\" font-size=\"36\" fill=\"var(--ink)\">Un numero è pari <tspan font-weight=\"700\" fill=\"var(--pl-k)\">se e solo se</tspan> è divisibile per 2</text>\n  <text x=\"568\" y=\"420\" text-anchor=\"middle\" font-size=\"24\" fill=\"var(--ink-muted)\">l’implicazione nei due sensi: la <tspan font-weight=\"700\" fill=\"var(--pl-k)\">doppia implicazione</tspan> del capitolo 2</text>\n </g>\n</svg>",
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
   "sotto": "Da un’implicazione si costruiscono altre tre frasi: dicono la stessa cosa?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-04-gatto.jpg",
    "tit": "",
    "alt": "Un gatto seduto, con le sue quattro zampe"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "Inversa, contraria, contronominale",
   "frase": "Data un’implicazione p → q, si chiama **inversa** l’implicazione **q → p**, che scambia antecedente e conseguente.\n\nLa **contraria** è l’implicazione **¬p → ¬q**, che li nega.\n\nLa **contronominale** è l’implicazione **¬q → ¬p**, che li scambia e li nega.",
   "occhiello": "4.2 · Inversa, contraria, contronominale"
  },
  {
   "tipo": "schema",
   "titolo": "Solo la contronominale",
   "sel": "#s-quadrato",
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
   "sotto": "Come si controlla che una conclusione segue dalle premesse?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-04-timbro.jpg",
    "tit": "",
    "alt": "Un timbro di legno e la sua impronta"
   }
  },
  {
   "tipo": "definizione",
   "titolo": "La conseguenza logica",
   "frase": "Una formula C è **conseguenza logica** di alcune formule, le premesse, se **in ogni riga** della tavola di verità in cui **le premesse sono tutte vere** è vera anche C.",
   "parti": [
    [
     "history",
     "È la validità del capitolo 1: è impossibile che le premesse siano vere e la conclusione falsa"
    ],
    [
     "table-2",
     "Con le tavole di verità del capitolo 3 si controlla caso per caso"
    ]
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "flusso",
   "titolo": "Il controllo con la tavola",
   "blocchi": [
    {
     "titolo": "Le colonne",
     "testo": "una per ogni **premessa** e una per la **conclusione proposta**",
     "icona": "columns-3"
    },
    {
     "titolo": "Le righe che contano",
     "testo": "solo quelle con **le premesse tutte vere**: nelle altre il ragionamento non parte nemmeno",
     "icona": "filter"
    },
    {
     "titolo": "Il verdetto",
     "testo": "se in tutte queste righe la conclusione è vera, la conclusione **segue** dalle premesse",
     "icona": "circle-check",
     "tono": "fine"
    }
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "disegno",
   "titolo": "Il *modus ponens* con la tavola",
   "svg": "<svg viewBox=\"0 0 1136 500\" role=\"img\" aria-label=\"Tavola di verità con le colonne delle premesse e della conclusione\"><path d=\"M212 120 V106 H360 V120\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"286\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">PREMESSE</text><path d=\"M412 120 V106 H478 V120\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"445\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">CONCLUSIONE</text><text class=\"f\" x=\"45\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink-muted)\">p</text><rect x=\"10\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"10\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"10\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"10\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"127\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink-muted)\">q</text><rect x=\"92\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"92\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"92\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"92\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"245\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">p → q</text><rect x=\"210\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"210\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"210\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"210\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"327\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">p</text><rect x=\"292\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"292\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"292\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"292\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"445\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">q</text><rect x=\"410\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"410\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"410\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"410\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><g><rect x=\"580\" y=\"44\" width=\"5\" height=\"56\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"68\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Premesse</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">p</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">→</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan> <tspan>e</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">p</tspan><tspan>,</tspan> <tspan>conclusione</tspan> <tspan>proposta</tspan></text><text x=\"600\" y=\"100\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan><tspan>.</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"8\" y=\"246\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"246\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"246\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"246\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"246\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"8\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"580\" y=\"128\" width=\"5\" height=\"56\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"152\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Le</tspan> <tspan>premesse</tspan> <tspan>sono</tspan> <tspan>vere</tspan> <tspan>insieme</tspan> <tspan>in</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">una</tspan></text><text x=\"600\" y=\"184\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">sola</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">riga</tspan><tspan>,</tspan> <tspan>quella</tspan> <tspan>con</tspan> <tspan>p</tspan> <tspan>vero</tspan> <tspan>e</tspan> <tspan>q</tspan> <tspan>vero.</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"365\" width=\"474\" height=\"64\" rx=\"6\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"4\"/><text x=\"386\" y=\"407\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">⇒</text><rect x=\"580\" y=\"212\" width=\"5\" height=\"120\" rx=\"2\" fill=\"var(--brand-600)\"/><text x=\"600\" y=\"236\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Lì</tspan> <tspan>anche</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">è</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">vera</tspan><tspan>:</tspan> <tspan>q</tspan> <tspan>è</tspan> <tspan>conseguenza</tspan></text><text x=\"600\" y=\"268\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>logica</tspan> <tspan>delle</tspan> <tspan>premesse.</tspan> <tspan>Lo</tspan> <tspan>schema</tspan> <tspan>è</tspan></text><text x=\"600\" y=\"300\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">valido</tspan><tspan>,</tspan> <tspan>qualunque</tspan> <tspan>cosa</tspan> <tspan>ci</tspan> <tspan>sia</tspan> <tspan>al</tspan> <tspan>posto</tspan></text><text x=\"600\" y=\"332\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>di</tspan> <tspan>p</tspan> <tspan>e</tspan> <tspan>di</tspan> <tspan>q.</tspan></text></g><g class=\"rv\"><rect x=\"580\" y=\"360\" width=\"5\" height=\"88\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"384\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>In</tspan> <tspan>quella</tspan> <tspan>riga</tspan> <tspan>è</tspan> <tspan>vera</tspan> <tspan>anche</tspan> <tspan>p,</tspan> <tspan>ma</tspan> <tspan>p</tspan> <tspan>è</tspan></text><text x=\"600\" y=\"416\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>già</tspan> <tspan>una</tspan> <tspan>premessa:</tspan> <tspan>la</tspan> <tspan>conclusione</tspan> <tspan>utile</tspan> <tspan>è</tspan></text><text x=\"600\" y=\"448\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>quella</tspan> <tspan>che</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">prima</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">non</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">si</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">sapeva</tspan><tspan>,</tspan> <tspan>cioè</tspan> <tspan>q.</tspan></text></g></svg>",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "definizione",
   "titolo": "Il controesempio",
   "frase": "Un **controesempio** a un argomento è un **caso** in cui **le premesse sono tutte vere** e **la conclusione è falsa**. Ne basta **uno** per dimostrare che l’argomento non è valido.",
   "parti": [
    [
     "search-x",
     "Lo stesso controllo dice anche quando una conclusione **non** segue: basta **una sola riga sbagliata**"
    ]
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "disegno",
   "titolo": "Perché da p → q e q non si ricava p",
   "svg": "<svg viewBox=\"0 0 1136 500\" role=\"img\" aria-label=\"Tavola di verità con le colonne delle premesse e della conclusione\"><path d=\"M212 120 V106 H360 V120\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"286\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">PREMESSE</text><path d=\"M412 120 V106 H478 V120\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"445\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">CONCLUSIONE</text><text class=\"f\" x=\"45\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink-muted)\">p</text><rect x=\"10\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"10\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"10\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"10\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"127\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink-muted)\">q</text><rect x=\"92\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"92\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"92\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"92\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"245\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">p → q</text><rect x=\"210\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"210\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"210\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"210\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"327\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">q</text><rect x=\"292\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"292\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"292\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"292\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"445\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">p</text><rect x=\"410\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"410\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"410\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"410\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><g><rect x=\"580\" y=\"18\" width=\"5\" height=\"56\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"42\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Premesse</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">p</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">→</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan> <tspan>e</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan><tspan>,</tspan> <tspan>conclusione</tspan> <tspan>proposta</tspan></text><text x=\"600\" y=\"74\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">p</tspan><tspan>.</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"8\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"580\" y=\"102\" width=\"5\" height=\"56\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"126\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Le</tspan> <tspan>premesse</tspan> <tspan>sono</tspan> <tspan>vere</tspan> <tspan>insieme</tspan> <tspan>in</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">due</tspan></text><text x=\"600\" y=\"158\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">righe</tspan><tspan>.</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"365\" width=\"474\" height=\"64\" rx=\"6\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"4\"/><text x=\"386\" y=\"407\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">⇒</text><rect x=\"580\" y=\"186\" width=\"5\" height=\"56\" rx=\"2\" fill=\"var(--brand-600)\"/><text x=\"600\" y=\"210\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Nella</tspan> <tspan>riga</tspan> <tspan>con</tspan> <tspan>p</tspan> <tspan>vero</tspan> <tspan>e</tspan> <tspan>q</tspan> <tspan>vero</tspan> <tspan>anche</tspan> <tspan>p</tspan> <tspan>è</tspan></text><text x=\"600\" y=\"242\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>vera…</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"241\" width=\"474\" height=\"64\" rx=\"6\" fill=\"none\" stroke=\"var(--errore-ink)\" stroke-width=\"4\"/><text x=\"386\" y=\"283\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">✗</text><rect x=\"580\" y=\"270\" width=\"5\" height=\"88\" rx=\"2\" fill=\"var(--errore-ink)\"/><text x=\"600\" y=\"294\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>…ma</tspan> <tspan>nella</tspan> <tspan>riga</tspan> <tspan>con</tspan> <tspan>p</tspan> <tspan>falso</tspan> <tspan>e</tspan> <tspan>q</tspan> <tspan>vero</tspan> <tspan>(p</tspan> <tspan>→</tspan></text><text x=\"600\" y=\"326\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>q</tspan> <tspan>è</tspan> <tspan>vera</tspan> <tspan>a</tspan> <tspan>vuoto)</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">p</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">è</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">falsa</tspan><tspan>:</tspan> <tspan>è</tspan> <tspan>un</tspan></text><text x=\"600\" y=\"358\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">controesempio</tspan><tspan>,</tspan> <tspan>quindi</tspan> <tspan>p</tspan> <tspan>non</tspan> <tspan>segue.</tspan></text></g><g class=\"rv\"><rect x=\"580\" y=\"386\" width=\"5\" height=\"88\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"410\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>A</tspan> <tspan>parole:</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">Fido</tspan> <tspan>ha</tspan> <tspan>quattro</tspan> <tspan>zampe</tspan> <tspan>(q</tspan></text><text x=\"600\" y=\"442\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>vera),</tspan> <tspan>ma</tspan> <tspan>è</tspan> <tspan>un</tspan> <tspan>cane:</tspan> <tspan>non</tspan> <tspan>è</tspan> <tspan>un</tspan> <tspan>gatto</tspan> <tspan>(p</tspan></text><text x=\"600\" y=\"474\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>falsa).</tspan></text></g></svg>",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "disegno",
   "titolo": "Con qualunque connettivo",
   "svg": "<svg viewBox=\"0 0 1136 500\" role=\"img\" aria-label=\"Tavola di verità con le colonne delle premesse e della conclusione\"><path d=\"M212 120 V106 H360 V120\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"286\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">PREMESSE</text><path d=\"M412 120 V106 H478 V120\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/><text x=\"445\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">CONCLUSIONE</text><text class=\"f\" x=\"45\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink-muted)\">p</text><rect x=\"10\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"10\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"10\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"10\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"45\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"127\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink-muted)\">q</text><rect x=\"92\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"92\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"92\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"92\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"127\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"245\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">p ∨ q</text><rect x=\"210\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"210\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"210\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"210\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"245\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><text class=\"f\" x=\"327\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">¬p</text><rect x=\"292\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"292\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"292\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"292\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"327\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><text class=\"f\" x=\"445\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"600\" fill=\"var(--ink)\">q</text><rect x=\"410\" y=\"186\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"222\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"410\" y=\"248\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"284\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><rect x=\"410\" y=\"310\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"346\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">F</text><rect x=\"410\" y=\"372\" width=\"70\" height=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/><text class=\"f\" x=\"445\" y=\"408\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">V</text><g><rect x=\"580\" y=\"70\" width=\"5\" height=\"120\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"94\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Il</tspan> <tspan>controllo</tspan> <tspan>funziona</tspan> <tspan>con</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">qualunque</tspan></text><text x=\"600\" y=\"126\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">connettivo</tspan><tspan>:</tspan> <tspan>ogni</tspan> <tspan>premessa</tspan> <tspan>ha</tspan> <tspan>la</tspan> <tspan>sua</tspan></text><text x=\"600\" y=\"158\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>colonna.</tspan> <tspan>Premesse</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">p</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">∨</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan> <tspan>e</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">¬p</tspan><tspan>,</tspan></text><text x=\"600\" y=\"190\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>conclusione</tspan> <tspan>proposta</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan><tspan>.</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"184\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"8\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"308\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"8\" y=\"370\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"90\" y=\"370\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"208\" y=\"370\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"290\" y=\"370\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"408\" y=\"370\" width=\"74\" height=\"54\" fill=\"var(--pl-fondo)\" fill-opacity=\".78\"/><rect x=\"580\" y=\"218\" width=\"5\" height=\"88\" rx=\"2\" fill=\"var(--pl-filo)\"/><text x=\"600\" y=\"242\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>¬p</tspan> <tspan>è</tspan> <tspan>vera</tspan> <tspan>solo</tspan> <tspan>con</tspan> <tspan>p</tspan> <tspan>falso;</tspan> <tspan>di</tspan> <tspan>queste</tspan></text><text x=\"600\" y=\"274\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>righe,</tspan> <tspan>p</tspan> <tspan>∨</tspan> <tspan>q</tspan> <tspan>è</tspan> <tspan>vera</tspan> <tspan>solo</tspan> <tspan>in</tspan> <tspan>quella</tspan> <tspan>con</tspan> <tspan>q</tspan></text><text x=\"600\" y=\"306\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>vero.</tspan></text></g><g class=\"rv\"><rect x=\"8\" y=\"241\" width=\"474\" height=\"64\" rx=\"6\" fill=\"none\" stroke=\"var(--brand-600)\" stroke-width=\"4\"/><text x=\"386\" y=\"283\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--brand-600)\">⇒</text><rect x=\"580\" y=\"334\" width=\"5\" height=\"88\" rx=\"2\" fill=\"var(--brand-600)\"/><text x=\"600\" y=\"358\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>Le</tspan> <tspan>premesse</tspan> <tspan>sono</tspan> <tspan>vere</tspan> <tspan>insieme</tspan> <tspan>in</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">una</tspan></text><text x=\"600\" y=\"390\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan font-weight=\"700\" fill=\"var(--pl-k)\">sola</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">riga</tspan><tspan>,</tspan> <tspan>e</tspan> <tspan>lì</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">q</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">è</tspan> <tspan font-weight=\"700\" fill=\"var(--pl-k)\">vera</tspan><tspan>:</tspan> <tspan>q</tspan> <tspan>è</tspan></text><text x=\"600\" y=\"422\" font-size=\"26\" fill=\"var(--ink)\" text-anchor=\"start\"><tspan>conseguenza</tspan> <tspan>logica</tspan> <tspan>di</tspan> <tspan>p</tspan> <tspan>∨</tspan> <tspan>q</tspan> <tspan>e</tspan> <tspan>¬p.</tspan></text></g></svg>",
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "definizione",
   "titolo": "Gli stampi sempre validi",
   "frase": "Uno schema in cui la conclusione è **conseguenza logica** delle premesse **qualunque formula si metta al posto delle lettere** si chiama **regola di inferenza**.\n\nBasta controllarlo **una volta** con la tavola, e poi vale **per sempre**.",
   "parti": [
    [
     "stamp",
     "Sono gli «stampi» validi del capitolo 1"
    ],
    [
     "cog",
     "Sono gli strumenti del *motore inferenziale* (capitolo 8)"
    ]
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "tabella",
   "titolo": "Le regole di inferenza",
   "fissa": 1,
   "righe": [
    [
     "Regola",
     "Schema",
     "Esempio"
    ],
    [
     "***modus ponens***",
     "p → q, p ∴ q",
     "«Se è sera e fuori è buio serve la luce; è sera e fuori è buio; quindi serve la luce»"
    ],
    [
     "***modus tollens***",
     "p → q, ¬q ∴ ¬p",
     "«Se fosse entrato dalla porta, la serratura sarebbe rotta; la serratura è intatta; quindi non è entrato dalla porta»"
    ],
    [
     "**sillogismo ipotetico**",
     "p → q, q → r ∴ p → r",
     "«Se piove prendo l’ombrello; se prendo l’ombrello non mi bagno; quindi se piove non mi bagno»"
    ],
    [
     "**sillogismo disgiuntivo**",
     "p ∨ q, ¬p ∴ q",
     "«Il ladro è entrato dalla porta o dalla finestra; non dalla porta; quindi dalla finestra»"
    ]
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "tabella",
   "titolo": "Le regole di inferenza",
   "fissa": 1,
   "righe": [
    [
     "Regola",
     "Schema",
     "Esempio"
    ],
    [
     "**introduzione della congiunzione**",
     "p, q ∴ p ∧ q",
     "«È sera; fuori è buio; quindi è sera e fuori è buio»"
    ],
    [
     "**eliminazione della congiunzione**",
     "p ∧ q ∴ p",
     "«È sera e fuori è buio; quindi è sera»"
    ],
    [
     "**introduzione della disgiunzione**",
     "p ∴ p ∨ q",
     "«Ho la tessera; quindi ho la tessera o un documento»"
    ]
   ],
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "casi",
   "titolo": "Due regole già viste all’opera",
   "casi": [
    {
     "titolo": "p → q, p ∴ q",
     "testo": "è proprio ciò che fa la **casa smart** quando una regola scatta: c’è la regola, ci sono i fatti, e la casa ricava la conclusione",
     "tono": "si",
     "etichetta": "*Modus ponens*"
    },
    {
     "titolo": "p → q, q → r ∴ p → r",
     "testo": "è il **ragionamento a catena** del capitolo 1: da «sera e buio → serve la luce» e «serve la luce e qualcuno in casa → accendi», dalla sera alle luci accese",
     "tono": "si",
     "etichetta": "Sillogismo ipotetico"
    }
   ],
   "aClic": true,
   "occhiello": "4.3 · Le regole di inferenza"
  },
  {
   "tipo": "sezione",
   "num": "4.4",
   "titolo": "La derivazione",
   "sotto": "C’è un’altra strada, oltre a provare tutte le righe della tavola?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-04-lente.jpg",
    "tit": "",
    "alt": "Una lente d’ingrandimento sulla pagina di un libro"
   }
  },
  {
   "tipo": "casi",
   "titolo": "Due strade per la stessa domanda",
   "casi": [
    {
     "testo": "controlla la conseguenza logica in modo sicuro, ma **le righe sono 2ⁿ**: con molte variabili diventano troppe",
     "icona": "table-2",
     "tono": "forse",
     "etichetta": "La tavola"
    },
    {
     "testo": "invece di provare tutti i casi, **applica le regole di inferenza** una dopo l’altra",
     "icona": "link",
     "tono": "si",
     "etichetta": "La derivazione"
    }
   ],
   "aClic": true,
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "definizione",
   "titolo": "La derivazione",
   "frase": "Una **derivazione** (o **dimostrazione**) di una conclusione da certe premesse è una **sequenza finita di formule** in cui ognuna è **una premessa** oppure è **ottenuta dalle formule precedenti con una regola di inferenza**, e l’ultima è la conclusione.",
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "anim",
   "titolo": "L’indagine del detective",
   "id": "f-detective",
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "widget",
   "titolo": "Quale regola?",
   "w": "regole",
   "occhiello": "4.4 · La derivazione"
  },
  {
   "tipo": "sezione",
   "num": "4.5",
   "titolo": "Deduzione, induzione e abduzione",
   "sotto": "Non tutti i ragionamenti sono deduzioni: in quali altri modi si ragiona?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-04-fagioli.jpg",
    "tit": "",
    "alt": "Una manciata di fagioli bianchi"
   }
  },
  {
   "tipo": "gettoni",
   "titolo": "Peirce e i fagioli",
   "gettoni": [],
   "perche": [
    [
     "1839–1914",
     "Il filosofo e logico americano Charles S. Peirce",
     ""
    ],
    [
     "1878",
     "Un articolo con l’esempio del sacco di fagioli",
     "il primo a distinguere con chiarezza i tre tipi di ragionamento"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Charles_Sanders_Peirce.jpg",
    "tit": "Charles S. Peirce",
    "alt": "Charles S. Peirce"
   },
   "occhiello": "4.5 · Nella storia"
  },
  {
   "tipo": "casi",
   "titolo": "Regola, caso, risultato",
   "casi": [
    {
     "testo": "un’affermazione generale: «tutti i fagioli di questo sacco sono bianchi»",
     "icona": "scroll-text",
     "tono": "",
     "etichetta": "Regola · p → q"
    },
    {
     "testo": "un oggetto particolare rientra nella regola: «questi fagioli vengono da questo sacco»",
     "icona": "package-open",
     "tono": "",
     "etichetta": "Caso · p"
    },
    {
     "testo": "la proprietà che quell’oggetto ha: «questi fagioli sono bianchi»",
     "icona": "bean",
     "tono": "",
     "etichetta": "Risultato · q"
    }
   ],
   "aClic": true,
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "definizione",
   "titolo": "Deduzione, induzione e abduzione",
   "frase": "Deduzione, induzione e abduzione sono tre tipi di **inferenza**, che si distinguono per il pezzo che ricavano.\n\nLa **deduzione** ricava il **risultato** dalla regola e dal caso.\n\nL’**induzione** ricava la **regola generale** da tanti casi di cui si conosce il risultato.\n\nL’**abduzione** ricava il **caso**, cioè l’**ipotesi che meglio spiega** un risultato osservato, dalla regola e dal risultato.",
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "anim",
   "titolo": "I fagioli di Peirce",
   "id": "f-fagioli",
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "anim",
   "titolo": "Il tacchino induttivista",
   "id": "f-tacchino",
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "casi",
   "titolo": "Un solo esempio, tre pezzi",
   "casi": [
    {
     "testo": "«chi nasce a Roma è italiano»",
     "icona": "scroll-text",
     "tono": "",
     "etichetta": "Regola · p → q"
    },
    {
     "testo": "«Mario è nato a Roma»",
     "icona": "map-pin",
     "tono": "",
     "etichetta": "Caso · p"
    },
    {
     "testo": "«Mario è italiano»",
     "icona": "id-card",
     "tono": "",
     "etichetta": "Risultato · q"
    }
   ],
   "aClic": true,
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "tabella",
   "titolo": "I tre ragionamenti a confronto",
   "righe": [
    [
     "",
     "Parte da",
     "Arriva a",
     "Nell’IA"
    ],
    [
     "**Deduzione**",
     "una regola e un caso: «chi nasce a Roma è italiano» e «Mario è nato a Roma»",
     "un risultato: «Mario è italiano»",
     "l’IA simbolica, che applica regole"
    ],
    [
     "**Induzione**",
     "tanti casi e i loro risultati: «Mario è nato a Roma ed è italiano», «Giulia è nata a Roma ed è italiana», …",
     "una regola generale: «chi nasce a Roma è italiano»",
     "l’apprendimento automatico, che ricava regole dagli esempi"
    ],
    [
     "**Abduzione**",
     "una regola e un risultato osservato: «chi nasce a Roma è italiano» e «Mario è italiano»",
     "un caso, la spiegazione più probabile: «Mario è nato a Roma»",
     "i sistemi di diagnosi"
    ]
   ],
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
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
     "La conclusione è",
     "**certa**: il risultato è conseguenza logica della regola e del caso, quindi, se queste premesse sono vere, non può essere falso",
     "**probabile**: basta un caso che non rispetta la regola per smentirla (una persona nata a Roma da genitori stranieri, che non è italiana)",
     "**probabile**: basta scoprire un’altra spiegazione dello stesso risultato per smentirla (Mario è nato a Milano)"
    ],
    [
     "Quanto è potente",
     "poco: non dice niente che non fosse già nelle premesse",
     "molto: una regola che vale anche per i casi mai visti",
     "moltissimo: un’idea nuova, che prima non c’era, per spiegare il fatto"
    ]
   ],
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "disegno",
   "titolo": "Certezza e potenza",
   "svg": "<svg viewBox=\"0 0 1136 440\" role=\"img\" aria-label=\"Deduzione, induzione, abduzione. La conclusione è certa, probabile, probabile: la certezza cala. La potenza è poca, molta, moltissima: cresce. Più un ragionamento dice di nuovo, meno è sicuro.\">\n <defs><marker id=\"cp-fr1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--brand-600)\"/></marker><marker id=\"cp-fr2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--accent-ink)\"/></marker></defs>\n <text class=\"f\" x=\"330\" y=\"50\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"var(--ink)\">Deduzione</text>\n <text class=\"f\" x=\"630\" y=\"50\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"var(--ink)\">Induzione</text>\n <text class=\"f\" x=\"930\" y=\"50\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"var(--ink)\">Abduzione</text>\n <text x=\"40\" y=\"132\" font-size=\"18\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--pl-k)\">CERTEZZA</text>\n <rect x=\"240\" y=\"92\" width=\"180\" height=\"62\" rx=\"6\" fill=\"var(--pl-tinta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n <text x=\"330\" y=\"133\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"var(--pl-k)\">certa</text>\n <rect x=\"540\" y=\"92\" width=\"180\" height=\"62\" rx=\"6\" fill=\"var(--pl-carta)\" stroke=\"var(--accent-ink)\" stroke-width=\"3\" stroke-dasharray=\"9 7\"/>\n <text x=\"630\" y=\"133\" text-anchor=\"middle\" font-size=\"28\" fill=\"var(--ink)\">probabile</text>\n <rect x=\"840\" y=\"92\" width=\"180\" height=\"62\" rx=\"6\" fill=\"var(--pl-carta)\" stroke=\"var(--accent-ink)\" stroke-width=\"3\" stroke-dasharray=\"9 7\"/>\n <text x=\"930\" y=\"133\" text-anchor=\"middle\" font-size=\"28\" fill=\"var(--ink)\">probabile</text>\n <path d=\"M1010 186 H262\" stroke=\"var(--brand-600)\" stroke-width=\"4\" marker-end=\"url(#cp-fr1)\"/>\n <text x=\"636\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--pl-k)\">più sicuro</text>\n <g class=\"rv\">\n  <text x=\"40\" y=\"284\" font-size=\"18\" font-weight=\"700\" letter-spacing=\"2\" fill=\"var(--accent-ink)\">POTENZA</text>\n  <text x=\"330\" y=\"288\" text-anchor=\"middle\" font-size=\"24\" fill=\"var(--ink)\">poco</text>\n  <text x=\"630\" y=\"291\" text-anchor=\"middle\" font-size=\"33\" fill=\"var(--ink)\">molto</text>\n  <text x=\"930\" y=\"295\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"var(--ink)\">moltissimo</text>\n  <path d=\"M262 330 H1010\" stroke=\"var(--accent-ink)\" stroke-width=\"4\" marker-end=\"url(#cp-fr2)\"/>\n  <text x=\"636\" y=\"320\" text-anchor=\"middle\" font-size=\"22\" fill=\"var(--accent-ink)\">dice di più</text>\n </g>\n <g class=\"rv\">\n  <text class=\"f\" x=\"568\" y=\"410\" text-anchor=\"middle\" font-size=\"36\" font-style=\"italic\" fill=\"var(--ink)\">più un ragionamento dice di nuovo, <tspan font-weight=\"700\" fill=\"var(--pl-k)\">meno è sicuro</tspan></text>\n </g>\n</svg>",
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "domanda",
   "testo": "«Il medico vede febbre e mal di gola e dice “è influenza”»: ha fatto un ragionamento valido?",
   "risposta": "No: è un’abduzione. Ha scelto la spiegazione più probabile, che potrebbe essere sbagliata: per questo a volte servono altri esami."
  },
  {
   "tipo": "casi",
   "titolo": "L’abduzione e lo schema non valido",
   "casi": [
    {
     "titolo": "p → q, q ∴ p",
     "testo": "lo **schema non valido** del 4.3: «chi ha l’influenza ha la febbre; ho la febbre; quindi ho l’influenza». La febbre può avere tante altre cause",
     "tono": "no",
     "etichetta": "Non è valida"
    },
    {
     "testo": "**usata con prudenza**, è il modo in cui medici e detective scelgono l’ipotesi da verificare",
     "icona": "stethoscope",
     "tono": "forse",
     "etichetta": "Ma è utile"
    }
   ],
   "aClic": true,
   "occhiello": "4.5 · Deduzione, induzione, abduzione"
  },
  {
   "tipo": "sezione",
   "num": "4.6",
   "titolo": "Le fallacie",
   "sotto": "Come si riconosce un ragionamento che sembra valido ma non lo è?",
   "icona": "layers",
   "foto": {
    "src": "assets/foto-slide/cap-04-strada.jpg",
    "tit": "",
    "alt": "Una strada bagnata dalla pioggia"
   }
  },
  {
   "tipo": "domanda",
   "testo": "“Se piove, la strada è bagnata”. La strada è bagnata: quindi piove?",
   "risposta": ""
  },
  {
   "tipo": "disegno",
   "titolo": "La strada è bagnata: quindi piove?",
   "svg": "<svg viewBox=\"0 0 1136 440\" role=\"img\" aria-label=\"Piove porta a strada bagnata. All'indietro no: la strada bagnata non porta per forza a piove, perché possono aver lavato la strada o si può essere rotto un tubo. È un'affermazione del conseguente.\">\n <defs><marker id=\"sb-fr\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--brand-600)\"/></marker><marker id=\"sb-fr2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--errore-ink)\"/></marker></defs>\n <rect x=\"40\" y=\"160\" width=\"260\" height=\"100\" rx=\"50\" fill=\"var(--pl-carta)\" stroke=\"var(--brand-600)\" stroke-width=\"3\"/>\n <text class=\"f\" x=\"170\" y=\"222\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" fill=\"var(--ink)\">piove</text>\n <rect x=\"780\" y=\"160\" width=\"330\" height=\"100\" rx=\"50\" fill=\"var(--pl-campo)\"/>\n <text class=\"f\" x=\"945\" y=\"222\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" fill=\"var(--pl-chiaro)\">strada bagnata</text>\n <path d=\"M300 210 H770\" stroke=\"var(--brand-600)\" stroke-width=\"5\" marker-end=\"url(#sb-fr)\"/>\n <g class=\"rv\">\n  <path d=\"M840 160 C720 40 420 40 278 154\" stroke=\"var(--errore-ink)\" stroke-width=\"4\" stroke-dasharray=\"10 9\" fill=\"none\" marker-end=\"url(#sb-fr2)\"/>\n  <circle cx=\"565\" cy=\"70\" r=\"26\" fill=\"var(--pl-carta)\" stroke=\"var(--errore-ink)\" stroke-width=\"3\"/>\n  <text x=\"565\" y=\"81\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"var(--errore-ink)\">✗</text>\n  <text x=\"608\" y=\"40\" font-size=\"24\" fill=\"var(--errore-ink)\">non necessariamente</text>\n </g>\n <g class=\"rv\">\n  <rect x=\"470\" y=\"340\" width=\"320\" height=\"72\" rx=\"36\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/>\n  <text x=\"630\" y=\"384\" text-anchor=\"middle\" font-size=\"23\" fill=\"var(--ink)\">hanno lavato la strada</text>\n  <rect x=\"830\" y=\"340\" width=\"280\" height=\"72\" rx=\"36\" fill=\"var(--pl-carta)\" stroke=\"var(--pl-filo)\" stroke-width=\"2\"/>\n  <text x=\"970\" y=\"384\" text-anchor=\"middle\" font-size=\"23\" fill=\"var(--ink)\">si è rotto un tubo</text>\n  <path d=\"M690 340 L860 270\" stroke=\"var(--ink-muted)\" stroke-width=\"3\" marker-end=\"url(#sb-fr)\"/>\n  <path d=\"M970 340 V272\" stroke=\"var(--ink-muted)\" stroke-width=\"3\" marker-end=\"url(#sb-fr)\"/>\n </g>\n <g class=\"rv\">\n  <text class=\"f\" x=\"40\" y=\"370\" font-size=\"30\" fill=\"var(--ink)\">È un’<tspan font-weight=\"700\" fill=\"var(--pl-k)\">affermazione</tspan></text>\n  <text class=\"f\" x=\"40\" y=\"408\" font-size=\"30\" font-weight=\"700\" fill=\"var(--pl-k)\">del conseguente</text>\n </g>\n</svg>",
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "definizione",
   "titolo": "Le fallacie",
   "frase": "Una **fallacia** è un **argomento non valido** che **ha l’apparenza di un argomento valido**.\n\nÈ **formale** se l’errore sta nella **forma**: lo schema non è valido, ma somiglia a una regola di inferenza.\n\nÈ **informale** se l’errore sta nel **contenuto**: le premesse sono false, non c’entrano con la conclusione o non bastano a sostenerla.",
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "tabella",
   "titolo": "Le fallacie formali",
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
     "«Se piove la strada è bagnata; la strada è bagnata; quindi piove»"
    ],
    [
     "**negazione dell’antecedente**",
     "p → q, ¬p ∴ ¬q",
     "il *modus tollens*, ma nega l’antecedente",
     "«Se studi passi la verifica; non hai studiato; quindi non la passi» (magari la passi lo stesso)"
    ],
    [
     "**affermazione di un disgiunto**",
     "p ∨ q, p ∴ ¬q",
     "il sillogismo disgiuntivo, ma legge l’OR come uno XOR (capitolo 2)",
     "«Per entrare serve la tessera o un documento; ho la tessera; quindi non ho un documento»"
    ]
   ],
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "casi",
   "titolo": "Si smontano con un controesempio",
   "casi": [
    {
     "titolo": "p → q, q ∴ p",
     "testo": "è lo schema smontato nel 4.3 (Fido ha quattro zampe, quindi è un gatto) ed è la forma dell’abduzione (4.5): **ora ha un nome**",
     "tono": "no",
     "etichetta": "Affermazione del conseguente"
    },
    {
     "testo": "si smontano allo stesso modo, con un **controesempio**: una riga della tavola in cui le premesse sono vere e la conclusione è falsa",
     "icona": "search-x",
     "tono": "no",
     "etichetta": "Le altre due"
    }
   ],
   "aClic": true,
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "tabella",
   "titolo": "Le fallacie informali",
   "righe": [
    [
     "Fallacia",
     "Esempio",
     "Perché non regge"
    ],
    [
     "**falso dilemma**",
     "«O mi passi i compiti o non sei un vero amico»",
     "presenta come uno XOR due sole possibilità, quando ce ne sono altre: si può essere amici e dire di no"
    ],
    [
     "**generalizzazione affrettata**",
     "«Ho perso tre partite con questo personaggio: è il più scarso del gioco»",
     "è un’induzione fatta con pochissimi esempi: tre partite dicono poco, magari erano avversari forti"
    ],
    [
     "***post hoc*** (falsa causa)",
     "«Ho guardato la partita con la maglia fortunata e abbiamo vinto: domenica la rimetto»",
     "scambia la correlazione per una causa: che due cose capitino insieme non vuol dire che una causi l’altra"
    ]
   ],
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "tabella",
   "titolo": "Le fallacie informali",
   "righe": [
    [
     "Fallacia",
     "Esempio",
     "Perché non regge"
    ],
    [
     "**bias del sopravvissuto**",
     "«Tanti miliardari hanno lasciato l’università: lasciarla aiuta ad avere successo»",
     "guarda solo chi ce l’ha fatta: i tantissimi che hanno lasciato e non sono diventati ricchi non finiscono sui giornali"
    ],
    [
     "**euristica della disponibilità**",
     "«Meglio andare in macchina che in aereo: al telegiornale parlano sempre di incidenti aerei»",
     "giudica quanto è probabile una cosa da quanto è facile ricordarne un esempio: un incidente aereo fa notizia per giorni, i tanti incidenti stradali no, eppure in auto il rischio è molto più alto"
    ]
   ],
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "widget",
   "titolo": "Valido o fallacia?",
   "w": "fallacie",
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "errore",
   "no": "«Tutti i campioni bevono questa bibita: se la bevo divento un campione.»",
   "si": "È un’**affermazione del conseguente** («campione → beve la bibita; bevo la bibita; quindi sono un campione») e insieme una **falsa causa**: la pubblicità fa passare per una causa del successo una cosa che, al massimo, lo accompagna."
  },
  {
   "tipo": "flusso",
   "titolo": "Le fallacie e i sistemi a regole",
   "blocchi": [
    {
     "titolo": "La regola",
     "testo": "la sceglie una persona, e può sceglierla **sbagliata**: «se nel testo c’è “gratis”, è spam»",
     "icona": "pencil-line"
    },
    {
     "titolo": "Il ragionamento",
     "testo": "il sistema applica solo regole di inferenza valide: **niente fallacie formali**",
     "icona": "cog"
    },
    {
     "titolo": "L’errore",
     "testo": "la regola non la mette mai in dubbio: scarta anche l’avviso della scuola sulla **visita gratuita al museo**",
     "icona": "mail-x",
     "tono": "no"
    }
   ],
   "occhiello": "4.6 · Le fallacie"
  },
  {
   "tipo": "disegno",
   "titolo": "Come distinguereste un lupo da un husky?",
   "occhiello": "4.6 · Domanda per la classe",
   "svg": "<svg viewBox=\"0 0 1060 390\" role=\"img\" aria-label=\"Quattro foto di lupi, su prati e boschi, e quattro foto di husky, tutti sulla neve.\"><text x=\"255\" y=\"34\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" letter-spacing=\"3\" fill=\"var(--pl-k)\">LUPI</text><a href=\"https://commons.wikimedia.org/wiki/File:Iberian_Wolf_AdF_001.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-lupo-1.jpg\" x=\"0\" y=\"46\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><a href=\"https://commons.wikimedia.org/wiki/File:Mexican_Wolf_2_yfb-edit_1.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-lupo-2.jpg\" x=\"260\" y=\"46\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><a href=\"https://commons.wikimedia.org/wiki/File:Scandinavian_grey_wolf_Canis_lupus.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-lupo-3.jpg\" x=\"0\" y=\"223\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><a href=\"https://commons.wikimedia.org/wiki/File:Canis_lupus_Ernstbrunn.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-lupo-4.jpg\" x=\"260\" y=\"223\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><text x=\"805\" y=\"34\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" letter-spacing=\"3\" fill=\"var(--pl-k)\">HUSKY</text><a href=\"https://commons.wikimedia.org/wiki/File:Siberian-husky-1291343_1920.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-husky-1.jpg\" x=\"550\" y=\"46\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><a href=\"https://commons.wikimedia.org/wiki/File:Siberian_Husky_bi-eyed_Flickr.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-husky-2.jpg\" x=\"810\" y=\"46\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><a href=\"https://commons.wikimedia.org/wiki/File:Siberian_Husky_sable.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-husky-3.jpg\" x=\"550\" y=\"223\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a><a href=\"https://commons.wikimedia.org/wiki/File:Siberian_Husky_agouti.jpg\" target=\"_blank\" rel=\"noopener\"><image href=\"assets/foto-slide/cap-04-husky-4.jpg\" x=\"810\" y=\"223\" width=\"250\" height=\"167\" preserveAspectRatio=\"xMidYMid meet\"/></a></svg>",
   "risposta": "Un modello può guardare solo lo sfondo: **neve → husky**."
  },
  {
   "tipo": "casi",
   "titolo": "Quando un modello impara male",
   "casi": [
    {
     "concetto": "Il modello collega due cose che negli esempi capitano spesso insieme, anche se una non è la causa dell’altra.",
     "testo": "Nel 2016 un modello addestrato a distinguere lupi e husky sembrava funzionare bene, ma guardava lo **sfondo**: nelle foto con cui aveva imparato, i lupi stavano quasi sempre sulla **neve**.",
     "tono": "no",
     "etichetta": "Correlazioni, non cause"
    },
    {
     "concetto": "Il modello impara da pochi esempi, o da esempi tutti simili, e ne ricava una regola che non vale in generale.",
     "testo": "Alcuni programmi che riconoscono i volti erano stati addestrati soprattutto con foto di **uomini dalla pelle chiara**: con le **donne dalla pelle scura** sbagliavano molto più spesso.",
     "tono": "no",
     "etichetta": "Generalizzazione affrettata"
    },
    {
     "concetto": "Il modello impara solo dai casi «rimasti» e non vede quelli che sono stati scartati.",
     "testo": "Un programma per scegliere chi assumere ha imparato dai colloqui passati, in cui si preferiva assumere **uomini**: così ha continuato a **scartare le donne**, anche quando erano preparate quanto loro.",
     "tono": "no",
     "etichetta": "Bias del sopravvissuto"
    }
   ],
   "aClic": true,
   "occhiello": "4.6 · Le fallacie"
  }
 ],
 "stile": "tema",
 "supporto": "quadretti",
 "carattere": "STIX Two Text"
};
