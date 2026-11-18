---
name: 1-brainstorming
description: Fase 1 del flusso di lavoro del Prof. Patrick. Brainstorming approfondito su un argomento di informatica per una classe, con un unico indice completo (percorso dal basso, con riferimenti storici e angolo applicativo già integrati) e poi il file Markdown di brainstorming, fonte di sito, slide, dispensa e quiz. Usala per richieste come "brainstorming su X per la seconda", "fase 1 su X", "facciamo il brainstorming di reti per il biennio".
---

# 1 · Brainstorming su un argomento

Prima fase del flusso di lavoro didattico di Patrick (docente di informatica al liceo scientifico). Dato un argomento e una classe, produce il **file Markdown di brainstorming** (uno per modulo): una trattazione esaustiva, divisa in capitoli e sottocapitoli, che Patrick sfoltisce e corregge e che diventa la **fonte unica** della fase 2 (skill `2-sito-dispensa-quiz`: sito, slide di «Presenta in aula», dispensa, quiz). Tutto ciò che finirà nel sito e nelle slide nasce qui: concetti, grassetti, foto, animazioni, domande con risposta, errori tipici, Ricorda. **Serve solo all'inizio** (Patrick, 13/11/2026): quando la fase 2 ha fatto le pagine, il brainstorming si divide in `testi/cap-NN.md` del modulo e si elimina; da lì il testo si corregge solo in quei file (vedi skill 2, «Il testo: un file per capitolo»).

Quando Patrick dà un feedback su un materiale, la priorità è **aggiornare questa skill** (e la fase 2) perché la volta dopo il risultato sia già giusto; sistemare il documento specifico viene dopo.

## Principio guida

**Completi nei contenuti, asciutti nelle parole.** L'**indice** (passo 1) e la **copertura degli argomenti** sono i più ampi possibile: sarà Patrick a tagliare le voci. Il **testo** invece è essenziale: ogni sottocapitolo dice tutto ciò che serve, **una volta sola**, senza giri di parole. Patrick ha giudicato un Word «troppo verboso»: la lunghezza non è un segno di completezza. Dove un concetto si capisce meglio vedendolo, lo fa vedere un'immagine o un'animazione, non un paragrafo in più.

## Passo 0 – Raccogliere le informazioni

Chiedi con AskUserQuestion solo ciò che manca:

1. **Argomento** e **classe** (anno: Prima … Quinta liceo, oppure biennio/triennio). Il livello di linguaggio e di profondità formale dipende dall'anno, ma **il formalismo è importante a ogni anno, senza eccedere** (4 novembre 2026): definizioni formali e precise, termini e simboli della disciplina; al biennio ogni definizione è seguita da una spiegazione in parole semplici e da esempi concreti, al triennio più rigore.
2. **Strumenti di laboratorio** da usare (Patrick lo decide ogni volta: "solo teoria", "applicativi Google in cloud", Python, Prolog, Packet Tracer…). Non darli per scontati.
3. **Materiali propri**: non cercarli tu. Se Patrick ha materiali o un suo indice, te li dà lui; in quel caso leggili prima di proporre l'indice e usali come base.
4. **Dove salvare il file**: di norma nella cartella `_brainstorming` del repository del sito (vedi Passo 3); se Patrick indica un'altra cartella, usa quella (mai il Desktop di tua iniziativa).

