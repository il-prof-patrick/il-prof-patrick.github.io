"""Aiuti per le slide di Presenta in aula: domande, errori, animazioni, schemi, widget e foto si prendono
dal testo del capitolo (testi/cap-NN.md) e dalle scelte della pagina (capitolo_NN.py), così non si riscrivono a mano.
Le slide di spiegazione (punti, tessere, confronto, formula, tabella, storia) si scrivono nel file slide_NN.py."""
import json, os, re, importlib
import html as _h
from sitolib import F, scrivi_aula, configura, evidenzia
from rendi import cap_json, tit_breve
from webconv import Tmd

QUI = os.path.dirname(os.path.abspath(__file__))
# foto d'atmosfera della copertina: una per capitolo, diversa da quella del modulo (Patrick, 11/11/2026).
# Ogni foto richiama un esempio del capitolo. Copie già ritagliate in verticale 520:720 (la colonna della copertina),
# centrate sul soggetto, in assets/copertine/cap-NN.jpg (780×1080); originali su Wikimedia Commons:
COPERTINE = {
    1: 'Light switch with passive infrared sensor.jpg',      # CC BY-SA 4.0 · la luce che si accende da sola (1.1)
    2: 'Relay switches.jpg',                                 # CC BY-SA 3.0 · relè che fanno AND (UND): pulsanti A, B e lampadina A ∧ B (2.3)
    3: 'Details of the mechanisms of the Leibniz calculator, the most advanced of its time LCCN2006690495.jpg',  # pubblico dominio · Leibniz, «Calculemus!» (3.1)
    4: 'Meleagris gallopavo displaying at Deer Island Open Space Preserve.jpg',  # CC BY-SA 4.0 · il tacchino induttivista (4.6)
    5: "One page from Frege's Begriffsschrift.png",          # pubblico dominio · la Begriffsschrift di Frege (5.2)
    6: 'Aerial view of Victorious Festival 1.jpg',           # CC BY 2.0 · una folla vista dall'alto: «tutti» e «qualcuno» (25/11/2026, il quadrato delle opposizioni è uscito dal capitolo)
    7: 'Emperor-penguins-ge351f4d60 1920.jpg',               # CC0 · il pinguino che non vola (7.2)
    8: 'Johniac (411106583).jpg',                            # CC BY 2.0 · il JOHNNIAC, il computer su cui girava il Logic Theorist
    9: 'Schlagwortkatalog.jpg',                              # CC BY-SA 3.0 · uno schedario: fatti su schede, la base di conoscenza
}


def copertina(n):
    return 'local:assets/copertine/cap-%02d.jpg|https://commons.wikimedia.org/wiki/File:%s' % (n, COPERTINE[n].replace(' ', '_'))

