# Slide di Presenta in aula · Capitolo 5 · La logica dei predicati
# 25/11/2026: rifatte con lo stile «tema» come i cap. 3 e 4 (references/linguaggio-visivo.md della skill 2): fondo a quadretti,
# titoli nel carattere dei libri di matematica, fili con un verso, foto del concetto nel medaglione delle sezioni.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic; stesso ordine della pagina;
# schema solo dove mostra ciò che le parole non mostrano (il verso della relazione quando si scambiano gli argomenti).
# Contenuto = testi/cap-05.md. Le proprietà delle relazioni (ex 5.3) sono passate nel 9.4 con il loro widget.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(5)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F5.4.1')   # lo schema in una riga della formula aperta è il flusso qui sotto
c.usati['err'].add(0)          # «l'ordine degli argomenti conta»: lo dicono già il disegno e la domanda (regola 15)


# foto delle slide: copie da 960 px in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def FS(nome, pagina, alt):
    return F('local:assets/foto-slide/cap-05-%s.jpg|https://commons.wikimedia.org/wiki/File:%s' % (nome, pagina), '', alt)


def sez(num, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=FS(nome, pagina, alt))


FRECCIA = '<marker id="%s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="%s"/></marker>'


def riga_ordine(y, primo, secondo):
    """Una formula Genitore(primo, secondo) e, a destra, la freccia dal primo argomento al secondo."""
    X = {'anna': 700, 'marco': 1000}
    x1, x2 = X[primo], X[secondo]
    d = 1 if x2 > x1 else -1
    return ('<rect x="40" y="%d" width="500" height="84" rx="42" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>'
            '<text class="f" x="290" y="%d" text-anchor="middle" font-size="36" fill="var(--ink)">Genitore(<tspan font-weight="700" fill="var(--pl-k)">%s</tspan>, %s)</text>'
            '<circle cx="700" cy="%d" r="54" fill="%s" stroke="var(--brand-600)" stroke-width="3"/><text x="700" y="%d" text-anchor="middle" font-size="25" font-weight="600" fill="var(--ink)">Anna</text>'
            '<circle cx="1000" cy="%d" r="54" fill="%s" stroke="var(--brand-600)" stroke-width="3"/><text x="1000" y="%d" text-anchor="middle" font-size="25" font-weight="600" fill="var(--ink)">Marco</text>'
            '<path d="M%d %d H%d" stroke="var(--brand-600)" stroke-width="4" marker-end="url(#or-fr)"/>'
            '<text x="850" y="%d" text-anchor="middle" font-size="22" fill="var(--pl-k)">è genitore di</text>') % (
        y - 42, y + 12, primo, secondo,
        y, 'var(--pl-tinta)' if primo == 'anna' else 'var(--pl-carta)', y + 9,
        y, 'var(--pl-tinta)' if primo == 'marco' else 'var(--pl-carta)', y + 9,
        x1 + 58 * d, y, x2 - 62 * d, y - 18)


# 5.2 · l'ordine degli argomenti: la stessa coppia, il verso della relazione si rovescia
ORDINE = ('<svg viewBox="0 0 1136 440" role="img" aria-label="Genitore(anna, marco): la freccia va da Anna a Marco, Anna è genitore di Marco. '
          'Genitore(marco, anna): la freccia va da Marco ad Anna. Le due formule sono diverse: l’ordine degli argomenti conta.">'
          '<defs>' + FRECCIA % ('or-fr', 'var(--brand-600)') + '</defs>' + riga_ordine(90, 'anna', 'marco') +
          '<g class="rv">' + riga_ordine(270, 'marco', 'anna') +
          '<text x="290" y="196" text-anchor="middle" font-size="52" font-weight="700" fill="var(--errore-ink)">≠</text></g>'
          '<g class="rv"><text class="f" x="568" y="412" text-anchor="middle" font-size="34" fill="var(--ink)">L’<tspan font-weight="700" fill="var(--pl-k)">ordine degli argomenti</tspan> conta</text></g>'
          '</svg>')

