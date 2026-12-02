"""Prove del flusso «un file di testo per capitolo». Uso: python prova_testi.py [contenuto.json di riferimento]
Con il json (solo durante il passaggio dal brainstorming ai file testi/cap-NN.md) controlla anche che ogni
capitolo letto dal suo file sia identico a quello del json."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leggi_md import leggi_testo, leggi_capitolo

CAP = '## 9. Prova\n\n*Sottotitolo.*\n\n### 9.1 Primo\n\nTesto.\n\n'


def prova_uguale_al_json(percorso):
    rif = json.load(open(percorso, encoding='utf8'))['chapters']
    for c in rif:
        assert leggi_capitolo(c['n']) == c, 'il capitolo %d letto dal file è diverso dal json' % c['n']


def prova_nome_fisso():
    a = CAP + '> **[SCHEMA A1]** *Uno*\n> descrizione\n\n> **[SCHEMA B2]** *Due*\n> descrizione\n'
    b = CAP + '> **[SCHEMA A1]** *Uno*\n> descrizione\n\n> **[SCHEMA]** *Nuovo*\n> descrizione\n\n> **[SCHEMA B2]** *Due*\n> descrizione\n'
    fa = [x for x in leggi_testo(a)[0]['sezioni'][0]['blocchi'] if x['t'] == 'figura']
    fb = [x for x in leggi_testo(b)[0]['sezioni'][0]['blocchi'] if x['t'] == 'figura']
    assert [x.get('id') for x in fa] == ['A1', 'B2']
    assert [x.get('id') for x in fb] == ['A1', None, 'B2']


def prova_tag_con_spazi():
    t = CAP + '> **[NELLA STORIA]** *Boole*\n> Testo.\n\n> **[DOMANDA ALLA CLASSE]** · scopo: errore\n> «Perché?»\n> **Risposta:** così.\n'
    B = leggi_testo(t)[0]['sezioni'][0]['blocchi']
    assert B[1] == {'t': 'box', 'k': 'storia', 'titolo': 'Boole', 'x': 'Testo.'}, B[1]
    assert B[2] == {'t': 'domanda', 'q': 'Perché?', 'scopo': 'errore', 'risposta': 'così.'}, B[2]


def prova_errore_con_riga():
    t = CAP + '> **[DOMANDA ALLA CLASSE]** · scopo: errore\n> manca la domanda\n'
    try:
        leggi_testo(t)
    except ValueError as e:
        assert 'riga 9' in str(e), str(e)
    else:
        raise AssertionError('una domanda senza «…» deve dare errore')


def _rendi(n, conf, testo=None):
    """Costruisce il capitolo n in una cartella temporanea (con testo finto se dato) e restituisce l'HTML."""
    import tempfile, rendi
    rendi.configura(modulo='Logica e IA simbolica')
    vecchio = rendi._CAP.pop(n, None)
    if testo: rendi._CAP[n] = leggi_testo(testo)[0]
    try:
        d = tempfile.mkdtemp()
        rendi.capitolo(n, conf, d)
        return open(os.path.join(d, 'capitolo-%02d.html' % n), encoding='utf8').read()
    finally:
        rendi._CAP.pop(n, None)
        if vecchio: rendi._CAP[n] = vecchio


def _errore(f, *parole):
    try:
        f()
    except ValueError as e:
        for p in parole: assert p in str(e), str(e)
    else:
        raise AssertionError('doveva dare errore: ' + ', '.join(parole))


def prova_icona_orfana():
    _errore(lambda: _rendi(3, dict(IC={'Titolo che non c’è': 'table'})), 'Titolo che non c’è')


def prova_nome_sconosciuto():
    _errore(lambda: _rendi(3, dict(ANIM={'F9.9.9': {}})), 'F9.9.9')
    doppio = CAP + '> **[SCHEMA A1]** *Uno*\n> d\n\n> **[SCHEMA A1]** *Due*\n> d\n'
    _errore(lambda: _rendi(9, dict(SCHEMI={'A1': dict(html='<p>x</p>')}), doppio), 'A1')


