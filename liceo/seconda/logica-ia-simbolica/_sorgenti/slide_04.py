# Slide di Presenta in aula · Capitolo 4 · Implicazione e ragionamenti
# Rifatte il 07/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1–3: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
# Le tavole del modus ponens e del controesempio sono il tipo «tavola» del motore (al posto degli schemi della pagina).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(4)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].update({'F4.3.1', 'F4.5.1'})     # le due tavole della pagina sono le slide «tavola» qui sotto

PQ = ['p', 'q', 'p → q']
IMP = [['F', 'F', 'V'], ['F', 'V', 'V'], ['V', 'F', 'F'], ['V', 'V', 'V']]

S = [
 c.COP('Ragionamenti validi e ragionamenti che ingannano'),

 # ------------------------------------------------ 4.1 · domanda: che cosa basta e che cosa serve?
 c.SEZ('4.1', '«Se hai almeno 18 anni, puoi giustificarti da solo»: che cosa basta, e che cosa serve?', 'key-round'),
 definizione('Condizione sufficiente e condizione necessaria', 'In un’implicazione vera p → q, l’antecedente p è **condizione sufficiente** per q: la verità di p **garantisce** quella di q. Il conseguente q è **condizione necessaria** per p: se q è falsa, **p non può essere vera**.',
   [['circle-check', 'Sufficiente: **basta**. Se c’è p, c’è anche q'], ['lock', 'Necessaria: **serve**. Senza q niente p, ma q da sola non basta']],
   parafrasi='Roma → Italia: Roma è sufficiente per l’Italia, l’Italia è necessaria per Roma.',
   msg='Il regolamento della scuola è pieno di implicazioni: per leggerle bene servono due parole'),
 dict(c.SC('F4.1.1', 'Roma e l’Italia'), msg='Essere a Roma **basta** per essere in Italia; essere in Italia **serve** per essere a Roma'),
 casi('Necessaria e sufficiente insieme', [
   caso('si', 'Basta', titolo='divisibile per 2 → pari', testo='ogni numero divisibile per 2 è pari'),
   caso('si', 'Serve', titolo='pari → divisibile per 2', testo='ogni numero pari è divisibile per 2')],
   msg='Vale l’implicazione nei due sensi: è la **doppia implicazione** del capitolo 2, «se e solo se»',
   riga='«Un numero è pari **se e solo se** è divisibile per 2»: essere divisibile per 2 basta e serve.'),
 c.DOM(0),
 c.ERR(0),

 # ------------------------------------------------ 4.2 · domanda: le frasi che somigliano a un'implicazione dicono la stessa cosa?
 c.SEZ('4.2', 'Da «se è un gatto, ha quattro zampe» si costruiscono altre tre frasi: dicono la stessa cosa?', 'shuffle'),
 definizione('Inversa, contraria, contronominale', 'Data un’implicazione p → q, si chiamano **inversa** l’implicazione **q → p**, **contraria** l’implicazione **¬p → ¬q** e **contronominale** l’implicazione **¬q → ¬p**.',
   [['arrow-left-right', 'Inversa: scambia antecedente e conseguente'], ['circle-slash', 'Contraria: li nega'], ['repeat', 'Contronominale: li scambia e li nega']],
   parafrasi='Tre modi di rimescolare le stesse due parti: si somigliano tanto da sembrare la stessa frase, ma non lo sono.'),
 dict(c.SC('F4.2.1', 'Il quadrato delle quattro frasi'), msg='**Solo la contronominale è equivalente** all’originale: ha la stessa colonna nella tavola'),
 c.DOM(1),

 # ------------------------------------------------ 4.3 · domanda: come si controlla una volta per tutte che uno schema è valido?
 c.SEZ('4.3', 'Come si controlla, una volta per tutte, che uno schema di ragionamento è valido?', 'stamp'),
 definizione('La conseguenza logica', 'Una formula C è **conseguenza logica** di alcune formule, le premesse, se **in ogni riga** della tavola di verità in cui **le premesse sono tutte vere** è vera anche C.',
   [['table', 'Si guardano solo le righe con le premesse vere'], ['circle-check', 'In nessuna la conclusione è falsa: il ragionamento è valido']],
   parafrasi='È la validità del capitolo 1, controllata con la tavola.'),
 tavola('Il *modus ponens* con la tavola', PQ, IMP, chiave=[3],
   esempi=[nd('Premesse p → q e p', 'vere tutte e due in **una sola riga**', 'list'),
           nd('Conclusione q', 'in quella riga è **vera**', 'circle-check', tono='si')],
   msg='Premesse p → q e p: in quali righe sono vere tutte e due?'),
 definizione('Le regole di inferenza', 'Una **regola di inferenza** è uno **schema di argomento** in cui la conclusione è **conseguenza logica** delle premesse **qualunque formula si metta al posto delle lettere**.',
   [['stamp', 'Gli «stampi» validi del capitolo 1'], ['cog', 'Gli strumenti del *motore inferenziale* (capitolo 8)']],
   parafrasi='Basta controllarle una volta con la tavola, e poi valgono per sempre, qualunque cosa ci sia al posto di p e di q.'),
 dict(c.SC('F4.3.2', 'Le regole come stampi'), msg='Premesse sopra, conclusione sotto; ∴ si legge «quindi»'),
 casi('Due regole già viste all’opera', [
   caso('si', '*Modus ponens*', titolo='p → q, p ∴ q', testo='è ciò che fa la **casa smart** quando una regola scatta'),
   caso('si', 'Sillogismo ipotetico', titolo='p → q, q → r ∴ p → r', testo='è il **ragionamento a catena** del capitolo 1: dalla sera alle luci accese')]),

 # ------------------------------------------------ 4.4 · domanda: c'è una strada più corta della tavola?
 c.SEZ('4.4', 'Con 10 variabili la tavola ha 1024 righe: c’è un’altra strada per arrivare alla conclusione?', 'link'),
 casi('Due strade per la stessa domanda', [
   caso('forse', 'La tavola', icona='table', testo='prova **tutti i casi**: sicura, ma le righe sono **2ⁿ**'),
   caso('si', 'La derivazione', icona='link', testo='applica le **regole di inferenza**, un passo alla volta')],
   msg='La conclusione segue dalle premesse?'),
 definizione('La derivazione', 'Una **derivazione** (o **dimostrazione**) di una conclusione da certe premesse è una **sequenza finita di formule** in cui ognuna è **una premessa** oppure è **ottenuta dalle precedenti con una regola di inferenza**, e l’ultima è la conclusione.',
   [['link', 'Una catena di passi, ciascuno giustificato da una regola'], ['graduation-cap', '«Dimostrazione» è la parola dei matematici']],
   parafrasi='È così che ragiona un motore inferenziale: non prova tutti i casi, applica regole.'),
 c.AN('F4.4.1', 'L’indagine del detective'),

 # ------------------------------------------------ 4.5 · domanda: e i ragionamenti che sembrano validi ma non lo sono?
 c.SEZ('4.5', 'Alcuni ragionamenti «suonano» giusti ma non lo sono: come si smascherano?', 'triangle-alert'),
 c.DOM(2, risposta=''),
 definizione('Le fallacie', 'Una **fallacia** è un **argomento non valido** che **ha l’apparenza di un argomento valido**. È **formale** se l’errore sta nella **forma**, **informale** se sta nel **contenuto**.',
   [['shapes', 'Formale: lo schema somiglia a una regola di inferenza, ma non è valido'], ['message-circle-warning', 'Informale: premesse false, che non c’entrano o che non bastano']],
   parafrasi='Una fallacia «suona» giusta, ed è per questo che inganna.'),
 {'tipo': 'tabella', 'titolo': 'Le fallacie formali', 'msg': 'La forma di una regola valida, ma «storta»', 'fissa': 1, 'righe': [
   ['Fallacia', 'Schema', 'Somiglia a', 'Esempio'],
   ['**affermazione del conseguente**', 'p → q, q ∴ p', 'il *modus ponens*, ma parte dal conseguente', '«Se piove la strada è bagnata; è bagnata; quindi piove»'],
   ['**negazione dell’antecedente**', 'p → q, ¬p ∴ ¬q', 'il *modus tollens*, ma nega l’antecedente', '«Se studi passi la verifica; non hai studiato; quindi non la passi»'],
   ['**affermazione di un disgiunto**', 'p ∨ q, p ∴ ¬q', 'il sillogismo disgiuntivo, ma legge l’OR come uno XOR', '«Serve la tessera o un documento; ho la tessera; quindi non ho un documento»']]},
 definizione('Il controesempio', 'Un **controesempio** a un argomento è un **caso** in cui **le premesse sono tutte vere** e **la conclusione è falsa**. Ne basta **uno** per dimostrare che l’argomento non è valido.',
   [['history', 'L’affermazione del conseguente è lo stampo non valido del capitolo 1 (Fido ha quattro zampe, quindi è un gatto): ora ha un nome']],
   parafrasi='Nella tavola un controesempio è una riga con le premesse vere e la conclusione falsa: se uno schema ne ha anche una sola, non è una regola di inferenza.'),
 tavola('La riga che smonta l’affermazione del conseguente', PQ, IMP, chiave=[1], tonoChiave='no',
   esempi=[nd('Premesse vere', 'p → q (vera a vuoto) e q', 'list', tono='si', riga='A parole: non piove, ma la strada è bagnata perché è passata la macchina che lava le strade.'),
           nd('Conclusione falsa', 'p', 'circle-x', tono='no')],
   msg='Premesse p → q e q, conclusione p'),
 {'tipo': 'tabella', 'titolo': 'Le fallacie informali', 'msg': 'La forma sembra a posto: a non reggere è il contenuto', 'righe': [
   ['Fallacia', 'Esempio', 'Perché non regge'],
   ['**falso dilemma**', '«O sei con me o sei contro di me»', 'come uno XOR con due sole possibilità, quando ce ne sono altre'],
   ['**generalizzazione affrettata**', '«Due ragazzi dell’altra classe copiano, quindi copiano tutti»', 'un’induzione fatta con pochissimi esempi'],
   ['***post hoc*** (falsa causa)', '«Da quando ho il braccialetto portafortuna prendo voti migliori»', 'scambia la correlazione per una causa']]},
 {'tipo': 'tabella', 'titolo': 'Le fallacie informali', 'msg': 'Anche un modello che impara dai dati trova **correlazioni, non cause**', 'righe': [
   ['Fallacia', 'Esempio', 'Perché non regge'],
   ['***ad hominem***', '«Cosa ne sai tu di matematica, che hai 5?»', 'attacca la persona invece dell’argomento'],
   ['**uomo di paglia**', '«Vuoi meno compiti? Allora vuoi che non si studi più niente»', 'deforma la tesi dell’altro per attaccarla meglio'],
   ['**appello alla maggioranza e all’autorità**', '«Lo fanno tutti», «l’ha detto un influencer»', 'che molti lo facciano, o che lo dica uno famoso, non lo rende vero']]},
 dict(c.WG('fallacie', 'Valido o fallacia?'), msg='Per ogni ragionamento: valido o fallacia? Poi il nome e il controesempio'),
 c.ERR(1),

 # ------------------------------------------------ 4.6 · domanda: perché il medico usa uno schema non valido?
 c.SEZ('4.6', 'Non tutti i ragionamenti sono deduzioni: il medico e il detective come ragionano?', 'split'),
 definizione('Deduzione, induzione, abduzione', 'Sono tre tipi di **inferenza**: nella **deduzione** la conclusione è **conseguenza logica** delle premesse; l’**induzione** ricava una **regola generale** da **casi osservati**; l’**abduzione** ricava, da una regola e da un fatto, l’**ipotesi che meglio lo spiega**.',
   [['circle-check', 'Deduzione: se le premesse sono vere, conclusione **certa**'], ['circle-help', 'Induzione e abduzione: conclusione solo **probabile**']],
   parafrasi='L’induzione va dai casi alla regola; l’abduzione cerca la spiegazione più probabile di ciò che si vede: è il ragionamento del medico e del detective.'),
 c.AN('F4.6.1', 'I fagioli di Peirce'),
 gettoni('Peirce e i fagioli', [], [
   ['split', 'Tre tipi di ragionamento', 'il primo a distinguerli con chiarezza'],
   ['newspaper', 'Un articolo del 1878', 'con proprio l’esempio del sacco di fagioli']],
   foto=c.FOBOX('4.6', 'Charles S. Peirce'), occhiello='Nella storia', msg='Charles S. Peirce (1839–1914), filosofo e logico americano'),
 c.AN('F4.6.2', 'Il tacchino induttivista'),
 gettoni('Da un pollo a un tacchino', [], [
   ['egg', 'Bertrand Russell, 1912', 'un pollo nutrito ogni giorno, finché il fattore gli tira il collo'],
   ['book-open', 'Alan Chalmers, 1976', 'il «tacchino induttivista» nel libro *Che cos’è questa scienza?*'],
   ['flask-conical', 'Il metodo scientifico', 'il libro spiega come funziona']],
   foto=c.FOBOX('4.6', 'Alan Chalmers', i=1), occhiello='Nella storia', msg='Il limite dell’induzione in una storia famosa'),
 {'tipo': 'tabella', 'titolo': 'I tre ragionamenti a confronto', 'righe': [
   ['', 'Deduzione', 'Induzione', 'Abduzione'],
   ['Parte da', 'una regola e un caso', 'tanti casi osservati', 'una regola e un fatto osservato'],
   ['Arriva a', 'un risultato', 'una regola generale', 'la spiegazione più probabile'],
   ['La conclusione è', '**certa**', '**probabile**', '**probabile**'],
   ['Esempio', '«Tutti gli abbonati entrano gratis; Anna è abbonata; quindi Anna entra gratis»', 'il tacchino', 'il medico: «febbre e mal di gola: probabilmente è influenza»'],
   ['Nell’IA', 'l’IA simbolica, che applica regole', 'l’apprendimento automatico, che ricava regole dagli esempi', 'i sistemi di diagnosi']]},
 casi('L’abduzione ha la forma di una fallacia', [
   caso('no', 'Non è valida', titolo='influenza → febbre, febbre ∴ influenza', testo='è un’**affermazione del conseguente**: la febbre può avere tante altre cause'),
   caso('forse', 'Ma è utile', icona='stethoscope', testo='**usata con prudenza**, sceglie l’ipotesi da verificare: medici e detective')]),
 c.DOM(3),
 c.ERR(2),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'4.1': 'Necessaria e sufficiente', '4.2': 'Inversa, contraria, contronominale', '4.3': 'Le regole di inferenza',
         '4.4': 'La derivazione', '4.5': 'Le fallacie', '4.6': 'Deduzione, induzione, abduzione'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
