# Slide di Presenta in aula · Capitolo 3 · Tavole di verità
# Rifatte il 05/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1 e 2: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
# Le tre mosse stanno nel flusso, non nella definizione; la tabella delle leggi è divisa in due slide (una legge per riga, formula mai a capo).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(3)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F3.4.2')     # lo schema in una riga «Riscrivere la regola 1» è il flusso qui sotto

LEGGI = ['Legge', 'Formula', 'Esempio in italiano']

S = [
 c.COP('Il valore di una formula in tutti i casi possibili'),

 # ------------------------------------------------ 3.1 · domanda: come si scopre chi mente?
 c.SEZ('3.1', 'Su un’isola c’è chi dice sempre il vero e chi mente sempre: come si scopre chi è chi?', 'table'),
 casi('L’isola dei cavalieri e dei furfanti', [
   caso('si', 'Cavalieri', icona='shield-check', testo='dicono **sempre il vero**'),
   caso('no', 'Furfanti', icona='drama', testo='**mentono sempre**')],
   msg='Incontri due abitanti, A e B, e A dice: «**Siamo entrambi furfanti**». Che cosa sono A e B?'),
 {'tipo': 'formula', 'titolo': 'Prima si formalizza', 'msg': 'A è un cavaliere **se e solo se** ciò che dice è vero', 'formula': 'a ↔ (¬a ∧ ¬b)', 'righe': [
   ['a', 'A è un cavaliere'], ['b', 'B è un cavaliere'], ['¬a ∧ ¬b', 'ciò che dice A: «siamo entrambi furfanti»']]},
 definizione('La tavola di una formula', 'La **tavola di verità** di una formula è la tabella che, per **ogni combinazione possibile dei valori di verità delle sue variabili**, dà il **valore della formula**, calcolato applicando le tavole dei connettivi dalle **sottoformule** più interne fino alla formula intera.',
   [['package', 'Sottoformula: formula ben formata che compare dentro un’altra']],
   parafrasi='È la tavola dei connettivi del capitolo 2, estesa a una formula intera: ogni riga è un caso possibile, e la tavola li prova tutti, uno per uno.'),
 flusso('Le tre mosse', [
   nd('Le righe', '**2ⁿ** per n variabili, partendo dal falso', 'rows-3', righe=['1 → 2, 2 → 4, 3 → 8, 10 → 1024', 'metà F e metà V, poi blocchi di un quarto…', 'nell’ultima colonna F e V alternati']),
   nd('Le colonne intermedie', 'una per ogni sottoformula, **dall’interno verso l’esterno**', 'columns-3', righe=['come le parentesi più interne di un’espressione']),
   nd('La colonna finale', 'il valore della formula intera in ogni caso', 'flag', tono='fine')]),
 c.AN('F3.1.1', 'La tavola risolve l’enigma'),
 dict(c.SC('F3.1.2', 'Tre variabili, otto righe'), msg='La regola 1 della casa, (s ∧ b) → l: s quattro F e quattro V, b a blocchi di due, l alternata'),
 gettoni('Leibniz: «*Calculemus!*»', [], [
   ['languages', 'Una lingua di simboli precisi', 'per scrivere ogni ragionamento e risolvere le discussioni facendo i conti'],
   ['calculator', '«*Calculemus!*», «calcoliamo!»', 'davanti a un disaccordo basterebbe sedersi e dirlo'],
   ['table', 'Le tavole di verità', 'realizzano una piccola parte del suo sogno'],
   ['binary', 'Il sistema binario (1703)', 'lo stesso che, con 0 e 1, rappresenta falso e vero nei computer']],
   foto=c.FOBOX('3.1', 'Gottfried Wilhelm Leibniz'), occhiello='Nella storia', msg='Gottfried Wilhelm Leibniz (1646–1716)'),

 # ------------------------------------------------ 3.2 · domanda: che cosa dice la colonna finale?
 c.SEZ('3.2', 'L’enigma è vero in una riga, la regola è falsa in una riga: e se una formula fosse vera in tutte?', 'scale'),
 definizione('Tautologia, contraddizione, soddisfacibile', 'Una formula è una **tautologia** se è **vera in ogni riga** della sua tavola di verità; è una **contraddizione** se è **falsa in ogni riga**; è **soddisfacibile** se è **vera in almeno una riga**.',
   [['puzzle', 'L’enigma è soddisfacibile: vero in una sola riga, per questo ha una soluzione'],
    ['house', 'La regola della casa esclude un caso: per questo dice qualcosa sulla casa']],
   parafrasi='Tutta V: tautologia. Tutta F: contraddizione. Almeno una V: soddisfacibile. Una tautologia è anche soddisfacibile; una contraddizione è proprio una formula **non** soddisfacibile.'),
 casi('I principi della logica in formule', [
   caso('si', 'Tautologia', titolo='p ∨ ¬p', testo='il **terzo escluso**: «piove o non piove»'),
   caso('si', 'Tautologia', titolo='¬(p ∧ ¬p)', testo='la **non contraddizione**: «non è vero che piove e non piove»'),
   caso('no', 'Contraddizione', titolo='p ∧ ¬p', testo='«piove e non piove»')],
   msg='I principi della logica classica del capitolo 1 si scrivono come tautologie', aClic=True),
 dict(c.SC('F3.2.1', 'Tre formule, tre colonne finali'), msg='Si guarda soltanto la colonna finale'),
 c.DOM(0),
 c.ERR(0),

 # ------------------------------------------------ 3.3 · domanda: due frasi diverse possono dire la stessa cosa?
 c.SEZ('3.3', '«Se prendi 8 ti porto al cinema» e «non prendi 8, oppure ti porto al cinema»: dicono la stessa cosa?', 'equal'),
 definizione('L’equivalenza logica', 'Due formule A e B sono **logicamente equivalenti** (A ≡ B) se hanno **lo stesso valore di verità per ogni combinazione dei valori delle variabili** che compaiono in almeno una delle due.',
   [['repeat', 'Una si può sempre sostituire con l’altra']],
   parafrasi='Costruite le due tavole sulle stesse righe, la colonna finale è identica: le due formule **dicono la stessa cosa in modi diversi**.'),
 dict(c.SC('F3.3.1', 'Stessa colonna, stessa formula'), msg='p → q e ¬p ∨ q: in tutti e due i casi l’unica situazione esclusa è «prendi 8 e niente cinema»'),
 casi('≡ non è un connettivo', [
   caso('si', 'Un connettivo', titolo='A ↔ B', testo='sta **dentro** una formula, e la formula può essere vera o falsa'),
   caso('forse', 'Un’affermazione sulle formule', titolo='A ≡ B', testo='si fa **su** due formule, e dice che sono equivalenti')],
   msg='**A ≡ B** vuol dire che la formula **A ↔ B** è una tautologia',
   riga='Alcuni libri usano ≡ anche per il connettivo ↔: in questo modulo ≡ indica soltanto l’equivalenza.'),

 # ------------------------------------------------ 3.4 · domanda: si può trasformare una formula senza rifare la tavola?
 c.SEZ('3.4', 'Alcune equivalenze tornano sempre: si può trasformare una formula senza rifare la tavola?', 'tag'),
 definizione('Le leggi della logica', 'Le **leggi della logica** sono **equivalenze logiche fondamentali**, ciascuna con un nome, che restano valide **qualunque formula si metta al posto delle variabili**, purché al posto della stessa lettera ci sia sempre la stessa formula.',
   [['calculator', 'Come in algebra le proprietà delle operazioni'], ['package', 'Al posto di p anche una formula intera, come s ∧ b']],
   parafrasi='**Servono a riscrivere e semplificare le formule** senza cambiarne il valore e senza rifare la tavola.'),
 {'tipo': 'tabella', 'titolo': 'Le leggi della logica', 'msg': 'Ognuna si verifica con una tavola: le colonne finali delle due formule sono uguali', 'fissa': 1, 'righe': [LEGGI,
   ['doppia negazione', ['¬¬p ≡ p'], '«Non è vero che non piove» = «piove»'],
   ['commutativa', ['p ∧ q ≡ q ∧ p', 'p ∨ q ≡ q ∨ p'], '«È sera e fuori è buio» = «fuori è buio ed è sera»'],
   ['associativa', ['(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)', '(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)'], 'con un solo tipo di connettivo le parentesi non contano']]},
 {'tipo': 'tabella', 'titolo': 'Le leggi della logica', 'fissa': 1, 'righe': [LEGGI,
   ['distributiva', ['p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)', 'p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)'], '«Studio e (ascolto musica o guardo la TV)» = «(studio e ascolto musica) o (studio e guardo la TV)»'],
   ['idempotenza', ['p ∧ p ≡ p', 'p ∨ p ≡ p'], '«Piove e piove» = «piove»'],
   ['assorbimento', ['p ∧ (p ∨ q) ≡ p', 'p ∨ (p ∧ q) ≡ p'], '«Porto il libro, e porto il libro o il quaderno» = «porto il libro»']]},
 {'tipo': 'tabella', 'titolo': 'Le leggi della logica', 'msg': 'Le leggi di **De Morgan** sono quelle che si sbagliano più spesso', 'fissa': 1, 'righe': [LEGGI,
   ['De Morgan', ['¬(p ∧ q) ≡ ¬p ∨ ¬q', '¬(p ∨ q) ≡ ¬p ∧ ¬q'], ['«Non è vero che piove e fa freddo» = «non piove o non fa freddo»', '«Non è vero che il bus è in ritardo o è pieno» = «il bus non è in ritardo e non è pieno»']],
   ['implicazione', ['p → q ≡ ¬p ∨ q'], '«Se prendi 8 ti porto al cinema» = «non prendi 8, oppure ti porto al cinema»']]},
 dict(c.WG('leggi', 'Verifica la legge'), msg='Negando un AND si ottiene un OR delle negazioni, negando un OR un AND delle negazioni'),
 c.DOM(1),
 c.ERR(1),
 flusso('Riscrivere una regola', [
   nd('(s ∧ b) → l', 'la regola 1 della casa', 'house'),
   nd('¬(s ∧ b) ∨ l', 's ∧ b al posto di p, l al posto di q', 'arrow-right'),
   nd('¬s ∨ ¬b ∨ l', '«non è sera, o fuori non è buio, o serve la luce»', 'circle-check', tono='fine',
      riga='Solo ¬ e ∨, e lo stesso unico caso escluso. È la forma che usa la **risoluzione** (capitolo 8).')],
   frecce=['implicazione', 'De Morgan'], msg='Le leggi si applicano una dopo l’altra, come i passaggi di un’espressione', occhiello='Esempio'),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'3.1': 'La tavola di una formula', '3.2': 'Tautologie e contraddizioni', '3.3': 'Equivalenza logica', '3.4': 'Le leggi della logica'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
