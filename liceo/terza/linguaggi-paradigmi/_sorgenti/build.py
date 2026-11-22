"""Ricostruisce un capitolo: pagina, scene, slide e icone mancanti. Uso: python build.py 04"""
import subprocess, sys, os
QUI = os.path.dirname(os.path.abspath(__file__))
n = sys.argv[1]
py = sys.executable
os.environ['PYTHONIOENCODING'] = 'utf-8'   # su Windows gli script figli stampano in cp1252 e la lettura in utf8 si rompe
def run(*a):
    r = subprocess.run([py, *a], cwd=QUI, capture_output=True, text=True, encoding='utf8')
    print(r.stdout.strip()); print(r.stderr.strip()) if r.returncode else None
    if r.returncode: sys.exit(1)
    return r.stdout.strip()
run('capitolo_%s.py' % n)
if os.path.exists(os.path.join(QUI, 'js_cap%s_scene.js' % n)):
    extra = [x for x in sys.argv[2:]]
    run('monta_js.py', n, *extra)
run('slide_%s.py' % n)
# il controllo delle icone dà falsi positivi («p», «sintassi»): avvisa, non ferma la costruzione
r = subprocess.run([py, 'controlla_icone.py', n], cwd=QUI, capture_output=True, text=True, encoding='utf8')
mancano = r.stdout.split() if r.returncode == 0 else []
if mancano:
    print('icone mancanti (forse falsi positivi):', ' '.join(mancano))
    r = subprocess.run([py, 'icone.py', '..', *mancano], cwd=QUI, capture_output=True, text=True, encoding='utf8')
    agg = [x for x in r.stdout.splitlines() if 'aggiunte:' in x and 'aggiunte: []' not in x]
    if agg: print(agg[0])
# il testo della pagina deve essere quello di testi/cap-NN.md (stampa le differenze, non ferma)
r = subprocess.run([py, 'controlla_testo.py', n], cwd=QUI, capture_output=True, text=True, encoding='utf8')
print((r.stdout + r.stderr).strip())
