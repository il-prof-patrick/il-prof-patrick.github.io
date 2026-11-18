# Un file di testo per capitolo · Piano di lavoro

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** il testo di ogni capitolo di Logica e IA simbolica vive in un solo file `testi/cap-NN.md`, la pagina si costruisce direttamente da lì e `python lavora.py` la ricostruisce e ricarica a ogni salvataggio.

**Architecture:** `leggi_md.py` passa da «brainstorming unico → contenuto.json» a `leggi_capitolo(n)` che legge `testi/cap-NN.md` e restituisce la stessa struttura che oggi sta nel json, con i nomi delle figure scritti nelle etichette. `rendi.py` e `slidelib.py` chiamano quella funzione al posto di `cap_json`. Le carte dei widget a carte passano dal JS al `.md` e arrivano al JS come dati nella pagina. Un controllo confronta testo del file e testo della pagina; `lavora.py` (solo libreria standard) serve il sito e ricostruisce.

**Tech Stack:** Python 3 (quello di anaconda già usato), JS del sito (nessun bundler), nessuna dipendenza nuova.

**Spec:** `utility/docs/superpowers/specs/2026-11-13-testi-per-capitolo-design.md`

Cartelle: `M` = `liceo/seconda/logica-ia-simbolica/`, `S` = `M/_sorgenti/`, `BR` = `_brainstorming/Brainstorming - Logica e IA simbolica (Seconda liceo).md`, `TMP` = scratchpad della sessione.

## Global Constraints

- Unica fonte del testo visibile: `M/testi/cap-NN.md` (NN a due cifre, 01–09). Nessuna frase visibile scritta in `.py`/`.js`, tranne le etichette dentro i disegni, i bottoni dei widget e il testo `aria`.
- Formato del file = formato del brainstorming attuale; unica aggiunta il nome della figura nell'etichetta: `> **[SCHEMA F3.1.2]** *Titolo*`.
- Nessuna correzione applicata dopo, nessun file intermedio (`contenuto.json` sparisce).
- Il codice di ricarica di `lavora.py` non si scrive mai nei file `.html`.
- `lavora.py`: solo libreria standard.
- Errori silenziosi vietati: icona senza sotto-titolo, nome di figura inesistente o doppio → la costruzione si ferma e dice quale. Figura senza nome o senza grafica → pagina costruita, avviso «figura da realizzare».
- Il repo ha lavoro **non committato** su Logica: niente va sovrascritto se prima non è stato ricostruito uguale. Nessun commit: li fa Patrick.
- Test: script Python con `assert` (come il resto di `_sorgenti/`), niente pytest.

## Review Focus

1. Patrick cambia il testo di un `####` che ha un'icona in `IC` → la costruzione deve fermarsi con «icona senza sotto-titolo: …», non perdere l'icona in silenzio. (Test nel Task 3.)
2. Patrick aggiunge una figura in mezzo a un paragrafo → le figure dopo devono tenere il loro nome e la loro grafica. (Test nel Task 2.)
3. Patrick scrive un `[WIDGET]` o `[SCHEMA]` nudo, senza nome → pagina costruita con titolo e riquadro vuoto, avviso «figura da realizzare». (Test nel Task 3.)
4. Patrick salva un `.md` con un errore di formato (riquadro `[DOMANDA ALLA CLASSE]` senza riga «…») → `lavora.py` stampa l'errore con capitolo e riga e continua a girare. (Test nel Task 5.)
5. Patrick usa virgolette dritte o apostrofi dritti nel `.md` → il controllo «identico» non deve segnalarli come differenze. (Test nel Task 4.)

---

### Task 0: Le regole nel repo (non più nel plugin)

Patrick (13/11): vuole un file con le regole da seguire che non vada ricaricato a mano a ogni modifica, come succede con il plugin `didattica`.