S = [
 c.COP('Oggetti, proprietà e relazioni'),

 # ------------------------------------------------ 5.1 · quando le proposizioni non bastano
 sez('5.1', 'Che cosa non vede la logica proposizionale dentro una frase?', 'scatola', 'Open_Cardboard_Moving_Box_(32067347137).jpg', 'Una scatola di cartone aperta'),
 c.AN('F5.1.1', 'Aprire i blocchi'),
 definizione('La logica dei predicati',
   'La **logica dei predicati** (o **logica del primo ordine**) è la parte della logica classica che **analizza la struttura interna delle proposizioni**.\n\n'
   'Vi distingue gli **oggetti** di cui si parla, le loro **proprietà** e le **relazioni** tra loro, e con i **quantificatori** («per ogni», «esiste», capitolo 6) parla di molti oggetti in una volta.',
   [['layers', '«Del primo ordine»: i quantificatori parlano soltanto di **oggetti**, non di proprietà (quello è il **secondo ordine**)']]),
 casi('Una sola regola per tutti', [
   caso('no', 'Logica proposizionale', icona='list', testo='una proposizione per ogni persona, «Marco è in casa», «Anna è in casa», «Luca è in casa»…, e **una regola diversa per ciascuna**'),
   caso('si', 'Logica dei predicati', titolo='InCasa(x)', testo='**una sola regola vale per tutti**: per questo le basi di conoscenza si scrivono con la logica dei predicati')],
   aClic=True),

 # ------------------------------------------------ 5.2 · il linguaggio dei predicati
 sez('5.2', 'Per parlare di oggetti servono simboli nuovi: quali?', 'genitore', 'Mother_and_Son_in_Namibia.jpg', 'Una madre con il suo bambino'),
 definizione('I simboli della logica dei predicati',
   'Una **costante** è un simbolo che indica **un oggetto determinato**.\n\n'
   'Una **variabile** è un simbolo che può indicare **un oggetto qualsiasi**.\n\n'
   'Un **predicato** è un simbolo che, applicato a un numero fissato di argomenti, forma una frase vera o falsa: con un argomento esprime una **proprietà**, con più argomenti una **relazione**.',
   [['tag', 'Costanti: anna, roma, 7 · con la minuscola'], ['variable', 'Variabili: x, y, z · come la x in algebra'], ['shapes', 'Predicati: Abbonato(anna), Genitore(anna, marco) · con la maiuscola']]),
 c.SC('F5.2.1', 'Il predicato e i suoi argomenti'),
 {'tipo': 'tabella', 'titolo': 'Uno, due, tre argomenti', 'fissa': 1, 'righe': [
   ['Argomenti', 'Esempio', 'Che cosa dice'],
   ['1 (proprietà)', 'Abbonato(anna)', 'Anna è abbonata'],
   ['2 (relazione)', 'Genitore(anna, marco)', 'Anna è genitore di Marco'],
   ['3 (relazione)', 'Tra(firenze, bologna, roma)', 'Firenze sta tra Bologna e Roma']]},
 {'tipo': 'disegno', 'titolo': 'L’ordine degli argomenti', 'svg': ORDINE},
 c.DOM(0),
 gettoni('Frege e la nascita della logica moderna', [], [
   ['1848–1925', 'Il matematico tedesco Gottlob Frege', 'il fondatore della logica moderna'],
   ['1879', 'L’*Ideografia*', 'inventa la logica dei predicati e i quantificatori: «tutti» e «qualcuno» scritti con simboli']],
   foto=c.FOBOX('5.2', 'Gottlob Frege'), occhiello='Nella storia'),
 gettoni('Peano e i simboli della matematica', [], [
   ['1858–1932', 'Il matematico italiano Giuseppe Peano', 'professore a Torino: voleva scrivere tutta la matematica con simboli precisi'],
   ['sigma', '∈ ed ∃: segni che usiamo ancora oggi', '«appartiene a» ed «esiste»'],
   ['users', 'Bertrand Russell', 'quello del paradosso del barbiere, partì dai lavori di Frege e Peano']],
   foto=c.FOBOX('5.2', 'Giuseppe Peano', k=1), occhiello='Nella storia'),

 # ------------------------------------------------ 5.3 · formule aperte e insiemi
 sez('5.3', '«x è maggiore di 3»: è vera o falsa?', 'puzzle', 'Jigsaw_puzzle_in_progress.jpg', 'Un puzzle a metà, con i buchi dei pezzi mancanti'),
 definizione('La formula aperta',
   'Una **formula aperta** è una formula in cui compare almeno una **variabile non legata** da «per ogni» o da «esiste» (una variabile *libera*, capitolo 6).\n\n'
   '**Non è una proposizione**, ma **lo diventa** quando al posto di ogni variabile si mette un oggetto del dominio.',
   [['circle-check', '«7 è maggiore di 3»: vera'], ['circle-x', '«2 è maggiore di 3»: falsa']]),
 flusso('Dalla formula aperta alla proposizione', [
   nd('x è maggiore di 3', 'formula aperta: né vera né falsa', 'square-dashed'),
   nd('7 è maggiore di 3', 'proposizione: **vera**', 'circle-check', tono='fine')],
   frecce=['x = 7']),
 {'tipo': 'tabella', 'titolo': 'I connettivi come operazioni tra insiemi', 'fissa': 0, 'righe': [
   ['Connettivo', 'Operazione tra insiemi', 'Nel diagramma'],
   ['P(x) ∧ Q(x)', 'intersezione P ∩ Q', 'la parte comune ai due cerchi'],
   ['P(x) ∨ Q(x)', 'unione P ∪ Q', 'tutto ciò che sta in almeno un cerchio'],
   ['¬P(x)', 'complementare', 'tutto ciò che sta fuori dal cerchio P'],
   ['P(x) ⊕ Q(x)', 'differenza simmetrica', 'i due cerchi senza la parte comune'],
   ['P(x) → Q(x) per ogni x', 'inclusione P ⊆ Q', 'il cerchio P sta dentro il cerchio Q: Roma dentro l’Italia (capitolo 4)']]},
 c.AN('F5.4.2', 'La classe e gli insiemi'),
 c.ERR(1),

 # ------------------------------------------------ 5.4 · interpretazioni e mondi
 sez('5.4', 'La stessa formula può essere vera in un mondo e falsa in un altro?', 'blocchi', 'Two_sets_of_wooden_unit_blocks.jpeg', 'Blocchi di legno da costruzione'),
 definizione('L’interpretazione', 'Un’**interpretazione** è la scelta di un **dominio** e di un **significato** per i simboli: a ogni costante si assegna un **oggetto** del dominio, a ogni predicato la **proprietà** o la **relazione** che esprime.',
   [['moon', 'InCasa(marco) è vera stasera'], ['sun', 'e falsa domattina'], ['table', 'Nella logica proposizionale: una riga della tavola di verità']]),
 flusso('Una base di conoscenza descrive un mondo', [
   nd('Il mondo', 'una casa, una famiglia, uno zoo', 'globe'),
   nd('La descrizione', 'un elenco di formule **vere in quel mondo**', 'list'),
   nd('Il ragionamento', 'sulla descrizione, non sul mondo reale: se è **sbagliata o incompleta**, anche le conclusioni lo saranno', 'cog', tono='fine')]),
 {'tipo': 'foto', 'titolo': '*Tarski’s World*', 'foto': [c.FO('F5.5.1', 'Tarski’s World')]},
 c.WG('blocchi', 'Il mondo dei blocchi'),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'5.1': 'La logica dei predicati', '5.2': 'Il linguaggio dei predicati', '5.3': 'Formule aperte e insiemi', '5.4': 'Interpretazioni e mondi'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
