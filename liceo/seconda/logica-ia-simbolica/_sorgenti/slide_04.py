# Slide di Presenta in aula · Capitolo 4 · Implicazione e ragionamenti
# 15/11/2026: rifatte con lo stile «tema» come il cap. 3 (references/linguaggio-visivo.md della skill 2): fondo a quadretti,
# titoli nel carattere dei libri di matematica, fili con un verso, protagonisti e oggetti nel medaglione.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic; domande-richiamo prima;
# schema solo dove mostra ciò che le parole non mostrano (il verso di basta/serve, le righe che contano nella tavola,
# il ritorno sbarrato della strada bagnata, certezza e potenza in direzioni opposte). Contenuto = testi/cap-04.md, stesso ordine.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(4)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].update({'F4.3.1', 'F4.5.1', 'F4.3.3'})     # le tre tavole della pagina sono le slide tavola_pc qui sotto
c.usati['err'].add(1)     # 18/11 Patrick: l'errore del tacchino non va nelle slide (lo dice già l'animazione)


# foto delle slide: copie da 960 px in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def FS(nome, pagina, alt):
    return F('local:assets/foto-slide/cap-04-%s.jpg|https://commons.wikimedia.org/wiki/File:%s' % (nome, pagina), '', alt)


def sez(num, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=FS(nome, pagina, alt))


FRECCIA = '<marker id="%s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="%s"/></marker>'

# 4.1 · basta e serve: la stessa coppia percorsa nei due versi
BASTA_SERVE = '''<svg viewBox="0 0 1136 440" role="img" aria-label="Divisibile per 2 e pari. Da divisibile per 2 a pari: basta, ogni numero divisibile per 2 è pari. Da pari a divisibile per 2: serve, ogni numero pari è divisibile per 2. Insieme: un numero è pari se e solo se è divisibile per 2.">
 <defs>''' + FRECCIA % ('bs-fr', 'var(--brand-600)') + '''</defs>
 <text x="568" y="82" text-anchor="middle" font-size="25" fill="var(--ink-muted)">ogni numero divisibile per 2 è pari</text>
 <rect x="60" y="120" width="340" height="110" rx="55" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
 <text class="f" x="230" y="187" text-anchor="middle" font-size="38" font-weight="600" fill="var(--ink)">divisibile per 2</text>
 <rect x="736" y="120" width="340" height="110" rx="55" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
 <text class="f" x="906" y="187" text-anchor="middle" font-size="38" font-weight="600" fill="var(--ink)">pari</text>
 <path d="M404 152 H726" stroke="var(--brand-600)" stroke-width="4" marker-end="url(#bs-fr)"/>
 <text x="568" y="138" text-anchor="middle" font-size="27" font-weight="700" fill="var(--pl-k)">basta</text>
 <g class="rv">
  <path d="M732 198 H410" stroke="var(--brand-600)" stroke-width="4" marker-end="url(#bs-fr)"/>
  <text x="568" y="232" text-anchor="middle" font-size="27" font-weight="700" fill="var(--pl-k)">serve</text>
  <text x="568" y="286" text-anchor="middle" font-size="25" fill="var(--ink-muted)">ogni numero pari è divisibile per 2</text>
 </g>
 <g class="rv">
  <text class="f" x="568" y="374" text-anchor="middle" font-size="36" fill="var(--ink)">Un numero è pari <tspan font-weight="700" fill="var(--pl-k)">se e solo se</tspan> è divisibile per 2</text>
  <text x="568" y="420" text-anchor="middle" font-size="24" fill="var(--ink-muted)">l’implicazione nei due sensi: la <tspan font-weight="700" fill="var(--pl-k)">doppia implicazione</tspan> del capitolo 2</text>
 </g>
</svg>'''

