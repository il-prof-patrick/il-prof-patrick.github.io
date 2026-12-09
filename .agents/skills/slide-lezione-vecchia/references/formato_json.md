# Formati JSON degli script

Tutti i testi supportano `**grassetto**` per evidenziare le parole chiave. La dispensa supporta anche `` `codice` `` inline.

## Indice
1. Slide (`build_slide.js`)
2. Dispensa (`build_dispensa.js`)
3. Quiz Kahoot (`build_kahoot.py`)

---

## 1. Slide — `build_slide.js`

```json
{
  "meta": {
    "titolo": "Il protocollo TCP",
    "sottotitolo": "Come arrivano i dati, completi e in ordine",
    "materia": "Informatica",
    "classe": "3A",
    "docente": "Prof. Rossi"
  },
  "argomenti": ["Le basi", "Il funzionamento", "In pratica"],
  "colori": "unico",
  "slides": [
    { "tipo": "apertura" },

    { "tipo": "sezione", "argomento": "Le basi", "titolo": "Le basi",
      "sottotitolo": "Che cos'è un protocollo e perché serve", "icona": "compass" },

    { "tipo": "definizione", "argomento": "Le basi", "titolo": "Che cos'è un protocollo", "occhiello": "Definizione",
      "testo": "Un protocollo è l'insieme delle **regole condivise** con cui due macchine si scambiano dati.",
      "immagine": null, "icona": "git-merge",
      "didascalia": "due computer collegati che si scambiano pacchetti (illustrazione flat, storyset.com)" },

    { "tipo": "frase", "argomento": "Le basi", "titolo": "Il punto di partenza", "occhiello": "Da tenere a mente",
      "testo": "Un protocollo è un accordo: senza, due macchine parlano e non si capiscono.",
      "autore": "Vint Cerf", "ruolo": "co-autore di TCP/IP (1943)",
      "immagine": null, "didascalia": "ritratto di Vint Cerf, Wikimedia Commons" },

    { "tipo": "schede", "argomento": "Le basi", "titolo": "Tre garanzie", "occhiello": "Che cosa promette TCP",
      "schede": [
        { "chiave": "Ordine", "testo": "I pacchetti arrivano nella sequenza giusta.", "icona": "list" },
        { "chiave": "Completezza", "testo": "Quelli persi vengono richiesti di nuovo.", "icona": "check-circle" },
        { "chiave": "Controllo di flusso", "testo": "La velocità si adatta alla rete.", "icona": "sliders" }
      ],
      "immagine": null, "icona": "layers",
      "didascalia": "schema dei pacchetti che si ricompongono in ordine" },

    { "tipo": "tessere", "argomento": "Le basi", "titolo": "I quattro livelli", "occhiello": "Come è organizzata la rete",
      "tessere": [
        { "chiave": "Applicazione", "testo": "I programmi che usiamo.", "icona": "layout" },
        { "chiave": "Trasporto", "testo": "TCP e UDP.", "icona": "truck" },
        { "chiave": "Rete", "testo": "Gli indirizzi IP.", "icona": "globe" },
        { "chiave": "Collegamento", "testo": "Cavi, Wi-Fi, schede di rete.", "icona": "link" }
      ],
      "nota": "Riga di commento finale, opzionale." },

    { "tipo": "colonne", "argomento": "Il funzionamento", "titolo": "TCP e UDP", "occhiello": "Due filosofie",
      "colonne": [
        { "titolo": "TCP", "icona": "shield", "testo": "Quando conta ricevere tutto.",
          "punti": ["Orientato alla connessione", "Garantisce l'ordine", "Più lento, più sicuro"] },
        { "titolo": "UDP", "icona": "zap", "testo": "Quando conta arrivare subito.",
          "punti": ["Senza connessione", "Nessuna garanzia", "Molto più veloce"] }
      ] },

    { "tipo": "flusso", "argomento": "Il funzionamento", "titolo": "Il three-way handshake", "occhiello": "Apertura",
      "testo": "Riga introduttiva opzionale sopra lo schema.",
      "tappe": [
        { "chiave": "SYN", "testo": "Il client chiede", "icona": "send" },
        { "chiave": "SYN-ACK", "testo": "Il server risponde", "icona": "server" },
        { "chiave": "ACK", "testo": "Il client conferma", "icona": "check" }
      ],
      "nota": "Tre messaggi e la connessione è aperta." },

    { "tipo": "timeline", "argomento": "Le basi", "titolo": "Come è nato", "occhiello": "Breve storia",
      "tappe": [
        { "anno": "1974", "testo": "Primo documento su TCP" },
        { "anno": "1983", "testo": "ARPANET adotta TCP/IP" },
        { "anno": "Oggi", "testo": "Il 90% del traffico" }
      ] },

    { "tipo": "tabella", "argomento": "Il funzionamento", "titolo": "Le porte più comuni", "occhiello": "Da riconoscere",
      "testo": "Riga introduttiva opzionale.",
      "intestazione": ["Porta", "Servizio", "Protocollo"],
      "righe": [["80", "HTTP", "TCP"], ["443", "HTTPS", "TCP"], ["53", "DNS", "UDP"]],
      "nota": "Riga di commento finale, opzionale." },

    { "tipo": "foto", "argomento": "In pratica", "titolo": "I cavi sottomarini", "occhiello": "Dove passa la rete",
      "testo": "Il **99% del traffico intercontinentale** viaggia su cavi posati sul fondo del mare.",
      "chiave": "Frase da ricordare, opzionale.",
      "posizione": "sinistra",
      "immagine": null, "icona": "globe",
      "didascalia": "nave posacavi in mare aperto che srotola un cavo dal ponte di poppa" },

    { "tipo": "galleria", "argomento": "In pratica", "titolo": "Dove lo troviamo", "occhiello": "Esempi",
      "voci": [
        { "etichetta": "Web", "icona": "globe", "didascalia": "browser aperto su una pagina" },
        { "etichetta": "Email", "icona": "mail", "didascalia": "client di posta" },
        { "etichetta": "Videochiamata", "icona": "video", "didascalia": "riquadri di una videochiamata" }
      ] },

    { "tipo": "codice", "argomento": "In pratica", "titolo": "Un socket in Python", "occhiello": "Proviamo",
      "codice": "import socket\ns = socket.socket()\ns.connect(('example.com', 80))",
      "linguaggio": "Python",
      "output": ["connessione aperta"],
      "nota": "Riga di commento finale, opzionale." },

    { "tipo": "esercizio", "argomento": "In pratica", "titolo": "Simuliamo una connessione", "occhiello": "Tocca a voi",
      "consegna": "Cosa devono fare gli studenti.",
      "passi": ["Primo passo", "Secondo passo", "Terzo passo"],
      "tempo": "10 min", "modalita": "In coppia" },

    { "tipo": "riepilogo", "argomento": "In pratica", "titolo": "Cosa portiamo a casa", "occhiello": "In sintesi",
      "punti": [
        { "testo": "Un protocollo è un accordo fra macchine.", "icona": "compass" },
        { "testo": "TCP garantisce ordine e completezza.", "icona": "check-circle" }
      ] },

    { "tipo": "mappa", "argomento": "In pratica", "titolo": "La mappa della lezione", "occhiello": "Dove siamo arrivati",
      "centro": "TCP",
      "rami": ["Connessione", { "testo": "Handshake", "argomento": "Il funzionamento" }] }
  ]
}
```

