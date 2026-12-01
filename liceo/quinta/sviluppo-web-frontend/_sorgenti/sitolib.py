"""sitolib - libreria per generare le pagine del sito didattico e le slide di Presenta in aula.

Uso tipico (vedi examples/capitolo-04/genera_capitolo_04.py):

    import sys; sys.path.insert(0, '<cartella della skill>/scripts')
    from sitolib import *
    configura(modulo='Reti e Internet')
    c = ''
    c += h2('4.1', 'p1', 'La scheda di rete')
    c += mg('Ethernet_pci_card.jpg', 'Scheda di rete Ethernet', 'Testo alternativo')
    c += '  <p>Testo con <b>idea chiave</b>…</p>\\n'
    ...
    scrivi('sito/capitolo-04.html', pagina(4, 'I dispositivi di rete', c, 'capitolo-04.js'))

Foto: chiave 'pexels:<ID>', 'unsplash:photo-<…>' oppure il nome del file su Wikimedia Commons
('Nome_file.jpg'). Le fonti vengono raccolte da sole e stampate in fondo alla pagina.
"""
import hashlib, html as _html, json, re, urllib.parse

CONF = {'modulo': 'Modulo'}
CREDITI = []


def configura(**k):
    CONF.update(k)


# ---------------------------------------------------------------- foto
def _src(f):
    """(url diretto, nome fonte, pagina della foto)"""
    if f.startswith('pexels:'):
        i = f.split(':', 1)[1]
        return (f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w=1200', 'Pexels', f'https://www.pexels.com/photo/{i}/')
    if f.startswith('local:'):
        # file nella cartella del sito (es. immagine preparata a mano): 'local:assets/immagini/nome.png'
        p, _, pag = f[6:].partition('|')
        return (p, 'questo sito', pag or p)
    if f.startswith('web:'):
        # foto trovata con Google Immagini: 'web:<url diretto dell'immagine>|<pagina di origine>'
        url, pag = f[4:].split('|', 1)
        return (url, urllib.parse.urlparse(pag).netloc.replace('www.', ''), pag)
    if f.startswith('unsplash:'):
        i = f.split(':', 1)[1]
        return (f'https://images.unsplash.com/{i}?w=1200&q=80&fm=jpg', 'Unsplash', 'https://unsplash.com/')
    nome = f.replace(' ', '_')
    h = hashlib.md5(nome.encode()).hexdigest()
    return (f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{urllib.parse.quote(nome)}', 'Wikimedia Commons',
            f'https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(nome)}')


def _img(f, alt, lazy=True, cornice=False):
    """Immagine che, cliccata, apre la sua pagina di origine (niente elenco delle fonti in fondo).
    Le foto non si tagliano mai e nel sito tengono le loro proporzioni (cornice=True: riquadro 4:3 con la foto sfocata dietro, non usato)."""
    url, lab, link = _src(f)
    CREDITI.append((alt, lab, link))
    lz = ' loading="lazy"' if lazy else ''
    cls, st = ('fonte cornice', f' style="--sf:url(&quot;{url}&quot;)"') if cornice else ('fonte', '')
    return f'<a class="{cls}"{st} href="{link}" target="_blank" rel="noopener"><img src="{url}" alt="{alt}"{lz} referrerpolicy="no-referrer"></a>'


def mg(f, tit, alt):
    """Foto di riconoscimento: colonna a margine destra, titoletto sotto. Va subito PRIMA del paragrafo che la riguarda."""
    return f'  <figure class="foto-margine">{_img(f, alt, lazy=False)}<figcaption class="foto-tit">{tit}</figcaption></figure>\n'


def grande(f, didascalia, alt):
    """Foto da guardare nei dettagli: grande, centrata nel flusso, con didascalia che dice che cosa osservare."""
    return f'  <figure class="foto-grande">{_img(f, alt, lazy=False, cornice=False)}<figcaption>{didascalia}</figcaption></figure>\n'


def coppia(a, b):
    """Due foto da confrontare affiancate (es. RJ45 e RJ11), ognuna con la sua didascalia: coppia((f, didascalia, alt), (f, didascalia, alt))."""
    return '  <div class="foto-coppia">\n' + ''.join(f'    <figure>{_img(f, alt, lazy=False)}<figcaption>{d}</figcaption></figure>\n' for f, d, alt in (a, b)) + '  </div>\n'


def fl(*foto):
    """Foto dentro un riquadro (storia/esempio/lab), da passare come img=fl(...).
    Una foto: fl(f, tit, alt). Più foto affiancate: fl((f, tit, alt), (f, tit, alt))."""
    if foto and isinstance(foto[0], str):
        foto = (foto,)
    if len(foto) == 1:
        f, tit, alt = foto[0]
        return f'  <figure class="foto-lato dx">{_img(f, alt, lazy=False)}<figcaption class="foto-tit">{tit}</figcaption></figure>\n'
    dentro = ''.join(f'<div class="fl-uno">{_img(f, alt, lazy=False)}<span class="foto-tit">{tit}</span></div>' for f, tit, alt in foto)
    return f'  <figure class="foto-lato dx multi" data-n="{len(foto)}">{dentro}</figure>\n'


def crediti():
    if not CREDITI:
        return ''
    li = ''.join(f'      <li>{a[0].upper() + a[1:]}: <a href="{k}" target="_blank" rel="noopener">{l}</a></li>\n' for a, l, k in CREDITI)
    return f'  <div class="crediti-foto"><p>Fonti delle immagini</p>\n    <ul>\n{li}    </ul>\n  </div>\n'


# ---------------------------------------------------------------- blocchi di testo
def h2(n, id, t):
    return f'\n  <!-- ===================== {n} ===================== -->\n  <h2 id="{id}"><span class="num">{n}</span>{t}</h2>\n'


def tab(rows):
    h = '  <div class="tab"><table>\n    <thead><tr>' + ''.join(f'<th>{c}</th>' for c in rows[0]) + '</tr></thead>\n    <tbody>\n'
    for r in rows[1:]:
        h += '      <tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>\n'
    return h + '    </tbody></table></div>\n'


def box(k, titolo, ic, body, img=''):
    return f'  <div class="box {k}">{img.strip().replace("foto-lato ", "foto-lato testa ")}<h3><i data-ic="{ic}" class="ic-20"></i> {titolo}</h3>\n    {body}</div>\n'


def es(b, img=''): return box('esempio', 'Esempio', 'book-open', '<p>' + b + '</p>', img)
def storia(b, img=''): return box('storia', 'Nella storia', 'history', '<p>' + b + '</p>', img)
def lab(b, img=''): return box('lab', 'In laboratorio', 'users', '<p>' + b + '</p>', img)


def err(errata, corretta):
    """Errore tipico: frase sbagliata (come la direbbe uno studente) + correzione con il perché."""
    return box('errore', 'Errore tipico', 'circle-x', '<p class="err-no">' + errata + '</p>\n    <p class="err-si">' + corretta + '</p>')


def ricorda(items):
    return box('nota', 'Ricorda', 'lightbulb', '<ul>\n' + ''.join(f'      <li>{i}</li>\n' for i in items) + '    </ul>')


def dom(q):
    """Domanda alla classe: nella pagina è nascosta, compare solo nelle slide."""
    return f'  <p class="domanda">{q}</p>\n'


def formula(t):
    return f'  <p class="formula">{t}</p>\n'


# ---------------------------------------------------------------- figure
def anim(id, titolo, inizio, viewbox, aria, passi):
    """Animazione a passi. La scena si disegna in assets/capitolo-NN.js con SCENA.costruisci(id, ...)."""
    li = ''.join(f'        <li>{p}</li>\n' for p in passi)
    return (f'  <figure>\n    <div class="tela passi-anim" id="{id}" data-titolo="{titolo}" data-inizio="{inizio}">\n'
            f'      <svg viewBox="{viewbox}" role="img" aria-label="{aria}"></svg>\n      <ol class="passi-testo">\n{li}      </ol>\n    </div>\n  </figure>\n')


def schema(titolo, svg, id):
    """Schema statico (SVG scritto a mano con le classi della scena). L'id serve per riusarlo nelle slide."""
    return f'  <figure>\n    <div class="tela schema" id="{id}"><p class="passi-titolo">{titolo}</p>\n{svg}\n    </div>\n  </figure>\n'


def widget(nome, titolo=None, dati=None):
    """Widget «Prova tu» registrato in assets/capitolo-NN.js con WIDGET.registra(nome, fn).
    titolo (dal testo del capitolo) sta nell'attributo: resta anche quando le slide copiano il widget."""
    at = f' data-titolo="{_html.escape(titolo)}"' if titolo else ''
    if dati: at += f' data-carte="{_html.escape(json.dumps(dati, ensure_ascii=False))}"'   # carte del widget, dal testo del capitolo
    return f'  <figure>\n    <div class="tela" data-widget="{nome}"{at}></div>\n  </figure>\n'


# ---------------------------------------------------------------- pagina
def _controlla_margine(corpo):
    """Una foto a margine deve avere subito dopo un paragrafo o un elenco: altrimenti resta un buco bianco."""
    righe = corpo.split('\n')
    for i, r in enumerate(righe):
        if 'class="foto-margine"' in r:
            dopo = next((x.strip() for x in righe[i + 1:] if x.strip()), '')
            if not (dopo.startswith('<p') or dopo.startswith('<ul') or dopo.startswith('<ol')) or dopo.startswith('<p class="domanda"'):
                tit = r.split('foto-tit">')[1].split('<')[0] if 'foto-tit">' in r else r[:80]
                raise ValueError(f'Foto a margine «{tit}» senza testo accanto (dopo c\'è: {dopo[:60]}…). '
                                 'Mettila prima di un paragrafo o di un elenco, oppure dentro il riquadro con img=fl(...).')


def pagina(n, titolo, corpo, js):
    L = corpo.split('\n'); out = []
    for l in L:
        if l.startswith('  <h2 '):
            out.append('  <div class="stacco"></div>')
        out.append(l)
    corpo = '\n'.join(out)
    parti = corpo.split('  <div class="stacco"></div>\n')
    corpo = parti[0] + ''.join('  <section class="sez' + (' pratica' if '<!--pratica-->' in p else '') + '">\n' + p + '  </section>\n' for p in parti[1:])
    _controlla_margine(corpo)
    m = CONF['modulo']
    aula = 'capitolo-%02d-aula.js' % n   # le slide sono sempre del capitolo; js può essere condiviso (HTML 2–4)
    return f'''<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{n}. {titolo} · {m}</title>
<link rel="stylesheet" href="assets/sito.css">
</head>
<body data-capitolo="{n}">
<div class="corpo">
<nav class="menu" id="menu" aria-label="Capitoli del modulo"></nav>
<main class="lezione" lang="it">
  <div class="meta"><span><i data-ic="layers" class="ic-16"></i> {m} · Capitolo {n:02d}</span></div>
  <h1>{titolo}</h1>

  <div class="contenuto">
{corpo}
  </div>
  <nav class="fine" data-auto aria-label="Capitoli vicini"></nav>
</main>
</div>
<script src="assets/modulo.js"></script>
<script src="assets/icone.js"></script>
<script src="assets/sito.js"></script>
<script src="assets/scena.js"></script>
<script src="assets/kit.js"></script>
<script src="assets/{js}"></script>
<script src="assets/{aula}"></script>
</body>
</html>
'''


def scrivi(percorso, testo):
    open(percorso, 'w', encoding='utf8', newline='\n').write(testo)
    print('scritto', percorso)


# ---------------------------------------------------------------- slide (Presenta in aula)
def F(key, tit='', alt=''):
    """Foto per le slide."""
    return {'src': _src(key)[0], 'tit': tit, 'alt': alt or tit}


def scrivi_aula(percorso, n, titolo, slide, **extra):
    """Scrive assets/capitolo-NN-aula.js. n come stringa a due cifre ('04'). extra: es. stile='schema' (slide «schema geometrico»)."""
    data = {'modulo': CONF['modulo'], 'n': n, 'titolo': titolo, 'slide': slide, **extra}
    open(percorso, 'w', encoding='utf8', newline='\n').write('window.AULA = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
    print('scritto', percorso, len(slide), 'slide')


# ---------------------------------------------------------------- codice (modulo Sviluppo Web)
_TAG = re.compile(r'(<!--.*?-->)|(<!DOCTYPE[^>]*>)|(</?)([a-zA-Z][\w-]*)((?:\s[^<>]*?)?)(\s?/?>)', re.S)
_ATTR = re.compile(r"""([\w:-]+)(?:(=)("[^"]*"|'[^']*'))?""")


def evidenzia(codice):
    """HTML del codice con i colori (tag, attributi, stringhe, commenti); il testo è già reso innocuo."""
    e = _html.escape
    def attr(m):
        a = m.group(5)
        if not a: return ''
        def una(x):
            if x.group(2): return f'<span class="a">{e(x.group(1))}</span>=<span class="s">{e(x.group(3), quote=False)}</span>'
            return f'<span class="a">{e(x.group(1))}</span>'
        return _ATTR.sub(una, a)
    def tag(m):
        if m.group(1): return f'<span class="c">{e(m.group(1), quote=False)}</span>'
        if m.group(2): return f'<span class="k">{e(m.group(2), quote=False)}</span>'
        return f'<span class="k">{e(m.group(3))}{e(m.group(4))}</span>{attr(m)}<span class="k">{e(m.group(6))}</span>'
    out, pos = [], 0
    for m in _TAG.finditer(codice):
        out.append(e(codice[pos:m.start()], quote=False)); out.append(tag(m)); pos = m.end()
    out.append(e(codice[pos:], quote=False))
    return ''.join(out)


def codice(righe, nome=''):
    """Blocco di codice (elenco di righe o testo) con i colori, rientrato bene."""
    t = righe if isinstance(righe, str) else '\n'.join(righe)
    return f'  <pre class="codice"><code>{evidenzia(rientra(t))}</code></pre>\n'


# ---------------------------------------------------------------- rientri del codice (2 spazi per livello)
_VUOTI = set('area base br col embed hr img input link meta source track wbr'.split())
_TOK = re.compile(r'<!--.*?-->|<(/?)([a-zA-Z][\w-]*)[^<>]*?(/?)>', re.S)


def lingua(t):
    if re.search(r'<[a-zA-Z!/]', t): return 'html'
    return 'css' if re.search(r'\{[^}]*:', t) else 'testo'


def _allinea_commenti(righe, apre):
    """I commenti in fondo a righe consecutive partono tutti dalla stessa colonna."""
    def parti(r):
        i = r.find(apre)
        return (r[:i].rstrip(), r[i:]) if i > 0 and r[:i].strip() else None
    out, k = list(righe), 0
    while k < len(out):
        j = k
        while j < len(out) and parti(out[j]): j += 1
        if j - k >= 2:
            pp = [parti(r) for r in out[k:j]]
            col = max(len(a) for a, _ in pp) + 2
            out[k:j] = [a.ljust(col) + b for a, b in pp]
        k = j + 1
    return out


LARGO = 72   # oltre questa larghezza un tag da solo sulla riga va a capo, un gruppo di attributi per riga


def _a_capo(ind, s, LARGO=LARGO):
    m = re.fullmatch(r'<([a-zA-Z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)+)\s*(/?>)(</\1>)?', s)
    if len(ind) + len(s) <= LARGO or not m: return [ind + s]
    attr = re.findall(r'[\w:-]+(?:="[^"]*")?', m.group(2))
    col = ' ' * (len(ind) + len(m.group(1)) + 2)
    def impacca(largo):
        righe = [ind + '<' + m.group(1) + ' ' + attr[0]]
        for a in attr[1:]:
            if len(righe[-1]) + 1 + len(a) <= largo: righe[-1] += ' ' + a
            else: righe.append(col + a)
        righe[-1] += m.group(3) + (m.group(4) or '')
        return righe
    # righe equilibrate: la larghezza più stretta che non aggiunge righe (niente «required>» da solo in fondo)
    n, largo = len(impacca(LARGO)), LARGO
    while largo > 30 and len(impacca(largo - 1)) == n: largo -= 1
    return impacca(largo)


def _rientra_html(t, largo=LARGO):
    righe = t.split('\n')
    tt = '\n'.join(r.strip() for r in righe)
    # contano solo i tag aperti che hanno la loro chiusura (<option> e <li> senza </…> non aprono un livello)
    pila, conta = {}, []
    for m in _TOK.finditer(tt):
        if not m.group(2): continue
        n, riga = m.group(2).lower(), tt.count('\n', 0, m.start())
        if m.group(1):
            if pila.get(n): conta[pila[n].pop()][1] = True; conta.append([riga, True, -1, m.start()])
        elif not m.group(3) and n not in _VUOTI:
            pila.setdefault(n, []).append(len(conta)); conta.append([riga, False, 1, m.start()])
    inizio = [0]
    for r in righe: inizio.append(inizio[-1] + len(r.strip()) + 1)
    out, d, i = [], 0, 0
    while i < len(righe):
        s = righe[i].strip()
        if not s: out.append(''); i += 1; continue
        # un tag aperto su più righe (attributi a capo): le righe dopo si allineano al primo attributo
        gruppo = [righe[i]]
        while re.search(r'<[a-zA-Z][^>]*$', re.sub(r'<!--.*?-->|<[^<>]*>', '', '\n'.join(g.strip() for g in gruppo))) and i + len(gruppo) < len(righe):
            gruppo.append(righe[i + len(gruppo)])
        tok = [(v, pos) for riga, ok, v, pos in conta if ok and i <= riga < i + len(gruppo)]
        # le chiusure all'inizio della riga la riportano indietro
        fine = inizio[i] + re.match(r'(?:\s*</[a-zA-Z][\w-]*\s*>)*', tt[inizio[i]:]).end()
        lead = sum(1 for v, pos in tok if v < 0 and pos < fine)
        ind = ' ' * (2 * max(0, d - lead))
        out += _a_capo(ind, s, largo) if len(gruppo) == 1 else [ind + s]
        if len(gruppo) > 1:
            m = re.match(r'<[a-zA-Z][\w-]*\s+', s)
            col = len(ind) + (len(m.group(0)) if m else 2)
            base = len(gruppo[0]) - len(gruppo[0].lstrip())
            for g in gruppo[1:]:
                rel = len(g) - len(g.lstrip()) - base   # rientro scritto a mano più profondo (es. valori di srcset): resta
                out.append(' ' * max(col, len(ind) + rel) + g.strip())
        d = max(0, d + sum(v for v, _ in tok)); i += len(gruppo)
    return '\n'.join(_allinea_commenti(out, '<!--'))


def _rientra_css(t):
    out, d, commento, dentro = [], 0, False, False
    for r in t.split('\n'):
        s = r.strip()
        if commento:                        # dentro un commento su più righe: com'è
            out.append(r); commento = '*/' not in r; continue
        if not s: out.append(''); continue
        nudo = re.sub(r'/\*.*?\*/|"[^"]*"|\'[^\']*\'', '', s).strip()
        if '/*' in nudo: commento = True; nudo = nudo.split('/*')[0].strip()
        ind = 2 * max(0, d - (1 if nudo.startswith('}') else 0))
        if dentro and nudo and not nudo.startswith('}'):   # una dichiarazione che continua a capo
            ind = max(ind + 2, len(r) - len(r.lstrip()))
        out.append(' ' * ind + s)
        d = max(0, d + nudo.count('{') - nudo.count('}'))
        dentro = d > 0 and bool(nudo) and nudo[-1] not in ';{}'
    return '\n'.join(_allinea_commenti(out, '/*'))


def rientra(t, ling=None, largo=LARGO):
    """Rientra il codice per livelli (2 spazi) e allinea i commenti in fondo alle righe; il testo semplice resta com'è."""
    ling = ling or lingua(t)
    t = t.strip('\n')
    if ling == 'html': return _rientra_html(t, largo)
    if ling == 'css': return _rientra_css(t)
    return t


# ---------------------------------------------------------------- codice con il suo risultato (kit.js, widget «vivo»)
_VISIBILI = re.compile(r'<(?!/|!|(?:html|head|meta|link|title|script|style|base)\b)[a-zA-Z]', re.I)


def si_vede(html):
    """Il codice HTML disegna qualcosa nella pagina? (solo head, meta, link… no)"""
    return bool(_VISIBILI.search(re.sub(r'<!--.*?-->', '', html, flags=re.S)))


def vivo(codice, ling='html', html=None, css='', nome=None, resa=None):
    """Codice e, accanto o sotto, il risultato vero nel browser (anteprima isolata dal sito, kit.js).
    ling='html': si mostra l'HTML e si disegna quello (resa = HTML da disegnare al posto del codice, es. foto vere);
    ling='css': si mostra il CSS applicato all'HTML `html` (che non si vede)."""
    c = rientra(codice, ling)
    a = lambda x: _html.escape(x, quote=True)
    d = f' data-lingua="{ling}" data-codice="{a(c)}"'
    if nome: d += f' data-nome="{a(nome)}"'
    if resa: d += f' data-resa="{a(resa)}"'
    if html: d += f' data-html="{a(html)}"'
    if css: d += f' data-css="{a(css)}"'
    id_ = 'v-' + hashlib.md5(c.encode()).hexdigest()[:8]
    piano = evidenzia(c) if ling == 'html' else _html.escape(c, quote=False)
    return f'  <div class="vivo" id="{id_}" data-widget="vivo"{d}><pre class="codice"><code>{piano}</code></pre></div>\n'
