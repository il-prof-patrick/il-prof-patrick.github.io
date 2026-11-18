# Slide di Presenta in aula · Capitolo 2 · I dati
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
 gettoni('L’analisi esplorativa dei dati', [], [
   ['grid-3x3', 'Che cosa c’è', 'quanti esempi e quali caratteristiche, di che tipo sono'],
   ['filter', 'Che cosa non va', 'quali valori mancano o sembrano sbagliati'],
   ['layers', 'Come sono fatti', 'come sono distribuiti i valori di ogni colonna'],
   ['trending-up', 'Come si legano', 'quali colonne sono legate tra loro']],
   occhiello='2.4 · Prima di addestrare, si esplora (EDA)'),
 casi('Perché non si salta', [
   caso('no', 'Senza esplorare', icona='filter', testo='un difetto non visto nei dati diventa un difetto del modello (2.6)'),
   caso('si', 'Esplorando', icona='scan-face', testo='ciò che si scopre guida la preparazione dei dati (2.7) e la scelta dell’algoritmo')],
   occhiello='2.4 · Analisi esplorativa', aClic=True),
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

 # ------------------------------------------------ 2.5 · guardare i dati
 sez('2.5', 'Perché i dati si guardano prima di calcolare?', 'scan-face', FS("Anscombe's quartet 3.svg", 'I quattro grafici del quartetto di Anscombe')),
 gettoni('Il quartetto di Anscombe', [], [
   ['1973', 'Quattro dataset', 'lo statistico inglese Francis Anscombe costruisce quattro piccoli dataset di undici punti ciascuno'],
   ['scale', 'Gli stessi numeri', 'tutti e quattro hanno **la stessa media, la stessa varianza e la stessa correlazione** (r = 0,82)'],
   ['scan-face', 'Quattro figure diverse', 'disegnati non si somigliano: un grafico va fatto sempre, prima di qualsiasi calcolo']],
   occhiello='Nella storia'),
 c.SC('F2.5.1', 'Stessi numeri, quattro storie'),
 casi('L’istogramma', [
   caso('si', 'Come si disegna', icona='layers', testo='si divide l’intervallo dei valori in fasce uguali; per ogni fascia, una barra alta quanto il numero di esempi che vi cadono'),
   caso('forse', 'La pinna dei pinguini', icona='bird', testo='media 201 mm, ma **due gobbe**, attorno a 190 e a 215 mm: **ci sono due gruppi, e la media cade nel vuoto tra i due**')],
   occhiello='2.5 · Come si distribuisce una colonna', aClic=True),
 c.AN('F2.5.2', 'Il becco dei pinguini: un colore cambia tutto'),
 definizione('Quartili e scarto interquartile',
   'I **quartili** dividono i valori messi in ordine in **quattro parti con lo stesso numero di valori**: sotto Q₁ sta un quarto dei valori, sotto la mediana la metà, sotto Q₃ i tre quarti.\n\nLo **scarto interquartile** è **Q₃ − Q₁**: l’ampiezza della fascia che contiene la metà centrale dei valori.',
   [['scale', 'Massa dei pinguini: Q₁ = 3550 g, mediana 4050 g, Q₃ = 4750 g'],
    ['ruler', 'Scarto interquartile: 4750 − 3550 = 1200 g']], occhiello='Matematica'),
 c.SC('F2.5.3', 'Come si legge un box plot'),

 # ------------------------------------------------ 2.6 · qualità dei dati
 sez('2.6', 'Che cosa succede al modello se i dati hanno dei difetti?', 'filter', c.FOBOX('2.6', 'Abraham Wald', 0, 0)),
 {'tipo': 'tabella', 'titolo': 'Garbage in, garbage out: i sei difetti', 'righe': [
   ['Difetto', 'Che cos’è', 'Nei pinguini'],
   ['**Valori mancanti**', 'celle vuote', 'di 2 pinguini mancano tutte le misure, di altri 9 solo il sesso'],
   ['**Rumore**', 'piccoli errori casuali nelle misure o nelle etichette', 'il calibro letto con mezzo millimetro di errore'],
   ['***Outlier***', 'valori molto lontani da tutti gli altri', 'una massa digitata 37 500 g invece di 3750 g'],
   ['**Duplicati**', 'lo stesso esempio registrato più volte', 'un pinguino inserito due volte'],
   ['**Dati sbilanciati**', 'una categoria dell’etichetta ha molti meno esempi delle altre', '68 antartici contro 152 di Adelia'],
   ['**Bias di campionamento**', 'gli esempi raccolti non rappresentano i casi su cui il modello sarà usato', 'solo tre isole, solo adulti, solo tre anni']]},
 definizione('*Outlier*',
   'Un ***outlier*** (valore anomalo) è **un valore che si discosta dagli altri della stessa colonna molto più di quanto si discostino tra loro**.',
   [['wrench', 'Può essere un **errore**, di misura o di trascrizione: un pinguino da 37 chili va corretto'],
    ['database', 'Può essere un **caso raro ma reale**: un pagamento da 20 000 € tra migliaia da 30 € è vero, e forse è proprio la frode che si cerca']]),
 c.AN('F2.6.1', 'Sei difetti, sei danni'),
 c.DOM(1),
 gettoni('Abraham Wald e gli aerei che non tornano', [], [
   ['1943', 'Il problema', 'il matematico Abraham Wald (1902–1950) lavora per lo *Statistical Research Group* della Columbia University, a New York'],
   ['shield-check', 'I militari', 'volevano rinforzare le zone più colpite'],
   ['scan-face', 'Wald', 'fece notare che **il campione conteneva solo i sopravvissuti**: è il *bias del sopravvissuto*']],
   foto=c.FOBOX('2.6', 'Abraham Wald', 0, 0), occhiello='Nella storia'),
 gettoni('I fori sugli aerei rientrati', [], [
   ['bot', 'I punti rossi', 'sono i fori sugli aerei tornati alla base'],
   ['slash', 'Le zone senza punti', 'motori e cabina: i colpi lì non lasciavano tornare'],
   ['wand', 'Una ricostruzione', 'il disegno non mostra i dati originali']],
   foto=c.FOBOX('2.6', 'I fori sugli aerei rientrati', 0, 1), occhiello='Nella storia'),
 definizione('Bias di campionamento',
   'Il **bias di campionamento** è **l’errore sistematico che nasce quando gli esempi raccolti non rappresentano l’insieme dei casi** a cui il modello sarà applicato, perché alcuni tipi di casi avevano meno probabilità di entrare nella raccolta.',
   [['database', 'Il modello impara bene il mondo che ha visto, ma quel mondo è solo una parte di quello vero']]),
 c.ERR(1),

 # ------------------------------------------------ 2.7 · preparazione
 sez('2.7', 'Come si prepara la tabella perché l’algoritmo la possa usare?', 'wrench', FS('Sieve(flour sifter).jpg', 'Un setaccio')),
 flusso('I tre passi della preparazione', [
   nd('Pulire', icona='filter', testo='si eliminano i duplicati, si correggono gli *outlier* che sono errori, si gestiscono i valori mancanti'),
   nd('Scalare', icona='ruler', testo='si portano i numeri delle colonne sulla stessa scala'),
   nd('Codificare', icona='tag', testo='si trasformano le categorie in numeri')],
   occhiello='2.7 · La preparazione (*preprocessing*)'),
 casi('Valori mancanti: due strade', [
   caso('no', 'Eliminare', icona='filter', testo='le righe incomplete: è semplice, ma si perdono esempi (i pinguini completi sono 333 su 344)'),
   caso('si', 'Imputare', icona='wand', testo='riempire la cella vuota con un valore plausibile: la **mediana** della colonna per un dato numerico, la categoria più frequente per un dato categorico')],
   occhiello='2.7 · Pulizia', aClic=True),
 c.AN('F2.7.1', 'Chi è il vicino più simile?'),
 definizione('*Scaling*',
   'Lo ***scaling*** **riporta tutte le colonne numeriche su una scala comune**: in una distanza, altrimenti, la colonna con i numeri più grandi pesa di più solo perché i suoi numeri sono più grandi.',
   [['ruler', 'Massa dei pinguini da 2700 a 6300 g, pinna da 172 a 231 mm'],
    ['scale', 'Si fa in due modi: normalizzazione e standardizzazione']]),
 casi('Le due formule dello scaling', [
   caso('si', 'Normalizzazione (*min-max*)', icona='ruler', testo='**x′ = (x − min) / (max − min)**<br>porta ogni valore tra 0 e 1<br>pinna 181 mm: (181 − 172) / (231 − 172) = 9/59 ≈ **0,15**'),
   caso('si', 'Standardizzazione', icona='gauge', testo='**z = (x − μ) / σ**<br>a quante deviazioni standard dalla media sta il valore: media 0, deviazione standard 1<br>massa 3750 g: (3750 − 4202) / 800 ≈ **−0,56**')],
   occhiello='Matematica', aClic=True),
 casi('Quale scegliere?', [
   caso('no', 'Normalizzazione', icona='ruler', testo='dipende dal minimo e dal massimo: **un solo *outlier* schiaccia tutti gli altri valori vicino a 0**'),
   caso('si', 'Standardizzazione', icona='gauge', testo='ne risente meno ed è la scelta più comune')],
   occhiello='2.7 · Scaling', aClic=True),
 c.ERR(2),
 definizione('Codifica *one-hot*',
   'La codifica ***one-hot*** trasforma una categoria nominale in **una colonna nuova per ogni categoria**, con **1** nella colonna della categoria giusta e **0** nelle altre.',
   [['tag', 'Per una categoria **ordinale** (basso, medio, alto) i numeri 1, 2, 3 vanno bene, perché l’ordine esiste davvero']]),
 c.SC('F2.7.2', 'La codifica one-hot'),
]

BREVE = {'2.1': 'La tabella', '2.2': 'Tipi di dato', '2.3': 'Le fonti', '2.4': 'Statistica descrittiva', '2.5': 'Guardare i dati',
         '2.6': 'Qualità dei dati', '2.7': 'Preparazione'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        occ = s.get('occhiello') or BREVE[sez]
        s['occhiello'] = occ if occ.startswith(sez + ' ·') else sez + ' · ' + occ

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
