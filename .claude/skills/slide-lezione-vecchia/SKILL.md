---
name: slide-lezione-vecchia
description: Slide PowerPoint (.pptx) in stile editoriale chiaro, con dispensa Word e quiz Kahoot da un JSON. Da usare SOLO quando Patrick chiede esplicitamente un file PowerPoint (.pptx); per le lezioni del sito, le slide di Presenta in aula, la dispensa e il quiz del modulo si usa la skill 2-sito-dispensa-quiz, che riusa gli script di dispensa e Kahoot di questa skill.
---

# Slide per le lezioni

Questa skill produce tre materiali coerenti tra loro:

1. **Slide** (.pptx) nello stile visuale descritto sotto, generate con `scripts/build_slide.js`
2. **Dispensa per gli studenti** (.docx modificabile), generata con `scripts/build_dispensa.js`
3. **Quiz Kahoot** da 50 domande a scelta multipla (.xlsx), generato con `scripts/build_kahoot.py`

I formati JSON che gli script accettano sono in `references/formato_json.md`: leggilo prima di scrivere qualsiasi JSON.

## 1. Prima di tutto: chiedi sempre

Non iniziare mai a produrre materiali senza aver chiesto (con lo strumento di domande a scelta, se disponibile):

- **Modalità**: l'utente fornisce il contenuto preciso (testo, appunti, file) oppure indica solo l'argomento?
- **Classe e anno** (es. "3A, terzo anno"): determina linguaggio, profondità ed esempi.
- **Durata della lezione** o numero di slide desiderato.

Se alcune risposte sono già nel messaggio o nella conversazione, non richiederle. Se conosci il nome del docente e la materia dal contesto, usali nei metadati; altrimenti lasciali vuoti invece di inventarli.

## 2. Il flusso di lavoro dipende dalla modalità

### Modalità A: contenuto fornito dall'utente
Il contenuto dell'utente è la fonte unica. Produci in un colpo solo dispensa, slide e quiz. Puoi riorganizzarlo, semplificarlo e aggiungere esempi ed esercizi (sono parte della struttura didattica), ma **non aggiungere argomenti nuovi**. Se aggiungi esempi o esercizi che non erano nel materiale, dillo nel messaggio finale.

### Modalità B: solo l'argomento
Il lavoro si divide in due tempi, perché il docente vuole validare il contenuto prima di vedere le slide.

