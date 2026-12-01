"""Aiuti per le slide di Presenta in aula: domande, errori, animazioni, schemi, widget e foto si prendono
dal contenuto del Word (contenuto.json) e dalle scelte della pagina (capitolo_NN.py), così non si riscrivono a mano.
Le slide di spiegazione (punti, tessere, confronto, formula, tabella, storia) si scrivono nel file slide_NN.py."""
import json, os, re, importlib
import html as _h
from sitolib import F, scrivi_aula, configura, evidenzia, rientra, lingua, si_vede
from rendi import cap_json, tit_breve
from webconv import Tmd

QUI = os.path.dirname(os.path.abspath(__file__))
ATM = json.load(open(os.path.join(QUI, 'atmosfera.json'), encoding='utf8'))

NON_TESTO = {'src', 'sel', 'id', 'w', 'tipo', 'num', 'alt', 'icona', 'html', 'codice', 'lingua', 'css', 'svg', 'tono', 'tonoOcc', 'supporto', 'carattere', 'url'}


def fix(o, chiave=None):
    """Rende innocuo per la slide ogni testo (i tag scritti tra apici inversi restano visibili come testo)."""
    if isinstance(o, str):
        return o if chiave in NON_TESTO else _h.escape(o, quote=False)
    if isinstance(o, list):
        return [fix(x, chiave) for x in o]
    if isinstance(o, dict):
        return {k: fix(v, k) for k, v in o.items()}
    return o


