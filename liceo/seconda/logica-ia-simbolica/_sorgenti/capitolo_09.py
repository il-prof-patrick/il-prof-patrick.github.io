# Capitolo 9 · DLV: costruire una base di conoscenza — scelte della pagina (il testo è quello del brainstorming).
# Era il capitolo 10 fino al 07/11/2026 (10.6 e 10.7 uniti nel 9.6). Tutto il codice è stato provato con il DLV classico
# (build del 17/12/2012, dlv.mingw.exe): answer set, risposte delle query, errori «Rule is not safe» e numeri negativi.
# Filo: che cos'è DLV → fatti → regole → proprietà delle relazioni → i due «non» (e le regole sicure) → più mondi possibili → le query.
# 12/12/2026: tolti imperativo/dichiarativo e lo schema F9.1.1; regole sicure nel 9.5; «sopra» → «dipende_da», niente ricorsione.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F9.3.1': anim_md(9, 'F9.3.1', 'f-dlv', '0 0 720 320',
                      'Un piccolo programma e il suo answer set. Al primo giro scattano le regole di mammifero e uccello, al secondo quella di animale, al terzo quella di carnivoro: il leone è carnivoro. Al quarto giro non cambia niente e DLV si ferma.'),
    'F9.4.1': anim_md(9, 'F9.4.1', 'f-catena', '0 0 720 320',
                      'Aquila, serpente, topo e grano. Al primo giro ogni «mangia» diventa un «dipende_da»; al secondo la regola transitiva ricava che l’aquila dipende dal topo e il serpente dal grano; al terzo che l’aquila dipende dal grano. Al quarto giro niente di nuovo: DLV si ferma.'),
}
SCHEMI = {
    'F9.6.1': schema_js(9, 'F9.6.1', 's-mondi', '0 0 720 290',
                        'La regola «diurno(X) v notturno(X) se uccello(X)» con aquila, canarino e pinguino: otto riquadri, uno per ogni combinazione di sole (diurno) e luna (notturno).'),
    'F9.6.2': schema_js(9, 'F9.6.2', 's-vincolo', '0 0 720 290',
                        'Gli stessi otto mondi: il vincolo «non può essere che un animale che canta di giorno sia notturno» scarta i quattro in cui il canarino ha la luna; restano i quattro in cui ha il sole.'),
}
WIDGET = {'F5.3.1': 'relazioni'}   # il widget e le proprietà delle relazioni erano nel 5.3 fino al 25/11/2026 (il nome della figura resta)

IC = {
    'Il programma e la sua risposta': 'terminal',
    'I connettivi con le regole': 'git-merge',
    'Regole a strati e confronti': 'layers',
    'Le regole sicure': 'shield-check',
    'Le proprietà delle relazioni': 'waypoints',
    'Riflessiva': 'refresh-cw',
    'Simmetrica': 'arrow-left-right',
    'Transitiva': 'repeat',
    'Due «non»': 'circle-slash',
    'Non risulta o è falso?': 'circle-help',
    'La disgiunzione': 'split',
    'I vincoli': 'ban',
    'Query chiuse e aperte': 'search',
    '*Brave* e *cautious*': 'scale',
    'Il programma completo': 'file-code',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(9, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