# 4.5 · certezza e potenza vanno in direzioni opposte
CERTEZZA = '''<svg viewBox="0 0 1136 440" role="img" aria-label="Deduzione, induzione, abduzione. La conclusione è certa, probabile, probabile: la certezza cala. La potenza è poca, molta, moltissima: cresce. Più un ragionamento dice di nuovo, meno è sicuro.">
 <defs>''' + FRECCIA % ('cp-fr1', 'var(--brand-600)') + FRECCIA % ('cp-fr2', 'var(--accent-ink)') + '''</defs>
 <text class="f" x="330" y="50" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)">Deduzione</text>
 <text class="f" x="630" y="50" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)">Induzione</text>
 <text class="f" x="930" y="50" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)">Abduzione</text>
 <text x="40" y="132" font-size="18" font-weight="700" letter-spacing="2" fill="var(--pl-k)">CERTEZZA</text>
 <rect x="240" y="92" width="180" height="62" rx="6" fill="var(--pl-tinta)" stroke="var(--brand-600)" stroke-width="3"/>
 <text x="330" y="133" text-anchor="middle" font-size="28" font-weight="700" fill="var(--pl-k)">certa</text>
 <rect x="540" y="92" width="180" height="62" rx="6" fill="var(--pl-carta)" stroke="var(--accent-ink)" stroke-width="3" stroke-dasharray="9 7"/>
 <text x="630" y="133" text-anchor="middle" font-size="28" fill="var(--ink)">probabile</text>
 <rect x="840" y="92" width="180" height="62" rx="6" fill="var(--pl-carta)" stroke="var(--accent-ink)" stroke-width="3" stroke-dasharray="9 7"/>
 <text x="930" y="133" text-anchor="middle" font-size="28" fill="var(--ink)">probabile</text>
 <path d="M1010 186 H262" stroke="var(--brand-600)" stroke-width="4" marker-end="url(#cp-fr1)"/>
 <text x="636" y="176" text-anchor="middle" font-size="22" fill="var(--pl-k)">più sicuro</text>
 <g class="rv">
  <text x="40" y="284" font-size="18" font-weight="700" letter-spacing="2" fill="var(--accent-ink)">POTENZA</text>
  <text x="330" y="288" text-anchor="middle" font-size="24" fill="var(--ink)">poco</text>
  <text x="630" y="291" text-anchor="middle" font-size="33" fill="var(--ink)">molto</text>
  <text x="930" y="295" text-anchor="middle" font-size="44" font-weight="700" fill="var(--ink)">moltissimo</text>
  <path d="M262 330 H1010" stroke="var(--accent-ink)" stroke-width="4" marker-end="url(#cp-fr2)"/>
  <text x="636" y="320" text-anchor="middle" font-size="22" fill="var(--accent-ink)">dice di più</text>
 </g>
 <g class="rv">
  <text class="f" x="568" y="410" text-anchor="middle" font-size="36" font-style="italic" fill="var(--ink)">più un ragionamento dice di nuovo, <tspan font-weight="700" fill="var(--pl-k)">meno è sicuro</tspan></text>
 </g>
</svg>'''

