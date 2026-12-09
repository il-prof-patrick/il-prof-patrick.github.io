# Slide di Presenta in aula · Capitolo 2 · I dati
# 08/12/2026: 2.5–2.7 rifatte con il nuovo ordine della pagina (qualità, esplorazione, rimedi).
# 17/11/2026: rifatte con lo stile «tema» (stessa carta d'identità visiva di slide_01.py); ordine = ordine della pagina (testi/cap-02.md).
# Senza sottotitoli (msg) e senza «In altre parole»; un elemento per clic; formule in anatomia; protagonisti nel medaglione.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Machine learning')
c = Capitolo(2)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')


def FS(nome, alt, larg=960):
    """Foto del medaglione: file di Wikimedia Commons (licenza e autore sulla pagina del file)."""
    from urllib.parse import quote
    return {'src': 'https://commons.wikimedia.org/wiki/Special:FilePath/%s?width=%d' % (quote(nome, safe=''), larg), 'tit': '', 'alt': alt}


def sez(num, sotto, icona, foto=None):
    """Apertura di sezione; con `foto` il medaglione a sinistra."""
    d = c.SEZ(num, sotto, icona)
    if foto: d['foto'] = foto
    return d


c.usati['fig'].add('F2.7.4')     # lo schema in una riga «esplorare, sistemare, esplorare di nuovo» nelle slide è il flusso in fondo al 2.7
c.usati['fig'].add('F2.1.2')     # il disegno delle misure del becco sta solo nella pagina (la slide è stata tolta, 17/11)