**Files:**
- Create: `.claude/skills/1-brainstorming/`, `.claude/skills/2-sito-dispensa-quiz/`, `.claude/skills/slide-lezione-vecchia/` (copia della 3.20.0 da `~/.claude/plugins/synced/…/didattica~g2/skills/`), `CLAUDE.md` alla radice.
- Modify: le regole delle skill che la memoria ha superato (vedi Step 2); `memory/*.md` → rimando alle skill del repo.

- [ ] **Step 1:** copiare le tre skill; controllare che non contengano dati personali (email, nomi di studenti): il repo è pubblico.
- [ ] **Step 2:** portare nelle skill le regole che oggi stanno solo in memoria: niente `msg`/`riga`/note nelle slide, due concetti = due paragrafi, copertine senza indice con foto legata al capitolo; slide nello stesso ordine della pagina (e la precisazione sulle preconoscenze); un argomento in un punto solo; definizioni formali + «In altre parole»; ricerca nel modulo (`MODULO.sinonimi`); percorsi `liceo/<anno>/<modulo>/`. Ogni regola una volta sola, nel file della skill dove si cerca.
- [ ] **Step 3:** `CLAUDE.md` corto: lingua (italiano), dove stanno regole e testi, «usa le skill del repo, non `didattica:*`», il testo dei capitoli è di Patrick (non riscriverlo senza chiedere), nessun commit senza richiesta. Dopo il Task 6 si aggiunge il flusso `testi/` + `lavora.py` e si aggiorna `2-sito-dispensa-quiz`.
- [ ] **Step 4:** nella memoria le voci che duplicano le regole diventano rimandi («la regola sta in `.claude/skills/…`»).

### Task 1: Fotografia di partenza

**Files:**
- Create: `TMP/prima/` (pagine, slide, json di adesso)

**Interfaces:**
- Produces: `TMP/prima/contenuto.json` (output di `leggi_md.leggi()` di adesso, con gli id), `TMP/prima/capitolo-NN.html`, `TMP/prima/assets/capitolo-NN-aula.js` per NN = 01…09.

- [ ] **Step 1:** copiare `S/contenuto.json` in `TMP/prima/contenuto-committato.json`; generare l'output attuale di `leggi()` con gli id (stesso codice di `__main__` di `leggi_md.py`, ma scritto in `TMP/prima/contenuto.json`, senza toccare `S/`).
- [ ] **Step 2:** confrontare i due json. Expected: uguali. Se differiscono, annotare i capitoli diversi: la pagina oggi usa il **committato**, quindi quello è il riferimento; le differenze vanno nell'elenco per Patrick (Task 6).
- [ ] **Step 3:** generare in `TMP/prima/` pagine e slide di tutti i capitoli con il codice di adesso: `python capitolo_NN.py TMP/prima` e `python slide_NN.py TMP/prima` per NN = 01…09. Expected: 9 html + 9 `-aula.js`, nessun errore. Confrontarli con quelli in `M/`: devono essere uguali (se no, il repo non è ricostruibile così com'è: fermarsi e dirlo).

### Task 2: I nove file dei capitoli e `leggi_capitolo(n)`

**Files:**
- Create: `TMP/dividi.py` (una tantum), `M/testi/cap-01.md … cap-09.md`, `S/prova_testi.py`
- Modify: `S/leggi_md.py` (regex `TAG`, `leggi()` → `leggi_capitolo(n)`, niente scrittura del json)

**Interfaces:**
- Consumes: `TMP/prima/contenuto-committato.json` (Task 1).
- Produces: `leggi_capitolo(n: int) -> dict` in `S/leggi_md.py`, stessa forma di un elemento di `chapters` del json (`n, titolo, intro, sezioni[{num, titolo, blocchi}], ricorda`), con `id` delle figure letto dall'etichetta (assente se l'etichetta non ha nome). `TESTI = os.path.join(QUI, '..', 'testi')`.

