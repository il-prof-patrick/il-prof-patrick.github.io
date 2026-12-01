"""Legge il testo di un capitolo da testi/cap-NN.md (unica fonte del testo della pagina, scritta da Patrick) e restituisce
la struttura che usano rendi.py e slidelib.py. Niente file intermedi: si legge ogni volta che si costruisce.
Le figure hanno un nome fisso scritto nell'etichetta, «**[SCHEMA F3.1.2]**»: aggiungere una figura non cambia il nome delle altre.
Blocchi riconosciuti (righe che iniziano con «>»): [FOTO], [ANIMAZIONE], [SCHEMA], [DISEGNO], [WIDGET], [ESEMPIO], [NELLA STORIA],
[DOMANDA ALLA CLASSE], [ERRORE TIPICO], [RICORDA], [IN LABORATORIO], [CONCETTO] (idea principale, riquadro a parte), [MATEMATICA] (riquadro «Sotto il cofano»); un blocco «>» senza etichetta è un argomento scritto in colonna.
Uso: python leggi_md.py [NN] (stampa il riassunto dei capitoli)"""
import os, re, sys

QUI = os.path.dirname(os.path.abspath(__file__))
TESTI = os.path.join(QUI, '..', 'testi')
# etichetta [TIPO] o [TIPO nome]: il nome è una parola con una cifra o una minuscola (così «NELLA STORIA» resta un tipo)
TAG = re.compile(r'^\*\*\[([A-Z][A-Z ]*?)(?: ([^\s\]A-Z][^\s\]]*|[A-Z][^\s\]]*\d[^\s\]]*))?\]\*\*\s*(.*)$')
FIGURE = ('FOTO', 'ANIMAZIONE', 'SCHEMA', 'DISEGNO', 'WIDGET')


def titolo_tag(resto):
    """«*Titolo* · nota» → (Titolo, nota)."""
    m = re.match(r'\*(.+?)\*\s*(?:·\s*(.*))?$', resto.strip())
    return (m.group(1), (m.group(2) or '').strip()) if m else ('', resto.strip().lstrip('·').strip())


def pratica(titolo):
    """«Titolo {pratica}» → (Titolo, 'pratica'): la parte serve per la pratica, non per la verifica teorica (01/12/2026).
    «#### Titolo {teoria}» dentro un paragrafo {pratica}: quel sotto-paragrafo invece è teoria."""
    t = titolo.strip()
    for s in ('pratica', 'teoria'):
        if t.endswith('{' + s + '}'): return t[:-len(s) - 2].strip(), s
    return t, ''


def descrizione(riga):
    m = re.search(r'Descrizione:\s*«(.*)»', riga)
    return m.group(1) if m else ''


def foto(tit, nota, righe):
    url = pag = did = ''
    for r in righe:
        if r.startswith('!['): url = re.search(r'\]\((\S+)\)', r).group(1)
        elif r.startswith('Fonte:'): pag = r[6:].strip()
        elif r.startswith('Didascalia:'): did = r[11:].strip()
    if pag.startswith('commons:'):
        chiave = pag[8:].strip()
    else:
        chiave = 'web:' + url + '|' + (pag or url)
    return {'t': 'figura', 'tipo': 'foto', 'x': tit, 'tit': tit, 'did': did,
            'modo': 'grande' if 'dettagli' in nota else 'mg', 'foto': {'url': url, 'pagina': pag, 'chiave': chiave}}


CARTA = re.compile(r'^\d+\.\s+(«.*»)\s+→\s+(.*)$')                                       # «frase» → **risposta**…
SCRIVI = re.compile(r'^\d+\.\s+(.+?)\s+\(([a-z] = «.*?)\)\s+→\s+\*\*(.+?)\*\*\.?\s*(.*)$')   # frase (legenda) → **soluzione**. spiegazione
CHIAVI = {'sì': 'si'}


def chiave(k): k = k.strip().lower(); return CHIAVI.get(k, k)


