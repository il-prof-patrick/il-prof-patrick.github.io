# Capitolo 4 · Implicazione e ragionamenti — scelte della pagina (il testo è quello del brainstorming).
# Filo (rifatto il 07/11/2026): che cosa basta e che cosa serve in p → q → le frasi che le somigliano, e quale dice la
# stessa cosa → la conseguenza logica e gli schemi sempre validi (regole di inferenza) → in fila: la derivazione →
# gli schemi che sembrano regole ma non lo sono: le fallacie → oltre la deduzione: induzione e abduzione.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')
import disegni_cap04 as D

ANIM = {
    'F4.4.1': anim_md(4, 'F4.4.1', 'f-detective', '0 0 960 470',
                      'Quattro indizi di un furto, scritti anche in formula. Con il modus tollens dagli indizi 2 e 3 si ricava «non dalla porta»; con il sillogismo disgiuntivo dagli indizi 1 e 5 «dalla finestra»; con il modus ponens dagli indizi 4 e 6 «impronte in giardino».'),
    'F4.6.1': anim_md(4, 'F4.6.1', 'f-fagioli', '0 0 960 440',
                      'Un sacco di fagioli e tre schede: regola, caso, risultato. La deduzione ricava il risultato da regola e caso ed è certa; l’induzione ricava la regola da caso e risultato, l’abduzione il caso da regola e risultato: sono solo probabili.'),
    'F4.6.2': anim_md(4, 'F4.6.2', 'f-tacchino', '0 0 960 440',
                      'Un tacchino in una fattoria riceve il cibo ogni giorno alle 9, con la pioggia e con il sole: dopo 300 giorni è sicurissimo della sua regola. Il 24 dicembre il cibo non arriva e il tacchino finisce sulla tavola di Natale.'),
}
# schemi nello stile infografica della pipeline di ML: SVG in linea scritti da disegni_cap04.py (aria e scritte stanno lì)
def disegno(fid, id, f):
    return dict(id=id, titolo=virgolette(figura_md(4, fid)['titolo']), svg=f())
SCHEMI = {
    'F4.1.1': disegno('F4.1.1', 's-roma', D.roma),
    'F4.2.1': disegno('F4.2.1', 's-quadrato', D.quadrato),
    'F4.3.1': disegno('F4.3.1', 's-mp', D.mp),
    'F4.3.3': disegno('F4.3.3', 's-dsill', D.dsill),
    'F4.5.1': disegno('F4.5.1', 's-contro', D.contro),
}
WIDGET = {'F4.4.2': 'regole', 'F4.5.2': 'fallacie'}

IC = {
    'Che cosa basta e che cosa serve': 'key-round',
    'Necessaria e sufficiente insieme': 'arrow-left-right',
    "Tre frasi che somigliano a un'implicazione": 'shuffle',
    'Solo la contronominale': 'equal',
    'La conseguenza logica': 'table',
    'Il controesempio': 'circle-x',
    'Con qualunque connettivo': 'blend',
    'Gli stampi sempre validi': 'stamp',
    'Una catena di regole': 'link',
    'Ragionamenti che sembrano validi': 'triangle-alert',
    'Le fallacie formali': 'shapes',
    'Le fallacie informali': 'message-circle-warning',
    "Le fallacie e l'IA": 'bot',
    'Tre tipi di inferenza': 'split',
    "Il limite dell'induzione": 'bird',
    'I tre ragionamenti a confronto': 'columns-3',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(4, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET, GSAP=True), OUT)
