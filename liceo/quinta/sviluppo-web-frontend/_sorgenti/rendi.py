"""Rende una pagina del sito dal contenuto del Word (contenuto.json, da leggi_word.py) con sitolib.
Ogni capitolo ha il suo file capitolo_NN.py con le scelte che il Word non dice:
  ANIM   = {id_word: dict(id, titolo, inizio, vb, aria[, passi])}      animazioni a passi (scene in assets/capitolo-NN.js)
  SCHEMI = {id_word: dict(id, titolo, svg)}                              schemi statici
  FOTO   = {id_word: dict(modo='mg'|'grande'|'coppia'|'box'|'no', tit, dove='prima'|'qui', ...)}
  DOPO   = {indice_blocco_o_id: html}                                    widget o altro da inserire dopo un blocco
  FORMULE = [testo]                                                      paragrafi del Word da mostrare come formula
  RICORDA = [testo]                                                      riassunto finale (se diverso da quello del Word)
Il testo resta quello del Word: grassetti, corsivi, elenchi, tabelle, riquadri, errori, domande e Ricorda.
Versione per il modulo Sviluppo Web: i tag, gli attributi e i nomi di file scritti nel testo vanno in <code>
e i blocchi di codice (quote) hanno i colori."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sitolib import *
from webconv import T

QUI = os.path.dirname(os.path.abspath(__file__))
CONT = json.load(open(os.path.join(QUI, 'contenuto.json'), encoding='utf8'))
from leggi_md import leggi_capitolo
_CAP = {}
AVVISI = []      # cose da sistemare che non fermano la costruzione (figure da realizzare)


def cap_json(n):
    """Il capitolo n: da testi/cap-NN.md se c'è (unica fonte del testo, dal 23/11/2026 per il cap. 1), altrimenti dal Word (contenuto.json)."""
    if n not in _CAP:
        if os.path.exists(os.path.join(QUI, '..', 'testi', 'cap-%02d.md' % n)):
            _CAP[n] = dict(leggi_capitolo(n), md=True)
        else:
            _CAP[n] = CONT['chapters'][n - 1]
    return _CAP[n]


def controlla_nomi(n, C, conf):
    """Errori che non devono passare in silenzio: nomi di figura doppi o inesistenti, icone di sotto-titoli che non ci sono più."""
    ids = [b['id'] for S in C['sezioni'] for b in S['blocchi'] if b['t'] == 'figura' and b.get('id')]
    doppi = sorted({x for x in ids if ids.count(x) > 1})
    if doppi: raise ValueError('cap-%02d.md: due figure con lo stesso nome: %s' % (n, ', '.join(doppi)))
    for d in ('ANIM', 'SCHEMI', 'WIDGET', 'FOTO'):
        fuori = [k for k in conf.get(d, {}) if k not in ids and not str(k).startswith('box')]
        if fuori: raise ValueError('capitolo_%02d.py, %s: figure che in cap-%02d.md non ci sono: %s' % (n, d, n, ', '.join(fuori)))
    h3 = {b['x'] for S in C['sezioni'] for b in S['blocchi'] if b['t'] == 'h3'}
    orfane = [k for k in conf.get('IC', {}) if k not in h3]
    if orfane: raise ValueError('capitolo_%02d.py, IC: icone di sotto-titoli che in cap-%02d.md non ci sono (più): %s' % (n, n, ' · '.join(orfane)))


def semplice(s):
    """Testo del capitolo → testo semplice (per gli attributi e i widget): via grassetti e corsivi."""
    return s.replace('**', '').replace('*', '').strip()


def dati_widget(b):
    """Le carte di un [WIDGET] e il messaggio finale, come li legge il JS (js_widget_carte.js, widgetCarte)."""
    if 'carte' not in b: return None
    return {'carte': [{k: (v if k == 'giusta' else semplice(v)) for k, v in c.items()} for c in b['carte']], 'fine': semplice(b.get('fine', ''))}


