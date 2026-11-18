# Un file di testo per capitolo · modulo pilota Logica e IA simbolica

13/11/2026 · deciso con Patrick in conversazione.

## Perché

Patrick vuole **un posto solo, semplice, dove avere il controllo del testo** del sito, non solo per correggere ma per scrivere.
Quello che scrive lì deve comparire **identico** sulla pagina. Oggi lo stesso testo vive in più copie
(brainstorming unico di 2.373 righe → `contenuto.json` → pagina; slide riscritte in `slide_NN.py`; carte dei widget
ripetute nel JS e in `traduzioni.py`) e solo una copia si aggiorna da sola: è il «caos» da eliminare.

## Obiettivi

1. Un file Markdown per capitolo, `liceo/seconda/logica-ia-simbolica/testi/cap-01.md … cap-09.md`: **unica fonte**
   di tutto il testo visibile della pagina, comprese le carte dei widget.
2. La pagina si costruisce **direttamente** dal file del capitolo: niente `contenuto.json`, niente correzioni applicate dopo.
3. Un solo comando per lavorare: `python lavora.py` (in `_sorgenti/`) apre il sito in locale; quando Patrick salva un
   `cap-NN.md`, rifà quel capitolo e ricarica la pagina nel browser.
4. Un controllo automatico che il testo del file e quello della pagina coincidano, eseguito a ogni costruzione.
5. Dopo la divisione il brainstorming di Logica si **elimina** (resta nella storia di git). Patrick: «il brainstorming
   serve solo all'inizio».
6. Le slide continuano a funzionare come oggi, leggendo dai nuovi file (vengono rifatte nel passo 2).

## Non obiettivi (per ora)

- Rifare le slide: è il **passo 2**, separato, quando la fonte unica esiste.
- Gli altri moduli (Reti, Intro AI, Sviluppo web, Machine learning): si portano dopo, quando il pilota funziona.
- Modificare il testo direttamente nella pagina: eventualmente dopo, sopra questo flusso.
- Aggiornare la skill/plugin `didattica`: dopo il pilota, con il flusso provato.

## Anti-obiettivi (sarebbe un fallimento anche se funziona)

- Una frase sulla pagina che non sta nel file del capitolo, o una frase del file che non arriva sulla pagina.
- Un file intermedio da ricordarsi di rigenerare.
- Cambiare un titolo o aggiungere una figura e perdere **in silenzio** un'icona, un'animazione, uno schema.
- Un `.md` pieno di sintassi tecnica che Patrick non scriverebbe da sé.

## Strade considerate

1. **Un file per capitolo, unica fonte, pagina costruita da lì, `lavora.py` con ricarica** — scelta da Patrick.
2. Tenere il brainstorming unico e togliere solo json e correzioni: meno lavoro, ma resta un file di 2.400 righe,
   il contrario del «più controllo». Scartata.
3. Modifica direttamente nella pagina: comoda per i ritocchi, non per scrivere un capitolo; sotto servirebbe
   comunque la 1. Rimandata.

## Come è fatto un file di capitolo

