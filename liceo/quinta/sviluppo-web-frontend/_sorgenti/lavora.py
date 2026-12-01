"""Per lavorare sul testo: apre il sito in locale e, ogni volta che salvi un testi/cap-NN.md, rifà quel capitolo
(pagina, scene, slide) e la pagina aperta nel browser si ricarica da sola.
Uso: python lavora.py [porta]        (si ferma con Ctrl+C)
Il codice che ricarica la pagina lo aggiunge questo server mentre la manda al browser: non è nei file .html,
quindi online non c'è. Errori e avvisi compaiono qui nella console e in una fascia rossa in fondo alla pagina."""
import http.server, json, os, re, subprocess, sys, threading, time, webbrowser
from datetime import datetime

QUI = os.path.dirname(os.path.abspath(__file__))
TESTI = os.path.join(QUI, '..', 'testi')
RADICE = os.path.abspath(os.path.join(QUI, '..', '..', '..', '..'))
MODULO = os.path.relpath(os.path.join(QUI, '..'), RADICE).replace(os.sep, '/')
STATO = {'v': 0, 'msg': ''}
# righe dell'uscita di build.py che vanno mostrate anche nella pagina
PROBLEMI = re.compile(r'non è nella pagina|non viene da|figura da realizzare|MANCANO|Error|Errore|errore|Traceback', re.I)

RICARICA = b'''<script>(function(){var v=null;function c(){fetch('/__versione',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
if(v!==null&&d.v!==v){location.reload();return}v=d.v;var f=document.getElementById('__lavora');
if(d.msg){if(!f){f=document.createElement('pre');f.id='__lavora';f.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;margin:0;max-height:40vh;overflow:auto;background:#7a1f1f;color:#fff;font:13px/1.45 monospace;padding:8px 14px;white-space:pre-wrap';document.body.appendChild(f)}f.textContent=d.msg}
else if(f)f.remove()}).catch(function(){})}setInterval(c,1000);c()})();</script>'''


def con_ricarica(h: bytes) -> bytes:
    """La pagina con lo script che la ricarica dopo ogni ricostruzione (solo in locale)."""
    i = h.rfind(b'</body>')
    return h if i < 0 else h[:i] + RICARICA + h[i:]


def date_testi() -> dict:
    return {f[4:6]: os.path.getmtime(os.path.join(TESTI, f)) for f in os.listdir(TESTI) if re.fullmatch(r'cap-\d\d\.md', f)}


def capitoli_cambiati(prima: dict, ora: dict) -> list:
    return sorted(n for n, t in ora.items() if prima.get(n) != t)


def costruisci(n):
    print('\n[%s] cap-%s.md salvato: ricostruisco…' % (datetime.now().strftime('%H:%M:%S'), n), flush=True)
    r = subprocess.run([sys.executable, 'build.py', n], cwd=QUI, capture_output=True, text=True, encoding='utf8',
                       env=dict(os.environ, PYTHONIOENCODING='utf8'))
    uscita = (r.stdout + r.stderr).strip()
    # le icone sono affare di chi disegna, non del testo: quella riga resta solo in «python build.py NN»
    righe = [x for x in uscita.split('\n') if x.strip() and not x.startswith(('scritto ', 'icone mancanti'))]
    if r.returncode:     # costruzione fallita: l'ultima riga dell'errore dice file e riga, il resto è per chi programma
        STATO['msg'] = 'cap-%s.md: la pagina NON è stata rifatta.\n%s' % (n, uscita.strip().split('\n')[-1].replace('ValueError: ', ''))
        print('  ' + STATO['msg'].replace('\n', '\n  ') + '\n  (dettagli: python build.py %s)' % n, flush=True)
    else:
        print('\n'.join('  ' + x for x in righe) or '  fatto', flush=True)
        STATO['msg'] = '\n'.join(x for x in righe if PROBLEMI.search(x))
    STATO['v'] += 1


def guarda():
    prima = date_testi()
    while True:
        time.sleep(0.5)
        try:
            ora = date_testi()
            for n in capitoli_cambiati(prima, ora): costruisci(n)
            prima = ora
        except Exception as e:      # il server non deve mai fermarsi
            print('  errore:', e, flush=True)


class Pagine(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=RADICE, **k)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')     # sempre l'ultima versione (anche aula.js e le scene)
        super().end_headers()

    def do_GET(self):
        p = self.path.split('?')[0].split('#')[0]
        if p == '/__versione': return self.manda(json.dumps(STATO).encode(), 'application/json')
        if p.endswith('.html'):
            f = self.translate_path(p)
            if os.path.isfile(f): return self.manda(con_ricarica(open(f, 'rb').read()), 'text/html; charset=utf-8')
        super().do_GET()

    def manda(self, corpo, tipo):
        self.send_response(200); self.send_header('Content-Type', tipo); self.send_header('Content-Length', str(len(corpo)))
        self.end_headers(); self.wfile.write(corpo)

    def log_message(self, *a): pass


class Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = False      # su Windows il riuso farebbe partire due lavora.py sulla stessa porta
    daemon_threads = True


def server(porta):
    return Server(('127.0.0.1', porta), Pagine)


if __name__ == '__main__':
    try: sys.stdout.reconfigure(encoding='utf-8')
    except Exception: pass
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    try:
        srv = server(porta)
    except OSError:
        sys.exit('La porta %d è già in uso: forse lavora.py è già aperto in un altro terminale. Oppure: python lavora.py 8001' % porta)
    url = 'http://localhost:%d/%s/index.html' % (porta, MODULO)
    threading.Thread(target=guarda, daemon=True).start()
    print('Sito in locale: %s\nModifica i file in %s: a ogni salvataggio il capitolo si rifà da solo. Ctrl+C per fermare.'
          % (url, os.path.abspath(TESTI)), flush=True)
    webbrowser.open(url)
    try: srv.serve_forever()
    except KeyboardInterrupt: print('\nFermato.')
