/* Modulo Machine learning — aiuti comuni a tutte le scene e ai widget (montato in testa a ogni assets/capitolo-NN.js da monta_js.py) */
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

/* Capitolo 1 · Che cos’è il machine learning e come impara — animazioni a passi, schema ad albero e due widget a carte (la pipeline del 1.9 è un disegno SVG in linea) */

  var BLU = '#5b7fd6';   // terzo colore dei gruppi (la palette del sito ne ha due: verde acqua e ambra)

  /* Un uccello in volo (disegno geometrico), centrato in (x, y). colore: corpo; ali: colore delle ali */
  function uccello(par, x, y, o, s, colore, ali) {
    var g = S(par, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')' }, K.pa(o)));
    colore = colore || AMBRA; ali = ali || 'var(--accent-ink)';
    S(g, 'ellipse', { cx: 0, cy: 0, rx: 22, ry: 13, fill: colore });
    S(g, 'circle', { cx: 20, cy: -8, r: 9, fill: colore });
    S(g, 'path', { d: 'M28 -9 L38 -6 L28 -3 Z', fill: 'var(--ink)' });
    S(g, 'circle', { cx: 22, cy: -10, r: 1.8, fill: 'var(--ink)' });
    S(g, 'path', { d: 'M-6 -4 L-18 -30 L8 -6 Z', fill: ali });
    S(g, 'path', { d: 'M-20 2 L-34 -4 L-30 8 Z', fill: ali });
    return g;
  }
  /* Un pinguino in piedi (disegno geometrico), con i piedi in (x, y). */
  function pinguino(par, x, y, o, s) {
    var g = S(par, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')' }, K.pa(o)));
    S(g, 'ellipse', { cx: 0, cy: -30, rx: 20, ry: 30, fill: 'var(--ink)' });
    S(g, 'ellipse', { cx: 0, cy: -24, rx: 13, ry: 22, fill: '#fff' });
    S(g, 'circle', { cx: 0, cy: -58, r: 13, fill: 'var(--ink)' });
    S(g, 'circle', { cx: 4, cy: -61, r: 2.2, fill: '#fff' });
    S(g, 'path', { d: 'M9 -58 L18 -55 L9 -52 Z', fill: AMBRA });
    S(g, 'path', { d: 'M-12 0 h10 M2 0 h10', stroke: AMBRA, 'stroke-width': 5, 'stroke-linecap': 'round' });
    return g;
  }
  /* Un piccolo robot su ruote, centrato in (0, 0) dentro il gruppo g. */
  function robot(g, s) {
    var r = S(g, 'g', { transform: 'scale(' + (s || 1) + ')' });
    S(r, 'path', { d: 'M0 -22 V-30', stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
    S(r, 'circle', { cx: 0, cy: -32, r: 3.5, fill: AMBRA });
    S(r, 'rect', { x: -12, y: -22, width: 24, height: 17, rx: 5, fill: VERDE });
    [-5, 5].forEach(function (d) { S(r, 'circle', { cx: d, cy: -14, r: 3.2, fill: '#fff' }); S(r, 'circle', { cx: d, cy: -13.6, r: 1.6, fill: 'var(--ink)' }); });
    S(r, 'rect', { x: -15, y: -3, width: 30, height: 18, rx: 5, fill: VERDE });
    S(r, 'rect', { x: -7, y: 2, width: 14, height: 6, rx: 2, fill: '#fff', opacity: .85 });
    [-9, 9].forEach(function (d) { S(r, 'circle', { cx: d, cy: 17, r: 5, fill: 'var(--ink)' }); });
    return r;
  }
  /* Assi cartesiani con le tacche: X = [x0, x1], Y = [y0, y1] in pixel; tx, ty = [[valore, pixel]…] */
  function assi(A, X, Y, tx, ty, nomeX, nomeY) {
    A.path('M' + X[0] + ' ' + Y[1] + ' V' + Y[0] + ' H' + X[1], 'lin').style.stroke = 'var(--ink-muted)';
    tx.forEach(function (t) { A.path('M' + t[1] + ' ' + Y[0] + ' v5', 'lin').style.strokeWidth = 1.5; A.txt(t[1], Y[0] + 20, t[0], 't-m'); });
    ty.forEach(function (t) { A.path('M' + X[0] + ' ' + t[1] + ' h-5', 'lin').style.strokeWidth = 1.5; A.txt(X[0] - 10, t[1] + 4, t[0], 't-m', {}, 'end'); });
    A.txt((X[0] + X[1]) / 2, Y[0] + 40, nomeX, 't');
    var n = A.txt(0, 0, nomeY, 't'); n.setAttribute('transform', 'translate(' + (X[0] - 46) + ',' + (Y[0] + Y[1]) / 2 + ') rotate(-90)');
  }

  /* I venti studenti del 1.5: [ore di studio, ore di sonno]; il confine è la retta y = −2x + 12 */
  var STUD_SI = [[3, 9.5], [4, 7], [5, 6], [5, 8], [6, 5.5], [6, 7.5], [7, 6.5], [7, 9], [4, 9], [3.5, 7], [5.5, 9.5], [2.5, 9]];
  var STUD_NO = [[1, 6], [0.5, 8], [1.5, 5], [2, 6.5], [1, 9], [2.5, 5], [3, 4.5], [3.5, 6]];

  /* ===================== 1.2 · chi scrive le regole? ===================== */
  costruisci('f-regole', function (svg, A) {
    frecce(svg, 'rg');
    function fr(d, cls, o) { var p = A.path(d, 'lin' + (cls ? ' ' + cls : ''), o); p.setAttribute('marker-end', 'url(#rg-' + (cls || 'n') + ')'); return p; }
    function carta(x, y, w, h, o) { var g = A.g(o), b = A.box(x - w / 2, y - h / 2, w, h, 'nodo', {}, g); b.setAttribute('rx', 6); b.style.fill = 'var(--surface-000)'; return g; }
    function mono(x, y, t, o, cls) { var e = A.txt(x, y, t, cls || 't-mono', o, 'start'); e.style.fontSize = '13px'; return e; }

    A.txt(360, 26, 'SISTEMA A REGOLE', 't-eti', { f: 1 });
    A.txt(360, 26, 'MACHINE LEARNING', 't-eti', { p: 2 });
    A.disp('computer', 360, 160, { s: 1.7, nome: 'computer' });

    // i dati: sempre in ingresso
    uccello(carta(110, 80, 100, 70), 104, 86, {}, .8);
    A.txt(110, 134, 'dati', 't');
    fr('M166 96 L296 144');

    // passi 0 e 1: le regole le scrive una persona
    A.txt(121, 168, 'regole', 't', { f: 1 });
    A.box(26, 178, 190, 72, 'nodo', { f: 0 }).style.fill = 'var(--surface-000)';
    A.box(26, 178, 190, 132, 'nodo', { p: 1, f: 1 }).style.fill = 'var(--surface-000)';
    mono(38, 200, 'SE uccello', { f: 1 });
    mono(38, 220, 'E NON pinguino', { f: 1 });
    mono(38, 240, 'ALLORA vola', { f: 0 }, 't-b').style.fontFamily = 'var(--font-mono)';
    [['E NON struzzo', 240, 150], ['E NON kiwi', 260, 500], ['E NON ferito…', 280, 850]].forEach(function (e) { mono(38, e[1], e[0], { p: 1, f: 1, r: e[2] }, 't-a').style.fontFamily = 'var(--font-mono)'; });
    mono(38, 300, 'ALLORA vola', { p: 1, f: 1 }, 't-b').style.fontFamily = 'var(--font-mono)';
    fr('M218 204 L296 174', '', { f: 1 });
    persona(svg, 262, 344, { f: 1 });
    var sud = A.g({ p: 1, f: 1, r: 900 });   // gocce di sudore
    [[284, 232], [290, 246]].forEach(function (q) { S(sud, 'path', { d: 'M' + q[0] + ' ' + q[1] + ' q5 8 0 11 q-5 -3 0 -11 z', fill: '#6bb7e6' }); });
    fr('M424 160 H512', '', { f: 1 });
    A.txt(580, 136, 'risposta', 't', { f: 1 });
    pillola(A, 580, 160, 'vola', 'ok', { f: 1 }, 90);

    // dal passo 2: entrano le risposte giuste, la persona guarda
    A.txt(121, 168, 'risposte giuste', 't', { p: 2 });
    [[178, 'vola', 'ok', 0], [226, 'non vola', 'att', 1], [274, 'vola', 'ok', 0]].forEach(function (r, i) {
      var g = carta(121, r[0] + 21, 190, 42, { p: 2, r: i * 200 });
      if (r[3]) pinguino(g, 52, r[0] + 38, {}, .5); else uccello(g, 50, r[0] + 24, {}, .5);
      g.appendChild(pillola(A, 150, r[0] + 21, r[1], r[2], {}, 96));
    });
    fr('M218 208 L296 176', 'ok', { p: 2, r: 500 });
    persona(svg, 470, 344, { p: 2, capelli: 'coda' });

    // passo 3: esce il modello
    fr('M424 160 H512', 'ok', { p: 3 });
    var m = A.g({ p: 3, r: 300 });
    A.box(522, 122, 140, 76, 'nodo evid', {}, m).setAttribute('rx', 10);
    A.txt(592, 156, 'modello', 't-b', {}, 'middle', m).style.fontSize = '17px';
    A.txt(592, 178, 'regole ricavate', 't-m', {}, 'middle', m);

    // passo 4: un caso nuovo entra nel modello
    var nu = carta(592, 300, 96, 62, { p: 4 });
    uccello(nu, 584, 304, {}, .7, 'var(--ink-muted)', 'var(--ink-soft)');
    A.txt(626, 284, '?', 't', {}, 'middle', nu).style.fontSize = '18px';
    fr('M592 266 V204', 'att', { p: 4, r: 300 });
    fr('M592 118 V86', 'ok', { p: 4, r: 800 });
    pillola(A, 592, 66, 'non vola (91%)', 'att', { p: 4, r: 1000 }, 150);
  });

  /* ===================== 1.5 · il confine di decisione ===================== */
  costruisci('f-confine', function (svg, A) {
    function px(x) { return 90 + x * 46; }
    function py(y) { return 310 - (y - 4) * 44; }
    function P(x, y) { return px(x) + ' ' + py(y); }
    // le due regioni (dal passo 2): sopra e sotto la retta y = −2x + 12
    S(svg, 'path', Object.assign({ d: 'M' + P(1, 10) + ' L' + P(4, 4) + ' L' + P(8, 4) + ' L' + P(8, 10) + ' Z', fill: 'var(--brand-100)', opacity: .8 }, K.pa({ p: 2 })));
    S(svg, 'path', Object.assign({ d: 'M' + P(0, 10) + ' L' + P(1, 10) + ' L' + P(4, 4) + ' L' + P(0, 4) + ' Z', fill: 'var(--errore-bg)', opacity: .8 }, K.pa({ p: 2 })));
    assi(A, [px(0), px(8)], [py(4), py(10)], [0, 2, 4, 6, 8].map(function (v) { return [v, px(v)]; }), [4, 6, 8, 10].map(function (v) { return [v, py(v)]; }), 'ore di studio', 'ore di sonno');
    // i tentativi (passo 1) e il confine (dal passo 2)
    [['M' + P(0, 7.6) + ' L' + P(8, 6.2), 0], ['M' + P(2.4, 10) + ' L' + P(3.1, 4), 800]].forEach(function (t) {
      var l = A.path(t[0], 'lin', { p: 1, f: 1, r: t[1] }); l.style.stroke = 'var(--ink-muted)'; l.style.strokeDasharray = '7 6'; l.style.strokeWidth = 2.5;
    });
    A.path('M' + P(1, 10) + ' L' + P(4, 4), 'lin ok', { p: 2 }).style.strokeWidth = 4;
    // i venti studenti
    var SI = STUD_SI, NO = STUD_NO;
    SI.forEach(function (q) { S(svg, 'circle', { cx: px(q[0]), cy: py(q[1]), r: 7, fill: VERDE }); });
    NO.forEach(function (q) { S(svg, 'circle', { cx: px(q[0]), cy: py(q[1]), r: 7, fill: ROSSO }); });
    // legenda
    S(svg, 'circle', { cx: 510, cy: 66, r: 7, fill: VERDE }); A.txt(526, 71, 'verifica superata', 't-n', {}, 'start');
    S(svg, 'circle', { cx: 510, cy: 94, r: 7, fill: ROSSO }); A.txt(526, 99, 'non superata', 't-n', {}, 'start');
    A.path('M500 128 H520', 'lin ok', { p: 2 }).style.strokeWidth = 4;
    A.txt(526, 133, 'confine di decisione', 't-b', { p: 2 }, 'start');
    // lo studente nuovo
    var nu = A.g({ p: 3, f: 3 });
    S(nu, 'circle', { cx: px(3), cy: py(8), r: 11, fill: 'var(--surface-000)', stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' });
    A.txt(px(3), py(8) + 5, '?', 't', {}, 'middle', nu);
    var ok = A.g({ p: 4 });
    S(ok, 'circle', { cx: px(3), cy: py(8), r: 11, fill: VERDE, stroke: 'var(--ink)', 'stroke-width': 2.5 });
    A.txt(500, 190, 'STUDENTE NUOVO', 't-eti', { p: 3 }, 'start');
    A.txt(500, 212, '3 ore di studio', 't-n', { p: 3 }, 'start');
    A.txt(500, 232, '8 ore di sonno', 't-n', { p: 3 }, 'start');
    pillola(A, 600, 270, 'predizione: superata', 'ok', { p: 4, r: 300 }, 200);
  });

  /* ===================== 1.5 · la retta di regressione ===================== */
  costruisci('f-retta', function (svg, A) {
    function px(x) { return 90 + x * 46; }
    function py(v) { return 310 - (v - 2) * 32.5; }
    assi(A, [px(0), px(8)], [py(2), py(10)], [0, 2, 4, 6, 8].map(function (v) { return [v, px(v)]; }), [2, 4, 6, 8, 10].map(function (v) { return [v, py(v)]; }), 'ore di studio', 'voto');
    // i voti dei venti studenti del 1.5 (inventati, coerenti con i colori: chi ha superato la verifica ha almeno 6)
    var P = STUD_SI.concat(STUD_NO).map(function (q, i) { return [q[0], i === 19 ? 5.5 : 6 + (2 * q[0] + q[1] - 12) * 0.33]; });
    var n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    P.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; sxy += q[0] * q[1]; });
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx), q0 = (sy - m * sx) / n;   // retta dei minimi quadrati: voto = 0,69·ore + 4,24
    // tre rette: [pendenza, intercetta, da x, a x, passo]
    var R = [[0, 7, 0, 8, 1], [1.15, 1.9, 0.1, 7, 2], [m, q0, 0, 8, 3]];
    R.forEach(function (r) {
      var o = r[4] < 3 ? { p: r[4], f: r[4] } : { p: 3 };
      // le distanze dei punti dalla retta (compaiono subito dopo la retta)
      P.forEach(function (q) {
        var d = A.path('M' + px(q[0]) + ' ' + py(q[1]) + ' V' + py(r[0] * q[0] + r[1]), 'lin att', { p: r[4], f: r[4], r: 500 });
        d.style.strokeWidth = 2; d.style.strokeDasharray = '3 3';
      });
      var l = A.path('M' + px(r[2]) + ' ' + py(r[0] * r[2] + r[1]) + ' L' + px(r[3]) + ' ' + py(r[0] * r[3] + r[1]), r[4] < 3 ? 'lin' : 'lin ok', o);
      if (r[4] < 3) { l.style.stroke = 'var(--ink-muted)'; l.style.strokeDasharray = '7 6'; l.style.strokeWidth = 2.5; } else l.style.strokeWidth = 4;
    });
    P.forEach(function (q) { S(svg, 'circle', { cx: px(q[0]), cy: py(q[1]), r: 6.5, fill: 'var(--ink-muted)' }); });
    // legenda
    S(svg, 'circle', { cx: 510, cy: 66, r: 6.5, fill: 'var(--ink-muted)' }); A.txt(526, 71, 'uno studente', 't-n', {}, 'start');
    var le = A.path('M510 86 V104', 'lin att', { p: 1, f: 3 }); le.style.strokeWidth = 2; le.style.strokeDasharray = '3 3';
    A.txt(526, 99, 'distanza dalla retta', 't-n', { p: 1, f: 3 }, 'start');
    A.path('M500 128 H520', 'lin ok', { p: 3 }).style.strokeWidth = 4;
    A.txt(526, 133, 'retta del modello', 't-b', { p: 3 }, 'start');
    // lo studente nuovo: 3 ore di studio
    var v3 = q0 + 3 * m, nu = A.g({ p: 4 });
    S(nu, 'circle', { cx: px(3), cy: py(2), r: 11, fill: 'var(--surface-000)', stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' });
    A.txt(px(3), py(2) + 5, '?', 't', {}, 'middle', nu);
    A.txt(500, 190, 'STUDENTE NUOVO', 't-eti', { p: 4 }, 'start');
    A.txt(500, 212, '3 ore di studio', 't-n', { p: 4 }, 'start');
    // la lettura sulla retta: si sale fino alla retta, poi si va all'asse del voto
    var tr = A.path('M' + px(3) + ' ' + (py(2) - 11) + ' V' + py(v3) + ' H' + px(0), 'lin att', { p: 5 }); tr.style.strokeDasharray = '6 5'; tr.style.strokeWidth = 2.5;
    S(svg, 'circle', Object.assign({ cx: px(3), cy: py(v3), r: 7, fill: AMBRA, stroke: 'var(--ink)', 'stroke-width': 2 }, K.pa({ p: 5, r: 300 })));
    pillola(A, px(0) + 32, py(v3) - 18, K.num(v3), 'att', { p: 5, r: 500 }, 50);
    pillola(A, 600, 250, 'voto previsto: ' + K.num(v3), 'att', { p: 5, r: 700 }, 180);
  });

  /* ===================== 1.6 · gruppi senza etichette ===================== */
  costruisci('f-gruppi', function (svg, A) {
    var X = [84, 470], Y = [300, 52], r = K.rnd(11);
    assi(A, X, Y, [0, 2, 4, 6].map(function (v) { return [v, X[0] + v * 64]; }), [0, 200, 400, 600].map(function (v) { return [v, Y[0] - v * .4]; }), 'ore di ascolto al giorno', 'canzoni diverse in un mese');
    // [centro x, centro y, colore, nome dato dalla persona]
    var G = [[404, 208, VERDE, 'sempre le stesse canzoni', 72], [290, 112, AMBRA, 'ascolta di tutto', -62], [160, 222, BLU, 'ascolta poco', -62]];
    G.forEach(function (g, k) {
      for (var i = 0; i < 20; i++) {
        var x = g[0] + (r() + r() + r() - 1.5) * 52, y = g[1] + (r() + r() + r() - 1.5) * 40;
        S(svg, 'circle', { cx: x, cy: y, r: 6, fill: 'var(--ink-soft)' });
        S(svg, 'circle', Object.assign({ cx: x, cy: y, r: 6, fill: g[2] }, K.pa({ p: 1 })));
      }
      var c = S(svg, 'ellipse', Object.assign({ cx: g[0], cy: g[1], rx: 74, ry: 54, fill: 'none', stroke: g[2], 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, K.pa({ p: 1, r: 400 })));
      A.txt(g[0], g[1] + g[4], 'gruppo ' + (k + 1), 't', { p: 1, f: 1, r: 400 });
      A.txt(g[0], g[1] + g[4], g[3], 't', { p: 2, r: 300 + k * 300 });
    });
    A.txt(500, 70, '60 ascoltatori', 't', {}, 'start');
    A.txt(500, 90, 'nessuna etichetta', 't-m', {}, 'start');
    persona(svg, 600, 330, { p: 2, capelli: 'coda' });
    A.txt(600, 196, 'dà un nome ai gruppi', 't-m', { p: 2 });
  });

  /* ===================== 1.7 · il ciclo agente–ambiente ===================== */
  costruisci('f-labirinto', function (svg, A) {
    frecce(svg, 'lb');
    var L = 64;
    function cx(c) { return 72 + L * c; }
    function cy(r) { return 82 + L * r; }
    function bot(g) { robot(g, .8); }
    for (var rr = 0; rr < 4; rr++) for (var c = 0; c < 4; c++) A.box(40 + L * c, 50 + L * rr, L, L, 'nodo').style.fill = 'var(--surface-000)';
    // la buca e l'uscita
    S(svg, 'ellipse', { cx: cx(2), cy: cy(2) + 4, rx: 23, ry: 15, fill: 'var(--ink)' });
    S(svg, 'ellipse', { cx: cx(2), cy: cy(2) + 7, rx: 16, ry: 9, fill: 'var(--ink-muted)' });
    A.box(40 + L * 3 + 3, 50 + 3, L - 6, L - 6, 'nodo evid').setAttribute('rx', 4);
    A.icona('door-open', cx(3), cy(0) - 4, { s: 34, tono: 'brand' });
    A.txt(cx(3), 42, 'uscita', 't-b');
    // la strada più corta (passo 4)
    var corta = A.path('M' + cx(0) + ' ' + cy(3) + ' V' + cy(0) + ' H' + (cx(3) - 20), 'lin ok', { p: 4 }); corta.style.strokeWidth = 6; corta.style.strokeOpacity = .45; corta.style.strokeLinecap = 'round';
    // il robot: fermo, poi lungo le vie dei tentativi (velocità costante: ogni casella dura d / numero di mosse)
    A.via('lb-v1', 'M' + cx(0) + ' ' + cy(3) + ' H' + cx(1));
    A.via('lb-v2', 'M' + cx(1) + ' ' + cy(3) + ' V' + cy(2) + ' H' + cx(2));
    A.via('lb-v3', 'M' + cx(0) + ' ' + cy(3) + ' H' + cx(1) + ' V' + cy(2) + ' H' + cx(0) + ' V' + cy(0) + ' H' + cx(3));
    A.via('lb-v4', 'M' + cx(0) + ' ' + cy(3) + ' V' + cy(0) + ' H' + cx(3));
    K.fermo(A, cx(0), cy(3), { f: 0 }, bot);
    K.mobile(A, 'lb-v1', { p: 1, f: 1, resta: true, d: 900 }, bot);
    K.mobile(A, 'lb-v2', { p: 2, d: 1700 }, bot);
    K.fermo(A, cx(0), cy(3), { p: 2, f: 2, r: 2400 }, bot);
    K.mobile(A, 'lb-v3', { p: 3, f: 3, resta: true, d: 3200 }, bot);
    K.mobile(A, 'lb-v4', { p: 4, resta: true, d: 2000 }, bot);

    // lo schema del ciclo
    var ag = A.box(465, 62, 150, 56, 'nodo'); ag.setAttribute('rx', 8); ag.style.fill = 'var(--surface-000)';
    K.fermo(A, 496, 96, {}, function (g) { robot(g, .7); });
    A.txt(556, 95, 'agente', 't');
    var am = A.box(465, 222, 150, 56, 'nodo'); am.setAttribute('rx', 8); am.style.fill = 'var(--surface-000)';
    A.icona('grid-3x3', 496, 250, { s: 30 });
    A.txt(560, 255, 'ambiente', 't');
    function arco(d, o, cls) { var p = A.path(d, 'lin' + (cls ? ' ' + cls : ''), o); p.setAttribute('marker-end', 'url(#lb-' + (cls || 'n') + ')'); return p; }
    arco('M618 96 C676 120 676 220 622 246');
    arco('M462 246 C404 220 404 120 458 96');
    A.txt(652, 176, 'azione', 't', {}, 'end');
    A.txt(428, 176, 'ricompensa', 't', {}, 'start');
    [1, 2, 3, 4].forEach(function (p) {
      arco('M618 96 C676 120 676 220 622 246', { p: p, f: p }, 'att');
      arco('M462 246 C404 220 404 120 458 96', { p: p, f: p, r: [0, 900, 1700, 3200, 2000][p] }, 'ok');
    });
    pillola(A, 540, 150, '−1', 'att', { p: 1, f: 1, r: 900 }, 60);
    pillola(A, 540, 150, '−10', 'no', { p: 2, f: 2, r: 1700 }, 66);
    pillola(A, 540, 150, '+10', 'ok', { p: 3, f: 3, r: 3200 }, 66);
    pillola(A, 540, 150, '+10', 'ok', { p: 4, r: 2000 }, 66);

    // il punteggio di ogni mossa, nella casella in cui il robot entra (in alto a destra, accanto all'antenna)
    function segno(v) { return (v > 0 ? '+' : '−') + Math.abs(v); }
    function cella(c, r, v, o) { A.txt(cx(c) + 28, cy(r) - 18, segno(v), v > 0 ? 't-b' : (v < -1 ? 't-e' : 't-a'), o, 'end').style.fontSize = '12px'; }
    // il tabellone: ogni aggiornamento è un riquadro nuovo sopra il precedente
    function tabellone(tent, testo, cls, o) {
      var g = A.g(o), b = A.box(458, 294, 164, 58, 'nodo', {}, g); b.setAttribute('rx', 8); b.style.fill = 'var(--surface-000)';
      A.txt(540, 314, 'TENTATIVO ' + tent, 't-eti', {}, 'middle', g);
      A.txt(540, 340, testo, cls, {}, 'middle', g).style.fontSize = '16px';
    }
    // tentativi: [passo, fino al passo, numero, durata, caselle in cui entra, punteggio di partenza]
    var T = [[1, 2, 1, 900, [[1, 3]], 0], [2, 2, 1, 1700, [[1, 2], [2, 2]], -1],
             [3, 3, 2, 3200, [[1, 3], [1, 2], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0]], 0],
             [4, 4, 200, 2000, [[0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0]], 0]];
    tabellone(1, 'punteggio 0', 't', { f: 2 });
    T.forEach(function (t) {
      var o = { p: t[0], f: t[1] }, tot = t[5];
      if (t[0] > 2) tabellone(t[2], 'punteggio 0', 't', o);
      t[4].forEach(function (q, k) {
        var buca = q[0] === 2 && q[1] === 2, uscita = q[0] === 3 && q[1] === 0, v = buca ? -10 : (uscita ? 10 : -1), r = Math.round((k + 1) * t[3] / t[4].length);
        tot += v;
        cella(q[0], q[1], v, { p: t[0], f: t[0] === 1 ? 2 : t[1], r: r });
        var fine = buca || uscita;
        tabellone(t[2], (fine ? 'risultato ' : 'punteggio ') + segno(tot).replace('−0', '0'), fine ? (tot > 0 ? 't-b' : 't-e') : 't', { p: t[0], f: t[0] === 1 ? 2 : t[1], r: r });
      });
    });
  });

  /* ===================== 1.8 · due domande per scegliere (schema) ===================== */
  costruisci('s-albero', function (svg, A) {
    frecce(svg, 'al');
    function nodo(x, y, w, h, righe_, foglia) {
      var b = A.box(x - w / 2, y - h / 2, w, h, foglia ? 'nodo evid' : 'nodo'); b.setAttribute('rx', foglia ? 8 : 4);
      if (!foglia) b.style.fill = 'var(--surface-000)';
      righe_.forEach(function (t, i) { A.txt(x, y + 5 - (righe_.length - 1) * 9 + i * 18, t, foglia ? 't-b' : 't'); });
    }
    function ramo(d, eti, ex, ey) { A.path(d, 'lin').setAttribute('marker-end', 'url(#al-n)'); if (eti) A.txt(ex, ey, eti, 't-a'); }
    nodo(360, 36, 300, 44, ['Gli esempi hanno la risposta giusta?']);
    ramo('M300 58 L196 104', 'sì', 232, 78);
    ramo('M420 58 L524 104', 'no', 490, 78);
    nodo(180, 128, 260, 44, ['Apprendimento supervisionato'], true);
    ramo('M180 150 V182');
    nodo(180, 206, 312, 44, ['La risposta è una categoria o un numero?']);
    ramo('M130 228 L96 268', 'categoria', 70, 250);
    ramo('M230 228 L264 268', 'numero', 280, 250);
    nodo(92, 292, 150, 44, ['classificazione'], true);
    nodo(268, 292, 150, 44, ['regressione'], true);
    A.txt(92, 334, 'filtro antispam', 't-m');
    A.txt(268, 334, 'prezzo di una casa', 't-m');
    nodo(540, 128, 336, 44, ['C’è un agente che agisce e riceve ricompense?']);
    ramo('M500 150 L462 196', 'sì', 464, 172);
    ramo('M580 150 L618 196', 'no', 616, 172);
    nodo(455, 226, 156, 56, ['Apprendimento', 'per rinforzo'], true);
    nodo(625, 226, 164, 56, ['Apprendimento', 'non supervisionato'], true);
    A.txt(455, 274, 'robot nel labirinto', 't-m');
    A.txt(625, 274, 'gruppi di ascoltatori', 't-m');
  });

  /* ===================== 1.3 · regole o machine learning? ===================== */
  widgetCarte('regoleoml', 'Prova tu · regole o machine learning?', [['r', 'Regole scritte'], ['m', 'Machine learning']], [
    { testo: 'Calcolare l’IVA di uno scontrino.', giusta: 'r', spiega: 'c’è una formula esatta: un modello la applicherebbe peggio e con più fatica.' },
    { testo: 'Leggere una targa in una foto.', giusta: 'm', spiega: 'la regola esiste, ma nessuno la sa scrivere: si impara dagli esempi.' },
    { testo: 'Ordinare una rubrica in ordine alfabetico.', giusta: 'r', spiega: 'la regola è nota ed esatta.' },
    { testo: 'Prevedere quanti clienti avrà domani una pizzeria.', giusta: 'm', spiega: 'dipende da troppe cose insieme (giorno, tempo, partite, feste): nessuno sa scriverne la regola.' },
    { testo: 'Controllare che una password abbia almeno otto caratteri.', giusta: 'r', spiega: 'basta contare: la regola è esatta.' },
    { testo: 'Capire se una recensione è positiva o negativa.', giusta: 'm', spiega: 'le frasi possibili sono troppe e cambiano: si impara da recensioni già giudicate.' },
    { testo: 'Verificare che un bonifico non superi il limite giornaliero.', giusta: 'r', spiega: 'è un confronto tra due numeri, e la banca deve poter spiegare la risposta.' },
    { testo: 'Suggerire il prossimo video.', giusta: 'm', spiega: 'i casi sono troppi e troppo personali: milioni di utenti, ognuno con i suoi gusti.' }
  ]);

  /* ===================== 1.8 · che tipo di apprendimento è? ===================== */
  widgetCarte('tipoml', 'Prova tu · che tipo di apprendimento è?', [['c', 'Classificazione'], ['r', 'Regressione'], ['n', 'Non supervisionato'], ['x', 'Per rinforzo']], [
    { testo: 'Riconoscere se una radiografia mostra una frattura.', giusta: 'c', nome: 'Classificazione', spiega: 'gli esempi hanno la risposta giusta, e la risposta è una categoria (frattura sì o no).' },
    { testo: 'Stimare tra quanti minuti arriva l’autobus.', giusta: 'r', nome: 'Regressione', spiega: 'gli esempi hanno la risposta giusta, e la risposta è un numero.' },
    { testo: 'Dividere gli articoli di un giornale per argomento, senza un elenco di argomenti.', giusta: 'n', nome: 'Non supervisionato', spiega: 'non ci sono risposte giuste e non c’è un agente: si cercano gruppi di articoli simili.' },
    { testo: 'Un programma impara a giocare a un videogioco guardando solo il punteggio.', giusta: 'x', nome: 'Per rinforzo', spiega: 'c’è un agente che agisce, e il punteggio è la sua ricompensa.' },
    { testo: 'Prevedere quanta energia produrrà domani un pannello solare.', giusta: 'r', nome: 'Regressione', spiega: 'la risposta è un numero, e si impara dalla produzione dei giorni passati.' },
    { testo: 'Riconoscere chi parla in un messaggio vocale.', giusta: 'c', nome: 'Classificazione', spiega: 'la risposta è una categoria: una persona tra quelle conosciute.' },
    { testo: 'Trovare i pagamenti che non somigliano a nessun altro.', giusta: 'n', nome: 'Non supervisionato', spiega: 'nessuno ha etichettato i pagamenti: si cerca ciò che resta fuori dai gruppi.' },
    { testo: 'Un braccio robotico impara ad afferrare oggetti provando.', giusta: 'x', nome: 'Per rinforzo', spiega: 'c’è un agente che prova azioni e riceve una ricompensa quando la presa riesce.' }
  ]);

})();