class Capitolo:
    def __init__(self, n, da=None):
        """n = capitolo del sito; da = capitolo del Word (il 2 del Word è diviso nelle pagine 2, 3, 4: SEZ in capitolo_NN.py).
        Domande ed errori si contano su tutto il capitolo del Word (c.ERR(25) resta lo stesso in ogni pagina)."""
        self.n = n; self.da = da or n; self.C = cap_json(self.da)
        self.conf = importlib.import_module('capitolo_%02d' % n)
        self.titolo = getattr(self.conf, 'TITOLO', self.C['titolo'])
        self.sez = getattr(self.conf, 'SEZ', None) or [s['num'] for s in self.C['sezioni']]
        self.dom_sez, self.err_sez, self.fig_sez = [], [], {}
        self.dom, self.err, self.fig, self.box = [], [], {}, []
        for si, S in enumerate(self.C['sezioni']):
            for k, b in enumerate(S['blocchi']):
                if b['t'] == 'domanda': self.dom.append(b); self.dom_sez.append(S['num'])
                elif b['t'] == 'errore': self.err.append(b); self.err_sez.append(S['num'])
                elif b['t'] == 'figura':
                    fid = b.get('id') or f'X{self.da}.{si + 1}.{k}'
                    self.fig[fid] = b; self.fig_sez[fid] = S['num']
                elif b['t'] == 'box': self.box.append((S['num'], b))
        self.usati = {'dom': set(), 'err': set(), 'fig': set()}

    def md(self, s):  # dal Word alle slide: niente link markdown
        return Tmd(re.sub(r'\[([^\]]+)\]\(\S+?\)', r'\1', s))

    def DOM(self, i, testo=None, risposta=None):
        b = self.dom[i]; self.usati['dom'].add(i)
        return {'tipo': 'domanda', 'testo': testo or self.md(b['q']), 'risposta': risposta if risposta is not None else self.md(b['risposta'])}

    def ERR(self, i, titolo=None):
        b = self.err[i]; self.usati['err'].add(i)
        d = {'tipo': 'errore', 'no': self.md(b['errata']), 'si': self.md(b['corretta'])}
        if titolo: d['titolo'] = titolo
        return d

    def AN(self, fid, titolo):
        self.usati['fig'].add(fid); return {'tipo': 'anim', 'titolo': titolo, 'id': self.conf.ANIM[fid]['id']}

    def SC(self, fid, titolo):
        self.usati['fig'].add(fid); return {'tipo': 'schema', 'titolo': titolo, 'sel': '#' + self.conf.SCHEMI[fid]['id']}

    def COD(self, righe, titolo, note=None, ris=True):
        """Slide con un blocco di codice colorato e, a destra, il suo risultato (HTML che si vede) e le note che compaiono a clic."""
        t = rientra(righe if isinstance(righe, str) else chr(10).join(righe), largo=52 if ris else 72)   # accanto al risultato la colonna è stretta
        d = {'tipo': 'codice', 'titolo': titolo, 'html': evidenzia(t)}
        if ris and lingua(t) == 'html' and si_vede(t) and not any(x in t for x in getattr(self.conf, 'SENZA_RESA', [])):
            resa = t
            for x, y in getattr(self.conf, 'RESA', []): resa = resa.replace(x, y)
            d['ris'] = {'lingua': 'html', 'codice': resa}
        if note: d['note'] = note
        return d

    def WG(self, nome, titolo):
        for fid, w in getattr(self.conf, 'WIDGET', {}).items():
            if w == nome: self.usati['fig'].add(fid)
        return {'tipo': 'widget', 'titolo': titolo, 'w': nome}

    def FO(self, fid, tit=None):
        b = self.fig[fid]; self.usati['fig'].add(fid)
        f = getattr(self.conf, 'FOTO', {}).get(fid, {})
        return F(f.get('chiave') or b['foto']['chiave'], tit or f.get('tit') or tit_breve(b['x']), re.sub(r'\*', '', b['x']) or tit or '')

    def FOBOX(self, sez, tit):
        bb = [b for s, b in self.box if s == sez and 'foto' in b]
        b = next((b for b in bb if b.get('foto_tit') == tit), bb[0])     # più riquadri con foto: quello con lo stesso titolo
        return F(b['foto']['chiave'], tit, tit)

    def SEZ(self, num, sotto, titolo=None):
        S = next(s for s in self.C['sezioni'] if s['num'] == num)
        return {'tipo': 'sezione', 'num': self.num(num), 'titolo': titolo or S['titolo'], 'sotto': sotto, 'foto': F('unsplash:' + ATM[num], '', '')}

    def COP(self, sotto, titolo=None):
        idx = [next(s for s in self.C['sezioni'] if s['num'] == x) for x in self.sez]
        return {'tipo': 'copertina', 'titolo': titolo or self.titolo, 'sotto': sotto,
                'indice': [[self.num(s['num']), s['titolo']] for s in idx], 'foto': F('unsplash:' + ATM.get('c%d' % self.n, ATM['c%d' % self.da]), '', '')}

    def num(self, x):
        """Numero del Word → numero nella pagina (2.4 del Word → 2.3 del sito)."""
        return x if self.da == self.n and not hasattr(self.conf, 'SEZ') else '%d.%d' % (self.n, self.sez.index(x) + 1)

    def scrivi(self, out, slide, **extra):
        mancano = []
        mancano += ['domanda %d: %s' % (i, self.dom[i]['q'][:50]) for i in range(len(self.dom)) if i not in self.usati['dom'] and self.dom_sez[i] in self.sez]
        mancano += ['errore %d: %s' % (i, self.err[i]['errata'][:50]) for i in range(len(self.err)) if i not in self.usati['err'] and self.err_sez[i] in self.sez]
        togli = getattr(self.conf, 'TOGLI', [])
        mancano += ['figura ' + f for f in self.fig if f not in self.usati['fig'] and self.fig_sez[f] in self.sez and f not in togli and getattr(self.conf, 'FOTO', {}).get(f, {}).get('modo') != 'no']
        for w in re.findall(r'data-widget="(\w+)"', open(os.path.join(out, 'capitolo-%02d.html' % self.n), encoding='utf8').read()):
            # i «vivo» (codice e risultato) stanno nelle slide di codice, con ris
            if w != 'vivo' and not any(s.get('w') == w for s in slide): mancano.append('widget ' + w)
        if mancano: print('MANCANO NELLE SLIDE:\n  ' + '\n  '.join(mancano))
        scrivi_aula(os.path.join(out, 'assets', 'capitolo-%02d-aula.js' % self.n), '%02d' % self.n, self.titolo, fix(slide), **extra)


# forme «schema geometrico» (scrittura-e-forma.md, parte 2): la slide ha la forma del suo significato (come css/lib.py di Sviluppo Web)
def _d(tipo, titolo, **k):
    d = {'tipo': tipo, 'titolo': titolo}
    d.update({a: b for a, b in k.items() if b is not None})
    return d