def prova_figura_da_realizzare():
    import rendi
    rendi.AVVISI.clear()
    h = _rendi(9, {}, CAP + 'Prima.\n\n> **[SCHEMA]** *Il disegno nuovo*\n> descrizione\n\n> **[WIDGET Z9]** *Prova tu · nuovo*\n> d\n\nDopo.\n')
    assert 'Il disegno nuovo' in h and h.count('<figure') >= 2, h
    assert sum('figura da realizzare' in a for a in rendi.AVVISI) == 2, rendi.AVVISI


def _widget(n, nome):
    import rendi
    return next(b for S in rendi.cap_json(n)['sezioni'] for b in S['blocchi'] if b.get('tipo') == 'widget' and b.get('id') == nome)


def prova_carte():
    p = _widget(2, 'F2.1.1')
    assert len(p['carte']) == 6 and p['fine'].startswith('Una proposizione afferma')
    assert p['carte'][4] == {'testo': '«La pizza è il cibo più buono»', 'giusta': 'no',
                             'spiega': 'no: è un giudizio personale, il valore cambia da persona a persona.'}, p['carte'][4]
    t, l = _widget(2, 'F2.5.3'), _widget(2, 'F2.5.4')
    assert len(t['carte']) == 12 and len(l['carte']) == 12
    assert t['carte'][0] == {'testo': '«Piove e fa freddo»', 'legenda': 'p = «piove», f = «fa freddo»', 'sol': 'p ∧ f',
                             'spiega': '«e» è la congiunzione: la frase è vera solo se sono vere tutte e due.'}, t['carte'][0]
    assert l['carte'][1]['testo'] == '¬(p ∧ f)' and l['carte'][1]['sol'].startswith('«Non è vero che')
    f = _widget(4, 'F4.5.2')['carte']
    assert len(f) == 11 and f[8]['nome'] == 'post hoc (falsa causa)' and f[8]['giusta'] == 'fallacia'
    r = _widget(4, 'F4.4.2')['carte']
    assert len(r) == 7 and r[2]['giusta'] == 'sillogismo ipotetico' and r[3]['giusta'] == 'eliminazione della congiunzione', r
    assert 'carte' not in _widget(2, 'F2.4.3')


def prova_tipografia():
    from controlla_testo import mancanti
    assert mancanti(['Il "vero" e l\'ombrello'], 'Il “vero” e l’ombrello') == []
    assert mancanti(['Il **vero** e *l\'ombrello*'], 'Il vero e l’ombrello') == []
    assert mancanti(['Il vero e la pioggia'], 'Il vero e l’ombrello') == ['Il vero e la pioggia']


def prova_identico():
    from controlla_testo import controlla
    for n in range(1, 10):
        assert controlla(n) == ([], []), (n, controlla(n))


def prova_lavora():
    from lavora import capitoli_cambiati, con_ricarica
    assert capitoli_cambiati({'02': 1.0, '03': 1.0}, {'02': 2.0, '03': 1.0}) == ['02']
    assert capitoli_cambiati({'02': 1.0}, {'02': 1.0, '10': 5.0}) == ['10']
    h = con_ricarica(b'<html><body>x</body></html>')
    assert b'<script' in h and b'__versione' in h and h.endswith(b'</body></html>')
    assert con_ricarica(b'senza corpo') == b'senza corpo'
    cartella = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
    for f in os.listdir(cartella):
        if f.endswith('.html'): assert '__versione' not in open(os.path.join(cartella, f), encoding='utf8').read(), f


