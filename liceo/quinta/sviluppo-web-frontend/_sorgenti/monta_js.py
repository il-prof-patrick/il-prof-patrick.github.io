# Compone assets/capitolo-NN.js: scene del capitolo (js_capNN_scene.js) + eventuali widget + chiusura.
# I capitoli con le animazioni GSAP hanno prima il kit (js_gsap.js, una funzione a sé che espone window.GSAPKIT).
import sys, os
QUI = os.path.dirname(os.path.abspath(__file__))
PRIMA = {'01': ['js_gsap.js', 'js_disegni_web.js'], '09': ['js_gsap.js', 'js_disegni_web.js']}
DOPO = {'01': ['js_widget_linguaggi.js'], '09': ['js_widget_carte.js']}     # widget del capitolo, dentro la funzione delle scene
n = sys.argv[1]
testa = ''.join(open(os.path.join(QUI, p), encoding='utf8').read().rstrip('\n') + '\n\n' for p in PRIMA.get(n, []))
parti = [f'js_cap{n}_scene.js'] + (sys.argv[2:] or DOPO.get(n, []))
testo = testa + ''.join(open(os.path.join(QUI, p), encoding='utf8').read().rstrip('\n') + '\n\n' for p in parti) + '})();\n'
open(os.path.join(QUI, '..', 'assets', f'capitolo-{n}.js'), 'w', encoding='utf8', newline='\n').write(testo)
print('scritto assets/capitolo-%s.js' % n, len(testo))
