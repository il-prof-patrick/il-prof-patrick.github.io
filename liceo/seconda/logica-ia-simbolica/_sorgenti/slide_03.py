# Slide di Presenta in aula · Capitolo 3 · Tavole di verità
# 13/11/2026: rifatte con lo stile «tema» (references/linguaggio-visivo.md della skill 2): la grafica nasce dal mondo della logica
# (fondo a quadretti, titoli nel carattere dei libri di matematica, celle V/F, fili con un verso, protagonisti nel medaglione).
# Regole di Patrick: immagini grandi e a colori; schema solo se mostra ciò che le parole non mostrano; segni precisi
# (le linee partono dal pezzo giusto); niente ornamenti da decifrare; «In altre parole» solo nel sito, mai nelle slide;
# se una slide resta vuota, un'immagine che c'entri. Contenuto = quello del capitolo, stesso ordine della pagina.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(3)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F3.4.2')     # lo schema in una riga «Riscrivere la regola 1» è il flusso qui sotto
c.usati['err'].add(1)            # l'errore su ¬(p ∨ q) dice la stessa cosa della domanda su De Morgan: nelle slide una volta sola

LEGGI = ['Legge', 'Formula', 'Esempio in italiano']


# foto delle slide: copie da 960 px in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def sez(num, sotto, foto, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione una foto legata alla sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=F(foto, '', alt))


# ↔ sta dentro una formula, ≡ si dice su due formule: il disegno fa vedere il «dentro» e il «su»
DENTRO_SU = '''<svg viewBox="0 0 1136 490" role="img" aria-label="A sinistra un riquadro con dentro A ↔ B: il connettivo sta dentro la formula. A destra due riquadri, A e B, con ≡ tra i due, fuori: è un'affermazione sulle due formule. Sotto: A ≡ B vuol dire che A ↔ B è vera in ogni riga, cioè è una tautologia.">
 <defs><marker id="ds-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-muted)"/></marker></defs>
 <text x="270" y="34" text-anchor="middle" font-size="22" font-weight="700" fill="var(--brand-600)" letter-spacing="2">UN CONNETTIVO</text>
 <rect x="70" y="70" width="400" height="140" rx="8" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
 <text class="f" x="270" y="160" text-anchor="middle" font-size="64" fill="var(--ink)">A <tspan fill="var(--brand-600)" font-weight="700">↔</tspan> B</text>
 <text x="270" y="260" text-anchor="middle" font-size="25" fill="var(--ink)">sta <tspan font-weight="700">dentro</tspan> una formula,</text>
 <text x="270" y="294" text-anchor="middle" font-size="25" fill="var(--ink)">che può essere vera o falsa</text>
 <g class="rv">
  <text x="850" y="34" text-anchor="middle" font-size="22" font-weight="700" fill="var(--accent-ink)" letter-spacing="2">UN’AFFERMAZIONE SULLE FORMULE</text>
  <rect x="620" y="70" width="170" height="140" rx="8" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
  <text class="f" x="705" y="160" text-anchor="middle" font-size="64" fill="var(--ink)">A</text>
  <rect x="910" y="70" width="170" height="140" rx="8" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
  <text class="f" x="995" y="160" text-anchor="middle" font-size="64" fill="var(--ink)">B</text>
  <text class="f" x="850" y="162" text-anchor="middle" font-size="70" font-weight="700" fill="var(--accent-ink)">≡</text>
  <text x="850" y="260" text-anchor="middle" font-size="25" fill="var(--ink)">si fa <tspan font-weight="700">su</tspan> due formule,</text>
  <text x="850" y="294" text-anchor="middle" font-size="25" fill="var(--ink)">e dice che sono equivalenti</text>
 </g>
 <g class="rv">
  <text class="f" x="190" y="396" text-anchor="middle" font-size="50" font-weight="700" fill="var(--accent-ink)">A ≡ B</text>
  <path d="M290 380 H418" stroke="var(--ink-muted)" stroke-width="3" marker-end="url(#ds-fr)"/>
  <text x="354" y="364" text-anchor="middle" font-size="21" fill="var(--ink-muted)">vuol dire</text>
  <rect x="430" y="330" width="490" height="100" rx="8" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
  <text class="f" x="540" y="396" text-anchor="middle" font-size="44" fill="var(--ink)">A <tspan fill="var(--brand-600)" font-weight="700">↔</tspan> B</text>
  <rect x="650" y="354" width="52" height="52" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="2"/><text class="f" x="676" y="391" text-anchor="middle" font-size="30" font-weight="700" fill="var(--brand-600)">V</text>
  <rect x="712" y="354" width="52" height="52" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="2"/><text class="f" x="738" y="391" text-anchor="middle" font-size="30" font-weight="700" fill="var(--brand-600)">V</text>
  <rect x="774" y="354" width="52" height="52" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="2"/><text class="f" x="800" y="391" text-anchor="middle" font-size="30" font-weight="700" fill="var(--brand-600)">V</text>
  <rect x="836" y="354" width="52" height="52" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="2"/><text class="f" x="862" y="391" text-anchor="middle" font-size="30" font-weight="700" fill="var(--brand-600)">V</text>
  <text x="675" y="470" text-anchor="middle" font-size="24" fill="var(--ink)">vera in ogni riga: è una <tspan font-weight="700">tautologia</tspan></text>
 </g>
</svg>'''