def formula_ok(sol, legenda):
    """La soluzione di una carta «scrivi la formula»: simboli ammessi, parentesi chiuse, lettere della legenda."""
    if sol.startswith('«'): return            # è una frase (carte «dalla formula all'italiano»)
    if re.search(r'[^a-z\s¬∧∨⊕→↔()]', sol): raise ValueError('soluzione «%s»: simbolo non ammesso' % sol)
    p = 0
    for c in sol:
        p += (c == '(') - (c == ')')
        if p < 0: break
    if p: raise ValueError('soluzione «%s»: parentesi non bilanciate' % sol)
    fuori = sorted(set(re.findall(r'[a-z]', sol)) - set(re.findall(r'\b([a-z]) =', legenda)))
    if fuori: raise ValueError('soluzione «%s»: la lettera %s non è nella legenda' % (sol, ', '.join(fuori)))


def widget(tit, righe):
    """Blocco [WIDGET]: le righe numerate sono le carte (testo che vede lo studente), «Alla fine: …» il messaggio finale;
    le altre righe sono indicazioni per chi realizza il widget.
    Carte a scelta:   N. «frase» → **risposta**, spiegazione      (si vede: «risposta, spiegazione»)
                      N. «frase» → **risposta** (nome): spiegazione (si vede: «nome: spiegazione»)
    Carte da scrivere: N. frase o formula (legenda) → **soluzione**. spiegazione"""
    d = {'t': 'figura', 'tipo': 'widget', 'titolo': tit}
    carte, x = [], []
    for r in righe:
        if r.startswith('Alla fine:'): d['fine'] = r[10:].strip(); continue
        if not re.match(r'^\d+\.\s', r): x.append(r); continue
        m = SCRIVI.match(r)
        if m:
            formula_ok(m.group(3), m.group(2))
            carte.append({'testo': m.group(1), 'legenda': m.group(2), 'sol': m.group(3), 'spiega': m.group(4)}); continue
        m = CARTA.match(r)
        if not m: raise ValueError('carta del widget scritta male: «%s»' % r[:60])
        testo, resto = m.groups()
        k = re.match(r'^\*\*(.+?)\*\*\s*\((.*?)\):\s*(.*)$', resto)
        if k:
            carte.append({'testo': testo, 'giusta': chiave(k.group(1)), 'nome': k.group(2), 'spiega': k.group(3)}); continue
        k = re.match(r'^\*\*(.+?)\*\*', resto)
        if not k: raise ValueError('carta del widget senza **risposta** in grassetto: «%s»' % r[:60])
        carte.append({'testo': testo, 'giusta': chiave(k.group(1)), 'spiega': resto.replace('**', '', 2)})
    d['x'] = '\n'.join(x)
    if carte: d['carte'] = carte
    return d


def sottoblocco(tag, resto, righe):
    tit, nota = titolo_tag(resto)
    if tag == 'FOTO':
        return foto(tit, nota, righe)
    if tag == 'ANIMAZIONE':
        d = {'t': 'figura', 'tipo': 'animazione', 'titolo': tit, 'x': '\n'.join(righe), 'passi': [], 'inizio': ''}
        for r in righe:
            if r.startswith('**Fa capire:**'): d['capire'] = r[14:].strip()
            elif r.startswith('**Scena iniziale'): d['inizio'] = descrizione(r)
            elif r.startswith('**Passo'): d['passi'].append(descrizione(r))
        return d
    if tag == 'WIDGET':
        return widget(tit, righe)
    if tag == 'SCHEMA':
        return {'t': 'figura', 'tipo': 'schema', 'titolo': tit, 'x': '\n'.join(righe)}
    if tag == 'DISEGNO':     # infografica SVG già approvata (skill 1): file e didascalia
        d = {'t': 'figura', 'tipo': 'disegno', 'titolo': tit, 'x': '\n'.join(righe), 'did': '', 'file': ''}
        for r in righe:
            if r.startswith('Didascalia:'): d['did'] = r[11:].strip()
            elif r.startswith('File:'): d['file'] = r[5:].strip()
        return d
    if tag == 'IMMAGINE DA CERCARE':
        return None      # foto ancora da trovare: nella pagina non compare
    if tag in ('ESEMPIO', 'NELLA STORIA', 'CONCETTO', 'MATEMATICA', 'IN LABORATORIO'):
        return {'t': 'box', 'k': {'ESEMPIO': 'esempio', 'NELLA STORIA': 'storia', 'CONCETTO': 'concetto', 'MATEMATICA': 'cofano', 'IN LABORATORIO': 'lab'}[tag], 'titolo': tit,
                # «Sotto il cofano»: ogni riga (formula, esempio) è un paragrafo a sé; le voci «- » restano un elenco
                'x': (re.sub(r'\n(?!- |\n)', '\n\n', '\n'.join(righe)) if tag == 'MATEMATICA' else '\n'.join(righe)).strip()}
    if tag == 'DOMANDA ALLA CLASSE':
        resto_r = [r for r in righe if r.strip() and not r.startswith(('«', '**Risposta:**'))]
        if resto_r: raise ValueError('nella domanda ci vanno solo la riga «…» e **Risposta:** (in più: «%s»)' % resto_r[0][:50])
        q = next(r for r in righe if r.startswith('«'))
        risp = next((r for r in righe if r.startswith('**Risposta:**')), '')
        return {'t': 'domanda', 'q': q.strip('«»'), 'scopo': re.sub(r'^·?\s*scopo:\s*', '', resto.strip()), 'risposta': risp[13:].strip()}
    if tag == 'ERRORE TIPICO':
        resto_r = [r for r in righe if r.strip() and not r.startswith(('✗', '✓'))]
        if resto_r: raise ValueError('nell\'errore tipico ci vanno solo la riga ✗ e la riga ✓ (in più: «%s»)' % resto_r[0][:50])
        no = next(r for r in righe if r.startswith('✗'))
        si = next(r for r in righe if r.startswith('✓'))
        return {'t': 'errore', 'errata': no[1:].strip(), 'corretta': si[1:].strip()}
    if tag == 'RICORDA':
        resto_r = [r for r in righe if r.strip() and not r.startswith('- ')]
        if resto_r: raise ValueError('nel Ricorda ogni punto comincia con «- » (in più: «%s»)' % resto_r[0][:50])
        return {'t': 'ricorda', 'items': [r[2:].strip() for r in righe if r.startswith('- ')]}
    raise ValueError('etichetta sconosciuta: ' + tag)


