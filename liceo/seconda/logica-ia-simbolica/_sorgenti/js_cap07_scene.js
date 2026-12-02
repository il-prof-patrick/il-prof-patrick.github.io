/* Capitolo 7 · I limiti della logica classica — animazioni a passi (GSAP, kit in js_aiuti.js) e widget dell’acqua calda.
   01/12/2026: F7.1.1 e F7.2.1 rifatte in GSAP come i cap. 4–6, con gli uccelli disegnati (in volo, fermo, pinguino,
   struzzo, kiwi, con l'ala fasciata, pulcino nel guscio): piedi in 0,0, colori fissi su fondo bianco. */

  // ---------- gli uccelli (piedi in 0,0; quello in volo è centrato in 0,0) ----------
  var BL7 = GC.blu, AR7 = GC.arancio, NERO7 = '#1f2937', ZAMPE7 = '#ea8a2a';
  function inVolo7() {
    return '<path d="M-24 -2 L-44 -12 L-40 8 Z" fill="' + BL7[3] + '"/>' +
      '<ellipse cx="0" cy="0" rx="27" ry="14" fill="' + BL7[2] + '"/><ellipse cx="5" cy="5" rx="16" ry="7" fill="' + BL7[0] + '"/>' +
      '<circle cx="24" cy="-8" r="11" fill="' + BL7[2] + '"/><circle cx="27" cy="-10" r="2.2" fill="' + NERO7 + '"/>' +
      '<path d="M34 -10 L47 -6 L34 -2 Z" fill="' + ZAMPE7 + '"/>' +
      '<path d="M-12 -6 C-22 -26 -16 -44 4 -50 C2 -36 8 -20 14 -6 Z" fill="' + BL7[3] + '"/>' +
      '<path d="M-4 -10 C-8 -26 -2 -38 8 -42 C7 -30 10 -18 14 -8 Z" fill="' + BL7[1] + '"/>';
  }
  function fermo7(fascia) {
    var s = '<path d="M-4 -18 V-2 M6 -18 V-2" stroke="' + ZAMPE7 + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M-10 -1 H2 M0 -1 H12" stroke="' + ZAMPE7 + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-17 -40 L-36 -52 L-31 -30 Z" fill="' + BL7[3] + '"/>' +
      '<ellipse cx="0" cy="-34" rx="23" ry="18" fill="' + BL7[2] + '"/><ellipse cx="7" cy="-29" rx="12" ry="10" fill="' + BL7[0] + '"/>' +
      '<circle cx="15" cy="-57" r="12" fill="' + BL7[2] + '"/><circle cx="19" cy="-59" r="2.2" fill="' + NERO7 + '"/>' +
      '<path d="M26 -60 L38 -56 L26 -52 Z" fill="' + ZAMPE7 + '"/>' +
      '<ellipse cx="-5" cy="-36" rx="14" ry="9" fill="' + BL7[3] + '"/>';
    if (fascia) s += '<g transform="rotate(-18 -5 -36)"><rect x="-21" y="-41" width="32" height="10" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M-13 -41 V-31 M-5 -41 V-31 M3 -41 V-31" stroke="#cbd5e1" stroke-width="1.5"/></g>';
    return s;
  }
  function pinguino7() {
    return '<ellipse cx="-7" cy="-2" rx="8" ry="3.5" fill="' + ZAMPE7 + '"/><ellipse cx="8" cy="-2" rx="8" ry="3.5" fill="' + ZAMPE7 + '"/>' +
      '<ellipse cx="0" cy="-34" rx="21" ry="32" fill="' + NERO7 + '"/><ellipse cx="3" cy="-30" rx="14" ry="25" fill="#f8fafc"/>' +
      '<path d="M-18 -50 Q-30 -32 -23 -16 Q-16 -30 -15 -46 Z" fill="#111827"/>' +
      '<circle cx="0" cy="-66" r="14" fill="' + NERO7 + '"/><circle cx="5" cy="-68" r="3.2" fill="#ffffff"/><circle cx="6" cy="-68" r="1.6" fill="' + NERO7 + '"/>' +
      '<path d="M12 -67 L24 -63 L12 -59 Z" fill="' + ZAMPE7 + '"/>';
  }
  function struzzo7() {
    return '<path d="M-6 -42 L-9 -2 M6 -42 L9 -2" stroke="#e8a283" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-15 -2 H-3 M3 -2 H15" stroke="#e8a283" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="-30" cy="-58" rx="9" ry="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<ellipse cx="-4" cy="-52" rx="29" ry="19" fill="#3f3f46"/>' +
      '<path d="M16 -60 Q22 -82 18 -98" stroke="#e8a283" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="21" cy="-101" rx="8" ry="7" fill="#e8a283"/><circle cx="23" cy="-103" r="1.8" fill="' + NERO7 + '"/>' +
      '<path d="M28 -102 L37 -99 L28 -97 Z" fill="#b45309"/>';
  }
  function kiwi7() {
    return '<path d="M-5 -8 V-1 M6 -8 V-1" stroke="#c7a06a" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-22" rx="23" ry="17" fill="#8b5e3c"/><path d="M-14 -28 Q-6 -34 4 -30 M-16 -18 Q-6 -24 6 -20" stroke="#6f4a2e" stroke-width="2" fill="none"/>' +
      '<circle cx="17" cy="-30" r="9" fill="#7a5133"/><circle cx="19" cy="-32" r="1.7" fill="' + NERO7 + '"/>' +
      '<path d="M25 -30 Q36 -22 42 -10" stroke="#d6b07a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  function pulcino7() {
    return '<circle cx="0" cy="-26" r="13" fill="#facc15"/><circle cx="4" cy="-29" r="1.9" fill="' + NERO7 + '"/>' +
      '<path d="M11 -28 L18 -25 L11 -22 Z" fill="' + ZAMPE7 + '"/>' +
      '<path d="M-20 -18 L-14 -25 L-8 -18 L-2 -25 L4 -18 L10 -25 L16 -18 L20 -22 Q22 0 0 0 Q-22 0 -20 -18 Z" fill="#fff7ed" stroke="#d6b07a" stroke-width="2" stroke-linejoin="round"/>';
  }
  function posa7(x, y, s, disegno) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + disegno + '</g>'; }

  /* ===================== 7.1 · la regola che non finisce mai ===================== */
  // righe della formula: la riga i sta a y = Y71(i); la conclusione «→ Vola(x) )» scende di riga a ogni passo
  function Y71(i) { return 66 + i * 48; }
  var ECC71 = [   // [passo, riga, testo, disegno, scala, nome]
    [1, 1, '∧ ¬Pinguino(x)', pinguino7, 0.5, 'pinguino'], [2, 2, '∧ ¬Struzzo(x)', struzzo7, 0.4, 'struzzo'],
    [2, 3, '∧ ¬Kiwi(x)', kiwi7, 0.85, 'kiwi'], [3, 4, '∧ ¬AlaRotta(x)', function () { return fermo7(true); }, 0.6, 'ala rotta'],
    [3, 5, '∧ ¬AppenaNato(x)', pulcino7, 0.9, 'appena nato']];
  var VOLA71 = [1, 2, 4, 6, 7], CONTA71 = ['0', '1', '3', '5', '5 + ?'];
  costruisci('f-eccezioni', function (svg) {
    var s = '', N = GC.navy;
    s += gT(70, Y71(0), '∀x ( Uccello(x)', 26, 700, N, 'start');
    ECC71.forEach(function (e, i) {
      var y = Y71(e[1]);
      s += gG('e' + i, gT(110, y, e[2], 26, 700, AR7[3], 'start') + posa7(470, y + 10, e[4], e[3]()) + gT(524, y, e[5], 17, 600, GC.grigio, 'start'));
    });
    s += gG('qq', gT(110, Y71(6), '∧ …?', 26, 800, GC.sabbia[2], 'start'));
    s += '<g data-k="vola">' + gT(110, Y71(1), '→ Vola(x) )', 26, 700, GC.verde[3], 'start') + '</g>';
    // a destra: di solito gli uccelli volano; e quante eccezioni bisogna scrivere
    s += gR(650, 24, 280, 412, 18, '#f8fafc', '#e2e8f0', 1.5);
    s += posa7(790, 122, 1.7, inVolo7()) + gPill(790, 196, 'di solito vola', GC.verde, 16);
    s += '<path d="M672 236 H908" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += gT(790, 276, 'eccezioni scritte', 17, 700, GC.grigio);
    CONTA71.forEach(function (n, i) { s += gG('n' + i, gT(790, 360, n, 64, 800, i === 4 ? GC.sabbia[2] : N), !i); });
    s += gG('mai', gT(790, 406, 'e non finiscono mai', 17, 600, GC.sabbia[3]));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-eccezioni', function (k, tl) {
    var RIGHE = [[0], [1, 2], [3, 4]];   // eccezioni (indici di ECC71) che arrivano ai passi 1, 2, 3
    for (var p = 1; p <= 4; p++) {
      var t = 's' + (p - 1);
      tl.to(k('vola'), { y: (VOLA71[p] - 1) * 48, duration: 0.6, ease: 'power2.inOut' }, t);
      var nuovi = p < 4 ? RIGHE[p - 1].map(function (i) { return 'e' + i; }) : ['qq'];
      tl.fromTo(k.apply(null, nuovi), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.25, ease: 'back.out(1.6)' }, '>-0.1');
      tl.to(k('n' + (p - 1)), { opacity: 0, duration: 0.25 }, '<');
      tl.fromTo(k('n' + p), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, '>');
      if (p === 4) tl.to(k('mai'), { opacity: 1, duration: 0.4 }, '>');
      tl.to({}, { duration: 0.2 }); tl.addLabel('s' + p);
    }
  });

  /* ===================== 7.2 · Tweety vola? ===================== */
  function riga72(x, y, w, h, testo, tinta, nota) {
    return gR(x, y, w, h, 12, tinta ? tinta[0] : '#ffffff', tinta ? tinta[2] : '#cbd5e1', 2) +
      gT(x + 18, y + h / 2 + 7, testo, 20, 700, tinta ? tinta[3] : GC.ink, 'start') +
      (nota ? gT(x + w - 14, y + h / 2 + 5, nota, 14, 600, GC.grigio, 'end') : '');
  }
  function testata72(x, testo) {
    return gR(x, 20, 420, 340, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, 20, 420, 46, 18, GC.navy) + gR(x, 48, 420, 18, 0, GC.navy) +
      gT(x + 210, 50, testo, 16, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  costruisci('f-tweety', function (svg) {
    var V = GC.verde, R = GC.rosso, A = AR7, G = ['#f1f5f9', '', '#cbd5e1', '#94a3b8'], s = '';
    s += testata72(30, 'BASE DI CONOSCENZA') + testata72(510, 'CONCLUSIONI');
    // base di conoscenza: il fatto, la regola (che al passo 4 diventa di default), il pinguino
    s += riga72(46, 84, 388, 50, 'Uccello(tweety)', null, 'fatto');
    s += gG('reg', riga72(46, 148, 388, 72, 'Uccello(x) → Vola(x)', null, 'regola'), true);
    s += gG('def', gR(46, 148, 388, 72, 12, A[0], A[2], 2) + gT(64, 177, 'Default: Uccello(x) e non risulta', 18, 700, A[3], 'start') +
      gT(64, 204, '¬Vola(x) → Vola(x)', 18, 700, A[3], 'start'));
    s += gG('p1', riga72(46, 234, 388, 50, 'Pinguino(tweety)', A, 'fatto'));
    s += gG('p2', riga72(46, 296, 388, 50, 'Pinguino(x) → ¬Vola(x)', A, 'regola'));
    // conclusioni
    s += gG('cv', riga72(526, 84, 388, 50, 'Vola(tweety)', V));
    s += gG('cvr', riga72(526, 84, 388, 50, 'Vola(tweety)', R));
    s += gG('cvg', riga72(526, 84, 388, 50, 'Vola(tweety)', G) + gT(900, 116, 'ritirata', 15, 700, GC.grigio, 'end'));
    s += '<path data-k="barra" d="M538 109 H680" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="' + GC.grigio + '" stroke-width="3"/>';
    s += gG('cnr', riga72(526, 148, 388, 50, '¬Vola(tweety)', R));
    s += gG('cno', riga72(526, 148, 388, 50, 'Tweety non vola', V));
    s += gG('contr', gPill(720, 250, 'contraddizione!', R, 18));
    // le derivazioni: dalla regola alla prima conclusione, dalla regola del pinguino alla seconda
    s += gFreccia('a1', 'M436 184 C478 184 478 109 512 109', gPunta(524, 109, 0), GC.navy);
    s += gFreccia('a2', 'M436 321 C484 321 478 173 512 173', gPunta(524, 173, 0), GC.navy);
    // Tweety: un uccello che al passo 2 si rivela un pinguino
    s += gG('tb', posa7(470, 458, 1.25, fermo7()), true) + gG('tp', posa7(470, 458, 1.15, pinguino7()));
    s += gT(530, 440, 'Tweety', 20, 700, GC.grigio, 'start');
    gTela(svg, 960, 480, s);
  });
  passiGsap('f-tweety', function (k, tl, gsap) {
    function freccia(n, t) { tl.to(k(n), { strokeDashoffset: 0, duration: 0.6 }, t); tl.to(k(n + 'p'), { opacity: 1, duration: 0.2 }, '>-0.05'); }
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.45 }, t); }
    gsap.set(k('contr'), { scale: 0.6, svgOrigin: '720 250' });
    gsap.set(k('tp'), { scale: 0.7, svgOrigin: '470 458' });
    // passo 1: modus ponens, Tweety vola
    freccia('a1', 's0'); entra('cv', '>'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    // passo 2: arriva il fatto nuovo; l'uccello è un pinguino
    entra('p1', 's1'); entra('p2', '>+0.1');
    tl.to(k('tb'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('tp'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, '>-0.1');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    // passo 3: la conclusione vecchia resta e arriva quella opposta: contraddizione
    freccia('a2', 's2'); entra('cnr', '>');
    tl.to(k('cv'), { opacity: 0, duration: 0.3 }, '>'); tl.to(k('cvr'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('contr'), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '>');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s3');
    // passo 4: la regola diventa di default e la conclusione vecchia si ritira
    tl.to(k('reg'), { opacity: 0, duration: 0.35 }, 's3'); tl.to(k('def'), { opacity: 1, duration: 0.35 }, '<');
    tl.to(k('contr', 'a1', 'a1p'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('cvr'), { opacity: 0, duration: 0.3 }, '<'); tl.to(k('cvg'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('barra'), { strokeDashoffset: 0, duration: 0.45 }, '>');
    tl.to(k('cnr'), { opacity: 0, duration: 0.3 }, '>'); tl.to(k('cno'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('s4');
  });

  /* ===================== 7.1 · un pappagallo vola? ===================== */
  // il pappagallo Polly: verde con la testa rossa e la coda blu, becco a uncino (piedi in 0,0)
  function pappagallo7() {
    return '<path d="M-8 -24 Q-20 -6 -22 8 L-12 8 Q-6 -8 2 -20 Z" fill="' + BL7[3] + '"/>' +
      '<path d="M-4 -16 V-2 M6 -16 V-2" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M-10 -1 H2 M0 -1 H12" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-38" rx="18" ry="25" fill="#16a34a"/><ellipse cx="6" cy="-33" rx="9" ry="16" fill="#86efac"/>' +
      '<ellipse cx="-7" cy="-37" rx="10" ry="19" fill="#15803d"/><path d="M-12 -24 Q-8 -14 -2 -20" stroke="' + BL7[2] + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="6" cy="-66" r="14" fill="#ef4444"/><circle cx="10" cy="-68" r="4.6" fill="#ffffff"/><circle cx="11" cy="-68" r="2.1" fill="' + NERO7 + '"/>' +
      '<path d="M17 -71 Q31 -70 27 -55 Q24 -60 17 -60 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-linejoin="round"/>';
  }
  var NEG71 = ['¬Pinguino(polly)', '¬Struzzo(polly)', '¬Kiwi(polly)', '¬AlaRotta(polly)', '¬AppenaNato(polly)'];
  function testata71(x, w, testo) {
    return gR(x, 96, w, 344, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, 96, w, 46, 18, GC.navy) + gR(x, 124, w, 18, 0, GC.navy) +
      gT(x + w / 2, 126, testo, 16, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  costruisci('f-pappagallo', function (svg) {
    var V = GC.verde, G = ['#f1f5f9', '', '#cbd5e1', '#94a3b8'], s = '';
    // la regola classica, con le eccezioni nella condizione
    s += gG('rc', gT(480, 60, '∀x ( Uccello(x) ∧ ¬Pinguino(x) ∧ ¬Struzzo(x) ∧ ¬Kiwi(x) ∧ … → Vola(x) )', 22, 700, GC.navy), true);
    // Polly
    s += gR(30, 96, 200, 344, 18, '#f8fafc', '#e2e8f0', 1.5);
    s += posa7(130, 326, 2.1, pappagallo7()) + gT(130, 384, 'Polly', 22, 700, GC.ink) + gT(130, 408, 'pappagallo', 16, 600, GC.grigio);
    // base di conoscenza: il fatto e i fatti negativi
    s += testata71(250, 400, 'BASE DI CONOSCENZA');
    s += riga72(266, 156, 368, 40, 'Uccello(polly)', null, 'fatto');
    NEG71.forEach(function (t, i) { s += gG('m' + i, riga72(266, 208 + i * 45, 368, 38, t, AR7, 'fatto')); });
    // conclusioni e il conto dei fatti negativi
    s += testata71(670, 260, 'CONCLUSIONI');
    s += gG('cq', riga72(686, 156, 228, 44, 'Vola(polly)?', G), true);
    s += gG('cv', riga72(686, 156, 228, 44, 'Vola(polly)', V));
    s += gG('conto', gT(800, 304, 'fatti negativi', 16, 700, GC.grigio) + gT(800, 324, 'per un solo pappagallo', 16, 600, GC.grigio));
    s += gG('n5', gT(800, 280, '5', 60, 800, AR7[3]));
    s += gG('ogni', posa7(745, 398, 0.55, fermo7()) + posa7(800, 398, 0.55, fermo7()) + posa7(855, 398, 0.55, fermo7()) +
      gT(800, 426, '× ogni altro uccello', 16, 700, GC.sabbia[3]));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-pappagallo', function (k, tl, gsap) {
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(1.6)' }, t); }
    gsap.set(k('cv'), { scale: 0.85, svgOrigin: '800 178' });
    // passo 1: il primo fatto negativo
    entra('m0', 's0'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    // passo 2: gli altri quattro, uno dopo l'altro
    [1, 2, 3, 4].forEach(function (i, j) { entra('m' + i, j ? '>-0.15' : 's1'); });
    tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    // passo 3: la regola si applica; il conto e gli altri uccelli
    tl.to(k('cq'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('cv'), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '<');
    tl.fromTo(k('n5', 'conto'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, '>+0.1');
    tl.fromTo(k('ogni'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, '>+0.2');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s3');
  });

  /* ===================== 7.3 · aiuti comuni ===================== */
  // pannello con la testata blu notte (come «BASE DI CONOSCENZA» del 7.1)
  function pannello7(x, y, w, h, testo) {
    return gR(x, y, w, h, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, y, w, 46, 18, GC.navy) + gR(x, y + 28, w, 18, 0, GC.navy) +
      gT(x + w / 2, y + 30, testo, 15, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  // gettone con una formula, centrato in (x, y)
  function gettone7(x, y, t, tinta, size) {
    size = size || 18; var w = t.length * size * 0.58 + 28;
    return gR(x - w / 2, y - 19, w, 38, 12, '#ffffff', tinta[2], 2) + gT(x, y + size * 0.35, t, size, 700, tinta[3]);
  }
  function spunta7(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + GC.verde[2] + '"/><path d="M' + (x - 6) + ' ' + y + ' L' + (x - 1) + ' ' + (y + 5) +
      ' L' + (x + 7) + ' ' + (y - 5) + '" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function croce7(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + GC.rosso[2] + '"/><path d="M' + (x - 5) + ' ' + (y - 5) + ' L' + (x + 5) + ' ' + (y + 5) +
      ' M' + (x + 5) + ' ' + (y - 5) + ' L' + (x - 5) + ' ' + (y + 5) + '" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
  }
  var NO_IR = { immediateRender: false };
  function da7(a, b) { var o = {}; for (var k in a) o[k] = a[k]; for (var j in b) o[j] = b[j]; return o; }

  /* ===================== 7.3 · corretta e completa ===================== */
  // tabella: una riga per formula, a sinistra la conseguenza logica, a destra la derivazione
  var FORM74 = ['q', 'p ∧ q', 'p ∨ r', '¬q'];
  var CONS74 = ['vera in tutti i casi', 'vera in tutti i casi', 'vera in tutti i casi', 'falsa se p e q sono vere'];
  var DER74 = ['modus ponens', 'introduzione della congiunzione', 'introduzione della disgiunzione', 'nessuna catena di regole'];
  function Y74(i) { return 156 + i * 64; }
  function testata74(x, w, t1, t2) {
    return gR(x, 80, w, 60, 14, GC.navy) + gT(x + w / 2, 105, t1, 15, 700, '#ffffff', 'middle', ' letter-spacing="1.5"') + gT(x + w / 2, 127, t2, 13, 500, '#cbd5e1');
  }
  costruisci('f-corcom', function (svg) {
    var V = GC.verde, R = GC.rosso, s = '';
    s += gT(40, 52, 'Premesse:  p → q,  p', 22, 700, GC.navy, 'start');
    s += testata74(220, 320, 'È CONSEGUENZA LOGICA?', 'vera in ogni caso in cui lo sono le premesse') + testata74(600, 320, 'SI DIMOSTRA?', 'si ricava dalle premesse con le regole');
    FORM74.forEach(function (f, i) {
      var y = Y74(i), si = i < 3;
      s += gettone7(120, y + 28, f, si ? GC.blu : GC.blu);
      s += gR(220, y, 320, 56, 12, '#f8fafc', '#e2e8f0', 1.5) + gR(600, y, 320, 56, 12, '#f8fafc', '#e2e8f0', 1.5);
      s += gG('c' + i, (si ? spunta7(244, y + 28) : croce7(244, y + 28)) + gT(264, y + 34, CONS74[i], 16, 600, si ? V[3] : R[3], 'start'));
      s += gG('d' + i, (si ? spunta7(624, y + 28) : croce7(624, y + 28)) + gT(644, y + 34, DER74[i], 16, 600, si ? V[3] : R[3], 'start'));
      if (si) {
        s += gG('l' + i, gT(570, y + 37, '⟵', 26, 800, GC.navy));
        s += gG('r' + i, gT(570, y + 37, '⟶', 26, 800, GC.navy));
      }
      s += gG('u' + i, gT(570, y + 38, '=', 30, 800, V[3]));
    });
    s += gG('vc', gT(570, 438, 'Corretta: ciò che si dimostra è conseguenza logica', 18, 700, GC.navy));
    s += gG('vk', gT(570, 438, 'Completa: ogni conseguenza logica si dimostra', 18, 700, GC.navy));
    s += gG('vf', gT(570, 438, 'Corretta e completa: le due colonne coincidono', 18, 800, V[3]));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-corcom', function (k, tl) {
    function entra(nomi, t) { tl.fromTo(k.apply(null, nomi), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.25 }, t); }
    // passo 1 e 2: le due colonne, una riga dopo l'altra
    entra(['c0', 'c1', 'c2', 'c3'], 's0'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    entra(['d0', 'd1', 'd2', 'd3'], 's1'); tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    // passo 3: corretta, dalla derivazione alla conseguenza
    tl.fromTo(k('l0', 'l1', 'l2'), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.15 }, 's2');
    tl.to(k('vc'), { opacity: 1, duration: 0.3 }, '>'); tl.to({}, { duration: 0.2 }); tl.addLabel('s3');
    // passo 4: completa, dalla conseguenza alla derivazione
    tl.to(k('l0', 'l1', 'l2', 'vc'), { opacity: 0, duration: 0.25 }, 's3');
    tl.fromTo(k('r0', 'r1', 'r2'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.15 }, '>');
    tl.to(k('vk'), { opacity: 1, duration: 0.3 }, '>'); tl.to({}, { duration: 0.2 }); tl.addLabel('s4');
    // passo 5: le due colonne coincidono, anche dove la risposta è no
    tl.to(k('r0', 'r1', 'r2', 'vk'), { opacity: 0, duration: 0.25 }, 's4');
    [0, 1, 2, 3].forEach(function (i) {
      tl.fromTo(k('u' + i), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', svgOrigin: '570 ' + (Y74(i) + 28) }, i ? '>-0.18' : '>');
    });
    tl.to(k('vf'), { opacity: 1, duration: 0.3 }, '>');
    tl.addLabel('s5');
  });

  /* ===================== 7.3 · la frase di Gödel ===================== */
  function frase78(x, y, w, t, col) { return gT(x + w / 2, y, t, 17, 600, col || GC.ink); }
  costruisci('f-godel', function (svg) {
    var R = GC.rosso, Sa = GC.sabbia, s = '';
    // la frase che parla di sé
    s += gR(150, 24, 660, 70, 16, Sa[0], Sa[2], 2.5);
    s += gT(186, 68, 'G', 30, 800, Sa[3]) + gT(500, 66, '«Questa frase non si può dimostrare dagli assiomi»', 20, 700, GC.ink);
    // le due strade
    s += '<path d="M400 96 L250 128 M560 96 L710 128" stroke="' + GC.navy + '" stroke-width="2.5"/>';
    s += gR(40, 132, 420, 44, 12, GC.navy) + gT(250, 160, 'Se la teoria dimostra G', 17, 700, '#ffffff');
    s += gR(500, 132, 420, 44, 12, GC.navy) + gT(710, 160, 'Se la teoria non dimostra G', 17, 700, '#ffffff');
    s += gR(40, 184, 420, 150, 12, '#f8fafc', '#e2e8f0', 1.5) + gR(500, 184, 420, 150, 12, '#f8fafc', '#e2e8f0', 1.5);
    s += gG('s1', frase78(40, 216, 420, 'allora G è falsa') + frase78(40, 246, 420, 'la teoria ha dimostrato una cosa falsa') +
      croce7(110, 298) + gT(132, 304, 'impossibile, se le regole sono corrette', 16, 700, R[3], 'start'));
    s += gG('s2', frase78(500, 216, 420, 'allora ciò che G dice è vero') + frase78(500, 246, 420, 'G è vera') +
      gR(590, 280, 240, 38, 12, Sa[0], Sa[2], 2) + gT(710, 305, 'vera, ma non si dimostra', 16, 700, Sa[3]));
    // aggiungerla agli assiomi non basta
    s += gG('s3', gT(480, 370, 'Aggiungiamo G agli assiomi?', 17, 700, GC.navy) +
      gR(150, 384, 660, 60, 16, Sa[0], Sa[2], 2.5) + gT(186, 424, 'G′', 26, 800, Sa[3]) +
      gT(505, 421, '«Questa frase non si può dimostrare dai nuovi assiomi»', 18, 700, GC.ink));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-godel', function (k, tl) {
    tl.fromTo(k('s1'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, 's0'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    tl.fromTo(k('s2'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, 's1'); tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    tl.fromTo(k('s3'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, 's2'); tl.addLabel('s3');
  });

  /* ===================== 7.3 · cercare una dimostrazione ===================== */
  // ogni derivazione è la formula che ricava dalle premesse, con la regola usata; la croce dice «non è la conclusione»
  var SI76 = [['Uccello(tweety) ∧ Uccello(tweety)', 'introduzione della congiunzione'], ['Uccello(tweety) ∨ Pesce(tweety)', 'introduzione della disgiunzione'],
    ['Uccello(tweety) → Vola(tweety)', 'dal «per ogni»'], ['Vola(tweety)', 'modus ponens']];
  var NO76 = [['Uccello(tweety) ∧ Uccello(tweety)', 'introduzione della congiunzione'], ['Uccello(tweety) ∨ Pesce(tweety)', 'introduzione della disgiunzione'],
    ['Vola(tweety)', 'modus ponens'], ['Vola(tweety) ∨ Nuota(tweety)', 'introduzione della disgiunzione']];
  var GRANDI76 = ['100', '10 000', '1 000 000'];
  function Y76(i) { return 98 + i * 58; }
  function riga76(x, y, w, t, col) { return gR(x, y, w, 42, 10, '#ffffff', '#cbd5e1', 2) + gT(x + 14, y + 27, t, 16, 700, col || GC.ink, 'start'); }
  function deriv76(i, f) {
    var y = Y76(i);
    return gR(300, y, 390, 50, 10, '#ffffff', '#cbd5e1', 1.5) + gT(318, y + 31, String(i + 1), 15, 700, '#94a3b8') +
      gT(340, y + 23, f[0], 16, 700, GC.navy, 'start') + gT(340, y + 42, f[1], 12, 600, GC.grigio, 'start');
  }
  costruisci('f-cerca', function (svg) {
    var V = GC.verde, s = '';
    s += pannello7(30, 40, 250, 400, 'PREMESSE');
    s += riga76(42, 98, 226, '∀x (Uccello(x) → Vola(x))') + riga76(42, 150, 226, 'Uccello(tweety)');
    s += gT(155, 232, 'CONCLUSIONE', 13, 700, GC.grigio, 'middle', ' letter-spacing="1.5"');
    s += gG('k1', riga76(42, 246, 226, 'Vola(tweety)', V[3]), true) + gG('k2', riga76(42, 246, 226, 'Nuota(tweety)', GC.rosso[3]));
    s += pannello7(290, 40, 410, 400, 'DERIVAZIONI PROVATE');
    SI76.forEach(function (f, i) { s += gG('a' + i, deriv76(i, f) + (i < 3 ? croce7(668, Y76(i) + 25) : spunta7(668, Y76(i) + 25))); });
    NO76.forEach(function (f, i) { s += gG('b' + i, deriv76(i, f) + croce7(668, Y76(i) + 25)); });
    s += gG('b4', gT(495, Y76(4) + 30, '… e così via, senza fine', 17, 700, GC.grigio));
    s += gT(505, 424, 'provate:', 15, 600, GC.grigio, 'end');
    for (var i = 0; i <= 4; i++) s += gG('n' + i, gT(515, 425, String(i), 20, 800, GC.navy, 'start'), !i) + gG('m' + i, gT(515, 425, String(i), 20, 800, GC.navy, 'start'));
    GRANDI76.forEach(function (c, j) { s += gG('g' + j, gT(515, 425, c, 20, 800, GC.navy, 'start')); });
    s += pannello7(710, 40, 220, 400, 'RISPOSTA');
    s += gG('r0', gT(820, 260, '?', 70, 800, '#94a3b8'), true);
    s += gG('rS', gT(820, 260, 'sì', 70, 800, V[3]) + gT(820, 306, 'la conclusione segue', 15, 600, V[3]));
    s += gG('rN', gT(820, 260, '…', 70, 800, '#94a3b8') + gT(820, 306, 'nessuna risposta', 15, 600, GC.grigio));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-cerca', function (k, tl) {
    var i;
    function cambia(a, b, t) { tl.to(k(a), { opacity: 0, duration: 0.1 }, t); tl.to(k(b), { opacity: 1, duration: 0.1 }, '<'); }
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.3 }, t); }
    // passo 1: la conclusione segue, la quarta derivazione la ricava
    for (i = 0; i < 4; i++) { entra('a' + i, i ? '>+0.35' : 's0'); cambia('n' + i, 'n' + (i + 1), '<'); }
    cambia('r0', 'rS', '>+0.3');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    // passo 2: la conclusione non segue, il programma non smette mai di cercare
    tl.to(k('a0', 'a1', 'a2', 'a3', 'n4', 'rS', 'k1'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('k2', 'm0', 'r0'), { opacity: 1, duration: 0.3 }, 's1');
    for (i = 0; i < 4; i++) { entra('b' + i, i ? '>+0.3' : 's1+=0.5'); cambia('m' + i, 'm' + (i + 1), '<'); }
    entra('b4', '>+0.3');
    cambia('m4', 'g0', '>+0.3'); cambia('g0', 'g1', '>+0.4'); cambia('g1', 'g2', '>+0.4');
    cambia('r0', 'rN', '>+0.2');
    tl.addLabel('s2');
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