def prova_righe_perse():
    """Nessuna riga scritta da Patrick può sparire in silenzio: o va sulla pagina o la costruzione si ferma."""
    casi = [
        ('## 9. Prova\n\nTesto senza sottotitolo.\n\n### 9.1 Primo\n\nTesto.\n', 'riga 3'),
        ('## 9. Prova\n\n*Sotto.*\n\n> **[ESEMPIO]** *Uno*\n> testo\n\n### 9.1 Primo\n\nTesto.\n', 'riga 5'),
        (CAP + '> **[DOMANDA ALLA CLASSE]** · scopo: x\n> «Perché?»\n> Seconda riga.\n> **Risposta:** così.\n', 'riga 9'),
        (CAP + '> **[ERRORE TIPICO]**\n> ✗ no\n> ✓ sì\n> Perché: così.\n', 'riga 9'),
        (CAP + '> **[RICORDA]**\n> 1. punto\n', 'riga 9'),
        (CAP + '```\ncodice senza fine\n', 'riga 9'),
        (CAP + '> **[SCHEMA Tavola]** *Titolo*\n> d\n', 'riga 9'),
        (CAP + '> **[Schema F1]** *Titolo*\n> d\n', 'riga 9'),
        (CAP + '> **[ESEMPIO]** *Uno*\n> testo\n> **[SCHEMA Tavola]** *Due*\n', 'riga 9'),
    ]
    for testo, riga in casi: _errore(lambda: leggi_testo(testo), riga)
    ok = leggi_testo('## 9. Prova\n\n*Sotto.*\n\n> **Nota per la fase 2:** indicazione.\n\n### 9.1 Primo\n\nTesto.\n')[0]
    assert ok['intro'] == 'Sotto.' and ok['sezioni'][0]['blocchi'] == [{'t': 'p', 'x': 'Testo.'}]
    ap = leggi_testo('## 9. Prova\n\n*Sotto.*\n\nApre.\n\nDue tipi:\n- uno;\n- due.\n\n### 9.1 Primo\n\nTesto.\n')[0]['apertura']
    assert ap == [{'t': 'p', 'x': 'Apre.'}, {'t': 'p', 'x': 'Due tipi:'}, {'t': 'list', 'items': ['uno;', 'due.']}], ap


def prova_figura_md_sconosciuta():
    import rendi
    _errore(lambda: rendi.figura_md(3, 'F9.9.9'), 'F9.9.9', 'cap-03.md')


def prova_chiavi_maiuscole():
    B = leggi_testo(CAP + '> **[WIDGET W1]** *Prova tu · x*\n> 1. «a» → **Sì**, certo.\n> 2. «b» → **Valido** (modus ponens): ok.\n')[0]['sezioni'][0]['blocchi']
    assert [c['giusta'] for c in B[1]['carte']] == ['si', 'valido'], B[1]['carte']


def prova_soluzione_formula():
    w = CAP + '> **[WIDGET W1]** *Prova tu · x*\n> 1. «Piove» (p = «piove», q = «fa freddo») → **%s**. spiega\n'
    assert leggi_testo(w % 'p ∧ ¬q')[0]['sezioni'][0]['blocchi'][1]['carte'][0]['sol'] == 'p ∧ ¬q'
    assert leggi_testo(w % '«Piove e fa freddo»')                       # una frase non si controlla come formula
    _errore(lambda: leggi_testo(w % '(p ∧ q'), 'parentesi')
    _errore(lambda: leggi_testo(w % 'p ∧ r'), 'r')


def prova_sottotitolo_indice():
    from rendi import con_descr
    js = "  capitoli: [\n    { n: 1, titolo: 'Uno', file: 'capitolo-01.html', descr: 'vecchia' },\n    { n: 2, titolo: 'Due', descr: 'altra' },\n"
    nuovo = con_descr(js, 1, 'L’idea nuova')
    assert "descr: 'L’idea nuova' }" in nuovo and "descr: 'altra'" in nuovo
    assert con_descr(js, 1, "con l'apice") .count("\\'") == 1


def prova_porta_occupata():
    from lavora import server
    a = server(8799)
    try:
        try:
            b = server(8799)
        except OSError:
            pass
        else:
            b.server_close(); raise AssertionError('due lavora.py sulla stessa porta')
    finally:
        a.server_close()


PROVE = [prova_nome_fisso, prova_tag_con_spazi, prova_errore_con_riga,
         prova_icona_orfana, prova_nome_sconosciuto, prova_figura_da_realizzare,
         prova_carte, prova_tipografia, prova_identico, prova_lavora,
         prova_righe_perse, prova_figura_md_sconosciuta, prova_chiavi_maiuscole, prova_soluzione_formula,
         prova_sottotitolo_indice, prova_porta_occupata]

if __name__ == '__main__':
    for p in PROVE: p(); print('ok', p.__name__)
    if len(sys.argv) > 1: prova_uguale_al_json(sys.argv[1]); print('ok prova_uguale_al_json')