### Struttura della lezione
`apertura` → per ogni argomento una `sezione` seguita dalle sue slide → `riepilogo` o `mappa` finale.

### Colori
L'accento è unico: il blu `#1F6FBF`. Tinge occhiello, icone, parole chiave, pallini e frecce. Fondi piatti, segnaposto grigio-azzurro neutri, divisorie blu notte: nessun colore dipende dal tipo di slide.

`argomenti` elenca gli argomenti nell'ordine della lezione e ogni slide dichiara il suo `argomento`: servono per le divisorie e per i rami della mappa. Aggiungendo `"colori": "per-argomento"` a livello di lezione, ogni argomento riceve un colore diverso dalla tavolozza e lo tiene su tutte le sue slide — utile solo nei moduli lunghi.

### Divisorie di sezione
Le slide `sezione` si numerano da sole ("PARTE 1", "PARTE 2", …) nell'ordine in cui compaiono. Vogliono `titolo` (il nome dell'argomento), `sottotitolo` (una riga su che cosa si va a vedere) e `icona`. Non hanno occhiello né schede: sono una pausa visiva a fondo scuro.

### Icone
`icona` accetta il nome di un'icona a contorno. I nomi si scrivono in minuscolo; trattini e maiuscole sono ignorati (`check-circle`, `checkCircle` e `checkcircle` sono la stessa icona). Un nome sconosciuto produce un AVVISO e l'elemento resta senza icona.