def con_descr(js, n, descr):
    """modulo.js con la descrizione del capitolo n (quella dell'indice del modulo) = il sottotitolo di cap-NN.md."""
    d = descr.replace('\\', '\\\\').replace("'", "\\'")
    return re.sub(r"(\{ n: %d, [^\n]*?descr: ')((?:[^'\\]|\\.)*)(')" % n, lambda m: m.group(1) + d + m.group(3), js, count=1)


def da_realizzare(n, b):
    AVVISI.append('cap-%02d.md: figura da realizzare: [%s%s] «%s»' % (n, b['tipo'].upper(), ' ' + b['id'] if b.get('id') else '', b.get('titolo', '')))
    return schema(html(b.get('titolo', '')), '      <svg viewBox="0 0 720 200" role="img" aria-label="Figura da realizzare"></svg>', '')


def corpo_md(x):
    """Testo di un riquadro del .md: paragrafi separati da una riga vuota, righe «- » come elenco."""
    out = []
    for par in re.split(r'\n\s*\n', x.strip()):
        righe = [r for r in par.split('\n') if r.strip()]
        voci = [r[2:] for r in righe if r.startswith('- ')]
        testo = ' '.join(r for r in righe if not r.startswith('- '))
        if testo: out.append('<p>' + html(testo) + '</p>')
        if voci: out.append('<ul>\n' + ''.join(f'      <li>{html(v)}</li>\n' for v in voci) + '    </ul>')
    return '\n    '.join(out)


def forma(*voci):
    """Schema in una riga: blocco, freccia, blocco… (voci pari = 'nome|sottotitolo', dispari = nome del passaggio)."""
    h = ''
    for k, v in enumerate(voci):
        if k % 2: h += f'<span class="fr"><i>⟶</i>{html(v)}</span>'
        else:
            n_, _, sotto = v.partition('|')
            cl = ' class="out"' if k == len(voci) - 1 else ''
            h += f'<span{cl}>{html(n_)}' + (f'<small>{html(sotto)}</small>' if sotto else '') + '</span>'
    return f'  <div class="forma">{h}</div>\n'


def anim_md(n, fid, id, vb, aria, titolo=None):
    """Animazione con titolo, descrizione iniziale e passi presi da testi/cap-NN.md; la scena è in js_capNN_scene.js."""
    b = next((b for S in cap_json(n)['sezioni'] for b in S['blocchi'] if b.get('id') == fid), None)
    if b is None: raise ValueError('capitolo_%02d.py usa la figura %s, che in cap-%02d.md non c’è (nome cambiato o tolto?)' % (n, fid, n))
    return dict(id=id, titolo=titolo or b['titolo'], inizio=html(b['inizio']), passi=[html(p) for p in b['passi']], vb=vb, aria=aria)


def html(s):
    """Testo del Word (**grassetto**, *corsivo*, tag e attributi) → HTML della pagina."""
    return T(s)


ART = r'(?:Il|La|Lo|L’|Un|Una|Uno|Un’|Gli|I|Le|Nell’architettura|Nella|Nel)'


def termini(h):
    """La prima parola in grassetto di una definizione («La **X** (…) è …») diventa un termine definito."""
    return re.sub(r'^((?:' + ART + r'\s*)?)<b>([^<]{2,60})</b>(?=(?:\s*\([^)]*\))?\s*(?:è|sono|si chiama|\(|,))',
                  r'\1<span class="termine">\2</span>', h, count=1)


def tit_breve(x):
    """Titoletto sotto la foto a margine: la parte prima dei due punti."""
    t = re.split(r':|\. ', x.replace('*', ''), 1)[0].strip().rstrip('.')
    return t[0].upper() + t[1:] if t else t


OCC_PRATICA = '  <p class="occ-pratica"><i data-ic="wrench" class="ic-16"></i>Per la pratica · non per la verifica</p>\n'


