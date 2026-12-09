/* Capitolo 2 · I mezzi trasmissivi — animazioni a passi e widget */
(function () {
  'use strict';
  var W = window.WIDGET, K = window.SCENA, S = K.S, pa = K.pa, costruisci = K.costruisci;

  function nodo(A, x, y, w, h, nome, sotto, cls, o) {
    A.box(x, y, w, h, cls || 'nodo', o);
    var on = cls && cls.indexOf('attivo') >= 0;
    A.txt(x + w / 2, y + (sotto ? h / 2 - 1 : h / 2 + 5), nome, on ? 't-on' : 't', o);
    if (sotto) A.txt(x + w / 2, y + h / 2 + 15, sotto, on ? 't-on' : 't-m', o).style.cssText = on ? 'font-weight:400;font-size:12px' : '';
  }
  function croce(A, x, y, o) { var g = A.g(o); A.path('M' + (x - 10) + ' ' + (y - 10) + ' L' + (x + 10) + ' ' + (y + 10) + ' M' + (x + 10) + ' ' + (y - 10) + ' L' + (x - 10) + ' ' + (y + 10), 'lin err', {}, null, g).style.cssText = 'stroke-dasharray:none;stroke-width:4'; return g; }
  function linea(svg, d, colore, spess, o) { return S(svg, 'path', Object.assign({ d: d, fill: 'none', stroke: colore, 'stroke-width': spess || 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, pa(o))); }
  function fulmine(svg, x, y, o) { return S(svg, 'path', Object.assign({ d: 'M' + (x + 4) + ' ' + y + ' L' + (x - 8) + ' ' + (y + 20) + ' L' + x + ' ' + (y + 20) + ' L' + (x - 6) + ' ' + (y + 38) + ' L' + (x + 10) + ' ' + (y + 14) + ' L' + (x + 2) + ' ' + (y + 14) + ' L' + (x + 8) + ' ' + y + ' Z', fill: 'var(--accent-500)', stroke: 'var(--accent-ink)', 'stroke-width': 1 }, pa(o))); }
  var ROSSO = 'var(--errore-ink)', BLU = 'var(--brand-600)', FIBRA = 'var(--accent-500)', RAME = '#b5651d';

  /* 2.2 · perché il doppino è intrecciato */
  costruisci('f-intreccio', function (svg, A) {
    // fili: intrecciati (passi 0–3) e paralleli (passo 4)
    nodo(A, 10, 72, 100, 56, 'trasmettitore');
    nodo(A, 590, 72, 120, 56, 'ricevitore', 'fa la differenza', 'nodo attivo');
    function treccia(fase) { var d = ''; for (var x = 110; x <= 590; x += 4) { var y = 100 + 16 * Math.sin((x - 110) / 480 * 10 * Math.PI + fase); d += (x > 110 ? ' L' : 'M') + x + ' ' + y.toFixed(1); } return d; }
    linea(svg, treccia(0), ROSSO, 3, { f: 3 }); linea(svg, treccia(Math.PI), BLU, 3, { f: 3 });
    linea(svg, 'M110 88 L590 88', ROSSO, 3, { p: 4 }); linea(svg, 'M110 112 L590 112', BLU, 3, { p: 4 });
    A.txt(350, 150, 'fili intrecciati: si scambiano di posto di continuo', 't-m', { f: 3 });
    A.txt(350, 150, 'fili paralleli: il rosso è sempre più vicino al disturbo', 't-e', { p: 4 });
    fulmine(svg, 350, 20, { p: 2 }); A.txt(372, 40, 'disturbo', 't-a', { p: 2 }, 'start');
    // tre grafici: filo rosso, filo blu, differenza
    var bit = [1, -1, 1, 1, -1];
    function sig(t) { var i = Math.min(4, Math.floor(t * 5)); return bit[i]; }
    function bump(t, a) { return a * Math.exp(-Math.pow((t - 0.5) / 0.07, 2)); }
    function grafico(x0, y0, fn, col, o) { var d = ''; for (var k = 0; k <= 100; k++) { var t = k / 100; d += (k ? ' L' : 'M') + (x0 + 10 + t * 200).toFixed(1) + ' ' + (y0 - 12 * fn(t)).toFixed(1); } return linea(svg, d, col, 2.5, o); }
    var G = [[10, 'filo rosso'], [250, 'filo blu'], [490, 'differenza (rosso − blu)']];
    G.forEach(function (g) { A.box(g[0], 180, 220, 100, 'fondo'); A.txt(g[0] + 110, 198, g[1].toUpperCase(), 't-eti'); A.path('M' + (g[0] + 10) + ' 240 L' + (g[0] + 210) + ' 240', 'lin'); });
    // passo 1: segnale pulito, opposto sui due fili
    grafico(10, 240, function (t) { return sig(t); }, ROSSO, { p: 1, f: 1 });
    grafico(250, 240, function (t) { return -sig(t); }, BLU, { p: 1, f: 1 });
    // passi 2–3: lo stesso disturbo su entrambi
    grafico(10, 240, function (t) { return sig(t) + bump(t, 1.6); }, ROSSO, { p: 2, f: 3 });
    grafico(250, 240, function (t) { return -sig(t) + bump(t, 1.6); }, BLU, { p: 2, f: 3 });
    A.txt(120, 274, 'stesso disturbo', 't-a', { p: 2, f: 3 }); A.txt(360, 274, 'stesso disturbo', 't-a', { p: 2, f: 3 });
    grafico(490, 240, function (t) { return sig(t) * 1.6; }, 'var(--brand-500)', { p: 3, f: 3, r: 300 });
    A.txt(600, 274, 'il disturbo si annulla', 't-b', { p: 3, f: 3, r: 300 });
    // passo 4: fili paralleli, disturbi diversi
    grafico(10, 240, function (t) { return sig(t) + bump(t, 1.8); }, ROSSO, { p: 4 });
    grafico(250, 240, function (t) { return -sig(t) + bump(t, 0.6); }, BLU, { p: 4 });
    A.txt(120, 274, 'disturbo forte', 't-e', { p: 4 }); A.txt(360, 274, 'disturbo debole', 't-a', { p: 4 });
    grafico(490, 240, function (t) { return sig(t) * 1.6 + bump(t, 1.2); }, ROSSO, { p: 4, r: 300 });
    A.txt(600, 274, 'resta un pezzo di disturbo', 't-e', { p: 4, r: 300 });
  });

  /* 2.3 · la riflessione totale */
  costruisci('f-fibra', function (svg, A) {
    function cy(x) { return 95 - 30 * Math.sin(Math.PI * (x - 110) / 480); }
    var d = ''; for (var x = 110; x <= 590; x += 5) d += (x > 110 ? ' L' : 'M') + x + ' ' + cy(x).toFixed(1);
    linea(svg, d, 'var(--brand-100)', 50, {}).setAttribute('stroke-linecap', 'butt');
    linea(svg, d, 'var(--surface-000)', 26, {}).setAttribute('stroke-linecap', 'butt');
    A.txt(350, 140, 'mantello', 't-m'); A.txt(130, 50, 'nucleo', 't-s', {}, 'start');
    nodo(A, 10, 70, 90, 44, 'laser', null, 'nodo attivo');
    A.box(600, 52, 110, 56, 'nodo'); A.txt(655, 85, 'ricevitore', 't');
    // zigzag dentro il nucleo
    var pt = [[100, cy(110)]], N = 12; for (var k = 1; k <= N; k++) { var x2 = 110 + k * 480 / N; pt.push([x2, cy(x2) + (k % 2 ? -10 : 10)]); }
    pt[pt.length - 1] = [600, cy(590)];
    function pd(a, b) { return pt.slice(a, b + 1).map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '); }
    A.via('fb1', pd(0, 1)); A.via('fb2', pd(1, 2)); A.via('fb3', pd(0, N));
    A.pk('fb1', { p: 1, f: 1, resta: true, d: 900 }, null, 'goccia');
    A.pk('fb2', { p: 2, f: 2, resta: true, d: 900 }, null, 'goccia');
    S(svg, 'circle', Object.assign({ cx: pt[1][0], cy: pt[1][1], r: 9, fill: 'none', stroke: 'var(--accent-500)', 'stroke-width': 2 }, pa({ p: 2, f: 2 })));
    A.txt(pt[1][0] + 8, 30, 'riflessione totale: la luce rimbalza dentro', 't-a', { p: 2, f: 2 }, 'start');
    linea(svg, pd(0, N), 'var(--accent-500)', 2, { p: 3, r: 2200 }).setAttribute('stroke-opacity', '.6');
    A.pk('fb3', { p: 3, f: 3, resta: true, d: 2200 }, null, 'goccia');
    A.box(600, 52, 110, 56, 'nodo evid', { p: 3, r: 2200 }); A.txt(655, 78, 'ricevitore', 't-b', { p: 3, r: 2200 }); A.txt(655, 98, 'luce = 1', 't-b', { p: 3, r: 2200 });
    // passo 4: fibra piegata a gomito
    A.txt(20, 172, 'FIBRA PIEGATA A GOMITO', 't-eti', { p: 4 }, 'start');
    var g = 'M110 270 L400 270 L470 205 L600 205';
    linea(svg, g, 'var(--brand-100)', 40, { p: 4 }).setAttribute('stroke-linecap', 'butt');
    linea(svg, g, 'var(--surface-000)', 20, { p: 4 }).setAttribute('stroke-linecap', 'butt');
    nodo(A, 10, 250, 90, 40, 'laser', null, 'nodo attivo', { p: 4 });
    A.box(600, 185, 110, 40, 'nodo', { p: 4 }); A.txt(655, 210, 'niente', 't-e', { p: 4, r: 2000 });
    A.via('fb4', 'M100 270 L180 264 L260 276 L340 264 L420 276 L560 290');
    A.pk('fb4', { p: 4, resta: true, d: 2000 }, null, 'goccia');
    linea(svg, 'M100 270 L180 264 L260 276 L340 264 L420 276 L560 290', 'var(--errore-ink)', 2, { p: 4, r: 2000 }).setAttribute('stroke-dasharray', '5 4');
    A.txt(430, 305, 'angolo troppo ripido: la luce esce', 't-e', { p: 4, r: 1500 });
  });

  /* 2.3 · FTTC e FTTH */
  costruisci('f-ftth', function (svg, A) {
    A.disp('centrale', 65, 136, { nome: 'centrale', sotto: 'operatore' });
    A.disp('armadio', 340, 136, { nome: 'armadio', sotto: 'in strada' });
    A.disp('casa', 535, 60, { nome: 'casa vicina' }); A.disp('casa', 650, 232, { nome: 'casa lontana' });
    linea(svg, 'M101 140 L322 140', FIBRA, 5, {}); A.txt(210, 130, 'fibra', 't-a');
    A.path('M358 124 L505 72'); A.path('M358 152 L450 241 L620 241');
    // FTTC
    A.txt(360, 22, 'FTTC · fibra fino all’armadio', 't-eti', { p: 1, f: 2 });
    linea(svg, 'M358 124 L505 72', RAME, 5, { p: 1, f: 2 }); linea(svg, 'M358 152 L450 241 L620 241', RAME, 5, { p: 1, f: 2 });
    A.txt(420, 88, 'rame 200 m', 't-s', { p: 1, f: 2 }, 'end'); A.txt(530, 232, 'rame 1 km', 't-s', { p: 1, f: 2 });
    A.via('ft0', 'M101 140 L322 140'); A.via('ft1', 'M358 124 L505 72'); A.via('ft2', 'M358 152 L450 241 L620 241');
    A.pk('ft0', { p: 1, d: 600 }, null, 'goccia'); A.pk('ft1', { p: 1, r: 650, d: 1400 }, null, 'goccia'); A.pk('ft2', { p: 1, r: 650, d: 2600 }, null, 'goccia');
    A.box(600, 46, 110, 50, 'nodo evid', { p: 2, f: 2 }); A.txt(655, 77, '≈ 200 Mbps', 't-b', { p: 2, f: 2 });
    A.box(440, 262, 140, 26, 'nodo', { p: 2, f: 2 }); A.txt(510, 280, '≈ 50 Mbps', 't-e', { p: 2, f: 2 });
    A.txt(170, 240, 'più rame = segnale più debole', 't-a', { p: 2, f: 2 }); A.txt(170, 260, '= velocità più bassa', 't-a', { p: 2, f: 2 });
    // FTTH
    A.txt(360, 22, 'FTTH · fibra fino a casa', 't-eti', { p: 3 });
    linea(svg, 'M358 124 L505 72', FIBRA, 5, { p: 3 }); linea(svg, 'M358 152 L450 241 L620 241', FIBRA, 5, { p: 3 });
    A.pk('ft0', { p: 3, d: 600 }, null, 'goccia'); A.pk('ft1', { p: 3, r: 650, d: 500 }, null, 'goccia'); A.pk('ft2', { p: 3, r: 650, d: 700 }, null, 'goccia');
    A.box(600, 46, 110, 50, 'nodo attivo', { p: 4 }); A.txt(655, 77, '≤ 2,5 Gbps', 't-on', { p: 4 });
    A.box(440, 262, 140, 26, 'nodo attivo', { p: 4 }); A.txt(510, 280, '≤ 2,5 Gbps', 't-on', { p: 4 });
    A.txt(170, 250, 'la distanza non conta più', 't-b', { p: 4 });
  });

  /* 2.5 · celle e handover */
  costruisci('f-handover', function (svg, A) {
    function esa(cx, cy, r, cls, o) { var d = ''; for (var k = 0; k < 6; k++) { var a = Math.PI / 3 * k + Math.PI / 6; d += (k ? ' L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); } return S(svg, 'path', Object.assign({ d: d + ' Z', fill: 'var(--surface-100)', stroke: 'var(--border-strong)', 'stroke-width': 1.5 }, pa(o))); }
    function antenna(x, y, o) { var g = A.g(o); S(g, 'path', { d: 'M' + x + ' ' + (y - 9) + ' L' + (x - 6) + ' ' + (y + 7) + ' L' + (x + 6) + ' ' + (y + 7) + ' Z', fill: 'var(--brand-500)' }); return g; }
    var R = 66, big = [[64, 140], [64 + R * Math.sqrt(3), 140], [64 + 2 * R * Math.sqrt(3), 140]];
    big.forEach(function (c) { esa(c[0], c[1], R); antenna(c[0], c[1]); });
    var r = 26, dx = r * Math.sqrt(3), small = [];
    for (var row = -1; row <= 1; row++) for (var k = 0; k < 7; k++) { var x = 408 + k * dx + (row ? dx / 2 : 0); if (x < 712) small.push([x, 140 + row * 1.5 * r]); }
    small.forEach(function (c) { esa(c[0], c[1], r); antenna(c[0], c[1]); });
    A.txt(180, 40, 'CAMPAGNA · celle grandi', 't-eti'); A.txt(560, 40, 'CITTÀ · celle piccole', 't-eti');
    // strada
    A.path('M20 178 L700 178'); A.via('hv1', 'M40 178 L110 178'); A.via('hv2', 'M110 178 L180 178'); A.via('hv3', 'M180 178 L660 178');
    function auto(g) { S(g, 'rect', { x: -14, y: -9, width: 28, height: 18, rx: 4, fill: 'var(--accent-500)', stroke: 'var(--accent-ink)' }); S(g, 'circle', { cx: 0, cy: 0, r: 3, fill: 'var(--surface-000)' }); }
    var g0 = A.g({ f: 0 }); g0.setAttribute('transform', 'translate(40,178)'); auto(g0);
    var g1 = A.g({ p: 1, f: 1, rotta: '#hv1', resta: true, d: 1200 }); g1.setAttribute('class', 'pk'); g1.style.filter = 'none'; auto(g1);
    var g2 = A.g({ p: 2, f: 2, rotta: '#hv2', resta: true, d: 1200 }); g2.setAttribute('class', 'pk'); g2.style.filter = 'none'; auto(g2);
    var g3 = A.g({ p: 3, rotta: '#hv3', resta: true, d: 4000 }); g3.setAttribute('class', 'pk'); g3.style.filter = 'none'; auto(g3);
    // collegamenti
    A.path('M40 170 L' + big[0][0] + ' ' + (big[0][1] + 8), 'lin ok', { f: 0 });
    A.path('M110 170 L' + big[0][0] + ' ' + (big[0][1] + 8), 'lin err', { p: 1, f: 1, r: 1200 });
    A.txt(60, 240, 'segnale debole', 't-e', { p: 1, f: 1, r: 1200 });
    A.path('M180 170 L' + big[1][0].toFixed(0) + ' ' + (big[1][1] + 8), 'lin ok', { p: 2, f: 2, r: 1200 });
    A.txt(180, 240, 'handover: passa all’antenna vicina, la chiamata continua', 't-b', { p: 2, f: 2, r: 1200 }, 'start');
    for (var i = 0; i < 9; i++) { var xh = 420 + i * dx; if (xh > 650) break; S(svg, 'circle', Object.assign({ cx: xh, cy: 178, r: 6, fill: 'none', stroke: 'var(--accent-500)', 'stroke-width': 2 }, pa({ p: 3, f: 3, r: (xh - 180) / 480 * 4000 }))); }
    A.txt(545, 240, 'in città: handover molto frequenti', 't-a', { p: 3, f: 3, r: 2000 });
    // passo 4: utenti per antenna
    var rnd = K.rnd(7);
    small.forEach(function (c) { for (var u = 0; u < 2; u++) S(svg, 'circle', Object.assign({ cx: c[0] - 9 + rnd() * 18, cy: c[1] + 8 + rnd() * 6, r: 3, fill: 'var(--ink)' }, pa({ p: 4 }))); });
    big.forEach(function (c) { for (var u = 0; u < 3; u++) S(svg, 'circle', Object.assign({ cx: c[0] - 30 + rnd() * 60, cy: c[1] - 40 + rnd() * 25, r: 3, fill: 'var(--ink)' }, pa({ p: 4 }))); });
    A.txt(360, 250, 'ogni antenna divide la sua capacità tra pochi utenti', 't-b', { p: 4 });
    A.txt(360, 270, '(in città gli utenti sono tanti: servono tante celle piccole)', 't-m', { p: 4 });
  });

  /* 2.6 · satelliti geostazionari e in orbita bassa */
  costruisci('f-satelliti', function (svg, A) {
    var CX = 360, CY = 820;
    S(svg, 'circle', { cx: CX, cy: CY, r: 560, fill: 'var(--brand-100)', stroke: 'var(--brand-500)', 'stroke-width': 2 });
    S(svg, 'circle', { cx: CX, cy: CY, r: 640, fill: 'none', stroke: 'var(--border-strong)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
    function arc(th) { th = th * Math.PI / 180; return [CX + 640 * Math.sin(th), CY - 640 * Math.cos(th)]; }
    function sat(g, x, y, s) { s = s || 1; S(g, 'rect', { x: x - 6 * s, y: y - 5 * s, width: 12 * s, height: 10 * s, fill: 'var(--ink-soft)' }); S(g, 'rect', { x: x - 20 * s, y: y - 3 * s, width: 12 * s, height: 6 * s, fill: 'var(--brand-500)' }); S(g, 'rect', { x: x + 8 * s, y: y - 3 * s, width: 12 * s, height: 6 * s, fill: 'var(--brand-500)' }); }
    var H = [200, 284], T = [520, 284], G = [360, 46], L0 = arc(0);
    // casa e stazione
    A.disp('casa', H[0], H[1] - 14, { s: .6 }); A.txt(H[0] - 26, H[1] + 2, 'casa', 't', {}, 'end');
    A.disp('parabola', T[0], T[1] - 16, { s: .7 }); A.txt(T[0] + 22, T[1] + 2, 'stazione a terra', 't', {}, 'start');
    sat(A.g({}), G[0], G[1], 1.3); A.txt(G[0] + 34, G[1] + 5, 'geostazionario · 36.000 km', 't-s', {}, 'start');
    var gL = A.g({ f: 2 }); [-14, -7, 0, 7, 14].forEach(function (t) { var p = arc(t); sat(gL, p[0], p[1], 0.7); });
    A.txt(arc(16)[0] + 10, arc(16)[1] + 5, 'orbita bassa · 550 km', 't-s', { f: 3 }, 'start');
    A.txt(14, 20, 'distanze non in scala', 't-m', {}, 'start');
    A.box(590, 8, 120, 56, 'nodo'); A.txt(650, 28, 'RITARDO', 't-eti');
    A.txt(650, 52, '0 ms', 't-mono', { f: 0 });
    // 1: via geostazionario
    var dg = 'M' + H + ' L' + G + ' L' + T + ' L' + G + ' L' + H;
    A.path(dg, 'lin att', { p: 1, f: 1 });
    A.via('sg', dg); A.pk('sg', { p: 1, f: 1, resta: true, d: 4000 }, null, 'goccia');
    A.txt(650, 52, '≈ 600 ms', 't-e', { p: 1, f: 1, r: 4000 }); A.txt(40, 120, '4 tratti da 36.000 km', 't-a', { p: 1, f: 1, r: 1000 }, 'start'); A.txt(40, 140, '≈ 144.000 km in tutto', 't-a', { p: 1, f: 1, r: 1000 }, 'start');
    // 2: via orbita bassa
    var dl = 'M' + H + ' L' + L0 + ' L' + T + ' L' + L0 + ' L' + H;
    A.path(dl, 'lin ok', { p: 2, f: 2 });
    A.via('sl', dl); A.pk('sl', { p: 2, f: 2, resta: true, d: 1500 }, null, 'goccia');
    A.txt(650, 52, '≈ 30 ms', 't-b', { p: 2, r: 1500 }); A.txt(40, 120, 'percorso brevissimo', 't-b', { p: 2, f: 2, r: 500 }, 'start');
    // 3: i satelliti passano, il collegamento cambia
    function arcoD(a, b) { var d = ''; for (var t = a; t <= b; t += 1) { var p = arc(t); d += (t > a ? ' L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } return d; }
    A.via('m1', arcoD(-15, 10)); A.via('m2', arcoD(-35, -15));
    var s1 = A.g({ p: 3, f: 3, rotta: '#m1', resta: true, d: 2500 }); s1.setAttribute('class', 'pk'); s1.style.filter = 'none'; sat(s1, 0, 0, 0.8);
    var s2 = A.g({ p: 3, f: 3, rotta: '#m2', resta: true, d: 2500 }); s2.setAttribute('class', 'pk'); s2.style.filter = 'none'; sat(s2, 0, 0, 0.8);
    A.path('M' + H + ' L' + arc(-15), 'lin ok', { p: 3, f: 3, r: 2500 });
    A.txt(40, 120, 'il satellite se ne va:', 't-a', { p: 3, f: 3, r: 1200 }, 'start'); A.txt(40, 140, 'il collegamento passa al successivo', 't-a', { p: 3, f: 3, r: 1200 }, 'start');
    // 4: la costellazione
    [600, 640, 680].forEach(function (rr, j) { for (var t = -40; t <= 40; t += 3.2) { var th = (t + j * 1.1) * Math.PI / 180; S(svg, 'circle', Object.assign({ cx: CX + rr * Math.sin(th), cy: CY - rr * Math.cos(th), r: 2.6, fill: 'var(--brand-600)' }, pa({ p: 4, r: j * 300 }))); } });
    A.txt(40, 120, 'servono migliaia di satelliti', 't-b', { p: 4, r: 900 }, 'start'); A.txt(40, 140, 'per coprire tutta la Terra', 't-b', { p: 4, r: 900 }, 'start');
  });

  /* 2.7 · cavi sottomarini */
  costruisci('f-cavi', function (svg, A) {
    A.box(150, 30, 420, 250, 'fondo'); A.txt(360, 52, 'OCEANO ATLANTICO', 't-eti');
    S(svg, 'path', { d: 'M0 20 L170 30 L150 120 L175 200 L140 290 L0 290 Z', fill: 'var(--surface-200)', stroke: 'var(--border-strong)' });
    S(svg, 'path', { d: 'M720 20 L545 40 L570 110 L540 190 L575 290 L720 290 Z', fill: 'var(--surface-200)', stroke: 'var(--border-strong)' });
    A.txt(60, 40, 'AMERICA', 't-eti'); A.txt(660, 40, 'EUROPA', 't-eti');
    A.disp('server', 75, 146, { nome: 'server', sotto: 'New York' }); A.disp('computer', 650, 216, { nome: 'computer', sotto: 'Roma' });
    var cavi = { A: 'M160 95 C 280 70, 440 70, 555 95', B: 'M165 160 C 280 140, 440 140, 562 160', C: 'M160 230 C 280 250, 440 250, 560 230' };
    Object.keys(cavi).forEach(function (k) { linea(svg, cavi[k], FIBRA, 4, {}); });
    A.txt(360, 92, 'cavo A', 't-s'); A.txt(360, 158, 'cavo B', 't-s'); A.txt(360, 262, 'cavo C', 't-s');
    A.path('M650 188 L555 95', 'lin'); A.path('M650 188 L562 160', 'lin'); A.path('M102 140 L160 95', 'lin'); A.path('M102 150 L165 160', 'lin');
    A.via('ca1', 'M650 188 L555 95');
    A.via('ca2', 'M555 95 C 440 70, 280 70, 160 95'); A.via('ca3', 'M160 95 L102 140');
    A.via('cb1', 'M650 188 L562 160'); A.via('cb2', 'M562 160 C 440 140, 280 140, 165 160'); A.via('cb3', 'M165 160 L102 150');
    A.pk('ca1', { p: 1, f: 1, resta: true, d: 1000 }, null, 'goccia');
    A.pk('ca2', { p: 2, d: 1800 }, null, 'goccia'); A.pk('ca3', { p: 2, f: 2, resta: true, r: 1850, d: 500 }, null, 'goccia');
    S(svg, 'rect', Object.assign({ x: 38, y: 112, width: 74, height: 102, rx: 4, 'class': 'anello' }, pa({ p: 2, f: 2, r: 2400 })));
    A.txt(360, 120, 'in fibra, sotto il mare: circa 6.000 km', 't-a', { p: 2, f: 2, r: 400 });
    // 3: ancora sul cavo A
    croce(A, 360, 76, { p: 3 }); linea(svg, cavi.A, 'var(--errore-ink)', 4, { p: 3 }).setAttribute('stroke-dasharray', '6 6');
    A.txt(360, 120, 'un’ancora danneggia il cavo A', 't-e', { p: 3, f: 3 });
    // 4: deviazione sul cavo B
    A.pk('cb1', { p: 4, d: 900 }, null, 'goccia'); A.pk('cb2', { p: 4, r: 950, d: 1800 }, null, 'goccia'); A.pk('cb3', { p: 4, resta: true, r: 2800, d: 400 }, null, 'goccia');
    S(svg, 'rect', Object.assign({ x: 38, y: 112, width: 74, height: 102, rx: 4, 'class': 'anello' }, pa({ p: 4, r: 3250 })));
    A.txt(360, 195, 'deviato sul cavo B: arriva lo stesso,', 't-b', { p: 4, r: 1000 }); A.txt(360, 213, 'ma con più traffico è un po’ più lento', 't-b', { p: 4, r: 1000 });
  });

  /* Widget · quanto sei lontano dall'armadio? */
  W.registra('distanza', function (el) {
    var b = W.base(el, 'Prova tu · quanto sei lontano dall’armadio?', 'FTTC e FTTH');
    var dist = 300, tipo = 'fttc';
    b.ctrl.appendChild(W.scelta([['fttc', 'FTTC (rame dall’armadio)'], ['ftth', 'FTTH (fibra fino a casa)']], tipo, function (v) { tipo = v; disegna(); }));
    b.ctrl.appendChild(W.cursore('Distanza casa–armadio', 50, 1500, dist, 50, function (v) { dist = v; disegna(); }, function (v) { return v + ' m'; }));
    var vel = W.dato('Velocità massima', ''); b.ctrl.appendChild(vel);
    var svg = W.s('svg', { viewBox: '0 0 720 220', role: 'img', 'aria-label': 'Grafico della velocità in funzione della distanza dall’armadio' }); el.appendChild(svg);
    b.chiudi();
    function fttc(d) { return Math.max(15, Math.min(200, 200 * Math.exp(-(d - 150) / 650))); }
    function y(v) { return 190 - 160 * Math.log10(v / 10) / Math.log10(2500 / 10); }
    function x(d) { return 70 + (d - 50) / 1450 * 620; }
    function disegna() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      S(svg, 'path', { d: 'M70 20 L70 190 L690 190', 'class': 'lin' });
      [[10, '10'], [100, '100'], [1000, '1000']].forEach(function (t) { S(svg, 'text', { x: 62, y: y(t[0]) + 4, 'text-anchor': 'end', 'class': 't-s' }, t[1]); });
      S(svg, 'text', { x: 14, y: 14, 'class': 't-s' }, 'Mbps');
      [0, 500, 1000, 1500].forEach(function (d) { var xx = x(Math.max(50, d)); S(svg, 'text', { x: xx, y: 208, 'text-anchor': 'middle', 'class': 't-s' }, d + ' m'); });
      var p = ''; for (var d = 50; d <= 1500; d += 25) p += (d > 50 ? ' L' : 'M') + x(d).toFixed(1) + ' ' + y(fttc(d)).toFixed(1);
      S(svg, 'path', { d: p, fill: 'none', stroke: RAME, 'stroke-width': tipo === 'fttc' ? 4 : 2, opacity: tipo === 'fttc' ? 1 : .4 });
      S(svg, 'path', { d: 'M70 ' + y(2500) + ' L690 ' + y(2500), fill: 'none', stroke: FIBRA, 'stroke-width': tipo === 'ftth' ? 4 : 2, opacity: tipo === 'ftth' ? 1 : .4 });
      S(svg, 'text', { x: 686, y: y(2500) + 18, 'text-anchor': 'end', 'class': 't-a' }, 'FTTH');
      S(svg, 'text', { x: 686, y: y(fttc(1500)) - 10, 'text-anchor': 'end', 'class': 't-s' }, 'FTTC');
      var v = tipo === 'fttc' ? fttc(dist) : 2500;
      S(svg, 'circle', { cx: x(dist), cy: y(v), r: 7, fill: 'var(--brand-500)', stroke: 'var(--surface-000)', 'stroke-width': 2 });
      vel.v.textContent = tipo === 'fttc' ? '≈ ' + Math.round(v / 5) * 5 + ' Mbps' : 'fino a 2,5 Gbps';
      b.dica(tipo === 'fttc' ? (dist <= 300 ? 'Casa vicina all’armadio: il tratto di rame è corto, la velocità è quasi la massima.' : 'Più rame c’è, più il segnale si indebolisce: la velocità scende.') : 'In FTTH non c’è rame: la velocità non dipende dalla distanza.', tipo === 'fttc' && dist > 300 ? 'att' : 'ok');
    }
    disegna();
  });
})();