S = [
 c.COP('Il valore di una formula in tutti i casi possibili'),

 # ------------------------------------------------ 3.1 · domanda: come si scopre chi mente?
 sez('3.1', 'Come si scopre in quali casi una formula è vera?', 'local:assets/foto-slide/cap-03-cavaliere.jpg|https://commons.wikimedia.org/wiki/File:Giovanni_Battista_Moroni_-_A_Knight_with_his_Jousting_Helmet_-_Google_Art_Project.jpg', 'Un cavaliere con l’elmo da giostra'),
 casi('L’isola dei cavalieri e dei furfanti', [
   dict(caso('si', 'Cavalieri', icona='shield-check', testo='dicono **sempre il vero**'),
        foto=F('local:assets/foto-slide/cap-03-armatura.jpg|https://commons.wikimedia.org/wiki/File:Field_Armor_of_King_Henry_VIII_of_England_(reigned_1509%E2%80%9347)_MET_DT205963.jpg', '', 'Un’armatura da cavaliere')),
   dict(caso('no', 'Furfanti', icona='drama', testo='**mentono sempre**'),
        foto=F('local:assets/foto-slide/cap-03-pinocchio.jpg|https://commons.wikimedia.org/wiki/File:Pinocchio.jpg', '', 'Pinocchio, che dice le bugie')),
   caso('forse', 'L’enigma', icona='message-circle-question', testo='Incontri due abitanti, A e B, e A dice: «**Siamo entrambi furfanti**». Che cosa sono A e B?')],
   aClic=True),
 anatomia('Prima si formalizza', 'a ↔ (¬a ∧ ¬b)', [
   ['a', 'a', 'A è un cavaliere'],
   ['↔', 'la regola dell’isola', 'A è un cavaliere **se e solo se** ciò che dice è vero'],
   ['¬a ∧ ¬b', 'ciò che dice A', '«siamo entrambi furfanti»'],
   ['b', 'b', 'B è un cavaliere']]),
 dict(definizione('La tavola di una formula', 'La **tavola di verità** di una formula è la tabella che, per **ogni combinazione possibile dei valori di verità delle sue variabili**, dà il **valore della formula**, calcolato applicando le tavole dei connettivi dalle **sottoformule** più interne fino alla formula intera.\n\n'
   'Una **sottoformula** è una **formula ben formata che compare dentro un’altra**.'),
   tavola={'intest': ['p', 'q', 'p ∧ q', '¬(p ∧ q)'], 'righe': [['F', 'F', 'F', 'V'], ['F', 'V', 'F', 'V'], ['V', 'F', 'F', 'V'], ['V', 'V', 'V', 'F']],
           'did': 'Per esempio ¬(p ∧ q): prima la colonna della sottoformula p ∧ q, poi la formula intera.'}),
 flusso('Le tre mosse', [
   nd('Le righe', '**2ⁿ** per n variabili, partendo dal falso', 'rows-3', righe=['1 → 2, 2 → 4, 3 → 8, 10 → 1024', 'metà F e metà V, poi blocchi di un quarto…', 'nell’ultima colonna F e V alternati']),
   nd('Le colonne intermedie', 'una per ogni sottoformula, **dall’interno verso l’esterno**', 'columns-3', righe=['come le parentesi più interne di un’espressione']),
   nd('La colonna finale', 'il valore della formula intera in ogni caso', 'flag', tono='fine')]),
 c.AN('F3.1.1', 'La tavola risolve l’enigma'),
 anatomia('La regola 1 della casa smart', '(s ∧ b) → l', [
   ['s', 's', 'è sera'],
   ['b', 'b', 'fuori è buio'],
   ['→', 'se… allora', '«**se** è sera e fuori è buio, **allora** serve la luce»'],
   ['l', 'l', 'serve la luce']]),
 c.SC('F3.1.2', 'Tre variabili, otto righe'),
 gettoni('Leibniz: «*Calculemus!*»', [], [
   ['languages', 'Una lingua di simboli precisi', 'per scrivere ogni ragionamento e risolvere le discussioni facendo i conti'],
   ['calculator', '«*Calculemus!*», «calcoliamo!»', 'davanti a un disaccordo basterebbe sedersi e dirlo'],
   ['table', 'Le tavole di verità', 'realizzano una piccola parte del suo sogno'],
   ['binary', 'Il sistema binario (1703)', 'lo stesso che, con 0 e 1, rappresenta falso e vero nei computer']],
   foto=c.FOBOX('3.1', 'Gottfried Wilhelm Leibniz (1646–1716)'), occhiello='Nella storia'),

 # ------------------------------------------------ 3.2 · domanda: che cosa dice la colonna finale?
 sez('3.2', 'Che cosa ci dice la colonna finale di una tavola?', 'local:assets/foto-slide/cap-03-pioggia.jpg|https://commons.wikimedia.org/wiki/File:Rain_drops_on_window_03_ies.jpg', 'Gocce di pioggia su un vetro'),
 c.DOM(0),       # richiama il terzo escluso del capitolo 1: prima della spiegazione, come nella pagina
 definizione('Tautologia, contraddizione, soddisfacibile', 'Una formula è una **tautologia** se è **vera in ogni riga** della sua tavola di verità.\n\n'
   'Una formula è una **contraddizione** se è **falsa in ogni riga**.\n\n'
   'Una formula è **soddisfacibile** se è **vera in almeno una riga**.',
   [['puzzle', 'L’enigma è soddisfacibile: vero in una sola riga, per questo ha una soluzione'],
    ['house', 'La regola della casa esclude un caso: per questo dice qualcosa sulla casa']]),
 casi('I principi della logica classica in formule', [
   caso('si', 'Tautologia', titolo='p ∨ ¬p', testo='il **terzo escluso** del capitolo 1: «piove o non piove»'),
   caso('si', 'Tautologia', titolo='¬(p ∧ ¬p)', testo='la **non contraddizione** del capitolo 1: «non è vero che piove e non piove»'),
   caso('no', 'Contraddizione', titolo='p ∧ ¬p', testo='«piove e non piove»')],
   aClic=True),
 c.SC('F3.2.1', 'Tre formule, tre colonne finali'),
 c.ERR(0),

 # ------------------------------------------------ 3.3 · domanda: due frasi diverse possono dire la stessa cosa?
 sez('3.3', 'Due formule scritte in modo diverso possono dire la stessa cosa?', 'local:assets/foto-slide/cap-03-cinema.jpg|https://commons.wikimedia.org/wiki/File:Tervetuloa_ainutlaatuiseen_Maximiin.jpg', 'Una sala del cinema'),
 definizione('L’equivalenza logica', 'Due formule A e B sono **logicamente equivalenti** (A ≡ B) se hanno **lo stesso valore di verità per ogni combinazione dei valori delle variabili** che compaiono in almeno una delle due.',
   [['repeat', 'Una si può sempre sostituire con l’altra'],
    ['clapperboard', 'p → q ≡ ¬p ∨ q: tutte e due escludono soltanto «prendi 8 e niente cinema»']]),
 c.SC('F3.3.1', 'Stessa colonna, stessa formula'),
 {'tipo': 'disegno', 'titolo': '≡ non è un connettivo', 'svg': DENTRO_SU},

 # ------------------------------------------------ 3.4 · domanda: si può trasformare una formula senza rifare la tavola?
 sez('3.4', 'Alcune equivalenze tornano sempre: si può trasformare una formula senza rifare la tavola?', 'local:assets/foto-slide/cap-03-de-morgan.jpg|https://commons.wikimedia.org/wiki/File:De_Morgan_Augustus.jpg', 'Augustus De Morgan'),
 definizione('Le leggi della logica', 'Le **leggi della logica** sono **equivalenze logiche fondamentali**, ciascuna con un nome, che restano valide **qualunque formula si metta al posto delle variabili**, purché al posto della stessa lettera ci sia sempre la stessa formula.',
   [['calculator', 'Come in algebra le proprietà delle operazioni'], ['package', 'Al posto di p anche una formula intera, come s ∧ b']]),
 {'tipo': 'tabella', 'titolo': 'Le leggi della logica', 'fissa': 1, 'righe': [LEGGI,
   ['doppia negazione', ['¬¬p ≡ p'], '«Non è vero che non piove» = «piove»'],
   ['commutativa', ['p ∧ q ≡ q ∧ p', 'p ∨ q ≡ q ∨ p'], '«È sera e fuori è buio» = «fuori è buio ed è sera»'],
   ['associativa', ['(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)', '(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)'], 'con un solo tipo di connettivo le parentesi non contano']]},
 {'tipo': 'tabella', 'titolo': 'Le leggi della logica', 'fissa': 1, 'righe': [LEGGI,
   ['distributiva', ['p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)', 'p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)'], '«Studio e (ascolto musica o guardo la TV)» = «(studio e ascolto musica) o (studio e guardo la TV)»'],
   ['idempotenza', ['p ∧ p ≡ p', 'p ∨ p ≡ p'], '«Piove e piove» = «piove»'],
   ['assorbimento', ['p ∧ (p ∨ q) ≡ p', 'p ∨ (p ∧ q) ≡ p'], '«Porto il libro, e porto il libro o il quaderno» = «porto il libro»']]},
 {'tipo': 'tabella', 'titolo': 'Le leggi della logica', 'fissa': 1, 'righe': [LEGGI,
   ['De Morgan', ['¬(p ∧ q) ≡ ¬p ∨ ¬q', '¬(p ∨ q) ≡ ¬p ∧ ¬q'], ['«Non è vero che piove e fa freddo» = «non piove o non fa freddo»', '«Non è vero che il bus è in ritardo o è pieno» = «il bus non è in ritardo e non è pieno»']],
   ['implicazione', ['p → q ≡ ¬p ∨ q'], '«Se prendi 8 ti porto al cinema» = «non prendi 8, oppure ti porto al cinema»']]},
 c.WG('leggi', 'Ogni legge si verifica con una tavola'),
 c.DOM(1),
 flusso('Riscrivere una regola', [
   nd('(s ∧ b) → l', 'la regola 1 della casa', 'house'),
   nd('¬(s ∧ b) ∨ l', 's ∧ b al posto di p, l al posto di q', 'arrow-right'),
   nd('¬s ∨ ¬b ∨ l', '«non è sera, o fuori non è buio, o serve la luce»', 'circle-check', tono='fine')],
   frecce=['implicazione', 'De Morgan'], occhiello='Esempio',
   sotto=['solo ¬ e ∨, e lo stesso unico caso escluso', 'è la forma che usa la **risoluzione** (capitolo 8)']),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'3.1': 'La tavola di una formula', '3.2': 'Tautologie e contraddizioni', '3.3': 'Equivalenza logica', '3.4': 'Le leggi della logica'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
