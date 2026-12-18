# Slide di Presenta in aula · Capitolo 9 · DLV: costruire una base di conoscenza
# 13/12/2026: rifatte con lo stile «tema» come i cap. 3–8 (references/linguaggio-visivo.md della skill 2): fondo a quadretti,
# titoli nel carattere dei libri di matematica, foto del concetto nel medaglione delle sezioni (Unical, leone, gazzella, aquila,
# canarino in gabbia, barbagianni, pinguini). Disegno fatto apposta: «Non risulta o è falso?» (dentro e fuori dall'answer set).
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic, celle con l'iniziale
# maiuscola; stesso ordine della pagina. Contenuto = testi/cap-09.md. Il codice è colorato con evidenzia_dlv (rendi.py);
# il programma completo dello zoo resta solo nella pagina (45 righe).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
from rendi import evidenzia_dlv
configura(modulo='Logica e IA simbolica')
c = Capitolo(9)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')


def cod(titolo, righe, note=None):
    """Codice colorato e note a clic: fino a 5 righe il codice sta sopra, a tutta larghezza, e le note sotto; più lungo, le note a lato."""
    d = {'tipo': 'codice', 'titolo': titolo, 'html': evidenzia_dlv('\n'.join(righe))}
    if note: d['note'] = note; d['sopra'] = len(righe) <= 5
    return d


# foto delle slide: copie in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
# shortcut: per leone, canarino, barbagianni, pinguini e Unical (copie del 12/12/2026) la pagina d'origine non è nota: il link è una
# ricerca su Commons (pagina=None); quando Patrick la conferma, scrivere il nome del file come per aquila e gazzella.
def FS(nome, pagina, alt):
    url = ('https://commons.wikimedia.org/wiki/File:' + pagina.replace(' ', '_')) if pagina else \
          'https://commons.wikimedia.org/w/index.php?search=' + alt.replace(' ', '+')
    return F('local:assets/foto-slide/cap-09-%s.jpg|%s' % (nome, url), '', alt)


def sez(num, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=FS(nome, pagina, alt))


# 9.5 · «non risulta» e «è falso che»: dentro l'answer set ci sono solo i fatti sul volo di aquila, canarino e pinguino;
# sul leone niente, né vola(leone) né -vola(leone). A destra, una per clic, le due domande con la risposta nella cella V/F.
MONO = 'style="font-family:var(--font-mono)"'   # var() non vale negli attributi svg, solo nello stile