**Controllo del browser per le foto.** Prima di cominciare verifica con `list_connected_browsers` che Claude in Chrome sia collegato (di solito c'è un solo browser). Se non lo è, dillo subito a Patrick e chiedigli di collegarlo: senza browser le foto restano descrizioni da cercare a mano. Se i browser sono più di uno non scegliere tu: chiedi quale usare (`select_browser`).

## Passo 1 – Un unico indice completo (in chat)

Patrick usa **sempre lo stesso percorso, quello «dal basso»** (dal già noto ai concetti di base, poi dai dati agli strumenti, agli algoritmi, alla valutazione e all'uso), ma vuole che contenga anche i riferimenti storici e gli argomenti che prima comparivano solo nelle alternative (10 novembre 2026, brainstorming su Machine learning, Terza liceo). **Non proporre più tre percorsi**: proponi **un solo indice**, già completo di tutto questo.

- **Ossatura**: percorso ordinato dal basso, un capitolo per tappa (definizione e confronto con ciò che gli studenti già conoscono → dati → strumenti → come funziona → valutazione → famiglie di algoritmi → uso e miglioramento). Adattala all'argomento mantenendo l'ordine dal semplice al complesso.
- **Riferimenti storici distribuiti**: persone, sistemi, date e idee storiche stanno **nei capitoli dove nascono** (es. il percettrone dentro il capitolo sugli algoritmi di classificazione), con al massimo una voce di «origini» nel capitolo introduttivo; mai un capitolo di storia a parte. In fondo, la linea del tempo.
- **Angolo applicativo e dell'esperienza**: casi che gli studenti incontrano ogni giorno, problemi e paradossi concreti, applicazioni (es. sistemi di raccomandazione, il paradosso dell'accuratezza) entrano come **voci dei capitoli giusti**, non come percorso a parte.
- **Ambito dichiarato da Patrick**: va rispettato alla lettera. Ciò che esclude (es. «solo ML, niente deep learning, niente etica generale») resta fuori, salvo i **riferimenti tecnici molto specifici** che servono (es. bias di campionamento, fuga di dati, interpretabilità).
- **Formato**: capitoli → sottocapitoli → temi interni (dopo un trattino, separati da " · "). **Solo titoli, nessuna spiegazione.** Le voci che nascono dai riferimenti storici o dall'angolo applicativo portano il marcatore **◆ storia** / **◆ applicazioni**, così Patrick le riconosce e può tagliarle.

Dopo l'indice: l'elenco di **ciò che hai escluso** per rispettare l'ambito e delle **scelte tue da confermare**. Niente riepilogo delle differenze tra percorsi e niente «lettura». Chiudi chiedendo se l'indice va bene e di segnare le parti da togliere.

### Controlli di completezza sull'indice (prima di inviarlo)

- **Programma standard**: nessuna voce che un libro di testo italiano di quell'anno contiene sempre deve mancare (es. per le reti: BAN, hub, grid computing, intranet/extranet/VPN, generazioni mobili 1G–5G).
- **Elenchi completi**: se l'argomento ha una famiglia di elementi (tutti i connettivi, tutti i dispositivi, tutti i tipi di malware, tutti i modelli cloud) vanno elencati **tutti**.
- **Confronti espliciti** come sottocapitoli a sé: "Differenza tra X e Y" (Internet e Web; hub e switch; TCP e UDP; cloud e grid…).
- **Due lati**: accanto al "come funziona" (da tecnico) sempre il "come si usa bene" (da utente consapevole).
- **Contenuti concreti e verificabili**: valori tipici, date, numeri, esempi precisi da verifica o quiz.
- **Limiti** dell'argomento e **agganci all'attualità**.
- **Intelligenza artificiale**: se Patrick lo chiede o se ci sono collegamenti forti, una sezione dedicata.
- **Storia**: riferimenti storici distribuiti + linea del tempo finale.

## Passo 1bis – Scheda del capitolo e domande progettuali (prima di scrivere)

Dopo l'approvazione dell'indice si lavora **un capitolo alla volta**. Prima del testo manda a Patrick, in chat, la **scheda del capitolo** (una pagina):

- per ogni sottocapitolo: il **punto** (una frase) e il **visivo previsto** (foto, schema, disegno, animazione, widget, oppure nessuno);
- le **domande alla classe candidate**, ciascuna con l'errore che deve far emergere (test dell'errore, vedi sotto);
- i **contenuti in più** che intendi mettere nel testo oltre al punto: esempi, aneddoti e fatti storici, citazioni, termini tecnici nuovi, collegamenti (una riga ciascuno). **Nel file non deve comparire niente che Patrick non abbia visto nella scheda**: il 31/10/2026 non ha capito da dove uscissero quattro dettagli aggiunti durante la stesura e ne ha tolto uno;
- le **domande progettuali**: scelte di contenuto e di visivo in cui la decisione è di Patrick o è davvero dubbia. Esempi: «Per Eco metto il ritratto con la frase accanto: va bene o preferisci solo la frase in un riquadro?»; «Per le proprietà dell'algoritmo faccio un'unica animazione con un clic per proprietà: la vuoi così?»; «ELIZA: schermata di una conversazione originale o schema?»; «Questa domanda alla classe la tieni, la cambi o la togli?»; «Questi due sottocapitoli ripetono lo stesso concetto: li unisco?».

Regole:

- **Un solo giro di domande per capitolo**, prima della stesura: mai domande a metà testo.
- **Solo dove la scelta è sua o dubbia**: sulle cose chiare decidi tu.
- **Ogni domanda arriva con la tua proposta già pronta**, così Patrick risponde «ok» o corregge.
- Il capitolo si scrive **sulla scheda approvata**. Le risposte di Patrick valgono anche per i capitoli successivi: una scelta dello stesso tipo non si richiede.
- Scrivendo non aggiungere contenuti nuovi rispetto alla scheda. Se uno diventa indispensabile, chiedilo prima di salvare il capitolo, non dopo.
- I capitoli che Patrick ha già corretto nel file **non si riscrivono**.
- Le **foto si cercano dopo** l'approvazione della scheda, non prima: nella scheda basta dire quali foto e perché.

