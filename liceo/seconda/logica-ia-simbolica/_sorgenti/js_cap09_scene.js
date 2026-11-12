/* Capitolo 9 · DLV: costruire una base di conoscenza — animazioni a passi e schemi dei mondi possibili */

  var BIANCO9 = 'fill:var(--surface-000)';
  function riga9(A, x, y, t, o, dim, par) { var e = A.txt(x, y, t, 't-mono', o, 'start', par); e.style.fontSize = (dim || 13) + 'px'; return e; }
  function luce9(A, x, y, w, h, tono, o) {
    var b = A.box(x, y, w, h, 'nodo', o);
    b.setAttribute('style', tono === 'att' ? 'fill:var(--accent-500);fill-opacity:.15;stroke:var(--accent-500);stroke-width:2.5' : 'fill:var(--brand-500);fill-opacity:.12;stroke:var(--brand-600);stroke-width:3');
    return b;
  }

  /* ===================== 9.3 · DLV al lavoro ===================== */
  costruisci('f-dlv', function (svg, A) {
    A.box(14, 14, 350, 296, 'fondo'); A.txt(28, 36, 'PROGRAMMA', 't-eti', {}, 'start');
    A.box(378, 14, 328, 296, 'fondo'); A.txt(392, 36, 'ANSWER SET', 't-eti', {}, 'start');
    var P = ['ha_pelo(leone).', 'allatta(delfino).', 'ha_piume(aquila).', 'mangia(leone, gazzella).', 'ha_pelo(gazzella).',
      'mammifero(X) :- ha_pelo(X).', 'mammifero(X) :- allatta(X).', 'uccello(X) :- ha_piume(X).', 'animale(X) :- mammifero(X).', 'carnivoro(X) :- mangia(X, Y), animale(Y).'];
    P.forEach(function (t, i) { riga9(A, 30, 62 + i * 24 + (i >= 5 ? 8 : 0), t); });
    function regola(i, o) { luce9(A, 24, 46 + i * 24 + 8, 332, 22, 'att', o); }
    [5, 6, 7].forEach(function (i) { regola(i, { p: 1, f: 1 }); });
    regola(8, { p: 2, f: 2 }); regola(9, { p: 3, f: 3 });
    // l’answer set: fatti in grigio, poi i ricavati in verde acqua, su due colonne
    var AS = [[0, 'ha_pelo(leone)'], [0, 'allatta(delfino)'], [0, 'ha_piume(aquila)'], [0, 'mangia(leone, gazzella)'], [0, 'ha_pelo(gazzella)'],
      [1, 'mammifero(leone)'], [1, 'mammifero(gazzella)'], [1, 'mammifero(delfino)'], [1, 'uccello(aquila)'],
      [2, 'animale(leone)'], [2, 'animale(gazzella)'], [2, 'animale(delfino)'], [3, 'carnivoro(leone)']];
    AS.forEach(function (a, i) {
      var x = 390 + (i % 2) * 148, y = 62 + Math.floor(i / 2) * 26;
      var e = riga9(A, x, y, a[1], a[0] ? { p: a[0] } : {}, 12);
      e.setAttribute('style', 'font-size:11.5px;fill:' + (a[0] ? 'var(--brand-ink)' : 'var(--ink-muted)') + (a[0] ? ';font-weight:700' : ''));
    });
    luce9(A, 384, 44, 316, 194, 'ok', { p: 4 });
    [['giro 1', { f: 1 }], ['giro 2', { p: 2, f: 2 }], ['giro 3', { p: 3, f: 3 }], ['giro 4: niente di nuovo', { p: 4 }]].forEach(function (g) { A.txt(700, 36, g[0], 't-a', g[1], 'end'); });
    pillola(A, 542, 276, 'DLV si ferma e stampa l’answer set', 'ok', { p: 4 }, 280);
  });

  /* ===================== 9.4 · la catena alimentare ===================== */
  costruisci('f-catena', function (svg, A) {
    frecce(svg, 'ca');
    A.box(14, 14, 380, 296, 'fondo'); A.txt(28, 36, 'PROGRAMMA', 't-eti', {}, 'start');
    ['mangia(aquila, serpente).', 'mangia(serpente, topo).', 'mangia(topo, grano).'].forEach(function (t, i) { riga9(A, 30, 66 + i * 26, t); });
    riga9(A, 30, 166, '1  sopra(X, Y) :- mangia(X, Y).');
    riga9(A, 30, 196, '2  sopra(X, Z) :- sopra(X, Y),');
    riga9(A, 30, 218, '                 sopra(Y, Z).');
    luce9(A, 24, 150, 360, 24, 'att', { p: 1, f: 1 }); luce9(A, 24, 180, 360, 46, 'att', { p: 2, f: 3 });
    var N = ['aquila', 'serpente', 'topo', 'grano'], Y = [50, 120, 190, 260];
    N.forEach(function (n, i) { A.box(450, Y[i], 120, 40, 'nodo').setAttribute('style', BIANCO9); A.txt(510, Y[i] + 26, n, 't'); });
    function arco(a, b, passo) {
      var y1 = Y[a] + 20, y2 = Y[b] + 20, cx = 580 + 36 * (b - a), d = 'M570 ' + y1 + ' C' + cx + ' ' + y1 + ' ' + cx + ' ' + y2 + ' 574 ' + y2;
      var p1 = A.path(d, 'lin att', { p: passo, f: passo }); p1.setAttribute('marker-end', 'url(#ca-att)');
      var p2 = A.path(d, 'lin', { p: passo + 1 }); p2.setAttribute('marker-end', 'url(#ca-n)');
    }
    arco(0, 1, 1); arco(1, 2, 1); arco(2, 3, 1);
    arco(0, 2, 2); arco(1, 3, 2);
    arco(0, 3, 3);
    [['answer set: solo i fatti', { f: 0 }, 't-m'], ['giro 1: +3 fatti', { p: 1, f: 1 }, 't-a'], ['giro 2: +2 fatti', { p: 2, f: 2 }, 't-a'], ['giro 3: +1 fatto', { p: 3, f: 3 }, 't-a']].forEach(function (c) { A.txt(30, 286, c[0], c[2], c[1], 'start'); });
    pillola(A, 150, 286, 'giro 4: nessun fatto nuovo, fine', 'ok', { p: 4 }, 250);
  });

  /* ===================== 9.6 · un mondo per ogni scelta / il vincolo che scarta ===================== */
  function sole(svg, x, y) {
    S(svg, 'circle', { cx: x, cy: y, r: 6, fill: 'var(--accent-500)' });
    [0, 45, 90, 135, 180, 225, 270, 315].forEach(function (a) { var r = a * Math.PI / 180; S(svg, 'path', { d: 'M' + (x + 8 * Math.cos(r)) + ' ' + (y + 8 * Math.sin(r)) + ' L' + (x + 11 * Math.cos(r)) + ' ' + (y + 11 * Math.sin(r)), stroke: 'var(--accent-500)', 'stroke-width': 2 }); });
  }
  function luna(svg, x, y) { S(svg, 'path', { d: 'M' + (x + 3) + ' ' + (y - 9) + ' A9 9 0 1 0 ' + (x + 7) + ' ' + (y + 6) + ' A7 7 0 1 1 ' + (x + 3) + ' ' + (y - 9) + ' Z', fill: 'var(--ink-muted)' }); }
  function mondi(svg, A, vincolo) {
    var U = ['aquila', 'canarino', 'pinguino'];
    var t = A.txt(360, 26, vincolo ? ':- notturno(X), canta_di_giorno(X).' : 'diurno(X) v notturno(X) :- uccello(X).', 't-mono'); t.style.fontSize = '15px';
    if (vincolo) A.txt(360, 46, 'il vincolo scarta i mondi in cui il canarino è notturno', 't-e');
    else A.txt(360, 46, 'tre uccelli, due scelte ciascuno: 2 × 2 × 2 = 8 mondi possibili', 't-m');
    for (var k = 0; k < 8; k++) {
      var x = 22 + (k % 4) * 172, y = 66 + Math.floor(k / 4) * 112;
      var bit = [(k >> 2) & 1, (k >> 1) & 1, k & 1];   // 0 = diurno (sole), 1 = notturno (luna)
      var scartato = vincolo && bit[1] === 1;
      var b = A.box(x, y, 160, 100, 'nodo');
      b.setAttribute('style', !vincolo ? BIANCO9 : (scartato ? 'fill:var(--errore-bg);stroke:var(--errore-ink);stroke-width:2' : 'fill:var(--brand-100);stroke:var(--brand-600);stroke-width:2'));
      A.txt(x + 12, y + 20, String(k + 1), 't-eti', {}, 'start');
      U.forEach(function (u, i) {
        var yy = y + 38 + i * 24;
        A.txt(x + 34, yy + 5, u, 't-n', {}, 'start').style.fontSize = '13px';
        if (bit[i]) luna(svg, x + 136, yy); else sole(svg, x + 136, yy);
      });
      if (scartato) A.path('M' + (x + 6) + ' ' + (y + 6) + ' L' + (x + 154) + ' ' + (y + 94) + ' M' + (x + 154) + ' ' + (y + 6) + ' L' + (x + 6) + ' ' + (y + 94), 'lin err').style.strokeDasharray = 'none';
    }
  }
  costruisci('s-mondi', function (svg, A) { mondi(svg, A, false); });
  costruisci('s-vincolo', function (svg, A) { mondi(svg, A, true); });
