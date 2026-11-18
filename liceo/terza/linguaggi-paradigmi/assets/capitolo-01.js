/* Modulo Linguaggi e paradigmi — aiuti comuni a tutte le scene e ai widget (montato in testa a ogni assets/capitolo-NN.js da monta_js.py) */
(function () {
  'use strict';
  var K = window.SCENA, S = K.S, costruisci = K.costruisci, W = window.WIDGET;
  var PELLE = '#e8b48c', CAPELLI = '#3a2b24', VERDE = 'var(--brand-600)', AMBRA = 'var(--accent-500)';

  /* Punta di freccia comune (una per scena, colore del tratto). */
  function frecce(svg, pre) {
    var d = S(svg, 'defs', {});
    [['ok', VERDE], ['att', AMBRA], ['n', 'var(--border-strong)']].forEach(function (c) {
      var m = S(d, 'marker', { id: pre + '-' + c[0], viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto' });
      S(m, 'path', { d: 'M0 0 L10 5 L0 10 z', fill: c[1] });
    });
  }

  /* Persona con volto minimo e braccia corte, in piedi con i piedi in (x, y).
     o: { maglia, capelli: 'corti'|'coda', berretto: colore, binocolo: 'occhi'|'mano', p, f } */
  function persona(svg, x, y, o) {
    o = o || {};
    var g = S(svg, 'g', K.pa(o)), maglia = o.maglia || VERDE;
    function E(t, a) { return S(g, t, a); }
    // gambe e scarpe
    E('path', { d: 'M' + (x - 7) + ' ' + (y - 36) + ' V' + (y - 4) + ' M' + (x + 7) + ' ' + (y - 36) + ' V' + (y - 4), stroke: 'var(--ink-muted)', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
    E('path', { d: 'M' + (x - 13) + ' ' + y + ' h11 M' + (x + 2) + ' ' + y + ' h11', stroke: 'var(--ink)', 'stroke-width': 6, 'stroke-linecap': 'round' });
    // busto
    E('rect', { x: x - 16, y: y - 80, width: 32, height: 48, rx: 10, fill: maglia });
    // braccia (spalla → gomito in basso → mano); con il binocolo agli occhi le mani salgono al viso
    var mani;
    if (o.binocolo === 'occhi') {
      E('path', { d: 'M' + (x - 13) + ' ' + (y - 74) + ' L' + (x - 18) + ' ' + (y - 58) + ' L' + (x - 6) + ' ' + (y - 96), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      E('path', { d: 'M' + (x + 13) + ' ' + (y - 74) + ' L' + (x + 18) + ' ' + (y - 58) + ' L' + (x + 6) + ' ' + (y - 96), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      mani = [[x - 6, y - 96], [x + 6, y - 96]];
    } else {
      E('path', { d: 'M' + (x - 14) + ' ' + (y - 74) + ' L' + (x - 22) + ' ' + (y - 54) + ' L' + (x - 18) + ' ' + (y - 36), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      E('path', { d: 'M' + (x + 14) + ' ' + (y - 74) + ' L' + (x + 22) + ' ' + (y - 54) + ' L' + (x + 18) + ' ' + (y - 36), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      mani = [[x - 18, y - 36], [x + 18, y - 36]];
    }
    // testa: collo, viso, capelli, occhi con pupille, sopracciglia, bocca
    E('rect', { x: x - 4, y: y - 88, width: 8, height: 8, fill: PELLE });
    var ty = y - 104;
    if (o.capelli === 'coda') E('path', { d: 'M' + (x + 12) + ' ' + (ty - 6) + ' q12 6 8 24', stroke: CAPELLI, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' });
    E('circle', { cx: x, cy: ty, r: 16, fill: PELLE });
    E('path', { d: 'M' + (x - 16) + ' ' + (ty - 1) + ' a16 16 0 0 1 32 0 q-8 -9 -16 -7 q-9 -2 -16 7 z', fill: CAPELLI });
    if (o.berretto) {   // berretto con visiera (guardia)
      E('path', { d: 'M' + (x - 16) + ' ' + (ty - 5) + ' a16 14 0 0 1 32 0 z', fill: o.berretto });
      E('rect', { x: x - 19, y: ty - 7, width: 38, height: 5, rx: 2.5, fill: 'var(--ink)' });
    }
    if (o.binocolo !== 'occhi') {
      [-6, 6].forEach(function (d) {
        E('circle', { cx: x + d, cy: ty + 2, r: 3.4, fill: '#fff' });
        E('circle', { cx: x + d, cy: ty + 2.4, r: 1.9, fill: 'var(--ink)' });
        E('path', { d: 'M' + (x + d - 4) + ' ' + (ty - 4) + ' h8', stroke: CAPELLI, 'stroke-width': 1.6, 'stroke-linecap': 'round' });
      });
    }
    E('path', { d: 'M' + (x - 5) + ' ' + (ty + 9) + ' q5 4 10 0', stroke: 'var(--ink)', 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' });
    // binocolo
    if (o.binocolo === 'occhi') binocolo(g, x, ty + 1);
    else if (o.binocolo === 'mano') binocolo(g, mani[1][0] + 2, mani[1][1] - 6);
    // mani (sopra il binocolo)
    mani.forEach(function (m) { E('circle', { cx: m[0], cy: m[1], r: 4.2, fill: PELLE }); });
    return g;
  }
  function binocolo(g, x, y) {
    [-6, 6].forEach(function (d) { S(g, 'rect', { x: x + d - 5, y: y - 6, width: 10, height: 13, rx: 3, fill: 'var(--ink)' }); });
    S(g, 'rect', { x: x - 2, y: y - 3, width: 4, height: 6, fill: 'var(--ink-muted)' });
  }

  /* Riga di testo con alcune parole in evidenza: parti = [[testo, 'b'|'a'|''], …] */
  function riga(svg, x, y, parti, o, anchor) {
    var t = S(svg, 'text', Object.assign({ x: x, y: y, 'class': 't-n', 'text-anchor': anchor || 'start' }, K.pa(o)));
    parti.forEach(function (p) {
      var s = S(t, 'tspan', {}, p[0]);
      if (p[1] === 'b') { s.setAttribute('font-weight', 700); s.setAttribute('fill', 'var(--brand-ink)'); }
      if (p[1] === 'a') { s.setAttribute('font-weight', 700); s.setAttribute('fill', 'var(--accent-ink)'); }
      if (p[1] === 'k') { s.setAttribute('font-weight', 700); }
    });
    return t;
  }

  /* ---------- altri aiuti comuni: tavole di verità, frasi a pezzi, testo a capo, widget a carte ---------- */
  var ROSSO = 'var(--errore-ink)';

  /* In Presenta in aula un widget deve stare tutto nel palco: parte da uno zoom di 1,5 (si legge da lontano)
     e scende finché tutto sta nello spazio; si ricalcola quando il contenuto cambia (come nel modulo CSS). */
  var registraOrig = W.registra;
  W.registra = function (nome, fn) { registraOrig(nome, function (el) { fn(el); adattaAula(el); }); };
  function adattaAula(el) {
    var fig = el.closest && el.closest('.pl-figura'); if (!fig) return;
    var t = 0;
    function fit() {
      var z = 1.5;
      for (var k = 0; k < 8; k++) {
        el.style.zoom = z.toFixed(3);
        var sh = fig.scrollHeight, ch = fig.clientHeight;
        if (sh <= ch + 1 || ch < 100) break;
        z = Math.max(0.4, z * (ch / sh) * 0.99);
      }
    }
    requestAnimationFrame(fit);
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(fit, 30); }).observe(el, { childList: true, subtree: true, characterData: true });
  }


  /* Valore di verità scritto in una cella: V verde, F rosso. */
  function vf(A, x, y, v, o, g) {
    var t = A.txt(x, y, v, v === 'V' ? 't-b' : (v === 'F' ? 't-e' : 't'), o, 'middle', g);
    t.style.fontSize = '15px'; t.style.fontWeight = '700';
    return t;
  }

  /* Tavola di verità disegnata nello svg.
     x, y: angolo in alto a sinistra; larg: larghezze delle colonne; intest: intestazioni; righe: valori ('V'/'F'/'');
     o.alt: altezza riga (34); o.cella(r, c): opzioni di passo per la cella (null = non disegnarla); o.testa: opzioni per l'intestazione;
     o.finale: indice della colonna da evidenziare (sfondo verde chiaro). Restituisce le coordinate per aggiungere evidenze. */
  function tavola(svg, A, x, y, larg, intest, righe, o) {
    o = o || {};
    var h = o.alt || 34, X = [x], tot = 0;
    larg.forEach(function (w) { X.push(X[X.length - 1] + w); tot += w; });
    var g = A.g(o.testa || {});
    A.box(x, y, tot, h + righe.length * h, 'nodo', {}, g).style.fill = 'var(--surface-000)';
    [].concat(o.finale == null ? [] : o.finale).forEach(function (fc) { var f = A.box(X[fc], y + h, larg[fc], righe.length * h, 'fondo', o.finaleP || {}, g); f.style.fill = { no: 'var(--errore-bg)', att: 'var(--accent-100)' }[o.finaleTono] || 'var(--brand-100)'; });
    A.box(x, y, tot, h, 'fondo', {}, g);
    intest.forEach(function (t, c) { var tt = A.txt(X[c] + larg[c] / 2, y + h / 2 + 5, t, 't', {}, 'middle', g); tt.style.fontFamily = 'var(--font-mono)'; });
    for (var c = 1; c < larg.length; c++) A.path('M' + X[c] + ' ' + y + ' V' + (y + h + righe.length * h), 'lin', {}, null, g).style.strokeWidth = 1;
    for (var r = 0; r <= righe.length; r++) A.path('M' + x + ' ' + (y + h + r * h) + ' H' + (x + tot), 'lin', {}, null, g).style.strokeWidth = r === 0 ? 2 : 1;
    righe.forEach(function (riga_, r) {
      riga_.forEach(function (v, c) {
        var op = o.cella ? o.cella(r, c) : {};
        if (op === null || !v) return;
        vf(A, X[c] + larg[c] / 2, y + h + r * h + h / 2 + 5, v, op);
      });
    });
    return { X: X, y: y, h: h, tot: tot, riga: function (r) { return y + h + r * h; } };
  }

  /* Evidenzia una riga intera della tavola (rettangolo sotto i valori): cls 'evid' verde, 'guasto' rosso, 'att' ambra. */
  function evidRiga(A, T, r, cls, o) {
    var b = A.box(T.X[0] + 2, T.riga(r) + 2, T.tot - 4, T.h - 4, 'nodo', o);
    var st = { evid: 'fill:var(--brand-100);stroke:var(--brand-600)', guasto: 'fill:var(--errore-bg);stroke:var(--errore-ink)', att: 'fill:var(--accent-100);stroke:var(--accent-500)', tratt: 'fill:none;stroke:var(--accent-500);stroke-dasharray:6 4' }[cls];
    b.setAttribute('style', st + ';stroke-width:2');
    return b;
  }

  /* Frase scritta a pezzi, centrata in cx: pezzi = [[testo, tipo]], tipo '' normale, 'a' ambra (connettivo), 'b' verde (atomica), 'k' grassetto.
     Misura i pezzi dopo averli scritti e restituisce per ciascuno { x0, x1, centro }. */
  function frase(svg, cx, y, pezzi, o, dim) {
    var g = S(svg, 'g', K.pa(o)), xs = [], x = 0;
    pezzi.forEach(function (p) {
      var t = S(g, 'text', { x: x, y: y, 'class': 't-n', 'text-anchor': 'start' }, p[0]);
      t.style.fontSize = (dim || 20) + 'px';
      t.style.whiteSpace = 'pre';   // gli spazi in testa e in coda contano nella misura
      if (p[1] === 'a') { t.setAttribute('fill', 'var(--accent-ink)'); t.style.fontWeight = '700'; }
      if (p[1] === 'b') { t.setAttribute('fill', 'var(--brand-ink)'); t.style.fontWeight = '700'; }
      if (p[1] === 'k') { t.style.fontWeight = '700'; }
      if (p[1] === 'm') { t.style.fontFamily = 'var(--font-mono)'; }
      var w = t.getComputedTextLength ? t.getComputedTextLength() : p[0].length * (dim || 20) * 0.5;
      if (!w) w = p[0].length * (dim || 20) * 0.5;
      // la larghezza resta quella misurata anche quando arriva il carattere del sito: sottolineature e frecce restano allineate
      if (p[0].trim()) { t.setAttribute('textLength', w.toFixed(1)); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
      xs.push([x, x + w]); x += w;
    });
    var sp = cx - x / 2;
    [].forEach.call(g.children, function (t, i) { t.setAttribute('x', xs[i][0] + sp); });
    return { g: g, pezzi: xs.map(function (a) { return { x0: a[0] + sp, x1: a[1] + sp, c: (a[0] + a[1]) / 2 + sp }; }) };
  }

  /* Testo su più righe (a capo dopo circa n caratteri). */
  function acapo(testo, n) {
    var parole = testo.split(' '), righe = [''];
    parole.forEach(function (p) {
      var r = righe[righe.length - 1];
      if (r && (r + ' ' + p).length > n) righe.push(p); else righe[righe.length - 1] = r ? r + ' ' + p : p;
    });
    return righe;
  }
  function righe(A, x, y, testo, n, cls, o, anchor, passo) {
    return acapo(testo, n).map(function (r, i) { return A.txt(x, y + i * (passo || 18), r, cls || 't-n', o, anchor || 'start'); });
  }

  /* Pillola con una scritta (vera / falsa / certo / probabile). tono: 'ok' | 'no' | 'att' */
  function pillola(A, cx, cy, testo, tono, o, w) {
    w = w || Math.max(54, testo.length * 8 + 18);
    var g = A.g(o);
    var b = A.box(cx - w / 2, cy - 12, w, 24, tono === 'ok' ? 'nodo evid' : (tono === 'no' ? 'nodo guasto' : 'nodo'), {}, g); b.setAttribute('rx', 12);
    if (tono === 'att') b.setAttribute('style', 'fill:var(--accent-100);stroke:var(--accent-500)');
    A.txt(cx, cy + 5, testo, tono === 'ok' ? 't-b' : (tono === 'no' ? 't-e' : 't-a'), {}, 'middle', g);
    return g;
  }

  /* Widget a carte: una frase per volta, lo studente sceglie e al clic vede la spiegazione.
     carte: [{ testo, giusta: chiave, spiega, nome? }]; scelte: [[chiave, etichetta]] */
  function widgetCarte(nome, titolo, scelte, carte, fineTesto) {
    W.registra(nome, function (el) {
      var b = W.base(el, titolo, 'carta 1 di ' + carte.length);
      var badge = el.querySelector('.wid-badge');
      var n = 0, punti = 0, risposto = false;
      b.ctrl.className = 'wid-carte';
      var carta = W.h('blockquote', { 'class': 'carta-frase' });
      var tasti = W.h('div', { 'class': 'wid-gruppo', role: 'group', 'aria-label': 'Risposta' });
      var bott = scelte.map(function (s) { var t = W.bottone(s[1], function () { rispondi(s[0]); }); tasti.appendChild(t); return t; });
      var bAv = W.bottone('Avanti', function () { n++; mostra(); }, 'primario');
      var bDa = W.bottone('Ricomincia', function () { n = 0; punti = 0; mostra(); });
      b.ctrl.appendChild(carta); b.ctrl.appendChild(tasti); b.ctrl.appendChild(W.h('div', { 'class': 'wid-gruppo' }, [bAv, bDa]));
      b.chiudi();
      function mostra() {
        risposto = false;
        if (n >= carte.length) {
          carta.textContent = 'Hai risposto bene a ' + punti + ' carte su ' + carte.length + '.';
          tasti.hidden = true; bAv.hidden = true; bDa.hidden = false; badge.textContent = 'fine';
          b.dica(fineTesto || 'Premi «Ricomincia» per rifarlo.', 'ok'); return;
        }
        var c = carte[n];
        badge.textContent = 'carta ' + (n + 1) + ' di ' + carte.length;
        carta.textContent = c.testo; tasti.hidden = false; bAv.hidden = true; bDa.hidden = true;
        bott.forEach(function (t) { t.disabled = false; t.setAttribute('aria-pressed', 'false'); });
        b.dica('Scegli una risposta.');
      }
      function rispondi(k) {
        if (risposto) return; risposto = true;
        var c = carte[n], ok = k === c.giusta; if (ok) punti++;
        bott.forEach(function (t, i) { t.disabled = true; t.setAttribute('aria-pressed', String(scelte[i][0] === k)); });
        bAv.hidden = false; bAv.textContent = n === carte.length - 1 ? 'Vedi il risultato' : 'Avanti';
        b.dica((ok ? 'Giusto. ' : 'Non proprio. ') + (c.nome ? c.nome + ': ' : '') + c.spiega, ok ? 'ok' : 'no');
      }
      mostra();
    });
  }

/* Capitolo 1 · I linguaggi di programmazione — animazioni a passi: compilatore e interprete (1.4), un testo dove serve un numero (1.5) */

  var MONO = 'var(--font-mono)';
  /* Riga di codice in carattere a spaziatura fissa */
  function codice(A, x, y, t, o, cls, dim) {
    var e = A.txt(x, y, t, cls || 't-mono', o, 'start');
    e.style.fontFamily = MONO; e.style.fontSize = (dim || 12.5) + 'px';
    return e;
  }
  /* Banda colorata dietro una riga: ok (verde chiaro), err (rosso chiaro), spenta (grigio) */
  function banda(A, x, y, w, h, tono, o) {
    var b = A.box(x, y, w, h, 'nodo', o);
    b.style.fill = { ok: 'var(--brand-100)', err: 'var(--errore-bg)', spenta: 'var(--surface-200)' }[tono];
    b.style.stroke = 'none'; b.setAttribute('rx', 3);
    return b;
  }

  /* ===================== 1.4 · lo stesso programma, compilato e interpretato ===================== */
  costruisci('f-compila', function (svg, A) {
    var PROG = ['stampa "Inizio"', 'a = 2 + 3', 'stampa a', 'stampa b', 'stampa "Fine"'];
    var YR = function (i) { return 70 + i * 22; };                    // linea di base della riga i del programma
    var YO = function (i) { return 226 + i * 22; };                   // linea di base della riga i dell'output

    function corsia(x0, titolo, bande) {
      var f = A.box(x0, 8, 340, 334, 'fondo'); f.style.fill = 'var(--surface-000)'; f.style.stroke = 'var(--border-strong)'; f.style.strokeWidth = 1.5;
      A.txt(x0 + 170, 32, titolo, 't-eti');
      A.box(x0 + 20, 46, 300, 122, 'nodo').style.fill = 'var(--surface-100)';
      bande(x0 + 18);                                                 // le bande stanno dietro il testo del programma
      PROG.forEach(function (r, i) {
        A.txt(x0 + 36, YR(i), String(i + 1), 't-s', {}, 'end');
        if (i === 3) {                                                // la riga 4 cambia al passo 6
          codice(A, x0 + 50, YR(i), r, { f: 5 });
          codice(A, x0 + 50, YR(i), 'stampa a * 2', { p: 6 });
        } else codice(A, x0 + 50, YR(i), r);
      });
      A.txt(x0 + 20, 194, 'OUTPUT', 't-s', {}, 'start');
      A.box(x0 + 20, 202, 300, 98, 'nodo').style.fill = 'var(--surface-000)';
    }
    corsia(10, 'COMPILATORE', function (x) {
      for (var i = 0; i < 5; i++) banda(A, x, YR(i) - 15, 300, 20, 'ok', { p: 1, f: 1, r: i * 120 }).style.fillOpacity = .9;   // legge tutto (passo 1)
      banda(A, x, YR(3) - 15, 300, 20, 'err', { p: 2, f: 5 });                                                                   // trova l'errore (passo 2)
    });
    corsia(370, 'INTERPRETE', function (x) {
      banda(A, x, YR(0) - 15, 300, 20, 'ok', { p: 3, f: 3 });                                                                    // una riga alla volta
      banda(A, x, YR(1) - 15, 300, 20, 'ok', { p: 4, f: 4 });
      banda(A, x, YR(2) - 15, 300, 20, 'ok', { p: 4, f: 4, r: 500 });
      banda(A, x, YR(3) - 15, 300, 20, 'err', { p: 5, f: 5 });                                                                   // si ferma alla riga 4
      banda(A, x, YR(4) - 15, 300, 20, 'spenta', { p: 5, f: 5 });
    });

    /* compilatore: legge tutto (passo 1), trova l'errore (passo 2), corretto produce l'eseguibile (passo 6) */
    codice(A, 40, YO(0), 'errore alla riga 4: b non esiste', { p: 2, f: 5 }, 't-e');
    codice(A, 40, 326, 'nessun eseguibile prodotto', { p: 2, f: 5 }, 't-e', 13);
    ['Inizio', '5', '10', 'Fine'].forEach(function (t, i) { codice(A, 40, YO(i), t, { p: 6, r: i * 260 }); });
    A.txt(180, 322, 'programma.exe prodotto', 't-b', { p: 6 });
    A.txt(180, 338, 'gira anche senza il compilatore', 't-m', { p: 6, r: 300 });

    /* interprete: una riga alla volta (passi 3 e 4), si ferma alla riga 4 (passo 5), poi corretto (passo 6) */
    codice(A, 400, YO(0), 'Inizio', { p: 3 });
    codice(A, 400, YO(1), '5', { p: 4, r: 900 });
    codice(A, 400, YO(2), 'errore alla riga 4: b non esiste', { p: 5, f: 5, r: 300 }, 't-e');
    A.txt(540, 330, 'si ferma: la riga 5 non parte', 't-e', { p: 5, f: 5, r: 300 });
    ['10', 'Fine'].forEach(function (t, i) { codice(A, 400, YO(2 + i), t, { p: 6, r: i * 260 }); });
    A.txt(540, 322, 'l’interprete serve', 't-m', { p: 6 });
    A.txt(540, 338, 'a ogni esecuzione', 't-m', { p: 6, r: 300 });
  });

  /* ===================== 1.5 · un testo dove serve un numero ===================== */
  costruisci('f-tipi', function (svg, A) {
    function corsia(x0, titolo, tag, banda_) {
      var f = A.box(x0, 8, 232, 314, 'fondo'); f.style.fill = 'var(--surface-000)'; f.style.stroke = 'var(--border-strong)'; f.style.strokeWidth = 1.5;
      A.txt(x0 + 116, 32, titolo, 't-eti');
      A.txt(x0 + 116, 50, tag, 't-m');
      A.box(x0 + 12, 62, 208, 88, 'nodo').style.fill = 'var(--surface-100)';
      banda_();                                                       // le bande stanno dietro il testo del codice
      A.txt(x0 + 12, 168, 'RISULTATO', 't-s', {}, 'start');
      A.box(x0 + 12, 176, 208, 136, 'nodo').style.fill = 'var(--surface-000)';
    }
    corsia(8, 'JAVA', 'statica · forte', function () { banda(A, 20, 73, 188, 20, 'err', { p: 1 }).style.fillOpacity = .9; });
    corsia(244, 'PYTHON', 'dinamica · forte', function () {
        });
    corsia(480, 'JAVASCRIPT', 'dinamica · debole', function () { banda(A, 492, 73, 188, 20, 'ok', { p: 3 }); });

    /* Java: l'errore si trova prima di eseguire (passo 1) */
    codice(A, 30, 88, 'int x = "3";');
    codice(A, 24, 200, 'errore di compilazione:', { p: 1 }, 't-e', 12);
    codice(A, 24, 220, 'String non si può', { p: 1, r: 250 }, 't-m', 12);
    codice(A, 24, 238, 'convertire in int', { p: 1, r: 250 }, 't-m', 12);
    A.txt(124, 290, 'il programma non parte', 't-e', { p: 1, r: 500 });

    /* Python: esegue le righe prima, si ferma alla somma (passo 2) */
    codice(A, 266, 88, 'print("Inizio")');
    codice(A, 266, 108, 'x = "3"');
    codice(A, 266, 128, 'print(x + 5)');
    codice(A, 260, 200, 'Inizio', { p: 2 });
    codice(A, 260, 230, 'TypeError: can only', { p: 2, r: 1000 }, 't-e', 12);
    codice(A, 260, 248, 'concatenate str (not', { p: 2, r: 1000 }, 't-e', 12);
    codice(A, 260, 266, '"int") to str', { p: 2, r: 1000 }, 't-e', 12);

    /* JavaScript: converte da sé (passo 3) */
    codice(A, 502, 88, 'console.log("3" + 5)');
    var r = codice(A, 500, 236, '35', { p: 3 }, 't-mono', 30);
    A.txt(596, 290, 'nessun errore', 't-m', { p: 3, r: 400 });
  });

})();
