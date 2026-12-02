# Slide di Presenta in aula · Capitolo 7 · I limiti della logica classica
# 01/12/2026: rifatte con lo stile «tema» come i cap. 3–6 (references/linguaggio-visivo.md della skill 2): fondo a quadretti,
# titoli nel carattere dei libri di matematica, foto del concetto nel medaglione delle sezioni (pinguino, termometro, Hilbert).
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic, celle con l'iniziale
# maiuscola; stesso ordine della pagina (apertura con i cinque limiti, poi 7.1–7.3). Contenuto = testi/cap-07.md.
# Disegni fatti apposta: le tre domande di Hilbert (celle vuote con «?», il motivo V/F del modulo) e il problema dell'arresto.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
from rendi import evidenzia_dlv
configura(modulo='Logica e IA simbolica')
c = Capitolo(7)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')


# foto delle slide: copie in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def FS(nome, pagina, alt):
    return F('local:assets/foto-slide/cap-07-%s.jpg|https://commons.wikimedia.org/wiki/File:%s' % (nome, pagina), '', alt)


def sez(num, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione (a colori)."""
    return dict(c.SEZ(num, sotto, 'layers'), foto=FS(nome, pagina, alt))


# 7.3 · le tre domande di Hilbert: una riga per domanda, a destra la cella della risposta ancora vuota
def _domanda(y, n, titolo, sotto):
    return ('<rect x="40" y="%d" width="1056" height="112" rx="18" fill="var(--pl-carta)" stroke="var(--brand-600)" stroke-width="3"/>'
            '<text class="f" x="100" y="%d" text-anchor="middle" font-size="56" font-weight="700" fill="var(--pl-k)">%d</text>'
            '<text x="160" y="%d" font-size="31" font-weight="700" fill="var(--ink)">%s</text>'
            '<text x="160" y="%d" font-size="23" fill="var(--ink)">%s</text>'
            '<rect x="962" y="%d" width="104" height="72" rx="12" fill="none" stroke="var(--pl-k)" stroke-width="3" stroke-dasharray="8 6"/>'
            '<text class="f" x="1014" y="%d" text-anchor="middle" font-size="46" font-weight="700" fill="var(--pl-k)">?</text>') % (
        y, y + 76, n, y + 48, titolo, y + 86, sotto, y + 20, y + 72)


HILBERT = ('<svg viewBox="0 0 1136 440" role="img" aria-label="Le tre domande di Hilbert, ognuna con la risposta ancora da scoprire: '
           'con le regole di inferenza si dimostra ogni conclusione che segue dalle premesse? Partendo dagli assiomi, si dimostra ogni affermazione vera? '
           'Esiste un algoritmo che dice sempre se una conclusione segue?">'
           + _domanda(14, 1, 'Le regole bastano?', 'a dimostrare ogni conclusione che segue dalle premesse')
           + '<g class="rv">' + _domanda(162, 2, 'Si dimostra ogni verità?', 'partendo dagli assiomi, ogni affermazione vera') + '</g>'
           + '<g class="rv">' + _domanda(310, 3, 'Un algoritmo che decide?', 'un procedimento meccanico che dica sempre se una conclusione segue') + '</g>'
           + '</svg>')


S = [
 c.COP('Dove la logica classica si ferma'),

 # ------------------------------------------------ 7.1 · eccezioni e non monotonia
 sez('7.1', 'Che cosa fa la logica quando una regola ha delle eccezioni?', 'pinguino', 'Emperor_Penguin_Manchot_empereur.jpg', 'Un pinguino imperatore sul ghiaccio'),
 c.AN('F7.1.1', 'La regola che non finisce mai'),
 c.AN('F7.1.2', 'Un pappagallo vola?'),
 c.DOM(0, risposta=''),
 c.AN('F7.2.1', 'Tweety vola?'),
 definizione('Monotono e non monotono', 'Una logica è **monotona** se ogni conseguenza logica di un insieme di premesse **resta** conseguenza logica quando si **aggiungono premesse nuove**.\n\n'
   'Un ragionamento è **non monotono** se una premessa in più può **far ritirare** una conclusione.',
   [['trending-up', 'La logica classica è monotona'], ['undo-2', 'Il buon senso no']]),
 definizione('Il ragionamento per *default*', 'Il **ragionamento per *default*** è un’inferenza che usa regole valide **in mancanza di informazioni contrarie** e **ritira le conclusioni** quando un’eccezione si presenta.',
   [['bird', '«Gli uccelli volano», di solito'], ['undo-2', 'Ritirata se l’uccello è un pinguino']]),
 definizione('L’ipotesi del mondo chiuso', 'L’**ipotesi del mondo chiuso** è l’assunzione per cui ogni fatto che **non si può ricavare** dalla base di conoscenza si considera **falso**.',
   [['train-front', 'Nell’orario non c’è un treno per Milano alle 10:15: pensiamo che non esista, anche se l’orario non lo dice'], ['door-closed', 'Molti sistemi a regole la usano per dire «a meno che non risulti»']]),
 gettoni('I due problemi, risolti', [], [
   ['list', 'Le eccezioni nella regola', 'la regola dice «a meno che non risulti che **non vola**»; le eccezioni diventano **regole a parte** («i pinguini non volano»…), da aggiungere quando le si scopre'],
   ['bird', 'Le negazioni per ogni uccello', 'con il mondo chiuso basta che ¬Vola(polly) **non risulti**: per Polly basta Uccello(polly)']]),
 c.ERR(0),

 # ------------------------------------------------ 7.2 · parole vaghe e incertezza
 sez('7.2', 'Vero o falso: due valori bastano sempre?', 'termometro', 'Clinical_thermometer_38.7.JPG', 'Un termometro a 38,7 gradi'),
 definizione('La logica *fuzzy*', 'La **logica *fuzzy*** («sfumata») è una **logica non classica** che rinuncia al principio di **bivalenza**: il valore di verità di una proposizione è un **numero reale tra 0 e 1**, il suo **grado di verità**.',
   [['thermometer', 'L’acqua a 39 °C è calda «al 70%»'], ['scale', 'La logica non classica promessa nel capitolo 1']]),
 c.DOM(1),
 c.WG('calda', 'L’acqua è calda?'),
 casi('Il «probabilmente»', [
   caso('no', 'Logica classica', icona='scale', testo='una proposizione è vera o falsa, **non «probabile»**'),
   caso('si', 'Per l’incertezza', icona='percent', testo='i **fattori di certezza** dei sistemi esperti (capitolo 8) e i modelli basati sulle **probabilità**')]),
 definizione('Probabilità', 'La **probabilità** di un evento è un **numero tra 0 e 1** che misura **quanto ci si può aspettare** che l’evento si verifichi: 0 se è impossibile, 1 se è certo.',
   [['percent', '«Domani pioverà»: vera o falsa, ma oggi non si sa. «70% di pioggia» = 0,7'], ['trending-up', 'Cambia con i dati: se il cielo si copre, sale']]),
 c.ERR(1),

 # ------------------------------------------------ 7.3 · i limiti di principio: le tre domande di Hilbert
 sez('7.3', 'Si può ridurre tutta la matematica a un calcolo?', 'hilbert', 'Hilbert.jpg', 'Ritratto di David Hilbert'),
 {'tipo': 'disegno', 'titolo': 'Le tre domande di Hilbert', 'svg': HILBERT},
 casi('Le due strade del capitolo 4', [
   caso('si', 'Conseguenza logica', icona='table', testo='vera **in tutti i casi** in cui lo sono le premesse'),
   caso('si', 'Derivazione', icona='link', testo='una **catena di regole** dalle premesse alla conclusione')]),
 definizione('Logica corretta e completa', 'Una logica, con le sue regole di inferenza, è **corretta** se **tutto ciò che si dimostra** è **conseguenza logica** delle premesse.\n\n'
   'È **completa** se **tutto ciò che è conseguenza logica** delle premesse **si può dimostrare**.',
   [['shield-check', 'Corretta: le regole non sbagliano mai'], ['circle-check', 'Completa: le regole bastano']]),
 c.AN('F7.4.4', 'Corretta e completa'),
 {'tipo': 'linea', 'titolo': 'Prima domanda: sì', 'punti': [
   ['1921', 'Emil Post: la logica proposizionale è **corretta e completa**'],
   ['1929', 'Kurt Gödel: anche la logica dei predicati lo è. Il **secondo ordine** («ogni proprietà», capitolo 6) invece no']]},
 definizione('Teoria', 'Una **teoria** (o sistema di assiomi) è un insieme di formule prese come punto di partenza, gli **assiomi**, da cui si ricavano le altre con le regole di inferenza.\n\n'
   'È **coerente** se non dimostra una formula e anche la sua negazione; è **completa** se, per ogni formula chiusa, dimostra **o la formula o la sua negazione**.',
   [['ruler', 'La geometria di Euclide'], ['book-open', 'Anche una base di conoscenza: fatti e regole fanno da assiomi'], ['triangle-alert', 'Logica completa e teoria completa: due cose diverse']]),
 gettoni('Seconda domanda: no', [], [
   ['1931', 'Il teorema di incompletezza', 'qualunque insieme di assiomi si scelga, resta qualche affermazione vera che **non si dimostra**: ogni teoria coerente **abbastanza potente**, cioè capace di esprimere somme e prodotti di numeri, è **incompleta**'],
   ['circle-help', 'Non un difetto della logica', 'la logica dei predicati è completa; il limite vale per le teorie, anche per le basi di conoscenza abbastanza ricche']],
   foto=c.FO('F7.4.2', 'Kurt Gödel')),
 c.AN('F7.4.8', 'La frase di Gödel'),
 c.ERR(2),
 c.ERR(3),
 definizione('Decidibile e indecidibile', 'Un problema è **decidibile** se esiste un **algoritmo** che, **in ogni caso**, si ferma e risponde correttamente **sì** o **no**; altrimenti è **indecidibile**.\n\n'
   'È **semidecidibile** se un algoritmo risponde **sì** quando la risposta è sì, ma quando è no **può non fermarsi mai**.',
   [['circle-help', 'Il problema: «questa conclusione segue da queste premesse?»']]),
 gettoni('Terza domanda: no', [], [
   ['1936', 'Church e Turing', 'non può esistere un programma che dica sempre se una conclusione segue'],
   ['infinity', 'Il problema dell’arresto', 'Turing partì da qui: nessun programma dice sempre se un programma qualsiasi **si ferma** o **va avanti all’infinito**']],
   foto=c.FO('F7.4.1', 'Alan Turing')),
 c.AN('F7.4.6', 'Cercare una dimostrazione'),
 {'tipo': 'tabella', 'titolo': 'Le tre risposte', 'righe': [
   ['', 'Logica proposizionale', 'Logica dei predicati'],
   ['1. Corretta e completa?', 'Sì (Post, 1921)', 'Sì (Gödel, 1929)'],
   ['2. Dagli assiomi si dimostra ogni affermazione vera?', '**Sì**: non è abbastanza potente da contenere l’aritmetica in nessun modo (il limite di Gödel non si presenta)', '**No**, per le teorie abbastanza potenti da esprimere somme e prodotti di numeri (Gödel, 1931)'],
   ['3. Decidibile?', '**Sì**: la tavola ha 2ⁿ righe e prima o poi risponde', '**No**: solo semidecidibile (Church e Turing, 1936)']]},
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'7.1': 'Eccezioni e non monotonia', '7.2': 'Parole vaghe e incertezza', '7.3': 'I limiti di principio'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

# la foto di Hilbert (F7.4.3) è già nel medaglione dell'apertura del 7.3, dalla copia in assets/foto-slide/
c.usati['fig'].add('F7.4.3')

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