S = [
 c.COP('Come sono fatti i dati da cui un algoritmo impara, quanto valgono e come si preparano.', foto=FS('Palmer Station Antarctica seaside.jpg', 'La stazione di ricerca Palmer, in Antartide', 1600)),

 # ------------------------------------------------ 2.1 · di che cosa è fatta la tabella?
 sez('2.1', 'Di che cosa è fatta la tabella da cui un algoritmo impara?', 'grid-3x3', FS('Gentoo Penguin at Cooper Bay, South Georgia.jpg', 'Un pinguino papua')),
 gettoni('I pinguini di Palmer', [], [
   ['2007–2009', 'Le misure', 'la biologa Kristen Gorman misura 344 pinguini su tre isole vicino alla stazione Palmer, in Antartide'],
   ['ruler', 'Che cosa annota', 'la specie, l’isola, la lunghezza e l’altezza del becco, la lunghezza della pinna, la massa e il sesso'],
   ['grid-3x3', 'La tabella', 'queste annotazioni, messe in una tabella, sono i **pinguini di Palmer**: la useremo in tutto il modulo']],
   occhiello='Il dataset del modulo'),
 {'tipo': 'foto', 'titolo': 'Le tre specie', 'aClic': True, 'foto': [
   c.FO('F2.1.4', 'Pinguino di Adelia · 152 esemplari'),
   c.FO('F2.1.5', 'Pinguino papua (Gentoo) · 124 esemplari'),
   c.FO('F2.1.6', 'Pigoscelide antartico (Chinstrap) · 68 esemplari')]},
 {'tipo': 'tabella', 'titolo': 'La tabella dei pinguini', 'righe': [
   ['specie', 'isola', 'lunghezza becco (mm)', 'altezza becco (mm)', 'lunghezza pinna (mm)', 'massa (g)', 'sesso'],
   ['Adelia', 'Torgersen', '39,1', '18,7', '181', '3750', 'maschio'],
   ['Adelia', 'Torgersen', '39,5', '17,4', '186', '3800', 'femmina'],
   ['Adelia', 'Torgersen', '40,3', '18,0', '195', '3250', 'femmina'],
   ['Antartico', 'Dream', '51,3', '18,2', '197', '3750', 'maschio'],
   ['**344 righe in tutto**', '…', '…', '…', '…', '…', '…']]},
 definizione('Dataset, esempio, caratteristica, etichetta',
   'Un **dataset** è una **raccolta di dati organizzata in una tabella**.',
   [['list', '**Esempio** (osservazione): un singolo oggetto descritto dai dati, qui un pinguino'],
    ['layers', '**Caratteristica** (*feature*): una proprietà misurata o osservata allo stesso modo su tutti gli esempi, qui la massa o l’isola'],
    ['tag', '**Etichetta** (*label*): la colonna che il modello deve imparare a predire a partire dalle caratteristiche']]),
 casi('Quale colonna è l’etichetta?', [
   caso('si', 'Classificazione', icona='tag', testo='vogliamo riconoscere la specie dalle misure: l’etichetta è la **specie**'),
   caso('si', 'Regressione', icona='ruler', testo='vogliamo stimare la massa dalla lunghezza della pinna: l’etichetta è la **massa**')],
   occhiello='2.1 · La scelta del problema', aClic=True),
 dict(c.SC('F2.1.3', 'Anatomia di un dataset')),
 dict(gettoni('Tabelle, indici e vettori', [], [
   ['grid-3x3', 'X · una matrice', 'una tabella di soli numeri con n righe e m colonne. **xᵢⱼ** è il numero nella riga i e nella colonna j: x₂₃ è la terza caratteristica del secondo esempio'],
   ['list', 'y · un vettore', 'una lista ordinata di numeri. **yᵢ** è l’etichetta dell’esempio i'],
   ['arrow-right', 'Una riga di X', 'è anch’essa un vettore: (39,1; 18,7; 181; 3750) è il primo pinguino']], occhiello='Matematica'), ruolo='simboli'),

 # ------------------------------------------------ 2.2 · tipi di dato
 sez('2.2', 'Su quali colonne si possono fare quali operazioni?', 'shapes', FS('LCD Pixels Macro.jpg', 'I pixel di uno schermo, ingranditi')),
 definizione('Dato numerico e dato categorico',
   'Un dato è **numerico** quando è **un numero che esprime una quantità**, sul quale hanno senso le operazioni aritmetiche e il confronto.\n\nUn dato è **categorico** quando è **un valore scelto in un insieme finito di categorie**, che indicano una qualità e non una quantità.',
   [['calculator', 'La massa è numerica: se ne può calcolare la media'],
    ['tag', 'L’isola è categorica: «Biscoe più Dream» non ha senso']]),
 {'tipo': 'tabella', 'titolo': 'I quattro tipi di dato', 'righe': [
   ['Tipo', 'Che cos’è', 'Esempio'],
   ['**Numerico continuo**', 'può assumere qualsiasi valore in un intervallo', 'lunghezza del becco: 39,1 mm'],
   ['**Numerico discreto**', 'assume solo valori interi, frutto di un conteggio', 'numero di uova nel nido'],
   ['**Categorico nominale**', 'categorie senza un ordine', 'specie, isola'],
   ['**Categorico ordinale**', 'categorie con un ordine, ma senza distanze misurabili', 'giudizio: basso, medio, alto']]},
 gettoni('Dati non strutturati', [], [
   ['images', 'Immagine', 'una griglia di *pixel*, e ogni pixel è un numero che dice quanto è chiaro: 8 × 8 pixel diventano una riga di **64 caratteristiche**'],
   ['scroll-text', 'Testo', 'un commento su Facebook, una mail, una recensione: una colonna per ogni parola del vocabolario, con quante volte compare nel testo. «che bella giornata, bella davvero» ha 2 in «bella», 1 in «che», «giornata», «davvero» e 0 nelle altre: un testo diventa una riga di numeri'],
   ['gauge', 'Suono', 'un microfono misura la pressione dell’aria e la trasforma in un numero, migliaia di volte al secondo (44 100 in un CD): un secondo diventa una riga di 44 100 numeri per canale']],
   occhiello='2.2 · Prima vanno trasformati in numeri'),
 c.AN('F2.2.1', 'Un’immagine è una riga di numeri'),

 # ------------------------------------------------ 2.3 · da dove arrivano
 sez('2.3', 'Da dove arrivano i dati, e chi mette le etichette?', 'database', FS('Researcher measuring heart rate in king penguins (Aptenodytes patagonicus).jpg', 'Un ricercatore che prende misure a un pinguino')),
 gettoni('Le quattro fonti dei dati', [], [
   ['gauge', 'Misure e sensori', 'i pinguini pesati e misurati a mano, la temperatura di una centralina, i battiti contati da uno smartwatch'],
   ['box', 'Archivi', 'i dati che un’organizzazione raccoglie già per lavorare, come i pagamenti di una banca o le cartelle di un ospedale'],
   ['refresh-cw', 'Comportamento degli utenti', 'ricerche, clic, acquisti, canzoni saltate dopo dieci secondi'],
   ['database', 'Dataset pubblici', 'raccolte già pronte per studio e ricerca: i pinguini di Palmer sono una di queste']]),
 gettoni('Dove trovare dataset pubblici', [], [
   ['database', 'UCI Machine Learning Repository', 'archive.ics.uci.edu: l’archivio dell’università della California a Irvine, nato nel 1987; ci sono anche i pinguini di Palmer'],
   ['trophy', 'Kaggle', 'kaggle.com: piattaforma di data science con migliaia di dataset caricati da utenti e organizzazioni'],
   ['bot', 'Hugging Face', 'huggingface.co/datasets: dataset condivisi dalla comunità, molti di testi, immagini e audio'],
   ['workflow', 'OpenML', 'openml.org: piattaforma aperta per condividere dataset ed esperimenti di machine learning'],
   ['box', 'dati.gov.it', 'il portale nazionale dei dati aperti della pubblica amministrazione italiana']],
   occhiello='2.3 · Dataset pubblici'),
 casi('Raccogliere costa poco, etichettare molto', [
   caso('si', 'Le caratteristiche', icona='images', testo='costano poco: una fotocamera scatta migliaia di foto al giorno'),
   caso('no', 'L’etichetta', icona='tag', testo='costa molto, perché di solito la può mettere solo una persona: un medico che scrive la diagnosi, un biologo che riconosce la specie')],
   occhiello='2.3 · L’etichettatura (*labeling*)', aClic=True),
 {'tipo': 'tabella', 'titolo': 'Come si ottengono le etichette', 'righe': [
   ['Chi etichetta', 'Come', 'Limite'],
   ['**Un esperto**', 'esamina ogni esempio', 'lento e costoso'],
   ['**Molte persone comuni**', 'compiti semplici distribuiti a migliaia di persone', 'etichette meno affidabili'],
   ['**Gli utenti, usando un servizio**', 'il pulsante «Segnala come spam» etichetta una mail', 'si etichetta solo ciò che gli utenti notano']]},
 gettoni('Hai etichettato dati anche tu', [], [
   ['shield-check', 'Il test', 'quando un sito chiede di selezionare tutte le immagini con un semaforo, controlla che tu sia una persona e intanto **raccoglie etichette**: se molte persone scelgono gli stessi riquadri, quei riquadri ricevono l’etichetta «semaforo»'],
   ['history', 'reCAPTCHA', 'nato nel 2007 all’università Carnegie Mellon e dal 2009 di Google'],
   ['tag', 'A che cosa servono le risposte', 'prima a trascrivere le parole di libri e giornali digitalizzati (nella figura, la parola che il programma non legge), poi a etichettare immagini di strade']],
   occhiello='Esempio'),
 {'tipo': 'foto', 'titolo': 'reCAPTCHA: due parole di una pagina scansionata', 'foto': [
   dict(c.FOBOX('2.3', ''), tit='La prima parola è letta dal programma, la seconda no: quella la trascrive una persona', alt='Una pagina scansionata con due parole segnate')]},

 # ------------------------------------------------ 2.4 · statistica descrittiva
 sez('2.4', 'Come si riassume una colonna di 344 valori in pochi numeri?', 'gauge', FS('Balance scale IMGP9755.jpg', 'Una bilancia a due piatti')),
 gettoni('La statistica descrittiva: tre domande', [], [
   ['scale', 'Il centro', 'dove sta il centro dei valori'],
   ['gauge', 'La dispersione', 'quanto sono sparsi i valori'],
   ['trending-up', 'Il legame', 'se due colonne sono legate']],
   occhiello='2.4 · Pochi numeri per riassumere una colonna'),
 anatomia('La media e il simbolo Σ', 'μ = (1/n)·Σxᵢ', [
   ['μ', 'μ · la media', 'la media di n valori'],
   ['(1/n)', '1/n', 'uno diviso il numero dei valori'],
   ['Σxᵢ', 'Σ · «somma di tutti»', 'si legge «somma degli x con i», cioè x₁ + x₂ + … + xₙ: Σ è la lettera greca sigma maiuscola']],
   occhiello='Matematica'),
 c.DOM(0),
 definizione('Media e mediana',
   'La **media** è la somma dei valori divisa per il loro numero.\n\nLa **mediana** è il valore che sta a metà quando i valori sono messi in ordine.',
   [['scale', 'Un solo valore molto lontano dagli altri sposta la media ma non la mediana'],
    ['arrow-right', 'Quando i dati hanno valori estremi, il centro si descrive con la mediana']]),
 c.WG('mediamediana', 'Media e mediana'),
 anatomia('Varianza e deviazione standard', 'σ² = (1/n)·Σ(xᵢ − μ)²\nσ = √σ²', [
   ['Σ(xᵢ − μ)²', 'la somma dei quadrati degli scarti', 'ogni scarto (xᵢ − μ) è la distanza dalla media; il quadrato toglie il segno'],
   ['(1/n)', 'la media', 'divisa per il numero dei valori: è la **varianza** σ², quanto i valori sono sparsi attorno alla media'],
   ['√σ²', 'la deviazione standard σ', 'la radice quadrata della varianza: ha la stessa unità di misura dei dati']]),
 casi('Quanto sono sparsi i valori?', [
   caso('si', 'Voti 4, 6, 8', icona='scale', testo='media 6 · scarti −2, 0, +2 · quadrati 4, 0, 4<br>**σ² = 8/3 ≈ 2,67 · σ ≈ 1,63**'),
   caso('si', 'Voti 6, 6, 6', icona='scale', testo='nessuno scarto<br>**σ = 0**'),
   caso('si', 'Massa dei pinguini', icona='bird', testo='media 4202 g · **σ ≈ 800 g**: un pinguino «tipico» dista dalla media qualche centinaio di grammi')],
   occhiello='2.4 · Varianza e deviazione standard', aClic=True),
 definizione('Il coefficiente di correlazione',
   'Il **coefficiente di correlazione r** misura quanto i punti di due colonne si dispongono **lungo una retta**. Vale sempre **tra −1 e +1**.',
   [['trending-up', 'r vicino a +1: quando una colonna cresce, cresce anche l’altra'],
    ['arrow-down', 'r vicino a −1: quando una cresce, l’altra diminuisce'],
    ['slash', 'r vicino a 0: nessun legame lungo una retta'],
    ['ruler', 'Pinna e massa dei pinguini: **r = 0,87**']]),
 c.WG('correlazione', 'Quanto vale r?'),
 c.ERR(0),

 # ------------------------------------------------ 2.5 · qualità dei dati
 sez('2.5', 'Che cosa può andare storto nei dati, e che cosa succede al modello?', 'filter', FS('Rotten Apple 03.jpg', 'Una mela marcia')),
 definizione('*Garbage in, garbage out*',
   '***Garbage in, garbage out*** (spazzatura dentro, spazzatura fuori: **GIGO**) è **il principio per cui i risultati di un programma non possono essere migliori dei dati che riceve**.',
   [['triangle-alert', 'Un modello **impara tutto ciò che trova nei dati, difetti compresi**'],
    ['wrench', 'Un programma normale sbaglia la risposta a un dato sbagliato; un modello che impara da dati sbagliati **diventa sbagliato lui**, anche sui casi nuovi']]),
 c.SC('F2.5.11', 'Garbage in, garbage out'),
 definizione('Qualità dei dati',
   'I dati sono di buona qualità quando sono **adatti allo scopo** per cui si usano, non quando sono perfetti: gli stessi dati possono andare bene per un problema e male per un altro.',
   [['bird', 'I pinguini di Palmer bastano per riconoscere le tre specie su quelle isole'],
    ['slash', 'Non bastano per studiare i pinguini di tutta l’Antartide']]),
 gettoni('1 · Valori mancanti', [], [
   ['lightbulb', 'Esempio', 'celle vuote: in un negozio online manca l’età di molti clienti, perché era facoltativa'],
   ['triangle-alert', 'Conseguenze', 'se i vuoti si concentrano in un gruppo di righe, **i valori statistici sono alterati** e il modello **rischia di sbagliare proprio sui casi da cui non ha imparato**'],
   ['search', 'Come accorgersene', 'si contano le celle vuote di ogni colonna e si guarda **se si concentrano in un gruppo di righe**']]),
 c.SC('F2.5.4', 'L’età che manca'),
 definizione('*Outlier*',
   'Un ***outlier*** (valore anomalo) è **un valore che si discosta dagli altri della stessa colonna molto più di quanto si discostino tra loro**.',
   [['wrench', 'Può essere un **errore**, di misura o di trascrizione: una persona alta 17 metri'],
    ['database', 'Può essere un **caso raro ma reale**: un pagamento da 20.000 € in mezzo a migliaia da 30 €']]),
 gettoni('2 · *Outlier*', [], [
   ['lightbulb', 'Esempio', 'un’età di 250 anni in un archivio di pazienti è un errore; un pagamento da 20.000 € in mezzo a migliaia da 30 € è un *outlier* **sensato**, raro ma reale'],
   ['triangle-alert', 'Conseguenze', 'un solo valore **sposta media e deviazione standard**, cambia la scala dei grafici, tira verso di sé la retta del modello'],
   ['search', 'Come accorgersene', '**il minimo e il massimo** di ogni colonna; nel box plot, **i punti isolati oltre i baffi**']]),
 c.AN('F2.5.6', 'Un outlier sbagliato e due veri'),
 gettoni('3 · Duplicati', [], [
   ['lightbulb', 'Esempio', 'un ordine salvato due volte perché il cliente ha premuto due volte «Paga»'],
   ['triangle-alert', 'Conseguenze', 'pesa più degli altri senza motivo; se una copia finisce tra i dati di prova, **il modello sembra più bravo di quanto è**'],
   ['search', 'Come accorgersene', 'si contano **le righe identiche** e quelle con **lo stesso codice identificativo**']]),
 c.SC('F2.5.7', 'Un ordine salvato due volte'),
 gettoni('4 · Incoerenze', [], [
   ['lightbulb', 'Formati diversi', 'lo stesso dato scritto in modi diversi: «Milano», «milano» e «MI»; chili in mezzo ai grammi'],
   ['history', 'Valori che si contraddicono', 'possibili da soli, impossibili insieme: nato nel 2009, iscritto nel 2004'],
   ['triangle-alert', 'Conseguenze', 'il computer **vede tre città dove ce n’è una** e confronta numeri non confrontabili; se due valori si contraddicono, **almeno uno è sbagliato**'],
   ['search', 'Come accorgersene', '**i valori distinti** e le unità di misura; per le contraddizioni il **controllo di coerenza**']]),
 c.SC('F2.5.8', 'Formati diversi e valori che si contraddicono'),
 gettoni('5 · Dati sbilanciati', [], [
   ['lightbulb', 'Esempio', 'su un milione di pagamenti con la carta, poche centinaia di frodi'],
   ['triangle-alert', 'Conseguenze', '**al modello conviene trascurare la categoria rara**, che spesso è proprio quella che interessa'],
   ['search', 'Come accorgersene', 'si contano gli esempi di ogni categoria dell’etichetta: **diagramma a barre**']]),
 c.SC('F2.5.9', 'Un milione di pagamenti, trecento frodi'),
 gettoni('6 · Rumore', [], [
   ['lightbulb', 'Esempio', 'piccoli errori casuali: un termometro che sbaglia di mezzo grado, la foto di un cane etichettata «gatto»'],
   ['triangle-alert', 'Conseguenze', '**confonde il confine tra le categorie**: il modello impara anche gli errori'],
   ['search', 'Come accorgersene', '**esempi quasi uguali con etichette diverse**; punti molto sparsi attorno all’andamento']]),
 c.SC('F2.5.5', 'Gatti e cani, con e senza rumore'),
 gettoni('7 · Bias di campionamento', [], [
   ['lightbulb', 'Esempio', 'malattie della pelle riconosciute con foto quasi solo di pelle chiara'],
   ['triangle-alert', 'Conseguenze', 'il modello **sbaglia sui casi che non ha visto**, e le prove non se ne accorgono: vengono dalla stessa raccolta'],
   ['search', 'Come accorgersene', 'nella tabella non si vede: **riguarda i dati che mancano**. Ci si chiede come sono stati raccolti gli esempi']]),
 c.SC('F2.5.10', 'Chi c’è nelle foto'),
 c.DOM(1),
 gettoni('Il sondaggio del Literary Digest', [], [
   ['1936', 'Roosevelt contro Landon', 'il *Literary Digest*, che dal 1916 aveva sempre indovinato, spedisce dieci milioni di schede e ne riceve circa 2,4 milioni'],
   ['users', 'A chi', 'abbonati alla rivista, elenchi del telefono, registri delle automobili: in piena Grande Depressione, persone più ricche della media'],
   ['trending-up', 'La previsione', '**vince Landon, con il 57% dei voti**']],
   foto=c.FOBOX('2.5', 'Il Literary Digest dopo le elezioni', 0, 0), occhiello='Nella storia'),
 gettoni('George Gallup', [], [
   ['1901–1984', 'Il campione', 'circa 50 000 persone, scelte in modo che il campione somigliasse agli elettori'],
   ['shield-check', 'La previsione', 'vince Roosevelt'],
   ['scale', 'Il risultato', 'Roosevelt vince con circa il 61%, in 46 stati su 48: **milioni di risposte da un campione sbagliato valevano meno di cinquantamila da un campione scelto bene**']],
   foto=c.FOBOX('2.5', 'George Gallup', 0, 1), occhiello='Nella storia'),
 definizione('Bias di campionamento',
   'Il **bias di campionamento** è **l’errore sistematico che nasce quando gli esempi raccolti non rappresentano l’insieme dei casi** a cui il modello sarà applicato, perché alcuni tipi di casi avevano meno probabilità di entrare nella raccolta.',
   [['database', 'Più esempi compensano il rumore, che è casuale, **non il bias**: resta identico con mille esempi o con un milione, come mostrano i 2,4 milioni di risposte del *Literary Digest*']]),

 # ------------------------------------------------ 2.6 · esplorare il dataset
 sez('2.6', 'Come si trovano i problemi in una tabella di migliaia di righe?', 'scan-face', FS('Magnifying glass (2026).jpg', 'Una lente d’ingrandimento su un righello')),
 definizione('Analisi esplorativa dei dati',
   'L’**analisi esplorativa dei dati** (*exploratory data analysis*, **EDA**) è **la fase di un progetto in cui si esaminano i dati con riassunti numerici e grafici, prima di costruire un modello**, per stabilire **se sono adatti allo scopo** e **che cosa suggeriscono**.',
   [['filter', 'Saltarla è un errore: **un problema non visto nei dati diventa un problema del modello**']]),
 c.SC('F2.6.4', 'Le sei fasi dell’esplorazione'),
 gettoni('1 · Contesto, domanda e struttura', [], [
   ['database', 'Da dove vengono i dati', 'chi li ha raccolti, come e quando; che cosa rappresentano righe e colonne (le **variabili**)'],
   ['tag', 'L’obiettivo', 'che cosa dovrà prevedere il modello: la **variabile *target***, cioè l’etichetta. Pinguini: la specie o la massa'],
   ['ruler', 'Dimensioni e tipi', 'quanti esempi e colonne; variabili numeriche, categoriche, date e testo (2.2)'],
   ['triangle-alert', 'I primi intoppi', 'un numero letto come testo, una data letta come parola, una categoria scritta con numeri']]),
 gettoni('2 · Controllo della qualità dei dati', [], [
   ['search', 'Si contano', 'le celle vuote di ogni colonna e le righe identiche'],
   ['ruler', 'Minimo e massimo', '**un valore impossibile si vede in una riga**'],
   ['list', 'Valori distinti', 'la stessa categoria scritta in due modi'],
   ['shield-check', 'Controllo di coerenza', 'massa positiva, data non nel futuro, categoria nell’elenco, sempre la stessa unità']]),
 casi('3 · Analisi univariata', [
   caso('si', 'Diagramma a barre', icona='layers', testo='per una colonna categorica: una barra per categoria. Si vedono le categorie scritte in due modi e quelle con pochi esempi'),
   caso('si', 'Istogramma', icona='layers', testo='per una colonna numerica: fasce uguali di valori, una barra alta quanto gli esempi della fascia'),
   caso('forse', 'La pinna dei pinguini', icona='bird', testo='media 201 mm, ma **due gobbe**, attorno a 190 e a 215 mm: **ci sono due gruppi, e la media cade nel vuoto tra i due**')],
   aClic=True),
 definizione('Quartili e scarto interquartile',
   'I **quartili** dividono i valori messi in ordine in **quattro parti con lo stesso numero di valori**: sotto Q₁ sta un quarto dei valori, sotto la mediana la metà, sotto Q₃ i tre quarti.\n\nLo **scarto interquartile** è **Q₃ − Q₁**: l’ampiezza della fascia che contiene la metà centrale dei valori.',
   [['scale', 'Massa dei pinguini: Q₁ = 3550 g, mediana 4050 g, Q₃ = 4750 g'],
    ['ruler', 'Scarto interquartile: 4750 − 3550 = 1200 g']], occhiello='Matematica'),
 c.SC('F2.5.3', 'Come si legge un box plot'),
 gettoni('John Tukey e l’analisi esplorativa', [], [
   ['1915–2000', 'John Tukey', 'matematico statunitense, all’università di Princeton e ai Bell Labs: il box plot è un’idea sua'],
   ['1977', '*Exploratory Data Analysis*', 'il libro che dà il nome a questa fase: **i dati prima si esplorano, poi si usano per confermare un’ipotesi**'],
   ['1947', 'La parola *bit*', 'la cifra binaria: il nome è suo']],
   foto=c.FOBOX('2.6', 'John Tukey', 0, 0), occhiello='Nella storia'),
 gettoni('4 · Analisi bivariata e multivariata', [], [
   ['trending-up', 'Dispersione e correlazione', 'le coppie di variabili, come la nuvola di punti del 2.4'],
   ['tag', 'Con il *target*', 'ogni variabile insieme al *target*: così si capisce quali potranno servire al modello'],
   ['layers', 'Confronto tra gruppi', 'per esempio i box plot della massa affiancati, uno per specie']]),
 gettoni('Un riassunto non basta', [], [
   ['1973', 'Quattro dataset', 'lo statistico inglese Francis Anscombe costruisce quattro piccoli dataset di undici punti ciascuno'],
   ['scale', 'Gli stessi numeri', 'tutti e quattro hanno **la stessa media, la stessa varianza e la stessa correlazione** (r = 0,82)'],
   ['scan-face', 'Quattro figure diverse', 'disegnati non si somigliano: un grafico va fatto sempre, prima di qualsiasi calcolo']],
   occhiello='2.6 · Il quartetto di Anscombe'),
 c.SC('F2.5.1', 'Stessi numeri, quattro storie'),
 c.AN('F2.5.2', 'Il becco dei pinguini: un colore cambia tutto'),
 c.ERR(1),
 gettoni('5 · Prime decisioni sulla preparazione', [], [
   ['wrench', 'Mancanti e *outlier*', 'come gestirli: i rimedi sono nel 2.7'],
   ['filter', 'Le variabili', 'quali tenere, quali codificare, scalare o creare: l’età di una casa dall’anno di costruzione']]),
 definizione('*Data leakage*',
   'Il ***data leakage*** (fuga di dati) è **l’ingresso, nei dati da cui il modello impara, di un’informazione che non sarà disponibile quando il modello verrà usato davvero**.',
   [['tag', 'Una colonna che contiene la risposta: «farmaco prescritto» per prevedere una malattia'],
    ['scale', 'La mediana per riempire i vuoti calcolata anche sugli esempi di prova'],
    ['triangle-alert', '**Benissimo nelle prove, male quando viene usato**']]),
 gettoni('6 · Sintesi', [], [
   ['list', 'Per iscritto', 'osservazioni, ipotesi e scelte fatte, ognuna con il suo perché: da qui parte la costruzione del modello'],
   ['bird', 'Pinguini', 'due pinguini senza misure da togliere; il sesso manca in undici righe; la pinna separa i papua; massa e pinna sulla stessa scala']]),
 gettoni('I dati sono a posto? (1)', [], [
   ['grid-3x3', '1 · Le colonne sono del tipo giusto?', 'nelle prime righe: numeri scritti come testo, categorie scritte come numeri'],
   ['scan-face', '2 · Mancano valori?', 'le celle vuote di ogni colonna: molti vuoti, o vuoti concentrati in un gruppo'],
   ['ruler', '3 · Ci sono valori anomali?', 'minimo, massimo e box plot: valori impossibili, punti oltre i baffi'],
   ['layers', '4 · Ci sono righe ripetute?', 'si contano le righe identiche']]),
 gettoni('I dati sono a posto? (2)', [], [
   ['list', '5 · Ogni dato è scritto sempre allo stesso modo?', 'i valori distinti delle colonne categoriche e il controllo di coerenza'],
   ['scale', '6 · Le categorie dell’etichetta sono equilibrate?', 'il diagramma a barre dell’etichetta'],
   ['trending-up', '7 · Le misure sono precise?', 'dispersione tra caratteristica ed etichetta: esempi quasi uguali con etichette diverse'],
   ['users', '8 · Gli esempi somigliano ai casi su cui userò il modello?', 'esempi contati per luogo, periodo e gruppo, confrontati con ciò che si sa']]),
 c.ERR(2),
 c.WG('trovaproblemi', 'Trova i problemi'),
 casi('Che cosa suggeriscono i dati', [
   caso('si', 'Un’ipotesi', icona='scan-face', testo='dall’istogramma della pinna: la pinna aiuta a distinguere le specie; dal diagramma pinna–massa: aiuta a stimare la massa'),
   caso('forse', 'Non una prova', icona='filter', testo='il paradosso di Simpson mostra quanto un legame visto su tutti i dati possa ingannare: l’ipotesi si verifica dopo, con un modello e con dati mai visti')],
   aClic=True),

 # ------------------------------------------------ 2.7 · sistemare i problemi dei dati
 sez('2.7', 'Come si sistema un problema dei dati, e come si sa che il rimedio ha funzionato?', 'wrench', FS('Sieve(flour sifter).jpg', 'Un setaccio')),
 definizione('Preparazione dei dati',
   'La **preparazione dei dati** (*preprocessing*) trasforma la tabella raccolta in una tabella che l’algoritmo può usare.\n\n**Il rimedio giusto dipende dalla causa del problema, non solo da come si presenta.**',
   [['history', 'Una cella vuota perché lo strumento si è guastato per un giorno…'],
    ['database', '…e una perché delle case più vecchie nessuno conosce l’anno: sembrano uguali, chiedono rimedi diversi']]),
 casi('Due problemi che non si sistemano sulla tabella', [
   caso('forse', 'Rumore', icona='ruler', testo='si riduce solo con misure più accurate'),
   caso('forse', 'Bias di campionamento', icona='filter', testo='si corregge solo raccogliendo esempi dei casi che mancano')],
   aClic=True),
 c.DOM(2),
 casi('1 · Valori mancanti: tre strade', [
   caso('no', 'Eliminare le righe', icona='filter', testo='le righe incomplete. Nei pinguini va bene, perché sono poche: i completi sono 333 su 344'),
   caso('no', 'Eliminare la colonna', icona='slash', testo='quando nella colonna manca quasi tutto'),
   caso('si', 'Imputare', icona='wand', testo='riempire la cella vuota con un valore plausibile: la **mediana** per un dato numerico, la categoria più frequente per un dato categorico')],
   aClic=True),
 c.SC('F2.7.3', 'Valori mancanti: che cosa fare?'),
 casi('2 · Duplicati', [
   caso('si', 'Eliminare le copie', icona='layers', testo='solo **quando due righe sono identiche in tutto, compreso il codice che identifica l’esempio**'),
   caso('forse', 'Il rischio', icona='bird', testo='due pinguini diversi possono avere per caso le stesse misure: togliendone uno si perde un esempio vero')],
   aClic=True),
 casi('3 · *Outlier*: correggere, eliminare o tenere', [
   caso('si', 'Correggere', icona='wrench', testo='se è un errore e si conosce il valore giusto: 37 500 g era 3750 g'),
   caso('no', 'Eliminare', icona='slash', testo='se è un errore che non si può correggere'),
   caso('si', 'Tenere', icona='shield-check', testo='se è un caso vero: il modello deve impararlo')],
   aClic=True),
 c.ERR(3),
 casi('4 · Incoerenze', [
   caso('si', 'Uniformare', icona='list', testo='un solo modo di scrivere ogni categoria, una sola unità: «Adelia», «adelia» e «ADELIA» diventano una specie, i chili tornano grammi'),
   caso('forse', 'Il rischio', icona='scan-face', testo='**unire categorie diverse è un errore nuovo**: prima di unirle bisogna essere sicuri che siano la stessa')],
   aClic=True),
 casi('5 · Dati sbilanciati', [
   caso('si', 'Sovracampionamento', icona='layers', testo='si **ripetono esempi della categoria rara**. Rischio: il modello impara a memoria quei pochi esempi'),
   caso('si', 'Sottocampionamento', icona='filter', testo='si **tolgono esempi della categoria frequente**. Rischio: si perde informazione')],
   aClic=True),
 c.AN('F2.7.1', 'Perché serve riscalare'),
 definizione('*Scaling*',
   'Lo ***scaling*** **riporta tutte le colonne numeriche su una scala comune**: in una distanza, altrimenti, la colonna con i numeri più grandi pesa di più solo perché i suoi numeri sono più grandi.',
   [['ruler', 'Massa dei pinguini da 2700 a 6300 g, pinna da 172 a 231 mm'],
    ['scale', 'Si fa in due modi: normalizzazione e standardizzazione']]),
 casi('Le due formule dello scaling', [
   caso('si', 'Normalizzazione (*min-max*)', icona='ruler', testo='**x′ = (x − min) / (max − min)**<br>porta ogni valore tra 0 e 1<br>pinna 181 mm: (181 − 172) / (231 − 172) = 9/59 ≈ **0,15**'),
   caso('si', 'Standardizzazione', icona='gauge', testo='**z = (x − μ) / σ**<br>a quante deviazioni standard dalla media sta il valore: media 0, deviazione standard 1<br>massa 3750 g: (3750 − 4202) / 800 ≈ **−0,56**')],
   occhiello='Matematica', aClic=True),
 casi('Quale scegliere?', [
   caso('no', 'Normalizzazione', icona='ruler', testo='dipende dal minimo e dal massimo: **un solo *outlier* schiaccia tutti gli altri valori vicino a 0**. Per questo gli *outlier* si sistemano prima dello scaling'),
   caso('si', 'Standardizzazione', icona='gauge', testo='ne risente meno ed è la scelta più comune')],
   aClic=True),
 c.DOM(3),
 definizione('Codifica *one-hot*',
   'La codifica ***one-hot*** trasforma una categoria nominale in **una colonna nuova per ogni categoria**, con **1** nella colonna della categoria giusta e **0** nelle altre.',
   [['tag', 'Per una categoria **ordinale** (basso, medio, alto) i numeri 1, 2, 3 vanno bene, perché l’ordine esiste davvero'],
    ['layers', 'Il costo: **con molte categorie nascono molte colonne nuove**']]),
 c.SC('F2.7.2', 'La codifica one-hot'),
 gettoni('8 · Caratteristiche inutili', [], [
   ['tag', 'Identificativi', 'il numero della riga, il codice di un cliente: diversi per ogni esempio, non dicono niente sui casi nuovi'],
   ['slash', 'Un solo valore', 'una colonna con lo stesso valore in tutte le righe non distingue nessun esempio'],
   ['layers', 'Copie', 'la massa in grammi e la stessa massa in chili'],
   ['scan-face', 'Il rischio', 'togliere una colonna che sembrava inutile e invece serviva']]),
 flusso('Esplorare, sistemare, esplorare di nuovo', [
   nd('Esplorare', icona='scan-face', testo='si trovano i problemi'),
   nd('Sistemare', icona='wrench', testo='si applica il rimedio'),
   nd('Esplorare di nuovo', icona='refresh-cw', testo='ha funzionato? ci sono problemi nuovi?', tono='fine')],
   frecce=['scegliere il rimedio', 'ricontrollare'],
   sotto=['Imputare la mediana a molte celle crea un picco nell’istogramma', 'Togliere righe può sbilanciare le categorie']),
]

BREVE = {'2.1': 'La tabella', '2.2': 'Tipi di dato', '2.3': 'Le fonti', '2.4': 'Statistica descrittiva', '2.5': 'Qualità dei dati',
         '2.6': 'Esplorare il dataset', '2.7': 'Sistemare i problemi'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        occ = s.get('occhiello') or BREVE[sez]
        s['occhiello'] = occ if occ.startswith(sez + ' ·') else sez + ' · ' + occ

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
