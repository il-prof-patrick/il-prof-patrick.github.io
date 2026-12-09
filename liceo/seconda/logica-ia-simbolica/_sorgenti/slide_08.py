# Slide di Presenta in aula · Capitolo 8 · La logica dentro la macchina: i sistemi a regole
# 03/12/2026: rifatte da capo con il capitolo, in stile «tema» come i cap. 3–7 (references/linguaggio-visivo.md della skill 2):
# fondo a quadretti, titoli nel carattere dei libri di matematica, foto del concetto nel medaglione delle sezioni
# (albero genealogico, ingranaggi, bilancia, canarino); in copertina il JOHNNIAC, il computer del Logic Theorist.
# 09/12/2026: tolti database e backtracking, limiti in gettoni, Moravec con lo schema, confronto in fondo al 8.3,
# animazioni nuove della Monna Lisa, del frame e dell'ontologia; Wikidata con la Gioconda.
# 10/12/2026: via la mappa iniziale, lo schema logica/controllo, meccanico, frame e conflitti tra regole; backward anche con Antonio; rete semantica e ontologia
# a confronto; Wikidata e Google affiancati; nel confronto simbolica/connessionista la riga di Moravec.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic, celle con l'iniziale
# maiuscola; stesso ordine della pagina (apertura con i tre passi, poi 8.1–8.4). Contenuto = testi/cap-08.md.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(8)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')


# foto delle slide: copie in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def FS(nome, pagina, alt):
    return F('local:assets/foto-slide/cap-08-%s.jpg|https://commons.wikimedia.org/wiki/File:%s' % (nome, pagina.replace(' ', '_')), '', alt)


def sez(num, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=FS(nome, pagina, alt))


# la copertina del libro di Simon (1965), come nel riquadro «Nella storia» della pagina: in un quadrato scuro, perché il medaglione è tondo e la taglierebbe
# la copertina del libro su MYCIN (Shortliffe, 1976), stesso trattamento: copia locale in un quadrato scuro
MYCIN = F('local:assets/foto-slide/cap-08-mycin.jpg|https://www.amazon.it/Computer-Based-Medical-Consultations-Artificial-intelligence-eb',
          'MYCIN', 'Copertina di Computer-Based Medical Consultations: MYCIN di Edward Shortliffe')
SIMON = F('local:assets/foto-slide/cap-08-simon.jpg|https://archive.org/details/shapeofautomatio00simo',
          'Herbert Simon, 1965', 'Copertina di The Shape of Automation for Men and Management di Herbert Simon')

