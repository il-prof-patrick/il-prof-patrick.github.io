/* Capitolo 8 · La logica dentro la macchina: i sistemi a regole — schemi e animazioni a passi.
   03/12/2026: tutto rifatto con il kit GSAP dei cap. 4–7 (js_aiuti.js): colori fissi su fondo bianco proprio,
   persone a fumetto, pannelli con la testata blu notte. Gli schemi sono disegnati qui, una volta, senza passi.
   09/12/2026 (Patrick): anatomia della regola senza testo stirato; forward chaining con la casa smart (i fatti ricavati
   fanno scattare altre regole); backward chaining sulla stessa casa, senza backtracking; meccanico con le regole in vista;
   via il collo di bottiglia; nuovi: paradosso di Moravec, rete della Monna Lisa, frame, ontologia.
   10/12/2026 (Patrick): via il meccanico, i frame e lo schema del motore con le cartucce; backward chaining anche con Antonio (la risposta è no); nelle reti
   semantiche i nodi sono disegni (canarino, squalo, Monna Lisa, piramide del Louvre…), non riquadri con la scritta. */

  var N8 = GC.navy, V8 = GC.verde, R8 = GC.rosso, A8 = GC.sabbia, B8 = GC.blu, AR8 = GC.arancio;
  var G8 = ['#f1f5f9', '#e2e8f0', '#cbd5e1', '#64748b'], NV8 = ['', '', N8];

  // pannello con la testata blu notte (come i cap. 7)
  function pannello8(x, y, w, h, testo) {
    return gR(x, y, w, h, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, y, w, 46, 18, N8) + gR(x, y + 28, w, 18, 0, N8) +
      gT(x + w / 2, y + 30, testo, 15, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  // scheda con una riga di testo (un fatto, una domanda); tinta = [fondo, -, bordo, testo]
  function riga8(x, y, w, h, t, tinta, size, centro) {
    var s = size || 18;
    return gR(x, y, w, h, 12, tinta ? tinta[0] : '#ffffff', tinta ? tinta[2] : '#cbd5e1', 2) +
      (centro ? gT(x + w / 2, y + h / 2 + s * 0.36, t, s, 700, tinta ? tinta[3] : GC.ink)
        : gT(x + 16, y + h / 2 + s * 0.36, t, s, 700, tinta ? tinta[3] : GC.ink, 'start'));
  }
  // solo il bordo e il fondo colorati, da mettere sopra una scheda per «accenderla»
  function luce8(x, y, w, h, tinta, r) { return gR(x, y, w, h, r || 12, tinta[0], tinta[2], 3, ' style="mix-blend-mode:multiply"'); }   // multiply: il testo sotto resta scuro
  function etichetta8(x, y, t, col, anchor) { return gT(x, y, t, 13, 800, col || G8[3], anchor || 'start', ' letter-spacing="1.5"'); }
  // tratto che si disegna (senza punta)
  function tratto8(k, d, col, sw, extra) {
    return '<path data-k="' + k + '" d="' + d + '" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="' + col +
      '" stroke-width="' + (sw || 3) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function cambia8(tl, k, a, b, t) { tl.to(k(a), { opacity: 0, duration: 0.25 }, t); tl.to(k(b), { opacity: 1, duration: 0.25 }, '<'); }
  function pausa8(tl, n) { tl.to({}, { duration: 0.2 }); tl.addLabel('s' + n); }
  // larghezza vera di un testo (canvas), per dimensionare le tessere senza stirare le lettere
  var _cv8;
  function largh8(t, size, peso) {
    _cv8 = _cv8 || document.createElement('canvas').getContext('2d');
    _cv8.font = (peso || 700) + ' ' + size + "px Inter, 'Segoe UI', system-ui, sans-serif";
    return Math.ceil(_cv8.measureText(t).width * 1.04);
  }
  // nodo con icona (reti, ontologie): centro (x, y), larghezza w; tinta facoltativa
  function nodoIc8(x, y, w, t, ic, tinta, size) {
    var h = 52, sz = size || 18;
    return gR(x - w / 2, y - h / 2, w, h, 14, tinta ? tinta[0] : '#ffffff', tinta ? tinta[2] : N8, tinta ? 3 : 2) +
      (ic ? gIc(ic, x - w / 2 + 26, y, 22, tinta ? tinta[3] : B8[2]) : '') +
      gT(ic ? x + 13 : x, y + sz * 0.36, t, sz, 700, tinta ? tinta[3] : N8);
  }

  /* ===================== 8.1 · la famiglia in fatti e regole ===================== */
  costruisci('s-famiglia', function (svg) {
    var s = '', SC = 0.5, ALTO = 157 * SC;
    // [x, piedi, tipo, nome, opzioni]
    var P = {
      mario: [210, 160, 'uomo', 'Mario', { capelli: '#b8bec6', maglia: ['#4f8a5b', '#3f7449'] }],
      anna: [100, 290, 'ragazza', 'Anna', {}],
      luigi: [320, 290, 'uomo', 'Luigi', { maglia: ['#5a8fb5', '#4a7ea0'] }],
      carla: [250, 420, 'ragazza', 'Carla', { maglia: ['#e07a6b', '#c9645a'] }],
      paolo: [390, 420, 'ragazzo', 'Paolo', { maglia: ['#9b7bd1', '#8467bb'] }] };
    s += gR(20, 20, 440, 432, 18, '#f8fafc', '#e2e8f0', 1.5);
    // i rami: dal genitore giù fino a una linea orizzontale, poi a ogni figlio
    function rami(gen, figli) {
      var g = P[gen], y0 = g[1] + 28, yM = P[figli[0]][1] - ALTO - 14, d = 'M' + g[0] + ' ' + y0 + ' V' + yM;
      d += ' M' + P[figli[0]][0] + ' ' + yM + ' H' + P[figli[1]][0];
      figli.forEach(function (f) { d += ' M' + P[f][0] + ' ' + yM + ' V' + (P[f][1] - ALTO - 4); });
      return '<path d="' + d + '" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>';
    }
    s += rami('mario', ['anna', 'luigi']) + rami('luigi', ['carla', 'paolo']);
    Object.keys(P).forEach(function (k) {
      var p = P[k];
      s += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + SC + ')">' + personaFumetto(p[2], p[4]) + '</g>';
      s += gT(p[0], p[1] + 20, p[3], 17, 700, N8);
    });
    // a destra: i fatti, la regola, ciò che se ne ricava
    s += etichetta8(500, 42, 'FATTI', B8[3]);
    ['Genitore(mario, anna)', 'Genitore(mario, luigi)', 'Genitore(luigi, carla)', 'Genitore(luigi, paolo)'].forEach(function (f, i) {
      s += riga8(500, 54 + i * 42, 420, 34, f, ['#ffffff', '', B8[1], B8[3]], 17);
    });
    s += etichetta8(500, 246, 'REGOLA', A8[3]);
    s += gR(500, 258, 420, 64, 12, A8[0], A8[2], 2) + gT(518, 284, 'Nonno(X, Z) se', 17, 700, A8[3], 'start') +
      gT(518, 310, 'Genitore(X, Y) e Genitore(Y, Z)', 17, 700, A8[3], 'start');
    s += etichetta8(500, 354, 'RICAVATI, NON SCRITTI', V8[3]);
    s += gR(500, 366, 420, 78, 12, V8[0], V8[2], 2, ' stroke-dasharray="8 6"') + gT(518, 396, 'Nonno(mario, carla)', 17, 700, V8[3], 'start') +
      gT(518, 426, 'Nonno(mario, paolo)', 17, 700, V8[3], 'start');
    s += gT(910, 412, '✓ seguono dai fatti e dalla regola', 13, 600, V8[3], 'end');
    gTela(svg, 960, 460, s);
  });

  /* ===================== 8.1 · anatomia di una regola ===================== */
  // 09/12: le tessere prendono la larghezza vera del testo (prima textLength stirava le lettere); il corpo è diviso
  // nelle sue due condizioni, unite da ∧, sotto un'unica graffa.
  costruisci('s-anatomia8', function (svg) {
    var s = '', SZ = 30, y = 104, h = 76, pad = 26, gap = 14;
    var pezzi = [['Nonno(X, Z)', AR8], ['←', null], ['Genitore(X, Y)', B8], ['∧', null], ['Genitore(Y, Z)', B8]];
    pezzi.forEach(function (p) { p.push(p[1] ? largh8(p[0], SZ, 700) + pad * 2 : (p[0] === '←' ? 48 : 34)); });
    var tot = pezzi.reduce(function (a, p) { return a + p[2]; }, 0) + gap * (pezzi.length - 1), x = (960 - tot) / 2, X = [];
    pezzi.forEach(function (p) {
      if (p[1]) s += gR(x, y, p[2], h, 18, p[1][0], p[1][1], 2.5) + gT(x + p[2] / 2, y + h / 2 + SZ * 0.36, p[0], SZ, 700, p[1][3]);
      else s += gT(x + p[2] / 2, y + h / 2 + 13, p[0], p[0] === '←' ? 40 : 34, 800, p[0] === '←' ? N8 : B8[3]);
      X.push([x, x + p[2]]); x += p[2] + gap;
    });
    function graffa(a, b, col) { return '<path d="M' + (a + 10) + ' ' + (y - 14) + ' V' + (y - 28) + ' H' + (b - 10) + ' V' + (y - 14) + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linejoin="round"/>'; }
    s += graffa(X[0][0], X[0][1], AR8[2]) + graffa(X[2][0], X[4][1], B8[2]);
    s += gPill((X[0][0] + X[0][1]) / 2, y - 52, 'TESTA', AR8) + gPill((X[1][0] + X[1][1]) / 2, y - 52, 'SE', GC.viola) + gPill((X[2][0] + X[4][1]) / 2, y - 52, 'CORPO', B8);
    s += gT((X[0][0] + X[0][1]) / 2, y + h + 40, 'la conclusione (una sola)', 19, 600, AR8[3]);
    s += gT((X[2][0] + X[4][1]) / 2, y + h + 40, 'le condizioni, in AND (∧)', 19, 600, B8[3]);
    gTela(svg, 960, 270, s);
  });

  /* ===================== 8.2 · la casa smart: fatti e regole comuni alle due animazioni ===================== */
  // 10/12: due fatti in più (Antonio in camera, il bagno accanto alla camera) per la seconda domanda del backward chaining
  var FATTI8 = ['Fumo(cucina)', 'Caldo(cucina)', 'Fumo(bagno)', 'Accanto(cucina, salotto)', 'Accanto(bagno, camera)', 'In(sara, salotto)', 'In(antonio, camera)'];
  var RICAV8 = ['Incendio(cucina)', 'Pericolo(salotto)', 'Avvisa(sara)'];
  var REGOLE8 = [['Incendio(X) se', 'Fumo(X) e Caldo(X)'], ['Pericolo(Y) se', 'Accanto(X, Y) e Incendio(X)'], ['Avvisa(P) se', 'In(P, Y) e Pericolo(Y)']];

  /* ===================== 8.2 · la casa che ragiona a catena (forward chaining) ===================== */
  // fatti: y = YF(i), caselle dei ricavati: y = YD(j); regole: y = YR(r)
  function YF8(i) { return 104 + i * 38; }
  function YD8(j) { return 404 + j * 40; }
  function YR8(r) { return 118 + r * 134; }
  costruisci('f-catena', function (svg) {
    var s = '', XF = 36, WF = 368, XR = 466, WR = 458;
    ['giro 1', 'giro 2', 'giro 3', 'giro 4'].forEach(function (g, i) { s += gG('g' + (i + 1), gPill(480, 26, g, NV8, 16), !i); });
    s += gG('fine', gPill(480, 26, 'giro 4 · nessun fatto nuovo: fine', V8, 16));
    s += pannello8(20, 56, 400, 468, 'FATTI') + pannello8(450, 56, 490, 468, 'REGOLE');
    FATTI8.forEach(function (f, i) {
      s += riga8(XF, YF8(i), WF, 34, f, null, 17);
      s += gG('fa' + i, luce8(XF, YF8(i), WF, 34, A8));
    });
    s += gG('fg2', luce8(XF, YF8(2), WF, 34, G8) + gSegno(XF + WF - 22, YF8(2) + 17, false, 11));
    s += etichetta8(XF, 394, 'RICAVATI', V8[3]);
    RICAV8.forEach(function (f, j) {
      s += gR(XF, YD8(j), WF, 34, 12, '#ffffff', V8[1], 2, ' stroke-dasharray="7 5"');
      s += gG('d' + j, riga8(XF, YD8(j), WF, 34, f, V8, 17) + gT(XF + WF - 14, YD8(j) + 22, 'giro ' + (j + 1), 13, 700, V8[3], 'end'));
      s += gG('da' + j, luce8(XF, YD8(j), WF, 34, A8));
    });
    REGOLE8.forEach(function (r, i) {
      var y = YR8(i);
      s += gR(XR, y, WR, 108, 14, '#ffffff', '#cbd5e1', 2);
      s += gG('ra' + i, luce8(XR, y, WR, 108, A8, 14)) + gG('rb' + i, luce8(XR, y, WR, 108, B8, 14));
      s += gBadge(XR + 32, y + 34, 'R' + (i + 1), N8, 17);
      s += gT(XR + 62, y + 40, r[0], 19, 700, N8, 'start') + gT(XR + 62, y + 68, r[1], 19, 700, N8, 'start');
    });
    // le sostituzioni delle variabili, sotto la regola che scatta
    function sost(k, r, t, col) { return gG(k, gT(XR + 62, YR8(r) + 96, t, 16, 700, col, 'start')); }
    s += sost('x1', 0, 'X = cucina', A8[3]) + sost('x1b', 0, 'X = bagno: manca Caldo(bagno)', G8[3]);
    s += sost('x2', 1, 'X = cucina, Y = salotto', A8[3]) + sost('x3', 2, 'P = sara, Y = salotto', A8[3]);
    gTela(svg, 960, 540, s);
  });
  passiGsap('f-catena', function (k, tl) {
    function accendi(n, t) { tl.to(k.apply(null, n), { opacity: 1, duration: 0.3 }, t); }
    function spegni(n, t) { tl.to(k.apply(null, n), { opacity: 0, duration: 0.3 }, t); }
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.35 }, t); }
    // il fatto nuovo parte dalla regola e vola nella sua casella
    function vola(j, r, t) { tl.fromTo(k('d' + j), { opacity: 0, x: 430, y: YR8(r) + 36 - YD8(j) }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power2.inOut' }, t); }
    // passo 1 · giro 1: fumo e caldo in cucina, scatta R1
    accendi(['fa0', 'fa1'], 's0'); accendi(['ra0'], '>'); entra('x1', '>'); vola(0, 0, '>+0.1'); pausa8(tl, 1);
    // passo 2 · nel bagno solo fumo: R1 non scatta
    spegni(['fa0', 'fa1', 'ra0', 'x1'], 's1'); accendi(['fg2', 'rb0'], '>'); entra('x1b', '<'); pausa8(tl, 2);
    // passo 3 · giro 2: il fatto ricavato fa scattare R2
    spegni(['fg2', 'rb0', 'x1b'], 's2'); cambia8(tl, k, 'g1', 'g2', '<');
    accendi(['fa3', 'da0'], '>'); accendi(['ra1'], '>'); entra('x2', '>'); vola(1, 1, '>+0.1'); pausa8(tl, 3);
    // passo 4 · giro 3: e il nuovo fatto fa scattare R3
    spegni(['fa3', 'da0', 'ra1', 'x2'], 's3'); cambia8(tl, k, 'g2', 'g3', '<');
    accendi(['fa5', 'da1'], '>'); accendi(['ra2'], '>'); entra('x3', '>'); vola(2, 2, '>+0.1'); pausa8(tl, 4);
    // passo 5 · giro 4: nessuna regola aggiunge niente
    spegni(['fa5', 'da1', 'ra2', 'x3'], 's4'); cambia8(tl, k, 'g3', 'g4', '<');
    [0, 1, 2].forEach(function (i) { tl.to(k('rb' + i), { opacity: 1, duration: 0.2 }, '>'); tl.to(k('rb' + i), { opacity: 0, duration: 0.2 }, '>+0.15'); });
    cambia8(tl, k, 'g4', 'fine', '>+0.1');
    tl.addLabel('s5');
  });

  /* ===================== 8.2 · bisogna avvisare Sara? E Antonio? (backward chaining) ===================== */
  // a sinistra fatti e regole; a destra l'albero dei sotto-obiettivi, a rientri (una riga per obiettivo).
  // 10/12 (Patrick): dopo Sara, la stessa domanda per Antonio: stesso albero, ma un sotto-obiettivo non si dimostra e il «no» risale.
  var XT8 = [384, 424, 464, 504], YT8 = [64, 132, 200, 268, 336, 404, 472], WT8 = 292;
  function YFB8(i) { return 70 + i * 36; }
  costruisci('f-backward', function (svg) {
    var s = '', XP = 34, WP = 302;
    s += pannello8(20, 18, 330, 506, 'FATTI E REGOLE');
    FATTI8.forEach(function (f, i) {
      s += riga8(XP, YFB8(i), WP, 30, f, null, 15);
      s += gG('fv' + i, luce8(XP, YFB8(i), WP, 30, V8));
    });
    s += gG('mai', [2, 4, 6].map(function (i) { return gT(XP + WP - 12, YFB8(i) + 20, 'mai guardato', 12, 700, G8[3], 'end'); }).join(''));
    REGOLE8.forEach(function (r, i) {
      var y = 330 + i * 64;
      s += gR(XP, y, WP, 58, 12, '#ffffff', '#cbd5e1', 2) + gG('ra' + i, luce8(XP, y, WP, 58, A8));
      s += gT(XP + 14, y + 24, 'R' + (i + 1), 14, 800, A8[3], 'start') + gT(XP + 50, y + 24, r[0], 15, 700, N8, 'start') + gT(XP + 50, y + 46, r[1], 15, 700, N8, 'start');
    });
    function nodo(k, liv, rg, t, tinta, vis) { return gG(k, riga8(XT8[liv], YT8[rg] - 24, WT8, 48, t, tinta, 18), vis); }
    // collegamento a gomito dal genitore (livello liv-1, riga p) al figlio (livello liv, riga c)
    function ramo(k, liv, p, c) { var x = XT8[liv - 1] + 20; return tratto8(k, 'M' + x + ' ' + (YT8[p] + 24) + ' V' + YT8[c] + ' H' + XT8[liv], '#94a3b8', 2.5); }
    function rami(pre) { return ramo(pre + 1, 1, 0, 1) + ramo(pre + 2, 1, 0, 2) + ramo(pre + 3, 2, 2, 3) + ramo(pre + 4, 2, 2, 4) + ramo(pre + 5, 3, 4, 5) + ramo(pre + 6, 3, 4, 6); }
    // l'albero di Sara
    var a = rami('l');
    a += nodo('r0a', 0, 0, 'Avvisa(sara)?', A8, true) + nodo('r0b', 0, 0, 'Avvisa(sara) ✓', V8);
    a += nodo('r1a', 1, 1, 'In(sara, Y)?') + nodo('r1b', 1, 1, 'In(sara, salotto) ✓', V8);
    a += nodo('r2a', 1, 2, 'Pericolo(Y)?') + nodo('r2b', 1, 2, 'Pericolo(salotto)?', A8) + nodo('r2c', 1, 2, 'Pericolo(salotto) ✓', V8);
    a += nodo('r3a', 2, 3, 'Accanto(X, salotto)?') + nodo('r3b', 2, 3, 'Accanto(cucina, salotto) ✓', V8);
    a += nodo('r4a', 2, 4, 'Incendio(X)?') + nodo('r4b', 2, 4, 'Incendio(cucina)?', A8) + nodo('r4c', 2, 4, 'Incendio(cucina) ✓', V8);
    a += nodo('r5', 3, 5, 'Fumo(cucina) ✓', V8) + nodo('r6', 3, 6, 'Caldo(cucina) ✓', V8);
    s += gG('alberoS', a, true);
    // l'albero di Antonio: stessa forma, ma Caldo(bagno) non si dimostra
    s += rami('m');
    s += nodo('a0a', 0, 0, 'Avvisa(antonio)?', A8) + nodo('a0x', 0, 0, 'Avvisa(antonio) ✗', R8);
    s += nodo('a1a', 1, 1, 'In(antonio, Y)?') + nodo('a1b', 1, 1, 'In(antonio, camera) ✓', V8);
    s += nodo('a2a', 1, 2, 'Pericolo(Y)?') + nodo('a2b', 1, 2, 'Pericolo(camera)?', A8) + nodo('a2x', 1, 2, 'Pericolo(camera) ✗', R8);
    s += nodo('a3a', 2, 3, 'Accanto(X, camera)?') + nodo('a3b', 2, 3, 'Accanto(bagno, camera) ✓', V8);
    s += nodo('a4a', 2, 4, 'Incendio(X)?') + nodo('a4b', 2, 4, 'Incendio(bagno)?', A8) + nodo('a4x', 2, 4, 'Incendio(bagno) ✗', R8);
    s += nodo('a5', 3, 5, 'Fumo(bagno) ✓', V8) + nodo('a6a', 3, 6, 'Caldo(bagno)?', A8) + nodo('a6x', 3, 6, 'Caldo(bagno) ✗', R8);
    s += gG('a6n', gT(XT8[3] + WT8 + 12, YT8[6] - 4, 'non è un fatto,', 13, 700, R8[3], 'start') + gT(XT8[3] + WT8 + 12, YT8[6] + 14, 'nessuna regola', 13, 700, R8[3], 'start') +
      gT(XT8[3] + WT8 + 12, YT8[6] + 32, 'lo ricava', 13, 700, R8[3], 'start'));
    // la regola usata, accanto all'obiettivo che la apre
    function tag(k, liv, rg, t) { return gG(k, gPill(XT8[liv] + WT8 + 46, YT8[rg], t, A8, 15)); }
    s += tag('t3', 0, 0, 'con R3') + tag('t2', 1, 2, 'con R2') + tag('t1', 2, 4, 'con R1');
    s += gG('ok', gPill(812, 64, 'Sì: avvisa Sara', V8, 18)) + gG('no', gPill(824, 64, 'No: non avvisa Antonio', R8, 16));
    gTela(svg, 960, 540, s);
  });
  passiGsap('f-backward', function (k, tl) {
    function disegna(n, t) { tl.to(k(n), { strokeDashoffset: 0, duration: 0.45 }, t); }
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35 }, t); }
    function accendi(n, t) { tl.to(k.apply(null, n), { opacity: 1, duration: 0.3 }, t); }
    // passo 1 · R3: due sotto-obiettivi
    accendi(['ra2'], 's0'); entra('t3', '<');
    disegna('l1', '>'); entra('r1a', '>-0.1'); disegna('l2', '>'); entra('r2a', '>-0.1'); pausa8(tl, 1);
    // passo 2 · In(sara, salotto) è un fatto: Y = salotto
    accendi(['fv5'], 's1'); cambia8(tl, k, 'r1a', 'r1b', '>'); cambia8(tl, k, 'r2a', 'r2b', '>+0.2'); pausa8(tl, 2);
    // passo 3 · Pericolo(salotto) diventa una domanda per R2
    accendi(['ra1'], 's2'); entra('t2', '<');
    disegna('l3', '>'); entra('r3a', '>-0.1'); disegna('l4', '>'); entra('r4a', '>-0.1');
    accendi(['fv3'], '>+0.2'); cambia8(tl, k, 'r3a', 'r3b', '>'); cambia8(tl, k, 'r4a', 'r4b', '>+0.2'); pausa8(tl, 3);
    // passo 4 · Incendio(cucina) diventa una domanda per R1: fumo e caldo sono fatti
    accendi(['ra0'], 's3'); entra('t1', '<');
    disegna('l5', '>'); entra('r5', '>-0.1'); accendi(['fv0'], '<');
    disegna('l6', '>'); entra('r6', '>-0.1'); accendi(['fv1'], '<'); pausa8(tl, 4);
    // passo 5 · le risposte risalgono
    cambia8(tl, k, 'r4b', 'r4c', 's4'); cambia8(tl, k, 'r2b', 'r2c', '>+0.15'); cambia8(tl, k, 'r0a', 'r0b', '>+0.15');
    tl.to(k('t3'), { opacity: 0, duration: 0.25 }, '>'); tl.fromTo(k('ok'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, '<');
    accendi(['mai'], '>'); pausa8(tl, 5);
    // passo 6 · nuova domanda: Antonio. R3, e Antonio è in camera
    tl.to(k('alberoS', 'ok', 'mai', 't1', 't2', 'fv0', 'fv1', 'fv3', 'fv5', 'ra0', 'ra1'), { opacity: 0, duration: 0.3 }, 's5');
    entra('a0a', '>'); entra('t3', '<');
    disegna('m1', '>'); entra('a1a', '>-0.1'); disegna('m2', '>'); entra('a2a', '>-0.1');
    accendi(['fv6'], '>+0.2'); cambia8(tl, k, 'a1a', 'a1b', '>'); cambia8(tl, k, 'a2a', 'a2b', '>+0.2'); pausa8(tl, 6);
    // passo 7 · R2: il bagno è accanto alla camera; R1: c'è fumo nel bagno, e il caldo?
    accendi(['ra1'], 's6'); entra('t2', '<');
    disegna('m3', '>'); entra('a3a', '>-0.1'); disegna('m4', '>'); entra('a4a', '>-0.1');
    accendi(['fv4'], '>+0.2'); cambia8(tl, k, 'a3a', 'a3b', '>'); cambia8(tl, k, 'a4a', 'a4b', '>+0.2');
    accendi(['ra0'], '>+0.2'); entra('t1', '<');
    disegna('m5', '>'); entra('a5', '>-0.1'); accendi(['fv2'], '<'); disegna('m6', '>'); entra('a6a', '>-0.1'); pausa8(tl, 7);
    // passo 8 · Caldo(bagno) non si dimostra: il «no» risale fino alla domanda
    cambia8(tl, k, 'a6a', 'a6x', 's7'); entra('a6n', '<');
    cambia8(tl, k, 'a4b', 'a4x', '>+0.2'); cambia8(tl, k, 'a2b', 'a2x', '>+0.15'); cambia8(tl, k, 'a0a', 'a0x', '>+0.15');
    tl.to(k('t3'), { opacity: 0, duration: 0.25 }, '>'); tl.fromTo(k('no'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, '<');
    tl.addLabel('s8');
  });

  /* ===================== 8.3 · due filtri antispam ===================== */
  var RETE8 = [[690, [128, 178, 228]], [785, [112, 158, 204, 250]], [880, [180]]];
  function busta8(x, y, w, h, col) {
    return gR(x, y, w, h, 8, '#ffffff', col, 2.5) + '<path d="M' + (x + 4) + ' ' + (y + 6) + ' L' + (x + w / 2) + ' ' + (y + h * 0.55) + ' L' + (x + w - 4) + ' ' + (y + 6) +
      '" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  costruisci('f-antispam', function (svg) {
    var s = '';
    s += pannello8(30, 40, 270, 330, 'FILTRO A REGOLE') + pannello8(660, 40, 270, 330, 'FILTRO CHE HA IMPARATO');
    // due regole scritte da una persona
    [['SE il testo contiene', '«hai vinto»', 'ALLORA spam'], ['SE il mittente è sconosciuto', 'E c’è un link', 'ALLORA spam']].forEach(function (r, i) {
      var y = 102 + i * 124;
      s += gR(46, y, 238, 108, 12, '#ffffff', '#cbd5e1', 2);
      r.forEach(function (t, j) { s += gT(62, y + 32 + j * 28, t, 16, j === 2 ? 800 : 600, j === 2 ? R8[3] : GC.ink, 'start'); });
      if (!i) s += gG('reg0', luce8(46, y, 238, 108, A8));
    });
    // la rete che ha imparato e la pila di esempi
    for (var a = 0; a < RETE8.length - 1; a++) RETE8[a][1].forEach(function (y1) { RETE8[a + 1][1].forEach(function (y2) {
      s += '<path d="M' + RETE8[a][0] + ' ' + y1 + ' L' + RETE8[a + 1][0] + ' ' + y2 + '" stroke="#cbd5e1" stroke-width="1.5"/>'; }); });
    RETE8.forEach(function (c) { c[1].forEach(function (y) { s += '<circle cx="' + c[0] + '" cy="' + y + '" r="11" fill="' + B8[0] + '" stroke="' + B8[2] + '" stroke-width="2.5"/>'; }); });
    s += gG('pesi', [[737, 132, '0,8'], [737, 200, '−1,2'], [832, 150, '2,3'], [832, 226, '0,4']].map(function (p) {
      return gR(p[0] - 22, p[1] - 13, 44, 22, 6, '#ffffff', A8[2], 1.5) + gT(p[0], p[1] + 4, p[2], 13, 800, A8[3]); }).join(''));
    [0, 1, 2].forEach(function (j) { s += busta8(712 + j * 10, 286 - j * 8, 110, 56, '#94a3b8'); });
    s += gT(795, 362, 'mille esempi: spam / non spam', 14, 600, G8[3]);
    // l'email in arrivo
    s += busta8(415, 70, 130, 86, N8);
    s += gR(338, 180, 284, 72, 12, '#ffffff', '#cbd5e1', 2);
    s += gG('e0', gT(480, 222, 'email in arrivo', 17, 600, G8[3]), true);
    s += gG('e1', gT(480, 210, '«Hai vinto un iPhone!', 18, 700, GC.ink) + gT(480, 236, 'Clicca qui»', 18, 700, GC.ink));
    s += gG('e2', gT(480, 223, '«H4i v1nt0 un iPh0ne!!»', 18, 700, GC.ink));
    s += gFreccia('fl', 'M334 216 H314', gPunta(304, 216, 180), N8) + gFreccia('fr', 'M626 216 H646', gPunta(656, 216, 0), N8);
    // i verdetti e i bordi rossi
    s += gG('bl', gR(30, 40, 270, 330, 18, 'none', R8[2], 4)) + gG('br', gR(660, 40, 270, 330, 18, 'none', R8[2], 4));
    function verdetto(k, x, t, tinta) { return gG(k, gPill(x, 408, t, tinta, 16)); }
    s += verdetto('sl1', 165, 'spam', R8) + verdetto('sl2', 165, 'non spam', ['', '', '#94a3b8']) + verdetto('sl3', 165, 'perché? questa regola', A8);
    s += verdetto('sr1', 795, 'spam', R8) + verdetto('sr3', 795, 'perché? 0,97 spam', A8);
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-antispam', function (k, tl) {
    function pop(n, x, t) { tl.fromTo(k(n), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, t); }
    // passo 1: l'email classica: tutti e due dicono spam
    cambia8(tl, k, 'e0', 'e1', 's0');
    tl.to(k('fl', 'fr'), { strokeDashoffset: 0, duration: 0.4 }, '>'); tl.to(k('flp', 'frp'), { opacity: 1, duration: 0.2 }, '>-0.05');
    tl.to(k('bl', 'br'), { opacity: 1, duration: 0.3 }, '>'); pop('sl1', 165, '<'); pop('sr1', 795, '<'); pausa8(tl, 1);
    // passo 2: numeri al posto delle lettere: la regola non scatta
    tl.to(k('bl', 'br', 'sl1', 'sr1'), { opacity: 0, duration: 0.25 }, 's1');
    cambia8(tl, k, 'e1', 'e2', '>');
    tl.to(k('br'), { opacity: 1, duration: 0.3 }, '>+0.2'); pop('sl2', 165, '<'); pop('sr1', 795, '<'); pausa8(tl, 2);
    // passo 3: perché?
    tl.to(k('sl2', 'sr1'), { opacity: 0, duration: 0.25 }, 's2');
    tl.to(k('reg0'), { opacity: 1, duration: 0.3 }, '>'); pop('sl3', 165, '<');
    tl.to(k('pesi'), { opacity: 1, duration: 0.4 }, '>+0.2'); pop('sr3', 795, '<');
    tl.addLabel('s3');
  });

  /* ===================== 8.3 · il paradosso di Moravec ===================== */
  // sei abilità: per noi (blu) e per un computer (arancio); sotto, da quanto tempo le sappiamo fare
  costruisci('s-moravec', function (svg) {
    var s = '', BASE = 300, ALT = 190;
    var ABIL = [['calculator', ['calcolare'], 0.85, 0.06], ['chess-knight', ['giocare', 'a scacchi'], 0.8, 0.16], ['sigma', ['dimostrare', 'un teorema'], 0.9, 0.22],
      ['scan-face', ['riconoscere', 'un volto'], 0.12, 0.78], ['footprints', ['camminare', 'su un sentiero'], 0.1, 0.84], ['shirt', ['piegare', 'una maglietta'], 0.14, 0.95]];
    // legenda
    s += gR(80, 22, 22, 22, 5, B8[2]) + gT(110, 39, 'difficile per noi', 16, 700, B8[3], 'start');
    s += gR(290, 22, 22, 22, 5, AR8[2]) + gT(320, 39, 'difficile per un computer', 16, 700, AR8[3], 'start');
    // i due gruppi
    s += gT(294, 84, 'PER NOI È DIFFICILE', 14, 800, N8, 'middle', ' letter-spacing="1.5"') + gT(723, 84, 'PER NOI È FACILE', 14, 800, N8, 'middle', ' letter-spacing="1.5"');
    s += '<path d="M508 70 V390" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    s += '<path d="M70 ' + BASE + ' H940" stroke="#94a3b8" stroke-width="2"/>';
    ABIL.forEach(function (a, i) {
      var c = 151 + i * 143, hn = ALT * a[2], hc = ALT * a[3];
      s += gR(c - 44, BASE - hn, 38, hn, 6, B8[2]) + gR(c + 6, BASE - hc, 38, hc, 6, AR8[2]);
      s += gIc(a[0], c, BASE + 30, 30, N8);
      a[1].forEach(function (t, j) { s += gT(c, BASE + 68 + j * 20, t, 16, 700, N8); });
    });
    // da quanto tempo lo sappiamo fare
    s += etichetta8(80, 438, 'DA QUANTO TEMPO LO SAPPIAMO FARE', N8);
    s += gR(80, 452, 800, 34, 10, B8[0], B8[1], 2) + gT(100, 475, 'vedere e muoversi: centinaia di milioni di anni', 16, 700, B8[3], 'start');
    s += gR(882, 446, 5, 46, 2, AR8[2]);   // la tacca: una frazione minuscola del tempo
    s += '<path d="M884 492 V506 H870" stroke="' + AR8[2] + '" stroke-width="2" fill="none"/>';
    s += gT(864, 512, 'ragionare con i simboli: qualche decina di migliaia di anni', 15, 700, AR8[3], 'end');
    s += gT(884, 438, 'oggi', 13, 700, G8[3]);
    gTela(svg, 960, 530, s);
  });

  /* ===================== 8.4 · disegni per i nodi delle reti semantiche ===================== */
  // 10/12 (Patrick): nelle reti i nodi sono il disegno della cosa, non un riquadro con la scritta. Ogni disegno sta in un
  // tondo di raggio 44 centrato in (0, 0); il nome va sotto il tondo.
  var DIS8 = {
    zampa: '<ellipse cx="0" cy="11" rx="15" ry="12.5" fill="#8b5e3c"/>' +
      [[-17, -6, -22], [-6, -16, -8], [6, -16, 8], [17, -6, 22]].map(function (d) {
        return '<ellipse cx="' + d[0] + '" cy="' + d[1] + '" rx="5.6" ry="7.6" fill="#8b5e3c" transform="rotate(' + d[2] + ' ' + d[0] + ' ' + d[1] + ')"/>'; }).join(''),
    uccello: uccello8('#7aa7d9', '#4f7fb8', '#f59e0b'),
    canarino: uccello8('#facc15', '#e3ac08', '#f97316'),
    pesce: '<path d="M-22 0 L-36 -14 L-33 0 L-36 14 Z" fill="#2f7fd8"/><path d="M-6 -12 L4 -22 L10 -11 Z" fill="#2f7fd8"/>' +
      '<path d="M-26 0 Q-4 -22 24 0 Q-4 22 -26 0 Z" fill="#60a5fa"/>' +
      '<path d="M-8 -9 q5 9 0 18 M0 -11 q5 11 0 22" stroke="#2f7fd8" stroke-width="2" fill="none"/>' +
      '<circle cx="12" cy="-3" r="3.6" fill="#ffffff"/><circle cx="13" cy="-3" r="1.8" fill="#1e293b"/>',
    squalo: '<path d="M-30 2 L-41 -15 L-36 2 L-41 17 Z" fill="#6b7f96"/><path d="M-8 -8 L0 -27 L9 -6 Z" fill="#6b7f96"/>' +
      '<path d="M-36 2 Q-6 -17 32 -2 Q38 3 31 7 Q-4 17 -36 2 Z" fill="#8193a8"/><path d="M-22 6 Q6 15 30 6 Q4 11 -22 6 Z" fill="#eef2f6"/>' +
      '<path d="M-4 8 L-12 20 L4 10 Z" fill="#6b7f96"/><path d="M12 -2 v8 M16 -3 v8 M20 -3 v8" stroke="#55657a" stroke-width="1.6"/>' +
      '<circle cx="25" cy="-3" r="2.3" fill="#1e293b"/>',
    leonardo: '<path d="M-27 36 Q-25 12 0 10 Q25 12 27 36 Z" fill="#9f1239"/>' +
      '<path d="M-16 -12 Q-17 -30 0 -30 Q17 -30 16 -12 L17 12 Q0 4 -17 12 Z" fill="#cbd5e1"/>' +
      '<ellipse cx="0" cy="-11" rx="10.5" ry="12.5" fill="#efc9a2"/>' +
      '<path d="M-10.5 -7 Q-13 20 0 28 Q13 20 10.5 -7 Q6 -1 0 -1 Q-6 -1 -10.5 -7 Z" fill="#e2e8f0"/>' +
      '<path d="M-7 -16 h5 M2 -16 h5" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="-4.5" cy="-12" r="1.6" fill="#1e293b"/><circle cx="4.5" cy="-12" r="1.6" fill="#1e293b"/>',
    monnalisa: '<rect x="-25" y="-33" width="50" height="66" rx="3" fill="#b7791f"/><rect x="-20" y="-28" width="40" height="56" fill="#6b7a52"/>' +
      '<path d="M-20 -6 Q-8 -14 0 -10 Q10 -16 20 -8 V-28 H-20 Z" fill="#9fb3a0"/>' +
      '<path d="M-12 -6 Q-13 -23 0 -23 Q13 -23 12 -6 L13 10 L-13 10 Z" fill="#3b2a1a"/>' +
      '<ellipse cx="0" cy="-11" rx="7.5" ry="9.5" fill="#e8c39a"/>' +
      '<path d="M-18 28 Q-17 5 0 3 Q17 5 18 28 Z" fill="#2d2a1f"/><path d="M-6.5 3 Q0 11 6.5 3 L5 0 L-5 0 Z" fill="#e8c39a"/>' +
      '<ellipse cx="2" cy="21" rx="9" ry="3.6" fill="#e8c39a"/><path d="M-2.5 -6 Q0 -4.5 2.5 -6" stroke="#7c4a2d" stroke-width="1.2" fill="none"/>',
    dipinto: '<rect x="-30" y="-23" width="60" height="46" rx="3" fill="#b7791f"/><rect x="-25" y="-18" width="50" height="36" fill="#bfdbfe"/>' +
      '<circle cx="12" cy="-8" r="5.5" fill="#facc15"/><path d="M-25 18 L-10 -4 L0 8 L8 -1 L25 14 V18 Z" fill="#4ade80"/><path d="M-25 18 L-10 -4 L-4 4 L-12 18 Z" fill="#22a35a"/>',
    pittore: '<path d="M-27 4 C-29 -19 0 -29 19 -19 C31 -11 29 4 19 6 C11 7 11 14 15 20 C7 31 -25 27 -27 4 Z" fill="#ecd3ac" stroke="#b08850" stroke-width="2"/>' +
      '<ellipse cx="7" cy="12" rx="4.5" ry="3.8" fill="#f8fafc" stroke="#b08850" stroke-width="1.5"/>' +
      [[-15, -6, '#ef4444'], [-5, -15, '#3b82f6'], [8, -14, '#facc15'], [-16, 8, '#22c55e'], [-5, 15, '#a855f7']].map(function (c) {
        return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="4.6" fill="' + c[2] + '"/>'; }).join('') +
      '<path d="M14 30 L31 -20" stroke="#92400e" stroke-width="4" stroke-linecap="round"/><path d="M31 -20 L34 -30" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/>',
    louvre: '<path d="M-36 24 H36" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-30 24 L0 -27 L30 24 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-15 -1.5 H15 M-22.5 11.2 H22.5 M0 -27 L-10 24 M0 -27 L10 24 M-15 -1.5 L-20 24 M15 -1.5 L20 24" stroke="#0369a1" stroke-width="1.3" opacity=".7"/>',
    parigi: '<path d="M-3 -22 L-1 -36 H1 L3 -22 L7 -6 L11 8 L19 32 H10 Q0 16 -10 32 H-19 L-11 8 L-7 -6 Z" fill="#7c6f64"/>' +
      '<path d="M-8 -6 H8 M-13 8 H13" stroke="#57534e" stroke-width="3.5" stroke-linecap="round"/>',
    vinci: '<path d="M-34 26 Q-16 -4 8 4 Q24 9 34 26 Z" fill="#86efac"/>' +
      '<rect x="-3" y="-20" width="8" height="24" fill="#fde68a"/><path d="M-5 -20 L1 -28 L7 -20 Z" fill="#b45309"/>' +
      '<rect x="-17" y="0" width="13" height="11" fill="#fef3c7"/><path d="M-19 0 L-10.5 -8 L-2 0 Z" fill="#dc2626"/>' +
      '<rect x="6" y="2" width="14" height="11" fill="#fef3c7"/><path d="M4 2 L13 -6 L22 2 Z" fill="#dc2626"/>' +
      '<ellipse cx="27" cy="10" rx="3.6" ry="11" fill="#166534"/><ellipse cx="-27" cy="16" rx="3.2" ry="9" fill="#166534"/>'
  };
  function uccello8(corpo, ala, becco) {
    return '<path d="M-14 4 L-35 -7 L-33 11 Z" fill="' + ala + '"/><ellipse cx="-2" cy="6" rx="22" ry="16" fill="' + corpo + '"/>' +
      '<circle cx="16" cy="-10" r="12" fill="' + corpo + '"/><path d="M27 -13 L38 -8 L27 -4 Z" fill="' + becco + '"/>' +
      '<circle cx="19" cy="-12" r="2.6" fill="#1e293b"/><path d="M-15 2 Q0 -7 12 4 Q2 17 -15 10 Z" fill="' + ala + '"/>' +
      '<path d="M-5 21 V31 M5 21 V31" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>';
  }
  // il tondo (sotto), le sue accensioni e il disegno con il nome (sopra) si disegnano in tre passate
  function tondo8(x, y, tinta) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (tinta ? 46 : 44) + '" fill="' + (tinta ? tinta[0] : '#f8fafc') + '" stroke="' + (tinta ? tinta[2] : '#cbd5e1') + '" stroke-width="' + (tinta ? 4 : 2) + '"/>';
  }
  function disegno8(x, y, dis, nome) { return '<g transform="translate(' + x + ' ' + y + ')">' + DIS8[dis] + '</g>' + gT(x, y + 66, nome, 18, 700, N8); }

  /* ===================== 8.4 · la rete che eredita ===================== */
  var NODI8 = { an: [480, 128, 'Animale', 'zampa'], uc: [300, 292, 'Uccello', 'uccello'], pe: [660, 292, 'Pesce', 'pesce'],
    ca: [300, 456, 'Canarino', 'canarino'], sq: [660, 456, 'Squalo', 'squalo'] };
  var PROP8 = { an: [690, 128, 'respira'], uc: [112, 292, 'ali'], pe: [848, 292, 'squame'], ca: [112, 456, 'è giallo'], sq: [848, 456, 'morde'] };
  function prop8(n, tinta) {
    var p = PROP8[n], w = p[2].length * 9.5 + 40;
    return gR(p[0] - w / 2, p[1] - 17, w, 34, 17, tinta ? tinta[0] : '#ffffff', tinta ? tinta[2] : '#94a3b8', 2) +
      gT(p[0], p[1] + 6, p[2], 16, 700, tinta ? tinta[3] : GC.muted);
  }
  // arco «è un» dal figlio al genitore: in verticale fino sotto il nome, in diagonale fino al bordo del tondo
  function arco8(a, b) {
    var A = NODI8[a], B = NODI8[b], dx = B[0] - A[0];
    if (!dx) return [A[0], A[1] - 48, B[0], B[1] + 78];
    var s = dx > 0 ? 1 : -1;
    return [A[0] + s * 26, A[1] - 40, B[0] - s * 34, B[1] + 40];
  }
  costruisci('f-rete', function (svg) {
    var s = '';
    [['uc', 'an'], ['pe', 'an'], ['ca', 'uc'], ['sq', 'pe']].forEach(function (e) {
      var c = arco8(e[0], e[1]), vert = c[0] === c[2];
      s += gFr(c[0], c[1], c[2], c[3], '#94a3b8', 2.5);
      s += gT((c[0] + c[2]) / 2 + (vert ? 12 : c[0] < c[2] ? -30 : 30), (c[1] + c[3]) / 2 + (vert ? 5 : -6), 'è un', 14, 700, G8[3], vert ? 'start' : 'middle');
    });
    Object.keys(PROP8).forEach(function (n) {
      var p = PROP8[n], q = NODI8[n], dx = p[0] < q[0] ? 1 : -1;
      s += '<path d="M' + (q[0] - dx * 46) + ' ' + q[1] + ' H' + (p[0] + dx * (p[2].length * 4.75 + 20)) + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>';
      s += prop8(n);
    });
    Object.keys(NODI8).forEach(function (n) { s += tondo8(NODI8[n][0], NODI8[n][1]); });
    // le accensioni, sotto i disegni
    function luce(k, n, tinta) { return gG(k, tondo8(NODI8[n][0], NODI8[n][1], tinta)); }
    s += luce('ca_a', 'ca', A8) + luce('ca_v', 'ca', V8) + luce('uc_v', 'uc', V8) + luce('an_v', 'an', V8);
    Object.keys(NODI8).forEach(function (n) { var p = NODI8[n]; s += disegno8(p[0], p[1], p[3], p[2]); });
    s += gG('ali_v', prop8('uc', V8)) + gG('resp_v', prop8('an', V8));
    function via(c) { return 'M' + c[0] + ' ' + c[1] + ' L' + c[2] + ' ' + c[3]; }
    s += tratto8('eCU', via(arco8('ca', 'uc')), V8[2], 4) + tratto8('eUA', via(arco8('uc', 'an')), V8[2], 4);
    // le domande, in alto
    s += gG('q1', gPill(480, 36, 'Il canarino ha le ali?', A8, 17)) + gG('q1s', gPill(480, 36, 'Il canarino ha le ali? Sì', V8, 17));
    s += gG('q2', gPill(480, 36, 'Il canarino respira?', A8, 17)) + gG('q2s', gPill(480, 36, 'Il canarino respira? Sì', V8, 17));
    s += gG('ered', gPill(480, 36, 'Ereditarietà', V8, 20));
    gTela(svg, 960, 540, s);
  });
  passiGsap('f-rete', function (k, tl) {
    function pop(n, t) { tl.fromTo(k(n), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, t); }
    // passo 1: la domanda; si guarda il canarino
    pop('q1', 's0'); tl.to(k('ca_a'), { opacity: 1, duration: 0.3 }, '>'); pausa8(tl, 1);
    // passo 2: si risale a Uccello e si trovano le ali
    tl.to(k('eCU'), { strokeDashoffset: 0, duration: 0.6 }, 's1');
    cambia8(tl, k, 'ca_a', 'ca_v', '<'); tl.to(k('uc_v'), { opacity: 1, duration: 0.3 }, '>'); tl.to(k('ali_v'), { opacity: 1, duration: 0.3 }, '>');
    cambia8(tl, k, 'q1', 'q1s', '>'); pausa8(tl, 2);
    // passo 3: per «respira» si risale fino ad Animale
    tl.to(k('q1s', 'ali_v'), { opacity: 0, duration: 0.25 }, 's2'); pop('q2', '>');
    tl.to(k('eUA'), { strokeDashoffset: 0, duration: 0.6 }, '>'); tl.to(k('an_v'), { opacity: 1, duration: 0.3 }, '>'); tl.to(k('resp_v'), { opacity: 1, duration: 0.3 }, '>');
    cambia8(tl, k, 'q2', 'q2s', '>'); pausa8(tl, 3);
    // passo 4: è l'ereditarietà
    tl.to(k('q2s'), { opacity: 0, duration: 0.25 }, 's3'); tl.to(k('ali_v'), { opacity: 1, duration: 0.3 }, '<'); pop('ered', '>');
    tl.addLabel('s4');
  });

  /* ===================== 8.4 · la rete che risponde (archi con un'etichetta) ===================== */
  var ML8 = { pit: [150, 110, 'Pittore', 'pittore'], dip: [480, 110, 'Dipinto', 'dipinto'], leo: [150, 290, 'Leonardo da Vinci', 'leonardo'],
    ml: [480, 290, 'Monna Lisa', 'monnalisa'], lou: [810, 290, 'Louvre', 'louvre'], vin: [150, 470, 'Vinci', 'vinci'], par: [810, 470, 'Parigi', 'parigi'] };
  costruisci('f-rete2', function (svg) {
    var s = '';
    // archi: [x1, y1, x2, y2, etichetta, x, y, anchor]
    [[198, 290, 430, 290, 'dipinge', 314, 278, 'middle'], [530, 290, 760, 290, 'si trova in', 645, 278, 'middle'],
     [810, 368, 810, 420, 'si trova in', 822, 399, 'start'], [150, 368, 150, 420, 'è nato a', 162, 399, 'start'],
     [150, 242, 150, 190, 'è un', 162, 221, 'start'], [480, 242, 480, 190, 'è un', 492, 221, 'start']].forEach(function (e) {
      s += gFr(e[0], e[1], e[2], e[3], '#94a3b8', 2.5) + gT(e[5], e[6], e[4], 15, 700, G8[3], e[7]);
    });
    Object.keys(ML8).forEach(function (n) { s += tondo8(ML8[n][0], ML8[n][1]); });
    function luce(k, n, tinta) { return gG(k, tondo8(ML8[n][0], ML8[n][1], tinta)); }
    s += luce('ml_a', 'ml', A8) + luce('leo_v', 'leo', V8) + luce('lou_a', 'lou', A8) + luce('par_v', 'par', V8);
    Object.keys(ML8).forEach(function (n) { var p = ML8[n]; s += disegno8(p[0], p[1], p[3], p[2]); });
    // i percorsi seguiti
    s += tratto8('pDip', 'M430 290 H198', A8[2], 5) + tratto8('pLou', 'M530 290 H760', A8[2], 5) + tratto8('pPar', 'M810 368 V420', A8[2], 5);
    s += gG('archi', '<path d="M198 290 H430 M530 290 H760 M810 368 V420" stroke="' + B8[2] + '" stroke-width="5" fill="none" stroke-linecap="round"/>');
    s += gG('q1', gPill(480, 30, 'Chi ha dipinto la Monna Lisa?', A8, 17)) + gG('q1s', gPill(480, 30, 'Chi ha dipinto la Monna Lisa? Leonardo da Vinci', V8, 17));
    s += gG('q2', gPill(480, 30, 'In che città si trova la Monna Lisa?', A8, 17)) + gG('q2s', gPill(480, 30, 'In che città si trova la Monna Lisa? A Parigi', V8, 17));
    // ogni arco è un fatto
    s += gG('fatti', gR(290, 404, 410, 120, 14, B8[0], B8[1], 2) + etichetta8(308, 430, 'OGNI ARCO È UN FATTO', B8[3]) +
      gT(308, 458, 'Dipinge(leonardo, monnalisa)', 16, 700, N8, 'start') + gT(308, 482, 'SiTrovaIn(monnalisa, louvre)', 16, 700, N8, 'start') +
      gT(308, 506, 'SiTrovaIn(louvre, parigi)', 16, 700, N8, 'start'));
    gTela(svg, 960, 560, s);
  });
  passiGsap('f-rete2', function (k, tl) {
    function pop(n, t) { tl.fromTo(k(n), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, t); }
    function segui(n, t) { tl.to(k(n), { strokeDashoffset: 0, duration: 0.7 }, t); }
    // passo 1 · chi ha dipinto la Monna Lisa? l'arco «dipinge», all'indietro
    pop('q1', 's0'); tl.to(k('ml_a'), { opacity: 1, duration: 0.3 }, '>'); segui('pDip', '>+0.1');
    tl.to(k('leo_v'), { opacity: 1, duration: 0.3 }, '>'); cambia8(tl, k, 'q1', 'q1s', '>'); pausa8(tl, 1);
    // passo 2 · in che città? due archi «si trova in» di fila
    tl.to(k('q1s', 'leo_v', 'pDip'), { opacity: 0, duration: 0.25 }, 's1'); pop('q2', '>');
    segui('pLou', '>+0.1'); tl.to(k('lou_a'), { opacity: 1, duration: 0.3 }, '>'); segui('pPar', '>');
    tl.to(k('par_v'), { opacity: 1, duration: 0.3 }, '>'); cambia8(tl, k, 'q2', 'q2s', '>'); pausa8(tl, 2);
    // passo 3 · ogni arco è un fatto
    tl.to(k('q2s', 'ml_a', 'lou_a', 'par_v', 'pLou', 'pPar'), { opacity: 0, duration: 0.25 }, 's2');
    tl.to(k('archi'), { opacity: 1, duration: 0.3 }, '>'); pop('fatti', '>');
    tl.addLabel('s3');
  });

  /* ===================== 8.4 · un'ontologia della medicina ===================== */
  var ON8 = { paz: [130, 64, 'Paziente', 180], mal: [450, 64, 'Malattia', 200], sin: [800, 64, 'Sintomo', 180],
    inf: [450, 170, 'Malattia infettiva', 230], flu: [450, 276, 'Influenza', 180], tos: [720, 170, 'Tosse', 130], feb: [880, 170, 'Febbre', 130] };
  function classe8(n, tinta) {
    var p = ON8[n];
    return gR(p[0] - p[3] / 2, p[1] - 24, p[3], 48, 12, tinta ? tinta[0] : '#ffffff', tinta ? tinta[2] : N8, tinta ? 3 : 2) + gT(p[0], p[1] + 6, p[2], 17, 700, tinta ? tinta[3] : N8);
  }
  costruisci('f-ontologia', function (svg) {
    var s = '';
    s += classe8('paz') + classe8('mal') + classe8('sin');
    // sottoclassi (frecce verso la classe più generale)
    s += gG('sub', gFr(450, 146, 450, 90, B8[2], 2.5) + gFr(450, 252, 450, 196, B8[2], 2.5) + gFr(720, 146, 770, 90, B8[2], 2.5) + gFr(880, 146, 830, 90, B8[2], 2.5) +
      gT(462, 124, 'sottoclasse di', 14, 700, B8[3], 'start') + gT(462, 230, 'sottoclasse di', 14, 700, B8[3], 'start') +
      classe8('inf') + classe8('flu') + classe8('tos') + classe8('feb'));
    // relazioni tra classi
    s += gG('rel', gFr(222, 64, 348, 64, AR8[2], 2.5) + gT(285, 52, 'è malato di', 14, 700, AR8[3]) +
      gFr(542, 270, 708, 196, AR8[2], 2.5) + gFr(542, 284, 868, 196, AR8[2], 2.5) + gT(700, 262, 'ha come sintomo', 14, 700, AR8[3], 'start'));
    // l'istanza: Mario Rossi
    s += gG('ist', '<g transform="translate(130 470) scale(0.62)">' + personaFumetto('uomo', { maglia: ['#5a8fb5', '#4a7ea0'] }) + '</g>' +
      gT(130, 498, 'Mario Rossi', 17, 800, N8) +
      gFr(130, 360, 130, 90, GC.viola[2], 2.5) + gT(142, 220, 'istanza di', 14, 700, GC.viola[3], 'start') +
      gFr(172, 400, 362, 292, GC.viola[2], 2.5) + gT(260, 366, 'è malato di', 14, 700, GC.viola[3], 'start'));
    // che cosa si ricava
    s += gG('ric', classe8('inf', V8) + gR(566, 300, 236, 46, 12, V8[0], V8[2], 2, ' stroke-dasharray="7 5"') +
      gT(684, 319, 'quindi Mario Rossi ha', 15, 700, V8[3]) + gT(684, 337, 'una malattia infettiva', 15, 700, V8[3]));
    s += tratto8('ricl', 'M450 252 V196', V8[2], 4);
    // l'assioma e il fatto che lo viola
    s += gG('ass', gR(610, 370, 330, 78, 14, G8[0], N8, 2) + gIc('lock', 638, 393, 22, N8) + etichetta8(656, 398, 'ASSIOMA', N8) +
      gT(626, 422, 'Nessuno può essere sano e malato', 15, 700, N8, 'start') + gT(626, 440, 'della stessa malattia', 15, 700, N8, 'start'));
    s += gG('viol', gR(610, 456, 330, 56, 14, R8[0], R8[2], 3) + gT(626, 478, '«Mario Rossi è sano di influenza»', 15, 700, R8[3], 'start') +
      gSegno(638, 497, false, 9) + gT(654, 502, 'contraddizione', 15, 800, R8[3], 'start'));
    gTela(svg, 960, 520, s);
  });
  passiGsap('f-ontologia', function (k, tl) {
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.45 }, t); }
    entra('sub', 's0'); pausa8(tl, 1);
    entra('rel', 's1'); pausa8(tl, 2);
    entra('ist', 's2'); tl.to(k('ricl'), { strokeDashoffset: 0, duration: 0.5 }, '>+0.2'); entra('ric', '>'); pausa8(tl, 3);
    tl.to(k('ricl'), { opacity: 0, duration: 0.25 }, 's3');
    entra('ass', '<'); tl.fromTo(k('viol'), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.5 }, '>+0.3');
    tl.addLabel('s4');
  });
