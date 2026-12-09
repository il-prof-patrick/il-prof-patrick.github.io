/* Capitolo 4 · I dispositivi di rete — animazioni a passi e widget */
(function () {
  'use strict';
  var W = window.WIDGET, K = window.SCENA, S = K.S, pa = K.pa, costruisci = K.costruisci;

  // un dispositivo: disegnato (computer, modem, switch…) con il nome accanto; le reti restano riquadri
  var GLIFI = { PC: 'computer', computer: 'computer', modem: 'modem', switch: 'switch', hub: 'switch', telefono: 'telefono', portatile: 'portatile', console: 'computer', 'smart TV': 'computer', Internet: 'nuvola' };
  function nodo(A, x, y, w, h, nome, sotto, cls, o) {
    var tipo = GLIFI[nome.split(' ')[0]] || GLIFI[nome], on = cls && cls.indexOf('attivo') >= 0;
    if (tipo) {
      // il dispositivo al centro del suo spazio, il nome fuori: a sinistra, a destra o sotto (o.et)
      o = o || {}; var cx = x + w / 2, cy = y + h / 2, sc = Math.min(1, (h + 6) / 56);
      var et = o.et || (w >= 110 ? 'sotto' : (cx < 360 ? 'sx' : 'dx'));
      A.box(cx - 32 * sc, cy - 28 * sc, 64 * sc, 56 * sc, 'nodo-sfondo', o);
      A.disp(tipo, cx, cy, Object.assign({ s: sc, attivo: on }, o));
      var cl = on ? 't-b' : 't', dx = 38 * sc;
      if (et === 'sotto') { A.txt(cx, cy + 30 * sc + 14, nome, cl, o); if (sotto) A.txt(cx, cy + 30 * sc + 29, sotto, 't-m', o); }
      else { var ax = et === 'sx' ? cx - dx : cx + dx, an = et === 'sx' ? 'end' : 'start';
        A.txt(ax, cy + (sotto ? -1 : 5), nome, cl, o, an); if (sotto) A.txt(ax, cy + 15, sotto, 't-m', o, an); }
      return;
    }
    A.box(x, y, w, h, cls || 'nodo', o);
    A.txt(x + w / 2, y + (sotto ? h / 2 - 1 : h / 2 + 5), nome, on ? 't-on' : 't', o);
    if (sotto) A.txt(x + w / 2, y + h / 2 + 15, sotto, on ? 't-on' : 't-m', o).style.cssText = on ? 'font-weight:400;font-size:12px' : '';
  }
  function croce(A, x, y, o) { var g = A.g(o); A.path('M' + (x - 10) + ' ' + (y - 10) + ' L' + (x + 10) + ' ' + (y + 10) + ' M' + (x + 10) + ' ' + (y - 10) + ' L' + (x - 10) + ' ' + (y + 10), 'lin err', {}, null, g).style.cssText = 'stroke-dasharray:none;stroke-width:4'; return g; }

  /* 4.1 · MAC e IP */
  costruisci('f-mac', function (svg, A) {
    A.box(20, 120, 300, 110, 'fondo'); A.txt(170, 142, 'RETE DI CASA', 't-eti');
    A.box(400, 120, 300, 110, 'fondo'); A.txt(550, 142, 'RETE DELLA SCUOLA', 't-eti');
    A.via('mac-a', 'M360 50 L170 182'); A.via('mac-b', 'M170 182 L550 182');
    function telefono(g) {
      K.glifo(g, 'telefono', -74, 0, { s: .85, attivo: true });
      S(g, 'rect', { x: -54, y: -13, width: 156, height: 26, rx: 5, 'class': 'nodo' });
      S(g, 'text', { x: 24, y: 5, 'text-anchor': 'middle', 'class': 't-b', style: 'font:600 12px var(--font-mono)' }, 'MAC 3C:22:FB:7A:10:9E');
    }
    var g0 = A.g({ p: 0, f: 0 }); g0.setAttribute('transform', 'translate(360,50)'); telefono(g0);
    var g1 = A.g({ p: 1, f: 1, rotta: '#mac-a', resta: true, d: 1500 }); g1.setAttribute('class', 'pk'); g1.style.filter = 'none'; telefono(g1);
    var g2 = A.g({ p: 2, rotta: '#mac-b', resta: true, d: 1800 }); g2.setAttribute('class', 'pk'); g2.style.filter = 'none'; telefono(g2);
    A.box(95, 212, 150, 26, 'nodo evid', { p: 1, f: 1, r: 1500 }); A.txt(170, 230, 'IP 192.168.1.4', 't-b', { p: 1, f: 1, r: 1500 });
    A.box(475, 212, 150, 26, 'nodo evid', { p: 2, r: 1800 }); A.txt(550, 230, 'IP 10.0.5.27', 't-b', { p: 2, r: 1800 });
    A.txt(550, 262, 'stesso MAC, IP diverso', 't-a', { p: 2, f: 2, r: 2000 });
    A.box(20, 248, 330, 34, 'nodo', { p: 3 }); A.txt(185, 270, 'MAC = codice fiscale: chi sei', 't', { p: 3 });
    A.box(370, 248, 330, 34, 'nodo evid', { p: 3, r: 300 }); A.txt(535, 270, 'IP = indirizzo di casa: dove sei', 't-b', { p: 3, r: 300 });
  });

  /* 4.2 · hub e switch */
  costruisci('f-hub', function (svg, A) {
    var C = { x: 360, y: 140 }, P = { A: [90, 50], B: [630, 50], C: [90, 230], D: [630, 230] };
    Object.keys(P).forEach(function (k) {
      var p = P[k]; A.path('M' + p[0] + ' ' + p[1] + ' L' + C.x + ' ' + C.y);
      A.via('h-' + k + 'c', 'M' + p[0] + ' ' + p[1] + ' L' + C.x + ' ' + C.y); A.via('h-c' + k, 'M' + C.x + ' ' + C.y + ' L' + p[0] + ' ' + p[1]);
      nodo(A, p[0] - 45, p[1] - 22, 90, 44, 'PC ' + k, null, k === 'A' ? 'nodo attivo' : 'nodo');
    });
    A.box(306, 122, 108, 46, 'nodo-sfondo'); A.disp('switch', 360, 140, { f: 3 }); A.txt(360, 172, 'hub', 't', { p: 0, f: 3 });
    A.disp('switch', 360, 140, { p: 4, attivo: true }); A.txt(360, 172, 'switch', 't-b', { p: 4 });
    // 1: A invia a C, arriva all'hub
    A.pk('h-Ac', { p: 1, f: 1, resta: true }, 'per C');
    // 2: l'hub ripete su tutte le porte
    ['B', 'C', 'D'].forEach(function (k) { A.pk('h-c' + k, { p: 2, f: 2, resta: true }, 'per C'); });
    A.txt(630, 100, 'non è per me: scartato', 't-e', { p: 2, f: 2, r: 1500 }); A.txt(630, 280, 'non è per me: scartato', 't-e', { p: 2, f: 2, r: 1500 });
    A.txt(90, 280, 'ricevuto', 't-a', { p: 2, f: 2, r: 1500 });
    // 3: A e B insieme: collisione
    A.pk('h-Ac', { p: 3, f: 3, resta: true, d: 1200 }, 'A'); A.pk('h-Bc', { p: 3, f: 3, resta: true, d: 1200 }, 'B', 'pkt-ok');
    croce(A, 360, 100, { p: 3, f: 3, r: 1250 }); A.txt(360, 80, 'collisione: due messaggi persi', 't-e', { p: 3, f: 3, r: 1250 });
    // 4: con lo switch va solo a C
    A.pk('h-Ac', { p: 4, d: 1100 }, 'per C'); A.pk('h-cC', { p: 4, f: 4, resta: true, r: 1150, d: 1100 }, 'per C');
    A.txt(360, 285, 'B e D non ricevono niente', 't-a', { p: 4, f: 4, r: 2300 });
    // 5: due conversazioni insieme
    A.pk('h-Ac', { p: 5, d: 1100 }, 'per C'); A.pk('h-cC', { p: 5, resta: true, r: 1150, d: 1100 }, 'per C');
    A.pk('h-Bc', { p: 5, d: 1100 }, 'per D', 'pkt-ok'); A.pk('h-cD', { p: 5, resta: true, r: 1150, d: 1100 }, 'per D', 'pkt-ok');
    A.txt(360, 285, 'due conversazioni nello stesso momento', 't-b', { p: 5, r: 2300 });
  });

  /* 4.2 · la tabella MAC dello switch */
  costruisci('f-tabmac', function (svg, A) {
    var C = { x: 235, y: 140 }, P = { A: [105, 45, 1], B: [380, 45, 2], C: [105, 235, 3], D: [380, 235, 4] };
    Object.keys(P).forEach(function (k) {
      var p = P[k]; A.path('M' + p[0] + ' ' + p[1] + ' L' + C.x + ' ' + C.y);
      A.via('t-' + k + 'c', 'M' + p[0] + ' ' + p[1] + ' L' + C.x + ' ' + C.y); A.via('t-c' + k, 'M' + C.x + ' ' + C.y + ' L' + p[0] + ' ' + p[1]);
      nodo(A, p[0] - 45, p[1] - 22, 90, 44, 'PC ' + k);
      A.txt(C.x + (p[0] < C.x ? -78 : 78), C.y + (p[1] < C.y ? -24 : 34), 'porta ' + p[2], 't-s');
    });
    nodo(A, 175, 118, 120, 44, 'switch', null, 'nodo attivo');
    A.txt(500, 40, 'TABELLA MAC–PORTA', 't-eti', {}, 'start');
    A.box(500, 52, 210, 120, 'nodo');
    A.txt(605, 116, 'vuota', 't-m', { p: 0, f: 0 });
    // 1: A invia a C, lo switch non conosce C: manda a tutti, ma impara A
    A.pk('t-Ac', { p: 1, d: 1000 }, 'per C');
    ['B', 'C', 'D'].forEach(function (k) { A.pk('t-c' + k, { p: 1, f: 1, resta: true, r: 1050, d: 1000 }, 'per C'); });
    A.txt(400, 15, 'C sconosciuto: invio a tutti', 't-a', { p: 1, f: 1, r: 1050 });
    A.box(508, 60, 194, 30, 'nodo evid', { p: 1, r: 900 }); A.txt(605, 80, 'MAC di A → porta 1', 't-b', { p: 1, r: 900 });
    // 2: C risponde ad A: A è noto, va solo alla porta 1; impara C
    A.pk('t-Cc', { p: 2, d: 1000 }, 'per A'); A.pk('t-cA', { p: 2, f: 2, resta: true, r: 1050, d: 1000 }, 'per A');
    A.txt(400, 15, 'A è in tabella: solo porta 1', 't-b', { p: 2, f: 2, r: 1050 });
    A.box(508, 96, 194, 30, 'nodo evid', { p: 2, r: 900 }); A.txt(605, 116, 'MAC di C → porta 3', 't-b', { p: 2, r: 900 });
    // 3: A invia di nuovo a C: diretto
    A.pk('t-Ac', { p: 3, d: 1000 }, 'per C'); A.pk('t-cC', { p: 3, resta: true, r: 1050, d: 1000 }, 'per C');
    A.txt(605, 200, 'consegna diretta,', 't-a', { p: 3, r: 2100 }); A.txt(605, 218, 'senza disturbare B e D', 't-a', { p: 3, r: 2100 });
  });

  /* 4.3 · il router */
  costruisci('f-router', function (svg, A) {
    var R = { r1: [210, 140], r2: [370, 60], r3: [370, 220], r4: [530, 140] };
    function linea(a, b) { A.path('M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1]); }
    linea([140, 140], R.r1); linea(R.r1, R.r2); linea(R.r1, R.r3); linea(R.r2, R.r4); linea(R.r3, R.r4); linea(R.r4, [575, 140]); linea(R.r2, [455, 30]);
    nodo(A, 20, 110, 120, 60, 'rete di casa', 'LAN'); nodo(A, 575, 110, 140, 60, 'rete della scuola', 'LAN');
    nodo(A, 455, 10, 150, 40, 'rete di un ufficio');
    Object.keys(R).forEach(function (k) { S(svg, 'circle', { cx: R[k][0], cy: R[k][1], r: 24, 'class': 'nodo-sfondo' }); A.disp('router', R[k][0], R[k][1] + 4, { s: .62 }); A.txt(R[k][0], R[k][1] + 30, k.toUpperCase(), 't-s'); });
    A.via('ro1', 'M140 140 L210 140'); A.via('ro2', 'M210 140 L370 220'); A.via('ro3', 'M370 220 L530 140'); A.via('ro4', 'M530 140 L575 140');
    A.pk('ro1', { p: 1, f: 1, resta: true, d: 1000 }, '→ scuola');
    A.box(20, 200, 150, 50, 'nodo evid', { p: 1, f: 3, r: 1000 }); A.txt(95, 220, 'tabella di R1', 't-s', { p: 1, f: 3, r: 1000 }); A.txt(95, 240, 'scuola → via R3', 't-b', { p: 1, f: 3, r: 1000 });
    A.pk('ro2', { p: 2, d: 1300 }, '→ scuola'); A.pk('ro3', { p: 2, f: 2, resta: true, r: 1350, d: 1300 }, '→ scuola');
    A.pk('ro4', { p: 3, d: 700 }, '→ scuola');
    S(svg, 'rect', Object.assign({ x: 569, y: 104, width: 148, height: 72, rx: 2, 'class': 'anello' }, pa({ p: 3, f: 3, r: 750 })));
    croce(A, 320, 195, { p: 4 });
    A.box(20, 200, 150, 50, 'nodo evid', { p: 4, r: 500 }); A.txt(95, 220, 'tabella di R1', 't-s', { p: 4, r: 500 }); A.txt(95, 240, 'scuola → via R2', 't-b', { p: 4, r: 500 });
    A.via('ro5', 'M140 140 L210 140 L370 60 L530 140 L575 140');
    A.pk('ro5', { p: 4, r: 1200, d: 3000 }, '→ scuola');
    S(svg, 'rect', Object.assign({ x: 569, y: 104, width: 148, height: 72, rx: 2, 'class': 'anello' }, pa({ p: 4, r: 4250 })));
  });

  /* 4.4 · modulazione e demodulazione */
  costruisci('f-modem', function (svg, A) {
    nodo(A, 10, 60, 90, 50, 'computer', null, null, { et: 'sotto' }); nodo(A, 140, 60, 90, 50, 'modem', null, 'nodo attivo', { et: 'sotto' });
    nodo(A, 490, 60, 90, 50, 'modem', null, 'nodo attivo', { et: 'sotto' }); nodo(A, 620, 60, 90, 50, 'computer', null, null, { et: 'sotto' });
    A.path('M100 85 L140 85'); A.path('M580 85 L620 85'); A.path('M230 85 L490 85');
    A.txt(360, 74, 'LINEA DELL’OPERATORE', 't-eti');
    ['1', '0', '1', '1', '0'].forEach(function (b, k) { A.txt(28 + k * 14, 170, b, 't-mono', { p: 1, r: k * 150 }, 'start'); });
    A.txt(10, 192, 'bit dal computer', 't-m', { p: 1 }, 'start');
    function onda(x0, y0) { var d = ''; for (var x = 0; x <= 110; x += 2) { var bit = [1, 0, 1, 1, 0][Math.min(4, Math.floor(x / 22))], am = bit ? 14 : 5; d += (x ? ' L' : 'M') + (x0 + x) + ' ' + (y0 - am * Math.sin(x / 22 * 4 * Math.PI)).toFixed(1); } return d; }
    S(svg, 'path', Object.assign({ d: onda(130, 170), fill: 'none', stroke: 'var(--brand-500)', 'stroke-width': 2.5 }, pa({ p: 2 })));
    A.txt(185, 207, 'modulazione: bit → onda', 't-a', { p: 2 });
    A.via('md', 'M285 85 L435 85');
    var g = A.g({ p: 3, f: 3, rotta: '#md', resta: true, d: 2000 }); g.setAttribute('class', 'pk');
    var d = ''; for (var x = -50; x <= 50; x += 2) { var bit = [1, 0, 1, 1, 0][Math.min(4, Math.floor((x + 50) / 20))], am = bit ? 12 : 4; d += (x > -50 ? ' L' : 'M') + x + ' ' + (-am * Math.sin((x + 50) / 20 * 4 * Math.PI)).toFixed(1); }
    S(g, 'path', { d: d, fill: 'none', stroke: 'var(--accent-500)', 'stroke-width': 3 });
    S(svg, 'path', Object.assign({ d: onda(480, 170), fill: 'none', stroke: 'var(--brand-500)', 'stroke-width': 2.5 }, pa({ p: 4 })));
    A.txt(535, 207, 'demodulazione: onda → bit', 't-a', { p: 4 });
    ['1', '0', '1', '1', '0'].forEach(function (b, k) { A.txt(638 + k * 14, 170, b, 't-mono', { p: 4, r: 400 + k * 150 }, 'start'); });
    A.txt(710, 192, 'bit al computer', 't-m', { p: 4 }, 'end');
  });

  /* 4.5 · access point, ripetitore, mesh */
  costruisci('f-ap', function (svg, A) {
    var X0 = 40, Y0 = 20, CW = 150, CH = 110, stanze = [];
    for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) stanze.push([X0 + c * CW, Y0 + r * CH]);
    function colora(idx, fill, stroke, p, f, rit) { idx.forEach(function (i, k) { S(svg, 'rect', Object.assign({ x: stanze[i][0] + 3, y: stanze[i][1] + 3, width: CW - 6, height: CH - 6, fill: fill, stroke: 'none' }, pa({ p: p, f: f, r: (rit || 0) + k * 200 }))); }); }
    colora([0, 1, 3], 'var(--brand-100)', null, 1, 1); colora([2, 4, 5], 'var(--errore-bg)', null, 1, 1, 600);
    colora([0, 1, 3], 'var(--brand-100)', null, 2, 2); colora([2, 4, 5], 'var(--accent-100)', null, 2, 2, 600);
    colora([0, 1, 2, 3, 4, 5], 'var(--brand-100)', null, 3, null);
    stanze.forEach(function (s, i) { S(svg, 'rect', { x: s[0], y: s[1], width: CW, height: CH, fill: 'none', stroke: 'var(--border-strong)', 'stroke-width': 2 }); A.txt(s[0] + 8, s[1] + 18, ['ingresso', 'soggiorno', 'camera', 'cucina', 'bagno', 'studio'][i], 't-s', {}, 'start'); });
    function app(i, nome, o) { var s = stanze[i]; A.disp('accesspoint', s[0] + 75, s[1] + 58, Object.assign({ s: 1.1, attivo: true }, o)); A.txt(s[0] + 75, s[1] + 92, nome, 't-b', o); }
    app(0, 'router + AP', { p: 0, f: 2 });
    A.txt(X0 + 3 * CW + 12, 70, 'copre metà casa', 't-a', { p: 1, f: 1 }, 'start'); A.txt(X0 + 3 * CW + 12, 160, 'qui: niente segnale', 't-e', { p: 1, f: 1, r: 800 }, 'start');
    app(1, 'ripetitore', { p: 2, f: 2 });
    A.txt(X0 + 3 * CW + 12, 160, 'segnale ripetuto', 't-a', { p: 2, f: 2, r: 800 }, 'start'); A.txt(X0 + 3 * CW + 12, 178, '(spesso più lento)', 't-m', { p: 2, f: 2, r: 800 }, 'start');
    app(0, 'mesh 1', { p: 3 }); app(2, 'mesh 2', { p: 3, r: 200 }); app(4, 'mesh 3', { p: 3, r: 400 });
    A.txt(X0 + 3 * CW + 12, 120, 'un’unica rete', 't-b', { p: 3, r: 800 }, 'start'); A.txt(X0 + 3 * CW + 12, 138, 'in tutta la casa', 't-b', { p: 3, r: 800 }, 'start');
  });

  /* 4.6 · il firewall */
  costruisci('f-firewall', function (svg, A) {
    nodo(A, 10, 110, 120, 60, 'Internet', null, 'nodo attivo');
    A.box(300, 60, 40, 180, 'nodo'); A.txt(320, 258, 'firewall', 't');
    for (var y = 70; y < 240; y += 20) A.path('M300 ' + y + ' L340 ' + y, 'lin');
    A.box(608, 108, 84, 76, 'nodo-sfondo'); A.disp('casa', 650, 144, { s: 1.25 }); A.txt(650, 206, 'rete di casa', 't');
    A.via('fw-in1', 'M130 110 L300 110'); A.via('fw-in2', 'M130 150 L300 150'); A.via('fw-in3', 'M130 190 L300 190');
    A.via('fw-ok', 'M340 110 L540 130'); A.via('fw-exe', 'M340 190 L540 170');
    A.pk('fw-in1', { p: 1, f: 2, resta: true }, 'risposta'); A.pk('fw-in2', { p: 1, f: 4, resta: true, r: 300 }, 'intruso', 'pkt-err'); A.pk('fw-in3', { p: 1, f: 4, resta: true, r: 600 }, 'file.exe');
    A.box(380, 6, 330, 62, 'nodo', { p: 2 }); A.txt(392, 26, 'REGOLE', 't-eti', { p: 2 }, 'start');
    A.txt(392, 44, '✓ risposte a richieste fatte da dentro', 't-b', { p: 2, r: 300 }, 'start'); A.txt(392, 61, '✗ collegamenti non richiesti da fuori', 't-e', { p: 2, r: 600 }, 'start');
    A.pk('fw-ok', { p: 3, resta: true }, 'risposta');
    A.txt(440, 100, '✓ risposta: passa', 't-b', { p: 3, r: 1400 });
    croce(A, 252, 150, { p: 4, r: 200 }); A.txt(200, 250, '✗ intruso bloccato', 't-e', { p: 4, r: 200 });
    A.pk('fw-exe', { p: 5, resta: true }, 'file.exe', 'pkt-err');
    A.box(380, 228, 330, 30, 'nodo guasto', { p: 5, r: 1400 }); A.txt(545, 248, 'passa: il firewall non è un antivirus', 't-e', { p: 5, r: 1400 });
  });

  /* 4.7 · il modem-router di casa */
  costruisci('f-casa', function (svg, A) {
    A.box(250, 90, 220, 90, 'nodo attivo', { p: 0, f: 0 }); A.txt(360, 130, 'modem-router', 't-on', { p: 0, f: 0 }); A.txt(360, 150, 'una scatola sola', 't-on', { p: 0, f: 0 }).style.cssText = 'font-weight:400;font-size:12px';
    A.box(230, 30, 260, 210, 'nodo', { p: 1 });
    A.path('M20 60 L245 60', 'lin', { p: 1 }); A.txt(20, 50, 'linea dell’operatore', 't-m', { p: 1 }, 'start');
    var pezzi = [['modem', 'verso l’operatore', 245, 42], ['router', 'collega a Internet', 365, 42], ['switch', 'prese per i cavi', 245, 108], ['access point', 'crea il Wi-Fi', 365, 108], ['firewall', 'protegge da fuori', 305, 174]];
    pezzi.forEach(function (p, k) {
      var o = k === 0 ? { p: 1, r: 300 } : { p: 2, r: (k - 1) * 300 };
      A.box(p[2], p[3], 110, 54, k === 0 ? 'nodo attivo' : 'nodo evid', o);
      A.txt(p[2] + 55, p[3] + 24, p[0], k === 0 ? 't-on' : 't-b', o);
      var t = A.txt(p[2] + 55, p[3] + 42, p[1], k === 0 ? 't-on' : 't-m', o); t.style.fontSize = '11px'; t.style.fontWeight = '400';
    });
    A.path('M245 135 L120 200', 'lin', { p: 3 }); A.path('M245 135 L120 250', 'lin', { p: 3 });
    nodo(A, 10, 180, 110, 36, 'console', null, 'nodo', { p: 3, r: 200 }); nodo(A, 10, 232, 110, 36, 'smart TV', null, 'nodo', { p: 3, r: 400 });
    A.path('M475 135 L600 200', 'lin', { p: 3 }).setAttribute('stroke-dasharray', '5 5'); A.path('M475 135 L600 250', 'lin', { p: 3 }).setAttribute('stroke-dasharray', '5 5');
    nodo(A, 600, 180, 110, 36, 'telefono', null, 'nodo', { p: 3, r: 600 }); nodo(A, 600, 232, 110, 36, 'portatile', null, 'nodo', { p: 3, r: 800 });
    A.txt(70, 172, 'via cavo', 't-a', { p: 3, r: 300 }); A.txt(655, 172, 'via Wi-Fi', 't-a', { p: 3, r: 700 });
  });

  /* Prova tu · lo switch impara */
  W.registra('switch', function (el) {
    var b = W.base(el, 'Prova tu · hub o switch?', 'tabella MAC–porta');
    var modo = 'switch', tab = {}, da = 'A', a = 'C', corsa = null;
    var PC = { A: [90, 50, 1], B: [630, 50, 2], C: [90, 230, 3], D: [630, 230, 4] }, CX = 360, CY = 140;
    b.ctrl.appendChild(W.scelta([['hub', 'Hub'], ['switch', 'Switch']], modo, function (m) { modo = m; tab = {}; disegna(); b.dica(m === 'hub' ? 'Ora c’è un hub: ripete tutto su tutte le porte.' : 'Ora c’è uno switch con la tabella vuota: invia qualche pacchetto e guardala riempirsi.'); }));
    function sel(et, val, fn) { var s = W.h('select', { 'aria-label': et, style: 'font:600 14px var(--font-sans);padding:4px 6px;border:1px solid var(--border-strong);border-radius:2px;background:var(--surface-000);color:var(--ink)' });
      ['A', 'B', 'C', 'D'].forEach(function (k) { var o = W.h('option', { value: k, testo: 'PC ' + k }); if (k === val) o.selected = true; s.appendChild(o); }); s.onchange = function () { fn(s.value); }; return W.h('label', { 'class': 'wid-campo' }, [W.h('span', { testo: et }), s]); }
    b.ctrl.appendChild(sel('Da', da, function (v) { da = v; })); b.ctrl.appendChild(sel('A', a, function (v) { a = v; }));
    b.ctrl.appendChild(W.bottone('Invia', invia, 'primario'));
    b.ctrl.appendChild(W.bottone('Svuota la tabella', function () { tab = {}; disegna(); b.dica('Tabella svuotata: lo switch non sa più dove sono i computer.'); }));
    var svg = W.s('svg', { viewBox: '0 0 720 280', role: 'img', 'aria-label': 'Quattro computer collegati a un hub o a uno switch' }); el.appendChild(svg);
    var tabEl = W.h('div', { 'class': 'tab', style: 'margin:0' }); el.appendChild(tabEl); b.chiudi();
    function disegna(acceso) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      Object.keys(PC).forEach(function (k) { var p = PC[k];
        S(svg, 'line', { x1: p[0], y1: p[1], x2: CX, y2: CY, 'class': 'lin' + (acceso && acceso[k] ? ' att' : '') });
        S(svg, 'rect', { x: p[0] - 45, y: p[1] - 22, width: 90, height: 44, rx: 2, 'class': 'nodo' + (acceso && acceso[k] === 'ok' ? ' evid' : acceso && acceso[k] === 'no' ? ' guasto' : '') });
        S(svg, 'text', { x: p[0], y: p[1] + 5, 'text-anchor': 'middle', 'class': 't' }, 'PC ' + k);
        S(svg, 'text', { x: CX + (p[0] < CX ? -80 : 80), y: CY + (p[1] < CY ? -24 : 34), 'text-anchor': 'middle', 'class': 't-s' }, 'porta ' + p[2]);
        if (acceso && acceso[k] === 'no') S(svg, 'text', { x: p[0], y: p[1] + (p[1] < CY ? -30 : 40), 'text-anchor': 'middle', 'class': 't-e' }, 'scartato');
        if (acceso && acceso[k] === 'ok') S(svg, 'text', { x: p[0], y: p[1] + (p[1] < CY ? -30 : 40), 'text-anchor': 'middle', 'class': 't-a' }, 'ricevuto');
      });
      S(svg, 'rect', { x: 300, y: 118, width: 120, height: 44, rx: 2, 'class': modo === 'switch' ? 'nodo attivo' : 'nodo' });
      S(svg, 'text', { x: CX, y: 145, 'text-anchor': 'middle', 'class': modo === 'switch' ? 't-on' : 't' }, modo);
      var righe = Object.keys(tab).sort().map(function (k) { return '<tr><td>MAC di PC ' + k + '</td><td class="num">porta ' + tab[k] + '</td></tr>'; }).join('');
      tabEl.innerHTML = modo === 'hub' ? '<table><tbody><tr><td>L’hub non ha nessuna tabella: non legge gli indirizzi.</td></tr></tbody></table>' :
        '<table><thead><tr><th>Indirizzo MAC</th><th>Porta</th></tr></thead><tbody>' + (righe || '<tr><td colspan="2">tabella vuota</td></tr>') + '</tbody></table>';
    }
    function invia() {
      if (da === a) { b.dica('Mittente e destinatario sono lo stesso computer: scegline due diversi.', 'att'); return; }
      if (corsa) corsa.stop();
      var noto = modo === 'switch' && tab[a], verso = modo === 'hub' || !noto ? ['A', 'B', 'C', 'D'].filter(function (k) { return k !== da; }) : [a];
      disegna(); var pk = []; var p0 = PC[da];
      var g = S(svg, 'rect', { width: 26, height: 16, rx: 2, 'class': 'pkt', x: -13, y: -8 }); pk.push(g);
      corsa = W.tween(el, 1100, function (q) { g.setAttribute('transform', 'translate(' + (p0[0] + (CX - p0[0]) * q) + ',' + (p0[1] + (CY - p0[1]) * q) + ')'); }, function () {
        svg.removeChild(g);
        var gg = verso.map(function (k) { return S(svg, 'rect', { width: 26, height: 16, rx: 2, 'class': 'pkt', x: -13, y: -8 }); });
        corsa = W.tween(el, 1100, function (q) { verso.forEach(function (k, i) { var p = PC[k]; gg[i].setAttribute('transform', 'translate(' + (CX + (p[0] - CX) * q) + ',' + (CY + (p[1] - CY) * q) + ')'); }); }, function () {
          var imparato = modo === 'switch' && !tab[da]; if (modo === 'switch') tab[da] = PC[da][2];
          var acc = {}; verso.forEach(function (k) { acc[k] = k === a ? 'ok' : 'no'; }); acc[da] = acc[da] || 'att';
          disegna(acc);
          var frase;
          if (modo === 'hub') frase = 'L’hub ha ripetuto il pacchetto su tutte e 3 le altre porte: PC ' + a + ' lo tiene, gli altri lo scartano.';
          else if (noto) frase = 'Lo switch sapeva già che PC ' + a + ' è sulla porta ' + tab[a] + ': il pacchetto è andato solo lì.';
          else frase = 'Lo switch non sapeva dov’è PC ' + a + ': ha inviato a tutte le porte, come un hub.';
          if (imparato) frase += ' Intanto ha imparato che PC ' + da + ' è sulla porta ' + PC[da][2] + '.';
          b.dica(frase, noto || modo === 'hub' ? (modo === 'hub' ? 'att' : 'ok') : 'att');
        });
      });
    }
    disegna(); b.dica('Scegli mittente e destinatario e premi «Invia». Prova poi a far rispondere il destinatario e a reinviare.');
  });
})();
