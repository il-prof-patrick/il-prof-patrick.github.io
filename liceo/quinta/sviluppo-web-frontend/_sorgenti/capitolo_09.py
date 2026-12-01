# Capitolo 9 · Git, GitHub e pubblicazione — scelte della pagina. Il testo è in testi/cap-09.md (unica fonte, dal 23/11/2026).
# Filo (01/12/2026: prima la teoria, poi la pratica): perché tenere le versioni (controllo di versione, repository, commit) →
# Git e GitHub, locale e remoto, clone/push/pull → unire il lavoro: merge e merge conflict → in pratica con GitHub Desktop →
# pubblicare con GitHub Pages → lavorare in gruppo: risolvere un conflitto e le regole per non crearli.
# Animazioni GSAP in stile infografica (js_cap09_scene.js; kit js_gsap.js e dispositivi js_disegni_web.js), widget a carte.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Sviluppo Web - Front end')

ANIM = {
    'F9.3.3': anim_md(9, 'F9.3.3', 'f-giro', '0 0 960 450',
                      'Giulia modifica index.html e fa il commit, che resta solo nella sua cronologia; con il push il commit arriva su GitHub; Marco fa fetch e vede il commit nuovo, e con il pull il commit arriva anche nella sua cronologia.'),
    'F9.5.1': anim_md(9, 'F9.5.1', 'f-conflitto', '0 0 960 450',
                      'Giulia cambia la riga h1 di style.css in rosso e fa push; Marco, senza pull, cambia la stessa riga in verde e fa commit. Il suo push viene respinto; al pull le due versioni della stessa riga vanno in conflitto. Marco sceglie con Giulia la riga da tenere, toglie i segni del conflitto, fa il commit del merge e il push.'),
}
SCHEMI = {
    'F9.5.2': dict(html=forma('Fetch e pull|l’ultima versione comune', 'si lavora', 'Commit|un messaggio chiaro', 'subito', 'Push|il lavoro è di tutti')),
}
WIDGET = {'F9.5.3': 'conflitto'}
FOTO = {
    'F9.2.1': dict(modo='grande', alt='La pagina del repository octocat/Spoon-Knife su GitHub, con l’elenco dei file e il numero dei commit'),
    'F9.3.1': dict(modo='grande', alt='La finestra Clone a repository di GitHub Desktop con l’elenco dei repository e il campo Local path'),
    'F9.3.2': dict(modo='mg', dove='dopo', tit='Summary e Commit to main', alt='Il riquadro del commit in GitHub Desktop: il messaggio nel campo Summary e il pulsante Commit to main'),
    'F9.4.1': dict(modo='grande', alt='Le impostazioni di GitHub Pages: il branch main e la cartella / (root)'),
    'box9.1': dict(tit='Linus Torvalds', alt='Linus Torvalds, autore di Linux e di Git'),
}
IC = {
    'Clone, push e pull': 'arrow-left-right',
    'Com’è fatto un repository su GitHub': 'book-marked',
    'Creare il repository': 'folder-plus',
    'Collegare la cartella: clone, commit, push e pull': 'refresh-cw',
    'Le CDN': 'globe',
    'Risolvere un conflitto': 'git-merge',
    'Le regole del gruppo': 'users',
}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(9, dict(ANIM=ANIM, SCHEMI=SCHEMI, WIDGET=WIDGET, FOTO=FOTO, IC=IC, ESE=True, GSAP=True), OUT)
