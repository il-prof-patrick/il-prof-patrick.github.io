/* Capitolo 5 · La logica dei predicati — animazioni a passi (GSAP, kit in js_aiuti.js) e widget.
   Lo schema del 5.2 è un SVG in linea scritto da disegni_cap05.py, nello stile infografica della pipeline di ML.
   25/11/2026: animazioni rifatte con GSAP come il cap. 4; il widget «che proprietà ha?» è passato nel cap. 9. */

  // larghezza stimata di un testo in Inter semibold (niente misure: la copia delle slide può non essere a schermo)
  function largo5(t, size) {
    var w = 0;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      w += /[il.,:;()\[\]|' ]/.test(ch) ? 0.3 : /[ftrj]/.test(ch) ? 0.38 : /[mwMW]/.test(ch) ? 0.85 : /[→∧∨¬⊕≡]/.test(ch) ? 0.9 : /[A-Z]/.test(ch) ? 0.72 : 0.6;
    }
    return w * size;
  }
  // una formula a tessere centrata in cx: pezzi = [[testo, ruolo]], ruolo '' testo semplice, altrimenti la chiave di tinte
  // (una tinta oppure null = tessera trasparente, così due versioni della stessa riga hanno le tessere negli stessi punti)
  function fila5(cx, y, pezzi, size, tinte) {
    var PAD = 12, GAP = 4, ws = pezzi.map(function (p) { return largo5(p[0], size) + (p[1] ? 2 * PAD : 0); });
    var x = cx - (ws.reduce(function (a, b) { return a + b; }, 0) + GAP * (pezzi.length - 1)) / 2, s = '';
    pezzi.forEach(function (p, i) {
      var t = p[1] ? tinte[p[1]] : null;
      if (p[1]) s += gR(x, y - size * 1.05, ws[i], size * 1.5, 10, t ? t[0] : 'none', t ? t[1] : null, 2);
      s += gT(x + ws[i] / 2, y, p[0], size, 700, t ? t[3] : GC.ink, 'middle', ' xml:space="preserve"');
      x += ws[i] + GAP;
    });
    return s;
  }

  /* ===================== 5.1 · aprire i blocchi ===================== */
  costruisci('f-blocchi', function (svg) {
    var B = GC.blu, A = GC.arancio, s = '';
    var C = [[40, 'p', 'Tutti gli abbonati entrano gratis'], [136, 'q', 'Anna è abbonata'], [262, 'r', 'Anna entra gratis']];
    // le schede delle tre frasi, nella forma premesse–riga–conclusione
    C.forEach(function (c) { s += gR(40, c[0], 600, 78, 16, '#ffffff', '#cbd5e1', 2); });
    s += '<path d="M60 238 H620" stroke="' + GC.navy + '" stroke-width="3" stroke-linecap="round"/>';
    C.forEach(function (c, i) { s += gG('fr' + i, gT(340, c[0] + 47, c[2], 23, 600, GC.ink), true); });
    // passo 1: tre blocchi chiusi, una lettera ciascuno
    C.forEach(function (c, i) {
      s += gG('bl' + i, gR(40, c[0], 600, 78, 16, '#e5e7eb', '#94a3b8', 2.5) + gT(340, c[0] + 52, c[1], 36, 800, '#475569', 'middle', ' font-style="italic"'));
    });
    // passi 2 e 3: dentro i blocchi; prima solo l'oggetto in comune, poi anche i predicati
    var T2 = { o: B, p: null }, T3 = { o: B, p: A };
    var R = [[['per ogni x,  ', ''], ['Abbonato', 'p'], ['(x)  →  ', ''], ['EntraGratis', 'p'], ['(x)', '']],
      [['Abbonato', 'p'], ['(', ''], ['anna', 'o'], [')', '']], [['EntraGratis', 'p'], ['(', ''], ['anna', 'o'], [')', '']]];
    [1, 2].forEach(function (i) { s += gG('f2_' + i, fila5(340, C[i][0] + 50, R[i], 25, T2)); });
    [0, 1, 2].forEach(function (i) { s += gG('f3_' + i, fila5(340, C[i][0] + 50, R[i], i ? 25 : 21, T3)); });
    // a destra il verdetto di ogni passo
    s += gG('v1', gR(672, 120, 256, 120, 18, GC.rosso[0], GC.rosso[1], 2) + gT(800, 162, 'p,  q  ∴  r', 26, 800, GC.rosso[3], 'middle', ' xml:space="preserve" font-style="italic"') +
      gSegno(722, 206, false, 13) + gT(744, 213, 'non valido', 20, 700, GC.rosso[3], 'start'));
    s += gG('v2', gR(672, 120, 256, 120, 18, B[0], B[1], 2) + gT(800, 164, 'un oggetto', 20, 700, B[3]) + gT(800, 192, 'in comune:', 20, 700, B[3]) + gT(800, 224, 'anna', 24, 800, B[3]));
    s += gG('v3', gR(672, 96, 256, 168, 18, A[0], A[1], 2) + gT(800, 134, 'e due predicati', 19, 700, A[3]) + gT(800, 160, 'in comune', 19, 700, A[3]) +
      gR(692, 186, 216, 56, 14, GC.verde[2]) + gT(800, 221, 'si può dimostrare', 19, 800, '#ffffff'));
    gTela(svg, 960, 380, s);
  });
  passiGsap('f-blocchi', function (k, tl, gsap) {
    [['v1', '800 180'], ['v2', '800 180'], ['v3', '800 180']].forEach(function (o) { gsap.set(k(o[0]), { scale: 0.8, svgOrigin: o[1] }); });
    // passo 1: le frasi si chiudono in tre blocchi, una lettera ciascuno; niente li collega
    tl.to(k('fr0', 'fr1', 'fr2'), { opacity: 0, duration: 0.3 }, 's0');
    tl.to(k('bl0', 'bl1', 'bl2'), { opacity: 1, duration: 0.45, stagger: 0.25 }, 's0+=0.1');
    tl.to(k('v1'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>+0.1');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: q e r si aprono, dentro c'è lo stesso oggetto
    tl.to(k('v1'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('bl1', 'bl2'), { opacity: 0, duration: 0.45, stagger: 0.2 }, 's1+=0.1');
    tl.to(k('f2_1', 'f2_2'), { opacity: 1, duration: 0.45, stagger: 0.2 }, '>');
    tl.to(k('v2'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: si apre anche p; si accendono i predicati in comune nelle tre righe
    tl.to(k('v2'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('bl0'), { opacity: 0, duration: 0.45 }, 's2+=0.1');
    tl.to(k('f3_0'), { opacity: 1, duration: 0.45 }, '>');
    tl.to(k('f3_1', 'f3_2'), { opacity: 1, duration: 0.4, stagger: 0.15 }, '>');
    tl.set(k('f2_1', 'f2_2'), { opacity: 0 }, '>');
    tl.to(k('v3'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>');
    tl.addLabel('s3');
  });

  /* ===================== 5.3 · la classe e gli insiemi ===================== */
  // occhiali sul volto della persona a fumetto (coordinate della persona: piedi in 0,0)
  var OCCHIALI5 = '<g fill="none" stroke="#2c3b3a" stroke-width="2.2"><rect x="-15" y="-129" width="12.5" height="10.5" rx="3.5"/><rect x="2.5" y="-129" width="12.5" height="10.5" rx="3.5"/>' +
    '<path d="M-2.5 -125Q0 -127 2.5 -125M-15 -125.5L-20 -126.5M15 -125.5L20 -126.5" stroke-linecap="round"/></g>';
  // pallone da calcio ai piedi: bianco, pentagono nero al centro e cuciture
  function pallone5(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="#2c3b3a" stroke-width="2"/>', p = [];
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42]); }
    s += '<path d="M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + ' Z" fill="#2c3b3a"/>';
    p.forEach(function (q) { var dx = q[0] - x, dy = q[1] - y; s += '<path d="M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' L' + (x + dx * 2.3).toFixed(1) + ' ' + (y + dy * 2.3).toFixed(1) + '" stroke="#2c3b3a" stroke-width="1.8"/>'; });
    return s;
  }
  // mini diagramma di Venn del pannello: le parti si colorano con archi (niente clipPath: gli id si ripeterebbero nelle slide)
  var VX = 795, VY = 368, VR = 66, VD = 40, VH = +Math.sqrt(VR * VR - VD * VD).toFixed(1);   // centri a VX ± VD: i due punti d'incontro
  var V_SU = 'M' + VX + ' ' + (VY - VH) + ' A' + VR + ' ' + VR + ' 0 ', V_GIU = ' ' + VX + ' ' + (VY + VH) + ' A' + VR + ' ' + VR + ' 0 ', V_FINE = ' ' + VX + ' ' + (VY - VH) + ' Z';
  function venn5(parti) {
    var A = GC.arancio, s = '', f = ' fill="' + A[1] + '"';
    var LENTE = V_SU + '0 0' + V_GIU + '0 0' + V_FINE, SOLO_O = V_SU + '1 0' + V_GIU + '0 1' + V_FINE, SOLO_C = V_SU + '1 1' + V_GIU + '0 0' + V_FINE;
    if (parti.fuori) s += gR(668, 270, 254, 196, 12, A[1]) + '<circle cx="' + (VX - VD) + '" cy="' + VY + '" r="' + VR + '" fill="#ffffff"/>' + (parti.fuori === 2 ? '<circle cx="' + (VX + VD) + '" cy="' + VY + '" r="' + VR + '" fill="#ffffff"/>' : '');
    if (parti.o) s += '<path d="' + SOLO_O + '"' + f + '/>';
    if (parti.e) s += '<path d="' + LENTE + '"' + f + '/>';
    if (parti.c) s += '<path d="' + SOLO_C + '"' + f + '/>';
    return s;
  }
  // dodici studenti: [x dei piedi, y dei piedi, gruppo, tipo]: o = solo occhiali, e = entrambi, c = solo calcio, f = fuori
  var ST5 = [[165, 286, 'o', 'ragazza'], [205, 211, 'o', 'ragazzo'], [150, 386, 'o', 'ragazzo'], [225, 451, 'o', 'ragazza'],
    [320, 271, 'e', 'ragazzo'], [320, 386, 'e', 'ragazza'],
    [440, 216, 'c', 'ragazza'], [510, 316, 'c', 'ragazzo'], [470, 416, 'c', 'ragazzo'], [395, 461, 'c', 'ragazza'],
    [62, 470, 'f', 'ragazzo'], [580, 470, 'f', 'ragazza']];
  costruisci('f-insiemi', function (svg) {
    var V = GC.viola, B = GC.blu, A = GC.arancio, s = '';
    s += gR(20, 20, 600, 460, 18, '#f8fafc', '#cbd5e1', 2) + gT(44, 52, 'DOMINIO: LA CLASSE', 15, 800, GC.grigio, 'start', ' letter-spacing="1.5"');
    s += '<circle cx="240" cy="280" r="150" fill="' + V[0] + '" fill-opacity=".7" stroke="' + V[2] + '" stroke-width="3"/>';
    s += '<circle cx="400" cy="280" r="150" fill="' + B[0] + '" fill-opacity=".7" stroke="' + B[2] + '" stroke-width="3"/>';
    s += gT(150, 104, 'O = porta gli occhiali', 19, 700, V[3]) + gT(490, 104, 'C = gioca a calcio', 19, 700, B[3]);
    var ST = ST5;
    var MAGLIE = [['#7a9a8a', '#62806f'], ['#c27c4e', '#a5643a'], ['#8a86b8', '#716da0']];
    ST.forEach(function (st, i) {
      var calcio = st[2] === 'e' || st[2] === 'c', occhiali = st[2] === 'o' || st[2] === 'e';
      s += gG('h' + i, '<ellipse cx="' + st[0] + '" cy="' + (st[1] - 46) + '" rx="37" ry="54" fill="' + A[0] + '" stroke="' + A[2] + '" stroke-width="3"/>');
      // maglia da calcio: rossa con il bordino bianco e il numero
      var o = calcio ? { maglia: ['#d63a3a', '#ffffff'] } : { maglia: MAGLIE[i % 3] };
      var p = personaFumetto(st[3], o) + (occhiali ? OCCHIALI5 : '');
      if (calcio) p += '<text x="0" y="-62" font-size="17" font-weight="800" fill="#ffffff" text-anchor="middle">' + (7 + i) + '</text>' + pallone5(28, -12, 13);
      s += gG('p' + i, '<g transform="translate(' + st[0] + ' ' + st[1] + ') scale(.6)">' + p + '</g>', true);
    });
    // il pannello: la formula del passo, l'operazione tra insiemi, il diagramma con la parte accesa
    s += gR(650, 20, 290, 460, 18, '#ffffff', '#cbd5e1', 2) + gT(795, 54, 'FORMULA', 14, 800, GC.grigio, 'middle', ' letter-spacing="1.5"');
    var FO = [['O(x)    C(x)', 'due formule aperte', {}], ['O(x)', 'chi porta gli occhiali', { o: 1, e: 1 }], ['C(x)', 'chi gioca a calcio', { e: 1, c: 1 }],
      ['O(x) ∧ C(x)', 'intersezione', { e: 1 }], ['O(x) ∨ C(x)', 'unione', { o: 1, e: 1, c: 1 }], ['¬O(x)', 'complementare', { fuori: 1 }],
      ['O(x) ⊕ C(x)', 'differenza simmetrica', { o: 1, c: 1 }], ['¬(O ∨ C) ≡ ¬O ∧ ¬C', 'De Morgan con gli insiemi', { fuori: 2 }]];
    FO.forEach(function (f, i) {
      s += gG('f' + i, gT(795, 120, f[0], i === 7 ? 23 : 30, 800, GC.ink, 'middle', ' xml:space="preserve"') +
        (i ? gPill(795, 176, f[1], A, f[1].length > 18 ? 14 : 15) : gT(795, 182, f[1], 17, 600, GC.muted)) + venn5(f[2]), !i);
    });
    s += '<circle cx="' + (VX - VD) + '" cy="' + VY + '" r="' + VR + '" fill="none" stroke="' + V[2] + '" stroke-width="3"/><circle cx="' + (VX + VD) + '" cy="' + VY + '" r="' + VR + '" fill="none" stroke="' + B[2] + '" stroke-width="3"/>';
    s += gT(692, 300, 'O', 20, 800, V[3]) + gT(898, 300, 'C', 20, 800, B[3]) + '<rect x="668" y="270" width="254" height="196" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2"/>';
    gTela(svg, 960, 500, s);
  });
  passiGsap('f-insiemi', function (k, tl, gsap) {
    var GR = ST5.map(function (st) { return st[2]; }), QUALI = { 1: 'oe', 2: 'ec', 3: 'e', 4: 'oec', 5: 'cf', 6: 'oc', 7: 'f' };
    ST5.forEach(function (st, i) { gsap.set(k('h' + i), { scale: 0.7, svgOrigin: st[0] + ' ' + (st[1] - 46) }); });
    for (var p = 1; p <= 7; p++) {
      var t = 's' + (p - 1), si = [], no = [], hsi = [], hno = [];
      GR.forEach(function (g, i) { (QUALI[p].indexOf(g) >= 0 ? si : no).push(k('p' + i)[0]); (QUALI[p].indexOf(g) >= 0 ? hsi : hno).push(k('h' + i)[0]); });
      tl.to(k('f' + (p - 1)), { opacity: 0, duration: 0.3 }, t);
      tl.to(k('f' + p), { opacity: 1, duration: 0.4 }, t + '+=0.25');
      tl.to(no, { opacity: 0.28, duration: 0.4 }, t);
      tl.to(hno, { opacity: 0, scale: 0.7, duration: 0.3 }, t);
      tl.to(si, { opacity: 1, duration: 0.4 }, t);
      tl.to(hsi, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'back.out(1.7)' }, t + '+=0.15');
      tl.to({}, { duration: 0.3 }); tl.addLabel('s' + p);
    }
  });

  /* ===================== 5.4 · il mondo dei blocchi ===================== */
  // oggetti: [nome, forma, grande, colonna, riga]
  var MONDI = [
    [['a', 'cubo', true, 0, 1], ['b', 'piramide', true, 2, 0], ['c', 'piramide', false, 1, 3], ['d', 'sfera', false, 3, 2]],
    [['a', 'sfera', false, 2, 1], ['b', 'cubo', false, 0, 2], ['c', 'piramide', true, 3, 0], ['d', 'cubo', true, 1, 3]]
  ];
  function ogg(M, n_) { return M.filter(function (o) { return o[0] === n_; })[0]; }
  var FORMULE = [
    ['Cubo(a)', ['a'], function (M) { return ogg(M, 'a')[1] === 'cubo'; }],
    ['Grande(b)', ['b'], function (M) { return ogg(M, 'b')[2]; }],
    ['ASinistraDi(a, b)', ['a', 'b'], function (M) { return ogg(M, 'a')[3] < ogg(M, 'b')[3]; }],
    ['Piramide(c) ∧ Piccola(c)', ['c'], function (M) { return ogg(M, 'c')[1] === 'piramide' && !ogg(M, 'c')[2]; }],
    ['¬Sfera(d)', ['d'], function (M) { return ogg(M, 'd')[1] !== 'sfera'; }],
    ['ASinistraDi(c, d) ∨ Cubo(d)', ['c', 'd'], function (M) { return ogg(M, 'c')[3] < ogg(M, 'd')[3] || ogg(M, 'd')[1] === 'cubo'; }]
  ];
  W.registra('blocchi', function (el) {
    var b = W.base(el, 'Prova tu · il mondo dei blocchi');
    b.ctrl.className = 'wid-blocchi';
    var mondi = W.h('div', { 'class': 'bl-mondi' });
    var svgs = MONDI.map(function (M, k) {
      var s = W.s('svg', { viewBox: '0 0 220 236', 'class': 'bl-svg', role: 'img', 'aria-label': 'Mondo ' + (k + 1) + ': ' + M.map(function (o) { return o[0] + ' ' + o[1] + ' ' + (o[2] ? 'grande' : 'piccolo') + ' in colonna ' + (o[3] + 1) + ', riga ' + (o[4] + 1); }).join('; ') });
      mondi.appendChild(W.h('figure', { 'class': 'bl-mondo' }, [s, W.h('figcaption', { testo: 'Mondo ' + (k + 1) })]));
      return s;
    });
    var lista = W.h('table', { 'class': 'bl-lista' });
    b.ctrl.appendChild(mondi); b.ctrl.appendChild(W.h('div', { 'class': 'tab' }, [lista]));
    b.chiudi();
    var evid = [[], []];
    function disegnaMondo(k) {
      var s = svgs[k], M = MONDI[k]; s.innerHTML = '';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) S(s, 'rect', { x: 10 + c * 50, y: 10 + r * 50, width: 50, height: 50, fill: (r + c) % 2 ? 'var(--surface-200)' : 'var(--surface-000)', stroke: 'var(--border)' });
      M.forEach(function (o) {
        var cx = 35 + o[3] * 50, cy = 35 + o[4] * 50, z = o[2] ? 18 : 10, on = evid[k].indexOf(o[0]) >= 0;
        if (on) S(s, 'rect', { x: cx - 24, y: cy - 24, width: 48, height: 48, rx: 6, fill: 'var(--accent-100)', stroke: 'var(--accent-500)', 'stroke-width': 2.5 });
        var col = 'var(--brand-500)';
        if (o[1] === 'cubo') S(s, 'rect', { x: cx - z, y: cy - z, width: 2 * z, height: 2 * z, rx: 2, fill: col, stroke: 'var(--brand-ink)', 'stroke-width': 1.5 });
        if (o[1] === 'sfera') S(s, 'circle', { cx: cx, cy: cy, r: z, fill: col, stroke: 'var(--brand-ink)', 'stroke-width': 1.5 });
        if (o[1] === 'piramide') S(s, 'path', { d: 'M' + cx + ' ' + (cy - z) + ' L' + (cx + z) + ' ' + (cy + z) + ' L' + (cx - z) + ' ' + (cy + z) + ' Z', fill: col, stroke: 'var(--brand-ink)', 'stroke-width': 1.5 });
        var t = S(s, 'text', { x: cx, y: cy + 5, 'text-anchor': 'middle', 'class': 't-on' }, o[0]); t.style.fontSize = o[2] ? '15px' : '11px';
      });
      S(s, 'text', { x: 110, y: 230, 'text-anchor': 'middle', 'class': 't-m' }, 'colonne da sinistra a destra');
    }
    var risposte = FORMULE.map(function () { return [null, null]; });
    function disegnaLista() {
      var h = '<thead><tr><th>Formula</th><th>Mondo 1</th><th>Mondo 2</th></tr></thead><tbody>';
      FORMULE.forEach(function (f, i) {
        h += '<tr><td><code>' + f[0] + '</code></td>' + [0, 1].map(function (k) {
          var r = risposte[i][k], giusto = f[2](MONDI[k]);
          if (r === null) return '<td><span class="wid-gruppo"><button type="button" class="tasto" data-i="' + i + '" data-k="' + k + '" data-v="1">V</button><button type="button" class="tasto" data-i="' + i + '" data-k="' + k + '" data-v="0">F</button></span></td>';
          return '<td class="' + (r === giusto ? 'bl-si' : 'bl-no') + '">' + (r === giusto ? '✓ ' : '✗ ') + 'è <span class="' + (giusto ? 'vv' : 'ff') + '">' + (giusto ? 'V' : 'F') + '</span></td>';
        }).join('') + '</tr>';
      });
      lista.innerHTML = h + '</tbody>';
      [].forEach.call(lista.querySelectorAll('button'), function (bt) {
        bt.onclick = function () {
          var i = +bt.getAttribute('data-i'), k = +bt.getAttribute('data-k'), v = bt.getAttribute('data-v') === '1', giusto = FORMULE[i][2](MONDI[k]);
          risposte[i][k] = v; evid = [[], []]; evid[k] = FORMULE[i][1];
          disegnaMondo(0); disegnaMondo(1); disegnaLista();
          b.dica((v === giusto ? 'Giusto: ' : 'Non proprio: ') + FORMULE[i][0] + ' nel mondo ' + (k + 1) + ' è ' + (giusto ? 'vera' : 'falsa') + '. Gli oggetti coinvolti sono evidenziati.', v === giusto ? 'ok' : 'no');
        };
      });
    }
    disegnaMondo(0); disegnaMondo(1); disegnaLista();
    b.dica('Per ogni formula scegli V o F in ciascun mondo. ASinistraDi(x, y) vuol dire che x sta in una colonna più a sinistra di y.');
  });
