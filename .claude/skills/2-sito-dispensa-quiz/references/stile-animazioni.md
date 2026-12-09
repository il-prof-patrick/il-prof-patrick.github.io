# Stile delle animazioni (21 ottobre 2026)

Concordato con Patrick provando a mano cinque animazioni (cavo sottomarino, pacchetti/TCP, motore di ricerca, stanza cinese, test di Turing). **Si applica a ogni animazione nuova o rifatta**, in tutti i moduli. Dove questo documento e `animazioni-e-widget.md` dicono cose diverse sull'aspetto, vale **questo** per le animazioni nuove; il kit `scena.js` (`A.disp`, `A.pk`…) resta per le animazioni già fatte finché non vengono rifatte.

Prototipi di riferimento: `examples/animazioni-riferimento/` (file HTML autonomi). Il migliore è `prova-2d-stanza-cinese-v4.html`. Il contesto generale (riprogettazione di pagine e slide, capitolo 4 di Reti e Internet come pilota) è nel repository del sito, in `docs/superpowers/specs/2026-10-21-riprogettazione-sito-design.md` e `docs/linee-guida-animazioni.md`.

> Stato: i prototipi sono pagine singole in tema chiaro con GSAP. **Primo capitolo con GSAP nel motore del sito: Logica e IA simbolica, capitolo 4 (20 novembre 2026, richiesta di Patrick: «animazioni GSAP e immagini SVG nello stile della pipeline del Machine learning»), da far approvare a Patrick.** Come funziona: `GSAP=True` nella conf di `capitolo_NN.py` (rendi.py aggiunge GSAP 3.12.5 da cdnjs prima di `scena.js`); comandi e descrizione restano quelli del motore dei passi (`sito.js`); la scena disegna nel markup il passo 0 e registra con `passiGsap(id, prepara)` (in `js_cap04_scene.js`) una timeline con un'etichetta per passo: «Avanti» suona il tratto, «Indietro» e «Ricomincia» saltano. Colori fissi su fondo bianco proprio, come le infografiche (vanno bene anche col tema scuro). Poi Logica, capitolo 5 (25/11/2026: blocchi aperti, classe e insiemi con il mini diagramma di Venn a archi, niente clipPath). Poi Logica, capitolo 6 (25/11/2026: otto animazioni; `fila6`/`tessera6` in `js_cap06_scene.js` per formule con tessere di larghezza fissa, così una costante prende il posto di una variabile senza spostare niente; le posizioni si ricalcolano nella timeline, mai salvate sull'svg, perché la copia delle slide non le avrebbe). Secondo modulo: Sviluppo Web, capitolo 1 (23/11/2026: chiamata, costruzione della pagina, statico/dinamico; kit copiato in `_sorgenti/js_gsap.js`, `window.GSAPKIT`). Per i fotogrammi con Playwright **non** fermare `gsap.globalTimeline` (pause o timeScale): le foto successive si bloccano; si scattano in tempo reale ogni ~0,3 s dopo il clic su «Avanti». Trappole: i pezzi animati non hanno `transform` nel markup; perni con `svgOrigin` (coordinate dell'svg), mai percentuali (la copia delle slide può non avere ancora la bbox); attributi (`width`, `fill`) solo con `fromTo`; niente `<use>`, `<marker>`, gradienti (id ripetuti nella copia delle slide).

## 1. Quando fare un'animazione
- Solo per un **processo** (qualcosa che avviene nel tempo). Per le cose statiche, immagine buona con punti numerati.
- Prima di disegnare scrivi in **una frase che cosa deve capire lo studente**; ciò che non serve si toglie.
- I passi e le descrizioni vengono dal blocco **[ANIMAZIONE]** del brainstorming (o dal campo `passi` della figura nei vecchi Word / `contenuto.json`).

## 2. Movimento
1. Un'animazione, un'idea; un solo punto di attenzione per passo.
2. Il movimento mostra causa ed effetto, non decora. Anche i tempi raccontano (la macchina risponde subito ai calcoli difficili e si tradisce).
3. Accelerazione e frenata sempre; anticipo prima dell'azione, piccolo rimbalzo dopo.
4. Stessi tempi e stessi effetti in tutto il sito; pausa breve dopo ogni azione.
5. La descrizione cambia nell'istante in cui accade ciò che descrive.
   Il motore colora di verde la descrizione dell'**ultimo passo**, come una conclusione. Se i passi sono **alla pari** (tre casi da confrontare, come deduzione / induzione / abduzione), la scena mette `svg.parentNode.setAttribute('data-pari', '')` e l'ultimo passo resta neutro (14 novembre 2026: «perché l'abduzione è verde il riquadro e degli altri no?»). In una scena con passi alla pari, mostra anche quale caso è attivo (es. tre etichette in alto, si accende quella del passo).
6. Un movimento continuo è **un solo movimento**, non tre pezzi sovrapposti.

## 3. Controllo
- Un clic per passo, «Da capo» sempre presente, indicatore dei passi. Passi brevi, non filmati.
- Se lo studente deve scegliere o indovinare (come nel test di Turing), la scelta è un vero pulsante e l'esito dipende da ciò che ha scelto.
- Pochissime parole nella scena (etichette); la spiegazione sta nella riga della descrizione, con le parole chiave in evidenza. Traduzioni e soluzioni solo all'ultimo passo, se il contenuto lo prevede.

## 4. Stile grafico
- **Illustrazione piatta e sobria**, ombre leggere, oggetti veri disegnati con cura (case, router, scrivanie, libri). **Mai neon, aloni luminosi o effetti «tecnologici»** («finti»), **mai «quattro linee e un puntino»**.
- Palette del sito: verde acqua, ambra, **un solo rosso, per il guasto o l'errore**, neutri caldi per sfondi e legno. Stessi oggetti con lo stesso aspetto in tutti i capitoli.
- Per un processo, una **sezione o una pianta** della scena (mare in sezione, mappa con strade, stanza aperta) meglio di uno schema astratto. Dove serve un oggetto vero (cavo, data center), la foto reale accanto allo schema.
- **Persone a fumetto, piatte, di fronte (20 novembre 2026).** Modello approvato: `examples/animazioni-riferimento/persone-fumetto.html` (funzione `persona({tipo, scrive})`: ragazzo, ragazza, uomo adulto). Testa grande, faccia **frontale e simmetrica** (due orecchie, occhi a puntino, sopracciglia, naso accennato, bocca piccola chiusa), spalle vere, maglietta con manica e avambraccio nudo, pantaloni, scarpe. **Senza contorno**, tranne un **bordino sottile sulla manica**, verso l’interno (un tono più scuro, il braccio resta largo uguale), che la stacca dal busto; niente bordo su avambraccio e mano (bocciato: braccia gonfie); braccia lungo i fianchi, non allargate. Bocciati: la figura dei prototipi di ottobre («strani»), la testa di tre quarti su un corpo di fronte (faccia schiacciata su un lato), occhioni con riflesso, guance rosa e bocca aperta sui maschi («effemminati»), il contorno scuro. Maschi: spalle larghe, mascella squadrata, sopracciglia spesse; occhiali e barba solo all'uomo adulto, con la bocca sempre visibile.
- **Una proprietà che distingue le persone si vede sul loro corpo** (25 novembre 2026, Logica 5.3): se la scena divide gli studenti per «porta gli occhiali» e «gioca a calcio», chi gioca a calcio ha **maglia da calcio e pallone ai piedi**, chi porta gli occhiali ha gli occhiali; mai affidare la differenza solo alla posizione nel cerchio o al colore.
- **Persone: volto minimo e braccia corte** (21 ottobre 2026, l'aspetto ora è quello sopra). Persone senza volto, pittogrammi, sagome e solo contorno sono stati provati e non scelti. Braccia lunghe quanto il busto (due segmenti da ~45 px per un busto di ~80 px), gomito sempre verso il basso; con braccia corte la persona **fa un passo** per raggiungere le cose e gli oggetti stanno a portata di mano. **Mani sopra i fogli, braccio sotto**, così il testo resta leggibile. Dove la persona non serve: avatar di chat (conversazioni) o solo mani e oggetti (gesti). Respiro e battito di ciglia leggeri; l'espressione passa anche dal corpo (testa inclinata, spalle, punti interrogativi).

## 5. Tecnica
- **SVG + GSAP 3.12.5** (cdnjs, versione fissata); 2D è la regola.
- **3D (Three.js r128)** solo per 1–2 momenti forti per capitolo, caricato su richiesta e con alternativa 2D: bello ma pesante.
- Rispetta «riduci movimento»; `role="img"` + `aria-label` con la descrizione della scena; leggibile su telefono; nel sito vero i colori vengono dalle variabili CSS (tema chiaro e scuro).
- Trappole già incontrate:
  - mai due tween sulla stessa proprietà nello stesso intervallo (un tween e un `onUpdate` che fa `gsap.set` della stessa cosa): usa un oggetto proxy e un solo tween;
  - mai interpolare attributi `d` con strutture diverse (`L` contro `Q`, `H` contro `Q`): linee impazzite;
  - `svgOrigin` è nello spazio globale dell'SVG: se il genitore è traslato il perno non lo segue;
  - i tween creati dentro `tl.add(...)` e i `delayedCall` non fanno parte della timeline: se serve che duri fino a un certo punto, aggiungi un tween vuoto di durata nota;
  - ideogrammi cinesi: `Microsoft YaHei`, `Noto Sans SC`, `PingFang SC` in `font-family`;
  - **nelle reti di concetti i nodi sono il disegno della cosa** (Patrick, 10/12/2026, reti semantiche di Logica 8.4: «icone/disegni che rappresentino quell'oggetto invece che riquadro e scritta»): un tondo con il disegno (canarino, squalo, Monna Lisa, piramide del Louvre…) e il nome sotto; l'accensione colora il tondo. Riquadri con la scritta solo per ciò che non si disegna (formule, fatti, classi astratte). Esempio: `DIS8`, `tondo8`, `disegno8` in `js_cap08_scene.js` di Logica;
  - **mai stirare il testo** per farlo entrare in una tessera (`textLength` con `lengthAdjust="spacingAndGlyphs"`): Patrick, 9/12/2026, sulla regola «nonno ← genitore»: «strecchato, non si legge benissimo». La tessera prende la larghezza vera del testo (misurata con un canvas, `largh8` in `js_cap08_scene.js` di Logica) e, se non c'è posto, si spezza il contenuto in tessere più piccole.

## 6. Verifica (obbligatoria prima di consegnare)
Non bastano inizio e fine: si guardano **fotogrammi a intervalli regolari di ogni passo**.
1. L'animazione accetta `#go=N&t=S` nell'URL: esegue N−1 passi interi, avvia il passo N, avanza di S secondi con `gsap.globalTimeline.totalTime(...)` a piccoli passi e mette in pausa (esempio in `prova-2d-stanza-cinese-v4.html`).
2. `examples/animazioni-riferimento/estrai-fotogrammi.py` scatta i fotogrammi con Edge headless e li compone in una tavola (servono Pillow ed Edge).
3. Cerca salti, oggetti che compaiono o spariscono, mani staccate dal corpo, testo coperto, sovrapposizioni, ritagli.
4. Nella risposta di' che cosa hai controllato e che cosa giudica Patrick (il movimento vero).
