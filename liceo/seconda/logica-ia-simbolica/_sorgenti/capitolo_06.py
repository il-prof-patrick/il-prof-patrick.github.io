# Capitolo 6 · I quantificatori — scelte della pagina (il testo è quello del brainstorming).
# Filo (07/11/2026): ∀ ed ∃ → tradurre le frasi con «tutti», «nessuno», «qualcuno» → negarle → più quantificatori nella
# stessa frase → ragionare: sostituire la variabile e applicare il modus ponens (il motore inferenziale del cap. 8).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F6.1.1': anim_md(6, 'F6.1.1', 'f-controllore', '0 0 720 330',
                      'Un controllore e sei studenti, il terzo e il quinto senza giustificazione. Per «tutti hanno la giustificazione» si ferma al terzo: basta un controesempio, la frase è falsa. Per «qualcuno ha la giustificazione» si ferma al primo: basta un esempio, la frase è vera.'),
    'F6.4.1': anim_md(6, 'F6.4.1', 'f-compagni', '0 0 720 330',
                      'Sei studenti in tre banchi da due. Con ∀x ∃y ognuno ha il suo compagno di banco: tre coppie. Con ∃y ∀x tutte le frecce vanno verso un solo studente, compagno di banco di tutti: in classe è falso.'),
    'F6.5.1': anim_md(6, 'F6.5.1', 'f-istanza', '0 0 720 310',
                      'La regola «per ogni x, se x è abbonato entra gratis» e il fatto «Anna è abbonata». Primo passo: x diventa anna (istanziazione universale). Secondo: con il modus ponens, Anna entra gratis. Terzo: esiste qualcuno che entra gratis.'),
}
SCHEMI = {
    'F6.3.1': schema_js(6, 'F6.3.1', 's-opposizioni', '0 0 720 380',
                        'Il quadrato delle opposizioni: in alto A «tutti hanno lo smartphone» ed E «nessuno ha lo smartphone», contrarie; in basso I «qualcuno ha lo smartphone» e O «qualcuno non ha lo smartphone». Le diagonali A–O ed E–I collegano le contraddittorie.'),
}
WIDGET = {}

IC = {
    'I due quantificatori': 'users',
    'Un controesempio, un esempio': 'search-check',
    'Variabili vincolate e libere': 'link-2',
    'Le forme categoriche': 'shapes',
    'Due parole che ingannano': 'triangle-alert',
    'Cambiare quantificatore': 'repeat',
    'Il quadrato delle opposizioni': 'square',
    '«Tutti… non…»': 'split',
    'Dalla regola al caso': 'arrow-down-to-dot',
    'Le quattro regole dei quantificatori': 'list-checks',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(6, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