NON_TESTO = {'src', 'sel', 'id', 'w', 'tipo', 'num', 'alt', 'icona', 'html', 'svg', 'tono', 'tonoOcc', 'supporto', 'carattere'}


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
    def __init__(self, n):
        self.n = n; self.C = cap_json(n)
        self.conf = importlib.import_module('capitolo_%02d' % n)
        self.dom, self.err, self.fig, self.box = [], [], {}, []
        for si, S in enumerate(self.C['sezioni']):
            for k, b in enumerate(S['blocchi']):
                if b['t'] == 'domanda': self.dom.append(b)
                elif b['t'] == 'errore': self.err.append(b)
                elif b['t'] == 'figura': self.fig[b.get('id') or f'X{n}.{si + 1}.{k}'] = b
                elif b['t'] == 'box': self.box.append((S['num'], b))
        self.usati = {'dom': set(), 'err': set(), 'fig': set()}

    def md(self, s):  # dal Word alle slide: niente link markdown
        return Tmd(re.sub(r'\[([^\]]+)\]\(\S+?\)', r'\1', s))

    def DOM(self, i, testo=None, risposta=None):
        b = self.dom[i]; self.usati['dom'].add(i)
        return {'tipo': 'domanda', 'testo': testo or self.md(b['q']), 'risposta': risposta if risposta is not None else self.md(b['risposta'][:1].upper() + b['risposta'][1:])}

    def ERR(self, i, titolo=None):
        b = self.err[i]; self.usati['err'].add(i)
        d = {'tipo': 'errore', 'no': self.md(b['errata']), 'si': self.md(b['corretta'])}
        if titolo: d['titolo'] = titolo
        return d

    def AN(self, fid, titolo):
        self.usati['fig'].add(fid); return {'tipo': 'anim', 'titolo': titolo, 'id': self.conf.ANIM[fid]['id']}

    def SC(self, fid, titolo):
        self.usati['fig'].add(fid); return {'tipo': 'schema', 'titolo': titolo, 'sel': '#' + self.conf.SCHEMI[fid]['id']}

    def COD(self, righe, titolo, note=None):
        """Slide con un blocco di codice colorato e, a destra, le note che compaiono a clic."""
        d = {'tipo': 'codice', 'titolo': titolo, 'html': evidenzia(righe if isinstance(righe, str) else chr(10).join(righe))}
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

    def FOBOX(self, sez, tit, i=0, k=0):
        """Foto del riquadro i-esimo (con foto) della sezione; k sceglie tra più foto dello stesso riquadro."""
        b = [b for s, b in self.box if s == sez and 'foto' in b][i]
        return F(b.get('foto_tutte', [(b['foto']['chiave'], '')])[k][0], tit, tit)

    def TAV(self, titolo, msg, righe, **k):
        """Tavola di verità in una slide: V e F in grassetto."""
        d = {'tipo': 'tabella', 'titolo': titolo, 'msg': msg, 'righe': [righe[0]] + [['**' + c + '**' if c in ('V', 'F') else c for c in r] for r in righe[1:]]}
        d.update(k)
        return d

    def SEZ(self, num, sotto, icona, titolo=None):
        """Apertura di sezione: numero grande, titolo, frase e un'icona al posto della foto d'atmosfera."""
        S = next(s for s in self.C['sezioni'] if s['num'] == num)
        return {'tipo': 'sezione', 'num': num, 'titolo': titolo or S['titolo'], 'sotto': sotto, 'icona': icona}

    def COP(self, sotto, titolo=None):
        return {'tipo': 'copertina', 'titolo': titolo or self.C['titolo'], 'sotto': sotto,
                'foto': F(copertina(self.n), '', '')}

    def scrivi(self, out, slide, **extra):
        ignoti = sorted(f for f in self.usati['fig'] if f not in self.fig)
        if ignoti: raise ValueError('slide_%02d.py usa figure che in cap-%02d.md non ci sono: %s' % (self.n, self.n, ', '.join(ignoti)))
        mancano = []
        mancano += ['domanda %d: %s' % (i, self.dom[i]['q'][:50]) for i in range(len(self.dom)) if i not in self.usati['dom']]
        mancano += ['errore %d: %s' % (i, self.err[i]['errata'][:50]) for i in range(len(self.err)) if i not in self.usati['err']]
        togli = getattr(self.conf, 'TOGLI', [])
        mancano += ['figura ' + f for f in self.fig if f not in self.usati['fig'] and f not in togli and getattr(self.conf, 'FOTO', {}).get(f, {}).get('modo') != 'no']
        for w in re.findall(r'data-widget="(\w+)"', open(os.path.join(out, 'capitolo-%02d.html' % self.n), encoding='utf8').read()):
            if not any(s.get('w') == w for s in slide): mancano.append('widget ' + w)
        if mancano: print('MANCANO NELLE SLIDE:\n  ' + '\n  '.join(mancano))
        scrivi_aula(os.path.join(out, 'assets', 'capitolo-%02d-aula.js' % self.n), '%02d' % self.n, self.C['titolo'], fix(slide), **extra)


# forme «schema geometrico» (scrittura-e-forma.md, parte 2): la slide ha la forma del suo significato (come css/lib.py di Sviluppo Web)
def _d(tipo, titolo, **k):
    d = {'tipo': tipo, 'titolo': titolo}
    d.update({a: b for a, b in k.items() if b is not None})
    return d


def nd(titolo=None, testo=None, icona=None, righe=None, tono=None, nota=None, riga=None, parafrasi=None, concetto=None):
    """Blocco di flusso/bivio/casi; tono: si (verde), no (rosso), forse (ambra), fine (risultato).
    concetto: l'idea generale in un riquadrino sopra il testo (che allora è l'esempio)."""
    b = {'concetto': concetto, 'titolo': titolo, 'testo': testo, 'icona': icona, 'righe': righe, 'tono': tono, 'nota': nota, 'riga': riga, 'parafrasi': parafrasi}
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