Accettano `icona`: le schede, le tessere, le tappe di `flusso`, le colonne, i punti di `riepilogo` (in forma `{testo, icona}`), le voci di `galleria`, la slide `sezione` e ogni segnaposto immagine.

Icone disponibili:

`activity, alert-triangle, arrow-right, award, bar-chart-2, book, book-open, box, calendar, camera, check, check-circle, chevron-right, circle, clipboard, clock, cloud, code, command, compass, copy, cpu, crop, database, dollar-sign, download, droplet, edit-3, eye, eye-off, feather, file-text, film, filter, flag, folder, gift, git-branch, git-merge, globe, grid, hard-drive, hash, headphones, heart, help-circle, home, image, info, key, layers, layout, life-buoy, link, list, lock, mail, map, maximize, menu, message-square, mic, minus-circle, monitor, moon, mouse-pointer, move, music, navigation, package, paperclip, pen-tool, percent, phone, pie-chart, play, plus-circle, power, printer, radio, refresh-cw, repeat, rss, save, scissors, search, send, server, settings, share-2, shield, shopping-cart, shuffle, sidebar, sliders, smartphone, smile, speaker, square, star, sun, tablet, tag, target, terminal, thermometer, thumbs-up, toggle-left, tool, trash-2, trello, trending-down, trending-up, triangle, truck, tv, type, umbrella, unlock, upload, user, users, video, volume-2, watch, wifi, wifi-off, wind, x-circle, zap, zap-off, zoom-in`

### Immagini e segnaposto
`immagine` è il percorso di un file locale; se manca o il file non esiste, lo script disegna una cornice tratteggiata con l'icona e il testo di `didascalia`. Con il segnaposto, `didascalia` **descrive che immagine inserire** (soggetto, inquadratura, dove trovarla) ed è obbligatoria: senza, esce un AVVISO.