1. **Primo passo**: scrivi solo la dispensa, consegnala e **fermati**. Spiega che può modificarla liberamente in Word e ricaricarla nella chat quando è pronta. Non generare slide né quiz in questo passo.
2. **Secondo passo** (quando l'utente ricarica la dispensa): leggila con `pandoc -t markdown file.docx` e trattala come fonte definitiva. Ciò che il docente ha tolto non deve ricomparire, ciò che ha aggiunto deve esserci. Poi genera slide e quiz. Se l'utente dice che la dispensa va bene così senza ricaricarla, usa la versione che hai prodotto.

## 3. La dispensa

La dispensa serve allo studio a casa, quindi è più completa delle slide: deve essere comprensibile anche per chi era assente. Struttura tipica: introduzione breve, sezioni numerate con spiegazioni, definizioni, esempi ed esercizi, poi riepilogo e glossario.

- Adatta il linguaggio alla classe: nel biennio frasi più brevi ed esempi quotidiani, nel triennio terminologia tecnica e collegamenti con il mondo professionale.
- Leggibilità per studenti con DSA: frasi brevi, un concetto per paragrafo, parole chiave in `**grassetto**`, elenchi al posto dei blocchi lunghi, niente corsivi estesi.
- Usa i riquadri per tipo di blocco (definizione, esempio, esercizio, attenzione): aiutano lo studente a orientarsi nel testo.
- Negli esempi di codice, righe brevi e commenti in italiano.
- Se un esercizio ha una soluzione, mettila nella dispensa: serve per lo studio autonomo.

## 4. Le slide

### Identità visiva (fissa: non cambiarla)
Stile **editoriale chiaro**, formato 16:9 largo (13,33 × 7,5"). Impianto di ogni slide di contenuto:

- fondo azzurro-grigio chiaro e piatto (#EEF1F2);
- **occhiello** in alto a sinistra: maiuscoletto piccolo, spaziato, blu;
- **titolo** sotto l'occhiello, allineato a sinistra, blu notte, mai centrato;
- contenuto in **schede bianche con ombra morbida**, senza bordo, angoli arrotondati, su una griglia con margini di 0,62";
- **icone a contorno** bianche dentro tessere blu, quadrate o tonde;
- **piè di pagina**: titolo della lezione e classe a sinistra, numero di slide a destra, in grigio tenue;
- **segnaposto immagine** grigio-azzurro neutri, con icona e descrizione di che cosa inserire.

Tipografia: **Century Gothic** per titoli, occhielli e parole chiave, **Calibri** per il testo di corpo; il codice resta su fondo scuro, in Courier New con evidenziazione della sintassi.

**L'accento è uno solo: il blu #1F6FBF.** Tinge occhiello, icone, parole chiave, pallini e frecce; il resto è blu notte su fondo chiaro. I segnaposto immagine restano grigio-azzurro neutri, i fondi sono piatti, le divisorie blu notte con il filetto azzurro chiaro. Niente colori diversi per "spiegazione", "esempio" o "esercizio" e nessuna legenda dei colori.

Se in una lezione lunga serve far capire a colpo d'occhio quando si cambia argomento, aggiungi `"colori": "per-argomento"` al JSON: ogni argomento riceve allora un colore dalla tavolozza. È un'eccezione, non il comportamento normale.

Dichiara comunque gli argomenti in `argomenti` (nell'ordine della lezione) e scrivi `argomento` su ogni slide: servono per le divisorie e per la mappa. Tutto è già implementato in `build_slide.js`, che calcola anche l'ingombro del testo con le metriche reali dei font (`assets/metriche_font.json`): non ricreare lo stile a mano, non cambiare colori o geometrie.

### Divisorie di sezione
Apri **ogni argomento** con una slide `sezione`: fondo blu notte, "PARTE n", il titolo dell'argomento, una riga di sottotitolo che dice che cosa si va a vedere e un'icona grande. Danno ritmo alla lezione e fanno capire alla classe a che punto siamo. Sono l'unica eccezione al fondo chiaro: servono proprio a spezzare.

Una lezione tipica è quindi: `apertura` → (`sezione` + le slide di quell'argomento) × n → `riepilogo` o `mappa`.

### Icone
Quasi ogni elemento ripetuto accetta `icona` con il nome di un'icona a contorno (schede, tessere, tappe di flusso, colonne, punti del riepilogo, voci di galleria, slide `sezione`, segnaposto immagine). **Mettile sempre**: sono ciò che distingue una slide costruita da un elenco travestito. Scegli l'icona per significato, non per decorazione, e non ripetere la stessa icona su due elementi della stessa slide. L'elenco completo dei nomi è in `references/formato_json.md`; un nome sconosciuto produce un AVVISO.

### Comparsa a clic
`build_slide.js` aggiunge da solo le animazioni: gli elementi di ogni slide compaiono in dissolvenza un blocco alla volta (una scheda, una tessera, una colonna, una tappa, un riquadro di galleria, un passo dell'esercizio per clic), nell'ordine in cui li scrivi nel JSON. Titolo, occhiello, piè di pagina, tabella e blocco di codice sono già visibili all'apertura. Non serve dichiarare nulla: scrivi gli elementi nell'ordine in cui vuoi mostrarli.

### Ogni slide è una composizione, non un elenco
Questa è la regola più importante. **Non esiste il tipo "slide con titolo e tre punti".** Per ogni nucleo di contenuto scegli l'impianto che gli è proprio:

| Contenuto | Tipo da usare |
|---|---|
| Due, tre o quattro concetti spiegati uno sotto l'altro, con o senza immagine a lato | `schede` |
| Tre-sei concetti paralleli e brevi, da vedere tutti insieme | `tessere` |
| Due-quattro cose messe a paragone, o le parti di una consegna | `colonne` |
| Un processo, una catena di passaggi, una trasformazione | `flusso` |
| Eventi nel tempo, evoluzione storica | `timeline` |
| Dati da leggere in righe e colonne | `tabella` |
| Un fatto, un luogo, una persona, un oggetto da vedere | `foto` |
| Più oggetti dello stesso genere da mostrare insieme (dispositivi, esempi, applicazioni) | `galleria` |
| La definizione portante dell'argomento | `definizione` |
| Una citazione, un'idea da far sedimentare | `frase` |
| Codice da leggere, con il suo risultato | `codice` |
| Attività in classe | `esercizio` |
| Apertura di un argomento | `sezione` |
| Sintesi finale | `riepilogo` |
| Mappa concettuale conclusiva | `mappa` |

Se un contenuto sembra chiedere un elenco puntato, quasi sempre è perché non hai ancora deciso che *tipo* di contenuto è: rileggilo e scegli fra `schede` (concetti da spiegare), `tessere` (concetti paralleli brevi), `flusso` (sequenza) e `colonne` (alternative a confronto).

Varia gli impianti: evita tre `schede` di fila. Alterna composizioni dense e slide di respiro (`frase`, `foto`, `sezione`).

**`schede` è il cavallo di battaglia**: una riga per concetto, icona a sinistra, parola chiave in colore e una o due righe di spiegazione. Aggiungi `immagine`/`didascalia` alla slide per affiancare alle schede un'illustrazione: le schede si stringono da sole.

### Le immagini
Le slide `foto`, `galleria`, `definizione`, `frase` e `schede` accettano `immagine` con il percorso di un file locale. **Non scaricare immagini dal web e non usare materiale protetto da copyright.** Se non hai un'immagine lecita a disposizione, lascia `immagine` nulla: lo script disegna una cornice tratteggiata con un'icona e, dentro, il testo di `didascalia`.

Con il segnaposto, `didascalia` **descrive l'immagine da inserire**, in modo che il docente capisca al volo che cosa cercare: soggetto, inquadratura e, se serve, dove trovarla ("ritratto di Alan Turing, foto in bianco e nero, Wikimedia Commons"). Non scrivere didascalie generiche come "immagine del computer": un segnaposto senza `didascalia` produce un AVVISO. Aggiungi anche `icona` coerente con il soggetto. Nel messaggio finale elenca le immagini che servono al docente.

Gli schemi concettuali invece li costruisci tu con i tipi `flusso`, `timeline`, `colonne`, `tabella` e `mappa`: sono disegnati dentro il tema, restano modificabili in PowerPoint e non servono immagini esterne. Non mettere mai un segnaposto dove uno di questi tipi può disegnare la cosa davvero.

### Regole per una lezione efficace
- **Un'attività ogni 15-20 minuti** al massimo. Ogni `esercizio` ha `tempo` e `modalita` (individuale, in coppia, in gruppo).
- **Numero di slide**: circa una slide ogni 3 minuti di lezione, esercizi inclusi (50 minuti → 14-18 slide). Se l'utente ha indicato un numero, rispettalo. Per un modulo lungo (molte ore), non moltiplicare le slide fino all'assurdo: costruisci un percorso coerente e dillo chiaramente nel messaggio finale.
- **Un messaggio per slide**: se il contenuto è troppo, dividi in due slide.
- `occhiello` è la riga breve sopra il titolo che dice dove siamo (es. "Dove andiamo", "Anni '50-'60"): usalo **sempre**, tienilo sotto i 40 caratteri. Insieme al piè di pagina numerato è ciò che orienta la classe.
- Le slide non sono la dispensa: contengono solo l'essenziale, il resto lo dice il docente. Nessuna nota del relatore.

## 5. Il quiz Kahoot

Sempre **esattamente 50 domande** a scelta multipla con una sola risposta corretta, tutte basate sulla stessa fonte delle slide.

- Copri tutti gli argomenti in proporzione al loro peso nella lezione, con difficoltà crescente.
- Quattro risposte per domanda, con distrattori plausibili (errori tipici degli studenti, concetti vicini). Evita "tutte le precedenti", "nessuna delle precedenti" e risposte palesemente assurde.
- Domanda ≤ 120 caratteri, risposte ≤ 75: scrivi in modo asciutto, senza giri di parole.
- Distribuisci la posizione della risposta corretta in modo equilibrato (circa 12-13 per posizione, in ordine casuale).
- Tempo: 20 secondi di base, 30 per domande di ragionamento, 60 per leggere codice.
- Lingua italiana, stesso registro della classe.
- **Controllo finale obbligatorio**: prima di generare il file rileggi tutte le 50 domande e verifica che ciascuna trovi risposta nella fonte (dispensa o contenuto dell'utente). Sostituisci quelle che richiedono conoscenze non trattate, anche se sembrano ovvie.

## 6. Produzione e controlli

Lavora in `/home/claude`. Gli script si trovano nella cartella `scripts/` di questa skill e si possono eseguire direttamente da lì.

```bash
node <skill>/scripts/build_dispensa.js dispensa.json Dispensa_<Argomento>_<Classe>.docx
node <skill>/scripts/build_slide.js lezione.json Slide_<Argomento>_<Classe>.pptx
python3 <skill>/scripts/build_kahoot.py domande.json Kahoot_<Argomento>_<Classe>.xlsx
```

Se `require` fallisce per un modulo, installalo con `npm install <modulo>` nella cartella di lavoro e rilancia.

Controlli obbligatori prima della consegna:
- **Slide**: risolvi tutti gli AVVISI stampati da `build_slide.js` (accorciando i testi, dividendo la slide, correggendo i nomi delle icone o scrivendo le didascalie mancanti; mai ignorandoli). Poi converti in immagini e **guardale tutte**:
  `python /mnt/skills/public/pptx/scripts/office/soffice.py --headless --convert-to pdf file.pptx && pdftoppm -jpeg -r 80 file.pdf slide`.
  Cerca testo che esce dai riquadri, sovrapposizioni, slide troppo piene o troppo vuote, icone mancanti. Guardarle è obbligatorio anche quando non ci sono avvisi. Nel PDF le animazioni non si vedono: mostra tutto insieme, ed è proprio così che va controllato l'ingombro.
- **Dispensa**: converti in PDF allo stesso modo e controlla le pagine.
- **Kahoot**: lo script si rifiuta di generare il file se una regola non è rispettata. Correggi il JSON finché non passa e non ci sono avvisi di sbilanciamento.

Copia i file finali in `/mnt/user-data/outputs/` e consegnali. Nel messaggio finale, in poche righe: cosa hai prodotto, quali immagini servono dal docente per le slide `foto`, eventuali esempi o esercizi aggiunti di tua iniziativa, e cosa conviene controllare (per esempio i tempi degli esercizi).
