"""Ricostruisce un capitolo: pagina, scene, slide e icone mancanti. Uso: python build.py 01
Per i capitoli che hanno il testo in testi/cap-NN.md controlla anche che pagina e file dicano le stesse cose."""
import subprocess, sys, os
QUI = os.path.dirname(os.path.abspath(__file__))
n = sys.argv[1]
py = sys.executable
ENV = dict(os.environ, PYTHONIOENCODING='utf8')     # senza, «·» negli output degli script rompe la lettura su Windows


def run(*a):
    r = subprocess.run([py, *a], cwd=QUI, capture_output=True, text=True, encoding='utf8', env=ENV)
    print(r.stdout.strip()); print(r.stderr.strip()) if r.returncode else None
    if r.returncode: sys.exit(1)
    return r.stdout.strip()


run('capitolo_%s.py' % n)
if os.path.exists(os.path.join(QUI, 'js_cap%s_scene.js' % n)):
    run('monta_js.py', n, *sys.argv[2:])
run('slide_%s.py' % n)
# il controllo delle icone dà falsi positivi: avvisa, non ferma la costruzione
r = subprocess.run([py, 'controlla_icone.py', n], cwd=QUI, capture_output=True, text=True, encoding='utf8', env=ENV)
mancano = r.stdout.split() if r.returncode == 0 else []
if mancano:
    print('icone mancanti (forse falsi positivi):', ' '.join(mancano))
    r = subprocess.run([py, 'icone.py', '..', *mancano], cwd=QUI, capture_output=True, text=True, encoding='utf8', env=ENV)
    agg = [x for x in r.stdout.splitlines() if 'aggiunte:' in x and 'aggiunte: []' not in x]
    if agg: print(agg[0])
# il testo della pagina deve essere quello di testi/cap-NN.md (stampa le differenze, non ferma)
if os.path.exists(os.path.join(QUI, '..', 'testi', 'cap-%s.md' % n)):
    r = subprocess.run([py, 'controlla_testo.py', n], cwd=QUI, capture_output=True, text=True, encoding='utf8', env=ENV)
    print((r.stdout + r.stderr).strip())
