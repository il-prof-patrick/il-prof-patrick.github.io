/* Capitolo 2 · I dati — quattro animazioni a passi (cifra a 8 × 8, il becco dei pinguini, sei difetti dei dati, scaling),
   quattro schemi (anatomia di un dataset, quartetto di Anscombe, box plot, one-hot) e due widget (media e mediana, correlazione).
   I 342 pinguini con le misure sono in js_cap02_dati.js (PING). */

  var BLU = '#5b7fd6';                       // terzo colore (la palette del sito ne ha due: verde acqua e ambra)
  var COL = [AMBRA, BLU, VERDE];             // Adelia, antartico, papua
  var SPECIE = ['Adelia', 'antartico', 'papua'];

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
  /* Assi cartesiani con le tacche: X = [x0, x1], Y = [y0, y1] in pixel (y0 in basso); tx, ty = [[valore, pixel]…] */
  function assi(A, X, Y, tx, ty, nomeX, nomeY) {
    A.path('M' + X[0] + ' ' + Y[0] + ' V' + Y[1] + ' M' + X[0] + ' ' + Y[0] + ' H' + X[1], 'lin').style.stroke = 'var(--ink-muted)';
    tx.forEach(function (t) { A.path('M' + t[1] + ' ' + Y[0] + ' v5', 'lin').style.strokeWidth = 1.5; A.txt(t[1], Y[0] + 20, t[0], 't-m'); });
    ty.forEach(function (t) { A.path('M' + X[0] + ' ' + t[1] + ' h-5', 'lin').style.strokeWidth = 1.5; A.txt(X[0] - 10, t[1] + 4, t[0], 't-m', {}, 'end'); });
    A.txt((X[0] + X[1]) / 2, Y[0] + 40, nomeX, 't');
    var n = A.txt(0, 0, nomeY, 't'); n.setAttribute('transform', 'translate(' + (X[0] - 46) + ',' + (Y[0] + Y[1]) / 2 + ') rotate(-90)');
  }
  function meno(s) { return s.replace('-', '−'); }
  /* Coefficiente di correlazione e retta dei minimi quadrati [pendenza, intercetta] di una lista di coppie [x, y]. */
  function corr(P) {
    var n = P.length, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    P.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; syy += q[1] * q[1]; sxy += q[0] * q[1]; });
    return (n * sxy - sx * sy) / Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  }
  function retta(P) {
    var n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    P.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; sxy += q[0] * q[1]; });
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return [m, (sy - m * sx) / n];
  }
  function lerp(a, b, q) { return a + (b - a) * q; }
  function dolce(q) { return q * q * (3 - 2 * q); }

  /* ===================== 2.2 · un'immagine è una riga di numeri ===================== */
  var TRE = [[0, 0, 7, 15, 15, 9, 0, 0], [0, 2, 13, 5, 3, 14, 6, 0], [0, 0, 0, 0, 4, 15, 3, 0], [0, 0, 0, 9, 15, 7, 0, 0],
             [0, 0, 0, 2, 8, 14, 4, 0], [0, 0, 0, 0, 0, 5, 12, 0], [0, 6, 5, 3, 7, 15, 8, 0], [0, 1, 10, 15, 14, 8, 1, 0]];   // una cifra «3» 8 × 8, valori da 0 (bianco) a 16 (nero)
  var CW = 9.8;   // larghezza di una casella quando le 64 stanno in fila
  costruisci('f-cifra', function (svg, A) {
    // la cornice della tabella (passo 3) sta sotto le caselle
    A.box(14, 156, 640, 116, 'nodo', { p: 3 }).style.fill = 'var(--surface-000)';
    A.box(662, 156, 44, 116, 'nodo evid', { p: 3 });
    // le 64 caselle sono gruppi che il hook sposta tra la griglia e la riga (dati in data-*)
    var k = 0;
    TRE.forEach(function (riga_, r) {
      riga_.forEach(function (v, c) {
        var g = S(svg, 'g', { 'class': 'cella', 'data-k': k, 'data-r': r, 'data-c': c, transform: 'translate(' + (40 + c * 27) + ',' + (72 + r * 27) + ')' });
        S(g, 'rect', { width: 27, height: 27, fill: 'var(--surface-000)', stroke: 'var(--border-strong)', 'stroke-width': 1 });
        S(g, 'rect', { width: 27, height: 27, fill: 'var(--ink)', 'fill-opacity': (v / 16 * .92).toFixed(2) });
        S(g, 'text', Object.assign({ x: 13.5, y: 18, 'text-anchor': 'middle', 'font-size': 13, 'class': 't-mono', fill: v > 8 ? 'var(--surface-000)' : 'var(--ink)' }, K.pa({ p: 1 })), v);
        k++;
      });
    });
    // passi 0 e 1: a destra della griglia
    A.txt(300, 150, '8 × 8 = 64 pixel', 't', { f: 1 }, 'start').style.fontSize = '20px';
    A.txt(300, 178, 'una cifra scritta a mano', 't-m', { f: 1 }, 'start');
    A.txt(300, 198, '(dataset digits di scikit-learn)', 't-m', { f: 1 }, 'start');
    // scala dei grigi (passo 1)
    var sc = A.g({ p: 1, f: 1 });
    [0, 4, 8, 12, 16].forEach(function (v, i) {
      S(sc, 'rect', { x: 300 + i * 34, y: 232, width: 34, height: 22, fill: 'var(--surface-000)', stroke: 'var(--border-strong)' });
      S(sc, 'rect', { x: 300 + i * 34, y: 232, width: 34, height: 22, fill: 'var(--ink)', 'fill-opacity': (v / 16 * .92).toFixed(2) });
      A.txt(317 + i * 34, 274, v, 't-m', {}, 'middle', sc);
    });
    A.txt(300, 296, '0 = bianco · 16 = nero', 't-m', {}, 'start', sc);
    // passo 2: la riga da 64
    A.txt(350, 138, '64 numeri = 64 caratteristiche', 't-b', { p: 2, f: 2 }).style.fontSize = '17px';
    // passo 3: la tabella
    var R = [[3, 0, 3, 4, 0, 6, 7, 2], [7, 1, 3, 2, 2, 1, 6, 7], [0, 0, 8, 6, 7, 1, 4, 3]], r_ = K.rnd(29);
    A.txt(20, 148, 'pixel 1', 't-m', { p: 3 }, 'start');
    A.txt(344, 148, 'X · 64 caratteristiche', 't-b', { p: 3 });
    A.txt(648, 148, 'pixel 64', 't-m', { p: 3 }, 'end');
    A.txt(684, 148, 'y', 't-b', { p: 3 });
    [['3', 0], ['7', 1], ['0', 2], ['4', 3]].forEach(function (e) { A.txt(684, 183 + e[1] * 26 + 6, e[0], e[1] === 0 ? 't-b' : 't', { p: 3, r: 500 }).style.fontSize = '20px'; });
    [1, 2, 3].forEach(function (rr) {
      var g = A.g({ p: 3, r: 200 + rr * 150 });
      for (var j = 0; j < 64; j++) {
        var v = r_() < .35 ? 0 : r_();
        S(g, 'rect', { x: 20 + j * CW, y: 160 + rr * 26, width: CW, height: 24, fill: 'var(--ink)', 'fill-opacity': (v * .9).toFixed(2), stroke: 'var(--border-strong)', 'stroke-width': .5 });
      }
    });
    A.txt(344, 296, 'ogni immagine è un esempio · la cifra che rappresenta è l’etichetta', 't-m', { p: 3, r: 700 });
  });
  window.ANIM_HOOK = window.ANIM_HOOK || {};
  ANIM_HOOK['f-cifra'] = function (el, svg) {
    var ora = 0;
    function dest(i, g) {
      var k = +g.getAttribute('data-k'), r = +g.getAttribute('data-r'), c = +g.getAttribute('data-c');
      if (i <= 1) return { x: 40 + c * 27, y: 72 + r * 27, w: 27, h: 27, fs: 13 };
      if (i === 2) return { x: 20 + k * CW, y: 80, w: CW, h: 30, fs: 6.2 };
      return { x: 20 + k * CW, y: 160, w: CW, h: 24, fs: 6.2 };
    }
    function metti(g, d) {
      g.setAttribute('transform', 'translate(' + d.x.toFixed(1) + ',' + d.y.toFixed(1) + ')');
      var f = g.children; f[0].setAttribute('width', d.w.toFixed(1)); f[0].setAttribute('height', d.h.toFixed(1));
      f[1].setAttribute('width', d.w.toFixed(1)); f[1].setAttribute('height', d.h.toFixed(1));
      f[2].setAttribute('x', (d.w / 2).toFixed(1)); f[2].setAttribute('y', (d.h / 2 + d.fs * .36).toFixed(1)); f[2].setAttribute('font-size', d.fs.toFixed(1));
    }
    return {
      passo: function (i, anim, lista) {
        var da = ora; ora = i;
        var G = [].slice.call(svg.querySelectorAll('g.cella')), A_ = G.map(function (g) { return dest(da, g); }), B_ = G.map(function (g) { return dest(i, g); });
        var scalone = (da === 1 && i === 2) || (da === 2 && i === 1);        // le righe si staccano una alla volta
        function disegna(q) {
          G.forEach(function (g, j) {
            var r = +g.getAttribute('data-r'), d = scalone ? (da < i ? r : 7 - r) * .075 : 0;
            var p = dolce(Math.min(1, Math.max(0, (q - d) / (1 - (scalone ? .525 : 0)))));
            metti(g, { x: lerp(A_[j].x, B_[j].x, p), y: lerp(A_[j].y, B_[j].y, p), w: lerp(A_[j].w, B_[j].w, p), h: lerp(A_[j].h, B_[j].h, p), fs: lerp(A_[j].fs, B_[j].fs, p) });
          });
        }
        if (!anim || da === i) { disegna(1); return; }
        lista.push(W.tween(el, scalone ? 2600 : 1100, disegna, function () { disegna(1); }));
      }
    };
  };

  /* ===================== 2.5 · il becco dei pinguini: un colore cambia tutto ===================== */
  costruisci('f-becco', function (svg, A) {
    function px(x) { return 90 + (x - 31) * 13.0; }
    function py(y) { return 300 - (y - 12.5) * 28; }
    assi(A, [px(31), px(60)], [py(12.5), py(22)], [35, 40, 45, 50, 55, 60].map(function (v) { return [v, px(v)]; }), [14, 16, 18, 20, 22].map(function (v) { return [v, py(v)]; }), 'lunghezza del becco (mm)', 'altezza del becco (mm)');
    PING.forEach(function (q) { S(svg, 'circle', { cx: px(q[1]).toFixed(1), cy: py(q[2]).toFixed(1), r: 4, fill: 'var(--ink-soft)', 'fill-opacity': .6 }); });
    PING.forEach(function (q) { S(svg, 'circle', Object.assign({ cx: px(q[1]).toFixed(1), cy: py(q[2]).toFixed(1), r: 4, fill: COL[q[0]], stroke: 'var(--surface-000)', 'stroke-width': .8 }, K.pa({ p: 2 }))); });
    function seg(P, a, b, col, o, larg) {
      var rt = retta(P), l = A.path('M' + px(a).toFixed(1) + ' ' + py(rt[0] * a + rt[1]).toFixed(1) + ' L' + px(b).toFixed(1) + ' ' + py(rt[0] * b + rt[1]).toFixed(1), 'lin', o);
      l.style.stroke = col; l.style.strokeWidth = larg || 4; l.style.strokeLinecap = 'round'; return l;
    }
    // passo 1: la retta su tutti i pinguini (grigia, sbiadisce al passo 3)
    var tutti = PING.map(function (q) { return [q[1], q[2]]; });
    var l1 = seg(tutti, 32, 59.5, 'var(--ink)', { p: 1, f: 2 }, 4); l1.style.strokeDasharray = '9 6';
    pillola(A, 606, 150, 'r = ' + meno(K.num(corr(tutti), 2)), 'att', { p: 1, f: 2, r: 400 }, 120);
    A.txt(606, 180, 'tutti i pinguini insieme', 't-m', { p: 1, f: 2, r: 400 });
    // legenda
    S(svg, 'circle', Object.assign({ cx: 510, cy: 66, r: 5, fill: 'var(--ink-soft)', 'fill-opacity': .6 }, K.pa({ f: 1 })));
    A.txt(524, 71, 'un pinguino', 't-n', { f: 1 }, 'start');
    // passo 2: i colori delle specie; passo 3: una retta per specie
    var rr = [0, 1, 2].map(function (s) { return PING.filter(function (q) { return q[0] === s; }).map(function (q) { return [q[1], q[2]]; }); });
    [0, 1, 2].forEach(function (s) {
      S(svg, 'circle', Object.assign({ cx: 510, cy: 66 + s * 26, r: 5, fill: COL[s] }, K.pa({ p: 2 })));
      A.txt(524, 71 + s * 26, SPECIE[s], 't-n', { p: 2, f: 2 }, 'start');
      A.txt(524, 71 + s * 26, SPECIE[s] + ' · r = ' + K.num(corr(rr[s]), 2), 't-n', { p: 3 }, 'start');
    });
    rr.forEach(function (P, s) {
      var x0 = Math.min.apply(null, P.map(function (q) { return q[0]; })), x1 = Math.max.apply(null, P.map(function (q) { return q[0]; }));
      seg(P, x0, x1, COL[s], { p: 3, r: 300 + s * 300 }, 4.5).style.filter = 'drop-shadow(0 0 2px var(--surface-000))';
    });
    // passo 4: il papua, becco lungo ma basso
    var fr = S(svg, 'defs', {}); var mk = S(fr, 'marker', { id: 'bec-a', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto' }); S(mk, 'path', { d: 'M0 0 L10 5 L0 10 z', fill: AMBRA });
    A.path('M500 250 L474 250', 'lin att', { p: 4 }).setAttribute('marker-end', 'url(#bec-a)');
    A.txt(506, 246, 'becco lungo', 't-a', { p: 4 }, 'start'); A.txt(506, 266, 'ma basso', 't-a', { p: 4 }, 'start');
    A.txt(606, 308, 'paradosso di Simpson', 't-eti', { p: 4, r: 500 });
  });

  /* ===================== 2.6 · sei difetti, sei danni ===================== */
  /* Piano del diagramma: pinna 160–240 mm in orizzontale, massa 1800–7000 g in verticale (i punti sono i pinguini di Biscoe, BISCOE). */
  function dx(f) { return 410 + (f - 160) * 3.72; }
  var K0 = 250 / 5200, K3 = (300 - 50) / (37500 - 1800);     // pixel per grammo: normale e con l'outlier da 37 500 g
  function dy(m, k) { return 300 - (m - 1800) * (k || K0); }
  var JIT = (function () { var r = K.rnd(41), a = []; BISCOE.forEach(function () { a.push([(r() - .5) * 2 * 12, (r() - .5) * 2 * 12]); }); return a; })();
  var GRIGI = [[165, 5200], [172, 6900], [190, 6900], [236, 6900], [238, 3900], [228, 2200], [210, 2200], [178, 2200], [164, 3400], [236, 5400]];   // pinguini di un'altra isola (schematici)
  function statoDifetti(i) {
    var st = { pt: [], dup: [], gr: [], fa: 200.5, fb: 205.6, fence: i === 6 ? 1 : 0 };
    BISCOE.forEach(function (q, j) {
      var x = dx(q[1]), y = dy(q[2]), r = 4.5, o = 1;
      if (i === 1 && (j === TAB[1] || j === TAB[4])) o = 0;                       // valori mancanti
      if (i === 2) { x += JIT[j][0]; y += JIT[j][1]; }                              // rumore
      if (i === 3) y = dy(j === TAB[5] ? 37500 : q[2], K3);                          // outlier
      if (i === 4 && j === TAB[3]) r = 8;                                           // duplicati
      if (i === 5 && q[0] === 0 && TAB.slice(0, 3).indexOf(j) < 0) o = 0;           // dati sbilanciati: restano 3 Adelia
      st.pt.push({ x: x, y: y, r: r, o: o });
    });
    for (var d = 0; d < 3; d++) st.dup.push({ x: dx(BISCOE[TAB[3]][1]) + d * .01, y: dy(BISCOE[TAB[3]][2]), r: 8, o: i === 4 ? 1 : 0 });
    GRIGI.forEach(function (g) { st.gr.push({ x: dx(g[0]), y: dy(g[1]), o: i === 6 ? 1 : 0 }); });
    if (i === 4) { st.fa = 198; st.fb = 210.5; }
    if (i === 5) { st.fa = 176; st.fb = 176; }
    return st;
  }
  costruisci('f-difetti', function (svg, A) {
    // ---- tabella a sinistra
    function interv(escl) { var a = [], p = null; for (var s = 0; s <= 6; s++) { var ok = escl.indexOf(s) < 0; if (ok && p === null) p = s; if (!ok && p !== null) { a.push([p, s - 1]); p = null; } } if (p !== null) a.push([p, 6]); return a; }
    function su(escl, fn) { interv(escl).forEach(function (iv) { fn({ p: iv[0], f: iv[1] }); }); }
    function ty(r) { return 90 + r * 30; }
    su([4], function (o) { A.box(8, 40, 308, 226, 'nodo', o).style.fill = 'var(--surface-000)'; });
    A.box(8, 40, 308, 316, 'nodo', { p: 4, f: 4 }).style.fill = 'var(--surface-000)';
    A.txt(36, 62, 'specie', 't-eti', {}, 'start'); A.txt(196, 62, 'pinna (mm)', 't-eti', {}, 'end'); A.txt(300, 62, 'massa (g)', 't-eti', {}, 'end');
    A.path('M8 72 H316', 'lin').style.strokeWidth = 1.5;
    function riga_(r, q, o, evid) {
      if (evid) A.box(12, ty(r) - 20, 300, 27, 'nodo', o).setAttribute('style', 'fill:var(--accent-100);stroke:none');
      S(svg, 'circle', Object.assign({ cx: 26, cy: ty(r) - 6, r: 5, fill: COL[q[0]] }, K.pa(o)));
      A.txt(38, ty(r), SPECIE[q[0]], 't-n', o, 'start');
    }
    var Q = TAB.map(function (j) { return BISCOE[j]; });
    Q.forEach(function (q, r) {
      riga_(r, q, {});
      var escP = r === 4 ? [1] : [], escM = r === 1 ? [1] : (r === 5 ? [3] : []);
      su(escP, function (o) { A.txt(196, ty(r), q[1], 't-n', o, 'end'); });
      su(escM, function (o) { A.txt(300, ty(r), q[2], 't-n', o, 'end'); });
      if (r === 4) A.box(146, ty(r) - 17, 52, 22, 'nodo', { p: 1, f: 1 }).setAttribute('style', 'fill:none;stroke:var(--ink-muted);stroke-dasharray:4 3');
      if (r === 1) A.box(246, ty(r) - 17, 56, 22, 'nodo', { p: 1, f: 1 }).setAttribute('style', 'fill:none;stroke:var(--ink-muted);stroke-dasharray:4 3');
      if (r === 5) A.txt(300, ty(r), '37 500', 't-e', { p: 3, f: 3 }, 'end').style.fontWeight = '700';
    });
    [6, 7, 8].forEach(function (r, d) {                                              // la riga copiata tre volte
      var o = { p: 4, f: 4, r: 300 + d * 350 };
      riga_(r, Q[3], o, true); A.txt(196, ty(r), Q[3][1], 't-n', o, 'end'); A.txt(300, ty(r), Q[3][2], 't-n', o, 'end');
    });
    // ---- diagramma a destra
    var X = [410, 710], Y = [300, 50];
    A.path('M' + X[0] + ' ' + Y[0] + ' V' + Y[1] + ' M' + X[0] + ' ' + Y[0] + ' H' + X[1], 'lin').style.stroke = 'var(--ink-muted)';
    [160, 180, 200, 220, 240].forEach(function (v) { A.path('M' + dx(v) + ' ' + Y[0] + ' v5', 'lin').style.strokeWidth = 1.5; A.txt(dx(v), Y[0] + 20, v, 't-m'); });
    A.txt(560, 340, 'pinna (mm)', 't');
    var nm = A.txt(0, 0, 'massa (g)', 't'); nm.setAttribute('transform', 'translate(340,175) rotate(-90)');
    su([3], function (o) { [2000, 3000, 4000, 5000, 6000, 7000].forEach(function (v) { A.path('M410 ' + dy(v) + ' h-5', 'lin', o).style.strokeWidth = 1.5; A.txt(400, dy(v) + 4, v, 't-m', o, 'end'); }); });
    [10000, 20000, 30000].forEach(function (v) { A.path('M410 ' + dy(v, K3) + ' h-5', 'lin', { p: 3, f: 3 }).style.strokeWidth = 1.5; A.txt(400, dy(v, K3) + 4, v / 1000 + ' 000', 't-m', { p: 3, f: 3 }, 'end'); });
    // recinto (passo 6), retta, punti
    var fe = S(svg, 'rect', { 'class': 'fence', x: dx(166), y: dy(6600), width: dx(236) - dx(166), height: dy(2600) - dy(6600), rx: 14, fill: 'none', stroke: 'var(--ink-muted)', 'stroke-width': 2.5, 'stroke-dasharray': '9 6', opacity: 0 });
    var re = A.path('M' + dx(200.5) + ' ' + Y[0] + ' L' + dx(205.6) + ' ' + Y[1], 'lin'); re.setAttribute('class', 'lin retta-m'); re.style.stroke = 'var(--ink)'; re.style.strokeWidth = 3; re.style.strokeDasharray = '9 6';
    BISCOE.forEach(function (q, j) {
      S(svg, 'circle', { 'class': 'pt', cx: dx(q[1]).toFixed(1), cy: dy(q[2]).toFixed(1), r: 4.5, fill: COL[q[0]], stroke: TAB.indexOf(j) >= 0 ? 'var(--ink)' : 'var(--surface-000)', 'stroke-width': TAB.indexOf(j) >= 0 ? 2 : .8 });
    });
    for (var d = 0; d < 3; d++) S(svg, 'circle', { 'class': 'dup', cx: 0, cy: 0, r: 8, fill: COL[2], stroke: 'var(--ink)', 'stroke-width': 2, 'fill-opacity': 0, 'stroke-opacity': 0 });
    GRIGI.forEach(function () { S(svg, 'circle', { 'class': 'gr', cx: 0, cy: 0, r: 4.5, fill: 'var(--ink-soft)', 'fill-opacity': 0 }); });
    // legenda e scritte dei passi
    S(svg, 'circle', { cx: 422, cy: 26, r: 5, fill: COL[0] }); A.txt(432, 31, 'Adelia', 't-n', {}, 'start');
    S(svg, 'circle', { cx: 492, cy: 26, r: 5, fill: COL[2] }); A.txt(502, 31, 'papua', 't-n', {}, 'start');
    var lg = A.path('M558 26 h18', 'lin'); lg.style.stroke = 'var(--ink)'; lg.style.strokeWidth = 3; lg.style.strokeDasharray = '6 4'; A.txt(582, 31, 'retta del modello', 't-n', {}, 'start');
    S(svg, 'circle', Object.assign({ cx: 590, cy: 336, r: 5, fill: 'var(--ink-soft)' }, K.pa({ p: 6 }))); A.txt(600, 341, 'un’altra isola', 't-n', { p: 6 }, 'start');
    A.txt(dx(169), dy(6350), 'solo isola Biscoe', 't-eti', { p: 6 }, 'start');
    A.txt(dx(190), dy(37500, K3) + 5, '37 500 g', 't-e', { p: 3, f: 3 }, 'end');
    A.txt(dx(180), dy(2750), 'solo 3 Adelia', 't-a', { p: 5, f: 5 }, 'start');
  });
  ANIM_HOOK['f-difetti'] = function (el, svg) {
    var ora = 0;
    function disegna(a, b, q, i) {
      var P = svg.querySelectorAll('circle.pt'), D = svg.querySelectorAll('circle.dup'), G = svg.querySelectorAll('circle.gr');
      [].forEach.call(P, function (c, j) {
        var pa_ = a.pt[j], pb = b.pt[j], x = lerp(pa_.x, pb.x, q), y = lerp(pa_.y, pb.y, q);
        if (i === 2 && q < 1) { x += Math.sin(q * 60 + j * 1.9) * 3 * (1 - q); y += Math.cos(q * 55 + j * 1.3) * 3 * (1 - q); }   // i punti tremano
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', lerp(pa_.r, pb.r, q).toFixed(1));
        var o = lerp(pa_.o, pb.o, q); c.setAttribute('fill-opacity', o.toFixed(2)); c.setAttribute('stroke-opacity', o.toFixed(2));
      });
      [].forEach.call(D, function (c, j) {
        c.setAttribute('cx', b.dup[j].x.toFixed(1)); c.setAttribute('cy', b.dup[j].y.toFixed(1));
        var o = lerp(a.dup[j].o, b.dup[j].o, q); c.setAttribute('fill-opacity', o.toFixed(2)); c.setAttribute('stroke-opacity', o.toFixed(2));
      });
      [].forEach.call(G, function (c, j) { c.setAttribute('cx', b.gr[j].x.toFixed(1)); c.setAttribute('cy', b.gr[j].y.toFixed(1)); c.setAttribute('fill-opacity', lerp(a.gr[j].o, b.gr[j].o, q).toFixed(2)); });
      var fa = lerp(a.fa, b.fa, q), fb = lerp(a.fb, b.fb, q);
      svg.querySelector('path.retta-m').setAttribute('d', 'M' + dx(fa).toFixed(1) + ' 300 L' + dx(fb).toFixed(1) + ' 50');
      svg.querySelector('rect.fence').setAttribute('opacity', lerp(a.fence, b.fence, q).toFixed(2));
    }
    return {
      passo: function (i, anim, lista) {
        var da = ora; ora = i;
        var a = statoDifetti(da), b = statoDifetti(i);
        if (!anim || da === i) { disegna(b, b, 1, i); return; }
        lista.push(W.tween(el, i === 2 ? 1500 : 1400, function (q) { disegna(a, b, dolce(q), i); }, function () { disegna(b, b, 1, i); }));
      }
    };
  };

  /* ===================== 2.7 · chi è il vicino più simile? ===================== */
  var PA = { x: 150, y: 266 };                                  // il punto A resta fermo
  var RAW = { b: [16, -160], c: [51.2, 0] };                    // spostamenti B e C rispetto ad A con la stessa scala sui due assi (3,2 px per mm e per g)
  var SCAL = { b: [5 / 14.04 * 140, -50 / 800.8 * 140], c: [16 / 14.04 * 140, 0] };   // dopo la divisione per le deviazioni standard (140 px per deviazione)
  costruisci('f-scala', function (svg, A) {
    // passo 0: i tre pinguini con le loro misure
    [['A', 'Adelia', 181, 3750, 130], ['B', 'Adelia', 186, 3800, 360], ['C', 'antartico', 197, 3750, 590]].forEach(function (p, k) {
      pinguino(svg, p[4], 220, { f: 0 }, 1.5);
      A.txt(p[4], 92, p[0], 't', { f: 0 }).style.fontSize = '26px';
      S(svg, 'circle', Object.assign({ cx: p[4] - 56, cy: 252, r: 5, fill: COL[k === 2 ? 1 : 0] }, K.pa({ f: 0 })));
      A.txt(p[4] - 46, 257, p[1], 't-n', { f: 0 }, 'start');
      A.txt(p[4] - 56, 282, 'pinna ' + p[2] + ' mm', 't-n', { f: 0 }, 'start');
      A.txt(p[4] - 56, 304, 'massa ' + p[3] + ' g', 't-n', { f: 0 }, 'start');
    });
    // dal passo 1: il piano con A, B, C (li sposta il hook)
    var g = A.g({ p: 1 });
    A.path('M90 312 V40 M90 312 H430', 'lin', {}, null, g).style.stroke = 'var(--ink-muted)';
    A.txt(260, 30, 'stessa scala sui due assi', 't-m', { p: 1, f: 1 });
    A.txt(260, 340, 'pinna (mm)', 't', { p: 1, f: 1 });
    A.txt(260, 340, 'pinna (in deviazioni standard)', 't', { p: 2 });
    var n1 = A.txt(0, 0, 'massa (g)', 't', { p: 1, f: 1 }); n1.setAttribute('transform', 'translate(44,176) rotate(-90)');
    var n2 = A.txt(0, 0, 'massa (in deviazioni standard)', 't', { p: 2 }); n2.setAttribute('transform', 'translate(44,176) rotate(-90)');
    var ab = A.path('M0 0 L0 0', 'lin att', {}, null, g); ab.setAttribute('class', 'lin att sc-ab'); ab.style.strokeWidth = 3.5;
    var ac = A.path('M0 0 L0 0', 'lin ok', {}, null, g); ac.setAttribute('class', 'lin ok sc-ac'); ac.style.strokeWidth = 3.5;
    [['a', 'A', 0], ['b', 'B', 0], ['c', 'C', 1]].forEach(function (p) {
      S(g, 'circle', { 'class': 'sc-p-' + p[0], r: 9, fill: COL[p[2]], stroke: 'var(--ink)', 'stroke-width': 2 });
      var t = A.txt(0, 0, p[1], 't', {}, 'middle', g); t.setAttribute('class', 't sc-t-' + p[0]); t.style.fontWeight = '700';
    });
    ['ab', 'ac'].forEach(function (k) { var t = A.txt(0, 0, '', 't-b', {}, 'middle', g); t.setAttribute('class', 't-b sc-l-' + k); t.style.fontSize = '17px'; t.style.fontWeight = '700'; });
    // pannello a destra
    A.txt(560, 70, 'DISTANZA DA A', 't-eti', { p: 1, f: 1 }); A.txt(560, 70, 'DISTANZA DA A', 't-eti', { p: 3 });
    A.txt(560, 100, 'A–B', 't-a', { p: 1, f: 1 }, 'end'); A.txt(570, 100, '50', 't-a', { p: 1, f: 1 }, 'start');
    A.txt(560, 130, 'A–C', 't-b', { p: 1, f: 1 }, 'end'); A.txt(570, 130, '16', 't-b', { p: 1, f: 1 }, 'start');
    A.txt(560, 100, 'A–B', 't-a', { p: 3 }, 'end'); A.txt(570, 100, '0,36', 't-a', { p: 3 }, 'start');
    A.txt(560, 130, 'A–C', 't-b', { p: 3 }, 'end'); A.txt(570, 130, '1,14', 't-b', { p: 3 }, 'start');
    pillola(A, 600, 176, 'il più vicino: C', 'att', { p: 1, f: 1, r: 300 }, 160);
    pillola(A, 600, 176, 'il più vicino: B', 'ok', { p: 3, r: 300 }, 160);
    A.txt(600, 230, 'pinna ÷ 14 mm', 't-mono', { p: 2, f: 2 }); A.txt(600, 256, 'massa ÷ 800 g', 't-mono', { p: 2, f: 2 });
    A.txt(600, 290, 'ogni colonna è divisa', 't-m', { p: 2, f: 2 }); A.txt(600, 310, 'per la sua deviazione standard', 't-m', { p: 2, f: 2 });
  });
  ANIM_HOOK['f-scala'] = function (el, svg) {
    var ora = 0;
    function disegna(k) {
      var B = [PA.x + lerp(RAW.b[0], SCAL.b[0], k), PA.y + lerp(RAW.b[1], SCAL.b[1], k)], C = [PA.x + lerp(RAW.c[0], SCAL.c[0], k), PA.y + lerp(RAW.c[1], SCAL.c[1], k)];
      function p(n, x, y) { var c = svg.querySelector('.sc-p-' + n), t = svg.querySelector('.sc-t-' + n); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); t.setAttribute('x', (x + 16).toFixed(1)); t.setAttribute('y', (y - 12).toFixed(1)); }
      p('a', PA.x, PA.y); p('b', B[0], B[1]); p('c', C[0], C[1]);
      svg.querySelector('.sc-ab').setAttribute('d', 'M' + PA.x + ' ' + PA.y + ' L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1));
      svg.querySelector('.sc-ac').setAttribute('d', 'M' + PA.x + ' ' + PA.y + ' L' + C[0].toFixed(1) + ' ' + C[1].toFixed(1));
      var lab = svg.querySelector('.sc-l-ab'), lac = svg.querySelector('.sc-l-ac');
      var alto = Math.abs(B[1] - PA.y) > Math.abs(B[0] - PA.x);      // segmento verticale: etichetta a sinistra; quasi orizzontale: sopra
      lab.setAttribute('x', ((PA.x + B[0]) / 2 - (alto ? 18 : 0)).toFixed(1)); lab.setAttribute('y', ((PA.y + B[1]) / 2 + (alto ? 5 : -24)).toFixed(1));
      lac.setAttribute('x', ((PA.x + C[0]) / 2).toFixed(1)); lac.setAttribute('y', (PA.y + 30).toFixed(1));
    }
    return {
      passo: function (i, anim, lista) {
        var da = ora; ora = i;
        var a = da >= 2 ? 1 : 0, b = i >= 2 ? 1 : 0;
        var lab = [svg.querySelector('.sc-l-ab'), svg.querySelector('.sc-l-ac')];
        lab[0].textContent = i >= 3 ? '0,36' : '50'; lab[1].textContent = i >= 3 ? '1,14' : '16';
        lab.forEach(function (l) { l.style.opacity = (i === 2 || i === 0) ? 0 : 1; });
        if (!anim || a === b) { disegna(b); return; }
        lista.push(W.tween(el, 1800, function (q) { disegna(lerp(a, b, dolce(q))); }, function () { disegna(b); }));
      }
    };
  };

  /* ===================== 2.1 · anatomia di un dataset (schema) ===================== */
  costruisci('s-anatomia', function (svg, A) {
    var X0 = 90, CW_ = 100, YH = 100, HH = 42, RH = 34, XS = 560, WS = 120;
    var intest = [['lunghezza', 'becco (mm)'], ['altezza', 'becco (mm)'], ['lunghezza', 'pinna (mm)'], ['massa', '(g)']];
    var R = [['39,1', '18,7', '181', '3750', 'Adelia'], ['39,5', '17,4', '186', '3800', 'Adelia'], ['46,5', '17,9', '192', '3500', 'antartico'], ['46,1', '13,2', '211', '4500', 'papua'], ['40,3', '18,0', '195', '3250', 'Adelia']];
    function cx(c) { return X0 + c * CW_ + CW_ / 2; }
    // le due parti della tabella
    A.box(X0, YH, 4 * CW_, HH + 5 * RH, 'nodo').style.fill = 'var(--surface-000)';
    A.box(XS, YH, WS, HH + 5 * RH, 'nodo evid');
    A.box(X0, YH, 4 * CW_, HH, 'fondo'); A.box(XS, YH, WS, HH, 'fondo').style.fill = 'var(--accent-100)';
    intest.forEach(function (h, c) { A.txt(cx(c), YH + 18, h[0], 't-m'); A.txt(cx(c), YH + 35, h[1], 't-m'); });
    A.txt(XS + WS / 2, YH + 26, 'specie', 't-m');
    for (var r = 0; r <= 5; r++) A.path('M' + X0 + ' ' + (YH + HH + r * RH) + ' H' + (X0 + 4 * CW_), 'lin').style.strokeWidth = r === 0 ? 2 : 1;
    for (var c = 1; c < 4; c++) A.path('M' + (X0 + c * CW_) + ' ' + YH + ' V' + (YH + HH + 5 * RH), 'lin').style.strokeWidth = 1;
    R.forEach(function (q, r) {
      var y = YH + HH + r * RH + RH / 2 + 5;
      [0, 1, 2, 3].forEach(function (c) { A.txt(cx(c) - (r === 0 && c === 2 ? 14 : 0), y, q[c], 't-mono'); });
      A.txt(XS + WS / 2, y, q[4], 't-mono');
      if (r < 4) A.path('M' + XS + ' ' + (YH + HH + (r + 1) * RH) + ' H' + (XS + WS), 'lin').style.strokeWidth = 1;
    });
    // «esempio»: una riga incorniciata
    var fr = A.box(X0 - 4, YH + HH + 2, XS + WS - X0 + 8, RH - 4, 'nodo'); fr.setAttribute('style', 'fill:none;stroke:var(--accent-500);stroke-width:3'); fr.setAttribute('rx', 6);
    A.txt(X0 - 12, YH + HH + RH / 2 + 5, 'esempio', 't-a', {}, 'end').style.fontWeight = '700';
    // «caratteristica»: una colonna incorniciata
    var fc = A.box(X0 + 3 * CW_ + 3, YH - 4, CW_ - 6, HH + 5 * RH + 8, 'nodo'); fc.setAttribute('style', 'fill:none;stroke:var(--brand-600);stroke-width:3'); fc.setAttribute('rx', 6);
    A.txt(cx(3), YH + HH + 5 * RH + 30, 'caratteristica', 't-b').style.fontWeight = '700';
    // x₁₃ sulla cella 181
    A.txt(cx(2) + 24, YH + HH + RH / 2 + 5, 'x₁₃', 't-a', {}, 'middle').style.fontWeight = '700';
    // graffa su X e scritta su y
    var gx0 = X0 + 4, gx1 = X0 + 4 * CW_ - 4, gy = YH - 12;
    var br = A.path('M' + gx0 + ' ' + gy + ' q0 -12 12 -12 H' + ((gx0 + gx1) / 2 - 10) + ' q10 0 10 -12 q0 12 10 12 H' + (gx1 - 12) + ' q12 0 12 12', 'lin'); br.style.stroke = 'var(--brand-600)'; br.style.strokeWidth = 2.5;
    A.txt((gx0 + gx1) / 2, gy - 36, 'X: n righe × m colonne', 't-b').style.fontWeight = '700';
    A.txt(XS + WS / 2, gy - 36, 'y: l’etichetta', 't-a').style.fontWeight = '700';
    A.txt(XS + WS / 2, gy - 12, '(un’altra colonna, a parte)', 't-m');
  });

  /* ===================== 2.5 · il quartetto di Anscombe (schema) ===================== */
  var ANS = {
    x: [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5],
    y: [[8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68], [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74],
        [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]],
    x4: [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
  };
  costruisci('s-anscombe', function (svg, A) {
    ['I', 'II', 'III', 'IV'].forEach(function (nome, k) {
      var x0 = 30 + k * 176, W_ = 146, H_ = 156, y0 = 40;
      function ax(x) { return x0 + (x - 2) * W_ / 18; }
      function ay(y) { return y0 + H_ - (y - 2) * H_ / 12.5; }
      A.txt(x0 + W_ / 2, 26, nome, 't-eti');
      A.box(x0, y0, W_, H_, 'nodo').style.fill = 'var(--surface-000)';
      var l = A.path('M' + ax(3).toFixed(1) + ' ' + ay(4.5).toFixed(1) + ' L' + ax(20).toFixed(1) + ' ' + ay(13).toFixed(1), 'lin ok'); l.style.strokeWidth = 3;
      var X = k === 3 ? ANS.x4 : ANS.x;
      X.forEach(function (x, i) { S(svg, 'circle', { cx: ax(x).toFixed(1), cy: ay(ANS.y[k][i]).toFixed(1), r: 4.2, fill: AMBRA, stroke: 'var(--surface-000)', 'stroke-width': .8 }); });
      A.txt(x0 + W_ / 2, 230, 'media di x 9', 't-n'); A.txt(x0 + W_ / 2, 250, 'media di y 7,5', 't-n');
      A.txt(x0 + W_ / 2, 276, 'r = 0,82', 't-b').style.fontWeight = '700';
    });
    A.txt(360, 308, 'in ogni grafico la stessa retta: y = 3 + 0,5x', 't-m');
  });

  /* ===================== 2.5 · come si legge un box plot (schema) ===================== */
  costruisci('s-boxplot', function (svg, A) {
    var m = PING.map(function (q) { return q[4]; });
    function px(v) { return 40 + (v - 2500) * 0.16; }
    var bins = [], i;
    for (i = 0; i < 12; i++) bins.push(0);
    m.forEach(function (v) { bins[Math.min(11, Math.floor((v - 2700) / 300))]++; });
    var mx = Math.max.apply(null, bins), YB = 126;
    A.path('M' + px(2500) + ' ' + YB + ' H' + px(6500), 'lin').style.stroke = 'var(--ink-muted)';
    bins.forEach(function (n, k) {
      var h = n / mx * 96, b = A.box(px(2700 + k * 300) + 1, YB - h, 300 * .16 - 2, h, 'nodo evid'); b.setAttribute('rx', 1);
    });
    A.txt(40, 22, 'istogramma della massa', 't-eti', {}, 'start');
    A.txt(40, 152, 'stessa scala, stessa colonna: la massa dei pinguini', 't-m', {}, 'start');
    // il box plot
    var YC = 220, Q1 = 3550, MD = 4050, Q3 = 4750, MN = 2700, MXV = 6300;
    A.path('M' + px(MN) + ' ' + YC + ' H' + px(Q1) + ' M' + px(Q3) + ' ' + YC + ' H' + px(MXV) + ' M' + px(MN) + ' ' + (YC - 9) + ' V' + (YC + 9) + ' M' + px(MXV) + ' ' + (YC - 9) + ' V' + (YC + 9), 'lin').style.strokeWidth = 2.5;
    var sc = A.box(px(Q1), YC - 18, px(Q3) - px(Q1), 36, 'nodo evid'); sc.setAttribute('rx', 3); sc.style.strokeWidth = 2.5;
    var md = A.path('M' + px(MD) + ' ' + (YC - 18) + ' V' + (YC + 18), 'lin att'); md.style.strokeWidth = 4;
    // etichette sopra la scatola
    [[Q1, 'Q₁ = 3550 g', 'end'], [MD, 'mediana = 4050 g', 'middle'], [Q3, 'Q₃ = 4750 g', 'start']].forEach(function (e) {
      A.path('M' + px(e[0]) + ' ' + (YC - 18) + ' V' + (YC - 32), 'lin').style.strokeWidth = 1.5;
      A.txt(px(e[0]) + (e[2] === 'end' ? 6 : e[2] === 'start' ? -6 : 0), YC - 40, e[1], 't-n', {}, e[2]);
    });
    // graffa sotto la scatola e estremi dei baffi
    var by = YC + 26, br = A.path('M' + px(Q1) + ' ' + by + ' q0 10 10 10 H' + ((px(Q1) + px(Q3)) / 2 - 8) + ' q8 0 8 10 q0 -10 8 -10 H' + (px(Q3) - 10) + ' q10 0 10 -10', 'lin'); br.style.stroke = 'var(--brand-600)'; br.style.strokeWidth = 2.5;
    A.txt((px(Q1) + px(Q3)) / 2, by + 36, 'metà dei pinguini', 't-b').style.fontWeight = '700';
    A.txt(px(MN), YC + 36, 'minimo 2700 g', 't-n'); A.txt(px(MXV), YC + 36, 'massimo 6300 g', 't-n');
    // il valore oltre i baffi (non c'è nei dati: si disegna a tratteggio)
    S(svg, 'circle', { cx: 694, cy: YC, r: 7, fill: 'none', stroke: 'var(--ink-muted)', 'stroke-width': 2, 'stroke-dasharray': '3 3' });
    A.path('M694 ' + (YC - 12) + ' V' + (YC - 40), 'lin').style.strokeWidth = 1.5;
    A.txt(710, YC - 70, 'un valore oltre i baffi', 't-m', {}, 'end'); A.txt(710, YC - 52, 'si disegna come punto isolato', 't-m', {}, 'end');
    // asse
    var YA = 322; A.path('M' + px(2500) + ' ' + YA + ' H' + px(6500), 'lin').style.stroke = 'var(--ink-muted)';
    [3000, 4000, 5000, 6000].forEach(function (v) { A.path('M' + px(v) + ' ' + YA + ' v5', 'lin').style.strokeWidth = 1.5; A.txt(px(v), YA + 20, v, 't-m'); });
    A.txt(px(6500) - 4, YA + 20, 'g', 't-m', {}, 'end');
  });

  /* ===================== 2.7 · la codifica one-hot (schema) ===================== */
  costruisci('s-onehot', function (svg, A) {
    frecce(svg, 'oh');
    var Y0 = 70, RH = 44, X0 = 70, W1 = 160, X1 = 350, W2 = 118;
    var ISOLE = ['Torgersen', 'Biscoe', 'Dream', 'Biscoe'], COLS = ['isola_Biscoe', 'isola_Dream', 'isola_Torgersen'];
    A.box(X0, 30, W1, 32, 'fondo'); A.txt(X0 + W1 / 2, 51, 'isola', 't-mono');
    A.box(X0, Y0 - 8, W1, 4 * RH + 8, 'nodo').style.fill = 'var(--surface-000)';
    ISOLE.forEach(function (n, r) { A.txt(X0 + W1 / 2, Y0 + r * RH + RH / 2 + 4, n, 't-mono'); if (r) A.path('M' + X0 + ' ' + (Y0 + r * RH - 2) + ' H' + (X0 + W1), 'lin').style.strokeWidth = 1; });
    var fr = A.path('M' + (X0 + W1 + 18) + ' ' + (Y0 + 2 * RH) + ' H' + (X1 - 18), 'lin ok'); fr.setAttribute('marker-end', 'url(#oh-ok)'); fr.style.strokeWidth = 3;
    A.txt((X0 + W1 + X1) / 2, Y0 + 2 * RH - 12, 'one-hot', 't-b').style.fontWeight = '700';
    COLS.forEach(function (c, k) {
      var x = X1 + k * W2;
      A.box(x, 30, W2 - 6, 32, 'fondo'); A.txt(x + W2 / 2 - 3, 51, c, 't-mono').style.fontSize = '13px';
      A.box(x, Y0 - 8, W2 - 6, 4 * RH + 8, 'nodo').style.fill = 'var(--surface-000)';
    });
    ISOLE.forEach(function (n, r) {
      COLS.forEach(function (c, k) {
        var uno = c === 'isola_' + n, x = X1 + k * W2 + W2 / 2 - 3, y = Y0 + r * RH + RH / 2;
        if (uno) { var b = A.box(x - 26, y - 15, 52, 30, 'nodo evid'); b.setAttribute('rx', 15); A.txt(x, y + 6, '1', 't-b').style.fontWeight = '700'; }
        else A.txt(x, y + 5, '0', 't-m');
      });
    });
    A.txt(360, 262, 'in ogni riga un solo 1: la colonna della categoria giusta', 't-m');
  });

  /* ===================== 2.4 · media e mediana (widget) ===================== */
  function numI(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d).replace('.', ','); }
  W.registra('mediamediana', function (el) {
    var b = W.base(el, 'Prova tu · media e mediana', '7 punti');
    var X0 = 40, X1 = 680, LY = 170, INIZ = [38, 42, 45, 47, 50, 53, 58];
    var vals = INIZ.slice(), estremo = false, trascina = -1;
    function badge(t) { el.querySelector('.wid-badge').textContent = t; }
    var bAgg = W.bottone('Aggiungi un valore estremo', function () {
      estremo = !estremo; if (estremo) vals.push(100); else vals.pop();
      bAgg.textContent = estremo ? 'Togli il valore estremo' : 'Aggiungi un valore estremo'; badge(vals.length + ' punti'); disegna(true);
    }, 'primario');
    var bRip = W.bottone('Rimetti i valori', function () { vals = INIZ.slice(); estremo = false; bAgg.textContent = 'Aggiungi un valore estremo'; badge('7 punti'); disegna(false); });
    b.ctrl.appendChild(W.h('div', { 'class': 'wid-gruppo' }, [bAgg, bRip]));
    var svg = W.s('svg', { viewBox: '0 0 720 250', role: 'img', 'aria-label': 'Linea dei numeri da 0 a 100 con punti trascinabili, la media e la mediana' });
    svg.style.touchAction = 'none'; el.appendChild(svg); b.chiudi();
    function px(v) { return X0 + v / 100 * (X1 - X0); }
    function sposta(ev) { var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 720; return Math.max(0, Math.min(100, (x - X0) / (X1 - X0) * 100)); }
    S(svg, 'path', { d: 'M' + X0 + ' ' + LY + ' H' + X1, stroke: 'var(--ink-muted)', 'stroke-width': 3, 'stroke-linecap': 'round' });
    for (var t = 0; t <= 100; t += 20) { S(svg, 'path', { d: 'M' + px(t) + ' ' + (LY + 8) + ' v8', stroke: 'var(--ink-muted)', 'stroke-width': 1.5 }); S(svg, 'text', { x: px(t), y: LY + 36, 'text-anchor': 'middle', 'class': 't-m' }, t); }
    var gMed = S(svg, 'g', {}), gMd = S(svg, 'g', {}), gP = S(svg, 'g', {});
    var tri = S(gMed, 'path', { fill: AMBRA, stroke: 'var(--ink)', 'stroke-width': 1.5 }), lMed = S(gMed, 'path', { stroke: AMBRA, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    var tMed = S(gMed, 'text', { 'class': 't-n', 'text-anchor': 'start', 'font-weight': 700 });
    var dia = S(gMd, 'path', { fill: VERDE, stroke: 'var(--ink)', 'stroke-width': 1.5 }), lMd = S(gMd, 'path', { stroke: VERDE, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    var tMd = S(gMd, 'text', { 'class': 't-n', 'text-anchor': 'end', 'font-weight': 700 });
    var tEst = S(svg, 'text', { x: px(100), y: LY - 24, 'text-anchor': 'end', 'class': 't-e' }, 'valore estremo'); tEst.style.opacity = 0;
    var cerchi = [];
    function cerchio(i) {
      var c = S(gP, 'circle', { cx: 0, cy: LY, r: 11, fill: i === 7 ? 'var(--errore-ink)' : 'var(--ink-soft)', stroke: 'var(--surface-000)', 'stroke-width': 2, tabindex: 0, role: 'slider', 'aria-label': 'punto ' + (i + 1), 'aria-valuemin': 0, 'aria-valuemax': 100 });
      c.style.cursor = 'grab';
      c.addEventListener('pointerdown', function (e) { e.preventDefault(); trascina = i; try { c.setPointerCapture(e.pointerId); } catch (x) {} c.style.cursor = 'grabbing'; });
      c.addEventListener('pointermove', function (e) { if (trascina === i) { vals[i] = sposta(e); disegna(); } });
      c.addEventListener('pointerup', function () { trascina = -1; c.style.cursor = 'grab'; });
      c.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); vals[i] = Math.max(0, Math.min(100, vals[i] + d)); disegna(); } });
      cerchi[i] = c; return c;
    }
    for (var i0 = 0; i0 < 7; i0++) cerchio(i0);
    function disegna(msg) {
      var n = vals.length, somma = 0; vals.forEach(function (v) { somma += v; });
      var media = somma / n, ord = vals.slice().sort(function (a, b_) { return a - b_; }), med = n % 2 ? ord[(n - 1) / 2] : (ord[n / 2 - 1] + ord[n / 2]) / 2;
      if (estremo && !cerchi[7]) cerchio(7);
      if (cerchi[7]) cerchi[7].style.display = estremo ? '' : 'none';
      cerchi.forEach(function (c, i) { if (vals[i] != null) { c.setAttribute('cx', px(vals[i]).toFixed(1)); c.setAttribute('aria-valuenow', Math.round(vals[i])); } });
      tEst.style.opacity = estremo ? 1 : 0;
      var xm = px(media), xd = px(med);
      tri.setAttribute('d', 'M' + (xm - 10) + ' ' + (LY - 50) + ' H' + (xm + 10) + ' L' + xm + ' ' + (LY - 30) + ' Z'); lMed.setAttribute('d', 'M' + xm + ' ' + (LY - 30) + ' V' + (LY - 12));
      tMed.setAttribute('x', xm + 16); tMed.setAttribute('y', LY - 50); tMed.textContent = 'media ' + numI(media, 1);
      dia.setAttribute('d', 'M' + xd + ' ' + (LY - 108) + ' l10 12 l-10 12 l-10 -12 Z'); lMd.setAttribute('d', 'M' + xd + ' ' + (LY - 84) + ' V' + (LY - 12));
      tMd.setAttribute('x', xd - 16); tMd.setAttribute('y', LY - 92); tMd.textContent = 'mediana ' + numI(med, 1);
      b.dica(msg === true && estremo ? 'Un solo punto a 100: la media è salita a ' + numI(media, 1) + ', la mediana a ' + numI(med, 1) + '.' :
             msg === false ? 'Valori rimessi come all’inizio.' : 'Trascina i punti: la mediana è il valore di mezzo, la media è sensibile ai punti lontani.', msg === true && estremo ? 'att' : '');
    }
    disegna();
  });

  /* ===================== 2.4 · quanto vale r? (widget) ===================== */
  W.registra('correlazione', function (el) {
    var b = W.base(el, 'Prova tu · quanto vale r?', 'r = 0,00');
    var N = 60, X0 = 90, X1 = 650, Y0 = 250, Y1 = 20, r_ = K.rnd(23), px_ = [], zz = [], i;
    function gauss() { return Math.sqrt(-2 * Math.log(r_() || 1e-6)) * Math.cos(2 * Math.PI * r_()); }
    for (i = 0; i < N; i++) { px_.push(gauss()); zz.push(gauss()); }
    function std(a) { var m = 0, s = 0; a.forEach(function (v) { m += v; }); m /= a.length; a.forEach(function (v) { s += (v - m) * (v - m); }); s = Math.sqrt(s / a.length); return a.map(function (v) { return (v - m) / s; }); }
    var XS = std(px_), Z0 = std(zz), cz = 0; XS.forEach(function (v, k) { cz += v * Z0[k]; }); cz /= N;
    var ZR = std(Z0.map(function (v, k) { return v - cz * XS[k]; }));      // la parte di z non legata a x: così r è esattamente quello del cursore
    var r = 0, pinguini = false;
    var cur = W.cursore('r', -1, 1, 0, 0.01, function (v) { r = v; disegna(); }, function (v) { return numI(v, 2); });
    var bPin = W.bottone('Pinguini', function () { pinguini = !pinguini; cur.input.disabled = pinguini; bPin.textContent = pinguini ? 'Nuvola di prova' : 'Pinguini'; disegna(); }, 'primario');
    b.ctrl.appendChild(cur); b.ctrl.appendChild(bPin);
    var svg = W.s('svg', { viewBox: '0 0 720 300', role: 'img', 'aria-label': 'Nuvola di punti: il cursore cambia il coefficiente di correlazione' }); el.appendChild(svg); b.chiudi();
    S(svg, 'path', { d: 'M' + X0 + ' ' + Y0 + ' V' + Y1 + ' M' + X0 + ' ' + Y0 + ' H' + X1, stroke: 'var(--ink-muted)', 'stroke-width': 2, fill: 'none' });
    var nx = S(svg, 'text', { x: (X0 + X1) / 2, y: 290, 'text-anchor': 'middle', 'class': 't' }), ny = S(svg, 'text', { 'text-anchor': 'middle', 'class': 't', transform: 'translate(40,135) rotate(-90)' });
    var ticks = S(svg, 'g', {});
    var gP = S(svg, 'g', {}), P = [], PG = [];
    for (i = 0; i < N; i++) P.push(S(gP, 'circle', { r: 5.5, fill: VERDE, 'fill-opacity': .85, stroke: 'var(--surface-000)', 'stroke-width': 1 }));
    for (i = 0; i < PING.length; i++) PG.push(S(gP, 'circle', { r: 3.8, fill: VERDE, 'fill-opacity': .7, stroke: 'var(--surface-000)', 'stroke-width': .6 }));
    var FR = PING.map(function (q) { return q[3]; }), MA = PING.map(function (q) { return q[4]; });
    function fx(v) { return X0 + (v - 165) / (235 - 165) * (X1 - X0); }
    function fy(v) { return Y0 - (v - 2500) / (6500 - 2500) * (Y0 - Y1); }
    function disegna() {
      var rv = pinguini ? corr(PING.map(function (q) { return [q[3], q[4]]; })) : r;
      ticks.textContent = '';
      if (pinguini) {
        PG.forEach(function (c, k) { c.style.display = ''; c.setAttribute('cx', fx(FR[k]).toFixed(1)); c.setAttribute('cy', fy(MA[k]).toFixed(1)); });
        P.forEach(function (c) { c.style.display = 'none'; });
        [170, 190, 210, 230].forEach(function (v) { S(ticks, 'text', { x: fx(v), y: Y0 + 20, 'text-anchor': 'middle', 'class': 't-m' }, v); });
        [3000, 4000, 5000, 6000].forEach(function (v) { S(ticks, 'text', { x: X0 - 8, y: fy(v) + 4, 'text-anchor': 'end', 'class': 't-m' }, v); });
        nx.textContent = 'lunghezza della pinna (mm)'; ny.textContent = 'massa (g)';
      } else {
        PG.forEach(function (c) { c.style.display = 'none'; });
        P.forEach(function (c, k) {
          var x = XS[k], y = r * XS[k] + Math.sqrt(Math.max(0, 1 - r * r)) * ZR[k];
          c.style.display = ''; c.setAttribute('cx', (X0 + (Math.max(-3, Math.min(3, x)) + 3) / 6 * (X1 - X0)).toFixed(1)); c.setAttribute('cy', (Y0 - (Math.max(-3, Math.min(3, y)) + 3) / 6 * (Y0 - Y1)).toFixed(1));
        });
        nx.textContent = 'una colonna'; ny.textContent = 'l’altra colonna';
      }
      el.querySelector('.wid-badge').textContent = 'r = ' + numI(rv, 2);
      var dice = Math.abs(rv) > .95 ? 'i punti stanno quasi su una retta' : Math.abs(rv) > .6 ? 'si vede una tendenza, ma con molta dispersione' : Math.abs(rv) > .2 ? 'una tendenza debole' : 'nessun legame lungo una retta';
      b.dica(pinguini ? 'Pinguini veri: più la pinna è lunga, più il pinguino pesa. r = ' + numI(rv, 2) + ' (' + dice + ').' : 'r = ' + numI(rv, 2) + (rv > .005 ? ': quando una colonna cresce, cresce anche l’altra; ' : rv < -.005 ? ': quando una cresce, l’altra diminuisce; ' : ': ') + dice + '.', pinguini ? 'ok' : '');
    }
    disegna();
  });
