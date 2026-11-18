# Stile delle animazioni (21 ottobre 2026)

Concordato con Patrick provando a mano cinque animazioni (cavo sottomarino, pacchetti/TCP, motore di ricerca, stanza cinese, test di Turing). **Si applica a ogni animazione nuova o rifatta**, in tutti i moduli. Dove questo documento e `animazioni-e-widget.md` dicono cose diverse sull'aspetto, vale **questo** per le animazioni nuove; il kit `scena.js` (`A.disp`, `A.pk`…) resta per le animazioni già fatte finché non vengono rifatte.

Prototipi di riferimento: `examples/animazioni-riferimento/` (file HTML autonomi). Il migliore è `prova-2d-stanza-cinese-v4.html`. Il contesto generale (riprogettazione di pagine e slide, capitolo 4 di Reti e Internet come pilota) è nel repository del sito, in `docs/superpowers/specs/2026-10-21-riprogettazione-sito-design.md` e `docs/linee-guida-animazioni.md`.

> Stato: i prototipi sono pagine singole in tema chiaro con GSAP. **Come si integrano nel motore del sito** (descrizione in alto o sotto, comandi, colori dalle variabili CSS per il tema scuro, caricamento di GSAP) si decide con il capitolo pilota: non inventarlo, chiedilo a Patrick se serve prima.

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
- **Persone: volto minimo (occhi con pupille, sopracciglia, bocca) e braccia corte.** Persone senza volto, pittogrammi, sagome e solo contorno sono stati provati e non scelti. Braccia lunghe quanto il busto (due segmenti da ~45 px per un busto di ~80 px), gomito sempre verso il basso; con braccia corte la persona **fa un passo** per raggiungere le cose e gli oggetti stanno a portata di mano. **Mani sopra i fogli, braccio sotto**, così il testo resta leggibile. Dove la persona non serve: avatar di chat (conversazioni) o solo mani e oggetti (gesti). Respiro e battito di ciglia leggeri; l'espressione passa anche dal corpo (testa inclinata, spalle, punti interrogativi).

## 5. Tecnica
- **SVG + GSAP 3.12.5** (cdnjs, versione fissata); 2D è la regola.
- **3D (Three.js r128)** solo per 1–2 momenti forti per capitolo, caricato su richiesta e con alternativa 2D: bello ma pesante.
- Rispetta «riduci movimento»; `role="img"` + `aria-label` con la descrizione della scena; leggibile su telefono; nel sito vero i colori vengono dalle variabili CSS (tema chiaro e scuro).
- Trappole già incontrate:
  - mai due tween sulla stessa proprietà nello stesso intervallo (un tween e un `onUpdate` che fa `gsap.set` della stessa cosa): usa un oggetto proxy e un solo tween;
  - mai interpolare attributi `d` con strutture diverse (`L` contro `Q`, `H` contro `Q`): linee impazzite;
  - `svgOrigin` è nello spazio globale dell'SVG: se il genitore è traslato il perno non lo segue;
  - i tween creati dentro `tl.add(...)` e i `delayedCall` non fanno parte della timeline: se serve che duri fino a un certo punto, aggiungi un tween vuoto di durata nota;
  - ideogrammi cinesi: `Microsoft YaHei`, `Noto Sans SC`, `PingFang SC` in `font-family`.

## 6. Verifica (obbligatoria prima di consegnare)
Non bastano inizio e fine: si guardano **fotogrammi a intervalli regolari di ogni passo**.
1. L'animazione accetta `#go=N&t=S` nell'URL: esegue N−1 passi interi, avvia il passo N, avanza di S secondi con `gsap.globalTimeline.totalTime(...)` a piccoli passi e mette in pausa (esempio in `prova-2d-stanza-cinese-v4.html`).
2. `examples/animazioni-riferimento/estrai-fotogrammi.py` scatta i fotogrammi con Edge headless e li compone in una tavola (servono Pillow ed Edge).
3. Cerca salti, oggetti che compaiono o spariscono, mani staccate dal corpo, testo coperto, sovrapposizioni, ritagli.
4. Nella risposta di' che cosa hai controllato e che cosa giudica Patrick (il movimento vero).