def tavola_pc(colonne, note, ok=(), no=(), larg=40):
    """Tavola di verità per controllare un argomento (Logica cap. 4): colonne = [(intestazione, 'FVFV', gruppo)] con gruppo
    '' (variabili), 'p' (premesse) o 'c' (conclusione). Righe nell'ordine FF, FV, VF, VV.
    note = [(testo, che cosa arriva con la nota)]: la prima c'è già; poi una per clic, con 'spegni' (le righe in cui le
    premesse non sono tutte vere si spengono), 'ok' (riquadro verde sulle righe ok), 'no' (riquadro rosso sulle righe no,
    con la scritta «controesempio»), '' (solo la nota). Restituisce l'svg per una slide {'tipo': 'disegno'}."""
    W, H, CW, CH, GAP, X0, Y0, RH, XN = 1136, 500, 82, 50, 36, 4, 186, 62, 600   # XN: dove cominciano le note
    xs, x, prima = [], X0, None
    for (t, v, g) in colonne:
        if prima is not None and g != prima: x += GAP
        xs.append(x); x += CW; prima = g
    xfine = x
    premesse = [k for k, c in enumerate(colonne) if c[2] == 'p']
    vere = [r for r in range(4) if all(colonne[k][1][r] == 'V' for k in premesse)]
    o = ['<svg viewBox="0 0 %d %d" role="img" aria-label="Tavola di verità con le colonne delle premesse e della conclusione">' % (W, H)]
    # parentesi dei gruppi: premesse e conclusione
    for g, nome in (('p', 'PREMESSE'), ('c', 'CONCLUSIONE')):
        kk = [k for k, c in enumerate(colonne) if c[2] == g]
        a, b = xs[kk[0]] + 8, xs[kk[-1]] + CW - 8
        o.append('<path d="M%d %d V%d H%d V%d" fill="none" stroke="var(--brand-600)" stroke-width="3"/>' % (a, Y0 - 66, Y0 - 80, b, Y0 - 66))
        o.append('<text x="%d" y="%d" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="2" fill="var(--pl-k)">%s</text>' % ((a + b) // 2, Y0 - 94, nome))
    for k, (t, v, g) in enumerate(colonne):
        cx = xs[k] + CW // 2
        o.append('<text class="f" x="%d" y="%d" text-anchor="middle" font-size="30" font-weight="600" fill="%s">%s</text>' % (cx, Y0 - 28, 'var(--ink-muted)' if not g else 'var(--ink)', _h.escape(t, quote=False)))
        for r in range(4):
            y = Y0 + r * RH
            o.append('<rect x="%d" y="%d" width="%d" height="%d" fill="var(--pl-carta)" stroke="var(--pl-filo)" stroke-width="2"/>' % (cx - 35, y, 70, CH))
            o.append('<text class="f" x="%d" y="%d" text-anchor="middle" font-size="30" font-weight="700" fill="%s">%s</text>' % (cx, y + 36, 'var(--pl-k)' if v[r] == 'V' else 'var(--errore-ink)', v[r]))
    xc = xs[[k for k, c in enumerate(colonne) if c[2] == 'c'][0]]
    # le note a destra, al centro dell'altezza
    pezzi, alt = [], 0
    for testo, cosa in note:
        s, h = svg_testo(testo, XN, 0, larg, h=32, size=26)
        pezzi.append((s, h, cosa)); alt += h
    alt += 20 * (len(note) - 1)
    y = max(10, (H - alt) // 2) + 24
    for k, (s, h, cosa) in enumerate(pezzi):
        col = 'var(--errore-ink)' if cosa == 'no' else 'var(--brand-600)'
        g = ['<g%s>' % (' class="rv"' if k else '')]
        if cosa == 'spegni':
            for r in range(4):
                if r in vere: continue
                for kx in range(len(colonne)):
                    g.append('<rect x="%d" y="%d" width="74" height="%d" fill="var(--pl-fondo)" fill-opacity=".78"/>' % (xs[kx] + CW // 2 - 37, Y0 + r * RH - 2, CH + 4))
        for r in (ok if cosa == 'ok' else no if cosa == 'no' else ()):
            yy = Y0 + r * RH
            g.append('<rect x="%d" y="%d" width="%d" height="%d" rx="6" fill="none" stroke="%s" stroke-width="4"/>' % (X0 + 4, yy - 7, xfine - X0 - 8, CH + 14, col))
            g.append('<text x="%d" y="%d" text-anchor="middle" font-size="30" font-weight="700" fill="%s">%s</text>' % (xc - GAP // 2, yy + 35, col, '✗' if cosa == 'no' else '⇒'))
        g.append('<rect x="%d" y="%d" width="5" height="%d" rx="2" fill="%s"/>' % (XN - 20, y - 24, h - 8, col if cosa in ('ok', 'no') else 'var(--pl-filo)'))
        g.append(re.sub(r' y="(\d+)"', lambda m: ' y="%d"' % (int(m.group(1)) + y), s))
        g.append('</g>'); o.append(''.join(g)); y += h + 20
    o.append('</svg>')
    return ''.join(o)


def tavola(titolo, intest, righe, chiave=None, esempi=None, msg=None, occhiello=None, tonoChiave=None, riga=None, regola=None):
    """Tavola di verità grande (V verdi, F rosse); regola = la frase che la spiega, accanto; chiave = indici delle righe da cerchiare; esempi = [nd…] accanto, uno per clic."""
    return _d('tavola', titolo, intest=intest, righe=righe, chiave=chiave, esempi=esempi, msg=msg, occhiello=occhiello, tonoChiave=tonoChiave, riga=riga, regola=regola)