S = [
 c.COP('Come una macchina ragiona con la logica'),

 # ------------------------------------------------ 8.1 · fatti e regole
 sez('8.1', 'Come si scrive, con i simboli, ciò che una macchina sa?', 'albero',
     'George Jamesone - The Campbell of Glenorchy Family Tree - PG 2167 - National Galleries of Scotland.jpg', 'Un albero genealogico dipinto nel Seicento'),
 gettoni('Pensare è manipolare simboli', [], [
   ['1956', 'Il *Logic Theorist*', 'Newell, Simon e Shaw: un programma che **dimostrava teoremi di logica** applicando regole di inferenza'],
   ['shapes', 'L’ipotesi del sistema fisico di simboli', 'conservare simboli e trasformarli secondo regole: i mezzi **necessari e sufficienti** per un’azione intelligente'],
   ['quote', 'Nel 1965 Herbert Simon scriveva', '«entro vent’anni le macchine saranno capaci di fare qualunque lavoro possa fare un uomo»']],
   foto=SIMON, occhiello='Nella storia'),
 c.SC('F8.2.1', 'La famiglia in fatti e regole'),
 definizione('Fatto e regola', 'Un **fatto** è un **predicato con i suoi argomenti, senza variabili**: i suoi argomenti sono tutti costanti.\n\n'
   'Una **regola** (o **regola di produzione**) è un’**implicazione** che ha come antecedente una **congiunzione di predicati**, le condizioni, e come conseguente **un solo predicato**, la conclusione; le sue variabili valgono implicitamente **«per ogni»**.',
   [['users', 'Fatto: Genitore(mario, luigi)']]),
 c.SC('F8.2.2', 'Testa se corpo'),

 # ------------------------------------------------ 8.2 · il motore inferenziale
 sez('8.2', 'Chi usa fatti e regole per ragionare?', 'ingranaggi', 'Clock Guts - Gears.jpg', 'Gli ingranaggi di un orologio'),
 definizione('Motore inferenziale', 'Un **motore inferenziale** è il componente di un sistema a regole che **applica le regole di inferenza** ai fatti e alle regole della base di conoscenza, **qualunque ne sia il contenuto**, per ricavare fatti nuovi o rispondere a domande.',
   [['cog', 'Sa applicare regole, ma non sa niente di famiglie, case o malattie'], ['arrow-right-left', 'Parte dai fatti o parte dalla domanda']]),
 gettoni('La logica diventa un programma', [], [
   ['variable', 'Istanziazione universale', 'mette delle **costanti** al posto delle variabili di una regola (capitolo 6)'],
   ['link', '*Modus ponens*', 'se tutte le condizioni sono tra i fatti, ne **ricava la conclusione** (capitolo 4)']]),
 definizione('*Forward chaining*', 'Il ***forward chaining*** (ragionamento in avanti) è la strategia di inferenza **guidata dai dati**: si parte dai fatti, si applicano tutte le regole che possono scattare, si aggiungono le conclusioni e **si ripete finché un giro non aggiunge più niente**.',
   [['house', 'Il ragionamento a catena della casa smart, ora con le variabili'], ['repeat', 'Una regola scatta per ogni combinazione di fatti che la soddisfa'],
    ['plus', 'I fatti ricavati si aggiungono: al giro dopo fanno scattare altre regole']]),
 c.AN('F8.4.1', 'La casa che ragiona a catena'),
 c.ERR(0),
 c.DOM(0),
 definizione('*Backward chaining*', 'Il ***backward chaining*** (ragionamento all’indietro) è la strategia di inferenza **guidata dall’obiettivo**: si parte da una domanda, si cerca una regola che abbia quella conclusione, e **le sue condizioni diventano sotto-obiettivi**, da cercare tra i fatti o da trattare a loro volta come domande per altre regole.',
   [['search-check', 'Si controlla soltanto ciò che serve per rispondere'], ['git-fork', 'Un sotto-obiettivo che non è un fatto diventa una domanda per un’altra regola'],
    ['circle-x', 'Se un sotto-obiettivo non si dimostra, la risposta è «no»']]),
 c.AN('F8.4.3', 'Bisogna avvisare Sara? E Antonio?'),
 {'tipo': 'tabella', 'titolo': 'In avanti o all’indietro?', 'righe': [
   ['', '*Forward chaining*', '*Backward chaining*'],
   ['Parte da', 'I fatti', 'Una domanda'],
   ['Arriva a', 'Tutte le conclusioni possibili', 'La risposta a quella domanda'],
   ['Conviene quando', 'I fatti cambiano e bisogna reagire', 'C’è una domanda precisa da verificare'],
   ['Esempi', 'Casa smart, sistemi di allarme, monitoraggio', 'Diagnosi («è influenza?»), «bisogna avvisare Sara?»']]},

 # ------------------------------------------------ 8.3 · pregi e limiti delle regole
 sez('8.3', 'Che cosa sanno fare le regole, e che cosa no?', 'bilancia', 'Balance scale MET DP318014.jpg', 'Una bilancia a due piatti'),
 definizione('IA connessionista', 'L’**IA connessionista** è l’approccio all’intelligenza artificiale in cui la conoscenza **non è scritta** come regole, ma **appresa da esempi** da una **rete neurale artificiale**: tante unità semplici collegate da connessioni con **pesi numerici**, che si regolano durante l’addestramento.',
   [['images', 'Riconoscitori di immagini, traduttori automatici, chatbot']]),
 c.DOM(1),
 c.AN('F8.7.1', 'Due filtri antispam'),
 gettoni('I pregi delle regole', [], [
   ['eye', 'Una scatola trasparente', 'si segue **passo per passo** il ragionamento e si vede quale regola è scattata'],
   ['circle-check', 'Precisione', 'se le regole e i fatti sono giusti, le conclusioni sono **sicuramente giuste**'],
   ['database', 'Pochi dati', 'non servono milioni di esempi: basta la conoscenza degli esperti'],
   ['shield-check', 'Certificazione', 'si controlla regola per regola: aviazione, ferrovie, diritto, banche']]),
 gettoni('Lo chiede anche la legge', [], [
   ['landmark', '*AI Act* (2024)', 'i sistemi **ad alto rischio** (un prestito, un’assunzione, l’ammissione a una scuola) devono essere **trasparenti** e **sotto il controllo di una persona**'],
   ['user-check', 'Chi subisce una decisione', 'deve poter capire come è stata presa']]),
 c.ERR(1),
 gettoni('I limiti delle regole', [], [
   ['lock', 'Rigidità', 'funziona solo nei **casi previsti** da chi ha scritto le regole: «H4i v1nt0» passa il filtro'],
   ['hourglass', 'Collo di bottiglia', 'scrivere le regole è **lento e costoso**: l’**ingegnere della conoscenza** le ricava dagli esperti, che spesso non sanno spiegare come ragionano'],
   ['ban', 'Niente apprendimento', '**non migliora con l’esperienza**: una regola sbagliata sbaglia sempre allo stesso modo'],
   ['glass-water', 'Buon senso', 'le cose «ovvie» sono tantissime (l’acqua bagna) e nessuno riesce a scriverle tutte']]),
 c.DOM(2),
 definizione('Il paradosso di Moravec', '**Ciò che per noi è difficile, per un computer è facile, e ciò che per noi è facile, per un computer è difficilissimo.**',
   [['quote', 'Hans Moravec (1988): è facile far giocare un computer a dama come un adulto, difficile dargli le capacità di un bambino di un anno nel vedere e nel muoversi']]),
 c.SC('F8.7.4', 'Facile per noi, difficile per un computer'),
 gettoni('Un limite in più per le regole', [], [
   ['footprints', 'Vedere e muoversi', 'li abbiamo affinati in **centinaia di milioni di anni**: li facciamo senza sapere come, e nessuno li sa scrivere in regole'],
   ['sigma', 'Ragionare con i simboli', 'è una conquista **recente**: lo facciamo un passo alla volta, e per questo sappiamo descriverlo'],
   ['images', 'Riconoscere immagini e voci', 'è arrivato con l’**IA connessionista**, che impara dagli esempi; muoversi come un bambino resta difficile anche per lei']]),
 {'tipo': 'tabella', 'titolo': 'Simbolica e connessionista a confronto', 'righe': [
   ['', 'IA simbolica', 'IA connessionista'],
   ['La conoscenza', 'La scrivono le persone', 'La ricava dagli esempi'],
   ['Dati', 'Pochi', 'Moltissimi'],
   ['Sa spiegarsi?', 'Sì: mostra le regole', 'Di solito no: scatola nera'],
   ['Casi imprevisti', 'Si blocca o sbaglia', 'Spesso se la cava'],
   ['Vedere, muoversi (Moravec)', 'Difficilissimo', 'Immagini e voci sì, muoversi ancora no'],
   ['Sbaglia?', 'Solo con regole o fatti sbagliati', 'Sì, in modi difficili da prevedere'],
   ['Esempi', 'Sistemi esperti, DLV, antifrode', 'Immagini, traduttori, chatbot']]},
 gettoni('I sistemi esperti', [], [
   ['briefcase', 'Anni ’70 e ’80', 'regole ricavate dagli **specialisti** di un campo ristretto; sanno **spiegare** come arrivano alle conclusioni'],
   ['stethoscope', 'MYCIN (Stanford)', 'infezioni del sangue e scelta dell’antibiotico: circa **600 regole**, ciascuna con un **fattore di certezza**'],
   ['scale', 'Bravo quanto gli specialisti', 'ma mai usato negli ospedali: chi sarebbe stato responsabile di un suo errore?']],
   foto=MYCIN, occhiello='Nella storia'),
 gettoni('Gli inverni dell’IA', [], [
   ['snowflake', 'Metà anni ’70 e fine anni ’80', 'le promesse non mantenute fanno crollare la fiducia e i finanziamenti'],
   ['briefcase', 'Il secondo inverno', 'arriva proprio dopo la stagione dei sistemi esperti'],
   ['book', 'Cyc (1984)', 'Douglas Lenat prova a scrivere a mano **tutto il buon senso**: dopo milioni di regole il traguardo è ancora lontano']],
   occhiello='Nella storia'),

 # ------------------------------------------------ 8.4 · altri modi di rappresentare la conoscenza
 sez('8.4', 'In quali altri modi si può organizzare la conoscenza?', 'canarino',
     'Serinus canaria -Parque Rural del Nublo, Gran Canaria, Spain -male-8a.jpg', 'Un canarino giallo su una roccia'),
 definizione('Rete semantica ed ereditarietà', 'Una **rete semantica** è un **grafo orientato** in cui i nodi rappresentano **concetti** e gli archi, ciascuno con un’etichetta, rappresentano **relazioni** tra concetti.\n\n'
   'L’**ereditarietà** è l’inferenza per cui un concetto **acquisisce le proprietà** dei concetti più generali a cui è collegato da archi «è un».',
   [['arrow-up', '«è un»: il canarino è un uccello'], ['plus', '«ha»: l’uccello ha le ali'], ['repeat', 'Funziona perché «è un» è transitiva (capitolo 9)']]),
 c.DOM(3),
 c.AN('F8.3.1', 'La rete che eredita'),
 c.AN('F8.3.3', 'La rete che risponde'),
 definizione('Ontologia', 'Un’**ontologia** è una **descrizione formale e condivisa** dei concetti di un campo: le **classi** e le **sottoclassi**, le **relazioni** tra classi, le **istanze** e gli **assiomi**, cioè le regole sempre vere.',
   [['shapes', 'Classi: malattia, sintomo'], ['user', 'Istanze: Mario Rossi'],
    ['link', 'Relazioni: ha come sintomo'], ['shield-check', 'Assiomi: regole sempre vere']]),
 c.AN('F8.3.5', 'Un’ontologia della medicina'),
 {'tipo': 'tabella', 'titolo': 'Rete semantica e ontologia', 'righe': [
   ['', 'Rete semantica', 'Ontologia'],
   ['Che cos’è', 'Un disegno di concetti e relazioni', 'Il vocabolario formale di un campo'],
   ['Classi e istanze', 'Non distinte: tutto è un nodo', 'Distinte: Paziente è una classe, Mario Rossi un’istanza'],
   ['Relazioni', 'Qualunque etichetta, tra qualunque coppia di nodi', 'Stabilite prima, con le classi che possono collegare'],
   ['Controlli', 'Nessuno', 'Gli assiomi segnalano le contraddizioni'],
   ['Chi la usa', 'Di solito chi l’ha disegnata', 'Tanti programmi, con lo stesso significato']]},
 gettoni('I grafi della conoscenza', [], [
   ['search', 'Il *Knowledge Graph* di Google (2012)', 'il riquadro con data di nascita, opere e parenti di una persona famosa'],
   ['globe', 'Wikidata', 'più di cento milioni di voci: la Gioconda è collegata a Leonardo da Vinci da «creatore» e a Parigi'],
   ['layers', 'Rete semantica + ontologia', 'i dati sono una rete gigante; le etichette vengono da un’ontologia (Wikidata, schema.org)'],
   ['network', 'Il Web semantico', 'dati sul web scritti perché anche le macchine possano ragionarci sopra']]),
 {'tipo': 'foto', 'titolo': 'La Gioconda su Wikidata e su Google', 'foto': [c.FO('F8.3.2', 'Wikidata'), c.FO('F8.3.6', 'Google')]},   # schermata: da leggere, non nel tondo
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'8.1': 'Fatti e regole', '8.2': 'Il motore inferenziale', '8.3': 'Pregi e limiti', '8.4': 'Altri modi di rappresentare'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
