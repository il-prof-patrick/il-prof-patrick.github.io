"""Prove del flusso «un file di testo per capitolo». Uso: python prova_testi.py"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leggi_md import leggi_testo, leggi_capitolo

CAP = '## 9. Prova\n\n*Sottotitolo.*\n\n### 9.1 Primo\n\nTesto.\n\n'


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
    rendi.configura(modulo='Linguaggi e paradigmi')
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
    _errore(lambda: _rendi(1, dict(IC={'Titolo che non c’è': 'table'})), 'Titolo che non c’è')


def prova_nome_sconosciuto():
    _errore(lambda: _rendi(1, dict(ANIM={'F9.9.9': {}})), 'F9.9.9')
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


def prova_widget_senza_carte():   # non usata qui: il capitolo 1 di Linguaggi e paradigmi non ha widget
    """I widget di Linguaggi e paradigmi (regole o ML, che tipo di apprendimento) non sono a carte: il testo che vede lo studente sta nel loro JS."""
    for nome in ('F1.3.1', 'F1.8.2'):
        assert 'carte' not in _widget(1, nome), nome


def prova_blocchi_del_modulo():
    """[MATEMATICA] = riquadro «Sotto il cofano»; [DISEGNO] = infografica già disegnata; [IMMAGINE DA CERCARE] non va sulla pagina."""
    t = CAP + ('> **[MATEMATICA]** *La retta*\n> $y = ax + b$\n> a è la pendenza.\n\n'
               '> **[DISEGNO D1]** *Le fasi* · da guardare nei dettagli\n> File: _brainstorming/disegni/x.svg\n> Didascalia: le fasi.\n\n'
               '> **[IMMAGINE DA CERCARE]** un ritratto · di riconoscimento\n\nFine.\n')
    B = leggi_testo(t)[0]['sezioni'][0]['blocchi']
    assert B[1]['t'] == 'box' and B[1]['k'] == 'cofano' and B[1]['x'] == '$y = ax + b$\n\na è la pendenza.', B[1]
    assert B[2]['tipo'] == 'disegno' and B[2]['id'] == 'D1' and B[2]['file'].endswith('x.svg') and B[2]['did'] == 'le fasi.', B[2]
    assert [b['t'] for b in B] == ['p', 'box', 'figura', 'p'], B     # l'immagine da cercare sparisce


def prova_foto_nel_riquadro():
    """Una [FOTO] subito dopo un riquadro va dentro il riquadro (senza nome); una [FOTO nome] da sola resta una figura."""
    t = CAP + '> **[CONCETTO]** *Uno*\n> Testo.\n> **[FOTO]** *Ritratto* · di riconoscimento\n> ![Ritratto](https://x.it/a.jpg)\n> Fonte: https://x.it\n\n> **[FOTO F9.1.1]** *Sola* · da guardare nei dettagli\n> ![Sola](https://x.it/b.jpg)\n> Fonte: https://x.it\n'
    B = leggi_testo(t)[0]['sezioni'][0]['blocchi']
    assert B[1]['t'] == 'box' and 'foto' in B[1] and B[2]['t'] == 'figura' and B[2]['id'] == 'F9.1.1', B


def capitoli():
    cartella = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'testi')
    return sorted(int(f[4:6]) for f in os.listdir(cartella) if re.fullmatch(r'cap-\d\d\.md', f))


def prova_tipografia():
    from controlla_testo import mancanti
    assert mancanti(['Il "vero" e l\'ombrello'], 'Il “vero” e l’ombrello') == []
    assert mancanti(['Il **vero** e *l\'ombrello*'], 'Il vero e l’ombrello') == []
    assert mancanti(['Il vero e la pioggia'], 'Il vero e l’ombrello') == ['Il vero e la pioggia']


def prova_identico():
    from controlla_testo import controlla
    for n in capitoli():
        if not os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'capitolo-%02d.html' % n)):
            continue          # il testo c'è ma la pagina non è ancora stata costruita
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
        ('## 9. Prova\n\n*Sotto.*\n\nTesto perso.\n\n### 9.1 Primo\n\nTesto.\n', 'riga 5'),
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


def prova_figura_md_sconosciuta():
    import rendi
    _errore(lambda: rendi.figura_md(1, 'F9.9.9'), 'F9.9.9', 'cap-01.md')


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
         prova_blocchi_del_modulo, prova_foto_nel_riquadro, prova_tipografia, prova_identico, prova_lavora,
         prova_righe_perse, prova_figura_md_sconosciuta, prova_chiavi_maiuscole, prova_soluzione_formula,
         prova_sottotitolo_indice, prova_porta_occupata]

if __name__ == '__main__':
    for p in PROVE: p(); print('ok', p.__name__)
