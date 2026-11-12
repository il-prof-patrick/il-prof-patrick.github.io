# Capitolo 7 · I limiti della logica classica — scelte della pagina (il testo è quello del brainstorming).
# Nato il 07/11/2026 dal vecchio 6.5 (eccezioni) e dai vecchi 9.4–9.5. Filo: le eccezioni non finiscono mai → la
# logica classica è monotona, il buon senso no (default, mondo chiuso) → vero e falso non bastano (fuzzy, probabilità)
# → che cosa può fare un algoritmo: correttezza e completezza, decidibilità, incompletezza delle teorie (solo qui).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F7.1.1': anim_md(7, 'F7.1.1', 'f-eccezioni', '0 0 720 310',
                      'La regola «per ogni x, se x è un uccello allora vola» si allunga a ogni passo: non è un pinguino, non è uno struzzo, non è un kiwi, non ha l’ala rotta, non è appena nato… e chissà quante altre eccezioni.'),
    'F7.2.1': anim_md(7, 'F7.2.1', 'f-tweety', '0 0 720 320',
                      'La base di conoscenza sa che Tweety è un uccello e che gli uccelli volano: conclude che Tweety vola. Poi scopre che Tweety è un pinguino e che i pinguini non volano: nella logica classica nasce una contraddizione. Con una regola di default la conclusione «Tweety vola» viene ritirata.'),
}
SCHEMI = {}
WIDGET = {'F7.3.1': 'calda'}

IC = {
    'La logica classica è monotona': 'trending-up',
    'Il ragionamento per *default*': 'bird',
    "L'ipotesi del mondo chiuso": 'door-closed',
    'Le parole vaghe': 'thermometer',
    'Il «probabilmente»': 'percent',
    'Correttezza e completezza': 'circle-check',
    'Decidibile e indecidibile': 'cpu',
    "L'incompletezza delle teorie": 'puzzle',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(7, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