def nd(titolo=None, testo=None, icona=None, righe=None, tono=None, nota=None, riga=None):
    """Blocco di flusso/bivio/casi; tono: si (verde), no (rosso), forse (ambra), fine (risultato)."""
    b = {'titolo': titolo, 'testo': testo, 'icona': icona, 'righe': righe, 'tono': tono, 'nota': nota, 'riga': riga}
    return {a: v for a, v in b.items() if v is not None}


def caso(tono, etichetta, **k):
    b = nd(tono=tono, **k); b['etichetta'] = etichetta
    return b


def definizione(titolo, frase, parti=None, nota=None, msg=None, occhiello=None, parafrasi=None):
    """frase = definizione formale; parafrasi = «In altre parole», al clic sotto la frase."""
    return _d('definizione', titolo, frase=frase, parti=parti, nota=nota, msg=msg, occhiello=occhiello, parafrasi=parafrasi)


def flusso(titolo, blocchi, frecce=None, msg=None, occhiello=None, riga=None, sotto=None):
    """sotto: frasi che valgono per tutto il flusso, in una fascia sotto i blocchi (a clic)."""
    return _d('flusso', titolo, blocchi=blocchi, frecce=frecce, msg=msg, occhiello=occhiello, riga=riga, sotto=sotto)


def casi(titolo, cc, msg=None, occhiello=None, aClic=None, riga=None):
    return _d('casi', titolo, casi=cc, msg=msg, occhiello=occhiello, aClic=aClic, riga=riga)


def anatomia(titolo, codice, parti, msg=None, effetto=None, occhiello=None):
    """parti: [frammento, nome, spiegazione(, occorrenza)]: il frammento è cercato nel testo."""
    return _d('anatomia', titolo, codice=codice, parti=parti, msg=msg, effetto=effetto, occhiello=occhiello)


def gettoni(titolo, gg, perche=None, foto=None, msg=None, occhiello=None, riga=None):
    return _d('gettoni', titolo, gettoni=gg, perche=perche, foto=foto, msg=msg, occhiello=occhiello, riga=riga)


def bivio(titolo, frase, rami, msg=None, occhiello=None, riga=None):
    """Una frase che si divide in due rami (nd), un ramo per clic."""
    return _d('bivio', titolo, frase=frase, rami=rami, msg=msg, occhiello=occhiello, riga=riga)


def svg_testo(testo, x, y, larg=31, h=34, size=25, colore='var(--ink)', anchor='start', cls=''):
    """Testo su più righe in un disegno svg: a capo ogni ~larg caratteri; **grassetto** (colore del modulo), *corsivo*.
    Restituisce (svg, altezza). shortcut: a capo contando i caratteri, non misurando: se una riga esce, abbassa larg."""
    # una parola = i pezzi tra due spazi, ognuno con il suo stile (così la punteggiatura resta attaccata a un grassetto)
    parole, b, i = [], False, False
    for ch in testo.split():
        pz = []
        for tok in re.split(r'(\*\*|\*)', ch):
            if tok == '**': b = not b
            elif tok == '*': i = not i
            elif tok: pz.append((tok, b, i))
        if pz: parole.append(pz)
    righe, cur, n = [], [], 0
    for p in parole:
        L = sum(len(t) for t, _, _ in p)
        if cur and n + 1 + L > larg: righe.append(cur); cur, n = [], 0
        n += L + (1 if cur else 0); cur.append(p)
    if cur: righe.append(cur)
    out = []
    for k, r in enumerate(righe):
        ts = ' '.join(''.join('<tspan%s%s>%s</tspan>' % (' font-weight="700" fill="var(--pl-k)"' if pb else '', ' font-style="italic"' if pi else '', _h.escape(w, quote=False))
                              for w, pb, pi in p) for p in r)
        out.append('<text%s x="%d" y="%d" font-size="%d" fill="%s" text-anchor="%s">%s</text>' % (' class="%s"' % cls if cls else '', x, y + k * h, size, colore, anchor, ts))
    return ''.join(out), len(righe) * h
