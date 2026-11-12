# Capitolo 2 · La logica proposizionale — scelte della pagina (il testo è quello del brainstorming).
# Filo (rifatto il 05/11/2026): le frasi della base di conoscenza sono proposizioni → si smontano in atomiche e connettivi
# (e questo è la logica proposizionale) → ogni connettivo ha la sua tavola → l'implicazione è la regola SE… ALLORA
# → simboli, sintassi e tavole fanno un linguaggio formale: le regole della casa diventano formule.
# La logica classica (i tre principi) è passata nel capitolo 1.4.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F2.4.1': anim_md(2, 'F2.4.1', 'f-promessa', '0 0 720 330',
                      'Il fumetto dice «Se prendi 8, ti porto al cinema». Quattro casi riempiono la tavola dell’implicazione: 8 e cinema, vera; 8 e niente cinema, falsa, l’unico caso; 5 e cinema, vera; 5 e niente cinema, vera.'),
    'F2.4.2': anim_md(2, 'F2.4.2', 'f-numeri', '0 0 720 330',
                      'La regola «se un numero è divisibile per 4, allora è pari» provata con 8, 6 e 7: la riga vero-falso non capita mai, quindi è vera. Rovesciata, «se un numero è pari è divisibile per 4», il 6 è un controesempio e la rende falsa.'),
    'F2.5.1': anim_md(2, 'F2.5.1', 'f-traduci', '0 0 720 290',
                      'La frase «Se è sera e non c’è nessuno in casa, la luce resta spenta» diventa una formula: le atomiche s, m, a; i connettivi se-allora, e, non; poi «se s e non m, allora non a» e infine (s ∧ ¬m) → ¬a.'),
}
SCHEMI = {
    'F2.2.1': schema_js(2, 'F2.2.1', 's-smonta', '0 0 720 250',
                        'La frase «Se piove e non ho l’ombrello, mi bagno»: i connettivi se-allora, e, non in ambra; le proposizioni atomiche piove, ho l’ombrello, mi bagno in verde, con le lettere p, q, r. Sotto: se p e non q, allora r.'),
    'F2.2.2': dict(html=forma('valori delle atomiche|p, q, r: V o F', 'connettivi', 'valore della composta|V o F')),
    'F2.3.1': schema_js(2, 'F2.3.1', 's-circuiti', '0 0 720 260',
                        'Due circuiti con una pila, due interruttori e una lampadina; in entrambi p è chiuso e q è aperto. In serie, cioè uno dopo l’altro, la corrente si ferma a q e la lampadina è spenta: è un AND. In parallelo, su due rami affiancati, la corrente passa da p e la lampadina è accesa: è un OR.'),
    'F2.5.2': dict(html=forma('simboli|variabili, connettivi, parentesi', 'sintassi', 'formula ben formata|(s ∧ b) → l', 'semantica', 'valore di verità|V o F, dalle tavole')),
}
WIDGET = {'F2.1.1': 'proposizione', 'F2.4.3': 'interruttori', 'F2.5.3': 'traduci', 'F2.5.4': 'leggi'}

# icone dei sotto-titoli (una per idea)
IC = {
    'Vero o falso': 'toggle-left',
    'Che cosa non è una proposizione': 'circle-slash',
    'Vero e falso nel computer': 'binary',
    'Atomiche, composte e connettivi': 'puzzle',
    'Le variabili proposizionali': 'variable',
    "Che cos'è la logica proposizionale": 'atom',
    'La tavola di verità': 'table',
    'NOT – negazione': 'circle-slash-2',
    'AND – congiunzione': 'ampersand',
    'OR – disgiunzione inclusiva': 'git-merge',
    'XOR – disgiunzione esclusiva': 'git-fork',
    'I connettivi dentro il computer': 'cpu',
    'Implicazione – «se… allora…»': 'arrow-right',
    'Doppia implicazione – «se e solo se»': 'arrow-left-right',
    'Connettivi nascosti': 'search',
    'Precedenza e parentesi': 'parentheses',
    'Le formule ben formate': 'code',
    'Le regole della casa in formule': 'house',
    'Prova tu: tradurre': 'languages',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(2, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
