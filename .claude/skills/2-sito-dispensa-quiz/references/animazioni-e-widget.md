# Animazioni a passi, schemi e widget «Prova tu»

Esempio completo e funzionante: `examples/capitolo-04/capitolo-04.js` (scene f-hub, f-tabmac, f-router, f-modem e widget `switch`).

## 1. HTML (generato da `sitolib.anim`)

```html
<div class="tela passi-anim" id="f-router" data-titolo="Il router come centro di smistamento"
     data-inizio="Tre reti locali collegate da quattro router.">
  <svg viewBox="0 0 720 270" role="img" aria-label="…"></svg>
  <ol class="passi-testo"><li>Testo del clic 1</li><li>Testo del clic 2</li></ol>
</div>
```

Il motore (`sito.js`, `avviaPassi`) aggiunge da solo: titoletto, riquadro descrizione in alto (passo 0 = `data-inizio`), comandi Indietro / Avanti / Ricomincia, «passo i di n». Le `li` diventano le descrizioni dei passi: **mai** scrivere "Clic 1" nel testo.

## 2. La scena (in `assets/capitolo-NN.js`)

```js
(function () {
  var K = window.SCENA, S = K.S, pa = K.pa, costruisci = K.costruisci;
  costruisci('f-router', function (svg, A) {
    A.box(20, 110, 120, 60, 'nodo');                // rettangolo (classe)
    A.txt(80, 145, 'rete di casa', 't');             // testo (x, y, testo, classe, opzioni, ancoraggio)
    A.path('M140 140 L210 140');                     // linea (classe 'lin' di default)
    A.via('ro1', 'M140 140 L210 140');               // percorso invisibile per i pacchetti
    A.pk('ro1', { p: 1, resta: true, d: 1000 }, '→ scuola');   // pacchetto che scorre lungo la via al passo 1
    A.box(20, 200, 150, 50, 'nodo evid', { p: 1, f: 3, r: 1000 }); // compare al passo 1, sparisce dopo il 3, con ritardo 1 s
  });
})();
```

Opzioni comuni `{ p, f, r, d, resta, inv }`:
- `p` passo in cui compare (senza `p` = visibile dal passo 0: **la scena iniziale deve avere già tutto il necessario**);
- `f` ultimo passo in cui resta visibile;
- `r` ritardo in ms dentro il passo; `d` durata del movimento;
- `resta` il pacchetto resta fermo alla fine della via; `inv` percorre la via al contrario.

**Dispositivi disegnati, non rettangoli** (richiesta di Patrick: quando la scena parla di telefono, router, computer… deve esserci qualcosa che li rappresenta, non un riquadro con il nome). `A.disp(tipo, x, y, { s, nome, sotto, attivo, p, f, r })` disegna l'oggetto centrato in (x, y), con il nome sotto se serve:
`telefono`, `computer`, `portatile`, `server`, `router`, `switch`, `modem`, `accesspoint`, `antenna`, `satellite`, `parabola`, `casa`, `centrale`, `armadio`, `nuvola`, `globo` (galleria in `examples/glifi.png`). I riquadri restano solo per cose astratte (reti, tabelle, «trasmettitore»). Per mettere il nome accanto invece che sotto, vedi la funzione `nodo` di `examples/capitolo-04/capitolo-04.js` (nome a sinistra, a destra o sotto, con uno sfondo `nodo-sfondo` che copre le linee). Se manca un dispositivo, aggiungilo a `glifo()` in `modello/assets/scena.js` con le classi `nodo`, `schermo`, `filo`, `led`, `onda`.

### Disegnare oggetti di argomenti diversi (non solo reti)
Tre livelli, dal più veloce al più curato; la regola è sempre la stessa: **l'oggetto si riconosce a colpo d'occhio, mai un riquadro con il nome**.
1. **Dispositivi già pronti** con `A.disp(...)` (elenco sopra).
2. **Qualunque icona Lucide** (oltre 1500: `cpu`, `memory-stick`, `hard-drive`, `database`, `lock`, `key`, `user`, `file-text`, `printer`, `brain`, `bot`, `microchip`…) con `A.icona(nome, x, y, { s: 40, nome, sotto, tono: 'brand'|'accent'|'errore', p, f, r })`. Prima aggiungila al modulo: `python3 scripts/icone.py <cartella del sito> cpu database lock` (scrive `assets/icone.js`; se un nome non esiste propone i simili; elenco su lucide.dev/icons). Galleria d'esempio: `examples/icone.png`. Vanno bene per oggetti piccoli o simbolici.
3. **Oggetto disegnato su misura** quando conta la sua forma o le sue parti (una CPU con i registri, una porta logica AND/OR, un nodo di un albero, una pila, un disco con le tracce, un transistor…): aggiungilo a `glifo()` in `modello/assets/scena.js` con le stesse regole di stile (centrato in 0,0, circa 60×52, classi `nodo`/`nodo attivo` per il corpo e `schermo`, `filo`, `led`, `onda`, `porta`, `pannello` per i dettagli, così funziona anche in tema scuro), poi aggiorna la galleria (`examples/glifi.png`). Così resta **disponibile per tutti i moduli futuri**: la libreria cresce argomento dopo argomento.

