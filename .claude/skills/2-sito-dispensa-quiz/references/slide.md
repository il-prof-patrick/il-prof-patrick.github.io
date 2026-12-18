# Presenta in aula: formato delle slide

> **Dal 13 novembre 2026: prima di tutto leggi `linguaggio-visivo.md`** (la grafica nasce dal mondo del modulo, carta d'identità visiva, `stile='tema'`). **«In altre parole» non va mai nelle slide**: solo nel sito.

> **Dal 2 novembre 2026 la forma delle slide segue `scrittura-e-forma.md` (parte 2).** Patrick ha bocciato le slide «tutte troppo uguali»: «o c'è la doppia colonna o l'elencone di concetti». Ogni slide prende la forma del suo significato (definizione, anatomia, linea del tempo, mappa, rete, catena, raggiera…). Dove questo file dice 4–5 punti con icona o usa `punti`/`tessere` come base, vale il file nuovo. I tipi nuovi sono nel motore dal 2 novembre 2026 (tabella «Forme schema geometrico» in fondo a questo file).

File: `assets/capitolo-NN-aula.js`, scritto da `sitolib.scrivi_aula(percorso, 'NN', titolo, slide)`.
Esempio completo: `examples/capitolo-04/slide_capitolo_04.py` (43 slide; foto in `foto_04.py`).
Il motore (`aula.js` + `aula.css`) non sta nel modulo: è in `assets/aula/` alla radice del repository, condiviso da tutti i moduli (copia di partenza in `modello/aula/`). `sito.js` lo carica alla prima apertura; il palco è 1280×720 scalato a tutto schermo. `AULA.modulo` (da `configura(modulo=…)`) compare sulla copertina.
**Niente sottotitoli né commentini (Patrick, 11/11/2026, regola generale).** Il motore accetta ancora `msg` (sottotitolo), `riga` (riga sotto la slide) e `nota`, ma **non si usano**: «sono quasi sempre inutili… Se serve rendilo centrale, altrimenti non lo metti». Per ogni frase così chiediti se dice qualcosa che la slide non dice già: se no, via; se sì, va nel corpo (testo di un blocco `nd(..., testo)`, una voce delle `parti`, un gettone, la didascalia della foto, la `parafrasi`). Le aperture di sezione tengono la domanda (`sotto`): è il discorso, non un sottotitolo.
**Due concetti = due paragrafi**, nelle slide come nella pagina: `definizione(frase="primo\n\nsecondo")` (un `<p>` per paragrafo; il motore li rimpicciolisce insieme).

Nei testi: `**grassetto**` (colore brand), `*corsivo*` per gli inglesismi, `` `codice` ``. Foto con `F(chiave, titoletto, alt)`.
Icone: nomi Lucide presenti nel dizionario `ICONE` di `sito.js` (se ne manca una, aggiungila prendendo il contenuto dell'SVG da `npm i lucide-static`).

| tipo | campi | uso |
|---|---|---|
| `copertina` | `titolo`, `sotto` (breve), `foto`; **niente `indice`** (11/11/2026) | prima slide; foto d'atmosfera legata al capitolo (vedi Regole) |
| `sezione` | `num`, `titolo`, `sotto`, `foto` (oppure `icona`) | apertura di ogni sottocapitolo; foto d'atmosfera **non usata nel capitolo** |
| `punti` | `titolo`, `punti: [[icona, testo]…]` (3–5), `nota` (analogia), `foto` (una sola) | concetti con spiegazione; i punti e la `nota` entrano uno per clic |
| `tessere` | `titolo`, `tessere: [[icona, nome, riga]…]` (2–5), `nota` | elementi paralleli |
| `confronto` | `titolo`, `a`/`b`: `{icona, titolo, tono: 'vecchio'|'buono', righe: ['+ …','- …','• …'], piede}`, `verdetto` | X contro Y |
| `anim` | `titolo`, `id` | animazione della pagina; → avanza i passi |
| `schema` | `titolo`, `sel` (es. `#s-wifi`) | schema statico della pagina |
| `widget` | `titolo`, `w` | widget «Prova tu» |
| `foto` | `titolo`, `foto: [F(), …]` (1–3), `aClic` (se vero le foto entrano una per clic) | galleria |
| `storia` | `titolo`, `anno`, `foto` (oppure `icona` se non c'è una foto adatta), `punti` | riquadro Nella storia |
| `formula` | `titolo`, `formula`, `righe: [[da, a]…]` | formule ed esempi di calcolo |
| `tabella` | `titolo`, `righe` (prima = intestazione); una cella scritta come **lista** = più righe una sotto l'altra (le due facce di una legge); `fissa` = indice della colonna che non va mai a capo | oltre 8 righe diventa fitta: meglio 3–4 righe per slide se le celle hanno due facce |
| `codice` | `titolo`, `html` (codice già colorato), `note: [[icona, testo]…]` facoltative, `ris` facoltativo (attributi `data-*` del widget che disegna il risultato, es. `{lingua: 'html', codice: …}`; `ris.widget` = nome, di default `vivo`); `sopra` facoltativo: vero = codice sopra a tutta larghezza e note sotto, falso = note a lato (di default lo sceglie il motore dalla lunghezza delle righe) | blocchi di codice; con `ris` il risultato vero compare a destra al primo clic, poi le note (decisioni.md, «Codice nelle pagine e nelle slide»); richiede `pre.codice` nel CSS della pagina e il widget nel modulo (Sviluppo Web: `kit.js`) |
| `domanda` | `testo`, `risposta` | a tutta pagina; risposta al clic dopo |
| `errore` | `no` (frase sbagliata), `si` (correzione), `titolo` facoltativo | prima solo la frase, poi correzione |

## Scegliere che cosa mettere
Feedback di Patrick, ottobre 2026. Prima: le slide erano «ripetitive e non centrano il punto». Poi, sulla versione con titoli-messaggio e 2–3 righe: «va bene poco testo, ma non così poco», «il titolo deve essere il titolo della slide, non il concetto», «servono tante immagini e demo».
1. **Prima il punto.** Per ogni sottocapitolo scrivi in una frase che cosa deve ricordare lo studente. Le slide del sottocapitolo servono a far arrivare quel punto.
2. **Titolo = argomento della slide** («La scheda di rete», «MAC e IP», «Hub e switch a confronto»), breve. Mai il concetto come titolo: il concetto lo dice il **corpo** della slide (dall'11/11/2026 niente sottotitolo `msg`, vedi sopra).
3. *(Superato il 2/11/2026: vedi `scrittura-e-forma.md`, «Densità e testo».)* **Abbastanza da dire**: di solito **4–5 punti** per slide (minimo 3), ognuno di **una riga, 8–15 parole**, con il perché o un esempio concreto, non solo un'etichetta («**Cablata**: presa RJ45, il cavo arriva dal router o dalla presa a muro» e non «Cablata: RJ45»). Il testo sarà un po' più piccolo: va bene.
4. **Demo sì, immagini con misura.** Ogni sottocapitolo ha almeno **un'animazione o un widget**. Le foto invece sono dosate (Patrick, dopo una versione con 2 foto per slide e gallerie in più: «troppe immagini, hai esagerato»): **al massimo una foto per slide**, in circa **una slide di spiegazione su tre**, solo dove serve vedere l'oggetto; **niente slide di sole foto aggiunte** (tranne una galleria dove la foto è il contenuto, es. il router aperto); niente due foto dello stesso oggetto. Le foto sono quelle del sito (1–2 per sottocapitolo): non se ne cercano altre per le slide.
5. **Una slide, un'idea, nessun doppione.** Se due slide dicono la stessa cosa si uniscono; via le slide senza contenuto proprio (foto già vista, apertura di sezione che anticipa la slide dopo, a parole un meccanismo che l'animazione subito dopo mostra).
6. **Domande che fanno pensare**, mai ovvie. Una domanda la cui risposta è appena stata detta («Perché l'hub è sparito?» subito dopo il confronto hub/switch; «Che cosa cambia tra MAC e IP?» subito dopo la slide che lo dice) non serve. Vanno bene: domande di **previsione prima** della spiegazione o dell'animazione («Il messaggio per B: secondo voi arriva solo a B?»), di **applicazione a un caso nuovo** («In laboratorio 25 PC scaricano insieme con un hub: che cosa succede?»), di **osservazione** del mondo reale («Quanti access point vedete sul soffitto?»). Se la domanda del Word è ovvia, si riformula (e si corregge il Word).
7. **Storia**: all'inizio si vede solo il titolo; anno, foto e punti entrano al clic.
8. **Ritmo**: 4–6 slide per sottocapitolo, un capitolo in **38–45 slide**.
9. **Controllo finale**: leggi in fila i titoli: fanno l'indice del capitolo, senza ripetizioni, **nello stesso ordine della pagina**.

## Spazio (feedback di Patrick: «rinuncio a buona parte dello schermo» e «il contenuto occupa poco spazio»)
- Presenta in aula va **a schermo intero**: il palco è 1280×720 e viene scalato per riempire lo schermo senza bande nere. I comandi compaiono solo muovendo il mouse. Composizioni a tutta pagina, senza schede né cornici. **Nel palco niente sfocature né ombre-filtro** (`filter:blur`, `drop-shadow`, `backdrop-filter`, sfondi sfocati delle foto): a schermo intero sul monitor di classe bloccavano il PC (11 e 18/11/2026); `aula.css` li spegne tutti dentro `#palco`, non rimetterli.
- Testi grandi (titoli 52 px, punti 30 px sul palco da 1280). Il motore **non ingrandisce** il testo: lo **rimpicciolisce** finché sta nello spazio (`data-fit`, con un minimo per tipo: 20 px per i punti, 18 per tessere/confronto, 14 per le tabelle, 12 per il codice; titoli fino a 28–30 px). Se anche al minimo esce, è troppo: `prova_sito.js` lo segnala e si divide la slide.
- Conseguenza per chi scrive: poco testo = testo grande, che è ciò che serve in aula; 5 punti di una riga ci stanno, di più no.
- **Testo che esce dai riquadri** (Patrick, 10/12/2026, Logica cap. 8: «testi che fuoriescono da riquadri e altri problemi»). Il rimpicciolimento non vede una parola lunga che esce di lato da un blocco del `flusso` («inferenziale», «rappresentare»): `prova_sito.js` ora controlla anche i `.pl-nd`, e in `aula.css` il tema usa 22 px con 4 blocchi e 20 con 5 (prima restava 31). Le **tabelle** nelle slide hanno celle di poche parole: le celle lunghe del capitolo si riscrivono corte (lì 7 righe × 3 colonne finivano a 14 px). Le **copertine di libri** nel medaglione tondo vanno in un quadrato scuro (copia locale in `assets/foto-slide/`), se no il tondo le taglia; le foto prese da siti esterni che nelle slide non si caricano (MYCIN da Amazon) si copiano in locale. E una `definizione` senza parti lascia la slide vuota a metà: aggiungi 2–4 parti brevi.
- Lo fa il motore (`assets/aula/aula.js` e `aula.css`): non servono misure a mano. Guarda sempre le slide a 1920×1080 e a 1280×800.
- Comandi in aula: → / spazio / clic avanzano (prima gli elementi a comparsa e i passi dell'animazione, poi la slide), ← indietro, numero + Invio per saltare, Home/End, **F** schermo intero, **B** o **.** schermo nero, **Esc** esce.

## Regole
- Testo **sintetico ma completo**: frasi brevi di una riga, simboli (→ ✓ ✗ ⇄ ≈ ·), una parola chiave in grassetto per riga. Niente paragrafi, ma nemmeno etichette di due parole.
- **Stesso contenuto del sito**: ogni concetto, foto, animazione, schema, widget, domanda ed errore del capitolo. Prima di consegnare fai la lista del sito e spunta le slide.
- **Ordine = ordine della pagina** (Patrick, 11/11/2026: «l'ordine delle slide deve essere lo stesso del sito»; con un ordine diverso escono slide che non si collegano alle precedenti o parlano di cose non ancora spiegate). Ogni slide sta nel punto della pagina da cui prende il contenuto; una domanda che sulla pagina viene dopo la spiegazione resta dopo, con la sua risposta. L'esempio prima della definizione va bene solo per **richiamare preconoscenze** (capitoli prima, vita, altre materie), e allora è prima **anche nella pagina**. Struttura: copertina → per ogni sottocapitolo `sezione` e poi i blocchi nell'ordine della pagina.
- **Niente Ricorda** nelle slide.
- Foto: nelle slide `punti` e `storia` il motore nuovo mostra la foto **subito** (entra con la slide, non al primo punto: la regola del vecchio motore non vale più). Le foto didattiche si vedono **intere** (lo spazio che avanza resta a tinta unita, niente fondo sfocato), mai ritagliate; solo `copertina` e `sezione` le ritagliano. Preferisci foto con proporzioni vicine al 4:3.
- Varia i tipi: evita tre slide uguali di fila; alterna slide dense e slide di respiro (foto, domanda, sezione).
- Ogni domanda e ogni errore prende testo e risposta dal brainstorming.
- Controllo finale con `scripts/prova_sito.js`: guarda tutte le slide (anche a griglia), con tutti gli elementi comparsi.
- **Foto di copertina** (Patrick, 11 e 13/11/2026): una per capitolo, mai quella del modulo; **foto d'atmosfera, ma almeno un po' legata al capitolo, meglio ai suoi concetti** (riuscita: uno schedario aperto per «base di conoscenza»). Un esempio del capitolo va bene solo se è **importante** (il tacchino induttivista); gli esempietti inventati («piove», compagni di banco) no; idee lontane (chip o manopole per le tavole di verità) no. **Ritagliata e centrata sul soggetto**, copia locale in `assets/copertine/cap-NN.jpg` (780×1080, la colonna della copertina). Niente filigrane. Le aperture di sezione: foto d'atmosfera diversa per ogni sezione, oppure `icona`. Non vanno nel brainstorming: le sceglie la fase 2.


## Forme «schema geometrico» (motore, 2 novembre 2026)
Si attivano con `AULA.stile = 'schema'` (in Python: `scrivi_aula(..., stile='schema')`): fondo chiaro, `domanda` bianca con icona ambra e «Domanda per la classe», `errore` con la frase sbagliata grande e ✗, la correzione al clic con ✓. Senza `stile` i moduli vecchi restano come prima. I tipi qui sotto funzionano in ogni caso. Tutti accettano `occhiello` (riga maiuscola verde acqua sopra il titolo; `tonoOcc: 'r'` rossa, `'amb'` ambra) e `msg`.
Ogni elemento che si svela può avere `riga` (riga sotto la slide): esiste nel motore ma **non si usa** (vedi «Niente sottotitoli né commentini» in cima).
Blocco (`nd` in Python): `{titolo, testo, icona, righe: [...], html (codice colorato), nota, tono: 'si'|'no'|'forse'|'fine', riga}`.

| tipo | campi | a ogni clic |
|---|---|---|
| `definizione` | `frase` (la definizione formale, grande), `parafrasi` (testo di «In altre parole»), `parti: [[icona, testo]…]` (1–4), `nota` | la parafrasi, poi ingredienti e nota insieme |
| `flusso` | `blocchi: [nd…]` (2–5), `frecce: [nome del passaggio…]` facoltative | un blocco per clic (il primo c'è già) |
| `casi` | `casi: [nd + etichetta…]` (1–4; 4 = due righe), `aClic`; nel nodo `concetto` = l’idea generale in un riquadrino colorato, e allora `testo` è l’esempio (Logica 4.6, 18/11/2026) | — (con `aClic` dal secondo) |
| `bivio` | `frase`, `rami: [nd, nd]` | un ramo per clic |
| `tavola` | `intest`, `righe` (V/F), `chiave`: indici delle righe da cerchiare (`tonoChiave: 'no'` le cerchia in rosso), `esempi: [nd…]` accanto | un esempio per clic |
| `linea` | `punti: [[anno, testo]…]`, in ordine cronologico | una data per clic |
| `cifra` | `a`, `b`: `[icona, titolo, testo]`, `cifra`, `testo`, `cautela` | colonna, colonna, cifra |
| `gettoni` | `foto` (metà slide, intera su fondo scuro) facoltativa, `gettoni: [[icona, testo]…]`, `perche: [[icona, titolo, testo]…]` | un perché per clic |
| `anatomia` | `codice` (testo; una riga = etichette sopra e sotto, più righe = etichette a destra), `parti: [[frammento, nome, spiegazione, occorrenza?]…]`, `effetto` | un'etichetta per clic: il pezzo di codice si accende e la linea lo collega |

Mappa, rete, propagazione e raggiera non sono ancora tipi: si fanno come `schema` SVG del capitolo. Esempio completo: capitolo 5 di Sviluppo Web - Front end (`liceo/quinta/sviluppo-web-frontend/_sorgenti/css/cap01–05.py`, scorciatoie Python in `css/lib.py`).