def _chip(x, y, w, testo, tratteggio=False):
    return ('<rect x="%d" y="%d" width="%d" height="56" rx="10" fill="var(--pl-carta)" stroke="%s" stroke-width="2.5"%s/>'
            '<text x="%d" y="%d" text-anchor="middle" font-size="25" font-weight="600" fill="%s" %s>%s</text>') % (
        x, y, w, 'var(--ink-muted)' if tratteggio else 'var(--brand-600)', ' stroke-dasharray="8 6"' if tratteggio else '',
        x + w // 2, y + 37, 'var(--ink-muted)' if tratteggio else 'var(--ink)', MONO, testo)


def _risposta(y, query, perche, valore, vero):
    col, fondo = ('var(--pl-k)', 'var(--brand-100)') if vero else ('var(--errore-ink)', 'var(--errore-bg)')
    testo, _ = svg_testo(perche, 616, y + 116, larg=34, h=32, size=24)
    return ('<g class="rv"><rect x="590" y="%d" width="540" height="200" rx="16" fill="var(--pl-carta)" stroke="var(--pl-filo)" stroke-width="2.5"/>'
            '<text x="616" y="%d" font-size="31" font-weight="700" fill="var(--ink)" %s>%s</text>%s'
            '<rect x="1010" y="%d" width="96" height="72" rx="12" fill="%s"/>'
            '<text class="f" x="1058" y="%d" text-anchor="middle" font-size="44" font-weight="700" fill="%s">%s</text></g>') % (
        y, y + 64, MONO, query, testo, y + 24, fondo, y + 74, col, valore)


NONRISULTA = ('<svg viewBox="0 0 1136 470" role="img" aria-label="Nell’answer set ci sono vola(aquila), vola(canarino) e meno vola(pinguino); '
              'vola(leone) e meno vola(leone) restano fuori. Quindi not vola(leone) è vero, meno vola(leone) è falso.">'
              '<rect x="6" y="40" width="520" height="290" rx="22" fill="none" stroke="var(--brand-600)" stroke-width="4"/>'
              '<rect x="30" y="24" width="190" height="34" fill="var(--pl-fondo)"/>'
              '<text class="f" x="40" y="50" font-size="28" font-weight="700" font-style="italic" fill="var(--pl-k)">answer set</text>'
              + _chip(106, 84, 320, 'vola(aquila)') + _chip(106, 160, 320, 'vola(canarino)') + _chip(106, 236, 320, '-vola(pinguino)')
              + '<text x="266" y="384" text-anchor="middle" font-size="23" fill="var(--ink-muted)">Fuori: sul leone il programma non dice niente</text>'
              + _chip(20, 404, 236, 'vola(leone)', True) + _chip(276, 404, 236, '-vola(leone)', True)
              + _risposta(40, 'not vola(leone)', '`vola(leone)` non è dentro: **non risulta**', 'V', True)
              + _risposta(260, '-vola(leone)', 'nessuno ha scritto che il leone **non vola**', 'F', False)
              + '</svg>')
# svg_testo non conosce gli apici inversi: il codice nella spiegazione diventa monospazio
NONRISULTA = NONRISULTA.replace('`vola(leone)`', '<tspan %s>vola(leone)</tspan>' % MONO)


S = [
 c.COP('Fatti e regole in un vero linguaggio'),

 # ------------------------------------------------ 9.1 · che cos'è DLV
 sez('9.1', 'Un programma fatto solo di fatti e regole: chi trova la risposta?', 'unical',
     None, 'Il ponte dell’Università della Calabria, dove è nato DLV'),
 flusso('Che cos’è DLV', [
   nd('Il programma', 'soltanto **fatti e regole**, scritti in qualunque ordine', 'scroll-text'),
   nd('Il motore inferenziale', 'capitolo 8: applica le regole ai fatti **finché non ricava più niente di nuovo**', 'cpu', tono='fine')],
   sotto=['Il programma descrive il mondo, e il computer ricava da solo tutto ciò che ne segue']),
 {'tipo': 'linea', 'titolo': 'La famiglia dei linguaggi logici', 'punti': [
   ['1972', '**Prolog**, il primo; poi **Datalog**, usato nelle basi di dati'],
   ['Anni ’90', 'nasce l’***Answer Set Programming***'],
   ['Fine anni ’90', '**DLV**: Università della Calabria (gruppo di Nicola Leone) e Politecnico di Vienna']]},
 cod('Il programma e la sua risposta', ['% zoo.dl: un file di testo, anche dal Blocco note', 'ha_pelo(leone).', 'mammifero(X) :- ha_pelo(X).'],
     note=[['terminal', 'Si esegue dal terminale: `dlv zoo.dl`'], ['hash', 'Le righe con `%` sono commenti: DLV le ignora'],
           ['file-code', 'Si scarica dal sito di DLVSystem: per Windows `dlv.mingw.exe`, da rinominare `dlv.exe`'],
           ['folder-open', 'Nella cartella dei programmi; `cmd` nella barra di Esplora file apre lì il terminale']]),
 definizione('L’*answer set*', 'Quando esegue un programma, DLV risponde con il suo ***answer set***: l’insieme di **tutto ciò che è vero secondo il programma**, cioè i fatti scritti più quelli che le regole **obbligano** a ricavare, **e niente di più**.',
   [['scroll-text', 'Scritto: `ha_pelo(leone)`'], ['cpu', 'Ricavato: `mammifero(leone)`'], ['braces', 'DLV lo stampa tra parentesi graffe']]),

 # ------------------------------------------------ 9.2 · i fatti
 sez('9.2', 'Come si scrive un fatto perché DLV lo capisca?', 'leone',
     None, 'Un leone sdraiato nell’erba della savana'),
 cod('I fatti dello zoo', ['% proprietà: un argomento', 'ha_pelo(leone).   ha_piume(aquila).   allatta(delfino).', '% relazioni: più argomenti',
                           'mangia(leone, gazzella).   mangia(serpente, topo).', 'peso(leone, 190).   vive_in(leone, savana).'],
     note=[['tag', 'Un predicato con i suoi argomenti (capitolo 5), seguito da un **punto**'],
           ['braces', 'Senza regole, l’*answer set* contiene soltanto i fatti scritti']]),
 casi('Le regole di scrittura', [
   caso('si', 'Minuscolo', testo='predicati e costanti: `ha_pelo`, `leone`; le parole composte con il trattino basso'),
   caso('si', 'Il punto', testo='ogni fatto termina con un punto'),
   caso('si', 'L’ordine conta', testo='`mangia(leone, gazzella)` non è `mangia(gazzella, leone)`'),
   caso('forse', 'Numeri interi', testo='nel DLV classico positivi o zero: il segno `-` serve alla negazione forte (9.5)')]),
 {'tipo': 'tabella', 'titolo': 'Un dato negativo', 'righe': [
   ['Strategia', 'Esempio'],
   ['Spostare lo zero', 'Gradi Kelvin: −60 °C = 213 K, «sotto zero» = «meno di 273»'],
   ['Il segno a parte', '`temperatura(marte, 60, sotto_zero)`'],
   ['Il predicato opposto', '`debito(luca, 20)`, `profondita(relitto, 10)`']]},
 c.ERR(0),

 # ------------------------------------------------ 9.3 · le regole
 sez('9.3', 'E le regole? Come si dice a DLV «se… allora…»?', 'gazzella',
     "Serengeti Thomson's gazelle (Eudorcas thomsonii nasalis) male Serengeti.jpg", 'Una gazzella di Thomson nella savana'),
 anatomia('Anatomia di una regola DLV', 'mammifero(X) :- ha_pelo(X).', [
   ['mammifero(X)', 'Testa', 'la conclusione'],
   [':-', 'Si legge «se»', 'testa se corpo, come nel capitolo 8'],
   ['ha_pelo(X)', 'Corpo', 'le condizioni'],
   ['X', 'Variabile', 'maiuscola, vale per tutti (capitolo 6)']],
   effetto='«X è un mammifero **se** X ha il pelo»: DLV la applica a ogni animale che ha il pelo'),
 cod('I connettivi con le regole', ['rettile(X) :- ha_squame(X), depone_uova(X).', '', 'mammifero(X) :- ha_pelo(X).', 'mammifero(X) :- allatta(X).', '',
                                    'grande(X) :- carnivoro(X), peso(X, P), P > 100.', 'pericoloso(X) :- carnivoro(X), peso(X, P), P > 100.'],
     note=[['plus', 'AND nelle condizioni: la **virgola** vale «e»'], ['split', 'OR: **più regole con la stessa testa**, basta che una scatti'],
           ['copy', 'AND nella conclusione: **due regole con lo stesso corpo** (la testa non può contenere un «e»)']]),
 c.DOM(0),
 cod('Regole a strati', ['animale(X) :- mammifero(X).', 'animale(X) :- uccello(X).', 'animale(X) :- rettile(X).',
                         'uccello(X) :- ha_piume(X).', 'carnivoro(X) :- mangia(X, Y), animale(Y).', 'erbivoro(X) :- mangia(X, Y), pianta(Y).'],
     note=[['layers', '**Primo strato**: la gazzella ha il pelo, quindi è un mammifero'],
           ['layers', '**Secondo strato**: è un mammifero, quindi è un animale'],
           ['layers', '**Terzo strato**: il leone mangia la gazzella, un animale: il leone è **carnivoro**']]),
 cod('I confronti', ['piccolo(X) :- peso(X, P), P < 10.', 'competono(X, Y) :- mangia(X, Z), mangia(Y, Z), X != Y.'],
     note=[['scale', 'Nel corpo: `<`, `>`, `<=`, `>=`, `=` e `!=` («diverso da»)'],
           ['equal-not', 'Senza `X != Y` ogni animale risulterebbe in competizione con sé stesso']]),
 c.AN('F9.3.1', 'DLV al lavoro'),

 # ------------------------------------------------ 9.4 · regole riflessive, simmetriche e transitive
 sez('9.4', 'Si possono ricavare fatti nuovi senza scriverli?', 'aquila',
     '015 Wild Golden Eagle in flight at Pfyn-Finges (Switzerland) Photo by Giles Laurent.jpg', 'Un’aquila reale in volo'),
 # 25/11/2026: le proprietà delle relazioni vengono dal 5.3 (Patrick: «mi serve quando si parla di DLV»)
 definizione('Le proprietà delle relazioni', 'Una relazione R tra gli oggetti di un dominio è **riflessiva** se **R(x, x)** vale per ogni oggetto x del dominio.\n\n'
   'È **simmetrica** se, per ogni x e y, **da R(x, y) segue R(y, x)**.\n\n'
   'È **transitiva** se, per ogni x, y e z, **da R(x, y) e R(y, z) segue R(x, z)**.'),
 casi('Tre relazioni', [
   caso('si', 'Riflessiva, simmetrica, transitiva', titolo='è nella stessa classe di', testo='ognuno è nella stessa classe di sé stesso; se Anna con Bea, Bea con Anna'),
   caso('no', 'Non simmetrica', titolo='segue su Instagram', testo='Luca può seguire Giulia senza che Giulia segua lui'),
   caso('forse', 'Solo transitiva', titolo='è più alto di', testo='Anna più alta di Bea, Bea di Carla: Anna più alta di Carla')], aClic=True),
 c.WG('relazioni', 'Che proprietà ha?'),
 c.DOM(1),
 cod('Riflessiva e simmetrica', ['convive(gazzella, zebra).', 'convive(X, X) :- animale(X).', '',
                                 'confina(savana, foresta).   confina(foresta, montagna).', 'confina(X, Y) :- confina(Y, X).'],
     note=[['refresh-cw', 'Riflessiva: ogni specie può stare nello stesso recinto con sé stessa'],
           ['arrow-left-right', 'Simmetrica: ricava `confina(foresta, savana)` e `confina(montagna, foresta)`, che nessuno ha scritto']]),
 cod('Transitiva', ['dipende_da(X, Y) :- mangia(X, Y).', 'dipende_da(X, Z) :- dipende_da(X, Y), dipende_da(Y, Z).'],
     note=[['repeat', '«Se X dipende da Y per nutrirsi e Y dipende da Z, allora X dipende da Z»'],
           ['bird', 'L’aquila mangia il serpente, il serpente il topo: l’aquila dipende anche dal topo'],
           ['link', 'Da pochi fatti «mangia», tutta la catena alimentare']]),
 c.AN('F9.4.1', 'La catena alimentare'),

 # ------------------------------------------------ 9.5 · negazione debole e forte
 sez('9.5', 'In DLV ci sono due modi di dire «non»: che differenza c’è?', 'canarino',
     None, 'Un canarino giallo in gabbia'),
 definizione('Negazione debole e forte', 'La **negazione debole**, **`not a`**, è vera quando **a non appartiene all’*answer set***: vuol dire «**non risulta**».\n\n'
   'La **negazione forte**, **`-a`**, è una formula che afferma che **a è falsa**: vuol dire «**è falso che**», e come ogni altra formula deve **risultare** dai fatti o dalle regole.',
   [['door-closed', '`not`: il mondo chiuso del capitolo 7, solo nel corpo'], ['circle-slash', '`-`: nei fatti, nelle teste e nei corpi']]),
 cod('Non risulta, è falso che', ['domestico(canarino).', 'selvatico(X) :- animale(X), not domestico(X).', '', '-vola(pinguino).'],
     note=[['door-closed', 'Il leone è selvatico perché da nessuna parte **risulta** domestico'], ['circle-slash', '«**È falso che** il pinguino voli»']]),
 {'tipo': 'disegno', 'titolo': 'Non risulta o è falso?', 'svg': NONRISULTA},
 cod('La regola del pinguino', ['vola(X) :- uccello(X), not -vola(X).'],
     note=[['bird', '«Un uccello vola, **a meno che non risulti che non vola**»'],
           ['circle-check', 'L’aquila e il canarino volano; il pinguino no, perché `-vola(pinguino)` è un fatto'],
           ['plus', 'Un altro uccello che non vola? Basta un fatto, senza toccare la regola']]),
 c.ERR(1),
 cod('Le regole sicure', ['selvatico(X) :- not domestico(X).', '', 'selvatico(X) :- animale(X), not domestico(X).'],
     note=[['circle-x', 'La prima non è sicura: «tutto» comprende anche la savana e il numero 190, e DLV si ferma: «Rule is not safe»'],
           ['circle-check', 'La seconda sì: `animale(X)` dice **di chi si parla**'],
           ['search', 'Ogni variabile deve comparire **nel corpo**, in una condizione **senza `not`**; un confronto non basta']]),
 c.ERR(2),

 # ------------------------------------------------ 9.6 · disgiunzione e vincoli
 sez('9.6', 'Che cosa fa DLV quando non sa quale di due cose è vera?', 'gufo',
     None, 'Un barbagianni di notte'),
 cod('La disgiunzione', ['diurno(X) v notturno(X) :- uccello(X).'],
     note=[['split', '`v` («vel») è il «o» del capitolo 2, nella testa'], ['globe', 'DLV costruisce **un answer set per ogni scelta**: un mondo possibile'],
           ['minimize-2', 'Il minimo indispensabile: diurno **o** notturno, mai tutti e due']]),
 c.SC('F9.6.1', 'Un mondo per ogni scelta'),
 definizione('Il vincolo', 'Un **vincolo** è una **regola senza testa**: inizia direttamente con `:-` e **scarta ogni *answer set* in cui il suo corpo è vero**.',
   [['ban', 'Dice che cosa non deve mai succedere: «non può essere che…»'],
    ['sun', '`:- notturno(X), canta_di_giorno(X).` «Non può essere che un animale che canta di giorno sia notturno»']]),
 c.SC('F9.6.2', 'Il vincolo che scarta'),
 cod('Vincoli di coerenza', [':- peso(X, P), P <= 0.', ':- pianta(X), animale(X).'],
     note=[['scale', '«Nessun animale può pesare zero o meno»; «niente è insieme pianta e animale»'],
           ['circle-x', 'Violato in **tutti** i casi: nessun *answer set*, la base è **incoerente**']]),
 c.DOM(3),
 c.ERR(3),   # 12/12/2026: a e -a insieme, nessun answer set

 # ------------------------------------------------ 9.7 · le query
 sez('9.7', 'L’answer set può essere lunghissimo: come si fa a DLV una domanda precisa?', 'pinguino',
     None, 'Due pinguini imperatore con il loro piccolo'),
 definizione('Query chiusa e aperta', 'Una **query** è un predicato con i suoi argomenti seguito dal **punto interrogativo**, in fondo al programma.\n\n'
   'È **chiusa** se **non ha variabili** e chiede se una cosa è vera; è **aperta** se **ha una variabile** e chiede **per quali oggetti** è vera.',
   [['circle-help', '`carnivoro(leone)?` «il leone è carnivoro?»'], ['search', '`carnivoro(X)?` «chi è carnivoro?»'],
    ['hash', 'Una sola query per volta: vale l’ultima; le altre si commentano con `%`']]),
 casi('*Brave* e *cautious*', [
   caso('forse', '`dlv -brave zoo.dl`', titolo='«È possibile?»', testo='sì se la query è vera **in almeno un** *answer set*'),
   caso('si', '`dlv -cautious zoo.dl`', titolo='«È sicuro?»', testo='sì solo se la query è vera **in tutti** gli *answer set*')]),
 {'tipo': 'tabella', 'titolo': 'Le risposte di DLV', 'righe': [
   ['Query', '`-brave`', '`-cautious`'],
   ['`carnivoro(leone)?`', 'Bravely true', 'Cautiously true'],
   ['`diurno(pinguino)?`', 'Bravely true', 'Cautiously **false**'],
   ['`carnivoro(X)?`', 'Leone aquila pinguino serpente delfino', 'Leone aquila pinguino serpente delfino'],
   ['`notturno(X)?`', 'Aquila pinguino', '(Nessuno)']]},
 c.DOM(4),
 c.ERR(4),
 cod('Il programma in più file', ['dlv -brave fatti.dl regole.dl query.dl'],
     note=[['files', 'Un programma lungo si divide in più file: fatti, regole e vincoli, query'], ['terminal', 'DLV li legge tutti insieme, uno dopo l’altro nel comando']]),
]

# 9.5: la domanda «vola il leone?» (scopo: anticipa) nella pagina viene dopo la tabella che già risponde, e dice la stessa cosa
# dell'errore che la segue (not vola(leone) ≠ -vola(leone)): nelle slide resta l'errore (linguaggio-visivo.md, regola 15)
c.usati['dom'].add(2)

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'9.1': 'Che cos’è DLV', '9.2': 'I fatti', '9.3': 'Le regole', '9.4': 'Proprietà delle relazioni',
         '9.5': 'Negazione debole e forte', '9.6': 'Disgiunzione e vincoli', '9.7': 'Le query'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