# 4.6 · la domanda della strada bagnata: il filo va avanti, all'indietro non porta (il modello approvato da Patrick, 13/11)
STRADA = '''<svg viewBox="0 0 1136 440" role="img" aria-label="Piove porta a strada bagnata. All'indietro no: la strada bagnata non porta per forza a piove, perché possono aver lavato la strada o si può essere rotto un tubo. È un'affermazione del conseguente.">
 <defs>''' + FRECCIA % ('sb-fr', 'var(--brand-600)') + FRECCIA % ('sb-fr2', 'var(--errore-ink)') + '''</defs>
 <rect x="40" y="160" width="260" height="100" rx="50" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>
 <text class="f" x="170" y="222" text-anchor="middle" font-size="38" font-weight="600" fill="var(--ink)">piove</text>
 <rect x="780" y="160" width="330" height="100" rx="50" fill="var(--pl-campo)"/>
 <text class="f" x="945" y="222" text-anchor="middle" font-size="38" font-weight="600" fill="var(--pl-chiaro)">strada bagnata</text>
 <path d="M300 210 H770" stroke="var(--brand-600)" stroke-width="5" marker-end="url(#sb-fr)"/>
 <g class="rv">
  <path d="M840 160 C720 40 420 40 278 154" stroke="var(--errore-ink)" stroke-width="4" stroke-dasharray="10 9" fill="none" marker-end="url(#sb-fr2)"/>
  <circle cx="565" cy="70" r="26" fill="var(--pl-carta)" stroke="var(--errore-ink)" stroke-width="3"/>
  <text x="565" y="81" text-anchor="middle" font-size="30" font-weight="700" fill="var(--errore-ink)">✗</text>
  <text x="608" y="40" font-size="24" fill="var(--errore-ink)">non necessariamente</text>
 </g>
 <g class="rv">
  <rect x="470" y="340" width="320" height="72" rx="36" fill="var(--pl-carta)" stroke="var(--pl-filo)" stroke-width="2"/>
  <text x="630" y="384" text-anchor="middle" font-size="23" fill="var(--ink)">hanno lavato la strada</text>
  <rect x="830" y="340" width="280" height="72" rx="36" fill="var(--pl-carta)" stroke="var(--pl-filo)" stroke-width="2"/>
  <text x="970" y="384" text-anchor="middle" font-size="23" fill="var(--ink)">si è rotto un tubo</text>
  <path d="M690 340 L860 270" stroke="var(--ink-muted)" stroke-width="3" marker-end="url(#sb-fr)"/>
  <path d="M970 340 V272" stroke="var(--ink-muted)" stroke-width="3" marker-end="url(#sb-fr)"/>
 </g>
 <g class="rv">
  <text class="f" x="40" y="370" font-size="30" fill="var(--ink)">È un’<tspan font-weight="700" fill="var(--pl-k)">affermazione</tspan></text>
  <text class="f" x="40" y="408" font-size="30" font-weight="700" fill="var(--pl-k)">del conseguente</text>
 </g>
</svg>'''

# 4.6 · domanda prima di «Quando un modello impara male»: lupi senza neve e husky sulla neve (Patrick, 18/11)
LUPI = [('lupo-1', 'Iberian_Wolf_AdF_001.jpg'), ('lupo-2', 'Mexican_Wolf_2_yfb-edit_1.jpg'),
        ('lupo-3', 'Scandinavian_grey_wolf_Canis_lupus.jpg'), ('lupo-4', 'Canis_lupus_Ernstbrunn.jpg')]
HUSKY = [('husky-1', 'Siberian-husky-1291343_1920.jpg'), ('husky-2', 'Siberian_Husky_bi-eyed_Flickr.jpg'),
         ('husky-3', 'Siberian_Husky_sable.jpg'), ('husky-4', 'Siberian_Husky_agouti.jpg')]


