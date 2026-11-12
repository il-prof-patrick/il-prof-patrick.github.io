/* Capitolo 7 · I limiti della logica classica — animazioni a passi e widget dell’acqua calda */

  /* Un uccello in volo (disegno geometrico), centrato in (x, y). */
  function uccello(svg, x, y, o, s) {
    s = s || 1;
    var g = S(svg, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, K.pa(o)));
    S(g, 'ellipse', { cx: 0, cy: 0, rx: 22, ry: 13, fill: 'var(--accent-500)' });
    S(g, 'circle', { cx: 20, cy: -8, r: 9, fill: 'var(--accent-500)' });
    S(g, 'path', { d: 'M28 -9 L38 -6 L28 -3 Z', fill: 'var(--ink)' });
    S(g, 'circle', { cx: 22, cy: -10, r: 1.8, fill: 'var(--ink)' });
    S(g, 'path', { d: 'M-6 -4 L-18 -30 L8 -6 Z', fill: 'var(--accent-ink)' });
    S(g, 'path', { d: 'M-20 2 L-34 -4 L-30 8 Z', fill: 'var(--accent-ink)' });
    return g;
  }
  /* Un pinguino in piedi (disegno geometrico), con i piedi in (x, y). */
  function pinguino(svg, x, y, o, s) {
    s = s || 1;
    var g = S(svg, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, K.pa(o)));
    S(g, 'ellipse', { cx: 0, cy: -30, rx: 20, ry: 30, fill: 'var(--ink)' });
    S(g, 'ellipse', { cx: 0, cy: -24, rx: 13, ry: 22, fill: '#fff' });
    S(g, 'circle', { cx: 0, cy: -58, r: 13, fill: 'var(--ink)' });
    S(g, 'circle', { cx: 4, cy: -61, r: 2.2, fill: '#fff' });
    S(g, 'path', { d: 'M9 -58 L18 -55 L9 -52 Z', fill: 'var(--accent-500)' });
    S(g, 'path', { d: 'M-12 0 h10 M2 0 h10', stroke: 'var(--accent-500)', 'stroke-width': 5, 'stroke-linecap': 'round' });
    return g;
  }

  /* ===================== 7.1 · la regola che non finisce mai ===================== */
  costruisci('f-eccezioni', function (svg, A) {
    var X = 50, Y0 = 52, D = 32;
    function mono(y, t, cls, o) { var e = A.txt(X, y, t, cls || 't-mono', o, 'start'); e.style.fontSize = '18px'; return e; }
    mono(Y0, '∀x ( Uccello(x)');
    // le eccezioni: [passo, riga, testo, nome]
    var E = [[1, 1, '∧ ¬Pinguino(x)', 'pinguino'], [2, 2, '∧ ¬Struzzo(x)', 'struzzo'], [2, 3, '∧ ¬Kiwi(x)', 'kiwi'],
      [3, 4, '∧ ¬AlaRotta(x)', 'ala rotta'], [3, 5, '∧ ¬AppenaNato(x)', 'appena nato']];
    E.forEach(function (e) {
      mono(Y0 + e[1] * D, '    ' + e[2], 't-mono', { p: e[0] });
      pillola(A, 420, Y0 + e[1] * D - 6, e[3], 'att', { p: e[0] }, 120);
    });
    var q = mono(Y0 + 6 * D, '    ∧ …?', 't-a', { p: 4 }); q.style.fontFamily = 'var(--font-mono)';
    // la conclusione scende di riga a ogni passo
    [[0, 1, { f: 0 }], [1, 2, { p: 1, f: 1 }], [2, 4, { p: 2, f: 2 }], [3, 6, { p: 3, f: 3 }], [4, 7, { p: 4 }]].forEach(function (c) {
      var t = mono(Y0 + c[1] * D, '→ Vola(x) )', 't-b', c[2]); t.style.fontFamily = 'var(--font-mono)';
    });
    // l’uccello in volo e, dal primo passo, il pinguino che non vola
    uccello(svg, 600, 80, {}, 1.4);
    A.txt(600, 130, 'vola', 't-b');
    pinguino(svg, 600, 270, { p: 1 }, 1.3);
    A.txt(600, 296, 'non vola', 't-e', { p: 1 });
  });

  /* ===================== 7.2 · Tweety vola? ===================== */
  costruisci('f-tweety', function (svg, A) {
    A.box(14, 14, 340, 296, 'fondo'); A.txt(30, 38, 'BASE DI CONOSCENZA', 't-eti', {}, 'start');
    A.box(376, 14, 330, 296, 'fondo'); A.txt(392, 38, 'CONCLUSIONI', 't-eti', {}, 'start');
    function riga_(x, y, w, t, cls, o, stile) {
      var g = A.g(o), b = A.box(x, y, w, 40, 'nodo', {}, g);
      b.setAttribute('style', stile || 'fill:var(--surface-000)');
      var e = A.txt(x + 12, y + 26, t, cls || 't-mono', {}, 'start', g); e.style.fontSize = '15px';
      return g;
    }
    var AMB = 'fill:var(--accent-100);stroke:var(--accent-500)', OK = 'fill:var(--brand-100);stroke:var(--brand-600)', NO = 'fill:var(--errore-bg);stroke:var(--errore-ink)';
    riga_(30, 54, 308, 'Uccello(tweety)');
    riga_(30, 104, 308, 'Regola: Uccello(x) → Vola(x)', 't-mono', { f: 3 });
    var d = A.g({ p: 4 });
    A.box(30, 100, 308, 62, 'nodo', {}, d).setAttribute('style', AMB);
    A.txt(42, 124, 'Default: Uccello(x) e non risulta', 't-mono', {}, 'start', d).style.fontSize = '14px';
    A.txt(42, 148, 'Pinguino(x) → Vola(x)', 't-mono', {}, 'start', d).style.fontSize = '14px';
    riga_(30, 186, 308, 'Pinguino(tweety)', 't-mono', { p: 2 }, AMB);
    riga_(30, 236, 308, 'Pinguino(x) → ¬Vola(x)', 't-mono', { p: 2 }, AMB);
    // conclusioni
    riga_(392, 54, 298, 'Vola(tweety)', 't-mono', { p: 1, f: 2 }, OK);
    riga_(392, 54, 298, 'Vola(tweety)', 't-mono', { p: 3, f: 3 }, NO);
    riga_(392, 104, 298, '¬Vola(tweety)', 't-mono', { p: 3, f: 3 }, NO);
    pillola(A, 541, 172, 'contraddizione!', 'no', { p: 3, f: 3 }, 160);
    var r = A.g({ p: 4 });
    var b = A.box(392, 54, 298, 40, 'nodo', {}, r); b.setAttribute('style', 'fill:var(--surface-100);stroke:var(--border-strong);opacity:.6');
    A.txt(404, 80, 'Vola(tweety)', 't-mono', {}, 'start', r).style.opacity = '.55';
    A.path('M398 74 H560', 'lin', {}, null, r).style.stroke = 'var(--ink-muted)';
    A.txt(676, 80, 'ritirata', 't-m', {}, 'end', r);
    riga_(392, 104, 298, 'Tweety non vola', 't-b', { p: 4 }, OK);
    // l’uccello, che al passo 2 si rivela un pinguino
    uccello(A.g({ f: 1 }), 541, 250, {}, 1.3).setAttribute('opacity', '.4');
    pinguino(svg, 541, 296, { p: 2 }, 1.1);
  });

  /* ===================== 7.3 · l’acqua è calda? ===================== */
  function fuzzy(t) { return t <= 25 ? 0 : (t >= 45 ? 1 : (t - 25) / 20); }
  W.registra('calda', function (el) {
    var b = W.base(el, 'Prova tu · l’acqua è calda?');
    var T = 39;
    var cur = W.cursore('Temperatura', 0, 80, T, 1, function (v) { T = v; disegna(); }, function (v) { return v + ' °C'; });
    var svg = W.s('svg', { viewBox: '0 0 660 250', 'class': 'calda-svg', role: 'img', 'aria-label': 'Termometro, lampadina della logica classica, barra della logica fuzzy e grafico delle due curve' });
    b.ctrl.appendChild(cur); b.ctrl.appendChild(svg);
    b.chiudi();
    var gx = 400, gy = 30, gw = 240, gh = 160;
    function px(t) { return gx + t / 80 * gw; }
    function py(v) { return gy + gh - v * gh; }
    function disegna() {
      svg.innerHTML = '';
      var A_ = function (tag, att, txt) { return S(svg, tag, att, txt); };
      // termometro
      A_('rect', { x: 34, y: 24, width: 24, height: 170, rx: 12, fill: 'var(--surface-000)', stroke: 'var(--border-strong)', 'stroke-width': 2 });
      var h = 150 * T / 80;
      A_('rect', { x: 40, y: 184 - h, width: 12, height: h + 10, rx: 6, fill: 'var(--errore-ink)' });
      A_('circle', { cx: 46, cy: 204, r: 18, fill: 'var(--errore-ink)' });
      A_('text', { x: 46, y: 246, 'text-anchor': 'middle', 'class': 't' }, T + ' °C');
      // logica classica: lampadina
      var on = T >= 40;
      A_('text', { x: 100, y: 46, 'class': 't-eti' }, 'LOGICA CLASSICA');
      A_('circle', { cx: 130, cy: 96, r: 26, fill: on ? 'var(--accent-500)' : 'var(--surface-200)', stroke: on ? 'var(--accent-ink)' : 'var(--border-strong)', 'stroke-width': 2 });
      A_('rect', { x: 120, y: 120, width: 20, height: 14, rx: 2, fill: 'var(--ink-muted)' });
      A_('text', { x: 170, y: 102, 'class': on ? 't-b' : 't-e' }, on ? 'vera' : 'falsa');
      A_('text', { x: 100, y: 160, 'class': 't-m' }, 'soglia: 40 °C');
      // logica fuzzy: barra
      var v = fuzzy(T);
      A_('text', { x: 100, y: 196, 'class': 't-eti' }, 'LOGICA FUZZY');
      A_('rect', { x: 100, y: 208, width: 200, height: 20, rx: 10, fill: 'var(--surface-200)', stroke: 'var(--border-strong)' });
      A_('rect', { x: 100, y: 208, width: Math.max(0, 200 * v), height: 20, rx: 10, fill: 'var(--brand-600)' });
      A_('text', { x: 312, y: 224, 'class': 't-b' }, v.toFixed(2).replace('.', ','));
      // grafico: gradino e rampa
      A_('path', { d: 'M' + gx + ' ' + gy + ' V' + (gy + gh) + ' H' + (gx + gw), stroke: 'var(--ink-muted)', 'stroke-width': 1.5, fill: 'none' });
      [0, 20, 40, 60, 80].forEach(function (t) { A_('text', { x: px(t), y: gy + gh + 16, 'text-anchor': 'middle', 'class': 't-m' }, t); });
      A_('text', { x: gx - 8, y: py(1) + 4, 'text-anchor': 'end', 'class': 't-m' }, '1');
      A_('text', { x: gx - 8, y: py(0) + 4, 'text-anchor': 'end', 'class': 't-m' }, '0');
      A_('path', { d: 'M' + px(0) + ' ' + py(0) + ' H' + px(40) + ' V' + py(1) + ' H' + px(80), stroke: 'var(--accent-500)', 'stroke-width': 3, fill: 'none' });
      A_('path', { d: 'M' + px(0) + ' ' + py(0) + ' H' + px(25) + ' L' + px(45) + ' ' + py(1) + ' H' + px(80), stroke: 'var(--brand-600)', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '7 4' });
      A_('path', { d: 'M' + px(T) + ' ' + gy + ' V' + (gy + gh), stroke: 'var(--errore-ink)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' });
      A_('circle', { cx: px(T), cy: py(on ? 1 : 0), r: 5, fill: 'var(--accent-500)' });
      A_('circle', { cx: px(T), cy: py(v), r: 5, fill: 'var(--brand-600)' });
      A_('text', { x: gx + gw, y: gy - 10, 'text-anchor': 'end', 'class': 't-a' }, 'classica: un gradino');
      A_('text', { x: gx + gw, y: gy + gh + 34, 'text-anchor': 'end', 'class': 't-b' }, 'fuzzy: una rampa');
      b.dica('A ' + T + ' °C la logica classica dice «' + (on ? 'vera' : 'falsa') + '»; la logica fuzzy dà un grado di verità di ' + v.toFixed(2).replace('.', ',') + '.');
    }
    disegna();
  });