Lo **stesso formato del brainstorming di oggi**, che Patrick conosce già: `## N. Titolo` + sottotitolo in corsivo,
`### N.k` paragrafi, `####` sotto-titoli, blocchi `> **[CONCETTO]**`, `[ESEMPIO]`, `[DOMANDA ALLA CLASSE]`,
`[ERRORE TIPICO]`, `[NELLA STORIA]`, `[RICORDA]`, `[FOTO]`, `[ANIMAZIONE]`, `[SCHEMA]`, `[WIDGET]`, tabelle,
elenchi, blocchi ``` di codice DLV. Il file di un capitolo è il pezzo corrispondente del brainstorming attuale,
copiato così com'è, con una sola aggiunta (sotto).

**Figure con un nome fisso.** Oggi le figure si chiamano per posizione (`F3.1.2` = seconda figura del 3.1): se Patrick
ne aggiunge una, tutte quelle dopo cambiano nome e animazioni/schemi/slide si attaccano alla figura sbagliata
(183 riferimenti in `capitolo_NN.py`, `slide_NN.py`, `js_*.js`). Nel file il nome si scrive una volta nell'etichetta:
`> **[SCHEMA F3.1.2]** *Smontare una frase*`. Alla divisione ogni figura riceve il nome che ha oggi, così nessun
riferimento cambia; una figura nuova prende un nome qualunque non usato (lo sceglie chi la realizza). Il lettore non
ricalcola più i nomi dalla posizione.

**Testo per Patrick, indicazioni per chi disegna.** Nei blocchi `[ANIMAZIONE]`, `[SCHEMA]`, `[WIDGET]` le righe che
descrivono il disegno sono indicazioni (non vanno sulla pagina), come oggi. Vanno sulla pagina: il titolo, i passi e la
scena iniziale delle animazioni (come oggi, via `anim_md`), e **le carte dei widget**.

## Che cosa resta nei file Python/JS (e perché)

- `capitolo_NN.py`: solo scelte grafiche — quale scena JS disegna una figura (`ANIM`, `SCHEMI`, `WIDGET`), riquadro
  delle viewBox, icone dei sotto-titoli (`IC`), modo delle foto, e il testo `aria` per chi non vede (non visibile).
  Nessun testo della pagina.
- `js_capNN_scene.js`: i disegni. Le etichette dentro i disegni (per esempio «8 e cinema» in un'animazione) fanno parte
  del disegno e restano lì.
- Le carte dei widget **escono dal JS**: `rendi.py` le legge dal blocco `[WIDGET]` del file e le scrive nella pagina
  come dati (`<script type="application/json">` accanto al widget o equivalente); il widget le legge da lì. Il formato
  delle carte nel `.md` è quello già usato (elenco numerato `«frase» → risposta, spiegazione`); per i widget che hanno
  più campi (traduci/leggi: frase, legenda, soluzione, spiegazione) si usa un formato a righe altrettanto leggibile,
  deciso da chi realizza. `traduzioni.py` si elimina: le sue carte vanno nel blocco del 2.5.

## Errori che non devono passare in silenzio

- Un'icona di `IC` il cui sotto-titolo non esiste più nel file → la costruzione si ferma e dice quale.
- Un nome di figura usato in `capitolo_NN.py`/`slide_NN.py` che non esiste nel file (o due figure con lo stesso nome)
  → si ferma e dice quale.
- Una figura scritta da Patrick senza nome (`[SCHEMA]` nudo) o con un nome che nessun file grafico usa → la pagina
  si costruisce lo stesso (con il titolo e un riquadro vuoto) e la console dice «figura da realizzare».
- Il controllo di `icone.py`/`controlla_icone.py`, che oggi dà falsi positivi e fa fallire `build.py`, non deve
  bloccare `lavora.py`: avvisa e basta.

## Il controllo «identico»

`controlla_testo.py NN`, chiamato alla fine di ogni costruzione: prende le frasi del file (senza etichette, senza le
indicazioni per chi disegna) e il testo della pagina (senza tag), le normalizza per le sole trasformazioni tipografiche
ammesse (virgolette dritte → « » / “ ”, apostrofi → ’, grassetti e corsivi, termini evidenziati) e segnala:
frasi del file che non sono nella pagina, e testo della pagina (fuori da disegni, navigazione, piè di pagina) che non
viene dal file. «Identico» = stesse parole nello stesso ordine.

## `lavora.py`

- Solo libreria standard Python (http.server + controllo della data dei file ogni mezzo secondo), nessuna dipendenza.
- Serve la radice del repo (i percorsi relativi del modulo salgono di 3 livelli), apre il browser sull'indice del modulo.
- Salvataggio di `testi/cap-NN.md` → `build.py NN` → la pagina aperta si ricarica da sola. Il codice di ricarica lo
  aggiunge il server mentre manda la pagina: **non viene mai scritto nei file `.html`**, quindi non finisce online.
- Errori di costruzione e avvisi del controllo si stampano nella console di `lavora.py` (e, se semplice, in una fascia
  nella pagina locale).

## Passaggio una tantum (migrazione)

1. Dividere il brainstorming nei 9 file, scrivendo i nomi attuali nelle etichette delle figure.
2. Cambiare `leggi_md.py` perché legga un capitolo dal suo file e restituisca la struttura che oggi va nel json;
   `rendi.py` e `slidelib.py` la usano direttamente (`cap_json(n)` → lettura del file). Eliminare `contenuto.json`.
3. Spostare le carte dei widget dal JS ai file `.md`.
4. **Rete di sicurezza:** ricostruire tutti e 9 i capitoli e confrontare le pagine e le slide con quelle di adesso.
   Devono essere uguali (a parte il modo in cui arrivano i dati dei widget). Se una differenza è nel *testo*, vuol
   dire che il json e il brainstorming non coincidevano: si elenca a Patrick e decide lui quale versione tenere.
5. Eliminare il brainstorming di Logica da `_brainstorming/`.

Attenzione: il repo ha lavoro non committato su Logica (slide cap. 2–3, motore aula, copertine, icone): il confronto
del punto 4 va fatto rispetto ai file così come sono ora, e niente va sovrascritto senza essere stato ricostruito
uguale.

## Lasciato a chi realizza

Il formato a righe delle carte dei widget a più campi; come i widget leggono i dati dalla pagina; la porta del server;
come si presenta l'avviso nella pagina locale; la normalizzazione esatta del controllo «identico».
