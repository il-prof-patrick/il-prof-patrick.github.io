# Slide di Presenta in aula · Capitolo 8 · Sistemi a regole e sistemi esperti
# Fatte il 07/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1–7: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
# Il capitolo unisce i vecchi cap. 7 e 8 e i vecchi 9.1–9.3: è il più lungo del modulo.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(8)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
# la linea del tempo, l'anatomia della regola e i due schemi in una riga della pagina sono qui tipi del motore
c.usati['fig'].update({'F8.1.3', 'F8.2.2', 'F8.4.2', 'F8.5.3'})

S = [
 c.COP('Programmi che ragionano come uno specialista'),

 # ------------------------------------------------ 8.1 · domanda: si può far pensare una macchina?
 c.SEZ('8.1', 'Estate 1956: si può far «pensare» una macchina?', 'brain'),
 gettoni('Newell, Simon e Shaw', [], [
   ['book-open', '*Logic Theorist* (1956)', 'dimostrò 38 dei primi 52 teoremi dei *Principia Mathematica* applicando regole di inferenza'],
   ['git-fork', '*General Problem Solver* (1957)', 'problemi di qualunque tipo, scomposti in sotto-obiettivi']],
   foto=c.FO('F8.1.1', 'Allen Newell e Herbert Simon'), msg='Dartmouth, estate 1956: John McCarthy inventa l’espressione «**intelligenza artificiale**». Lo stesso anno, i primi programmi'),
 definizione('L’ipotesi del sistema fisico di simboli', 'L’**ipotesi del sistema fisico di simboli** (Newell e Simon) afferma che un sistema fisico di simboli, cioè una macchina che conserva simboli e li trasforma secondo regole, **ha i mezzi necessari e sufficienti per un’azione intelligente**.',
   [['lock', 'Necessari: senza simboli e regole niente intelligenza'], ['circle-check', 'Sufficienti: simboli e regole bastano'], ['brain', 'E la mente umana funzionerebbe così']],
   parafrasi='È l’idea su cui si fonda tutta l’IA simbolica.'),
 gettoni('Mondi piccoli: SHRDLU', [], [
   ['message-square', '«Prendi un blocco rosso grande»', '«OK»'],
   ['message-square', '«Afferra la piramide»', '«Non capisco quale piramide intendi»'],
   ['message-square', '«…e mettilo nella scatola»', '«Con “lo” suppongo che tu intenda il blocco più alto di quello che tengo in mano. OK»']],
   foto=c.FO('F8.1.2', 'SHRDLU'), msg='Terry Winograd, MIT, 1968–1970: un mondo piccolo e ben definito. Fuori, SHRDLU non capiva nulla'),
 {'tipo': 'linea', 'titolo': 'La nascita dell’IA simbolica', 'punti': [
   ['1956', 'Dartmouth: John McCarthy inventa l’espressione «**intelligenza artificiale**»'],
   ['1956', '*Logic Theorist*: dimostra teoremi di logica'],
   ['1957', '*General Problem Solver*: risolve problemi con sotto-obiettivi'],
   ['1965', 'Herbert Simon prevede macchine capaci di qualunque lavoro umano entro vent’anni'],
   ['1970', 'SHRDLU: capisce comandi nel mondo dei blocchi']]},

 # ------------------------------------------------ 8.2 · domanda: come si scrive ciò che un sistema sa?
 c.SEZ('8.2', 'Con la logica dei predicati, come si scrive ciò che un sistema sa?', 'list'),
 dict(c.SC('F8.2.1', 'La famiglia in fatti e regole'), msg='Nessuno ha scritto «Mario è nonno di Carla», eppure segue dai fatti e dalla regola'),
 definizione('Fatti e regole', 'Un **fatto** è una **formula atomica senza variabili**. Una **regola** (o regola di produzione) è un’**implicazione** che ha come antecedente una **congiunzione di formule atomiche** e come conseguente **una formula atomica**; le sue variabili valgono implicitamente **«per ogni»**.',
   [['tag', 'Genitore(mario, luigi): un fatto'], ['scroll-text', 'Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z): una regola']],
   parafrasi='Per intero la regola sarebbe ∀X ∀Y ∀Z (Genitore(X, Y) ∧ Genitore(Y, Z) → Nonno(X, Z)), ma il ∀ non si scrive. Varrà lo stesso in DLV.'),
 {'tipo': 'tabella', 'titolo': 'Database e base di conoscenza', 'msg': 'Una base di conoscenza **ricava fatti che nessuno ha scritto**', 'righe': [
   ['', 'Database', 'Base di conoscenza'],
   ['Che cosa contiene', 'dati (nomi, voti, date)', 'fatti **e regole**'],
   ['Che cosa sa fare', 'restituire ciò che contiene', '**ricavare fatti nuovi**'],
   ['Se l’informazione non c’è', '«nessun risultato»', 'prova a ricavarla dalle regole']]},
 c.ERR(0),
 definizione('Le clausole di Horn', 'Una **clausola** è una **disgiunzione** di formule atomiche e di negazioni di formule atomiche. Una clausola è **di Horn** se contiene **al più una** formula **non negata**.',
   [['history', '(s ∧ b) → l è diventata ¬s ∨ ¬b ∨ l nel capitolo 3'], ['circle-check', 'Una sola formula non negata: la conclusione']],
   parafrasi='Ogni regola con le condizioni unite da AND e una sola conclusione, senza OR, è una clausola di Horn (Alfred Horn, 1951).'),
 anatomia('Anatomia di una regola', 'Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z)', [
   ['Nonno(X, Z)', 'Testa', 'la conclusione, una sola'],
   ['←', 'Se', 'si legge al contrario: «testa se corpo»'],
   ['Genitore(X, Y) ∧ Genitore(Y, Z)', 'Corpo', 'le condizioni, in AND']],
   msg='È la forma che useremo in DLV'),
 casi('Di Horn o no?', [
   caso('si', 'Di Horn', titolo='Luce ← Sera ∧ Buio', testo='una regola'),
   caso('si', 'Di Horn', titolo='Genitore(mario, luigi)', testo='un fatto: testa senza corpo'),
   caso('no', 'Non di Horn', titolo='Cane(X) ∨ Gatto(X) ← AnimaleDomestico(X)', testo='due conclusioni in OR: il sistema dovrebbe seguire due strade')],
   riga='Anche le domande sono di Horn (corpo senza testa). Con le clausole di Horn il ragionamento è veloce e non deve mai «provare i casi».'),
 definizione('La risoluzione', 'La **risoluzione** è una regola di inferenza che, da due clausole in cui compaiono una formula e la sua negazione, ricava la clausola formata da **tutte le altre** formule delle due.',
   [['scissors', 'Le due formule opposte si cancellano'], ['cpu', 'J. A. Robinson, 1965; la usa anche Prolog']],
   parafrasi='È spesso l’unica regola di inferenza dei programmi che dimostrano teoremi in automatico.'),
 dict(c.SC('F8.2.3', 'La risoluzione'), msg='«Piove o nevica; non nevica o fa freddo; quindi piove o fa freddo»'),

 # ------------------------------------------------ 8.3 · domanda: come organizziamo la conoscenza?
 c.SEZ('8.3', 'Oltre a fatti e regole: come organizziamo noi la conoscenza?', 'network'),
 definizione('Rete semantica ed ereditarietà', 'Una **rete semantica** è un **grafo orientato** in cui i nodi rappresentano **concetti** e gli archi, con un’etichetta, **relazioni** tra concetti. L’**ereditarietà** è l’inferenza per cui un concetto **acquisisce le proprietà** dei concetti più generali a cui è collegato da archi «è un».',
   [['arrow-up', '«è un» (*is-a*): il canarino è un uccello'], ['paperclip', '«ha» (*has-a*): l’uccello ha le ali'], ['repeat', 'Funziona perché «è un» è transitiva (capitolo 5)']],
   parafrasi='Un concetto ha le proprietà di quelli più generali senza che nessuno debba scriverle.'),
 c.DOM(0, risposta=''),
 c.AN('F8.3.1', 'La rete che eredita'),
 casi('Frame e ontologie', [
   caso('si', 'Frame (Minsky, 1974)', icona='square-pen', testo='struttura che rappresenta un **tipo di oggetto** con **attributi** (*slot*) e **valori predefiniti**: «uccello» → ali: 2, copertura: piume, vola: sì'),
   caso('si', 'Ontologia', icona='book-marked', testo='**descrizione formale e condivisa** dei concetti di un campo: **classi**, **relazioni**, **istanze**, **assiomi**')],
   riga='Il canarino eredita tutte le caselle del frame «uccello»; per il pinguino bisogna correggere «vola», come nel capitolo 7.'),
 {'tipo': 'foto', 'titolo': 'I grafi della conoscenza', 'msg': '**Knowledge Graph** di Google (2012), **Wikidata**: oltre cento milioni di voci collegate. È l’idea del **Web semantico**', 'foto': [c.FO('F8.3.2', 'Una voce di Wikidata')]},

 # ------------------------------------------------ 8.4 · domanda: chi usa fatti e regole, e come?
 c.SEZ('8.4', 'Fatti e regole, da soli, non ragionano: chi li usa, e come?', 'cog'),
 definizione('Il motore inferenziale', 'Un **motore inferenziale** è il componente di un sistema a regole che **applica le regole di inferenza** ai fatti e alle regole della base di conoscenza, **qualunque ne sia il contenuto**, per ricavare fatti nuovi o rispondere a domande.',
   [['arrow-right', 'Partendo dai fatti'], ['undo-2', 'Partendo dalla domanda']],
   parafrasi='Sa applicare regole, ma non sa niente di famiglie, case o malattie.'),
 definizione('Il *forward chaining*', 'Il ***forward chaining*** (ragionamento in avanti) è la strategia di inferenza **guidata dai dati**: si parte dai fatti, si applicano tutte le regole che possono scattare, si aggiungono le conclusioni e **si ripete finché un giro non aggiunge più niente**.',
   [['house', 'Il ragionamento a catena della casa smart'], ['variable', 'Con le variabili: la regola scatta per ogni combinazione di fatti']],
   parafrasi='Si ricava tutto ciò che si può, giro dopo giro.'),
 c.AN('F8.4.1', 'Tutti i nonni della famiglia'),
 flusso('Il ciclo riconoscimento-azione', [
   nd('Riconoscimento', 'quali regole possono scattare?', 'search', righe=['*matching*: i fatti contro le condizioni']),
   nd('Scelta', 'se sono più di una e in contrasto', 'split', righe=['la **priorità**', 'la regola **più specifica**', 'il **fatto più recente**']),
   nd('Esecuzione', 'la conclusione è un fatto nuovo: si ricomincia', 'refresh-cw', tono='fine')],
   frecce=['più di una?', 'scatta'], msg='Dentro un sistema a regole il ragionamento in avanti è un ciclo'),
 c.DOM(1),
 c.ERR(1),
 c.DOM(2),
 definizione('Il *backward chaining*', 'Il ***backward chaining*** (ragionamento all’indietro) è la strategia di inferenza **guidata dall’obiettivo**: si parte da una domanda, si cerca una regola con quella conclusione, e **le sue condizioni diventano sotto-obiettivi**. Il ***backtracking*** è il **ritorno all’ultima scelta fatta** per provare l’alternativa successiva.',
   [['target', 'Si controlla solo ciò che serve'], ['undo-2', 'Se una strada fallisce, se ne prova un’altra']],
   parafrasi='Invece di ricavare tutto ciò che si può, si cerca soltanto la risposta alla domanda.'),
 c.AN('F8.4.3', 'Mario è nonno di Carla?'),
 {'tipo': 'tabella', 'titolo': 'Quale strategia?', 'righe': [
   ['', '*Forward chaining*', '*Backward chaining*'],
   ['Parte da', 'i fatti', 'una domanda'],
   ['Arriva a', 'tutte le conclusioni possibili', 'la risposta a quella domanda'],
   ['Conviene quando', 'i fatti cambiano e bisogna reagire', 'c’è una domanda precisa da verificare'],
   ['Esempi', 'casa smart, allarmi, monitoraggio', 'diagnosi, «Mario è nonno di Carla?»']]},
 dict(c.SC('F8.4.4', 'Un motore, tante basi di conoscenza'), msg='**La conoscenza (la logica) e il modo di usarla (il controllo) sono separati**',
      riga='Robert Kowalski, uno dei creatori di Prolog, 1979: «Algoritmo = Logica + Controllo».'),

 # ------------------------------------------------ 8.5 · domanda: un programma può fare il medico?
 c.SEZ('8.5', 'Un medico fa domande, scarta ipotesi e alla fine fa una diagnosi: può farlo un programma?', 'stethoscope'),
 definizione('Il sistema esperto', 'Un **sistema esperto** è un **sistema a regole** che rappresenta la conoscenza di **specialisti** di un **campo ristretto** e la usa per risolvere i problemi di quel campo, **spiegando** come arriva alle sue conclusioni.',
   [['stethoscope', 'La diagnosi di una malattia'], ['wrench', 'La ricerca di un guasto'], ['settings', 'La configurazione di un prodotto']],
   parafrasi='Imita il ragionamento di uno specialista umano: il medico fa un *backward chaining*.'),
 dict(c.SC('F8.5.1', 'Com’è fatto un sistema esperto'), msg='Base di conoscenza, **memoria di lavoro** (i fatti del caso), motore, interfaccia e **modulo di spiegazione**'),
 dict(c.WG('scooter', 'Il meccanico dello scooter'), msg='Rispondi sì o no; «perché?» mostra la regola che sta verificando, «come?» la catena usata'),
 c.DOM(3),
 c.ERR(2),
 flusso('Dall’esperto alla regola', [
   nd('Il medico', '«di solito, se la febbre è alta e il batterio ha una certa forma, sospetto uno streptococco»', 'stethoscope'),
   nd('L’ingegnere della conoscenza', 'intervista, fa risolvere casi ad alta voce, controlla su casi nuovi', 'user-pen'),
   nd('La regola', 'SE febbre alta E batterio rotondo in catenelle ALLORA streptococco (certezza 0,7)', 'scroll-text', tono='fine')],
   msg='Le regole non si inventano: si ricavano dagli esperti, che spesso non sanno spiegare come decidono'),
 definizione('Il fattore di certezza', 'Un **fattore di certezza** è un **numero** associato a una regola che esprime **quanto l’esperto si fida** della sua conclusione: 1 vuol dire «sicuro», 0 «non so», i valori in mezzo «abbastanza sicuro».',
   [['percent', 'Il «di solito» dell’esperto dentro la regola'], ['minus', 'In MYCIN anche negativo, fino a −1: «probabilmente falso»']],
   parafrasi='Serve quando l’esperto non è sicuro: «di solito», «probabilmente».'),
 gettoni('MYCIN', [], [
   ['building-2', 'Stanford, primi anni ’70', 'riconosce i batteri delle infezioni del sangue e sceglie l’antibiotico'],
   ['list', 'Circa 600 regole', 'ognuna con il suo fattore di certezza; sa spiegare il suo ragionamento'],
   ['circle-help', 'Mai usato negli ospedali', 'bravo come gli specialisti, ma chi sarebbe stato responsabile di un suo errore?']],
   foto=c.FO('F8.5.4', 'MYCIN'), msg='Il sistema esperto più famoso'),
 c.ERR(3),

 # ------------------------------------------------ 8.6 · domanda: in che ordine si cerca?
 c.SEZ('8.6', 'Le chiavi di casa: si cerca stanza per stanza, o prima un’occhiata a tutte le stanze?', 'git-fork'),
 definizione('In profondità e in ampiezza', 'La **ricerca in profondità** e la **ricerca in ampiezza** sono due ordini di visita di un albero di tentativi: in profondità si segue **un ramo fino in fondo** prima di provare il successivo; in ampiezza si visitano **tutti i nodi di un livello** prima di scendere.',
   [['zap', 'Profondità: veloce, poca memoria, ma può perdersi'], ['layers', 'Ampiezza: trova la soluzione più vicina, ma ricorda molte strade']],
   parafrasi='Il motore le usa quando i tentativi possibili sono tanti, come nel *backtracking*.'),
 dict(c.SC('F8.6.1', 'Cercare le chiavi'), msg='Lo stesso albero, due ordini di visita'),
 definizione('Spazio degli stati e funzione di valutazione', 'Lo **spazio degli stati** di un problema è l’**insieme degli stati** raggiungibili da quello iniziale, collegati dalle **mosse** possibili. Una **funzione di valutazione** assegna a ogni stato un **numero** che stima quanto è **favorevole** per chi deve muovere.',
   [['gamepad-2', 'In un gioco: posizioni e mosse, l’albero delle mosse'], ['star', 'La funzione la scrivono esperti del gioco']],
   parafrasi='Per scegliere una mossa il computer esplora l’albero, in profondità, e dà un punteggio alle posizioni che trova.'),
 c.AN('F8.6.2', 'L’albero del tris'),
 definizione('Il minimax', 'Il **minimax** è la strategia di scelta della mossa in cui si suppone che chi muove scelga sempre la mossa con il punteggio **massimo** e l’avversario quella con il punteggio **minimo**.',
   [['arrow-up', 'I punteggi risalgono, livello per livello, dalle foglie alla radice']],
   parafrasi='È il passo 3 dell’albero del tris: la mossa migliore anche se l’avversario risponde nel modo migliore.'),
 gettoni('Deep Blue batte Kasparov', [], [
   ['calendar', '1997', 'un supercomputer dell’IBM batte il campione del mondo di scacchi, Garry Kasparov'],
   ['gauge', '200 milioni di posizioni al secondo', 'valutate con una funzione messa a punto con grandi maestri']],
   foto=c.FO('F8.6.3', 'Deep Blue'), msg='Esplorare l’albero e valutare le posizioni'),
 c.DOM(4),

 # ------------------------------------------------ 8.7 · domanda: regole scritte o esempi?
 c.SEZ('8.7', 'Regole scritte da una persona, o esempi da cui la macchina impara da sola?', 'scale'),
 definizione('L’IA connessionista', 'L’**IA connessionista** è l’approccio all’intelligenza artificiale in cui la conoscenza **non è scritta** come regole, ma **appresa da esempi** da una **rete neurale artificiale**: tante unità semplici collegate da connessioni con **pesi numerici**, regolati durante l’addestramento.',
   [['image', 'Riconoscitori di immagini'], ['languages', 'Traduttori automatici'], ['message-circle', 'Chatbot']],
   parafrasi='Invece di scrivere le regole, si mostrano alla macchina moltissimi esempi e la si lascia «imparare» da sola.'),
 c.DOM(5, risposta=''),
 c.AN('F8.7.1', 'Due filtri antispam'),
 {'tipo': 'tabella', 'titolo': 'Due modi di fare IA', 'righe': [
   ['', 'IA simbolica', 'IA connessionista'],
   ['Da dove viene la conoscenza', 'la scrivono le persone', 'da moltissimi esempi'],
   ['Quanti dati servono', 'pochi', 'moltissimi'],
   ['Sa spiegare le sue decisioni?', 'sì: mostra le regole', 'di solito no: «scatola nera»'],
   ['Casi nuovi, imprevisti', 'si blocca o sbaglia', 'spesso se la cava'],
   ['Può sbagliare?', 'solo con regole o fatti sbagliati', 'sì, anche in modi imprevedibili'],
   ['Esempi', 'sistemi esperti, DLV, antifrode', 'immagini, traduttori, chatbot']]},
 dict(c.SC('F8.7.2', 'Scatola trasparente e scatola nera'), msg='In un sistema a regole **si segue passo per passo il ragionamento** che ha portato alla decisione'),
 casi('I pregi delle regole', [
   caso('si', 'Precisione', icona='target', testo='regole e fatti giusti → conclusioni **sicuramente giuste**'),
   caso('si', 'Pochi dati', icona='database', testo='basta la conoscenza degli esperti'),
   caso('si', 'Certificazione', icona='badge-check', testo='si controlla regola per regola: aviazione, ferrovie, diritto, banche')],
   riga='L’*AI Act* europeo (2024): i sistemi ad alto rischio (prestiti, assunzioni, ammissioni a scuola) devono essere trasparenti e sotto il controllo di una persona.'),
 c.ERR(4),
 {'tipo': 'tabella', 'titolo': 'I limiti delle regole', 'righe': [
   ['Limite', 'Che cosa vuol dire', 'Esempio'],
   ['**rigidità**', 'funzionano solo nei casi previsti', '«H4i v1nt0»'],
   ['**collo di bottiglia**', 'scrivere le regole è lento e costoso', 'l’ingegnere della conoscenza di MYCIN'],
   ['**niente apprendimento**', 'non migliorano con l’esperienza', 'sbaglia sempre allo stesso modo'],
   ['**esplosione combinatoria**', 'troppe combinazioni da provare', 'l’albero degli scacchi'],
   ['**buon senso**', 'le cose «ovvie» sono troppe per scriverle', 'l’acqua bagna']]},
 dict(c.SC('F8.7.3', 'Il collo di bottiglia della conoscenza'), msg='Gli esperti spesso non sanno spiegare come ragionano'),
 {'tipo': 'tabella', 'titolo': 'Il paradosso di Moravec', 'msg': 'Hans Moravec, 1988: **ciò che per noi è difficile per un computer è facile, e viceversa**', 'righe': [
   ['Per noi difficile, per il computer facile', 'Per noi facile, per il computer difficile'],
   ['giocare a scacchi da campione', 'riconoscere la faccia di un amico'],
   ['fare calcoli enormi', 'camminare su un terreno accidentato'],
   ['dimostrare un teorema di logica', 'piegare una maglietta'],
   ['ricordare milioni di dati', 'capire una battuta']],
   'riga': 'Le abilità «facili» le abbiamo imparate in milioni di anni di evoluzione e le usiamo senza sapere come.'},
 c.DOM(6),
 {'tipo': 'linea', 'titolo': 'Gli inverni dell’IA', 'occhiello': 'Nella storia', 'punti': [
   ['Metà anni ’70', 'il primo inverno: le promesse non mantenute fanno crollare fiducia e finanziamenti'],
   ['1982', 'il Giappone avvia la **Quinta generazione**: computer basati su Prolog e regole (fino al 1992)'],
   ['1984', 'Douglas Lenat inizia **Cyc**: tutto il buon senso scritto a mano; dopo decenni il traguardo è ancora lontano'],
   ['Fine anni ’80', 'il secondo inverno, dopo la stagione dei sistemi esperti']]},
]

BREVE = {'8.1': 'La nascita dell’IA simbolica', '8.2': 'Fatti e regole', '8.3': 'Reti, frame, ontologie', '8.4': 'Il motore inferenziale',
         '8.5': 'I sistemi esperti', '8.6': 'Cercare', '8.7': 'Pregi e limiti delle regole'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
