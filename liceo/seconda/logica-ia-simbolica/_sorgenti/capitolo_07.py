# Capitolo 7 · I limiti della logica classica — scelte della pagina (il testo è quello del brainstorming).
# Nato il 07/11/2026 dal vecchio 6.5 (eccezioni) e dai vecchi 9.4–9.5. Filo: le eccezioni non finiscono mai → la
# logica classica è monotona, il buon senso no (default, mondo chiuso) → vero e falso non bastano (fuzzy, probabilità)
# → che cosa può fare un algoritmo: correttezza e completezza, decidibilità, incompletezza delle teorie (solo qui).
# 01/12/2026: rifatto in 3 sezioni con 5 limiti (eccezioni, parole vaghe, incertezza, incompletezza, indecidibilità);
# 7.3 col filo delle tre domande di Hilbert; aggiunti probabilità, vago ≠ incerto, problema dell'arresto, tabella dei 5 limiti.
# Animazioni in GSAP come i cap. 4–6 (js_cap07_scene.js), con gli uccelli disegnati.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F7.1.1': anim_md(7, 'F7.1.1', 'f-eccezioni', '0 0 960 460',
                      'La regola «per ogni x, se x è un uccello allora vola» si allunga a ogni passo: non è un pinguino, non è uno struzzo, non è un kiwi, non ha l’ala rotta, non è appena nato… e chissà quante altre eccezioni. Accanto, il conto delle eccezioni scritte: 0, 1, 3, 5 e poi un punto di domanda.'),
    'F7.1.2': anim_md(7, 'F7.1.2', 'f-pappagallo', '0 0 960 460',
                      'Per concludere che il pappagallo Polly vola con la regola classica, la base di conoscenza deve sapere che non è un pinguino, né uno struzzo, né un kiwi, che non ha l’ala rotta, che non è appena nato: cinque fatti negativi per un solo uccello, e lo stesso per ogni altro uccello.'),
    'F7.2.1': anim_md(7, 'F7.2.1', 'f-tweety', '0 0 960 480',
                      'La base di conoscenza sa che Tweety è un uccello e che gli uccelli volano: conclude che Tweety vola. Poi scopre che Tweety è un pinguino e che i pinguini non volano: nella logica classica nasce una contraddizione. Con una regola di default la conclusione «Tweety vola» viene ritirata.'),
    'F7.4.4': anim_md(7, 'F7.4.4', 'f-corcom', '0 0 960 460',
                      'Tabella con quattro formule, q, p e q, p o r, non q, e due colonne: conseguenza logica delle premesse p implica q e p, e derivazione con le regole. Le prime tre hanno sì in entrambe le colonne, non q ha no in entrambe: le due colonne coincidono, la logica è corretta e completa.'),
    'F7.4.8': anim_md(7, 'F7.4.8', 'f-godel', '0 0 960 460',
                      'La frase G dice: questa frase non si può dimostrare dagli assiomi. Se la teoria la dimostrasse, dimostrerebbe una cosa falsa, e con regole corrette non può succedere. Quindi non la dimostra, e allora G è vera: vera ma non dimostrabile. Aggiunta agli assiomi, nasce una nuova frase G primo dello stesso tipo.'),
    'F7.4.6': anim_md(7, 'F7.4.6', 'f-cerca', '0 0 960 460',
                      'Un programma prova le derivazioni una dopo l’altra e controlla la formula che ciascuna ricava dalle premesse. Se la conclusione Vola(tweety) segue, alla quarta derivazione la trova e risponde sì; se la conclusione è Nuota(tweety), che non segue, ricava sempre formule diverse, il conto sale senza fine e la risposta non arriva mai.'),
}
SCHEMI = {}
WIDGET = {'F7.3.1': 'calda'}

IC = {
    "Una regola con un'eccezione": 'list',
    'La logica classica è monotona': 'trending-up',
    'Il ragionamento per *default*': 'bird',
    "L'ipotesi del mondo chiuso": 'door-closed',
    'Le parole vaghe': 'thermometer',
    'Il «probabilmente»': 'percent',
    'Prima domanda: correttezza e completezza': 'circle-check',
    'Terza domanda: decidibile e indecidibile': 'cpu',
    "Seconda domanda: l'incompletezza delle teorie": 'puzzle',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(7, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET, GSAP=True), OUT)
