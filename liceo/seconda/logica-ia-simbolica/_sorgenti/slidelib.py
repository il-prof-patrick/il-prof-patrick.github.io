"""Aiuti per le slide di Presenta in aula: domande, errori, animazioni, schemi, widget e foto si prendono
dal contenuto del Word (contenuto.json) e dalle scelte della pagina (capitolo_NN.py), così non si riscrivono a mano.
Le slide di spiegazione (punti, tessere, confronto, formula, tabella, storia) si scrivono nel file slide_NN.py."""
import json, os, re, importlib
import html as _h
from sitolib import F, scrivi_aula, configura, evidenzia
from rendi import CONT, cap_json, tit_breve
from webconv import Tmd

QUI = os.path.dirname(os.path.abspath(__file__))
# foto d'atmosfera della copertina: una per capitolo, diversa da quella del modulo (Patrick, 11/11/2026).
# Ogni foto richiama un esempio del capitolo. Copie già ritagliate in verticale 520:720 (la colonna della copertina),
# centrate sul soggetto, in assets/copertine/cap-NN.jpg (780×1080); originali su Wikimedia Commons:
COPERTINE = {
    1: 'Light switch with passive infrared sensor.jpg',      # CC BY-SA 4.0 · la luce che si accende da sola (1.1)
    2: 'A man walks through heavy rain under an umbrella in Kigali, Rwanda. Emmanuel Kwizera.jpg',  # CC BY-SA 4.0 · «piove», «prendo l'ombrello»
    3: 'Details of the mechanisms of the Leibniz calculator, the most advanced of its time LCCN2006690495.jpg',  # pubblico dominio · Leibniz, «Calculemus!» (3.1)
    4: 'Meleagris gallopavo displaying at Deer Island Open Space Preserve.jpg',  # CC BY-SA 4.0 · il tacchino induttivista (4.6)
    5: 'Turnstile entrance at the west end of Wembley Stadium - geograph.org.uk - 1863567.jpg',  # CC BY-SA 2.0 · «Tutti gli abbonati entrano gratis» (5.1)
    6: '3A 665.jpg',                                         # CC BY-SA 4.0 · banchi in coppia: «ognuno ha il suo compagno di banco» (6.4)
    7: 'Emperor-penguins-ge351f4d60 1920.jpg',               # CC0 · il pinguino che non vola (7.2)
    8: 'Stethoscope 1.jpg',                                  # CC BY-SA 2.0 · i sistemi esperti come MYCIN (8.5)
    9: 'Bald Eagle Portrait.jpg',                            # CC BY-SA 3.0 · l'aquila del programma dello zoo
}


def copertina(n):
    return 'local:assets/copertine/cap-%02d.jpg|https://commons.wikimedia.org/wiki/File:%s' % (n, COPERTINE[n].replace(' ', '_'))

NON_TESTO = {'src', 'sel', 'id', 'w', 'tipo', 'num', 'alt', 'icona', 'html', 'tono', 'tonoOcc'}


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


def nd(titolo=None, testo=None, icona=None, righe=None, tono=None, nota=None, riga=None, parafrasi=None):
    """Blocco di flusso/bivio/casi; tono: si (verde), no (rosso), forse (ambra), fine (risultato)."""
    b = {'titolo': titolo, 'testo': testo, 'icona': icona, 'righe': righe, 'tono': tono, 'nota': nota, 'riga': riga, 'parafrasi': parafrasi}
    return {a: v for a, v in b.items() if v is not None}


def caso(tono, etichetta, **k):
    b = nd(tono=tono, **k); b['etichetta'] = etichetta
    return b


def definizione(titolo, frase, parti=None, nota=None, msg=None, occhiello=None, parafrasi=None):
    """frase = definizione formale; parafrasi = «In altre parole», al clic sotto la frase."""
    return _d('definizione', titolo, frase=frase, parti=parti, nota=nota, msg=msg, occhiello=occhiello, parafrasi=parafrasi)


def flusso(titolo, blocchi, frecce=None, msg=None, occhiello=None, riga=None):
    return _d('flusso', titolo, blocchi=blocchi, frecce=frecce, msg=msg, occhiello=occhiello, riga=riga)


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


def tavola(titolo, intest, righe, chiave=None, esempi=None, msg=None, occhiello=None, tonoChiave=None, riga=None, regola=None):
    """Tavola di verità grande (V verdi, F rosse); regola = la frase che la spiega, accanto; chiave = indici delle righe da cerchiare; esempi = [nd…] accanto, uno per clic."""
    return _d('tavola', titolo, intest=intest, righe=righe, chiave=chiave, esempi=esempi, msg=msg, occhiello=occhiello, tonoChiave=tonoChiave, riga=riga, regola=regola)
