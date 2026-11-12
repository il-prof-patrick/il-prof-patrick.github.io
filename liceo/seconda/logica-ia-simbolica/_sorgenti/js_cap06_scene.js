/* Capitolo 6 · I quantificatori — animazioni a passi e schema del quadrato delle opposizioni */

  /* Un foglio (giustificazione) in mano a una persona con i piedi in (x, y). */
  function foglio(svg, x, y, o) {
    var g = S(svg, 'g', K.pa(o));
    S(g, 'rect', { x: x + 14, y: y - 58, width: 18, height: 24, rx: 2, fill: '#fff', stroke: 'var(--ink-muted)', 'stroke-width': 1.5 });
    [0, 1, 2].forEach(function (k) { S(g, 'path', { d: 'M' + (x + 18) + ' ' + (y - 51 + k * 6) + ' h10', stroke: 'var(--border-strong)', 'stroke-width': 1.5 }); });
    return g;
  }
  function spunta(A, x, y, ok, o) {
    var g = A.g(o);
    S(g, 'circle', { cx: x, cy: y, r: 15, fill: ok ? 'var(--brand-100)' : 'var(--errore-bg)', stroke: ok ? 'var(--brand-600)' : 'var(--errore-ink)', 'stroke-width': 2 });
    S(g, 'path', { d: ok ? 'M' + (x - 7) + ' ' + y + ' l5 5 l9 -10' : 'M' + (x - 6) + ' ' + (y - 6) + ' l12 12 M' + (x + 6) + ' ' + (y - 6) + ' l-12 12', stroke: ok ? 'var(--brand-600)' : 'var(--errore-ink)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' });
    return g;
  }

  /* ===================== 6.1 · il controllore ===================== */
  costruisci('f-controllore', function (svg, A) {
    var X = [210, 290, 370, 450, 530, 610], Y = 300, senza = [2, 4];
    // la frase in alto: ∀ (passi 0–2), poi ∃ (passi 3–4)
    var t1 = riga(svg, 360, 34, [['∀x Giustificato(x)', 'k'], [': tutti hanno la giustificazione', '']], { f: 2 }, 'middle'); t1.style.fontSize = '18px';
    var t2 = riga(svg, 360, 34, [['∃x Giustificato(x)', 'k'], [': qualcuno ha la giustificazione', '']], { p: 3 }, 'middle'); t2.style.fontSize = '18px';
    pillola(A, 360, 62, 'falsa', 'no', { p: 2, f: 2 }, 80);
    pillola(A, 360, 62, 'vera', 'ok', { p: 4 }, 80);
    // il controllore con il registro
    persona(svg, 80, Y, { maglia: 'var(--ink-muted)', berretto: 'var(--ink-muted)' });
    A.box(92, Y - 70, 26, 32, 'nodo').style.fill = 'var(--surface-000)';
    A.txt(80, Y + 18, 'il controllore', 't-m');
    // gli studenti: il terzo e il quinto senza foglio
    X.forEach(function (x, i) {
      persona(svg, x, Y, { maglia: i % 2 ? 'var(--accent-500)' : 'var(--brand-500)', capelli: i % 3 === 1 ? 'coda' : 'corti' });
      if (senza.indexOf(i) < 0) foglio(svg, x, Y);
    });
    // dove guarda il controllore (riquadro tratteggiato sotto lo studente)
    function qui(i, o) { var b = A.box(X[i] - 34, Y - 140, 68, 154, 'nodo', o); b.setAttribute('style', 'fill:none;stroke:var(--accent-500);stroke-width:2.5;stroke-dasharray:6 4'); }
    qui(1, { p: 1, f: 1 }); qui(2, { p: 2, f: 2 }); qui(0, { p: 4 });
    spunta(A, X[0], Y - 158, true, { p: 1, f: 2 }); spunta(A, X[1], Y - 158, true, { p: 1, f: 2 });
    spunta(A, X[2], Y - 158, false, { p: 2, f: 2 });
    A.txt(X[4], Y - 158, 'non serve controllare', 't-m', { p: 2, f: 2 });
    spunta(A, X[0], Y - 158, true, { p: 4 });
    A.txt(X[3], Y - 158, 'basta un esempio', 't-b', { p: 4 });
  });

  /* ===================== 6.3 · il quadrato delle opposizioni ===================== */
  costruisci('s-opposizioni', function (svg, A) {
    var B = { A: [30, 70, 'A', 'universale affermativa', '«Tutti hanno lo smartphone»'], E: [450, 70, 'E', 'universale negativa', '«Nessuno ha lo smartphone»'],
      I: [30, 290, 'I', 'particolare affermativa', '«Qualcuno ha lo smartphone»'], O: [450, 290, 'O', 'particolare negativa', '«Qualcuno non ha lo smartphone»'] };
    var W = 240, H = 78;
    function c(k) { return [B[k][0] + W / 2, B[k][1] + H / 2]; }
    // diagonali (contraddittorie) e lato in alto (contrarie)
    [['A', 'O'], ['E', 'I']].forEach(function (d) {
      var a = c(d[0]), b = c(d[1]);
      var p = A.path('M' + a[0] + ' ' + (a[1] + (a[1] < b[1] ? H / 2 : -H / 2)) + ' L' + b[0] + ' ' + (b[1] + (a[1] < b[1] ? -H / 2 : H / 2)), 'lin err');
      p.style.strokeDasharray = 'none'; p.style.strokeWidth = 3;
    });
    var top = A.path('M' + (B.A[0] + W) + ' ' + c('A')[1] + ' H' + B.E[0], 'lin att');
    A.box(250, 195, 220, 48, 'nodo').setAttribute('style', 'fill:var(--errore-bg);stroke:var(--errore-ink);stroke-width:2');
    A.txt(360, 215, 'contraddittorie', 't-e');
    A.txt(360, 233, 'una è la negazione dell’altra', 't-e').style.fontWeight = '400';
    A.txt(360, 30, 'contrarie', 't-a');
    A.txt(360, 50, 'possono essere false tutte e due', 't-m');
    Object.keys(B).forEach(function (k) {
      var b = B[k];
      A.box(b[0], b[1], W, H, 'nodo').style.fill = 'var(--surface-000)';
      var L = A.txt(b[0] + 26, b[1] + 50, b[2], 't-b', {}, 'middle'); L.style.fontSize = '30px';
      A.txt(b[0] + 50, b[1] + 28, b[3], 't-eti', {}, 'start');
      A.txt(b[0] + 50, b[1] + 54, b[4], 't-n', {}, 'start').style.fontSize = '13px';
    });
  });

  /* ===================== 6.4 · ognuno ha il suo compagno di banco ===================== */
  costruisci('f-compagni', function (svg, A) {
    frecce(svg, 'cb');
    var X = [110, 190, 320, 400, 530, 610], Y = 310;
    var f1 = riga(svg, 360, 30, [['∀x ∃y CompagnoDiBanco(y, x)', 'k'], ['   ognuno ha il suo', '']], {}, 'middle'); f1.style.fontSize = '16px';
    var f2 = riga(svg, 360, 58, [['∃y ∀x CompagnoDiBanco(y, x)', 'k'], ['   uno solo per tutti', '']], {}, 'middle'); f2.style.fontSize = '16px';
    [f1, f2].forEach(function (t) { t.setAttribute('fill', 'var(--ink-muted)'); });
    function luce(y, o) { var b = A.box(150, y - 20, 420, 28, 'nodo', o); b.setAttribute('style', 'fill:var(--accent-500);fill-opacity:.15;stroke:var(--accent-500);stroke-width:2'); }
    luce(30, { p: 1, f: 1 }); luce(58, { p: 2 });
    // tre banchi da due
    [0, 2, 4].forEach(function (i) { A.box(X[i] - 30, Y - 66, X[i + 1] - X[i] + 60, 14, 'nodo').style.fill = '#c9a77c'; });
    X.forEach(function (x, i) { persona(svg, x, Y, { maglia: i % 2 ? 'var(--accent-500)' : 'var(--brand-500)', capelli: i % 3 === 0 ? 'coda' : 'corti' }); });
    // passo 1: ognuno verso il proprio compagno (frecce in alto, nei due versi)
    [0, 2, 4].forEach(function (i) {
      var a = X[i], b = X[i + 1], y = Y - 140;
      var p1 = A.path('M' + a + ' ' + y + ' Q' + ((a + b) / 2) + ' ' + (y - 34) + ' ' + (b - 4) + ' ' + y, 'lin att', { p: 1, f: 1 }); p1.setAttribute('marker-end', 'url(#cb-att)');
      var p2 = A.path('M' + b + ' ' + (y + 6) + ' Q' + ((a + b) / 2) + ' ' + (y - 14) + ' ' + (a + 4) + ' ' + (y + 6), 'lin att', { p: 1, f: 1 }); p2.setAttribute('marker-end', 'url(#cb-att)');
    });
    A.txt(360, 110, 'tre coppie: compagni diversi', 't-a', { p: 1, f: 1 });
    // passo 2: tutti verso un solo studente al centro
    var c = X[3];
    X.forEach(function (x, i) {
      if (i === 3) return;
      var p = A.path('M' + x + ' ' + (Y - 140) + ' Q' + ((x + c) / 2) + ' ' + (Y - 200 - Math.abs(x - c) / 6) + ' ' + (c + (x < c ? -10 : 10)) + ' ' + (Y - 146), 'lin att', { p: 2 }); p.setAttribute('marker-end', 'url(#cb-att)');
    });
    var b = A.box(c - 34, Y - 140, 68, 154, 'nodo', { p: 2 }); b.setAttribute('style', 'fill:none;stroke:var(--accent-500);stroke-width:2.5;stroke-dasharray:6 4');
    pillola(A, 620, 100, 'in classe è falsa', 'no', { p: 2 }, 150);
  });

  /* ===================== 6.5 · dalla regola al caso ===================== */
  costruisci('f-istanza', function (svg, A) {
    function scheda(x, y, w, eti, testo, o) {
      var g = A.g(o);
      A.box(x, y, w, 62, 'nodo', {}, g).style.fill = 'var(--surface-000)';
      A.txt(x + 14, y + 20, eti, 't-eti', {}, 'start', g);
      var t = A.txt(x + 14, y + 46, testo, 't-mono', {}, 'start', g); t.style.fontSize = '16px';
      return g;
    }
    function luce(x, y, w, h, tono, o) { var b = A.box(x, y, w, h, 'nodo', o); b.setAttribute('style', tono === 'att' ? 'fill:var(--accent-500);fill-opacity:.15;stroke:var(--accent-500);stroke-width:3' : 'fill:var(--brand-500);fill-opacity:.15;stroke:var(--brand-600);stroke-width:3'); }
    scheda(20, 16, 430, 'REGOLA', '∀x ( Abbonato(x) → EntraGratis(x) )');
    scheda(470, 16, 230, 'FATTO', 'Abbonato(anna)');
    luce(20, 16, 430, 62, 'att', { p: 1, f: 1 }); luce(470, 16, 230, 62, 'att', { p: 2, f: 2 });
    var P = [
      [1, '1.  Abbonato(anna) → EntraGratis(anna)', 'istanziazione universale: x diventa anna'],
      [2, '2.  EntraGratis(anna)', 'modus ponens con il fatto Abbonato(anna)'],
      [3, '3.  ∃x EntraGratis(x)', 'generalizzazione esistenziale: qualcuno entra gratis']
    ];
    P.forEach(function (r, i) {
      var y = 104 + i * 64, g = A.g({ p: r[0] });
      A.box(20, y, 680, 52, 'nodo', {}, g).style.fill = 'var(--surface-000)';
      var t = A.txt(36, y + 32, r[1], 't-mono', {}, 'start', g); t.style.fontSize = '16px';
      A.txt(684, y + 32, r[2], 't-m', {}, 'end', g);
    });
    luce(20, 168, 680, 52, 'ok', { p: 4 });
  });