**Bozze nel Visualizzatore.** Quando una proposta di visivo si decide meglio vedendola che leggendola (un'animazione, uno schema, un widget), mostrala in chat con il **Visualizzatore** (`read_me`, poi `show_widget`; senza nominare lo strumento) invece di descriverla soltanto.

- La bozza è grezza ma fedele: la **scena iniziale** già sensata e i **passi a clic** con un pulsante «Avanti», con gli oggetti concreti disegnati come tali (non riquadri).
- **Solo per i visivi più importanti o più dubbi** del capitolo (di norma una–tre bozze per giro): gli altri restano descritti nella scheda.
- **Intercala testo e bozze**, mai bozze in fila, e accanto a ognuna una domanda secca («La vuoi così o cambio qualcosa?»).
- Quando Patrick approva, il blocco **[ANIMAZIONE]** nel file riporta **esattamente** scena e passi della bozza approvata, così la fase 2 la realizza senza reinterpretarla. La bozza serve a decidere: non è il visivo finale.

## Passo 2 – Il contenuto del capitolo

Con la scheda approvata sviluppa il capitolo nel documento. Se Patrick fornisce un proprio indice o materiali, **integrali tutti**.

### Struttura

- Nessuna copertina, tabella informativa o mappa del percorso: **titolone + riga di legenda** e subito il capitolo 1.
- Capitoli numerati, ognuno con una riga di introduzione in corsivo e su una nuova pagina; ogni capitolo diviso in **sottocapitoli** con una spiegazione **completa e concisa** (tutti i concetti, nessuna ripetizione), titoletti interni dove serve, mai sottocapitoli di sola sintesi.
- **Ogni capitolo si chiude con il Ricorda** (chiave `ricorda`): elenco puntato con **un punto per sottocapitolo**, di **una frase breve** (circa 25 parole al massimo) che dice il *punto* del sottocapitolo. Non è un riassunto del testo: niente esempi, elenchi o numeri. I Ricorda di blocchi da cento parole che ripetono il capitolo sono un difetto già segnalato.
- In fondo, la **Linea del tempo** (Quando / Chi / Che cosa / Cap.).

### Raccogliere le idee: prima il punto, niente ripetizioni

Patrick ha bocciato contenuti «ripetitivi che non centrano il punto» e «domande sciocche». Per ogni sottocapitolo, **prima di scrivere**:
1. **Il punto**: una frase con ciò che lo studente deve ricordare (finirà nel Ricorda). Tutto il sottocapitolo serve a farlo arrivare.
2. **La scaletta delle idee**: 3–6 idee **diverse**, in ordine (che cos'è → come funziona e perché → che cosa cambia in pratica → limiti o errori). Ogni idea compare **una volta sola**: la definizione non si ripete nell'esempio, l'analogia non ridice la definizione con altre parole, un riquadro (esempio, storia, errore) aggiunge un fatto nuovo invece di riassumere il testo.
3. **Dove va ogni cosa**: un'idea è o nel testo, o in una tabella, o in un'animazione, non in tutti e tre. Una tabella riassuntiva va bene solo se confronta (X contro Y), non se ricopia i paragrafi sopra.
4. **Controllo finale** del sottocapitolo: elenca le frasi in grassetto e i titoli dei riquadri. Se due dicono la stessa cosa, ne togli una; se una non serve al punto, va in Approfondimento o si toglie.
5. **Tabella o paragrafo, non entrambi.** Se una tabella classifica o confronta (livelli, termini, applicazioni), il paragrafo sopra **non ripete gli stessi elementi**: dice solo ciò che la tabella non può dire (il perché, un'eccezione, un esempio). Da evitare: un paragrafo che elenca i tre livelli e subito sotto una tabella con gli stessi tre livelli.
6. **Riempitivi da cancellare**: frasi di raccordo («come vedremo», «questo ci porta a»), rimandi ad altri capitoli che non servono a capire il punto, definizioni riscritte con altre parole, un esempio che ripete il precedente, cautele e aggettivi ripetuti. Un rimando è ammesso solo se senza di esso il lettore non capisce.

### Come si scrive

- **Un filo, non un elenco di informazioni** (2 novembre 2026, sul capitolo 1 di Logica: «confusionario e ripetitivo», «non segue un filo logico», «butta lì informazioni»). Il capitolo è una catena di 4–6 passi che si dice in una frase; ogni sottocapitolo porta al successivo; un esempio sta lì solo se il concetto che spiega arriva subito dopo. I termini del mestiere restano anche se compaiono una volta; i dettagli di contorno si tagliano. Dettagli e prototipi nella skill `2-sito-dispensa-quiz`, `references/scrittura-e-forma.md` (parte 1).
- **Coinvolgenti ma rigorose** (parole di Patrick: «coinvolgenti e con esempi, ma anche chiare e precise con linguaggio tecnico»): si parte da una situazione concreta o da un esempio vicino agli studenti, ma la spiegazione usa i **termini tecnici corretti**, definiti con precisione, senza semplificazioni che diventano false.
- **Stile del «Libro di studio» di Patrick** per la precisione (modello scelto da lui: leggi `references/stile-libro-di-studio.md`): paragrafi brevi e chiari; ogni termine definito alla prima comparsa; **sigle in grassetto con lo scioglimento inglese in corsivo** e tutti gli inglesismi in *corsivo* (nel contenuto: `*termine*`); distinzioni esplicite tra concetti vicini; idee sbagliate smontate dentro il testo; numeri con le loro condizioni; analogie con il loro limite; «Esempio svolto» e «Approfondimento». A questo stile si aggiungono, come sempre, esempi, foto, animazioni, schemi, domande ed errori tipici.
- **Definizioni formali e precise** (4 novembre 2026: Patrick ha bocciato definizioni «fatte male», «da bambini», come «Ragionare significa ricavare un'affermazione da altre affermazioni che si danno per vere»). Ogni definizione dice **a quale categoria appartiene** il concetto (il genere: «è un programma», «è una disciplina», «è un linguaggio artificiale») e **che cosa lo distingue** dagli altri della stessa categoria; usa i termini tecnici della disciplina; si definisce il **termine tecnico** (argomento, inferenza), non il verbo di tutti i giorni (ragionare). Niente verbi colloquiali («ricavare», «si danno per vere», «succede che») e niente descrizioni al posto della definizione («è la lingua che usiamo per parlare»). Un termine non ancora introdotto non si usa: si dice con la parola comune e si annuncia il nome tecnico tra parentesi («affermazioni (le *proposizioni*, come diremo nel capitolo 2)»). **Subito dopo** la definizione, nello stesso riquadro Concetto, un paragrafo che comincia con «In altre parole:» la ridice in parole semplici, con l'esempio concreto se serve: la semplicità sta lì, mai nella definizione. Prova: la definizione potrebbe stare nel glossario di un buon manuale del liceo? Distingue il concetto da quelli vicini (argomento ≠ inferenza ≠ conclusione)?
- **Prima la spiegazione vera, poi l'analogia.** Un concetto non si spiega mai solo con una metafora: prima si dice **che cos'è** in termini precisi (definizione, da che cosa dipende, valori concreti), poi l'analogia per fissarlo. Esempio: la latenza è il tempo tra partenza e arrivo di un dato e dipende da distanza, router attraversati e code; *solo dopo* «è quanto è lungo il tubo».
- **Sempre il perché.** Ogni affermazione che uno studente potrebbe accettare senza capire («l'upload a casa è più basso», «l'hub causa collisioni», «il ripetitore dimezza la banda») ha il suo **motivo** (capacità divisa e traffico asimmetrico, da cui ADSL; un solo filo condiviso; stesso canale per ricevere e ritrasmettere). Prima di salvare rileggi cercando le frasi che dicono *che cosa* succede senza dire *perché*.
- Schema **concetto → analogia → esempio** per ogni concetto astratto (le analogie sono un punto di forza dello stile di Patrick, ma vengono dopo la spiegazione).
- **Niente evidenziature gialle tipo evidenziatore**, né nel file né per le analogie: si mette in risalto solo con il grassetto (e il corsivo per gli inglesismi).
- **Grassetto solo sulle idee chiave**: la frase o parte di frase con l'idea del paragrafo (definizione, differenza, regola, conclusione). Leggendo **solo il grassetto** si ricostruisce il discorso; di norma 1–2 evidenziazioni per paragrafo, mai parole sparse o dettagli secondari; di un termine nuovo si evidenzia la **definizione**, non solo la parola; i punti del Ricorda corrispondono alle parti evidenziate. Rileggi ogni sottocapitolo solo in grassetto prima di salvare.
- **Tabelle** per confronti e classificazioni.

### Riquadri (dove servono)

- **Nella storia** – aneddoti, persone, date, con fonte verificabile.
- **Esempio** – esempi, collegamenti con la vita degli studenti.
- **Laboratorio** – attività con gli strumenti concordati (solo quelli).
- **Errore tipico** – `ERR(errata, corretta)`: la **frase sbagliata** come la direbbe uno studente, tra virgolette («Con 1000 Mega scarico un file da 1000 MB in un secondo»), poi la **correzione** con il perché. In aula si mostra prima la frase e si chiede alla classe dov'è l'errore; servono anche come distrattori del quiz.
- **Domanda alla classe** – `D(domanda, scopo, risposta)`. Patrick le ha giudicate «forzate» quando riguardano ciò che si è appena spiegato: vuole domande **fondamentali, su punti in cui si può davvero sbagliare**. Una domanda c'è solo se supera il **test dell'errore**:
  1. individua prima l'**idea sbagliata** che uno studente ha davvero su quel punto (le stesse da cui nascono gli `ERR`, o quelle che emergono da come ne parla chi non ha studiato l'argomento);
  2. individua la **risposta istintiva sbagliata** che darebbe buona parte della classe; se non te ne viene una plausibile, la domanda non serve. Questa risposta serve a te e va nella **scheda del capitolo** (per far decidere Patrick), **mai nel file**;
  3. la domanda deve far **emergere quell'errore prima della spiegazione** (previsione, caso nuovo, scelta tra due risposte), così che la spiegazione lo smonti;
  4. nel file scrivi **solo la risposta corretta** con il perché, in 1–2 frasi: mai «Risposta istintiva», «risposta attesa» o la risposta che ti aspetti dagli studenti (regola ripetuta più volte da Patrick); **nessuna risposta** per le domande aperte o di opinione («Tu sei intelligente?»).
  - **Scopi** (campo `scopo`): `errore` (far emergere un'idea sbagliata comune), `anticipa` (previsione prima di una spiegazione, animazione o prova), `applicazione` (caso nuovo in cui di solito si sbaglia), `preconoscenze` (che cosa credono già, a inizio capitolo), `opinione` (solo per temi **davvero aperti**, come il dibattito su Turing e Searle; mai «quale tema vi interessa di più»). Lo scopo «verificare la comprensione» **non esiste**: controllare ciò che si è appena spiegato spetta al quiz, non alla domanda in aula.
  - **Da scartare**: la risposta è nel paragrafo appena scritto («Perché una calcolatrice non è intelligente?» dopo averlo spiegato); la risposta è «tutti», «dipende» o un sì/no ovvio («Quale dei tre ingredienti mancava di più negli anni Sessanta?», «Deep Blue era più intelligente di Kasparov?» a fine capitolo); domande di definizione; due domande che chiedono la stessa cosa; domande messe lì per averne una per sottocapitolo.
  - **Buone** (modello): «Un computer ha battuto il campione del mondo di scacchi: secondo voi saprebbe giocare anche a dama?» (errore atteso: «sì, è intelligente»; invece no, sa fare solo quello); «Chiedete due volte la stessa domanda a un chatbot: la risposta sarà identica? E con una calcolatrice?» (previsione prima di spiegare risposte certe e probabili).
  - **Quante**: solo dove c'è un errore vero da far emergere, di solito **una per capitolo**, in molti capitoli nessuna. Meglio sei domande buone in tutto il modulo che una per sottocapitolo.

### Animazioni: mirate e utili

Lo scopo di un'animazione è **far capire in modo visivo un concetto** che a parole o con un'immagine ferma si capisce peggio. Meglio poche e ben fatte che tante e banali.

- **Sì** quando c'è un **processo nel tempo** (pacchetti che viaggiano, una tabella che si riempie, un algoritmo passo passo), un **meccanismo nascosto** (collisione, incapsulamento, DNS, instradamento, modulazione), un **confronto prima/dopo** o **con/senza**, un **guasto e la sua conseguenza**.
- **Elenchi di proprietà, requisiti, criteri o fasi** (le proprietà di un algoritmo, le fasi del pensiero computazionale): mai solo una tabella. Una sola animazione per tutto l'elenco, **con un clic per voce**: per ogni voce si mostra il **caso in cui manca** e che cosa va storto, poi la versione corretta (finitezza: il procedimento non finisce mai; non ambiguità: due esecutori leggono la stessa istruzione e fanno cose diverse; efficienza: due procedimenti per lo stesso problema, uno con molti più passi). La tabella resta solo come riepilogo dopo l'animazione.
- Nella descrizione della scena **nomina gli oggetti concreti** che compaiono (telefono, router, CPU, disco, utente, lucchetto…): nel sito saranno disegnati come tali, non come riquadri.
- **No** se si limiterebbe a far comparire riquadri ed etichette, a illustrare un elenco o una classificazione, a mostrare una relazione statica (meglio uno schema o una tabella) o un oggetto fisico (meglio una foto).
- Ogni animazione ha la riga **"Fa capire:"**; se non sai scriverla in modo convincente, non serve.
- Patrick vuole **demo** in aula: punta ad **almeno un'animazione o un widget «Prova tu» per sottocapitolo** (i più dinamici due o tre). Se per un sottocapitolo non trovi un processo o un meccanismo da animare, proponi un widget (simulatore, calcolatore, «scegli tu e guarda cosa succede») o uno schema.
- Descrivi la **scena iniziale** (già visibile e sensata prima del primo clic) e i **passi a clic**, così la fase 2 la realizza senza reinterpretarla.

### Foto: tante, vere, moderne, già con il link

Quando si parla di un **oggetto reale** (cavi e connettori, dispositivi, luoghi come data center o cavi sottomarini, oggetti e persone della storia, interfacce reali) ci va una foto. Ogni foto ha un **titolino** (2–5 parole) e l'indicazione d'uso:

- **di riconoscimento** (com'è fatto l'oggetto): nel sito andrà piccola nella colonna a margine;
- **da guardare nei dettagli** (parti etichettate, valori su uno schermo, segnali a confronto): scrivilo e aggiungi una didascalia che dice **che cosa osservare**; nel sito andrà grande nel testo.

**Quando una foto è obbligatoria.** Patrick ha segnalato foto mancanti dove servivano tanto (Umberto Eco, ELIZA…). Per questi casi il limite «niente foto decorative» non vale, perché non sono mai decorativi:

- ogni **persona** di cui si riporta una frase, un'idea o un'opera centrale (Eco, Gardner, Turing, Searle, Weizenbaum…): **ritratto alla prima comparsa**, piccolo nella colonna a margine; se si cita una frase, va scritta accanto al ritratto;
- ogni **sistema, programma, macchina o esperimento storico** nominato (ELIZA, Deep Blue, il Turco meccanico, il percettrone, MYCIN): una foto o una **schermata reale** (per i programmi, una conversazione o un'interfaccia originale);
- ogni oggetto fisico o interfaccia che lo studente deve saper riconoscere.

**Dove cercarle** (deciso con Patrick: le foto di Commons e Pexels erano spesso «proprio brutte»):

1. **Google Immagini, per prime e per quasi tutto** (oggetti, apparati, sezioni etichettate, mappe). Patrick ha scelto di usare anche foto **senza filtro di licenza**, sapendo che sono protette da diritti e che il sito è pubblico: ogni foto rimanda alla sua pagina di origine. Scarta quelle con **filigrana** (Shutterstock, Alamy, Adobe Stock, Dreamstime…), quelle **generate dall'IA** (si riconoscono: luci finte, dettagli impossibili), i **prodotti da catalogo su fondo bianco** quando serve vedere l'oggetto in uso, e le immagini piccole (< 600 px di lato). Preferisci foto moderne e nitide, sezioni e schemi **fotografici** etichettati; il testo nelle etichette può essere in inglese (lo spiega la didascalia).
   - **Usa Claude in Chrome** (il browser integrato riceve il CAPTCHA di Google: non aggirarlo; se compare, chiedi a Patrick di risolverlo lui nella scheda e poi riprendi). Ricerca: `https://www.google.com/search?q=<termini in inglese>&udm=2&hl=it` (termini in italiano per oggetti solo italiani, es. «armadio stradale fibra FTTC»).
   - Con `javascript_tool`, sulla pagina dei risultati, estrai le coppie `["<url originale>",altezza,larghezza]` (scarta gstatic/google, gli url con `?` e i siti di stock) con la pagina di origine (`"2003":[null,"…","<pagina>"`) e **salvale in `localStorage`** (`ris_<argomento>`): così fai molte ricerche di fila in un solo `browser_batch` (naviga, estrai, naviga, estrai…). Non stampare url con `?…` né miniature `encrypted-tbn`: lo strumento blocca l'output.
   - Per scegliere, apri **una scheda nuova** su `https://www.google.com/robots.txt` (stessa origine, quindi stesso `localStorage`, e pagina leggerissima), sostituisci il contenuto con una **griglia numerata** delle immagini salvate (`<img referrerpolicy="no-referrer">`, 10 per riga) e fai lo screenshot: guardala e scegli. Gli screenshot sulla pagina dei risultati di Google spesso si bloccano; il pannello del browser integrato, se è nascosto, dà screenshot vecchi.
   - Prima di usarle, controlla che le foto scelte si carichino fuori da Google (`new Image()` con `referrerPolicy='no-referrer'`, `naturalWidth` > 0).
   - Nel file: `![titolino](<url dell'immagine>)` e `Fonte: <pagina di origine>` (vedi Passo 3); in fase 2 diventa la chiave `web:<url>|<pagina>`.
2. **Commons** resta la prima scelta per **storia e persone** (ritratti, oggetti d'epoca): WebSearch con `allowed_domains: ["commons.wikimedia.org"]` e query in inglese; link diretto `https://upload.wikimedia.org/wikipedia/commons/<h[0]>/<h[0:2]>/<Nome_codificato>` con `h = md5("Nome.jpg")` (spazi → `_`, nome codificato per URL).
3. **Pexels e Unsplash** quando servono foto d'atmosfera di oggetti di tutti i giorni (auricolari, telefoni) e Google non dà di meglio. Pexels: `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1200`; Unsplash: `https://images.unsplash.com/photo-…?w=1200&q=80&fm=jpg`.
4. Verifica che ogni link si carichi **senza referrer**: da una pagina https neutra (es. example.com) crea un `new Image()` con `referrerPolicy = 'no-referrer'` per ogni link e controlla `naturalWidth` (alcuni siti bloccano l'uso delle loro immagini altrove: scartali).

Nel file: blocco **[FOTO]** con titolino, uso, immagine e fonte (formato al Passo 3). Se non trovi nulla di adatto, **[IMMAGINE DA CERCARE]** con la descrizione esatta: la cercherà Patrick. Prima di scrivere il capitolo mostra a Patrick in Chrome una pagina con le foto scelte numerate, per scartare quelle che non gli piacciono. **1–2 foto per sottocapitolo** (più quella del riquadro storia), solo quando mostrano qualcosa che **serve vedere** (riconoscere l'oggetto, un dettaglio, l'oggetto in uso). Patrick prima ha chiesto più immagini, poi con 2 foto per slide e gallerie in più ha detto «troppe immagini, hai esagerato»: niente foto doppioni dello stesso oggetto o decorative.

### Schemi

Per relazioni statiche (topologie, architetture, classificazioni) `FIG('schema', '…')`: uno schema fermo ben fatto è meglio di un'animazione che non aggiunge nulla.

**Forme, notazioni e rappresentazioni.** Quando il contenuto è un elenco di modi di rappresentare o scrivere la stessa cosa (come si rappresenta un algoritmo: linguaggio naturale, diagramma di flusso, pseudocodice, codice; tipi di grafico; notazioni), la tabella con i nomi **non basta**: serve uno schema che mostra **lo stesso esempio concreto in tutte le forme, affiancate** (per esempio l'algoritmo del caffè alle macchinette come testo, diagramma di flusso, pseudocodice e righe di Python), con i simboli del diagramma spiegati. Nel `FIG` descrivi il contenuto esatto di ogni forma.

### Disegni (infografiche in SVG fatte da te)

Dal 10 novembre 2026 Patrick vuole anche **illustrazioni disegnate da te in SVG**, nello stile delle infografiche: il modello scelto da lui è una pipeline del machine learning a schede colorate e numerate. Niente generatori di immagini esterni (Patrick ha solo Claude). Modelli da imitare: `examples/disegni/pipeline-ml.svg` e `examples/disegni/classificazione-cani-gatti.svg`, scritti da `examples/disegni/genera_disegni.py`, con funzioni da riusare (banda del titolo, numero nel cerchio, spunta, ingranaggio, fetta di torta, testine di cane e gatto).

- **Quando**: un processo a fasi visto tutto insieme (una pipeline, un ciclo), un esempio concreto da cogliere in un colpo d'occhio (un grafico con i dati di un caso, una classificazione), un confronto illustrato. Se il punto sta nel *succedere nel tempo* serve un'animazione; se è un oggetto reale, una persona o un sistema storico serve una foto: **mai un disegno al posto di una foto vera**.
- **Stile** (come i modelli): titolo in una banda blu notte (`#1e2a4a`) con testo bianco; **una scheda pastello per fase, ognuna di un colore diverso** (azzurro, verde, lilla, arancio, verde lime, viola) con il bordo un tono più scuro e gli angoli arrotondati; numero bianco in un cerchio blu notte; titolo della scheda in grassetto e due righe di sottotitolo; **un'icona disegnata per scheda**, un oggetto concreto con sfumature (archivio di dati, tabella, torta, ingranaggi, grafico a barre, telefono); elenchi brevi con la spunta verde; frecce spesse blu notte tra le schede; cicli e ritorni con una freccia curva e un'etichetta a pillola. Carattere Inter, testo scuro, grandezze leggibili in aula (nel viewBox largo circa 1240: titoli di scheda da 20, testo da 14 in su).
- **Colori fissi e sfondo bianco proprio**: il disegno è un'immagine e resta chiaro anche nel tema scuro del sito.
- **Contenuto vero**: grafici e numeri **in scala** (una funzione che converte i valori in coordinate, come `X()` e `Y()` nel modello, con `assert` sui dati che devono stare da una parte o dall'altra) e coerenti con il testo; i dati inventati per l'esempio devono essere plausibili e la didascalia lo dice; scritte in italiano, con i termini del capitolo.
- **Un'idea per disegno**, al massimo sei schede; niente decorazioni che non dicono niente.
- **Come si fanno**: dopo l'approvazione della scheda del capitolo, uno script Python per capitolo (sul modello di `genera_disegni.py`) scrive i file in `_brainstorming/disegni/<modulo>/<nome>.svg`, accanto al brainstorming. Controlla ogni file: XML valido (`xml.dom.minidom.parse`) e uno **screenshot guardato davvero** (per esempio Edge senza finestra: `msedge --headless=new --window-size=<larghezza>,<altezza> --screenshot=<png> <file.svg>`) per scritte sovrapposte, oggetti che si toccano, parti fuori dalla tela.
- **Approvazione**: mostra a Patrick i disegni del capitolo in una pagina, insieme alle foto scelte, e correggi quelli che chiede prima di scrivere il capitolo nel file.

### Controllo di copertura visiva (prima di generare il file)

Patrick ha trovato nel brainstorming immagini e animazioni mancanti dove servivano e, altrove, testo lungo al posto di un visivo. Passa **ogni sottocapitolo**, assegna il tipo di contenuto e parti dal visivo corrispondente:

| Tipo di contenuto | Visivo di partenza |
| --- | --- |
| processo nel tempo o meccanismo nascosto (come risponde ELIZA, come cresce l'albero delle mosse) | animazione |
| elenco di proprietà, requisiti, criteri o fasi | animazione con un clic per voce (caso in cui manca) o widget |
| forme, notazioni, classificazioni da riconoscere | schema con lo stesso esempio in tutte le forme |
| persona, opera, citazione | ritratto (con la frase) |
| sistema, macchina o programma storico | foto o schermata reale |
| confronto X contro Y | tabella (e animazione se è un prima/dopo) |
| processo a fasi visto tutto insieme, esempio concreto da cogliere in un colpo d'occhio | disegno (infografica SVG) |
| definizione astratta | esempio concreto; un visivo solo se c'è un modo vero di mostrarla |

Poi due controlli: (1) nessun sottocapitolo con un concetto astratto e **nessun** visivo senza un motivo; (2) nessun visivo che non supera il test «che cosa fa capire che il testo non fa già?». Nella risposta finale elenca i sottocapitoli senza visivo e perché.

### Qualità

- Verifica date, numeri, nomi e leggi (ricerca web se hai dubbi); i valori che cambiano nel tempo sono "indicativi".
- Italiano corretto, classi indicate a parole ("Seconda liceo"), niente sigle di sezione.

## Passo 3 – Scrivere e salvare il file Markdown

Il brainstorming è **un file Markdown per modulo** (scelta di Patrick del 31/10/2026: il Word costava troppi token tra codice di costruzione, PDF e controllo delle pagine). Niente build, niente PDF, niente screenshot delle pagine.

1. **Dove**: nella cartella `_brainstorming` del repository del sito sul computer di Patrick (`C:\Users\Patrick\Documents\GitHub\il-prof-patrick.github.io\_brainstorming`, cioè `$HOME/mnt/il-prof-patrick.github.io/_brainstorming` in `device_bash`), con nome `Brainstorming - <Modulo> (<Classe>).md`, salvo indicazioni diverse. Lì ci sono anche i brainstorming dei moduli precedenti. Prima di scrivere controlla che il file sia ancora lì: Patrick può spostarlo o riorganizzare il repository. Se la cartella non è collegata, chiedila con `device_request_folder_access`.
2. **Come**: scrivi direttamente sul suo computer con `device_bash` (`cat >> "file.md" <<'EOF'` per aggiungere un capitolo in fondo; la prima volta `cat >` con l'intestazione). Un capitolo si scrive **una volta sola**, a scheda approvata e foto scelte. Conserva una copia della tua versione fuori dalla cartella (`$HOME/brainstorming-originale.md` sul device) per confrontarla con le correzioni.
3. **Formato** (modello completo: `examples/brainstorming-esempio.md`, capitolo 1 di Logica e IA simbolica):
   - prima volta: `# Brainstorming – <Modulo> (<Classe>)` e una riga di legenda in citazione; poi subito il capitolo 1;
   - `## N. Titolo` del capitolo, una riga introduttiva in corsivo, `### N.M Titolo` per i sottocapitoli;
   - **grassetto** sulle idee chiave, *corsivo* per i termini inglesi, tabelle Markdown per i confronti;
   - riquadri e figure come blocchi citazione (`>`) con l'etichetta in grassetto tra parentesi quadre:
     - `> **[FOTO]** *titolino* · di riconoscimento` (oppure `· da guardare nei dettagli`, con la riga `> Didascalia: che cosa osservare`), poi `> ![titolino](<url immagine>)` e `> Fonte: <pagina di origine>` (per Commons `> Fonte: commons:<Nome file>`). Foto non trovata: `> **[IMMAGINE DA CERCARE]** descrizione esatta`;
     - `> **[ANIMAZIONE]** *titoletto*`, poi `> **Fa capire:** …`, `> **Scena iniziale (passo 0):** …` e `> **Passo 1:** …` ecc., ognuno con la descrizione del passo tra virgolette;
     - `> **[SCHEMA]** *titolo*` e `> **[WIDGET]** *titolo*` con la descrizione esatta;
     - `> **[DISEGNO]** *titolo* · da guardare nei dettagli`, poi `> Didascalia: che cosa osservare` e `> File: _brainstorming/disegni/<modulo>/<nome>.svg`;
     - `> **[ESEMPIO]** *titolo*`, `> **[NELLA STORIA]** *titolo*` (con la sua foto dentro il blocco, se c'è);
     - `> **[ERRORE TIPICO]**` con `> ✗ «frase sbagliata»` e `> ✓ correzione con il perché`;
     - `> **[DOMANDA ALLA CLASSE]** · scopo: <scopo>` con la domanda tra virgolette e `> **Risposta:** …` (solo la risposta corretta);
     - `> **[RICORDA]**` con l'elenco puntato, in fondo al capitolo;
   - in fondo al modulo la **Linea del tempo** come tabella (Quando | Chi | Che cosa | Cap.).
4. Rispondi in poche righe: dove è il file, quante domande, foto, schemi, disegni, animazioni ed errori tipici, quante foto hanno già il link e quante sono da cercare, i sottocapitoli senza visivo con il motivo, e quali scelte hai fatto tu (da confermare).

Quando Patrick dice di averlo corretto, **rileggilo** sul suo computer (`device_bash`: `cat`, oppure `diff` con la tua copia) e confronta: i tagli e le aggiunte dicono che cosa migliorare in questa skill. Se poi il sito o le slide fanno emergere un contenuto da cambiare (una spiegazione, una foto, una risposta), correggi anche il file **sul posto** (`sed -i` o un breve script Python), dopo aver controllato che Patrick non l'abbia appena modificato.

I file `scripts/brainstorm-build.js` ed `examples/*.js` sono il vecchio formato Word: usali solo se Patrick chiede espressamente un Word.