Accettano immagine o segnaposto: `foto` (grande, a sinistra o a destra con `posizione`), `definizione` (a sinistra del testo), `schede` (a lato delle schede), `frase` (il ritratto dell'autore) e ogni voce di `galleria`.

### Comparsa a clic
Lo script aggiunge da solo le animazioni: ogni scheda, tessera, colonna, tappa, riquadro di galleria, punto di riepilogo, ramo di mappa e passo dell'esercizio appare al clic, in dissolvenza, nell'ordine in cui compare nel JSON. Titolo, occhiello, piè di pagina, tabella e blocco di codice sono già visibili all'apertura della slide. Non c'è nulla da dichiarare; l'ordine degli elementi è l'ordine del discorso.

### Campi per tipo

| tipo | campi | limiti |
|---|---|---|
| `apertura` | usa `meta`; `titolo`/`sottotitolo` sovrascrivono | — |
| `sezione` | `titolo`*, `sottotitolo`, `icona`, `argomento` | una per argomento, prima delle sue slide |
| `definizione` | `titolo`, `occhiello`, `testo`*, `immagine`, `didascalia`, `icona`, `nota` | testo ≤ 320 caratteri; il `**grassetto**` prende il colore dell'argomento |
| `frase` | `titolo`, `occhiello`, `testo`*, `autore`, `ruolo`, `immagine`, `didascalia` | testo ≤ 180 caratteri |
| `schede` | `titolo`, `occhiello`, `schede[{chiave, testo, icona}]`*, `immagine`, `didascalia`, `icona`, `nota` | 2-4 schede; `testo` 1-2 righe |
| `tessere` | `titolo`, `occhiello`, `tessere[{chiave, testo, icona, n}]`*, `colonne`, `nota` | 3-6 tessere; `chiave` 1-2 parole, `testo` brevissimo |
| `colonne` | `titolo`, `occhiello`, `colonne[{titolo, testo, punti[], icona}]`*, `nota` | 2-4 colonne, max 5 punti l'una |
| `flusso` | `titolo`, `occhiello`, `testo`, `tappe[{chiave, testo, icona}]`*, `nota` | 2-4 tappe; `testo` una riga |
| `timeline` | `titolo`, `occhiello`, `tappe[{anno, testo}]`*, `nota` | max 7 tappe; `testo` 2-4 parole |
| `tabella` | `titolo`, `occhiello`, `testo`, `intestazione[]`*, `righe[[]]`*, `nota` | max 7 colonne e 7 righe; celle brevi |
| `foto` | `titolo`, `occhiello`, `testo`, `chiave`, `posizione`, `immagine`, `didascalia`, `icona` | `posizione`: "sinistra" (default) o "destra" |
| `galleria` | `titolo`, `occhiello`, `voci[{etichetta, immagine, didascalia, icona}]`*, `colonne`, `nota` | max 10 riquadri; `etichetta` 1-2 parole |
| `codice` | `titolo`, `occhiello`, `codice`*, `linguaggio`, `output[]`, `nota` | codice ≤ 14 righe; con `output` righe corte |
| `esercizio` | `titolo`, `occhiello`, `consegna`, `passi[]`, `tempo`, `modalita` | max 4 passi |
| `riepilogo` | `titolo`, `occhiello`, `punti[]` (stringhe o `{testo, icona}`), `nota` | max 6 punti, brevi |
| `mappa` | `titolo`, `occhiello`, `centro`, `rami[]` | 3-6 rami, ≤ 30 caratteri l'uno; un ramo può essere `{testo, argomento}` |

I tipi `confronto` e `percorso` della versione precedente continuano a funzionare: vengono tradotti automaticamente in `colonne` e `tessere`.

Lo script stampa **AVVISI** quando stima che un contenuto non entri nello spazio: vanno risolti (accorciando il testo o dividendo la slide) e poi va rilanciato. Stampa anche l'abbinamento argomento → colore e il numero di clic di animazione.

---

## 2. Dispensa — `build_dispensa.js`

```json
{
  "meta": { "titolo": "...", "sottotitolo": "...", "materia": "Informatica", "classe": "3A", "docente": "Prof. Rossi" },
  "introduzione": "Paragrafo iniziale opzionale.",
  "sezioni": [
    { "titolo": "Che cos'è un protocollo",
      "blocchi": [
        { "tipo": "paragrafo", "testo": "..." },
        { "tipo": "elenco", "voci": ["...", "..."] },
        { "tipo": "elenco_numerato", "voci": ["...", "..."] },
        { "tipo": "definizione", "termine": "Protocollo", "testo": "..." },
        { "tipo": "esempio", "titolo": "...", "testo": "...", "codice": "...", "spiegazione": "..." },
        { "tipo": "codice", "linguaggio": "Python", "codice": "..." },
        { "tipo": "attenzione", "testo": "Errore frequente da evitare" },
        { "tipo": "esercizio", "titolo": "...", "testo": "...", "passi": ["...", "..."] },
        { "tipo": "tabella", "intestazioni": ["A", "B"], "righe": [["1", "2"]] }
      ] }
  ],
  "riepilogo": ["...", "..."],
  "glossario": [ { "termine": "...", "definizione": "..." } ]
}
```

I riquadri sono colorati per tipo di blocco: blu per le definizioni, viola per gli esempi, arancio per gli esercizi, verde per il riepilogo, giallo per gli avvisi.

---

## 3. Quiz Kahoot — `build_kahoot.py`

```json
[
  { "domanda": "Quale protocollo garantisce la consegna ordinata dei pacchetti?",
    "risposte": ["UDP", "TCP", "IP", "HTTP"],
    "corretta": 2,
    "tempo": 20 }
]
```

Esattamente 50 oggetti. Domanda ≤ 120 caratteri, risposte ≤ 75, `corretta` è la posizione (1-4), `tempo` tra 5, 10, 20, 30, 60, 90, 120, 240. Lo script rifiuta il file se una regola non è rispettata e avvisa se le risposte corrette sono concentrate nella stessa posizione.