- [ ] **Step 1: test che fallisce** — `S/prova_testi.py`:
  - `prova_uguale_al_json()`: per n in 1…9, `leggi_capitolo(n) == json_committato['chapters'][n-1]` (json caricato da `TMP/prima/contenuto-committato.json` passato come argomento).
  - `prova_nome_fisso()`: un testo di capitolo minimo con due `[SCHEMA A1]` e `[SCHEMA B2]`, poi lo stesso con un `[SCHEMA]` nudo inserito in mezzo → `B2` resta `B2`, il nudo non ha `id`. (Serve `leggi_testo(testo: str) -> list[dict]` come funzione interna che `leggi_capitolo` chiama sul file.)
  - `prova_tag_con_spazi()`: `**[NELLA STORIA]** *x*` e `**[DOMANDA ALLA CLASSE]** · scopo: errore` si leggono come oggi (lo spazio non va preso per un nome).
- [ ] **Step 2:** `python prova_testi.py <json>` → FAIL (`leggi_capitolo` non esiste).
- [ ] **Step 3:** `TAG = re.compile(r'^\*\*\[([A-Z][A-Z ]*?)(?: ([^\s\]A-Z][^\s\]]*|[A-Z][^\s\]]*\d[^\s\]]*))?\]\*\*\s*(.*)$')` (nome = parola con una cifra o una minuscola); `sottoblocco` riceve il nome e lo mette in `id` per le figure; via il calcolo posizionale degli id in `__main__`; `leggi_testo` = l'attuale `leggi()` su una stringa; `leggi_capitolo(n)` legge `TESTI/cap-%02d.md` e restituisce l'unico capitolo. Un errore di formato solleva `ValueError('cap-NN.md riga K: …')`.
- [ ] **Step 4: `TMP/dividi.py`** — taglia `BR` sui `## N.` (la legenda in testa al brainstorming non va in nessun capitolo); per ogni capitolo percorre le righe e scrive nell'etichetta di ogni figura che nel json committato ha un id quel nome, nell'ordine (le foto fuse in un riquadro non hanno id e restano nude). Dove il json committato e `BR` differiscono (Task 1, Step 2), il testo del file è quello del **committato** e la differenza va nell'elenco per Patrick. Titoli dei widget riscritti come compaiono oggi sulla pagina (`Prova tu: x` → `Prova tu · x`).
- [ ] **Step 5:** `python TMP/dividi.py` poi `python prova_testi.py TMP/prima/contenuto-committato.json` → PASS.

### Task 3: Pagina e slide costruite dai file, con gli errori che parlano

**Files:**
- Modify: `S/rendi.py:18-19` (`CONT`, `cap_json`), `S/rendi.py:61` (`capitolo`), `S/slidelib.py:7,46`, `S/build.py`
- Delete: `S/contenuto.json` (solo a fine task, test passati)
- Test: `S/prova_testi.py`

**Interfaces:**
- Consumes: `leggi_capitolo(n)` (Task 2).
- Produces: `cap_json(n)` in `rendi.py` = `leggi_capitolo(n)` (stesso nome, così `figura_md`, `anim_md`, `schema_js`, `slidelib` non cambiano). `AVVISI: list[str]` in `rendi.py`, riempita durante `capitolo()` e stampata alla fine.

- [ ] **Step 1: test che falliscono** in `prova_testi.py`:
  - `prova_icona_orfana()`: `capitolo(n, dict(IC={'Titolo che non c’è': 'table'}), out)` su un capitolo vero → `ValueError` il cui messaggio contiene `Titolo che non c’è`.
  - `prova_nome_sconosciuto()`: `ANIM={'F9.9.9': …}` → `ValueError` con `F9.9.9`. Due figure con lo stesso nome nel file → `ValueError` con il nome.
  - `prova_figura_da_realizzare()`: testo con un `[SCHEMA]` nudo → la pagina ha il titolo dentro un `<figure>` e `AVVISI` contiene `figura da realizzare`.
