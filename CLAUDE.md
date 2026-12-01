# Informatica con il Prof. Patrick · regole del repository

Sito didattico di Patrick (GitHub Pages). Queste regole valgono in ogni sessione aperta su questa cartella.

## Sempre
- Rispondi **in italiano**.
- Nessun commit né push se Patrick non lo chiede.
- Il testo dei capitoli è di Patrick: non riscriverlo, non aggiungere frasi tue sulla pagina senza chiedere.

## Dove stanno le regole
Le regole su testo, slide, animazioni e flusso di lavoro stanno nelle skill **di questo repository**, in `.claude/skills/`:
- `1-brainstorming` – fase 1, dall'argomento al brainstorming in Markdown;
- `2-sito-dispensa-quiz` – fase 2, sito, slide di Presenta in aula, dispensa, quiz (leggi sempre `references/decisioni.md`, `scrittura-e-forma.md`, `slide.md`, `stile-animazioni.md`);
- `slide-lezione-vecchia` – solo se Patrick chiede un .pptx.

Usa queste e **non** quelle del plugin `didattica:*` (versioni vecchie). Quando Patrick dà un feedback che vale in generale, scrivilo **una volta sola** nel file della skill dove si cerca: vale dalla sessione dopo, non c'è niente da impacchettare o ricaricare.

## Il testo: un file per capitolo (dal 13/11/2026 Logica e IA simbolica, dal 17/11/2026 anche Machine learning, dal 23/11/2026 i cap. 1 e 9 di Sviluppo Web)
- In `liceo/seconda/logica-ia-simbolica/testi/cap-NN.md` (e in `liceo/terza/machine-learning/testi/`) c'è **tutto** il testo delle pagine, carte dei widget comprese. È l'unica fonte: niente `contenuto.json`, niente correzioni applicate dopo. Il sottotitolo in corsivo è anche la descrizione del capitolo nell'indice del modulo (`build.py` aggiorna `assets/modulo.js`). Eccezioni, ancora fuori dal file: le scritte dentro i disegni, i bottoni dei widget e il testo `aria`; il contenuto dei widget che non sono a carte (interruttori, verifica la legge, relazioni, mondo dei blocchi, acqua calda, meccanico dello scooter: è nel loro JS); i blocchi degli schemi in una riga (`forma(...)` in `capitolo_NN.py`). Il controllo «identico» non li vede. In Machine learning restano fuori anche i due widget del capitolo 1 e la tabella dello schema F1.1.1; il capitolo 2 ha in più: le scene delle animazioni, gli schemi e i due widget stanno in `js_cap02_scene.js` e `js_cap02_dati.js` (si compongono con `monta_js.py 02`), le scritte dentro i disegni sono nel loro JS. Guida per Patrick: `testi/LEGGIMI.md`.
- Sviluppo Web: `testi/cap-01.md` e `testi/cap-09.md` (Git, GitHub e pubblicazione); i capitoli 2–4 prendono ancora il testo da `contenuto.json` (`rendi.cap_json` sceglie da solo), i 5–7 da `_sorgenti/css/capNN.py`. Restano fuori dal file le scritte nelle scene (`js_capNN_scene.js`, animazioni GSAP con il kit `js_gsap.js` e i dispositivi di `js_disegni_web.js`), il mini sito del widget linguaggi e gli schemi in una riga `forma(...)`.
- Le figure hanno un nome fisso nell'etichetta (`[SCHEMA F3.1.2]`): non rinominarle. Una figura nuova senza nome → «figura da realizzare».
- `python lavora.py` (in `_sorgenti/`): sito in locale, ricostruisce il capitolo a ogni salvataggio. `python build.py NN` rifà un capitolo e alla fine esegue `controlla_testo.py NN` (file e pagina devono dire le stesse cose). Prove: `python prova_testi.py`.
- Gli altri moduli (Reti, Intro AI, e Sviluppo web nei cap. 2–7) usano ancora brainstorming/Word + `contenuto.json`: si portano a `testi/` quando Patrick lo chiede.

## Cartelle
- Moduli: `liceo/<anno in parole>/<modulo>/` (3 livelli sotto la radice); dentro, `_sorgenti/` con gli script che costruiscono pagine e slide.
- Motore delle slide condiviso: `assets/aula/`.
- Brainstorming: `_brainstorming/` (serve solo per partire con un modulo nuovo).
- Documenti di lavoro: `utility/docs/` (progetti in `utility/docs/superpowers/specs/`, piani in `.../plans/`). Se uno strumento crea `docs/` alla radice, spostalo lì.