def capitolo(n, conf, out):
    da = conf.get('DA', n)                 # capitolo del Word da cui si prende il testo
    C = cap_json(da)
    MD = C.get('md')                       # testo da testi/cap-NN.md: riquadri con titolo, Concetto, icone, widget dal testo
    if MD: controlla_nomi(n, C, conf)
    corr = conf.get('CORREZIONI', [])      # rimandi e piccoli errori del Word da sistemare prima di rendere
    if corr:
        j = json.dumps(C, ensure_ascii=False)
        for x, y in corr:
            assert x in j, 'correzione non trovata: ' + x
            j = j.replace(x, y)
        C = json.loads(j)
    ANIM, SCHEMI, FOTO = conf.get('ANIM', {}), conf.get('SCHEMI', {}), conf.get('FOTO', {})
    DOPO, FORMULE, PRIMA = conf.get('DOPO', {}), conf.get('FORMULE', []), conf.get('PRIMA', {})
    TOGLI = conf.get('TOGLI', [])
    corpo = ''
    SEZ = conf.get('SEZ')                  # sezioni del Word da mettere in questa pagina, nell'ordine, rinumerate n.1, n.2…
    scelte = [(si, S) for si, S in enumerate(C['sezioni'])]
    if SEZ: scelte = [next((si, S) for si, S in scelte if S['num'] == x) for x in SEZ]
    for di, (si, S) in enumerate(scelte):
        corpo += h2('%d.%d' % (n, di + 1) if SEZ else S['num'], 'p%d' % (di + 1), html(S['titolo']))
        # {pratica} nel titolo del .md, oppure PRATICA nella conf per i capitoli che prendono il testo da contenuto.json:
        # numero del paragrafo del Word, titolo di un sotto-paragrafo, (paragrafo, blocco), (paragrafo, da, a) per un tratto di blocchi
        # o (paragrafo, blocco, prima cella di una riga di tabella)
        PRATICA = conf.get('PRATICA', [])
        sez_pratica = C.get('pratica') or S.get('pratica') or S['num'] in PRATICA
        # paragrafo {pratica} con un sotto-paragrafo {teoria}: la pratica sta in riquadri tratteggiati, la teoria fuori
        parziale = sez_pratica and any(b.get('teoria') for b in S['blocchi'] if b['t'] == 'h3')
        if sez_pratica and not parziale: corpo += '  <!--pratica-->\n' + OCC_PRATICA
        B = S['blocchi']
        # 1) costruisce la lista degli elementi html, con le foto a margine da spostare
        el = []          # (tipo, html, dove, chiave)
        k = 0
        while k < len(B):
            b = B[k]; t = b['t']
            if t == 'box' and b.get('k') == 'lab': k += 1; continue     # niente «In laboratorio» (Patrick, 01/12/2026)
            if t == 'figura':
                fid = b.get('id') or f'X{da}.{si + 1}.{k}'
                if fid in TOGLI: k += 1; continue
                if b['tipo'] == 'foto':
                    f = FOTO.get(fid, {})
                    modo = f.get('modo') or b.get('modo') or ('grande' if 'Osservare' in b['x'] else 'mg')
                    ch = f.get('chiave') or b['foto']['chiave']
                    alt = f.get('alt') or re.sub(r'\*', '', b['x']).strip() or f.get('tit', '')
                    if modo == 'no': k += 1; continue
                    if modo == 'mg':
                        dove = ('ancora', f['ancora'].replace('*', '')) if f.get('ancora') else f.get('dove', 'prima')
                        el.append(('mg', mg(ch, f.get('tit') or tit_breve(b['x']), alt.replace('"', '’')), dove, fid))
                    elif modo == 'grande':
                        d = f.get('did') or b.get('did') or b['x']
                        el.append(('fig', grande(ch, html(d[:1].upper() + d[1:]), alt.replace('"', '’')), None, fid))
                    elif modo == 'coppia':
                        b2 = B[k + 1]; f2 = FOTO.get(b2.get('id'), {})
                        a = (ch, html(f.get('did') or b['x']), alt.replace('"', '’'))
                        bb = (f2.get('chiave') or b2['foto']['chiave'], html(f2.get('did') or b2['x']), re.sub(r'\*', '', b2['x']).replace('"', '’'))
                        el.append(('fig', coppia(a, bb), None, fid)); k += 1
                    elif modo == 'box':
                        el.append(('fotobox', (ch, f.get('tit') or tit_breve(b['x']), alt.replace('"', '’')), f.get('dove', 'prima'), fid))
                    k += 1; continue
                if MD and fid not in {'animazione': ANIM, 'schema': SCHEMI, 'disegno': SCHEMI, 'widget': conf.get('WIDGET', {})}[b['tipo']]:
                    el.append(('fig', da_realizzare(n, b), None, fid))
                elif b['tipo'] == 'widget':
                    el.append(('fig', widget(conf['WIDGET'][fid], semplice(b['titolo']), dati_widget(b)), None, fid))
                elif b['tipo'] == 'animazione':
                    a = ANIM[fid]
                    passi = a.get('passi') or [html(p) for p in b['passi']]
                    el.append(('fig', anim(a['id'], a['titolo'], a['inizio'], a['vb'], a['aria'], passi), None, fid))
                elif b['tipo'] == 'schema':
                    s = SCHEMI[fid]
                    if 'html' in s: el.append(('blk', s['html'], None, fid))       # schema in una riga (forma)
                    else: el.append(('fig', schema(s['titolo'], s['svg'], s['id']), None, fid))
                k += 1; continue
            if t == 'p':
                x = b['x']
                if x in FORMULE: el.append(('blk', formula(html(x)), None, k))
                else: el.append(('p', '  <p>' + termini(html(x)) + '</p>\n', None, k))
            elif t == 'h3':
                ic = conf.get('IC', {}).get(b['x'])     # icona del sotto-titolo (scrittura-e-forma)
                i_ = f' class="con-ic"><i data-ic="{ic}" class="ic-20"></i>' if ic else '>'
                el.append(('h3', f'  <h3{i_}{html(b["x"])}</h3>\n', None, k))
            elif t in ('list', 'num'):
                tag = 'ul' if t == 'list' else 'ol'
                sub = b.get('sub', {})
                voce = lambda j, i: f'    <li>{termini(html(i))}' + (('<ul>' + ''.join(f'<li>{termini(html(x))}</li>' for x in sub[j]) + '</ul>') if j in sub else '') + '</li>\n'
                el.append(('p', f'  <{tag}>\n' + ''.join(voce(j, i) for j, i in enumerate(b['items'])) + f'  </{tag}>\n', None, k))
            elif t == 'table':
                rows = [[html(c) for c in r] for r in b['rows'] if any(c.strip() for c in r)]
                el.append(('blk', tab(rows), None, k))
            elif t == 'box' and MD and b['k'] == 'esempio' and conf.get('ESE'):
                # riquadro «Esempio» nuovo: riga grigia a sinistra, etichetta piccola
                tit = 'Esempio' + (' · ' + html(b['titolo']) if b.get('titolo') else '')
                el.append(('box', f'  <div class="ese"><b>{tit}</b>{corpo_md(b["x"])}</div>\n', None, k))
            elif t == 'box' and MD:
                nome, ic = {'esempio': ('Esempio', 'book-open'), 'storia': ('Nella storia', 'history'), 'concetto': ('Concetto', 'key'), 'lab': ('In laboratorio', 'users')}[b['k']]
                img = ''
                if 'foto' in b:
                    # due riquadri con foto nella stessa sezione: la chiave porta anche il titolo della foto
                    f = FOTO.get('box' + S['num'] + ' ' + b.get('foto_tit', ''), FOTO.get('box' + S['num'], {}))
                    tt = f.get('tit') or b.get('foto_tit', '')
                    img = fl(f.get('chiave') or b['foto']['chiave'], tt, f.get('alt', tt))
                tit = nome + (' · ' + html(b['titolo']) if b.get('titolo') else '')
                # definizione formale prima, poi «In altre parole: …» in una fascia sotto (scrittura-e-forma: definizioni)
                corpo_b = re.sub(r'<p>In altre parole: (.*?)</p>$', lambda m: '<div class="parafrasi"><span>In altre parole</span><p>' + m.group(1)[:1].upper() + m.group(1)[1:] + '</p></div>', corpo_md(b['x']), flags=re.S)
                el.append(('box', box(b['k'], tit, ic, corpo_b, img), None, k))
            elif t == 'box':
                fn = {'esempio': es, 'storia': storia, 'lab': lab}[b['k']]
                corpo_box = '</p>\n    <p>'.join(html(p) for p in b['x'].split('\n\n'))
                img = ''
                if 'foto' in b:
                    f = FOTO.get('box' + S['num'], {})
                    img = fl(b['foto']['chiave'], f.get('tit', ''), f.get('alt', f.get('tit', '')))
                el.append(('box', fn(corpo_box, img), None, k))
            elif t == 'errore':
                el.append(('blk', err(html(b['errata']), html(b['corretta'])), None, k))
            elif t == 'domanda':
                el.append(('blk', dom(html(b['q'])), None, k))
            elif t == 'quote':
                t_ = '\n'.join(b['righe'])
                if lingua(t_) == 'html' and si_vede(t_) and not any(x in t_ for x in conf.get('SENZA_RESA', [])):
                    # il codice HTML si mostra sempre con il suo risultato (RESA: file che nel sito non ci sono)
                    resa = t_
                    for x, y in conf.get('RESA', []): resa = resa.replace(x, y)
                    cod = vivo(t_, resa=resa if resa != t_ else None)
                else:
                    cod = codice(b['righe'])
                if el and el[-1][0] == 'box' and len(B[k - 1]['x']) < 90 and B[k - 1]['k'] == 'esempio' and 'foto-lato' not in el[-1][1]:
                    # «Esempio svolto: …» seguito dal suo codice: il codice sta dentro il riquadro
                    h_ = el[-1][1]
                    el[-1] = ('box', h_[:-len('</div>\n')] + '  ' + cod + '  </div>\n', None, el[-1][3])
                else:
                    el.append(('blk', cod, None, k))
            k += 1
        # 2) foto dentro i riquadri vicini
        for i, e in enumerate(el):
            if e[0] == 'fotobox':
                j = next((j for j in (range(i - 1, -1, -1) if e[2] == 'prima' else range(i + 1, len(el))) if el[j][0] == 'box'), None)
                ch, tt, alt = e[1]
                if j is None: raise ValueError('nessun riquadro vicino per la foto ' + e[3])
                bx = el[j][1]
                if 'foto-lato' in bx:
                    raise ValueError('due foto nello stesso riquadro: usa FOTO[...]["insieme"]')
                el[j] = ('box', bx.replace('<h3>', fl(ch, tt, alt).strip().replace('foto-lato ', 'foto-lato testa ') + '<h3>', 1), None, el[j][3])
                el[i] = ('vuoto', '', None, e[3])
        # 3) foto a margine: subito prima del paragrafo o elenco che le riguarda
        uscita = [x for x in el if x[0] != 'vuoto']
        ordinati = []
        for e in uscita:
            if e[0] == 'mg' and isinstance(e[2], tuple): ordinati.append(e); continue
            if e[0] == 'mg' and e[2] == 'prima':
                j = len(ordinati) - 1
                while j >= 0 and ordinati[j][0] in ('mg',):
                    j -= 1
                if j >= 0 and ordinati[j][0] == 'p':
                    ordinati.insert(j, e); continue
                e = (e[0], e[1], 'dopo', e[3])
            ordinati.append(e)
        fin = []; attesa = []
        for e in ordinati:
            if e[0] == 'mg' and e[2] == 'dopo': attesa.append(e); continue
            if attesa and e[0] == 'p': fin += attesa; attesa = []
            fin.append(e)
        if attesa: raise ValueError('foto a margine senza paragrafo dopo: ' + ', '.join(a[3] for a in attesa))
        for e in [x for x in fin if x[0] == 'mg' and isinstance(x[2], tuple)]:
            fin.remove(e)
            j = next((j for j, x in enumerate(fin) if x[0] == 'p' and e[2][1] in re.sub(r'<[^>]+>', '', x[1])), None)
            if j is None: raise ValueError('ancora non trovata per la foto ' + e[3])
            fin.insert(j, e)
        aperta = False      # una parte {pratica} che comincia con un sotto-titolo arriva fino al sotto-titolo dopo
        if parziale: corpo += '  <div class="pratica">\n' + OCC_PRATICA; aperta = True
        fine_tratto = None  # (paragrafo, da, a): un tratto di blocchi, dal blocco da al blocco a compresi, anche oltre i sotto-titoli
        for e in fin:
            for p_ in PRATICA:
                if isinstance(p_, tuple) and len(p_) == 3 and isinstance(p_[2], int) and p_[:2] == (S['num'], e[3]) and not aperta and not sez_pratica:
                    corpo += '  <div class="pratica">\n' + OCC_PRATICA; aperta = True; fine_tratto = p_[2]
            if e[0] == 'h3' and fine_tratto is None and (parziale or not sez_pratica):
                vuole = not B[e[3]].get('teoria') if parziale else (B[e[3]].get('pratica') or B[e[3]]['x'] in PRATICA)
                if aperta and not vuole: corpo += '  </div>\n'; aperta = False
                if vuole and not aperta: corpo += '  <div class="pratica">\n' + OCC_PRATICA; aperta = True
            h_ = e[1]
            for p_ in PRATICA:     # una riga di tabella: riga tratteggiata a sinistra; con «Solo verifica» la riga sparisce
                if isinstance(p_, tuple) and len(p_) == 3 and isinstance(p_[2], str) and p_[:2] == (S['num'], e[3]):
                    i_ = h_.index('<tr><td>' + html(p_[2]))
                    h_ = h_[:i_] + '<tr class="pratica-riga" title="Per la pratica, non per la verifica"><td>' + h_[i_ + len('<tr><td>'):]
            if (S['num'], e[3]) in PRATICA and not aperta and not sez_pratica:     # un blocco solo (una tabella, un paragrafo)
                h_ = '  <div class="pratica">\n' + OCC_PRATICA + h_ + '  </div>\n'
            corpo += h_
            if e[3] in DOPO: corpo += DOPO[e[3]]
            if (S['num'], e[3]) in DOPO: corpo += DOPO[(S['num'], e[3])]
            if fine_tratto is not None and e[3] == fine_tratto: corpo += '  </div>\n'; aperta = False; fine_tratto = None
        if S['num'] in DOPO: corpo += DOPO[S['num']]
        if aperta: corpo += '  </div>\n'
    ric = conf.get('RICORDA') or C.get('ricorda')
    if ric:
        corpo += ricorda([html(i) for i in ric if i.strip()])
    titolo = conf.get('TITOLO', C['titolo'])
    pag = pagina(n, html(titolo), corpo, conf.get('JS', 'capitolo-%02d.js' % n))
    if conf.get('GSAP'):     # animazioni con GSAP (stile-animazioni.md §5): versione fissata, prima delle scene
        pag = pag.replace('<script src="assets/scena.js"></script>', '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>\n<script src="assets/scena.js"></script>', 1)
    scrivi(os.path.join(out, 'capitolo-%02d.html' % n), pag)
    # il sottotitolo in corsivo di cap-NN.md è la descrizione del capitolo nell'indice del modulo
    mj = os.path.join(out, 'assets', 'modulo.js')
    if MD and C.get('intro') and os.path.exists(mj):
        vecchio = open(mj, encoding='utf8').read()
        nuovo = con_descr(vecchio, n, semplice(C['intro']))
        if nuovo != vecchio: open(mj, 'w', encoding='utf8', newline='').write(nuovo); print('aggiornata la descrizione del capitolo %d in assets/modulo.js' % n)
    for a in AVVISI: print('AVVISO', a)
    return C