- [ ] **Step 2:** run → FAIL.
- [ ] **Step 3:** `cap_json = leggi_capitolo` (con cache per capitolo); in `capitolo()` i tre controlli sopra (le chiavi di `ANIM/SCHEMI/FOTO/WIDGET` vanno confrontate con gli id del capitolo; le chiavi usate da `slide_NN.py` con `c.usati['fig']` vanno controllate allo stesso modo in `slidelib.Capitolo`); figura senza nome o senza voce nei dizionari → `schema(titolo, '<svg viewBox="0 0 720 200"></svg>', '')` + avviso. Togliere da `rendi.capitolo` il ramo `CORREZIONI` (nessun capitolo lo usa). In `build.py` il passo icone non fa più `sys.exit`: stampa l'elenco e continua.
- [ ] **Step 4:** run test → PASS. Poi `python capitolo_NN.py TMP/dopo` e `python slide_NN.py TMP/dopo` per 01…09 e `diff -r TMP/prima TMP/dopo` sugli html e gli `-aula.js`. Expected: nessuna differenza. Solo allora cancellare `S/contenuto.json` e riprovare un capitolo.

### Task 4: Carte dei widget nel testo, controllo «identico»

**Files:**
- Modify: `M/testi/cap-02.md` (widget proposizione, traduci, leggi), `M/testi/cap-04.md` (fallacie), `S/leggi_md.py` (`sottoblocco` per `WIDGET`), `S/sitolib.py:155` (`widget`), `S/rendi.py` (ramo widget), `M/assets/sito.js:272` (`base`), `S/js_aiuti.js:113,192`, `S/js_cap02_scene.js:4,237,251`, `S/js_cap04_scene.js:76`, `S/slide_02.py:9`, `S/build.py`
- Create: `S/controlla_testo.py`
- Delete: `S/traduzioni.py`