def griglia(foto, x0, nome):
    """Quattro foto 2×2 (intere: preserveAspectRatio meet), ognuna con il link alla sua pagina di Commons."""
    g = '<text x="%d" y="34" text-anchor="middle" font-size="26" font-weight="700" letter-spacing="3" fill="var(--pl-k)">%s</text>' % (x0 + 255, nome)
    for k, (f, pagina) in enumerate(foto):
        x, y = x0 + (k % 2) * 260, 46 + (k // 2) * 177
        g += ('<a href="https://commons.wikimedia.org/wiki/File:%s" target="_blank" rel="noopener"><image href="assets/foto-slide/cap-04-%s.jpg" '
              'x="%d" y="%d" width="250" height="167" preserveAspectRatio="xMidYMid meet"/></a>') % (pagina, f, x, y)
    return g


LUPI_HUSKY = ('<svg viewBox="0 0 1060 390" role="img" aria-label="Quattro foto di lupi, su prati e boschi, e quattro foto di husky, tutti sulla neve.">'
  + griglia(LUPI, 0, 'LUPI') + griglia(HUSKY, 550, 'HUSKY') +
  '</svg>')

S = [
 c.COP('Ragionamenti validi e ragionamenti che ingannano'),

 # ------------------------------------------------ 4.1 · che cosa basta e che cosa serve
 sez('4.1', 'In un’implicazione, che cosa basta e che cosa serve?', 'colosseo', 'Colosseum-Rome-May-2009.jpg', 'Il Colosseo, a Roma'),
 anatomia('Il regolamento della scuola', '«se hai almeno 18 anni, puoi giustificarti da solo»', [
   ['se', 'un’implicazione', 'p → q'],
   ['hai almeno 18 anni', 'p', 'l’antecedente'],
   ['puoi giustificarti da solo', 'q', 'il conseguente']]),
 definizione('Condizione sufficiente e condizione necessaria',
   'In un’implicazione vera p → q, l’antecedente p è **condizione sufficiente** per q: la verità di p **garantisce** quella di q.\n\n'
   'Il conseguente q è **condizione necessaria** per p: se q è falsa, **p non può essere vera**.'),
 c.SC('F4.1.1', 'Roma e l’Italia'),
 {'tipo': 'disegno', 'titolo': 'Necessaria e sufficiente insieme', 'svg': BASTA_SERVE},
 c.DOM(0),
 c.ERR(0),

 # ------------------------------------------------ 4.2 · tre frasi che somigliano a un'implicazione
 sez('4.2', 'Da un’implicazione si costruiscono altre tre frasi: dicono la stessa cosa?', 'gatto', 'Cat_November_2010-1a.jpg', 'Un gatto seduto, con le sue quattro zampe'),
 definizione('Inversa, contraria, contronominale',
   'Data un’implicazione p → q, si chiama **inversa** l’implicazione **q → p**, che scambia antecedente e conseguente.\n\n'
   'La **contraria** è l’implicazione **¬p → ¬q**, che li nega.\n\n'
   'La **contronominale** è l’implicazione **¬q → ¬p**, che li scambia e li nega.'),
 c.SC('F4.2.1', 'Solo la contronominale'),
 c.DOM(1),

 # ------------------------------------------------ 4.3 · le regole di inferenza
 sez('4.3', 'Come si controlla che una conclusione segue dalle premesse?', 'timbro', 'Wood_stamp_with_imprint.jpg', 'Un timbro di legno e la sua impronta'),
 definizione('La conseguenza logica', 'Una formula C è **conseguenza logica** di alcune formule, le premesse, se **in ogni riga** della tavola di verità in cui **le premesse sono tutte vere** è vera anche C.',
   [['history', 'È la validità del capitolo 1: è impossibile che le premesse siano vere e la conclusione falsa'],
    ['table-2', 'Con le tavole di verità del capitolo 3 si controlla caso per caso']]),
 flusso('Il controllo con la tavola', [
   nd('Le colonne', 'una per ogni **premessa** e una per la **conclusione proposta**', 'columns-3'),
   nd('Le righe che contano', 'solo quelle con **le premesse tutte vere**: nelle altre il ragionamento non parte nemmeno', 'filter'),
   nd('Il verdetto', 'se in tutte queste righe la conclusione è vera, la conclusione **segue** dalle premesse', 'circle-check', tono='fine')]),
 {'tipo': 'disegno', 'titolo': 'Il *modus ponens* con la tavola', 'svg': tavola_pc(
   [('p', 'FFVV', ''), ('q', 'FVFV', ''), ('p → q', 'VVFV', 'p'), ('p', 'FFVV', 'p'), ('q', 'FVFV', 'c')],
   [('Premesse **p → q** e **p**, conclusione proposta **q**.', ''),
    ('Le premesse sono vere insieme in **una sola riga**, quella con p vero e q vero.', 'spegni'),
    ('Lì anche **q è vera**: q è conseguenza logica delle premesse. Lo schema è **valido**, qualunque cosa ci sia al posto di p e di q.', 'ok'),
    ('In quella riga è vera anche p, ma p è già una premessa: la conclusione utile è quella che **prima non si sapeva**, cioè q.', '')],
   ok=[3])},
 definizione('Il controesempio', 'Un **controesempio** a un argomento è un **caso** in cui **le premesse sono tutte vere** e **la conclusione è falsa**. Ne basta **uno** per dimostrare che l’argomento non è valido.',
   [['search-x', 'Lo stesso controllo dice anche quando una conclusione **non** segue: basta **una sola riga sbagliata**']]),
 {'tipo': 'disegno', 'titolo': 'Perché da p → q e q non si ricava p', 'svg': tavola_pc(
   [('p', 'FFVV', ''), ('q', 'FVFV', ''), ('p → q', 'VVFV', 'p'), ('q', 'FVFV', 'p'), ('p', 'FFVV', 'c')],
   [('Premesse **p → q** e **q**, conclusione proposta **p**.', ''),
    ('Le premesse sono vere insieme in **due righe**.', 'spegni'),
    ('Nella riga con p vero e q vero anche p è vera…', 'ok'),
    ('…ma nella riga con p falso e q vero (p → q è vera a vuoto) **p è falsa**: è un **controesempio**, quindi p non segue.', 'no'),
    ('A parole: **Fido** ha quattro zampe (q vera), ma è un cane: non è un gatto (p falsa).', '')],
   ok=[3], no=[1])},
 {'tipo': 'disegno', 'titolo': 'Con qualunque connettivo', 'svg': tavola_pc(
   [('p', 'FFVV', ''), ('q', 'FVFV', ''), ('p ∨ q', 'FVVV', 'p'), ('¬p', 'VVFF', 'p'), ('q', 'FVFV', 'c')],
   [('Il controllo funziona con **qualunque connettivo**: ogni premessa ha la sua colonna. Premesse **p ∨ q** e **¬p**, conclusione proposta **q**.', ''),
    ('¬p è vera solo con p falso; di queste righe, p ∨ q è vera solo in quella con q vero.', 'spegni'),
    ('Le premesse sono vere insieme in **una sola riga**, e lì **q è vera**: q è conseguenza logica di p ∨ q e ¬p.', 'ok')],
   ok=[1])},
 definizione('Gli stampi sempre validi', 'Uno schema in cui la conclusione è **conseguenza logica** delle premesse **qualunque formula si metta al posto delle lettere** si chiama **regola di inferenza**.\n\n'
   'Basta controllarlo **una volta** con la tavola, e poi vale **per sempre**.',
   [['stamp', 'Sono gli «stampi» validi del capitolo 1'], ['cog', 'Sono gli strumenti del *motore inferenziale* (capitolo 8)']]),
 {'tipo': 'tabella', 'titolo': 'Le regole di inferenza', 'fissa': 1, 'righe': [
   ['Regola', 'Schema', 'Esempio'],
   ['***modus ponens***', 'p → q, p ∴ q', '«Se è sera e fuori è buio serve la luce; è sera e fuori è buio; quindi serve la luce»'],
   ['***modus tollens***', 'p → q, ¬q ∴ ¬p', '«Se fosse entrato dalla porta, la serratura sarebbe rotta; la serratura è intatta; quindi non è entrato dalla porta»'],
   ['**sillogismo ipotetico**', 'p → q, q → r ∴ p → r', '«Se piove prendo l’ombrello; se prendo l’ombrello non mi bagno; quindi se piove non mi bagno»'],
   ['**sillogismo disgiuntivo**', 'p ∨ q, ¬p ∴ q', '«Il ladro è entrato dalla porta o dalla finestra; non dalla porta; quindi dalla finestra»']]},
 {'tipo': 'tabella', 'titolo': 'Le regole di inferenza', 'fissa': 1, 'righe': [
   ['Regola', 'Schema', 'Esempio'],
   ['**introduzione della congiunzione**', 'p, q ∴ p ∧ q', '«È sera; fuori è buio; quindi è sera e fuori è buio»'],
   ['**eliminazione della congiunzione**', 'p ∧ q ∴ p', '«È sera e fuori è buio; quindi è sera»'],
   ['**introduzione della disgiunzione**', 'p ∴ p ∨ q', '«Ho la tessera; quindi ho la tessera o un documento»']]},
 casi('Due regole già viste all’opera', [
   caso('si', '*Modus ponens*', titolo='p → q, p ∴ q', testo='è proprio ciò che fa la **casa smart** quando una regola scatta: c’è la regola, ci sono i fatti, e la casa ricava la conclusione'),
   caso('si', 'Sillogismo ipotetico', titolo='p → q, q → r ∴ p → r', testo='è il **ragionamento a catena** del capitolo 1: da «sera e buio → serve la luce» e «serve la luce e qualcuno in casa → accendi», dalla sera alle luci accese')],
   aClic=True),

 # ------------------------------------------------ 4.4 · la derivazione
 sez('4.4', 'C’è un’altra strada, oltre a provare tutte le righe della tavola?', 'lente', 'Magnifying_glass_on_the_page_of_a_book.jpg', 'Una lente d’ingrandimento sulla pagina di un libro'),
 casi('Due strade per la stessa domanda', [
   caso('forse', 'La tavola', icona='table-2', testo='controlla la conseguenza logica in modo sicuro, ma **le righe sono 2ⁿ**: con molte variabili diventano troppe'),
   caso('si', 'La derivazione', icona='link', testo='invece di provare tutti i casi, **applica le regole di inferenza** una dopo l’altra')],
   aClic=True),
 definizione('La derivazione', 'Una **derivazione** (o **dimostrazione**) di una conclusione da certe premesse è una **sequenza finita di formule** in cui ognuna è **una premessa** oppure è **ottenuta dalle formule precedenti con una regola di inferenza**, e l’ultima è la conclusione.'),
 c.AN('F4.4.1', 'L’indagine del detective'),
 c.WG('regole', 'Quale regola?'),

 # ------------------------------------------------ 4.5 · deduzione, induzione e abduzione
 sez('4.5', 'Non tutti i ragionamenti sono deduzioni: in quali altri modi si ragiona?', 'fagioli', 'Phaseolus_vulgaris_white_beans,_witte_boon.jpg', 'Una manciata di fagioli bianchi'),
 gettoni('Peirce e i fagioli', [], [
   ['1839–1914', 'Il filosofo e logico americano Charles S. Peirce', ''],
   ['1878', 'Un articolo con l’esempio del sacco di fagioli', 'il primo a distinguere con chiarezza i tre tipi di ragionamento']],
   foto=c.FOBOX('4.5', 'Charles S. Peirce'), occhiello='Nella storia'),
 casi('Regola, caso, risultato', [
   caso('', 'Regola · p → q', icona='scroll-text', testo='un’affermazione generale: «tutti i fagioli di questo sacco sono bianchi»'),
   caso('', 'Caso · p', icona='package-open', testo='un oggetto particolare rientra nella regola: «questi fagioli vengono da questo sacco»'),
   caso('', 'Risultato · q', icona='bean', testo='la proprietà che quell’oggetto ha: «questi fagioli sono bianchi»')],
   aClic=True),
 definizione('Deduzione, induzione e abduzione', 'Deduzione, induzione e abduzione sono tre tipi di **inferenza**, che si distinguono per il pezzo che ricavano.\n\n'
   'La **deduzione** ricava il **risultato** dalla regola e dal caso.\n\n'
   'L’**induzione** ricava la **regola generale** da tanti casi di cui si conosce il risultato.\n\n'
   'L’**abduzione** ricava il **caso**, cioè l’**ipotesi che meglio spiega** un risultato osservato, dalla regola e dal risultato.'),
 c.AN('F4.6.1', 'I fagioli di Peirce'),
 c.AN('F4.6.2', 'Il tacchino induttivista'),
 casi('Un solo esempio, tre pezzi', [
   caso('', 'Regola · p → q', icona='scroll-text', testo='«chi nasce a Roma è italiano»'),
   caso('', 'Caso · p', icona='map-pin', testo='«Mario è nato a Roma»'),
   caso('', 'Risultato · q', icona='id-card', testo='«Mario è italiano»')],
   aClic=True),
 {'tipo': 'tabella', 'titolo': 'I tre ragionamenti a confronto', 'righe': [
   ['', 'Parte da', 'Arriva a', 'Nell’IA'],
   ['**Deduzione**', 'una regola e un caso: «chi nasce a Roma è italiano» e «Mario è nato a Roma»', 'un risultato: «Mario è italiano»', 'l’IA simbolica, che applica regole'],
   ['**Induzione**', 'tanti casi e i loro risultati: «Mario è nato a Roma ed è italiano», «Giulia è nata a Roma ed è italiana», …', 'una regola generale: «chi nasce a Roma è italiano»', 'l’apprendimento automatico, che ricava regole dagli esempi'],
   ['**Abduzione**', 'una regola e un risultato osservato: «chi nasce a Roma è italiano» e «Mario è italiano»', 'un caso, la spiegazione più probabile: «Mario è nato a Roma»', 'i sistemi di diagnosi']]},
 {'tipo': 'tabella', 'titolo': 'I tre ragionamenti a confronto', 'righe': [
   ['', 'Deduzione', 'Induzione', 'Abduzione'],
   ['La conclusione è', '**certa**: il risultato è conseguenza logica della regola e del caso, quindi, se queste premesse sono vere, non può essere falso', '**probabile**: basta un caso che non rispetta la regola per smentirla (una persona nata a Roma da genitori stranieri, che non è italiana)', '**probabile**: basta scoprire un’altra spiegazione dello stesso risultato per smentirla (Mario è nato a Milano)'],
   ['Quanto è potente', 'poco: non dice niente che non fosse già nelle premesse', 'molto: una regola che vale anche per i casi mai visti', 'moltissimo: un’idea nuova, che prima non c’era, per spiegare il fatto']]},
 {'tipo': 'disegno', 'titolo': 'Certezza e potenza', 'svg': CERTEZZA},
 c.DOM(2, testo='«Il medico vede febbre e mal di gola e dice “è influenza”»: ha fatto un ragionamento valido?',
   risposta='No: è un’abduzione. Ha scelto la spiegazione più probabile, che potrebbe essere sbagliata: per questo a volte servono altri esami.'),
 casi('L’abduzione e lo schema non valido', [
   caso('no', 'Non è valida', titolo='p → q, q ∴ p', testo='lo **schema non valido** del 4.3: «chi ha l’influenza ha la febbre; ho la febbre; quindi ho l’influenza». La febbre può avere tante altre cause'),
   caso('forse', 'Ma è utile', icona='stethoscope', testo='**usata con prudenza**, è il modo in cui medici e detective scelgono l’ipotesi da verificare')],
   aClic=True),

 # ------------------------------------------------ 4.6 · le fallacie
 sez('4.6', 'Come si riconosce un ragionamento che sembra valido ma non lo è?', 'strada', 'Free_photo_of_Amsterdam_picture_of_the_Plantage_Middenlaan_with_light_rain,_in_Fall%27,_The_Netherlands_(31160452445).png', 'Una strada bagnata dalla pioggia'),
 c.DOM(3, risposta=''),       # la risposta è il disegno subito dopo
 {'tipo': 'disegno', 'titolo': 'La strada è bagnata: quindi piove?', 'svg': STRADA},
 definizione('Le fallacie', 'Una **fallacia** è un **argomento non valido** che **ha l’apparenza di un argomento valido**.\n\n'
   'È **formale** se l’errore sta nella **forma**: lo schema non è valido, ma somiglia a una regola di inferenza.\n\n'
   'È **informale** se l’errore sta nel **contenuto**: le premesse sono false, non c’entrano con la conclusione o non bastano a sostenerla.'),
 {'tipo': 'tabella', 'titolo': 'Le fallacie formali', 'fissa': 1, 'righe': [
   ['Fallacia', 'Schema', 'Somiglia a', 'Esempio'],
   ['**affermazione del conseguente**', 'p → q, q ∴ p', 'il *modus ponens*, ma parte dal conseguente', '«Se piove la strada è bagnata; la strada è bagnata; quindi piove»'],
   ['**negazione dell’antecedente**', 'p → q, ¬p ∴ ¬q', 'il *modus tollens*, ma nega l’antecedente', '«Se studi passi la verifica; non hai studiato; quindi non la passi» (magari la passi lo stesso)'],
   ['**affermazione di un disgiunto**', 'p ∨ q, p ∴ ¬q', 'il sillogismo disgiuntivo, ma legge l’OR come uno XOR (capitolo 2)', '«Per entrare serve la tessera o un documento; ho la tessera; quindi non ho un documento»']]},
 casi('Si smontano con un controesempio', [
   caso('no', 'Affermazione del conseguente', titolo='p → q, q ∴ p', testo='è lo schema smontato nel 4.3 (Fido ha quattro zampe, quindi è un gatto) ed è la forma dell’abduzione (4.5): **ora ha un nome**'),
   caso('no', 'Le altre due', icona='search-x', testo='si smontano allo stesso modo, con un **controesempio**: una riga della tavola in cui le premesse sono vere e la conclusione è falsa')],
   aClic=True),
 {'tipo': 'tabella', 'titolo': 'Le fallacie informali', 'righe': [
   ['Fallacia', 'Esempio', 'Perché non regge'],
   ['**falso dilemma**', '«O mi passi i compiti o non sei un vero amico»', 'presenta come uno XOR due sole possibilità, quando ce ne sono altre: si può essere amici e dire di no'],
   ['**generalizzazione affrettata**', '«Ho perso tre partite con questo personaggio: è il più scarso del gioco»', 'è un’induzione fatta con pochissimi esempi: tre partite dicono poco, magari erano avversari forti'],
   ['***post hoc*** (falsa causa)', '«Ho guardato la partita con la maglia fortunata e abbiamo vinto: domenica la rimetto»', 'scambia la correlazione per una causa: che due cose capitino insieme non vuol dire che una causi l’altra']]},
 {'tipo': 'tabella', 'titolo': 'Le fallacie informali', 'righe': [
   ['Fallacia', 'Esempio', 'Perché non regge'],
   ['**bias del sopravvissuto**', '«Tanti miliardari hanno lasciato l’università: lasciarla aiuta ad avere successo»', 'guarda solo chi ce l’ha fatta: i tantissimi che hanno lasciato e non sono diventati ricchi non finiscono sui giornali'],
   ['**euristica della disponibilità**', '«Meglio andare in macchina che in aereo: al telegiornale parlano sempre di incidenti aerei»', 'giudica quanto è probabile una cosa da quanto è facile ricordarne un esempio: un incidente aereo fa notizia per giorni, i tanti incidenti stradali no, eppure in auto il rischio è molto più alto']]},
 c.WG('fallacie', 'Valido o fallacia?'),
 c.ERR(2),
 # 18/11 Patrick: due slide, una per i sistemi a regole e una per l'apprendimento automatico (husky, poi gli altri due)
 flusso('Le fallacie e i sistemi a regole', [
   nd('La regola', 'la sceglie una persona, e può sceglierla **sbagliata**: «se nel testo c’è “gratis”, è spam»', 'pencil-line'),
   nd('Il ragionamento', 'il sistema applica solo regole di inferenza valide: **niente fallacie formali**', 'cog'),
   nd('L’errore', 'la regola non la mette mai in dubbio: scarta anche l’avviso della scuola sulla **visita gratuita al museo**', 'mail-x', tono='no')]),
 {'tipo': 'disegno', 'titolo': 'Come distinguereste un lupo da un husky?', 'occhiello': 'Domanda per la classe', 'svg': LUPI_HUSKY,
  'risposta': 'Un modello può guardare solo lo sfondo: **neve → husky**.'},
 casi('Quando un modello impara male', [
   caso('no', 'Correlazioni, non cause', concetto='Il modello collega due cose che negli esempi capitano spesso insieme, anche se una non è la causa dell’altra.',
        testo='Nel 2016 un modello addestrato a distinguere lupi e husky sembrava funzionare bene, ma guardava lo **sfondo**: nelle foto con cui aveva imparato, i lupi stavano quasi sempre sulla **neve**.'),
   caso('no', 'Generalizzazione affrettata', concetto='Il modello impara da pochi esempi, o da esempi tutti simili, e ne ricava una regola che non vale in generale.',
        testo='Alcuni programmi che riconoscono i volti erano stati addestrati soprattutto con foto di **uomini dalla pelle chiara**: con le **donne dalla pelle scura** sbagliavano molto più spesso.'),
   caso('no', 'Bias del sopravvissuto', concetto='Il modello impara solo dai casi «rimasti» e non vede quelli che sono stati scartati.',
        testo='Un programma per scegliere chi assumere ha imparato dai colloqui passati, in cui si preferiva assumere **uomini**: così ha continuato a **scartare le donne**, anche quando erano preparate quanto loro.')],
   aClic=True),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'4.1': 'Necessaria e sufficiente', '4.2': 'Inversa, contraria, contronominale', '4.3': 'Le regole di inferenza',
         '4.4': 'La derivazione', '4.5': 'Deduzione, induzione, abduzione', '4.6': 'Le fallacie'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
