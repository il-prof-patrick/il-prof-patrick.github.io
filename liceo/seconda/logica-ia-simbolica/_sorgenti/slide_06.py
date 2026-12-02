# Slide di Presenta in aula · Capitolo 6 · I quantificatori
# 25/11/2026: rifatte con lo stile «tema» come i cap. 3–5 (references/linguaggio-visivo.md della skill 2): fondo a quadretti,
# titoli nel carattere dei libri di matematica, foto del concetto nel medaglione delle sezioni.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic; stesso ordine della pagina.
# Contenuto = testi/cap-06.md: senza lettere A, E, I, O, quadrato delle opposizioni e «Tutti… non…» (tolti da Patrick);
# eliminare ∀ e introdurre ∃, ciascuna con la sua animazione (27/11: via introduzione di ∀ ed eliminazione di ∃).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(6)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')


# foto delle slide: copie da 960 px in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def FS(nome, pagina, alt):
    return F('local:assets/foto-slide/cap-06-%s.jpg|https://commons.wikimedia.org/wiki/File:%s' % (nome, pagina), '', alt)


def sez(num, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=FS(nome, pagina, alt))


# 6.5 · il sillogismo di Socrate dimostrato: la regola, la sostituzione della variabile, il modus ponens (una riga per clic)
def _riga(y, eti, formula, col='var(--ink)', peso=''):
    return ('<rect x="230" y="%d" width="676" height="76" rx="38" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>'
            '<text x="210" y="%d" text-anchor="end" font-size="18" font-weight="700" letter-spacing="2" fill="var(--pl-k)">%s</text>'
            '<text class="f" x="568" y="%d" text-anchor="middle" font-size="34"%s fill="%s">%s</text>') % (y - 38, y + 6, eti, y + 12, peso, col, formula)


def _giu(y, testo):
    return ('<path d="M568 %d V%d" stroke="var(--brand-600)" stroke-width="4" marker-end="url(#mo-fr)"/>'
            '<text x="596" y="%d" font-size="22" fill="var(--pl-k)">%s</text>') % (y, y + 40, y + 28, testo)


MOTORE = ('<svg viewBox="0 0 1136 470" role="img" aria-label="La regola per ogni x, se x è un uomo allora è mortale. Si sostituisce x con socrate: '
          'se Socrate è un uomo, è mortale. Con il fatto Uomo(socrate), il modus ponens dà Mortale(socrate). Così lavorano i motori inferenziali e DLV.">'
          '<defs><marker id="mo-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--brand-600)"/></marker></defs>'
          + _riga(50, 'REGOLA', '∀x ( Uomo(x) → Mortale(x) )') +
          '<g class="rv">' + _giu(92, 'x = socrate') + _riga(178, 'CASO', 'Uomo(socrate) → Mortale(socrate)') + '</g>'
          '<g class="rv">' + _giu(220, 'con il fatto Uomo(socrate): <tspan font-style="italic">modus ponens</tspan>') +
          _riga(306, 'CONCLUSIONE', 'Mortale(socrate)', 'var(--pl-k)', ' font-weight="700"') + '</g>'
          '<g class="rv"><text x="568" y="420" text-anchor="middle" font-size="25" fill="var(--ink)">Così lavorano i <tspan font-weight="700" fill="var(--pl-k)">motori inferenziali</tspan> (capitolo 8) e <tspan font-weight="700" fill="var(--pl-k)">DLV</tspan> (capitolo 9):</text>'
          '<text x="568" y="454" text-anchor="middle" font-size="25" fill="var(--ink)">ogni regola con le variabili si applica a tutti i fatti che le corrispondono</text></g>'
          '</svg>')

