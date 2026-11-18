/* Capitolo 4 · Implicazione e ragionamenti — schemi, animazioni a passi e widget */

  /* ===================== 4.1 · Roma e l’Italia ===================== */
  costruisci('s-roma', function (svg, A) {
    // cartina: Italy location map (Wikimedia Commons, NordNordWest), limiti 47,4–35,3 N e 6,2–19,0 E
    var X0 = 20, Y0 = 14, LW = 220, LH = LW * 1294.52 / 1030.462;
    A.img('https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Italy_location_map.svg/500px-Italy_location_map.svg.png', X0, Y0, LW, LH);
    S(svg, 'rect', { x: X0, y: Y0, width: LW, height: LH, fill: 'none', stroke: 'var(--border-strong)', 'stroke-width': 1 });
    function punto(lat, lon) { return [X0 + (lon - 6.2) / 12.8 * LW, Y0 + (47.4 - lat) / 12.1 * LH]; }
    var roma = punto(41.9, 12.5), mi = punto(45.46, 9.19);
    S(svg, 'circle', { cx: roma[0], cy: roma[1], r: 7, fill: 'var(--brand-600)', stroke: '#fff', 'stroke-width': 2 });
    A.txt(roma[0] + 12, roma[1] + 5, 'Roma', 't-b', {}, 'start');
    S(svg, 'circle', { cx: mi[0], cy: mi[1], r: 5, fill: 'var(--ink-muted)', stroke: '#fff', 'stroke-width': 2 });
    A.txt(mi[0] + 10, mi[1] - 6, 'Milano', 't', {}, 'start');
    A.txt(X0 + LW / 2, Y0 + LH + 16, 'cartina: Wikimedia Commons', 't-s');
    // le due frasi
    function scheda(y, parti, sotto, tono) {
      var b = A.box(268, y, 432, 92, tono === 'ok' ? 'nodo evid' : 'nodo'); if (tono === 'att') b.setAttribute('style', 'fill:var(--accent-100);stroke:var(--accent-500)');
      riga(svg, 286, y + 34, parti).style.fontSize = '16px';
      righe(A, 286, y + 60, sotto, 52, 't-m');
    }
    scheda(24, [['Essere a Roma è ', ''], ['sufficiente', 'b'], [' per essere in Italia', '']], 'se sei a Roma, sei per forza in Italia', 'ok');
    scheda(132, [['Essere in Italia è ', ''], ['necessario', 'a'], [' per essere a Roma', '']], 'non puoi essere a Roma senza essere in Italia, ma puoi essere in Italia senza essere a Roma: a Milano', 'att');
    var F = frase(svg, 484, 272, [['Roma', 'b'], [' → ', 'm'], ['Italia', 'a']], {}, 30);
    A.txt(F.pezzi[0].c, 300, 'sufficiente', 't-b'); A.txt(F.pezzi[2].c, 300, 'necessaria', 't-a');
  });

  /* ===================== 4.2 · il quadrato delle quattro frasi ===================== */
  costruisci('s-quadrato', function (svg, A) {
    function scheda(x, y, nome, formula, frase_, vera, perche) {
      A.box(x, y, 330, 104, vera ? 'nodo evid' : 'nodo guasto');
      A.txt(x + 16, y + 24, nome, 't-eti', {}, 'start');
      var f = A.txt(x + 314, y + 24, formula, 't-mono', {}, 'end'); f.style.fontSize = '15px';
      righe(A, x + 16, y + 52, frase_, 44, 't-n');
      pillola(A, x + 274, y + 84, vera ? 'vera' : 'falsa', vera ? 'ok' : 'no', {}, 64);
      if (perche) A.txt(x + 236, y + 89, perche, 't-e', {}, 'end');
    }
    scheda(20, 16, 'ORIGINALE', 'p → q', '«Se un animale è un gatto, allora ha quattro zampe»', true);
    scheda(370, 16, 'INVERSA', 'q → p', '«Se ha quattro zampe, è un gatto»', false, 'un cane');
    scheda(20, 140, 'CONTRARIA', '¬p → ¬q', '«Se non è un gatto, non ha quattro zampe»', false, 'un cane');
    scheda(370, 140, 'CONTRONOMINALE', '¬q → ¬p', '«Se non ha quattro zampe, non è un gatto»', true);
    // originale ≡ contronominale
    var d = A.path('M300 122 L390 138', 'lin ok'); d.style.strokeDasharray = '5 4';
    var e = A.box(330, 114, 30, 30, 'nodo evid'); e.setAttribute('rx', 15);
    A.txt(345, 135, '≡', 't-b').style.fontSize = '20px';
    // la tavola con tutte e quattro le frasi: in verde le due colonne uguali, in rosso le celle in cui inversa e contraria cambiano
    var R = [['F', 'F', 'V', 'V', 'V', 'V'], ['F', 'V', 'V', 'F', 'F', 'V'], ['V', 'F', 'F', 'V', 'V', 'F'], ['V', 'V', 'V', 'V', 'V', 'V']];
    var L = [50, 50, 120, 120, 130, 130];
    var T = tavola(svg, A, 60, 282, L, ['p', 'q', 'p → q', 'q → p', '¬p → ¬q', '¬q → ¬p'], R, { alt: 26, finale: [2, 5], cella: function () { return null; } });
    ['originale', 'inversa', 'contraria', 'contronominale'].forEach(function (n, k) { A.txt(T.X[k + 2] + L[k + 2] / 2, 274, n, k === 0 || k === 3 ? 't-b' : 't-e'); });
    R.forEach(function (r, i) {
      r.forEach(function (v, c) {
        if ((c === 3 || c === 4) && v !== r[2]) { var b = A.box(T.X[c] + 2, T.riga(i) + 2, L[c] - 4, T.h - 4, 'fondo'); b.setAttribute('style', 'fill:var(--errore-bg);stroke:var(--errore-ink);stroke-width:1.5'); }
        vf(A, T.X[c] + L[c] / 2, T.riga(i) + 18, v, {});
      });
    });
    A.txt(360, 440, 'originale e contronominale: stessa colonna, sono equivalenti', 't-b');
    A.txt(360, 462, 'inversa e contraria: la colonna cambia in due righe, non dicono la stessa cosa', 't-e');
  });

  /* ===================== 4.4 · quale regola? / 4.5 · valido o fallacia? ===================== */
  widgetCarte('regole', '', [['modus ponens', 'Modus ponens'], ['modus tollens', 'Modus tollens'], ['sillogismo ipotetico', 'Sillogismo ipotetico'],
    ['sillogismo disgiuntivo', 'Sillogismo disgiuntivo'], ['eliminazione della congiunzione', 'Eliminazione della ∧']], null);
  widgetCarte('fallacie', '', [['valido', 'Valido'], ['fallacia', 'Fallacia']], null);

  /* ===================== 4.5 · l’indagine del detective ===================== */
  costruisci('f-detective', function (svg, A) {
    frecce(svg, 'dt');
    A.box(14, 14, 330, 318, 'fondo'); A.txt(30, 38, 'INDIZI (PREMESSE)', 't-eti', {}, 'start');
    A.box(376, 14, 330, 318, 'fondo'); A.txt(392, 38, 'DERIVAZIONE', 't-eti', {}, 'start');
    function scheda(x, y, num, formula, testo, o) {
      var g = A.g(o);
      var b = A.box(x, y, 298, 60, 'nodo', {}, g); b.style.fill = 'var(--surface-000)';
      var f = A.txt(x + 14, y + 24, num + '.  ' + formula, 't-mono', {}, 'start', g); f.style.fontSize = '15px';
      A.txt(x + 14, y + 46, testo, 't-m', {}, 'start', g);
      return g;
    }
    // evidenza sopra la scheda: bordo spesso e velo colorato
    function luce(x, y, cls, o) { var b = A.box(x, y, 298, 60, 'nodo', o); b.setAttribute('style', cls === 'att' ? 'fill:var(--accent-500);fill-opacity:.14;stroke:var(--accent-500);stroke-width:3' : 'fill:var(--brand-500);fill-opacity:.14;stroke:var(--brand-600);stroke-width:3'); }
    var I = [[54, '1', 'porta ∨ finestra', 'entrato dalla porta o dalla finestra'], [124, '2', 'porta → serratura rotta', 'se dalla porta, serratura rotta'],
      [194, '3', '¬ serratura rotta', 'la serratura è intatta'], [264, '4', 'finestra → impronte', 'se dalla finestra, impronte in giardino']];
    var D = [[54, '5', '¬ porta', 'modus tollens (2, 3)'], [124, '6', 'finestra', 'sillogismo disgiuntivo (1, 5)'], [194, '7', 'impronte in giardino', 'modus ponens (4, 6)']];
    // evidenze ambra degli indizi usati a ogni passo (sotto le schede)
    var uso = { 1: [[I, 1], [I, 2]], 2: [[I, 0], [D, 0]], 3: [[I, 3], [D, 1]] };
    I.forEach(function (k) { scheda(30, k[0], k[1], k[2], k[3]); });
    D.forEach(function (k, i) { scheda(392, k[0], k[1], k[2], k[3], { p: i + 1 }); });
    Object.keys(uso).forEach(function (s) { uso[s].forEach(function (u) { luce(u[0] === I ? 30 : 392, u[0][u[1]][0], 'att', { p: +s, f: +s }); }); });
    luce(392, 194, 'ok', { p: 4 });
    // frecce dagli indizi usati alla scheda nuova
    [[1, 'M330 154 C360 154 362 84 390 84'], [1, 'M330 224 C362 224 360 92 390 92'], [2, 'M330 84 C360 84 362 150 390 150'], [2, 'M540 114 V120'],
     [3, 'M330 294 C362 294 360 222 390 222'], [3, 'M540 184 V190']].forEach(function (f) {
      var p = A.path(f[1], 'lin att', { p: f[0], f: f[0] }); p.setAttribute('marker-end', 'url(#dt-att)');
    });
    A.box(392, 272, 298, 46, 'nodo evid', { p: 4 });
    A.txt(541, 300, 'Cercate in giardino!', 't-b', { p: 4 });
  });

  /* ===================== 4.6 · i fagioli di Peirce ===================== */
  // sacco di tela aperto, con i fagioli bianchi che si vedono dalla bocca; (x, y) = centro del fondo, k = scala
  function sacco(svg, x, y, k, o, opac) {
    // il gruppo esterno porta il passo (la sua opacità la decide il motore), quello interno la trasparenza del disegno
    var g = S(S(svg, 'g', K.pa(o)), 'g', { transform: 'translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')', opacity: opac || 1 });
    S(g, 'path', { d: 'M-48 0 C-64 -46 -54 -100 -34 -124 L34 -124 C54 -100 64 -46 48 0 Z', fill: '#d8b98a', stroke: '#a07c46', 'stroke-width': 2, 'stroke-linejoin': 'round' });
    S(g, 'path', { d: 'M-30 -96 q8 40 -4 84 M22 -100 q10 44 2 88', fill: 'none', stroke: '#c4a372', 'stroke-width': 2, 'stroke-linecap': 'round' });
    S(g, 'ellipse', { cx: 0, cy: -124, rx: 38, ry: 11, fill: '#c49f6a', stroke: '#a07c46', 'stroke-width': 2 });
    S(g, 'ellipse', { cx: 0, cy: -124, rx: 30, ry: 6.5, fill: '#6f5333' });
    [[-16, -126, 20], [-4, -128, -30], [9, -126, 10], [20, -124, -15], [2, -122, 60]].forEach(function (f) { fagiolo(g, f[0], f[1], f[2]); });
    return g;
  }
  // un fagiolo a forma di rene
  function fagiolo(g, x, y, rot, colore) {
    return S(g, 'path', { d: 'M-8 0 C-8 -6 8 -6 8 0 C8 5 3 5.5 0 3 C-3 5.5 -8 5 -8 0 Z', transform: 'translate(' + x + ' ' + y + ') rotate(' + rot + ')',
      fill: colore || '#fbfaf3', stroke: colore ? '#2a211c' : '#b3a994', 'stroke-width': 1.2 });
  }
  costruisci('f-fagioli', function (svg, A) {
    svg.parentNode.setAttribute('data-pari', '');   // i tre passi sono alla pari: l'ultimo non è una conclusione (niente descrizione verde)
    frecce(svg, 'fg');
    // il tavolo, il sacco e la manciata di fagioli bianchi
    S(svg, 'rect', { x: 16, y: 270, width: 248, height: 12, rx: 3, fill: '#b98b5a' });
    S(svg, 'path', { d: 'M40 282 V326 M240 282 V326', stroke: '#8d6640', 'stroke-width': 8, 'stroke-linecap': 'round' });
    sacco(svg, 238, 270, 0.5, { p: 3, f: 3 }, 0.55);
    A.txt(238, 194, 'un altro sacco?', 't-a', { p: 3, f: 3 });
    sacco(svg, 92, 270, 1);
    var mucchio = S(svg, 'g', {});
    [[156, 262, 10], [171, 263, -20], [186, 262, 30], [200, 263, -5], [163, 254, -35], [178, 254, 15], [193, 255, -25], [178, 246, 40]].forEach(function (f) { fagiolo(mucchio, f[0], f[1], f[2]); });
    // passo 1: il risultato ricavato riguarda la manciata
    S(svg, 'ellipse', Object.assign({ cx: 178, cy: 255, rx: 36, ry: 21, fill: 'none', stroke: 'var(--brand-600)', 'stroke-width': 2.5 }, K.pa({ p: 1, f: 1 })));
    // passo 2: la regola ricavata riguarda tutto il sacco, e in fondo potrebbe esserci un fagiolo nero
    S(svg, 'ellipse', Object.assign({ cx: 92, cy: 206, rx: 66, ry: 80, fill: 'none', stroke: 'var(--accent-500)', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, K.pa({ p: 2, f: 2 })));
    var nero = fagiolo(S(svg, 'g', K.pa({ p: 2, f: 2 })), 86, 240, 20, '#3d302a'); nero.style.opacity = '.75';
    A.txt(108, 246, '?', 't-a', { p: 2, f: 2 }).style.fontSize = '22px';
    // il caso: i fagioli vengono dal sacco (dato nei passi 1 e 2, ipotesi nel passo 3)
    var fr = A.path('M128 144 C168 144 186 190 182 234', 'lin', { p: 1, f: 2 }); fr.setAttribute('marker-end', 'url(#fg-n)');
    var fr3 = A.path('M128 144 C168 144 186 190 182 234', 'lin att', { p: 3, f: 3 }); fr3.setAttribute('marker-end', 'url(#fg-att)'); fr3.style.strokeDasharray = '6 5';
    pillola(A, 176, 172, '?', 'att', { p: 3, f: 3 }, 30);
    // i tre ragionamenti, alla pari: si accende quello del passo
    ['DEDUZIONE', 'INDUZIONE', 'ABDUZIONE'].forEach(function (n, i) {
      var x = 290 + i * 140, b = A.box(x, 12, 128, 32, 'nodo'); b.setAttribute('rx', 16); b.style.fill = 'var(--surface-000)';
      var on = A.box(x, 12, 128, 32, 'nodo', { p: i + 1, f: i + 1 }); on.setAttribute('rx', 16);
      on.setAttribute('style', i ? 'fill:var(--accent-100);stroke:var(--accent-500);stroke-width:2' : 'fill:var(--brand-100);stroke:var(--brand-600);stroke-width:2');
      A.txt(x + 64, 33, n, 't-m', { p: 0, f: i }); if (i < 2) A.txt(x + 64, 33, n, 't-m', { p: i + 2 });   // grigio quando non è il suo passo
      A.txt(x + 64, 33, n, i ? 't-a' : 't-b', { p: i + 1, f: i + 1 });
    });
    // le tre schede: in ogni passo due sono date e la terza si ricava
    var SC = [['Regola', 'scroll-text', 'tutti i fagioli di questo sacco sono bianchi', 60], ['Caso', 'package-open', 'questi fagioli vengono da questo sacco', 152], ['Risultato', 'bean', 'questi fagioli sono bianchi', 244]];
    var ricava = { 1: [2, 'certo', 'ok'], 2: [0, 'probabile', 'att'], 3: [1, 'probabile', 'att'] };
    SC.forEach(function (s, i) {
      var x = 290, y = s[3];
      var b = A.box(x, y, 418, 78, 'nodo'); b.style.fill = 'var(--surface-000)';
      [1, 2, 3].forEach(function (p) {
        if (ricava[p][0] !== i) return;
        A.box(x, y, 418, 78, 'nodo', { p: p, f: p }).setAttribute('style', ricava[p][2] === 'ok' ? 'fill:var(--brand-100);stroke:var(--brand-600);stroke-width:3' : 'fill:var(--accent-100);stroke:var(--accent-500);stroke-width:3');
      });
      var q = A.box(x + 14, y + 17, 44, 44, 'fondo'); q.setAttribute('rx', 10);
      A.icona(s[1], x + 36, y + 39, { s: 26 });
      A.txt(x + 72, y + 28, s[0].toUpperCase(), 't-eti', {}, 'start');
      [1, 2, 3].forEach(function (p) {
        var r = ricava[p], qui = r[0] === i;
        var tt = A.txt(x + 72, y + 56, s[2], qui ? (r[2] === 'ok' ? 't-b' : 't-a') : 't-n', { p: p, f: p }, 'start'); tt.style.fontSize = '16px';
        if (qui) pillola(A, x + 352, y + 23, r[1], r[2], { p: p, f: p }, 96);
        else A.txt(x + 400, y + 28, 'dato', 't-m', { p: p, f: p }, 'end');
      });
    });
  });

  /* ===================== 4.6 · il tacchino induttivista ===================== */
  function tacchino(svg, x, y, o) {
    var g = S(svg, 'g', K.pa(o));
    [-50, -25, 0, 25, 50].forEach(function (a, i) {
      var r = a * Math.PI / 180, ex = x - 26 + Math.sin(r) * 46, ey = y - 46 - Math.cos(r) * 46;
      S(g, 'path', { d: 'M' + (x - 26) + ' ' + (y - 40) + ' L' + ex.toFixed(1) + ' ' + ey.toFixed(1), stroke: i % 2 ? '#a4673a' : '#7a4a28', 'stroke-width': 16, 'stroke-linecap': 'round' });
    });
    S(g, 'ellipse', { cx: x, cy: y - 34, rx: 34, ry: 26, fill: '#6b4226' });
    S(g, 'path', { d: 'M' + (x - 6) + ' ' + y + ' v14 M' + (x + 10) + ' ' + y + ' v14', stroke: '#c98a2b', 'stroke-width': 4, 'stroke-linecap': 'round' });
    S(g, 'path', { d: 'M' + (x + 22) + ' ' + (y - 50) + ' q14 -10 14 -30', stroke: '#6b4226', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' });
    S(g, 'circle', { cx: x + 38, cy: y - 84, r: 11, fill: '#9fb3c8' });
    S(g, 'circle', { cx: x + 41, cy: y - 87, r: 3, fill: '#fff' }); S(g, 'circle', { cx: x + 41.5, cy: y - 86.6, r: 1.6, fill: 'var(--ink)' });
    S(g, 'path', { d: 'M' + (x + 48) + ' ' + (y - 84) + ' l9 3 l-9 3 z', fill: '#e2a33a' });
    S(g, 'path', { d: 'M' + (x + 46) + ' ' + (y - 79) + ' q4 12 -2 16', stroke: '#c8352c', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
    return g;
  }
  costruisci('f-tacchino', function (svg, A) {
    // recinto della fattoria
    S(svg, 'rect', { x: 14, y: 272, width: 430, height: 54, fill: '#cfe0b0' });
    [30, 110, 190, 270, 350, 430].forEach(function (x) { S(svg, 'rect', { x: x - 5, y: 180, width: 10, height: 100, rx: 2, fill: '#b98b5a' }); });
    [200, 240].forEach(function (y) { S(svg, 'rect', { x: 24, y: y, width: 412, height: 8, rx: 2, fill: '#c99c69' }); });
    tacchino(svg, 200, 290, { f: 3 });
    // la ciotola: piena quando arriva il cibo
    S(svg, 'path', { d: 'M290 302 h60 l-8 18 h-44 z', fill: 'var(--ink-muted)' });
    var cibo = S(svg, 'path', Object.assign({ d: 'M294 302 q26 -16 52 0 z', fill: '#e2a33a' }, K.pa({ p: 1, f: 3 })));
    persona(svg, 392, 300, { p: 1, f: 3, maglia: 'var(--brand-600)' });
    // calendario e orologio
    var cal = A.box(480, 20, 120, 112, 'nodo'); cal.style.fill = 'var(--surface-000)'; cal.setAttribute('rx', 6);
    S(svg, 'rect', { x: 480, y: 20, width: 120, height: 28, rx: 6, fill: 'var(--errore-ink)' });
    A.txt(540, 40, 'GIORNO', 't-on', {}, 'middle').style.fontSize = '13px';
    var giorni = ['', '1', '50', '300', '24 dic'];
    giorni.forEach(function (g, s) { if (!s) return; var t = A.txt(540, 104, g, s === 4 ? 't-e' : 't', { p: s, f: s }); t.style.fontSize = s === 4 ? '30px' : '40px'; t.style.fontWeight = '800'; });
    A.icona('clock', 652, 62, { s: 40 }); A.txt(652, 108, 'ore 9:00', 't');
    // passo 2: piove, c’è il sole, è domenica: il cibo arriva sempre
    A.icona('cloud-rain', 506, 168, { s: 34, p: 2, f: 2 }); A.icona('sun', 566, 168, { s: 34, tono: 'accent', p: 2, f: 2 }); A.txt(640, 174, 'domenica', 't-m', { p: 2, f: 2 });
    A.txt(590, 210, 'il cibo arriva sempre alle 9', 't-m', { p: 2, f: 2 });
    // fumetto del tacchino
    var fb = A.box(40, 40, 330, 50, 'nodo', { p: 3, f: 3 }); fb.setAttribute('rx', 24); fb.style.fill = 'var(--surface-000)';
    S(svg, 'path', Object.assign({ d: 'M220 90 l14 22 l8 -22 z', fill: 'var(--surface-000)', stroke: 'var(--border-strong)', 'stroke-width': 2 }, K.pa({ p: 3, f: 3 })));
    A.txt(205, 71, '«Ogni giorno alle 9 mi danno da mangiare»', 't', { p: 3, f: 3 });
    // la barra: quanto è sicuro il tacchino
    A.txt(480, 252, 'quanto è sicuro il tacchino', 't-eti', {}, 'start');
    A.box(480, 262, 224, 24, 'nodo').setAttribute('rx', 12);
    [[1, 22], [2, 124], [3, 214]].forEach(function (k) { var b = A.box(482, 264, k[1], 20, 'nodo attivo', { p: k[0], f: k[0] }); b.setAttribute('rx', 10); });
    var crollo = A.box(482, 264, 6, 20, 'nodo', { p: 4 }); crollo.setAttribute('style', 'fill:var(--errore-ink);stroke:none'); crollo.setAttribute('rx', 3);
    // passo 4: niente cibo, la tavola di Natale
    A.txt(160, 140, 'ore 9: il cibo non arriva', 't-e', { p: 4 });
    A.box(480, 146, 224, 80, 'nodo guasto', { p: 4 });
    A.icona('utensils', 520, 186, { s: 36, p: 4 }); A.txt(560, 182, 'il pranzo', 't-e', { p: 4 }, 'start'); A.txt(560, 204, 'di Natale', 't-e', { p: 4 }, 'start');
  });

  /* ===================== 4.3 · la conseguenza logica nella tavola (modus ponens, controesempio, sillogismo disgiuntivo) ===================== */
  // col: le intestazioni delle tre colonne dopo p e q (due premesse e la conclusione); val(p, q) i loro valori.
  // Contano solo le righe con le premesse vere: verdi se la conclusione è vera, rosse (controesempio) se è falsa; le altre sbiadite.
  function tavolaArg(svg, A, col, val) {
    var L = [56, 56, 112, 112, 120], X0 = 24, Y0 = 40, h = 34;
    function vf_(b) { return b ? 'V' : 'F'; }
    var R = [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (pq) { return pq.concat(val(pq[0], pq[1])).map(vf_); });
    var T = tavola(svg, A, X0, Y0, L, ['p', 'q'].concat(col), R, { alt: h, finale: 4, cella: function () { return null; } });
    // sopra le colonne: premesse e conclusione
    var xp0 = T.X[2] + 8, xp1 = T.X[4] - 8, xc0 = T.X[4] + 8, xc1 = T.X[5] - 8;
    A.path('M' + xp0 + ' 30 V24 H' + xp1 + ' V30', 'lin').style.strokeWidth = 1.5; A.txt((xp0 + xp1) / 2, 18, 'premesse', 't-eti');
    A.path('M' + xc0 + ' 30 V24 H' + xc1 + ' V30', 'lin').style.strokeWidth = 1.5; A.txt((xc0 + xc1) / 2, 18, 'conclusione', 't-eti');
    A.path('M' + T.X[4] + ' ' + Y0 + ' V' + (Y0 + h * 5), 'lin').style.strokeWidth = 2.5;
    R.forEach(function (r, i) {
      var conta = r[2] === 'V' && r[3] === 'V', ok = r[4] === 'V', y = T.riga(i) + h / 2;
      if (conta) evidRiga(A, T, i, ok ? 'evid' : 'guasto');
      r.forEach(function (v, c) { var t_ = vf(A, T.X[c] + L[c] / 2, y + 5, v, {}); if (!conta) t_.style.opacity = '.35'; });
      if (conta) pillola(A, 600, y, ok ? 'conclusione vera' : 'controesempio', ok ? 'ok' : 'no', {}, 170);
      else A.txt(600, y + 5, 'premesse non tutte vere', 't-m').style.opacity = '.75';
    });
  }
  costruisci('s-mp', function (svg, A) { tavolaArg(svg, A, ['p → q', 'p', 'q'], function (p, q) { return [!p || q, p, q]; }); });
  costruisci('s-contro', function (svg, A) { tavolaArg(svg, A, ['p → q', 'q', 'p'], function (p, q) { return [!p || q, q, p]; }); });
  costruisci('s-dsill', function (svg, A) { tavolaArg(svg, A, ['p ∨ q', '¬p', 'q'], function (p, q) { return [p || q, !p, q]; }); });
