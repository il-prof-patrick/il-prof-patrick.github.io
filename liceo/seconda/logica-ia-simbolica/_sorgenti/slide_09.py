# Slide di Presenta in aula · Capitolo 9 · DLV: costruire una base di conoscenza
# Fatte il 07/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1–8: contenuto = quello del sito.
# Il codice è colorato con evidenzia_dlv (rendi.py); il programma completo dello zoo resta solo nella pagina (45 righe).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
from rendi import evidenzia_dlv
configura(modulo='Logica e IA simbolica')
c = Capitolo(9)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F9.1.1')     # lo schema in una riga «Come si usa DLV» è il flusso qui sotto


def cod(titolo, righe, note=None, msg=None):
    d = {'tipo': 'codice', 'titolo': titolo, 'html': evidenzia_dlv('\n'.join(righe))}
    if note: d['note'] = note
    if msg: d['msg'] = msg
    return d


S = [
 c.COP('Fatti e regole in un vero linguaggio'),

 # ------------------------------------------------ 9.1 · domanda: si può programmare senza scrivere i passi?
 c.SEZ('9.1', 'In Flowgorithm si scrivono i passi: si può programmare senza scriverne nessuno?', 'code'),
 c.DOM(0),
 definizione('Imperativo e dichiarativo', 'La **programmazione imperativa** e la **programmazione dichiarativa** sono due **paradigmi**: nella prima il programma è una **sequenza di istruzioni** che dicono **come** calcolare il risultato; nella seconda descrive **che cosa è vero**, con fatti e regole, e il risultato lo ricava l’**interprete**.',
   [['list-ordered', 'Flowgorithm: istruzioni in ordine, cicli, condizioni'], ['scroll-text', 'DLV: fatti e regole, in qualunque ordine']],
   parafrasi='**Il programma descrive il mondo, e il computer ricava da solo tutto ciò che ne segue.**'),
 {'tipo': 'tabella', 'titolo': 'Flowgorithm e DLV', 'righe': [
   ['', 'Flowgorithm (imperativo)', 'DLV (dichiarativo)'],
   ['Che cosa si scrive', 'i passi da eseguire', 'fatti e regole'],
   ['L’ordine conta?', 'sì', 'no'],
   ['«Quali animali sono mammiferi?»', 'un ciclo su tutti gli animali, con un «Se ha il pelo…»', '`mammifero(X) :- ha_pelo(X).`'],
   ['Chi trova la risposta', 'il programma, seguendo i passi', 'il motore di DLV']]},
 {'tipo': 'linea', 'titolo': 'La famiglia dei linguaggi logici', 'punti': [
   ['1972', '**Prolog**, il primo; poi **Datalog**, usato nelle basi di dati'],
   ['Anni ’90', 'nasce l’***Answer Set Programming***'],
   ['Fine anni ’90', '**DLV**: Università della Calabria (gruppo di Nicola Leone) e Politecnico di Vienna']]},
 definizione('L’*answer set*', 'Un ***answer set*** di un programma è un insieme di fatti che **contiene tutti i fatti** del programma, **rispetta ogni regola** (se il corpo è vero, c’è anche la testa) e ogni vincolo, e **non contiene niente che non sia necessario**.',
   [['braces', 'DLV lo stampa tra parentesi graffe']],
   parafrasi='È l’insieme di tutto ciò che è vero secondo il programma: i fatti scritti più quelli ricavati dalle regole.'),
 flusso('Come si usa DLV', [
   nd('zoo.dl', 'un file di testo con fatti e regole, scritto anche con il Blocco note', 'file-code'),
   nd('dlv zoo.dl', 'il comando, dal terminale', 'terminal'),
   nd('L’answer set', '{ ha_pelo(leone), …, mammifero(leone), … }: i fatti scritti e quelli ricavati', 'braces', tono='fine')],
   riga='Le righe che iniziano con % sono commenti: DLV le ignora, servono a chi legge.'),

 # ------------------------------------------------ 9.2 · domanda: come si scrive un fatto?
 c.SEZ('9.2', 'Come si scrive un fatto perché DLV lo capisca?', 'tag'),
 cod('I fatti dello zoo', ['% proprietà: un argomento', 'ha_pelo(leone).   ha_piume(aquila).   allatta(delfino).', '% relazioni: più argomenti',
                           'mangia(leone, gazzella).   mangia(serpente, topo).', 'peso(leone, 190).   vive_in(leone, savana).'],
     msg='Un fatto è un predicato con i suoi argomenti (capitolo 5) seguito da un **punto**'),
 casi('Le regole di scrittura', [
   caso('si', 'Minuscolo', icona='case-lower', testo='predicati e costanti: `ha_pelo`, `leone`; le parole composte con il trattino basso'),
   caso('si', 'Il punto', icona='circle-dot', testo='ogni fatto termina con un punto'),
   caso('si', 'L’ordine conta', icona='arrow-left-right', testo='`mangia(leone, gazzella)` non è `mangia(gazzella, leone)`'),
   caso('forse', 'Numeri ≥ 0', icona='hash', testo='nel DLV classico niente negativi: il segno `-` è la negazione forte')],
   riga='Senza regole, DLV risponde con un answer set che contiene soltanto i fatti scritti.'),
 c.ERR(0),

 # ------------------------------------------------ 9.3 · domanda: e le regole?
 c.SEZ('9.3', 'E le regole? Come si dice a DLV «se… allora…»?', 'git-merge'),
 anatomia('Anatomia di una regola DLV', 'mammifero(X) :- ha_pelo(X).', [
   ['mammifero(X)', 'Testa', 'la conclusione'],
   [':-', 'Si legge «se»', 'testa se corpo, come le clausole di Horn'],
   ['ha_pelo(X)', 'Corpo', 'le condizioni'],
   ['X', 'Variabile', 'maiuscola, vale per tutti (capitolo 6)']],
   msg='«X è un mammifero **se** X ha il pelo»: DLV la applica a ogni animale che ha il pelo'),
 cod('I connettivi con le regole', ['rettile(X) :- ha_squame(X), depone_uova(X).', '', 'mammifero(X) :- ha_pelo(X).', 'mammifero(X) :- allatta(X).', '',
                                    'grande(X) :- carnivoro(X), peso(X, P), P > 100.', 'pericoloso(X) :- carnivoro(X), peso(X, P), P > 100.'],
     note=[['plus', 'AND nelle condizioni: la **virgola** vale «e»'], ['split', 'OR: **più regole con la stessa testa**, basta che una scatti'],
           ['copy', 'AND nella conclusione: **due regole con lo stesso corpo** (la testa non può contenere un «e»)']]),
 c.DOM(1),
 cod('Regole a strati e confronti', ['animale(X) :- mammifero(X).', 'animale(X) :- uccello(X).', 'carnivoro(X) :- mangia(X, Y), animale(Y).',
                                     'piccolo(X) :- peso(X, P), P < 10.', 'competono(X, Y) :- mangia(X, Z), mangia(Y, Z), X != Y.'],
     note=[['layers', 'Le regole usano le conclusioni di altre regole'], ['equal-not', '`!=` vuol dire «diverso da»: senza, ogni animale competerebbe con sé stesso']],
     msg='Confronti nel corpo: `<`, `>`, `<=`, `>=`, `=`, `!=`'),
 c.AN('F9.3.1', 'DLV al lavoro'),
 definizione('La regola sicura', 'Una regola è **sicura** se **ogni sua variabile compare almeno una volta in una condizione «normale» del corpo**, cioè senza `not` davanti e fuori dai confronti.',
   [['search', 'Quella condizione dice tra quali oggetti cercare'], ['circle-x', 'Altrimenti: «Rule is not safe»']],
   parafrasi='Senza, DLV prenderebbe in considerazione qualunque costante del programma, anche il numero 190 o la parola «savana».'),
 c.ERR(1),

 # ------------------------------------------------ 9.4 · domanda: una regola può usare sé stessa?
 c.SEZ('9.4', 'Anna è più alta di Bea e Bea di Carla: serve scrivere che Anna è più alta di Carla?', 'repeat'),
 # 25/11/2026: le proprietà delle relazioni vengono dal 5.3 (Patrick: «mi serve quando si parla di DLV»)
 definizione('Le proprietà delle relazioni', 'Una relazione R tra gli oggetti di un dominio è **riflessiva** se **R(x, x)** vale per ogni oggetto x del dominio.\n\n'
   'È **simmetrica** se, per ogni x e y, **da R(x, y) segue R(y, x)**.\n\n'
   'È **transitiva** se, per ogni x, y e z, **da R(x, y) e R(y, z) segue R(x, z)**.'),
 casi('Tre relazioni', [
   caso('si', 'Riflessiva, simmetrica, transitiva', titolo='è nella stessa classe di', testo='ognuno è nella stessa classe di sé stesso; se Anna con Bea, Bea con Anna'),
   caso('no', 'Non simmetrica', titolo='segue su Instagram', testo='Luca può seguire Giulia senza che Giulia segua lui'),
   caso('forse', 'Solo transitiva', titolo='è più alto di', testo='Anna più alta di Bea, Bea di Carla: Anna più alta di Carla')], aClic=True),
 c.WG('relazioni', 'Che proprietà ha?'),
 c.DOM(2),
 cod('Riflessiva e simmetrica', ['stesso_habitat(X, Y) :- vive_in(X, H), vive_in(Y, H), X != Y.', 'stesso_habitat(X, X) :- vive_in(X, H).', '',
                                 'confina(savana, foresta).   confina(foresta, montagna).', 'confina(X, Y) :- confina(Y, X).'],
     note=[['refresh-cw', 'Riflessiva: ogni animale è nello stesso habitat di sé stesso'], ['arrow-left-right', 'Simmetrica: ricava `confina(foresta, savana)` e `confina(montagna, foresta)`, che nessuno ha scritto']],
     msg='Ogni regola aggiunge alla relazione le coppie che le mancano'),
 cod('Transitiva e ricorsiva', ['sopra(X, Y) :- mangia(X, Y).', 'sopra(X, Z) :- sopra(X, Y), sopra(Y, Z).'],
     note=[['repeat', 'Una regola è **ricorsiva** quando usa nel corpo lo stesso predicato che ha nella testa'], ['link', 'Da pochi fatti «mangia», tutta la catena alimentare']],
     msg='«Se X sta sopra Y e Y sta sopra Z, allora X sta sopra Z»'),
 c.AN('F9.4.1', 'La catena alimentare'),
 c.ERR(2),

 # ------------------------------------------------ 9.5 · domanda: due modi di dire «non»?
 c.SEZ('9.5', 'In DLV ci sono due modi di dire «non»: che differenza c’è?', 'circle-slash'),
 definizione('Negazione debole e forte', 'La **negazione debole**, **`not a`**, è vera quando **a non appartiene all’answer set**: «**non risulta**». La **negazione forte**, **`-a`**, afferma che **a è falsa**: «**è falso che**», e come ogni altra formula deve **risultare** dai fatti o dalle regole.',
   [['door-closed', '`not`: il mondo chiuso del capitolo 7, solo nel corpo'], ['circle-slash', '`-`: nei fatti, nelle teste e nei corpi']],
   parafrasi='La negazione debole dice che non si sa; la negazione forte dice che una cosa **non** vale.'),
 cod('Non risulta, è falso che', ['domestico(canarino).', 'selvatico(X) :- animale(X), not domestico(X).', '', '-vola(pinguino).'],
     note=[['door-closed', 'Il leone è selvatico perché da nessuna parte **risulta** domestico'], ['circle-slash', '«**È falso che** il pinguino voli»']]),
 {'tipo': 'tabella', 'titolo': 'Non risulta o è falso?', 'msg': 'Nello zoo non c’è nessuna informazione sul volo del leone', 'righe': [
   ['', '`not vola(X)` (debole)', '`-vola(X)` (forte)'],
   ['Significa', '«non risulta che X voli»', '«è falso che X voli»'],
   ['Dove si usa', 'solo nel corpo delle regole', 'nei fatti, nelle teste e nei corpi'],
   ['Per il leone', '**vero**: non risulta', '**falso**: nessuno ha detto che non vola']]},
 cod('La regola del pinguino', ['vola(X) :- uccello(X), not -vola(X).'],
     note=[['bird', '«Un uccello vola, **a meno che non risulti che non vola**»'], ['plus', 'Un altro uccello che non vola? Basta un fatto, senza toccare la regola']],
     msg='Le due negazioni insieme: aquila e canarino volano, il pinguino no'),
 c.DOM(3),
 c.ERR(3),

 # ------------------------------------------------ 9.6 · domanda: diurno o notturno?
 c.SEZ('9.6', 'Ogni uccello è diurno oppure notturno: e se DLV non sa quale dei due?', 'split'),
 cod('La disgiunzione', ['diurno(X) v notturno(X) :- uccello(X).'],
     note=[['split', '`v` («vel») è il «o» del capitolo 2, nella testa'], ['globe', 'DLV costruisce **un answer set per ogni scelta**: un mondo possibile'], ['minimize-2', 'Il minimo indispensabile: diurno **o** notturno, mai tutti e due']]),
 dict(c.SC('F9.6.1', 'Un mondo per ogni scelta'), msg='Tre uccelli, due scelte ciascuno: 2 × 2 × 2 = **8** answer set'),
 definizione('Il vincolo', 'Un **vincolo** è una **regola senza testa**: inizia direttamente con `:-` e **scarta ogni answer set in cui il suo corpo è vero**.',
   [['ban', 'Dice che cosa non deve mai succedere: «non può essere che…»']],
   parafrasi='`:- notturno(X), canta_di_giorno(X).` «Non può essere che un animale che canta di giorno sia notturno.»'),
 dict(c.SC('F9.6.2', 'Il vincolo che scarta'), msg='Degli 8 answer set restano i 4 in cui il canarino è diurno'),
 cod('Vincoli di coerenza', [':- peso(X, P), P <= 0.', ':- pianta(X), animale(X).'],
     note=[['scale', '«Nessun animale può pesare zero o meno»; «niente è insieme pianta e animale»'], ['circle-x', 'Violato in **tutti** i casi: nessun answer set, la base è **incoerente**']]),
 c.DOM(4),

 # ------------------------------------------------ 9.7 · domanda: come si fa una domanda precisa?
 c.SEZ('9.7', 'L’answer set può essere lunghissimo: come si fa a DLV una domanda precisa?', 'search'),
 definizione('Query chiusa e aperta', 'Una **query** è un predicato con i suoi argomenti seguito dal **punto interrogativo**, in fondo al programma. È **chiusa** se **non ha variabili** e chiede se una cosa è vera; è **aperta** se **ha una variabile** e chiede **per quali oggetti** è vera.',
   [['circle-help', '`carnivoro(leone)?` «il leone è carnivoro?»'], ['search', '`carnivoro(X)?` «chi è carnivoro?»']],
   parafrasi='DLV considera **una sola query per volta**: se ce ne sono due, usa l’ultima.'),
 casi('*Brave* e *cautious*', [
   caso('forse', '`dlv -brave zoo.dl`', titolo='«È possibile?»', testo='sì se la query è vera **in almeno un** answer set'),
   caso('si', '`dlv -cautious zoo.dl`', titolo='«È sicuro?»', testo='sì solo se la query è vera **in tutti** gli answer set')],
   msg='Con più answer set una cosa può essere vera in alcuni mondi e falsa in altri'),
 {'tipo': 'tabella', 'titolo': 'Le risposte di DLV', 'msg': 'Se un fatto non dipende dalla disgiunzione le risposte coincidono; se dipende da una scelta, no', 'righe': [
   ['Query', '`-brave`', '`-cautious`'],
   ['`carnivoro(leone)?`', 'bravely true', 'cautiously true'],
   ['`diurno(pinguino)?`', 'bravely true', 'cautiously **false**'],
   ['`carnivoro(X)?`', 'leone aquila pinguino serpente delfino', 'leone aquila pinguino serpente delfino'],
   ['`notturno(X)?`', 'aquila pinguino', '(nessuno)']]},
 c.DOM(5),
 c.ERR(4),
]

BREVE = {'9.1': 'Programmare descrivendo', '9.2': 'I fatti', '9.3': 'Le regole', '9.4': 'Regole ricorsive',
         '9.5': 'Negazione debole e forte', '9.6': 'Disgiunzione e vincoli', '9.7': 'Le query'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