def blocco(tag, resto, righe, nome):
    b = sottoblocco(tag, resto, righe)
    if b is None: return None
    if nome:
        if tag not in FIGURE: raise ValueError('[%s] non ha un nome: «%s» va tolto' % (tag, nome))
        b['id'] = nome
    return b


def citazione(righe):
    """Un gruppo di righe «>»: uno o più blocchi con etichetta, oppure un argomento in colonna."""
    righe = [re.sub(r'^>\s?', '', r) for r in righe]
    for r in righe:
        if re.match(r'^\*{0,2}\[[A-Za-z][^\]]*\]', r) and not TAG.match(r):
            raise ValueError('etichetta scritta male: «%s» (si scrive **[TIPO]** o **[TIPO nome]**, con il nome che ha una cifra)' % r[:40])
    if not TAG.match(righe[0]):
        prem, concl, sopra = [], [], True
        for r in righe:
            if re.fullmatch(r'[―—─-]{3,}', r.strip()): sopra = False
            elif r.strip(): (prem if sopra else concl).append(r.strip())
        return [{'t': 'arg', 'premesse': prem, 'conclusione': concl}]
    out, cur = [], None
    for r in righe:
        m = TAG.match(r)
        if m:
            if cur: out.append(blocco(*cur))
            cur = (m.group(1), m.group(3), [], m.group(2))
        else:
            cur[2].append(r)
    out.append(blocco(*cur))
    # una foto subito dopo un riquadro (nello stesso gruppo) va dentro il riquadro
    fin = []
    for b in [x for x in out if x]:
        if b.get('tipo') == 'foto' and fin and fin[-1]['t'] == 'box':
            fin[-1].setdefault('foto', b['foto']); fin[-1].setdefault('foto_tit', b['tit'])
            fin[-1].setdefault('foto_tutte', []).append([b['foto']['chiave'], b['tit']])
        else:
            fin.append(b)
    return fin