**Interfaces:**
- Consumes: `cap_json(n)` (Task 3).
- Produces:
  - Nel blocco `WIDGET` di `leggi_md`: chiave `carte: list[dict]` (assente se il blocco non ha elenco numerato) e `fine: str` (riga `Alla fine: …`). Formati, una carta per riga numerata:
    - a scelta: `1. «frase» → si: spiegazione` · con nome: `1. «frase» → fallacia (affermazione del conseguente): spiegazione` → `{testo, giusta, nome?, spiega}`;
    - da scrivere: `1. «frase» (legenda) → **soluzione**. spiegazione` (il formato che il 2.5 usa già) → `{testo, legenda, sol, spiega}`.
  - `widget(nome, titolo, dati=None)` in `sitolib.py`: `<div class="tela" data-widget="…" data-titolo="…">` + se `dati` un `<script type="application/json" class="wid-dati">` dentro la `figure`.
  - In `sito.js` `base(el, titolo, badge)`: usa `el.dataset.titolo` se c'è. `widgetCarte(nome, titolo, scelte, carte, fineTesto)` e `widgetScrivi(...)`: se l'elemento ha `.wid-dati`, carte e testo finale vengono da lì (gli argomenti restano per le slide/aula finché non c'è il passo 2).
  - `controlla(n: int) -> list[str]` in `controlla_testo.py`: elenco di frasi che mancano; `python controlla_testo.py NN` le stampa, codice di uscita 0 sempre.

- [ ] **Step 1:** portare nei `.md` le carte **come sono oggi sul sito** (testo del JS), nei formati sopra; ogni differenza col testo che il `.md` aveva va nell'elenco per Patrick. Togliere le carte dal JS (le chiamate passano `null` per le carte) e importare in `slide_02.py` le carte da `cap_json(2)` invece che da `traduzioni`.
- [ ] **Step 2: test che falliscono** in `prova_testi.py`:
  - `prova_carte()`: `cap_json(2)` ha nel widget F2.1.? 6 carte, la quinta `{'testo': '«La pizza è il cibo più buono»', 'giusta': 'no', 'spiega': …}`; `traduci` e `leggi` 12 carte ciascuno; `cap_json(4)` fallacie 10 carte con `nome`.
  - `prova_identico()`: `controlla(n) == []` per n = 1…9.
  - `prova_tipografia()`: un testo con `"vero"` e `l'ombrello` contro una pagina con `“vero”` e `l’ombrello` → nessuna differenza; una parola cambiata → una differenza.
- [ ] **Step 3:** run → FAIL.
- [ ] **Step 4:** implementare. Il controllo: frasi del file = tutti i testi della struttura di `cap_json(n)` tranne le righe di descrizione di animazioni/schemi/widget (`x` delle figure) e i nomi; ognuna passata per `virgolette()` e privata di `**`, `*`, `` ` ``; pagina = testo di `<main>` senza tag, `html.unescape`, spazi uniti; ogni frase deve essere sottostringa. In più al contrario: ogni `<p>`, `<li>`, `<h2>`, `<h3>`, `<td>` dentro `<main>` e fuori da `<svg>`/`.tela` deve stare nel testo del file. `build.py` chiama `controlla_testo.py NN` alla fine.
- [ ] **Step 5:** run test → PASS. Aprire `capitolo-02.html` e `capitolo-04.html` con `S/prova_sito.js` (Playwright, cache disattivata) e provare i quattro widget: carte che scorrono, risposta, testo finale. Generare le slide del cap. 2 e verificare che le due slide `esercizi` abbiano le stesse 12+12 carte di prima.

### Task 5: `lavora.py`

**Files:**
- Create: `S/lavora.py`
- Test: `S/prova_testi.py`

**Interfaces:**
- Consumes: `build.py NN` (Task 3–4).
- Produces: `python lavora.py [porta]` (porta 8000). Funzioni testabili: `capitoli_cambiati(prima: dict, ora: dict) -> list[str]` (date dei file `testi/cap-NN.md` → NN cambiati) e `con_ricarica(html: bytes) -> bytes` (aggiunge lo script prima di `</body>`).

- [ ] **Step 1: test che falliscono:** `capitoli_cambiati({'02': 1.0, '03': 1.0}, {'02': 2.0, '03': 1.0}) == ['02']`; `b'<script' in con_ricarica(b'<html><body>x</body></html>')`; dopo aver fatto girare `con_ricarica` i file `M/capitolo-*.html` sul disco non contengono `__versione`.
- [ ] **Step 2:** run → FAIL.
- [ ] **Step 3:** `ThreadingHTTPServer` con radice del repo; le pagine `.html` passano per `con_ricarica`; `/__versione` restituisce un numero che cresce a ogni ricostruzione; lo script nella pagina lo chiede ogni secondo e ricarica quando cambia. Un thread guarda le date dei `.md` ogni mezzo secondo e lancia `build.py NN`: l'uscita (errori di formato con capitolo e riga, avvisi, controllo identico) va nella console e il server non si ferma mai. All'avvio apre il browser su `http://localhost:8000/liceo/seconda/logica-ia-simbolica/index.html`.
- [ ] **Step 4:** run test → PASS. Prova vera: avviare `lavora.py`, aprire il cap. 2, cambiare una parola in `cap-02.md`, salvare → la pagina si ricarica con la parola nuova entro 2–3 s; rimettere la parola. Togliere la riga «…» da una `[DOMANDA ALLA CLASSE]` → errore in console con `cap-02.md riga`, server vivo; rimetterla.

### Task 6: Chiusura

**Files:**
- Delete: `BR`
- Modify: `memory/modulo-logica-ia-simbolica.md` (+ nuova memoria sul flusso, riga in `MEMORY.md`)

- [ ] **Step 1:** rifare tutti i capitoli con `build.py NN` (pagine, scene, slide) e confrontare con `TMP/prima`: unica differenza ammessa = i widget (dati nella pagina, titolo in `data-titolo`). Controllo identico vuoto per 1…9.
- [ ] **Step 2:** cancellare `BR` (resta in git) e cercare riferimenti rimasti: `grep -rn "Brainstorming - Logica" liceo/seconda/logica-ia-simbolica` → nessun risultato fuori dai commenti storici.
- [ ] **Step 3:** aggiornare la memoria: dove sta il testo, come si lavora (`lavora.py`), nomi fissi delle figure, cosa resta nel JS. Preparare per Patrick l'elenco delle differenze trovate (Task 1, 2, 4) con la scelta fatta per ognuna.