Prima di disegnare una scena, fai la lista degli oggetti che compaiono e scegli per ognuno il livello; guarda poi gli screenshot in chiaro e in scuro.

`A.g(o)` crea un gruppo con le stesse opzioni (per comporre oggetti), `A.pk(via, o, testo, classe, larghezza)` con classe `pkt` (ambra), `pkt-ok` (verde), `pkt-err` (rosso).

Per valori continui (barre che si riempiono, onde, contatori) si usa un hook:
```js
window.ANIM_HOOK = window.ANIM_HOOK || {};
ANIM_HOOK['f-gara'] = function (el, svg) {
  return { passo: function (i, anim, lista) { /* disegna lo stato del passo i; se anim, usa WIDGET.tween e aggiungi a lista */ } };
};
```

### Classi SVG disponibili (da `sito.css`)
- forme: `nodo`, `nodo attivo` (pieno verde), `nodo evid` (verde chiaro), `nodo guasto` (rosso tratteggiato), `anello` (contorno ambra di evidenza), `fondo`, `riemp`
- linee: `lin`, `lin att` (ambra), `lin ok` (verde), `lin err` (rossa tratteggiata)
- testi: `t` (normale), `t-m` (secondario), `t-s` (mono piccolo), `t-eti` (etichetta maiuscola), `t-on` (su fondo verde), `t-b` (verde), `t-a` (ambra), `t-e` (rosso), `t-mono`
- pacchetti: `pkt`, `pkt-ok`, `pkt-err`

### Regole di disegno
- viewBox largo 720, altezza secondo il bisogno (190–330).
- Etichette lontane dalle linee, mai sopra altri testi; spazio a destra per le scritte lunghe.
- Le scritte che commentano un passo vanno in una zona libera (sotto o a lato), non sopra il disegno.
- Dopo ogni modifica: `scripts/prova_sito.js` e guardare i fotogrammi di ogni passo.
- Il motore mostra e nasconde gli elementi con `opacity`: **non impostare `style.opacity`** su un elemento a passi (resterebbe sempre visibile); per la trasparenza usa `stroke-opacity`/`fill-opacity`.
- Un elemento con solo `f` (senza `p`) è visibile dal passo 0 fino al passo `f` (il motore aggiunge `p: 0`).
- Secondo esempio completo: le scene del capitolo 2 di Reti e Internet (doppino, riflessione totale, FTTC/FTTH, handover, satelliti, cavi sottomarini) e il widget con cursore `distanza` sono in `examples/capitolo-02/capitolo-02.js`.

## 3. Schemi statici
SVG scritto direttamente nel generatore con le stesse classi (`sitolib.schema(titolo, svg, id)`), viewBox 720×H. Esempi: piante del Wi-Fi e firewall in `examples/capitolo-04/genera_capitolo_04.py`.

## 4. Widget «Prova tu»
```js
var W = window.WIDGET;
W.registra('switch', function (el) {
  var b = W.base(el, 'Prova tu · hub o switch?', 'tabella MAC–porta');   // titolo e badge
  b.ctrl.appendChild(W.scelta([['hub','Hub'],['switch','Switch']], 'switch', function (v) { … }));
  b.ctrl.appendChild(W.bottone('Invia', invia, 'primario'));
  var svg = W.s('svg', { viewBox: '0 0 720 280' }); el.appendChild(svg);
  b.chiudi();                       // aggiunge la riga di stato in fondo
  b.dica('Messaggio', 'att');       // testo nella riga di stato (tono: '', 'ok', 'att', 'err')
});
```
Altri aiuti: `W.cursore(etichetta, min, max, val, step, fn, formato)`, `W.dato(chiave, valore)`, `W.h(tag, attr, figli)`, `W.s(tag, attr)` (SVG), `W.tween(el, ms, frame, fine)`, `W.dopo(el, ms, fn)`.
I widget si inseriscono nella pagina con `sitolib.widget(nome)` e nelle slide con il tipo `widget`.

**Il widget mostra il meccanismo, non solo il risultato** (Patrick, 9/12/2026, sul meccanico dello scooter di Logica 8.2: «l'idea è carina ma non si capisce niente»). Una domanda alla volta con sì/no e una diagnosi in fondo non bastano: tutto ciò che il programma usa (le regole, i fatti) sta **sempre in vista**, e ogni risposta cambia qualcosa nel disegno (condizione chiesta in ambra, vera in verde, falsa in rosso, regola scartata spenta, regola che scatta in verde); la spiegazione («perché te lo chiedo», «come ci sono arrivato») si mostra da sola, non dietro un pulsante.