def leggi_testo(testo):
    """Il testo di uno o più capitoli → lista di capitoli."""
    L = testo.split('\n')
    capitoli, cap, sez = [], None, None
    i = 0

    def agg(b):
        if b['t'] == 'ricorda': cap['ricorda'] = b['items']; return
        sez['blocchi'].append(b)

    while i < len(L):
        r = L[i]
        if m := re.match(r'^## (\d+)\. (.+)$', r):
            t, pr = pratica(m.group(2))
            cap = {'n': int(m.group(1)), 'titolo': t, 'intro': '', 'sezioni': [], 'ricorda': [], 'pratica': pr == 'pratica'}
            capitoli.append(cap); sez = None; i += 1; continue
        if cap is None or not r.strip() or r.strip() == '---':
            i += 1; continue
        if m := re.match(r'^### (\d+\.\d+) (.+)$', r):
            t, pr = pratica(m.group(2))
            sez = {'num': m.group(1), 'titolo': t, 'blocchi': [], 'pratica': pr == 'pratica'}
            cap['sezioni'].append(sez); i += 1; continue
        if sez is None:
            if re.fullmatch(r'\*[^*].*\*', r.strip()) and not cap['intro']: cap['intro'] = r.strip()[1:-1]
            elif not r.startswith('> **Nota'):    # le note «> **Nota per la fase 2:**» sono indicazioni, non testo
                raise ValueError('riga %d: prima del primo «### N.1» ci va solo il sottotitolo in corsivo (questa riga non andrebbe sulla pagina)' % (i + 1))
            i += 1; continue
        if r.startswith('#### '):
            t, pr = pratica(r[5:])
            agg({'t': 'h3', 'x': t, 'pratica': pr == 'pratica', 'teoria': pr == 'teoria'}); i += 1; continue
        if r.startswith('>'):
            j = i
            while j < len(L) and L[j].startswith('>'): j += 1
            try:
                for b in citazione(L[i:j]): agg(b)
            except (StopIteration, ValueError, AttributeError, TypeError) as e:
                raise ValueError('riga %d: blocco «%s» scritto male%s' % (i + 1, L[i][:60], (' (' + str(e) + ')') if str(e) else '')) from None
            i = j; continue
        if r.startswith('```'):      # blocco di codice
            j = i + 1
            while j < len(L) and not L[j].startswith('```'): j += 1
            if j == len(L): raise ValueError('riga %d: blocco di codice ``` non chiuso' % (i + 1))
            agg({'t': 'quote', 'righe': L[i + 1:j]}); i = j + 1; continue
        if r.startswith('|'):
            j = i
            while j < len(L) and L[j].startswith('|'): j += 1
            SEGNO = chr(1)   # una barra scritta come \| dentro una cella non separa le colonne
            rows = [[c.strip().replace(SEGNO, '|') for c in x.replace('\\|', SEGNO).strip().strip('|').split('|')] for x in L[i:j]]
            rows = [x for x in rows if not all(re.fullmatch(r':?-{3,}:?', c) for c in x)]
            agg({'t': 'table', 'rows': rows}); i = j; continue
        if re.match(r'^(- |\d+\. )', r):
            num = not r.startswith('- ')
            j = i; items = []; sub = {}     # «  - voce»: sotto-elenco della voce sopra (un solo livello)
            while j < len(L) and (re.match(r'^(- |\d+\. )', L[j]) or (items and re.match(r'^ {2,}- ', L[j]))):
                if L[j].startswith(' '): sub.setdefault(len(items) - 1, []).append(L[j].strip()[2:].strip())
                else: items.append(re.sub(r'^(- |\d+\. )', '', L[j]).strip())
                j += 1
            blocco = {'t': 'num' if num else 'list', 'items': items}
            if sub: blocco['sub'] = sub
            agg(blocco); i = j; continue
        agg({'t': 'p', 'x': r.strip()}); i += 1
    return capitoli



def leggi_capitolo(n):
    """Il capitolo n letto da testi/cap-NN.md (gli errori dicono file e riga)."""
    f = os.path.join(TESTI, 'cap-%02d.md' % n)
    try:
        C = leggi_testo(open(f, encoding='utf8').read())
    except ValueError as e:
        raise ValueError('cap-%02d.md %s' % (n, e)) from None
    if len(C) != 1 or C[0]['n'] != n: raise ValueError('cap-%02d.md deve contenere un solo capitolo, «## %d. …»' % (n, n))
    return C[0]


if __name__ == '__main__':
    NN = sys.argv[1:] or sorted(f[4:6] for f in os.listdir(TESTI) if re.fullmatch(r'cap-\d\d\.md', f))
    for x in NN:
        c = leggi_capitolo(int(x))
        tipi = {}
        for S in c['sezioni']:
            for b in S['blocchi']:
                k = b['t'] + ('/' + b['tipo'] if b['t'] == 'figura' else '')
                tipi[k] = tipi.get(k, 0) + 1
        print(c['n'], c['titolo'], len(c['sezioni']), 'sezioni', 'ricorda:', len(c['ricorda']), tipi)