S = [
 c.COP('«Tutti» e «qualcuno» in formula'),

 # ------------------------------------------------ 6.1 · ∀ ed ∃
 sez('6.1', 'Come si scrivono in formula «tutti» e «qualcuno»?', 'classe', 'Aviano_high_school_students_go_back_to_in_person_learning_(6521135).jpg', 'Studenti in classe, seduti ai banchi'),
 definizione('I quantificatori',
   'Il **quantificatore universale ∀** e il **quantificatore esistenziale ∃** sono simboli che, messi davanti a una variabile x e a una formula, ne formano una nuova.\n\n'
   '**∀x P(x)** è vera se P(x) è vera **per ogni oggetto del dominio**; **∃x P(x)** è vera se lo è **per almeno un oggetto**.',
   [['users', '∀ «per ogni»: una A rovesciata, da *All*'], ['user-check', '∃ «esiste almeno un»: una E rovesciata, da *Exists* (Peano)']]),
 c.AN('F6.1.1', 'Il controllore'),
 casi('Un grande AND, un grande OR', [
   caso('si', '∀ in un dominio finito', titolo='un grande AND', testo='«tutti ce l’hanno» = Anna ce l’ha **e** Bea ce l’ha **e** Carla ce l’ha…'),
   caso('si', '∃ in un dominio finito', titolo='un grande OR', testo='«qualcuno ce l’ha» = Anna **o** Bea **o** Carla…')]),
 definizione('Vincolata, libera, chiusa',
   'Il **campo d’azione** di un quantificatore è la formula a cui si applica. Una variabile è **vincolata** se compare nel campo d’azione di un quantificatore sulla stessa variabile, **libera** altrimenti.\n\n'
   'Una formula **senza variabili libere** si dice **chiusa**: è una **proposizione**, vera o falsa.',
   [['lock', '∀x Giustificato(x): chiusa'], ['tag', 'Giustificato(anna): chiusa'], ['square-dashed', 'Giustificato(x): aperta (capitolo 5)']]),
 anatomia('Variabili vincolate e libere', '∀x Giustificato(x)', [
   ['∀x', 'Quantificatore', 'dice di quali oggetti si parla'],
   ['Giustificato(x)', 'Campo d’azione', 'la formula a cui si applica'],
   ['x', 'Variabile vincolata', 'sta nel campo d’azione di ∀x', 1]]),
 casi('Oggetti, non proprietà', [
   caso('si', 'Primo ordine: sì', icona='user', titolo='«per ogni persona»', testo='la variabile x sta al posto di **oggetti**: Anna, Bea, uno studente del dominio'),
   caso('no', 'Primo ordine: no', icona='layers', titolo='∃P (P(anna) ∧ P(bea))', testo='«Anna e Bea hanno qualcosa in comune»: il quantificatore sta davanti a una **proprietà**. Serve una logica **del secondo ordine**')],
   aClic=True),

 # ------------------------------------------------ 6.2 · tradurre
 sez('6.2', 'Tutti, nessuno, qualcuno: in quanti modi si possono collegare due classi?', 'aristotele', 'Aristotle_Altemps_Inv8575.jpg', 'Busto di Aristotele'),
 definizione('Le forme categoriche',
   'Le **forme categoriche** sono le quattro forme di proposizione che collegano **due classi** con un quantificatore: **universali** («tutti», «nessuno») o **particolari** («qualche»), **affermative** o **negative**.',
   [['history', 'Risalgono ad Aristotele'], ['shapes', 'Quasi tutte le frasi con «tutti», «nessuno», «qualcuno» seguono una delle quattro']]),
 {'tipo': 'tabella', 'titolo': 'Le quattro forme', 'fissa': 2, 'righe': [
   ['Forma', 'Frase', 'Formula'],
   ['universale affermativa', '«Tutti gli studenti sono promossi»', '∀x(Studente(x) → Promosso(x))'],
   ['universale negativa', '«Nessuno studente è bocciato»', '∀x(Studente(x) → ¬Bocciato(x))'],
   ['particolare affermativa', '«Qualche studente è promosso»', '∃x(Studente(x) ∧ Promosso(x))'],
   ['particolare negativa', '«Qualche studente non è promosso»', '∃x(Studente(x) ∧ ¬Promosso(x))']]},
 c.AN('F6.2.1', 'Le quattro forme nel diagramma'),
 casi('∀ va con →, ∃ va con ∧', [
   caso('si', '∀ con →', titolo='∀x(Studente(x) → …)', testo='«**se** qualcosa è uno studente, allora…»: non pretende che tutto il dominio sia fatto di studenti'),
   caso('si', '∃ con ∧', titolo='∃x(Studente(x) ∧ …)', testo='«c’è qualcosa che è uno studente **e**…»')]),
 casi('Due parole che ingannano', [
   caso('forse', '«Solo gli abbonati entrano gratis»', titolo='∀x(EntraGratis(x) → Abbonato(x))', testo='la freccia al contrario: essere abbonato è condizione **necessaria**, come nel capitolo 4'),
   caso('forse', '«Nessuno studente è bocciato»', titolo='¬∃x(Studente(x) ∧ Bocciato(x))', testo='«non esiste uno studente bocciato»: come ∀x(Studente(x) → ¬Bocciato(x))')],
   occhiello='Esempio'),
 c.ERR(0),
 c.ERR(1),

 # ------------------------------------------------ 6.3 · negare
 sez('6.3', 'Qual è il contrario di una frase con «tutti»?', 'telefono', 'Black_smartphone_in_hand_(Unsplash).jpg', 'Uno smartphone in mano'),
 c.DOM(0),
 c.AN('F6.3.2', 'La negazione entra'),
 casi('De Morgan su tutto il dominio', [
   caso('si', 'Capitolo 3', titolo='¬(p ∧ q) ≡ ¬p ∨ ¬q', testo='negando un AND si ottiene un OR delle negazioni'),
   caso('si', 'Con i quantificatori', titolo='¬∀x P(x) ≡ ∃x ¬P(x)', testo='∀ è un grande AND, ∃ un grande OR: è la stessa legge, **allargata a tutto il dominio**')]),

 # ------------------------------------------------ 6.4 · più quantificatori
 sez('6.4', 'Se in una frase i quantificatori sono due, l’ordine conta?', 'valzer', 'Waltz_UMass_Amherst.jpg', 'Una coppia che balla il valzer'),
 c.DOM(1),
 casi('L’ordine dei quantificatori', [
   caso('si', 'A ciascuno la sua', titolo='∀x ∃y Piace(x, y)', testo='per ogni x esiste una y che gli piace: **a ciascuno piace una ragazza**, magari diversa'),
   caso('forse', 'La stessa per tutti', titolo='∃y ∀x Piace(x, y)', testo='esiste una y che piace a ogni x: **c’è una ragazza che piace a tutti**')]),
 c.AN('F6.4.1', 'Una ragazza per ciascuno, una per tutti'),
 c.ERR(2),

 # ------------------------------------------------ 6.5 · ragionare: eliminare ∀, introdurre ∃
 sez('6.5', 'Come si ragiona con le frasi che dicono «tutti» e «qualcuno»?', 'socrate', 'Socrates_Louvre.jpg', 'Busto di Socrate'),
 definizione('Eliminare ∀: l’istanziazione universale',
   'L’**istanziazione universale** (o eliminazione di ∀) è la regola di inferenza che da **∀x P(x)** permette di ricavare **P(c)** per **qualunque costante c**.',
   [['arrow-down', 'da ∀x(Uomo(x) → Mortale(x)) a Uomo(socrate) → Mortale(socrate)']]),
 c.AN('F6.5.1', 'Dalla regola al caso'),
 definizione('Introdurre ∃: la generalizzazione esistenziale',
   'La **generalizzazione esistenziale** (o introduzione di ∃) è la regola di inferenza che da **P(c)**, per una costante c, permette di ricavare **∃x P(x)**.',
   [['arrow-up', 'da EntraGratis(anna) a ∃x EntraGratis(x)']]),
 c.AN('F6.5.2', 'Da Anna a qualcuno'),
 {'tipo': 'disegno', 'titolo': 'Il cuore dei motori inferenziali', 'svg': MOTORE},
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'6.1': '∀ ed ∃', '6.2': 'Tradurre', '6.3': 'Negare i quantificatori', '6.4': 'Più quantificatori', '6.5': 'Ragionare con i quantificatori'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
