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
    riga9(A, 30, 166, '1  dipende_da(X, Y) :- mangia(X, Y).');
    riga9(A, 30, 196, '2  dipende_da(X, Z) :- dipende_da(X, Y),');
    riga9(A, 210, 218, 'dipende_da(Y, Z).');   // nell'svg gli spazi iniziali si perdono: si sposta la x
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

  /* ===================== 9.4 · che proprietà ha? (era nel cap. 5 fino al 25/11/2026) ===================== */
  var NOMI = ['Anna', 'Bea', 'Carla', 'Dario'];
  var REL = {
    segue: { nome: 'segue su Instagram', archi: [[0, 1], [1, 2], [2, 0], [3, 0], [0, 3]] },
    classe: { nome: 'è nella stessa classe di', archi: [[0, 0], [1, 1], [2, 2], [3, 3], [0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1]] },
    alto: { nome: 'è più alto di', archi: [[3, 0], [3, 1], [3, 2], [0, 1], [0, 2], [1, 2]] },
    genitore: { nome: 'è genitore di', archi: [[0, 1], [3, 1], [1, 2]] }
  };
  function proprieta(archi) {
    var has = {}; archi.forEach(function (a) { has[a[0] + '-' + a[1]] = true; });
    var out = {};
    var nr = [0, 1, 2, 3].filter(function (x) { return !has[x + '-' + x]; });
    out.riflessiva = nr.length ? { ok: false, perche: 'manca la freccia da ' + NOMI[nr[0]] + ' a ' + (nr[0] === 3 ? 'sé stesso' : 'sé stessa'), archi: [] } : { ok: true, perche: 'ognuno è in relazione con sé stesso', archi: [] };
    var ns = archi.filter(function (a) { return !has[a[1] + '-' + a[0]]; });
    out.simmetrica = ns.length ? { ok: false, perche: NOMI[ns[0][0]] + ' → ' + NOMI[ns[0][1]] + ', ma non ' + NOMI[ns[0][1]] + ' → ' + NOMI[ns[0][0]], archi: [ns[0]] } : { ok: true, perche: 'ogni freccia ha quella di ritorno', archi: [] };
    var nt = null;
    archi.forEach(function (a) { archi.forEach(function (b) { if (!nt && a[1] === b[0] && a[0] !== b[1] && a[0] !== a[1] && b[0] !== b[1] && !has[a[0] + '-' + b[1]]) nt = [a, b]; }); });
    out.transitiva = nt ? { ok: false, perche: NOMI[nt[0][0]] + ' → ' + NOMI[nt[0][1]] + ' e ' + NOMI[nt[1][0]] + ' → ' + NOMI[nt[1][1]] + ', ma non ' + NOMI[nt[0][0]] + ' → ' + NOMI[nt[1][1]], archi: nt } : { ok: true, perche: 'ogni catena di due frecce ha la scorciatoia', archi: [] };
    return out;
  }
  W.registra('relazioni', function (el) {
    var b = W.base(el, 'Prova tu · che proprietà ha?');
    var rel = 'segue', vista = 'transitiva';
    var menu = W.scelta(Object.keys(REL).map(function (k) { return [k, REL[k].nome]; }), rel, function (k) { rel = k; disegna(); });
    var spie = W.h('div', { 'class': 'rel-spie' });
    var svg = W.s('svg', { viewBox: '0 0 560 380', 'class': 'rel-svg', role: 'img' });
    b.ctrl.className = 'wid-rel';
    b.ctrl.appendChild(menu); b.ctrl.appendChild(W.h('div', { 'class': 'rel-corpo' }, [svg, spie]));
    b.chiudi();
    var POS = [[130, 110], [430, 110], [430, 300], [130, 300]];
    function disegna() {
      var R = REL[rel], P = proprieta(R.archi);
      svg.innerHTML = '';
      svg.setAttribute('aria-label', 'Relazione «' + R.nome + '» tra Anna, Bea, Carla e Dario');
      var d = S(svg, 'defs', {});
      [['n', 'var(--ink-muted)'], ['a', 'var(--accent-500)']].forEach(function (c) {
        var m = S(d, 'marker', { id: 'rel-' + c[0], viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 10, markerHeight: 10, markerUnits: 'userSpaceOnUse', orient: 'auto' });
        S(m, 'path', { d: 'M0 0 L10 5 L0 10 z', fill: c[1] });
      });
      var ev = {}; (P[vista].archi || []).forEach(function (a) { ev[a[0] + '-' + a[1]] = true; });
      var has = {}; R.archi.forEach(function (a) { has[a[0] + '-' + a[1]] = true; });
      R.archi.forEach(function (a) {
        var on = ev[a[0] + '-' + a[1]], col = on ? 'var(--accent-500)' : 'var(--ink-muted)', mk = 'url(#rel-' + (on ? 'a' : 'n') + ')';
        var p1 = POS[a[0]], p2 = POS[a[1]];
        if (a[0] === a[1]) {
          S(svg, 'path', { d: 'M' + (p1[0] - 14) + ' ' + (p1[1] - 52) + ' c-36 -46 64 -46 28 0', fill: 'none', stroke: col, 'stroke-width': on ? 3 : 2, 'marker-end': mk });
          return;
        }
        var dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, t0 = Math.abs(uy) > .5 ? 64 : 50;
        var off = has[a[1] + '-' + a[0]] ? 7 : 0, nx = -uy * off, ny = ux * off;
        S(svg, 'path', { d: 'M' + (p1[0] + ux * t0 + nx) + ' ' + (p1[1] + uy * t0 + ny) + ' L' + (p2[0] - ux * t0 + nx) + ' ' + (p2[1] - uy * t0 + ny), stroke: col, 'stroke-width': on ? 3.5 : 2, 'marker-end': mk });
      });
      NOMI.forEach(function (n_, i) {
        var g = S(svg, 'g', { transform: 'translate(' + POS[i][0] + ' ' + (POS[i][1] + 34) + ') scale(.62) translate(' + (-POS[i][0]) + ' ' + (-POS[i][1] - 34) + ')' });
        persona(g, POS[i][0], POS[i][1] + 34, { capelli: i === 3 ? 'corti' : 'coda', maglia: ['var(--brand-600)', 'var(--accent-500)', 'var(--brand-500)', 'var(--ink-muted)'][i] });
        S(svg, 'text', { x: POS[i][0], y: POS[i][1] + 58, 'text-anchor': 'middle', 'class': 't' }, n_);
      });
      spie.innerHTML = '';
      ['riflessiva', 'simmetrica', 'transitiva'].forEach(function (k) {
        var s = W.h('button', { type: 'button', 'class': 'rel-spia ' + (P[k].ok ? 'ok' : 'no') + (k === vista ? ' scelta' : ''), 'aria-pressed': String(k === vista) },
          [W.h('span', { 'class': 'rel-luce' }), W.h('b', { testo: k }), W.h('span', { 'class': 'rel-perche', testo: (P[k].ok ? 'sì: ' : 'no: ') + P[k].perche })]);
        s.onclick = function () { vista = k; disegna(); };
        spie.appendChild(s);
      });
      b.dica('«' + R.nome + '»: ' + ['riflessiva', 'simmetrica', 'transitiva'].map(function (k) { return (P[k].ok ? '' : 'non ') + k; }).join(', ') + '. Tocca una spia per vedere le frecce che lo dimostrano.');
    }
    disegna();
  });
