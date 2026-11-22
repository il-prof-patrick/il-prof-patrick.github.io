/* Capitolo 4 · Implicazione e ragionamenti — animazioni a passi (GSAP) e widget.
   Gli schemi (4.1, 4.2, 4.3) sono SVG in linea scritti da disegni_cap04.py, nello stile infografica della pipeline di ML. */

  /* ===================== 4.4 · quale regola? / 4.6 · valido o fallacia? ===================== */
  widgetCarte('regole', '', [['modus ponens', 'Modus ponens'], ['modus tollens', 'Modus tollens'], ['sillogismo ipotetico', 'Sillogismo ipotetico'],
    ['sillogismo disgiuntivo', 'Sillogismo disgiuntivo'], ['eliminazione della congiunzione', 'Eliminazione della ∧']], null);
  widgetCarte('fallacie', '', [['valido', 'Valido'], ['fallacia', 'Fallacia']], null);

  /* ===================== 4.4 · l’indagine del detective ===================== */
  costruisci('f-detective', function (svg) {
    var A = GC.arancio;
    // scheda: base bianca, evidenza (sotto il testo), numero, formula, frase
    function scheda(x, y, num, formula, frase, col, luci) {
      return gR(x, y, 400, 80, 14, '#ffffff', '#e5e7eb', 1.5) + (luci || '') +
        '<circle cx="' + (x + 32) + '" cy="' + (y + 40) + '" r="18" fill="' + col + '"/>' + gT(x + 32, y + 46, num, 17, 700, '#ffffff') +
        gT(x + 64, y + 34, formula, 19, 700, GC.ink, 'start') + gT(x + 64, y + 60, frase, 15, 500, GC.muted, 'start');
    }
    function luce(k, x, y, t) { return gG(k, gR(x, y, 400, 80, 14, t[0], t[2], 3)); }
    var I = [[72, '1', 'porta ∨ finestra', 'entrato dalla porta o dalla finestra'], [162, '2', 'porta → serratura rotta', 'se dalla porta, serratura rotta'],
      [252, '3', '¬ serratura rotta', 'la serratura è intatta'], [342, '4', 'finestra → impronte', 'se dalla finestra, impronte in giardino']];
    var D = [[72, '5', '¬ porta', '<tspan font-style="italic">modus tollens</tspan> (2, 3)'], [162, '6', 'finestra', 'sillogismo disgiuntivo (1, 5)'],
      [252, '7', 'impronte in giardino', '<tspan font-style="italic">modus ponens</tspan> (4, 6)']];
    var s = gR(20, 20, 440, 430, 18, GC.blu[0], GC.blu[1]) + gT(44, 52, 'INDIZI (PREMESSE)', 15, 800, GC.blu[3], 'start', ' letter-spacing="1.5"') +
      gR(500, 20, 440, 430, 18, GC.viola[0], GC.viola[1]) + gT(524, 52, 'DERIVAZIONE', 15, 800, GC.viola[3], 'start', ' letter-spacing="1.5"');
    I.forEach(function (c, i) { s += scheda(40, c[0], c[1], c[2], c[3], GC.navy, luce('li' + (i + 1), 40, c[0], A)); });
    D.forEach(function (c, i) {
      var n = i + 5, luci = luce('ld' + n, 520, c[0], A) + (n === 7 ? luce('v7', 520, c[0], GC.verde) : '');
      s += gG('ph' + n, gR(520, c[0], 400, 80, 14, 'none', GC.viola[1], 2, ' stroke-dasharray="8 6"'), true);
      s += gG('c' + n, scheda(520, c[0], c[1], c[2], c[3], GC.viola[2], luci));
    });
    // frecce: da un indizio (bordo destro) alla scheda nuova (bordo sinistro); tra due schede della derivazione, a destra
    function daSx(k, ys, yt) { return gFreccia(k, 'M440 ' + ys + ' C480 ' + ys + ' 476 ' + yt + ' 510 ' + yt, 'M507 ' + (yt - 7) + ' L520 ' + yt + ' L507 ' + (yt + 7) + ' Z', A[2]); }
    function aDx(k, ys, yt) { return gFreccia(k, 'M920 ' + ys + ' C954 ' + ys + ' 954 ' + yt + ' 931 ' + yt, 'M933 ' + (yt - 7) + ' L920 ' + yt + ' L933 ' + (yt + 7) + ' Z', A[2]); }
    s += daSx('a1', 202, 102) + daSx('a2', 292, 122) + daSx('b1', 112, 202) + aDx('b2', 112, 202) + daSx('e1', 382, 292) + aDx('e2', 202, 292);
    s += gG('fine', gR(520, 352, 400, 80, 16, GC.verde[2]) + gIc('search', 566, 392, 32, '#ffffff') + gT(600, 400, 'Cercate in giardino!', 22, 800, '#ffffff', 'start'));
    gTela(svg, 960, 470, s);
  });
  passiGsap('f-detective', function (k, tl, gsap) {
    gsap.set(k('c5', 'c6', 'c7'), { x: -24 });
    gsap.set(k('c7'), { svgOrigin: '720 292' });   // perni in coordinate dell'svg: il riquadro della bbox non c'è se la copia non è ancora a schermo
    gsap.set(k('fine'), { y: 16 });
    var P = [[['li2', 'li3'], ['a1', 'a2'], 5], [['li1', 'ld5'], ['b1', 'b2'], 6], [['li4', 'ld6'], ['e1', 'e2'], 7]], prima = [];
    P.forEach(function (p, j) {
      var luci = k.apply(null, p[0]), fr = k.apply(null, p[1]), punte = k(p[1][0] + 'p', p[1][1] + 'p');
      if (prima.length) tl.to(prima, { opacity: 0, duration: 0.3 }, 's' + j);
      tl.to(luci, { opacity: 1, duration: 0.35, stagger: 0.18 }, 's' + j + '+=0.2');
      tl.to(fr, { strokeDashoffset: 0, duration: 0.6, stagger: 0.15 }, '>');
      tl.to(punte, { opacity: 1, duration: 0.15 }, '>-0.1');
      tl.to(k('ph' + p[2]), { opacity: 0, duration: 0.2 }, '<');
      tl.to(k('c' + p[2]), { opacity: 1, x: 0, duration: 0.55, ease: 'back.out(1.6)' }, '<');
      tl.to({}, { duration: 0.3 });
      tl.addLabel('s' + (j + 1));
      prima = luci.concat(fr, punte);
    });
    // passo 4: la conclusione si accende in verde e compare l'ordine al detective
    tl.to(prima, { opacity: 0, duration: 0.3 }, 's3');
    tl.to(k('v7'), { opacity: 1, duration: 0.4 }, 's3+=0.2');
    tl.to(k('c7'), { scale: 1.04, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.inOut' }, '<');
    tl.to(k('fine'), { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.7)' }, '>');
    tl.addLabel('s4');
  });

  /* ===================== 4.5 · i fagioli di Peirce ===================== */
  // sacco di tela aperto, con i fagioli bianchi che si vedono dalla bocca; (x, y) = centro del fondo, k = scala
  function sacco(x, y, k) {
    var s = '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' +
      '<path d="M-48 0 C-64 -46 -54 -100 -34 -124 L34 -124 C54 -100 64 -46 48 0 Z" fill="#d8b98a" stroke="#a07c46" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-30 -96 q8 40 -4 84 M22 -100 q10 44 2 88" fill="none" stroke="#c4a372" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-124" rx="38" ry="11" fill="#c49f6a" stroke="#a07c46" stroke-width="2"/><ellipse cx="0" cy="-124" rx="30" ry="6.5" fill="#6f5333"/>';
    [[-16, -126, 20], [-4, -128, -30], [9, -126, 10], [20, -124, -15], [2, -122, 60]].forEach(function (f) { s += fagiolo(f[0], f[1], f[2]); });
    return s + '</g>';
  }
  // un fagiolo a forma di rene
  function fagiolo(x, y, rot, colore) {
    return '<path d="M-8 0 C-8 -6 8 -6 8 0 C8 5 3 5.5 0 3 C-3 5.5 -8 5 -8 0 Z" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')" fill="' + (colore || '#fbfaf3') +
      '" stroke="' + (colore ? '#2a211c' : '#b3a994') + '" stroke-width="1.2"/>';
  }
  costruisci('f-fagioli', function (svg) {
    svg.parentNode.setAttribute('data-pari', '');   // i tre passi sono alla pari: l'ultimo non è una conclusione (niente descrizione verde)
    var V = GC.verde, A = GC.arancio, s = '';
    // il tavolo, il sacco, la manciata (disegno centrato nella colonna sinistra)
    s += '<g transform="translate(-2 20)">';
    s += gR(16, 270, 248, 12, 3, '#b98b5a') + '<path d="M40 282 V326 M240 282 V326" stroke="#8d6640" stroke-width="8" stroke-linecap="round"/>';
    s += gG('altro', '<g opacity=".55">' + sacco(238, 270, 0.5) + '</g>' + gT(240, 182, 'un altro sacco?', 14, 700, A[3]));
    s += sacco(92, 270, 1);
    [[156, 262, 10], [171, 263, -20], [186, 262, 30], [200, 263, -5], [163, 254, -35], [178, 254, 15], [193, 255, -25], [178, 246, 40]].forEach(function (f) { s += fagiolo(f[0], f[1], f[2]); });
    // passo 1: il risultato riguarda la manciata; passo 2: la regola riguarda tutto il sacco (e potrebbe esserci un fagiolo nero)
    s += '<ellipse data-k="anello" cx="178" cy="255" rx="36" ry="21" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="' + V[2] + '" stroke-width="3"/>';
    s += gG('tutto', '<ellipse cx="92" cy="206" rx="66" ry="80" fill="none" stroke="' + A[2] + '" stroke-width="3" stroke-dasharray="8 6"/>');
    s += gG('nero', '<g opacity=".8">' + fagiolo(86, 240, 20, '#3d302a') + '</g>' + gT(108, 248, '?', 22, 800, A[3]));
    // il caso: i fagioli vengono dal sacco (dato nei passi 1 e 2, solo un'ipotesi nel passo 3)
    s += gFreccia('fr', 'M128 144 C168 144 186 188 183 226', 'M176 224 L183 238 L190 224 Z', '#64748b');
    s += gG('frd', '<path d="M128 144 C168 144 186 188 183 226" fill="none" stroke="' + A[2] + '" stroke-width="3" stroke-dasharray="7 5"/><path d="M176 224 L183 238 L190 224 Z" fill="' + A[2] + '"/>' +
      '<circle cx="154" cy="151" r="14" fill="' + A[2] + '"/>' + gT(154, 158, '?', 18, 800, '#ffffff'));
    s += '</g>';
    // i tre ragionamenti, alla pari: l'indicatore scorre su quello del passo
    var NOMI = ['DEDUZIONE', 'INDUZIONE', 'ABDUZIONE'];
    NOMI.forEach(function (n, i) { s += gR(350 + i * 202, 18, 186, 40, 20, '#f8fafc', '#cbd5e1', 1.5) + gT(443 + i * 202, 44, n, 15, 800, GC.grigio, 'middle', ' letter-spacing="1.2"'); });
    s += '<g data-k="ind" opacity="0"><rect data-k="indr" x="350" y="18" width="186" height="40" rx="20" fill="' + V[0] + '" stroke="' + V[2] + '" stroke-width="2.5"/></g>';
    NOMI.forEach(function (n, i) { s += gG('tt' + (i + 1), gT(443 + i * 202, 44, n, 15, 800, i ? A[3] : V[3], 'middle', ' letter-spacing="1.2"')); });
    // le tre schede: in ogni passo due sono date e la terza si ricava
    var SC = [['REGOLA', 'scroll-text', 'tutti i fagioli di questo sacco sono bianchi', GC.viola, A], ['CASO', 'package-open', 'questi fagioli vengono da questo sacco', GC.blu, A],
      ['RISULTATO', 'bean', 'questi fagioli sono bianchi', GC.sabbia, V]];
    SC.forEach(function (c, i) {
      var y = 80 + i * 120, t = c[4];
      s += gR(350, y, 590, 100, 18, '#ffffff', '#cbd5e1', 2) + gG('ov' + i, gR(350, y, 590, 100, 18, t[0], t[2], 3));
      s += gR(370, y + 18, 64, 64, 14, c[3][0]) + gIc(c[1], 402, y + 50, 32, c[3][3]);
      s += gT(454, y + 38, c[0], 14, 800, GC.grigio, 'start', ' letter-spacing="1.5"');
      s += gG('tx' + i, gT(454, y + 72, c[2], 19, 600, GC.ink, 'start')) + gG('tc' + i, gT(454, y + 72, c[2], 19, 700, t[3], 'start'));
      s += gG('dt' + i, gT(918, y + 38, 'dato', 14, 700, GC.grigio, 'end'));
      s += gG('pl' + i, gPill(i === 2 ? 872 : 860, y + 33, i === 2 ? 'certo' : 'probabile', t));
    });
    // frecce sul bordo sinistro delle schede: dalle due date a quella che si ricava (la più lontana gira più larga)
    function arco(kk, ys, yt, off, col) {
      var bx = 322 - Math.abs(ys - yt) * 0.1, ye = yt + off;
      return gFreccia(kk, 'M349 ' + ys + ' C' + bx + ' ' + ys + ' ' + bx + ' ' + ye + ' 338 ' + ye, 'M336 ' + (ye - 7) + ' L349 ' + ye + ' L336 ' + (ye + 7) + ' Z', col);
    }
    s += arco('a1', 130, 370, 10, V[2]) + arco('a2', 250, 370, -10, V[2]) + arco('b1', 250, 130, 10, A[2]) + arco('b2', 370, 130, -10, A[2]) +
      arco('c1', 130, 250, -10, A[2]) + arco('c2', 370, 250, 10, A[2]);
    gTela(svg, 960, 440, s);
  });
  passiGsap('f-fagioli', function (k, tl, gsap) {
    var V = GC.verde, A = GC.arancio;
    gsap.set(k('ind'), { scale: 0.9, svgOrigin: '443 38' });
    [['pl0', '860 113'], ['pl1', '860 233'], ['pl2', '872 353'], ['tutto', '90 226']].forEach(function (o) { gsap.set(k(o[0]), { scale: 0.6, svgOrigin: o[1] }); });
    gsap.set(k('nero'), { y: -70 });
    function ricava(c, frecce, t0) {   // la scheda c si ricava: frecce, evidenza, testo colorato, etichetta
      tl.to(k.apply(null, frecce), { strokeDashoffset: 0, duration: 0.6, stagger: 0.15 }, t0);
      tl.to(k(frecce[0] + 'p', frecce[1] + 'p'), { opacity: 1, duration: 0.15 }, '>-0.1');
      tl.to(k('ov' + c, 'tc' + c), { opacity: 1, duration: 0.35 }, '>');
      tl.to(k('pl' + c), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '<+0.15');
    }
    function via(nomi, t0) { tl.to(k.apply(null, nomi), { opacity: 0, duration: 0.3 }, t0); }
    // passo 1 · deduzione: regola e caso dati, il risultato è certo
    tl.to(k('ind'), { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }, 's0');
    tl.to(k('tt1'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('tx0', 'dt0', 'tx1', 'dt1'), { opacity: 1, duration: 0.35, stagger: 0.08 }, '>-0.1');
    tl.to(k('fr'), { strokeDashoffset: 0, duration: 0.5 }, '<');
    tl.to(k('frp'), { opacity: 1, duration: 0.15 }, '>-0.1');
    ricava(2, ['a1', 'a2'], '>');
    tl.to(k('anello'), { strokeDashoffset: 0, duration: 0.5 }, '<');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2 · induzione: caso e risultato dati, la regola è solo probabile
    via(['a1', 'a1p', 'a2', 'a2p', 'ov2', 'tc2', 'pl2', 'tt1', 'dt0', 'tx0'], 's1');
    tl.to(k('anello'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('ind'), { x: 202, duration: 0.6 }, 's1');
    tl.fromTo(k('indr'), { attr: { fill: V[0], stroke: V[2] } }, { attr: { fill: A[0], stroke: A[2] }, duration: 0.6, immediateRender: false }, 's1');
    tl.to(k('tt2'), { opacity: 1, duration: 0.3 }, 's1+=0.3');
    tl.to(k('tx2', 'dt2'), { opacity: 1, duration: 0.3 }, 's1');
    ricava(0, ['b1', 'b2'], 's1+=0.6');
    tl.to(k('tutto'), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, '<');
    tl.to(k('nero'), { opacity: 1, y: 0, duration: 0.7, ease: 'bounce.out' }, '>-0.1');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3 · abduzione: regola e risultato dati, il caso è un'ipotesi (forse un altro sacco)
    via(['b1', 'b1p', 'b2', 'b2p', 'ov0', 'tc0', 'pl0', 'tt2', 'tutto', 'nero', 'tx1', 'dt1', 'fr', 'frp'], 's2');
    tl.to(k('tx0', 'dt0'), { opacity: 1, duration: 0.3 }, 's2');
    tl.to(k('ind'), { x: 404, duration: 0.6 }, 's2');
    tl.to(k('tt3'), { opacity: 1, duration: 0.3 }, 's2+=0.3');
    ricava(1, ['c1', 'c2'], 's2+=0.6');
    tl.to(k('frd'), { opacity: 1, duration: 0.4 }, '<');
    tl.to(k('altro'), { opacity: 1, duration: 0.5 }, '>-0.1');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s3');
  });

  /* ===================== 4.5 · il tacchino induttivista ===================== */
  function tacchino(x, y) {
    var s = '';
    [-50, -25, 0, 25, 50].forEach(function (a, i) {
      var r = a * Math.PI / 180, ex = x - 26 + Math.sin(r) * 46, ey = y - 46 - Math.cos(r) * 46;
      s += '<path d="M' + (x - 26) + ' ' + (y - 40) + ' L' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="' + (i % 2 ? '#a4673a' : '#7a4a28') + '" stroke-width="16" stroke-linecap="round"/>';
    });
    s += '<ellipse cx="' + x + '" cy="' + (y - 34) + '" rx="34" ry="26" fill="#6b4226"/>';
    s += '<path d="M' + (x - 6) + ' ' + y + ' v14 M' + (x + 10) + ' ' + y + ' v14" stroke="#c98a2b" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M' + (x + 22) + ' ' + (y - 50) + ' q14 -10 14 -30" stroke="#6b4226" stroke-width="10" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="' + (x + 38) + '" cy="' + (y - 84) + '" r="11" fill="#9fb3c8"/>';
    s += '<circle cx="' + (x + 41) + '" cy="' + (y - 87) + '" r="3" fill="#fff"/><circle cx="' + (x + 41.5) + '" cy="' + (y - 86.6) + '" r="1.6" fill="#111827"/>';
    s += '<path d="M' + (x + 48) + ' ' + (y - 84) + ' l9 3 l-9 3 z" fill="#e2a33a"/>';
    s += '<path d="M' + (x + 46) + ' ' + (y - 79) + ' q4 12 -2 16" stroke="#c8352c" stroke-width="5" fill="none" stroke-linecap="round"/>';
    return s;
  }
  costruisci('f-tacchino', function (svg) {
    var R = GC.rosso, s = '';
    // la fattoria: cielo, prato, recinto
    s += gR(20, 20, 580, 400, 18, '#e0f2fe', '#bae6fd') + '<path d="M22 286 H598 V400 Q598 418 580 418 H40 Q22 418 22 400 Z" fill="#d9f99d"/>';
    [50, 150, 250, 350, 450, 550].forEach(function (x) { s += gR(x - 6, 196, 12, 104, 3, '#b98b5a'); });
    [218, 258].forEach(function (y) { s += gR(36, y, 528, 10, 3, '#c99c69'); });
    s += gG('tac', '<g transform="translate(196 392) scale(1.3)">' + tacchino(0, 0) + '</g>', true);
    // la ciotola: piena quando arriva il cibo
    s += gG('cibo', '<path d="M326 388 q36 -22 72 0 z" fill="#e2a33a"/>') + '<path d="M318 386 h88 l-11 22 h-66 z" fill="#64748b"/>';
    s += gG('cont', '<g transform="translate(462 410) scale(1.15)">' + personaFumetto('uomo') + '</g>');
    // il fumetto del tacchino e il passo 4
    s += gG('fum', gR(40, 150, 420, 56, 28, '#ffffff', '#94a3b8', 2) + '<path d="M226 204 L240 244 L252 204" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M226 203 H252" stroke="#ffffff" stroke-width="3"/>' + gT(250, 185, '«Ogni giorno alle 9 mi danno da mangiare»', 17, 600, GC.ink));
    s += gG('niente', gR(160, 90, 300, 48, 24, R[2]) + gT(310, 121, 'ore 9: il cibo non arriva', 18, 800, '#ffffff'));
    // calendario e orologio
    s += gR(620, 20, 150, 140, 14, '#ffffff', '#cbd5e1') + '<path d="M620 54 V34 Q620 20 634 20 H756 Q770 20 770 34 V54 Z" fill="' + R[2] + '"/>' + gT(695, 43, 'GIORNO', 14, 800, '#ffffff', 'middle', ' letter-spacing="1.5"');
    s += '<text data-k="num" x="695" y="126" font-size="46" font-weight="800" fill="' + GC.ink + '" text-anchor="middle"></text>';
    s += gR(790, 20, 150, 140, 14, '#ffffff', '#cbd5e1') + '<circle cx="865" cy="76" r="38" fill="#f8fafc" stroke="' + GC.navy + '" stroke-width="3"/>';
    for (var h = 0; h < 12; h++) { var a = h * Math.PI / 6; s += '<path d="M' + (865 + Math.sin(a) * 31).toFixed(1) + ' ' + (76 - Math.cos(a) * 31).toFixed(1) + ' L' + (865 + Math.sin(a) * 35).toFixed(1) + ' ' + (76 - Math.cos(a) * 35).toFixed(1) + '" stroke="' + GC.navy + '" stroke-width="2"/>'; }
    s += '<path d="M865 76 H844 M865 76 V48" stroke="' + GC.navy + '" stroke-width="4" stroke-linecap="round"/><circle cx="865" cy="76" r="4" fill="' + GC.navy + '"/>' + gT(865, 144, 'ore 9:00', 16, 700, GC.muted);
    // passo 2: con la pioggia, con il sole, di domenica, il cibo arriva sempre
    s += gR(620, 176, 320, 110, 14, '#ffffff', '#cbd5e1');
    s += gG('m1', gIc('cloud-rain', 670, 214, 36, GC.blu[2])) + gG('m2', gIc('sun', 732, 214, 36, '#f59e0b')) + gG('m3', gT(830, 221, 'domenica', 18, 700, GC.muted));
    s += gG('m4', gT(780, 264, 'il cibo arriva sempre alle 9', 16, 500, GC.muted));
    s += gG('nat', gR(620, 176, 320, 110, 14, R[0], R[2], 3) + gIc('utensils', 676, 231, 40, R[3]) + gT(718, 225, 'il pranzo', 20, 800, R[3], 'start') + gT(718, 251, 'di Natale', 20, 800, R[3], 'start'));
    // la barra: quanto è sicuro il tacchino
    s += gR(620, 302, 320, 118, 14, '#ffffff', '#cbd5e1') + gT(640, 336, 'QUANTO È SICURO IL TACCHINO', 13, 800, GC.grigio, 'start', ' letter-spacing="1"');
    s += gR(640, 354, 280, 28, 14, '#f1f5f9', '#cbd5e1', 1.5) + '<rect data-k="barra" x="642" y="356" width="0" height="24" rx="12" fill="' + GC.verde[2] + '"/>';
    s += gT(642, 404, 'poco', 13, 600, GC.grigio, 'start') + gT(918, 404, 'del tutto', 13, 600, GC.grigio, 'end');
    gTela(svg, 960, 440, s);
  });
  passiGsap('f-tacchino', function (k, tl, gsap) {
    var num = k('num')[0], barra = k('barra'), giorno = { v: 0 };
    function scrivi() {   // il calendario: vuoto, poi il giorno contato, poi il 24 dicembre in rosso
      var v = giorno.v, natale = v > 300.5;
      num.textContent = v < 0.5 ? '' : natale ? '24 dic' : Math.round(v);
      num.setAttribute('font-size', natale ? 32 : 46); num.setAttribute('fill', natale ? GC.rosso[3] : GC.ink);
    }
    function conta(fino, dur, t0) { tl.fromTo(giorno, { v: giorno.fine || 0 }, { v: fino, duration: dur, ease: 'power1.inOut', onUpdate: scrivi, immediateRender: false }, t0); giorno.fine = fino; }
    function riempi(da, a, t0, colore) {
      tl.fromTo(barra, { attr: { width: da, fill: GC.verde[2] } }, { attr: { width: a, fill: colore || GC.verde[2] }, duration: colore ? 0.5 : 0.8, ease: colore ? 'power3.in' : 'power2.out', immediateRender: false }, t0);
    }
    gsap.set(k('cont'), { x: 110 });
    gsap.set(k('cibo'), { scaleY: 0, svgOrigin: '362 388' });
    [['m1', '670 214'], ['m2', '732 214'], ['m3', '830 215'], ['fum', '250 206'], ['nat', '780 231']].forEach(function (o) { gsap.set(k(o[0]), { scale: 0.6, svgOrigin: o[1] }); });
    gsap.set(num, { svgOrigin: '695 110' });
    gsap.set(k('niente'), { y: -10 });
    // passo 1: giorno 1, alle 9 arriva il contadino con il cibo
    conta(1, 0.01, 's0');
    tl.fromTo(num, { scaleY: 0.2 }, { scaleY: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, 's0');
    tl.to(k('cont'), { opacity: 1, x: 0, duration: 1.1, ease: 'power2.out' }, 's0+=0.2');
    tl.to(k('cont'), { y: -4, duration: 0.14, repeat: 5, yoyo: true, ease: 'sine.inOut' }, '<');
    tl.to(k('cibo'), { opacity: 1, scaleY: 1, duration: 0.4, ease: 'back.out(2)' }, '>');
    riempi(0, 24, '<');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: i giorni scorrono, con la pioggia, il sole, la domenica
    conta(50, 2, 's1');
    tl.to(k('m1', 'm2', 'm3'), { opacity: 1, scale: 1, duration: 0.4, stagger: 0.45, ease: 'back.out(2)' }, 's1+=0.2');
    tl.to(k('m4'), { opacity: 1, duration: 0.4 }, '>');
    tl.to(k('tac'), { y: -10, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, 's1+=1.2');
    riempi(24, 128, 's1+=0.4');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: giorno 300, la regola del tacchino
    tl.to(k('m1', 'm2', 'm3', 'm4'), { opacity: 0, duration: 0.3 }, 's2');
    conta(300, 1.4, 's2');
    riempi(128, 236, 's2+=0.3');
    tl.to(k('fum'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, 's2+=1.1');
    tl.to({}, { duration: 0.4 }); tl.addLabel('s3');
    // passo 4: la vigilia di Natale il cibo non arriva
    tl.to(k('fum'), { opacity: 0, duration: 0.3 }, 's3');
    conta(301, 0.01, 's3+=0.3');
    tl.fromTo(num, { scaleY: 0.2 }, { scaleY: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, 's3+=0.3');
    tl.to(k('cont'), { opacity: 0, x: 110, duration: 0.8, ease: 'power2.in' }, 's3+=0.2');
    tl.to(k('cibo'), { opacity: 0, scaleY: 0, duration: 0.3 }, '<');
    tl.to(k('niente'), { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }, 's3+=0.8');
    riempi(236, 6, 's3+=1', GC.rosso[2]);
    tl.to(k('tac'), { opacity: 0, y: 14, duration: 0.6 }, 's3+=1.5');
    tl.to(k('nat'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>-0.2');
    tl.addLabel('s4');
  });
