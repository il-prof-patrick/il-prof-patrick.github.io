/* Capitolo 6 · I quantificatori — animazioni a passi (GSAP, kit in js_aiuti.js).
   25/11/2026: tutte rifatte con GSAP come i cap. 4 e 5; nuove F6.2.1 (le quattro forme nel diagramma), F6.3.2 (la negazione
   entra) e F6.5.2 (introdurre ∃). Il quadrato delle opposizioni non c'è più; 27/11 via anche F6.5.3 e F6.5.4. */

  // larghezza stimata di un testo in Inter grassetto (niente misure: la copia delle slide può non essere a schermo)
  function largo6(t, size) {
    var w = 0;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      w += /[il.,:;()\[\]|' ]/.test(ch) ? 0.3 : /[ftrj]/.test(ch) ? 0.38 : /[mwMW]/.test(ch) ? 0.85 : /[→∧∨¬∀∃]/.test(ch) ? 0.9 : /[A-Z]/.test(ch) ? 0.72 : 0.62;
    }
    return w * size;
  }
  // tessera con un nome dentro (una costante o una variabile), centrata in cx
  function tessera6(cx, y, t, size, tinta, w) {
    return gR(cx - w / 2, y - size * 1.05, w, size * 1.5, 10, tinta[0], tinta[1], 2) + gT(cx, y, t, size, 800, tinta[3]);
  }
  // formula in una riga centrata in cx: pezzi = [[testo, tinta o null]]; i pezzi con la tinta sono tessere larghe w
  // (sempre uguali: così «x» e «anna» occupano lo stesso posto). Restituisce il markup e i centri delle tessere.
  function fila6(cx, y, pezzi, size, w, senzaTessere) {
    var GAP = 6, ws = pezzi.map(function (p) { return p[1] ? w : largo6(p[0], size); });
    var x = cx - (ws.reduce(function (a, b) { return a + b; }, 0) + GAP * (pezzi.length - 1)) / 2, s = '', c = [];
    pezzi.forEach(function (p, i) {
      if (p[1]) { c.push(x + w / 2); if (!senzaTessere) s += tessera6(x + w / 2, y, p[0], size, p[1], w); }
      else s += gT(x, y, p[0], size, 700, GC.ink, 'start', ' xml:space="preserve"');
      x += ws[i] + GAP;
    });
    return { s: s, c: c, fine: x - GAP };
  }
  function pop6(tl, el, t) { tl.to(el, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, t); }
  // un foglio in mano (piedi della persona in 0,0): si disegna prima della persona, così la mano gli sta sopra
  var FOGLIO6 = '<g transform="rotate(-10 30 -62)"><rect x="12" y="-86" width="34" height="44" rx="3" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="12" y="-86" width="34" height="9" rx="3" fill="#22c55e"/><path d="M18 -70 h22 M18 -63 h22 M18 -56 h14" stroke="#94a3b8" stroke-width="2.5"/></g>';

  /* ===================== 6.1 · il controllore ===================== */
  var X61 = [260, 370, 480, 590, 700, 810];
  costruisci('f-controllore', function (svg) {
    var Y = 360, SENZA = [2, 4], B = GC.blu, s = '';
    var FRASE = ':  tutti hanno la giustificazione', FRASE2 = ':  qualcuno ha la giustificazione';
    s += gG('t1', gParti(480, 50, [['∀x Giustificato(x)', B[3]], [FRASE, '']], 24, 'middle'), true);
    s += gG('t1r', gParti(480, 50, [['∀x Giustificato(x)', GC.rosso[3]], [FRASE, GC.rosso[3]]], 24, 'middle'));
    s += gG('t2', gParti(480, 50, [['∃x Giustificato(x)', B[3]], [FRASE2, '']], 24, 'middle'));
    s += gG('t2v', gParti(480, 50, [['∃x Giustificato(x)', GC.verde[3]], [FRASE2, GC.verde[3]]], 24, 'middle'));
    s += gG('pf', gPill(480, 94, 'falsa', GC.rosso, 16)) + gG('pv', gPill(480, 94, 'vera', GC.verde, 16));
    // il controllore con il registro (la mano sopra la cartellina)
    s += '<g transform="translate(100 ' + Y + ')"><rect x="8" y="-84" width="32" height="42" rx="4" fill="#a07c46"/><rect x="12" y="-78" width="24" height="32" rx="2" fill="#ffffff"/>' +
      '<path d="M16 -70 h16 M16 -64 h16 M16 -58 h10" stroke="#94a3b8" stroke-width="2"/>' + personaFumetto('uomo', { berretto: '#334155' }) + '</g>';
    s += gT(100, Y + 30, 'controllore', 15, 700, GC.grigio);
    // dove guarda il controllore: un riquadro che passa da uno studente all'altro
    s += gG('fr', gR(X61[0] - 50, 190, 100, 184, 16, 'none', GC.arancio[2], 3, ' stroke-dasharray="8 6"'));
    // sei studenti: il terzo e il quinto senza il foglio della giustificazione
    X61.forEach(function (x, i) {
      s += '<g transform="translate(' + x + ' ' + Y + ') scale(.95)">' + (SENZA.indexOf(i) < 0 ? FOGLIO6 : '') + personaFumetto(i % 2 ? 'ragazzo' : 'ragazza') + '</g>';
    });
    s += gG('c0', gSegno(X61[0], 172, true, 15)) + gG('c1', gSegno(X61[1], 172, true, 15)) + gG('x2', gSegno(X61[2], 172, false, 15)) + gG('c0b', gSegno(X61[0], 172, true, 15));
    s += gG('ns', gT(700, 178, 'non serve controllare', 17, 600, GC.grigio));
    gTela(svg, 960, 400, s);
  });
  passiGsap('f-controllore', function (k, tl, gsap) {
    ['c0', 'c1', 'x2', 'c0b'].forEach(function (n) { gsap.set(k(n), { scale: 0.3, svgOrigin: X61[+n[1]] + ' 172' }); });
    gsap.set(k('pf', 'pv'), { scale: 0.6, svgOrigin: '480 94' });
    // passo 1: il primo e il secondo ce l'hanno
    tl.to(k('fr'), { opacity: 1, duration: 0.3 }, 's0');
    pop6(tl, k('c0'), '>');
    tl.to(k('fr'), { x: 110, duration: 0.6 }, '>+0.15');
    pop6(tl, k('c1'), '>');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: il terzo no: la frase è falsa, gli altri non servono
    tl.to(k('fr'), { x: 220, duration: 0.6 }, 's1');
    pop6(tl, k('x2'), '>');
    tl.to(k('t1'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('t1r'), { opacity: 1, duration: 0.3 }, '<');
    pop6(tl, k('pf'), '>');
    tl.to(k('ns'), { opacity: 1, duration: 0.4 }, '<');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: si ricomincia con ∃
    tl.to(k('c0', 'c1', 'x2', 'pf', 'ns', 't1r', 'fr'), { opacity: 0, duration: 0.35 }, 's2');
    tl.set(k('fr'), { x: 0 }, '>');
    tl.to(k('t2'), { opacity: 1, duration: 0.4 }, '>');
    tl.addLabel('s3');
    // passo 4: il primo ce l'ha: basta un esempio
    tl.to(k('fr'), { opacity: 1, duration: 0.3 }, 's3');
    pop6(tl, k('c0b'), '>');
    tl.to(k('t2'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('t2v'), { opacity: 1, duration: 0.3 }, '<');
    pop6(tl, k('pv'), '>');
    tl.addLabel('s4');
  });

  /* ===================== 6.2 · le quattro forme nel diagramma ===================== */
  var FORME6 = [['universale affermativa', '∀x(Studente(x) → Promosso(x))'], ['universale negativa', '∀x(Studente(x) → ¬Bocciato(x))'],
    ['particolare affermativa', '∃x(Studente(x) ∧ Promosso(x))'], ['particolare negativa', '∃x(Studente(x) ∧ ¬Promosso(x))']];
  // il cerchio degli studenti (centro al passo 0) e i quattro studenti dentro: [dx, dy dei piedi dal centro, tipo]
  var SC6 = [250, 290], ST6 = [[-42, 34, 'ragazza'], [42, 34, 'ragazzo'], [-14, -18, 'ragazzo'], [8, 78, 'ragazza']];
  function cerchio6(cx, cy, r, t) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + t[0] + '" fill-opacity=".75" stroke="' + t[2] + '" stroke-width="3"/>'; }
  costruisci('f-forme', function (svg) {
    svg.parentNode.setAttribute('data-pari', '');   // quattro forme alla pari: l'ultimo passo non è una conclusione
    var B = GC.blu, V = GC.viola, A = GC.arancio, s = '';
    FORME6.forEach(function (f, i) {
      var cx = 144 + i * 224;
      s += gR(cx - 106, 20, 212, 40, 20, '#f8fafc', '#cbd5e1', 1.5) + gT(cx, 45, f[0], 14, 700, GC.grigio);
      s += gG('on' + i, gR(cx - 106, 20, 212, 40, 20, GC.navy) + gT(cx, 45, f[0], 14, 700, '#ffffff'));
      s += gG('fo' + i, gT(480, 100, f[1], 24, 700, GC.navy));
    });
    // il secondo cerchio: i promossi, che nel passo 2 diventano i bocciati
    s += '<g data-k="P">' + gG('Pp', cerchio6(640, 290, 150, B) + gT(640, 128, 'promossi', 20, 800, B[3]), true) +
      gG('Pb', cerchio6(640, 290, 150, A) + gT(640, 128, 'bocciati', 20, 800, A[3])) + '</g>';
    var g = cerchio6(SC6[0], SC6[1], 95, V) + gT(SC6[0], SC6[1] - 106, 'studenti', 20, 800, V[3]);
    ST6.forEach(function (p, i) {
      var x = SC6[0] + p[0], y = SC6[1] + p[1];
      g += gG('h' + i, '<ellipse cx="' + x + '" cy="' + (y - 33) + '" rx="22" ry="40" fill="' + A[1] + '" stroke="' + A[2] + '" stroke-width="3"/>');
      g += '<g transform="translate(' + x + ' ' + y + ') scale(.42)">' + personaFumetto(p[2]) + '</g>';
    });
    s += '<g data-k="S">' + g + '</g>';
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-forme', function (k, tl) {
    // dove va il cerchio degli studenti (spostamento dal passo 0) e quello dei promossi; lo studente da illuminare
    var POS = [[370, 10, 0], [-35, 0, 60], [215, 0, 0], [215, 0, 0]], LUCE = [null, null, 'h1', 'h0'];
    for (var p = 1; p <= 4; p++) {
      var t = 's' + (p - 1), q = POS[p - 1];
      if (p > 1) tl.to(k('on' + (p - 2), 'fo' + (p - 2)), { opacity: 0, duration: 0.3 }, t);
      tl.to(k('on' + (p - 1), 'fo' + (p - 1)), { opacity: 1, duration: 0.35 }, t + '+=0.15');
      // i promossi diventano bocciati solo dopo che i cerchi si sono separati, e tornano promossi prima di riavvicinarsi
      if (p === 3) { tl.to(k('Pb'), { opacity: 0, duration: 0.4 }, t + '+=0.15'); tl.to(k('Pp'), { opacity: 1, duration: 0.4 }, '<'); }
      if (p === 4) tl.to(k('h1'), { opacity: 0, duration: 0.3 }, t);
      else {
        tl.to(k('S'), { x: q[0], y: q[1], duration: 1.1, ease: 'power3.inOut' }, t + (p === 3 ? '+=0.5' : '+=0.3'));
        tl.to(k('P'), { x: q[2], duration: 1.1, ease: 'power3.inOut' }, '<');
      }
      if (p === 2) { tl.to(k('Pp'), { opacity: 0, duration: 0.4 }, '>'); tl.to(k('Pb'), { opacity: 1, duration: 0.4 }, '<'); }
      if (LUCE[p - 1]) tl.to(k(LUCE[p - 1]), { opacity: 1, duration: 0.45 }, '>');
      tl.to({}, { duration: 0.3 }); tl.addLabel('s' + p);
    }
  });

  /* ===================== 6.3 · la negazione entra ===================== */
  costruisci('f-negare', function (svg) {
    var B = GC.blu, A = GC.arancio, s = '';
    function riga(r, y, q1, q2, it1, it2, vis) {
      var o = gR(120, y - 72, 720, 150, 22, '#ffffff', '#cbd5e1', 2);
      o += gG(r + 'n', gT(250, y, '¬', 50, 800, A[2], 'start'), true);
      o += gG(r + 'q', gT(284, y, q1, 50, 800, B[3], 'start'), true);
      o += gG(r + 'q2', gT(250, y, q2, 50, 800, B[3], 'start'));
      o += gT(352, y, 'Giustificato(x)', 50, 700, GC.ink, 'start');
      o += gG(r + 'i1', gT(480, y + 54, it1, 23, 500, GC.muted), true);
      o += gG(r + 'i2', gT(480, y + 54, it2, 23, 700, GC.verde[3]));
      return gG(r, o, vis);
    }
    s += riga('a', 120, '∀x', '∃x', '«non tutti hanno la giustificazione»', '«qualcuno non ce l’ha»', true);
    s += riga('b', 300, '∃x', '∀x', '«nessuno ha la giustificazione»', '«ognuno ne è senza»');
    gTela(svg, 960, 400, s);
  });
  passiGsap('f-negare', function (k, tl, gsap) {
    function salta(r, y, t) {
      gsap.set(k(r + 'q2'), { scaleY: 0, svgOrigin: '280 ' + (y - 18) });
      // la negazione salta oltre il quantificatore, che si scambia
      tl.to(k(r + 'n'), { keyframes: [{ x: 34, y: -54, duration: 0.4, ease: 'power2.out' }, { x: 68, y: 0, duration: 0.4, ease: 'power2.in' }] }, t);
      tl.to(k(r + 'q'), { x: -40, opacity: 0, duration: 0.45, ease: 'power2.in' }, t + '+=0.15');
      tl.to(k(r + 'q2'), { opacity: 1, scaleY: 1, duration: 0.45, ease: 'back.out(2)' }, '>-0.05');
      tl.to(k(r + 'i1'), { opacity: 0, duration: 0.3 }, '>');
      tl.to(k(r + 'i2'), { opacity: 1, duration: 0.4 }, '>');
    }
    salta('a', 120, 's0+=0.1');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    tl.to(k('b'), { opacity: 1, duration: 0.45 }, 's1');
    salta('b', 300, '>+0.2');
    tl.addLabel('s2');
  });

  /* ===================== 6.4 · una ragazza per ciascuno, una per tutti ===================== */
  var Y64 = [225, 345, 465];
  // cuore centrato in (cx, cy): fa da punta delle frecce di «piace»
  function cuore6(cx, cy, r) {
    return 'M' + cx + ' ' + (cy + r) + ' C' + (cx - r * 1.7) + ' ' + (cy - r * 0.1) + ' ' + (cx - r * 0.8) + ' ' + (cy - r * 1.5) + ' ' + cx + ' ' + (cy - r * 0.5) +
      ' C' + (cx + r * 0.8) + ' ' + (cy - r * 1.5) + ' ' + (cx + r * 1.7) + ' ' + (cy - r * 0.1) + ' ' + cx + ' ' + (cy + r) + ' Z';
  }
  costruisci('f-ragazze', function (svg) {
    var A = GC.arancio, s = '';
    [[255, '∀x ∃y Piace(x, y)', 'a ciascuno la sua'], [705, '∃y ∀x Piace(x, y)', 'la stessa per tutti']].forEach(function (f, i) {
      s += gR(f[0] - 170, 12, 340, 76, 18, '#f8fafc', '#cbd5e1', 2) + gT(f[0], 46, f[1], 25, 700, '#9ca3af') + gT(f[0], 74, f[2], 16, 600, '#9ca3af');
      s += gG('on' + i, gR(f[0] - 170, 12, 340, 76, 18, A[0], A[2], 3) + gT(f[0], 46, f[1], 25, 800, GC.ink) + gT(f[0], 74, f[2], 16, 700, A[3]));
    });
    s += gG('alo', '<ellipse cx="800" cy="' + (Y64[1] - 46) + '" rx="42" ry="64" fill="' + A[0] + '" stroke="' + A[2] + '" stroke-width="3"/>');
    var MB = [['#5a8fb5', '#4a7ea0'], ['#4f8a5b', '#3f7449'], ['#8a86b8', '#716da0']], MR = [['#e9a313', '#cf8f0c'], ['#d9577a', '#bf3f62'], ['#3fa3a0', '#2f8784']];
    Y64.forEach(function (y, i) {
      s += '<g transform="translate(160 ' + y + ') scale(.62)">' + personaFumetto('ragazzo', { maglia: MB[i] }) + '</g>';
      s += '<g transform="translate(800 ' + y + ') scale(.62)">' + personaFumetto('ragazza', { maglia: MR[i] }) + '</g>';
    });
    s += gT(160, 116, 'ragazzi (x)', 16, 700, GC.grigio) + gT(800, 116, 'ragazze (y)', 16, 700, GC.grigio);
    // passo 1: ognuno verso una ragazza diversa; passo 2: tutti verso la stessa
    Y64.forEach(function (y, i) { s += gFreccia('a' + i, 'M196 ' + (y - 50) + ' L728 ' + (y - 50), cuore6(742, y - 50, 11), A[2]); });
    s += gFreccia('b0', 'M196 ' + (Y64[0] - 50) + ' C470 ' + (Y64[0] - 50) + ' 520 ' + (Y64[1] - 66) + ' 728 ' + (Y64[1] - 66), cuore6(742, Y64[1] - 66, 11), A[2]);
    s += gFreccia('b2', 'M196 ' + (Y64[2] - 50) + ' C470 ' + (Y64[2] - 50) + ' 520 ' + (Y64[1] - 34) + ' 728 ' + (Y64[1] - 34), cuore6(742, Y64[1] - 34, 11), A[2]);
    gTela(svg, 960, 480, s);
  });
  passiGsap('f-ragazze', function (k, tl) {
    tl.to(k('on0'), { opacity: 1, duration: 0.4 }, 's0');
    tl.to(k('a0', 'a1', 'a2'), { strokeDashoffset: 0, duration: 0.7, stagger: 0.2 }, '>');
    tl.to(k('a0p', 'a1p', 'a2p'), { opacity: 1, duration: 0.25, stagger: 0.2 }, '<+0.55');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    tl.to(k('on0'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('on1'), { opacity: 1, duration: 0.4 }, '<+0.1');
    tl.to(k('a0p', 'a2p'), { opacity: 0, duration: 0.2 }, '>');
    tl.to(k('a0', 'a2'), { strokeDashoffset: 1, duration: 0.5 }, '<');
    tl.to(k('b0', 'b2'), { strokeDashoffset: 0, duration: 0.8, stagger: 0.15 }, '>');
    tl.to(k('b0p', 'b2p'), { opacity: 1, duration: 0.25, stagger: 0.15 }, '<+0.65');
    tl.to(k('alo'), { opacity: 1, duration: 0.45 }, '>');
    tl.addLabel('s2');
  });

  /* ===================== 6.5 · eliminare ∀: dalla regola al caso ===================== */
  var VAR6 = GC.arancio, COST6 = GC.blu;
  function scheda6(x, y, w, h, eti) {
    return gR(x, y, w, h, 16, '#ffffff', '#cbd5e1', 2) + (eti ? gT(x + 22, y + 26, eti, 13, 800, GC.grigio, 'start', ' letter-spacing="1.5"') : '');
  }
  var SLOT65 = 72, P65 = [['Abbonato(', null], ['x', VAR6], [')  →  EntraGratis(', null], ['x', VAR6], [')', null]];
  function fatto65() { return fila6(790, 102, [['Abbonato(', null], ['anna', COST6], [')', null]], 22, SLOT65); }
  costruisci('f-istanza', function (svg) {
    var A = GC.arancio, V = GC.verde, s = '', SLOT = SLOT65;
    // la regola e il fatto
    s += scheda6(30, 30, 590, 104, 'REGOLA') + gG('lr', gR(30, 30, 590, 104, 16, A[0], A[2], 3));
    s += fila6(325, 102, [['∀x (  Abbonato(', null], ['x', VAR6], [')  →  EntraGratis(', null], ['x', VAR6], [')  )', null]], 22, SLOT).s;
    s += scheda6(650, 30, 280, 104, 'FATTO') + gG('lf', gR(650, 30, 280, 104, 16, A[0], A[2], 3));
    var fatto = fatto65();
    s += fatto.s;
    // riga 1: la regola con x, poi anna al posto di ogni x
    var r1 = fila6(370, 216, P65, 22, SLOT, true);
    var o = scheda6(30, 162, 900, 88) + gBadge(66, 206, '1', GC.navy) + r1.s;
    r1.c.forEach(function (c, i) { o += gG('x' + i, tessera6(c, 216, 'x', 22, VAR6, SLOT), true); });
    o += gG('d1', gT(908, 200, 'istanziazione universale', 16, 800, GC.viola[3], 'end') + gT(908, 226, 'x diventa anna', 16, 500, GC.muted, 'end'));
    s += gG('r1', o);
    r1.c.forEach(function (c, i) { s += gG('an' + i, tessera6(c, 216, 'anna', 22, COST6, SLOT)); });
    // riga 2: il modus ponens
    var r2 = fila6(370, 330, [['EntraGratis(', null], ['anna', COST6], [')', null]], 22, SLOT);
    s += gG('r2', scheda6(30, 276, 900, 88) + gG('v2', gR(30, 276, 900, 88, 16, V[0], V[2], 3)) + gBadge(66, 320, '2', GC.navy) + r2.s +
      gT(908, 314, '<tspan font-style="italic">modus ponens</tspan>', 16, 800, GC.viola[3], 'end') + gT(908, 340, 'con il fatto Abbonato(anna)', 16, 500, GC.muted, 'end'));
    s += gG('mi', gIc('cog', 470, 384, 22, V[3]) + gT(488, 391, 'ciò che fa un motore inferenziale', 16, 700, V[3], 'start'));
    gTela(svg, 960, 400, s);
  });
  passiGsap('f-istanza', function (k, tl) {
    var fc = fatto65().c[0], c = fila6(370, 216, P65, 22, SLOT65, true).c;
    // passo 1: la regola vale per ogni x, quindi anche per anna
    tl.to(k('lr'), { opacity: 1, duration: 0.4 }, 's0');
    tl.fromTo(k('r1'), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.5 }, '>');
    [0, 1].forEach(function (i) {
      tl.fromTo(k('an' + i), { opacity: 0, x: fc - c[i], y: 102 - 216 }, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, i ? '<+0.25' : '>+0.2');
      tl.to(k('x' + i), { opacity: 0, duration: 0.25 }, '>-0.2');
    });
    tl.to(k('d1'), { opacity: 1, duration: 0.4 }, '>');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: con il fatto, il modus ponens
    tl.to(k('lr'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('lf'), { opacity: 1, duration: 0.4 }, '<+0.1');
    tl.fromTo(k('r2'), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.55 }, '>+0.2');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: la conclusione
    tl.to(k('lf'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('v2'), { opacity: 1, duration: 0.45 }, '<+0.1');
    tl.to(k('mi'), { opacity: 1, duration: 0.45 }, '>');
    tl.addLabel('s3');
  });

  /* ===================== 6.5 · introdurre ∃: da Anna a qualcuno ===================== */
  // dove sta la tessera di anna nel fatto e nella formula di una scheda in basso (centrata in cx, preceduta da q)
  function geo652(cx, q) {
    var SLOT = 76, wq = largo6(q, 28) + 10, wb = largo6('EntraGratis(', 24) + SLOT + largo6(')', 24) + 12, x0 = cx - (wq + wb) / 2;
    var b = fila6(x0 + wq + wb / 2, 292, [['EntraGratis(', null], ['x', VAR6], [')', null]], 24, SLOT, true);
    var f = fila6(480, 82, [['EntraGratis(', null], ['anna', COST6], [')', null]], 24, SLOT);
    return { b: b, f: f, x0: x0, dx: f.c[0] - b.c[0] };
  }
  costruisci('f-esiste', function (svg) {
    var V = GC.verde, R = GC.rosso, s = '', SLOT = 76;
    s += scheda6(320, 22, 320, 112, 'FATTO');
    var f = geo652(240, '∃x').f;
    s += f.s + gT(480, 116, 'Anna entra gratis', 17, 500, GC.muted);
    // le due schede in basso: a sinistra ∃ (si ricava), a destra ∀ (no)
    function lato(r, cx, q, it, tinta, ok, frD, punta) {
      var G = geo652(cx, q), b = G.b, x0 = G.x0;
      var o = gFreccia(r + 'fr', frD, punta, tinta[2]);
      o += gG(r + 'c', scheda6(cx - 205, 220, 410, 150) + gR(cx - 205, 220, 410, 150, 16, tinta[0], tinta[2], 3));
      o += gG(r + 'b', b.s + gG(r + 'x', tessera6(b.c[0], 292, 'x', 24, VAR6, SLOT)) + gG(r + 'a', tessera6(b.c[0], 292, 'anna', 24, COST6, SLOT), true));
      o += gG(r + 'q', gT(x0, 293, q, 28, 800, GC.blu[3], 'start'));
      o += gG(r + 'i', gT(cx, 340, it, 18, 700, tinta[3]));
      o += gG(r + 's', gSegno(cx + 180, 244, ok, 16));
      return o;
    }
    s += lato('L', 240, '∃x', '«qualcuno entra gratis»', V, true, 'M410 134 C380 176 300 176 270 208', gPunta(266, 216, 120));
    s += lato('R', 720, '∀x', '«tutti entrano gratis»', R, false, 'M550 134 C580 176 660 176 690 208', gPunta(694, 216, 60));
    gTela(svg, 960, 390, s);
  });
  passiGsap('f-esiste', function (k, tl, gsap) {
    function lato(r, dx, dy, t) {
      gsap.set(k(r + 's'), { scale: 0.3, svgOrigin: (r === 'L' ? 420 : 900) + ' 244' });
      tl.to(k(r + 'fr'), { strokeDashoffset: 0, duration: 0.6 }, t);
      tl.to(k(r + 'frp'), { opacity: 1, duration: 0.15 }, '>-0.1');
      tl.to(k(r + 'c'), { opacity: 1, duration: 0.35 }, '>');
      // la formula scende dal fatto, anna si alza e lascia il posto a x; davanti arriva il quantificatore
      tl.fromTo(k(r + 'b'), { opacity: 0, x: dx, y: dy }, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, '<');
      tl.to(k(r + 'a'), { y: -34, opacity: 0, duration: 0.5, ease: 'power2.in' }, '>+0.15');
      tl.to(k(r + 'x'), { opacity: 1, duration: 0.35 }, '>-0.15');
      tl.fromTo(k(r + 'q'), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(1.7)' }, '>');
      tl.to(k(r + 'i'), { opacity: 1, duration: 0.4 }, '>');
      pop6(tl, k(r + 's'), '<');
    }
    lato('L', geo652(240, '∃x').dx, 82 - 292, 's0');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    lato('R', geo652(720, '∀x').dx, 82 - 292, 's1');
    tl.addLabel('s2');
  });
