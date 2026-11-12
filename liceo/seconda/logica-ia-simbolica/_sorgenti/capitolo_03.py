# Capitolo 3 · Tavole di verità — scelte della pagina (il testo è quello del brainstorming).
# Filo (rifatto il 05/11/2026): un enigma si risolve calcolando una formula in tutti i casi (la tavola) → la regola 1
# della casa ha 8 righe e una sola falsa → dalla colonna finale, tre tipi di formule → stessa colonna = equivalenti
# → le equivalenze con un nome sono le leggi, e riscrivono la regola della casa con soli ¬ e ∨.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F3.1.1': anim_md(3, 'F3.1.1', 'f-enigma', '0 0 720 320',
                      'L’enigma dei cavalieri e dei furfanti diventa la formula a ↔ (¬a ∧ ¬b). La tavola si riempie colonna per colonna: a e b, poi ¬a e ¬b, poi ¬a ∧ ¬b, infine la formula, vera solo nella riga a falso, b vero: A è un furfante, B un cavaliere.'),
}
SCHEMI = {
    'F3.1.2': schema_js(3, 'F3.1.2', 's-regola', '0 0 720 340',
                        'La tavola della regola (s ∧ b) → l: otto righe ordinate partendo dal falso, colonne s, b, l, s ∧ b e la formula. La formula è falsa solo nella settima riga, s vero, b vero, l falso: è sera, è buio e la luce non serve.'),
    'F3.2.1': schema_js(3, 'F3.2.1', 's-tre-formule', '0 0 720 260',
                        'Tre tavole: p ∨ ¬p ha la colonna finale tutta vera, è una tautologia; p ∧ ¬p tutta falsa, è una contraddizione; p ∧ q è vera in una riga, è soddisfacibile.'),
    'F3.3.1': schema_js(3, 'F3.3.1', 's-stessa-colonna', '0 0 720 230',
                        'Le tavole di p → q e di ¬p ∨ q hanno la stessa colonna finale, V V F V: le due formule sono equivalenti.'),
    'F3.4.2': dict(html=forma('(s ∧ b) → l|la regola', 'implicazione', '¬(s ∧ b) ∨ l', 'De Morgan', '¬s ∨ ¬b ∨ l|solo ¬ e ∨')),
}
WIDGET = {'F3.4.1': 'leggi'}

# icone dei sotto-titoli (una per idea)
IC = {
    'La tavola di una formula': 'table',
    'Le tre mosse': 'list-ordered',
    'Tre variabili, otto righe': 'rows-3',
    'Sempre, mai, almeno una volta': 'scale',
    'I principi della logica in formule': 'scroll-text',
    'Stessa colonna, stesso significato': 'equal',
    '≡ non è un connettivo': 'equal-not',
    'Equivalenze con un nome': 'tag',
    'Le leggi di De Morgan': 'circle-slash',
    'Riscrivere una regola': 'pencil-line',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(3, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
