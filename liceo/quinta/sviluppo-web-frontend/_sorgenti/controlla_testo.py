"""Controlla che il testo di testi/cap-NN.md e quello della pagina capitolo-NN.html coincidano: stesse parole, stesso ordine.
Segnala le frasi del file che non sono nella pagina e il testo della pagina (paragrafi, elenchi, titoli, celle) che non viene
dal file. Non contano: grassetti e corsivi, virgolette e apostrofi tipografici, punteggiatura, maiuscole, le etichette fisse
dei riquadri; restano fuori i disegni (svg, schemi in una riga) e le indicazioni per chi realizza le figure.
Uso: python controlla_testo.py NN [cartella delle pagine]   (non si ferma mai: stampa e basta)"""
import html as H, os, re, sys
from html.parser import HTMLParser
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leggi_md import leggi_capitolo

QUI = os.path.dirname(os.path.abspath(__file__))
# parole fisse che la pagina aggiunge da sé (etichette dei riquadri, navigazione)
ETICHETTE = ['In altre parole', 'Concetto', 'Esempio', 'Nella storia', 'Ricorda', 'Errore tipico', 'Domanda per la classe', 'Prova tu', 'Sotto il cofano', 'In laboratorio', 'Per la pratica · non per la verifica']


def norma(s):
    """Solo parole e simboli, minuscole, uno spazio tra l'una e l'altra."""
    s = re.sub(r'\[([^\]]+)\]\(\S+?\)', r'\1', s)                 # link markdown → testo
    s = H.unescape(s).replace('’', "'").replace('‘', "'")
    s = re.sub(r'<br\s*/?>', ' ', s)                                 # due facce di una cella di tabella
    s = re.sub(r'[*`_$«»“”"\'.,;:!?()\[\]—–\-·…/∴=]', ' ', s.lower())   # «=»: nel codice colorato i pezzi di lang="it" sono separati
    return ' '.join(s.split())


def mancanti(frasi, pagina):
    """Le frasi (testo del file) che non compaiono nel testo della pagina."""
    p = ' ' + norma(pagina) + ' '
    return [f for f in frasi if norma(f) and ' ' + norma(f) + ' ' not in p]


def frasi_file(C):
    """Tutto il testo del capitolo che deve arrivare sulla pagina (e, a parte, i titoli degli schemi, che possono mancare)."""
    out, soli_titoli = [C['titolo']], []
    def riquadro(x):
        for par in re.split(r'\n\s*\n', x.strip()):
            for r in par.split('\n'):
                r = r.strip()
                if r: out.append(r[2:] if r.startswith('- ') else r)
    for S in C['sezioni']:
        out.append(S['num'] + ' ' + S['titolo'])
        for b in S['blocchi']:
            t = b['t']
            if t in ('p', 'h3'): out.append(b['x'])
            elif t in ('list', 'num'): out += b['items'] + [x for v in b.get('sub', {}).values() for x in v]
            elif t == 'table': out += [c for r in b['rows'] for c in r if c.strip()]
            elif t == 'box':
                if b.get('titolo'): out.append(b['titolo'])
                riquadro(b['x'])
            elif t == 'domanda': out.append(b['q'])
            elif t == 'errore': out += [b['errata'], b['corretta']]
            elif t == 'arg': out += b['premesse'] + b['conclusione']
            elif t == 'quote': out += [r for r in b['righe'] if r.strip()]
            elif t == 'figura' and b['tipo'] == 'animazione': out += [b['titolo'], b['inizio']] + b['passi']
            elif t == 'figura' and b['tipo'] == 'schema': soli_titoli += [b['titolo'], b['x']]   # gli schemi in una riga non hanno titolo; le parole di quelli a tabella sono nella descrizione
            elif t == 'figura' and b['tipo'] == 'disegno': soli_titoli.append(b['titolo'])      # infografica già disegnata: il titolo è sulla pagina
            elif t == 'figura' and b['tipo'] == 'widget':
                out.append(b['titolo'])
                for c in b.get('carte', []): out += [v for k, v in c.items() if k != 'giusta']
                if b.get('fine'): out.append(b['fine'])
    return out + C['ricorda'], soli_titoli


class Pagina(HTMLParser):
    """Testo di <main>, più gli attributi dei widget; a parte, i blocchi (p, li, h2, h3, td, th) fuori dai disegni."""
    BLOCCHI = {'p', 'li', 'h2', 'h3', 'td', 'th'}
    VUOTI = {'br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'use', 'path', 'rect', 'circle', 'line', 'wbr'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.dentro, self.fuori, self.pila, self.testo, self.blocchi, self.attr = False, 0, [], [], [], []

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == 'main': self.dentro = True
        if not self.dentro or tag in self.VUOTI: return
        salta = tag == 'svg' or 'forma' in (a.get('class') or '').split()
        for k in ('data-titolo', 'data-carte', 'data-inizio', 'data-passi'):
            if a.get(k): self.attr.append(re.sub(r'</?[a-z][^>]*>', ' ', a[k]))   # data-inizio può avere <i>…</i>
        self.pila.append((tag, salta, len(self.testo)))
        if salta: self.fuori += 1
        self.testo.append(' ')

    def handle_endtag(self, tag):
        if tag == 'main': self.dentro = False
        if not self.dentro or not self.pila or tag in self.VUOTI: return
        while self.pila:
            t, salta, i = self.pila.pop()
            if salta: self.fuori -= 1
            if t in self.BLOCCHI and not self.fuori and not any(s for _, s, _ in self.pila):
                self.blocchi.append(''.join(self.testo[i:]))
            if t == tag: break
        self.testo.append(' ')

    def handle_data(self, d):
        if self.dentro and not self.fuori: self.testo.append(d)


def controlla(n, cartella=None):
    """(frasi del file che mancano nella pagina, testi della pagina che non vengono dal file)"""
    C = leggi_capitolo(n)
    P = Pagina()
    P.feed(open(os.path.join(cartella or os.path.join(QUI, '..'), 'capitolo-%02d.html' % n), encoding='utf8').read())
    pagina = ''.join(P.testo) + ' ' + ' '.join(P.attr)
    frasi, soli_titoli = frasi_file(C)
    file_tutto = ' ' + norma(' '.join(frasi + soli_titoli)) + ' '
    etich = [norma(e) for e in ETICHETTE]
    estranei = []
    for b in P.blocchi:
        x = norma(b)
        for e in etich:
            if x == e or x.startswith(e + ' '): x = x[len(e) + 1:]
        if x and ' ' + x + ' ' not in file_tutto: estranei.append(' '.join(b.split()))
    return mancanti(frasi, pagina), estranei


if __name__ == '__main__':
    try: sys.stdout.reconfigure(encoding='utf-8')
    except Exception: pass
    n = int(sys.argv[1])
    manca, estranei = controlla(n, sys.argv[2] if len(sys.argv) > 2 else None)
    for f in manca: print('cap-%02d.md → non è nella pagina: %s' % (n, f[:120]))
    for f in estranei: print('capitolo-%02d.html → non viene da cap-%02d.md: %s' % (n, n, f[:120]))
    if not manca and not estranei: print('cap-%02d.md e capitolo-%02d.html dicono le stesse cose' % (n, n))
