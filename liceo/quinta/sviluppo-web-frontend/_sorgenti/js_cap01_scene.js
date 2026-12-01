/* Capitolo 1 · Come funziona il Web — schema client-server, animazioni a passi (GSAP) e widget.
   Stile infografica come Logica cap. 4 e la pipeline di ML: fondo bianco proprio, colori fissi, dispositivi disegnati.
   Il kit (GC, gT, gR, gG, passiGsap, personaFumetto…) è in js_gsap.js, che monta_js.py mette prima di questo file. */
(function () {
  'use strict';
  var W = window.WIDGET, K = window.SCENA, costruisci = K.costruisci;
  var G = window.GSAPKIT, GC = G.GC, gT = G.gT, gR = G.gR, gG = G.gG, gIc = G.gIc, gTela = G.gTela, gFr = G.gFr,
    gSegno = G.gSegno, passiGsap = G.passiGsap, personaFumetto = G.personaFumetto;
  var D = window.DISEGNI_WEB, SL = D.SL, barra = D.barra, portatile = D.portatile, server = D.server, telefono = D.telefono, tablet = D.tablet,
    righe = D.righe, nuvola = D.nuvola, busta = D.busta, fileChip = D.fileChip;   // in js_disegni_web.js

  /* ===================== 1.1 · il modello client-server (schema fermo) ===================== */
  costruisci('s-clientserver', function (svg) {
    var s = '', CL = [[66, 'Chrome'], [196, 'Firefox'], [330, 'Safari']], A = GC.navy, V = GC.verde[2];
    // tre client a sinistra: portatile, telefono, tablet, ciascuno con il suo browser
    s += portatile(40, 22, 150).s + telefono(115, 150, 52, 92) + tablet(115, 270, 82, 108);
    CL.forEach(function (c) { s += gT(230, c[0] + 2, 'client', 15, 800, GC.ink, 'start') + gT(230, c[0] + 22, c[1], 14, 500, GC.muted, 'start'); });
    // Internet in mezzo
    s += nuvola(470, 205, 1.05) + gT(470, 214, 'Internet', 22, 800, GC.blu[3]);
    // il web server nel data center, a destra
    s += server(800, 104, 120, 196) + gT(860, 330, 'web server', 16, 800, GC.ink) + gT(860, 350, 'nel data center', 14, 500, GC.muted);
    // richieste (blu notte) e risposte (verde): da ogni client alla nuvola e dalla nuvola al server
    CL.forEach(function (c) {
      var y = c[0] - 4;
      s += gFr(300, y - 6, 378, 196 - 6 + (y - 196) * 0.25, A, 2.5) + gFr(378, 196 + 8 + (y - 196) * 0.25, 300, y + 8, V, 2.5);
    });
    s += gFr(560, 188, 790, 188, A, 3) + gFr(790, 226, 560, 226, V, 3);
    s += gT(675, 176, 'richiesta', 15, 700, A) + gT(675, 250, 'risposta', 15, 700, GC.verde[3]);
    gTela(svg, 960, 400, s);
  });

  /* ===================== 1.2 · dall’indirizzo alla pagina: il riepilogo del paragrafo ===================== */
  costruisci('f-chiamata', function (svg) {
    var B = GC.blu, V = GC.verde, S_ = GC.sabbia, VI = GC.viola, s = '';
    // il server DNS in alto, con la sua rubrica accanto
    s += server(430, 24, 100, 116) + gT(480, 164, 'server DNS', 15, 800, GC.ink);
    s += gR(556, 26, 270, 112, 12, S_[0], S_[1], 2) + gT(574, 50, 'RUBRICA', 12, 800, S_[3], 'start', ' letter-spacing="1.5"');
    var RUB = [['www.esempio.it', '203.0.113.7'], ['www.scuola.it', '193.205.86.10'], ['www.museo.it', '198.51.100.24']];
    s += gG('ev', gR(566, 80, 250, 24, 6, '#ffffff', S_[2], 2.5));
    RUB.forEach(function (r, i) { s += gT(578, 72 + i * 24, r[0], 13, 600, GC.ink, 'start') + gT(806, 72 + i * 24, r[1], 13, 700, GC.muted, 'end'); });
    // il portatile a sinistra: la barra è vuota, l'indirizzo si scrive al passo 1 (una copertura bianca che si ritira)
    var P = portatile(40, 236, 320, '', null);
    s += P.s + gG('url', gT(P.x + 56, P.y - 9, 'https://www.scuola.it/index.html', 11.5, 600, GC.muted, 'start'), true);
    s += gG('cop', gR(P.x + 50, P.y - 21, P.w - 62, 16, 0, '#ffffff'), true);
    s += gG('invio', gR(P.x + 44, P.y - 24, P.w - 50, 22, 11, 'none', B[2], 2.5));
    s += gG('lucc', gR(P.x + P.w - 30, P.y - 21, 20, 16, 0, '#ffffff') + gIc('lock', P.x + P.w - 20, P.y - 13, 13, V[3]));
    // le tre parti dell'URL che il browser ricava (passo 1)
    function parte(y, et, val, t) {
      return gR(40, y - 17, 290, 34, 17, t[0], t[2], 2) + gT(60, y + 4.5, et, 12, 800, t[3], 'start', ' letter-spacing="1"') + gT(312, y + 5.5, val, 15, 700, GC.ink, 'end');
    }
    s += gG('c1', parte(70, 'PROTOCOLLO', 'https', V)) + gG('c2', parte(112, 'SERVER', 'www.scuola.it', B)) + gG('c3', parte(154, 'FILE', '/index.html', VI));
    // la pagina disegnata (passo 8)
    s += gG('pag', gR(P.x, P.y, P.w, 30, 0, B[2]) + gT(P.x + 12, P.y + 20, 'Liceo «Galilei»', 13, 800, '#ffffff', 'start') +
      gR(P.x + 12, P.y + 42, 150, 10, 5, GC.ink) + righe(P.x + 12, P.y + 62, 150, 4, '#cbd5e1') + gR(P.x + 190, P.y + 42, 90, 70, 6, S_[0], S_[1], 1.5) +
      gIc('image', P.x + 235, P.y + 77, 24, S_[2]));
    // il web server a destra, con la sua cartella dei file
    s += server(820, 244, 110, 190) + gT(875, 214, 'web server', 15, 800, GC.ink) + gT(875, 233, 'www.scuola.it', 13, 600, GC.muted);
    s += gR(600, 152, 200, 146, 12, VI[0], VI[1], 2) + gIc('folder-open', 622, 176, 20, VI[3]) + gT(640, 182, 'cartella del sito', 13, 800, VI[3], 'start');
    ['index.html', 'style.css', 'logo.png'].forEach(function (f, i) { s += gT(622, 212 + i * 22, f, 13, 600, GC.ink, 'start'); });
    s += gG('trovato', gR(612, 196, 176, 22, 6, 'none', V[2], 2.5) + gSegno(774, 207, true, 8));
    s += gG('trov2', gR(612, 218, 176, 44, 6, 'none', V[2], 2.5) + gSegno(774, 240, true, 8));
    // i fili: verso il DNS e verso il web server; il collegamento (passo 4) e la connessione cifrata
    s += '<path d="M300 232 L428 128" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="7 7"/><path d="M372 370 L812 370" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="7 7"/>';
    s += gG('link', '<path d="M372 370 L812 370" stroke="' + B[2] + '" stroke-width="3"/>');
    s += gG('cifr', '<path d="M372 370 L812 370" stroke="' + V[2] + '" stroke-width="4"/><circle cx="592" cy="370" r="13" fill="#ffffff" stroke="' + V[2] + '" stroke-width="2.5"/>' + gIc('lock', 592, 370, 14, V[3]));
    s += gG('cert', gR(640, 384, 160, 32, 16, V[0], V[2], 2) + gIc('shield-check', 662, 400, 17, V[3]) + gT(678, 405, 'certificato', 14, 700, V[3], 'start'));
    // le buste: richieste sopra il filo, risposte sotto
    s += busta('b1', 214, 214, 'IP di www.scuola.it?', B) + busta('b2', 318, 160, '193.205.86.10', V);
    s += busta('b3', 465, 340, 'GET /index.html', B, { lucchetto: true }) + busta('b4', 704, 400, '200 OK · index.html', V);
    s += busta('b5', 470, 340, 'style.css · logo.png', B, { size: 13 }) + busta('b6', 720, 400, 'style.css · logo.png', V, { size: 13 });
    gTela(svg, 960, 470, s);
  });
  passiGsap('f-chiamata', function (k, tl) {
    function viaggio(b, dx, dy, t0) {
      tl.to(k(b), { opacity: 1, duration: 0.25 }, t0);
      tl.to(k(b), { x: dx, y: dy, duration: 1.1, ease: 'power2.inOut' }, '>');
    }
    function pausa(et) { tl.to({}, { duration: 0.3 }); tl.addLabel(et); }
    // 1 · si scrive l'indirizzo, Invio, e il browser ne ricava protocollo, server e file
    tl.fromTo(k('cop'), { scaleX: 1, svgOrigin: '339 258' }, { scaleX: 0, svgOrigin: '339 258', duration: 1.1, ease: 'none', immediateRender: false }, 's0');
    tl.to(k('invio'), { opacity: 1, duration: 0.2, yoyo: true, repeat: 1 }, '>');
    ['c1', 'c2', 'c3'].forEach(function (c) { tl.fromTo(k(c), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', immediateRender: false }, '>'); });
    pausa('s1');
    // 2 · la domanda al DNS
    tl.to(k('c1', 'c2', 'c3'), { opacity: 0, duration: 0.3 }, 's1');
    viaggio('b1', 104, -54, '>');
    pausa('s2');
    // 3 · il DNS trova il nome nella rubrica e risponde con l'IP
    tl.to(k('b1'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('ev'), { opacity: 1, duration: 0.35 }, 's2+=0.2');
    viaggio('b2', -104, 54, '>');
    pausa('s3');
    // 4 · il collegamento al server, il certificato e la connessione cifrata
    tl.to(k('b2', 'ev'), { opacity: 0, duration: 0.3 }, 's3');
    tl.fromTo(k('link'), { opacity: 1, scaleX: 0, svgOrigin: '372 370' }, { scaleX: 1, svgOrigin: '372 370', duration: 0.8, immediateRender: false }, 's3+=0.2');
    tl.to(k('cert'), { opacity: 1, duration: 0.25 }, '>');
    tl.to(k('cert'), { x: -250, duration: 1.0 }, '>');
    tl.to(k('cert'), { opacity: 0, duration: 0.25 }, '>');
    tl.to(k('cifr', 'lucc'), { opacity: 1, duration: 0.4 }, '<');
    pausa('s4');
    // 5 · la richiesta GET, sulla connessione cifrata
    viaggio('b3', 235, 0, 's4');
    pausa('s5');
    // 6 · il server trova il file e risponde 200 OK
    tl.to(k('b3'), { opacity: 0, duration: 0.3 }, 's5');
    tl.to(k('trovato'), { opacity: 1, duration: 0.35 }, 's5+=0.2');
    viaggio('b4', -240, 0, '>');
    pausa('s6');
    // 7 · gli altri file collegati: due richieste, due risposte
    tl.to(k('b4', 'trovato'), { opacity: 0, duration: 0.3 }, 's6');
    viaggio('b5', 230, 0, 's6+=0.2');
    tl.to(k('b5'), { opacity: 0, duration: 0.25 }, '>');
    tl.to(k('trov2'), { opacity: 1, duration: 0.3 }, '<');
    viaggio('b6', -250, 0, '>');
    pausa('s7');
    // 8 · la pagina disegnata
    tl.to(k('b6', 'trov2'), { opacity: 0, duration: 0.3 }, 's7');
    tl.to(k('pag'), { opacity: 1, duration: 0.6 }, 's7+=0.2');
    pausa('s8');
  });

  /* ===================== 1.3 · dai file ai pixel: che cosa fa il browser con i file ricevuti ===================== */
  costruisci('f-costruzione', function (svg) {
    var B = GC.blu, V = GC.verde, A = GC.arancio, S_ = GC.sabbia, VI = GC.viola, s = '';
    var MONO = ' font-family="JetBrains Mono,Consolas,monospace"';
    // a sinistra i file ricevuti
    s += gR(20, 90, 190, 276, 14, SL.carta, '#cbd5e1', 2) + gIc('folder-open', 44, 116, 20, GC.muted) + gT(62, 122, 'FILE RICEVUTI', 12, 800, GC.muted, 'start', ' letter-spacing="1.5"');
    var F = [['index.html', 'file-code', B], ['style.css', 'palette', VI], ['logo.png', 'image', S_], ['script.js', 'braces', A]];
    F.forEach(function (f, i) {
      var y = 136 + i * 56;
      s += fileChip(34, y, 162, f[0], f[1], f[2]) + gG('hf' + i, gR(29, y - 5, 172, 56, 13, 'none', f[2][2], 3));
    });
    // al centro gli elementi annidati (passo 1), poi con i loro stili (passo 2)
    var N = { body: [369, 120, 76], header: [294, 215, 88], main: [444, 215, 76], h1: [250, 310, 56], img: [322, 310, 56], p: [402, 310, 48], button: [474, 310, 78] };
    function nodo(n, fondo, bordo, ink, size) {
      var q = N[n];
      return gR(q[0] - q[2] / 2, q[1] - 17, q[2], 34, 17, fondo, bordo, 2) + gT(q[0], q[1] + 5.5, n, size || 15, 700, ink, 'middle', MONO);
    }
    function ramo(a, b) { return '<path d="M' + N[a][0] + ' ' + (N[a][1] + 17) + ' L' + N[b][0] + ' ' + (N[b][1] - 17) + '" stroke="#94a3b8" stroke-width="2"/>'; }
    s += gG('l0', nodo('body', '#ffffff', '#94a3b8', GC.ink));
    s += gG('l1', ramo('body', 'header') + ramo('body', 'main') + nodo('header', '#ffffff', '#94a3b8', GC.ink) + nodo('main', '#ffffff', '#94a3b8', GC.ink));
    s += gG('l2', ramo('header', 'h1') + ramo('header', 'img') + ramo('main', 'p') + ramo('main', 'button') +
      ['h1', 'img', 'p', 'button'].map(function (n) { return nodo(n, '#ffffff', '#94a3b8', GC.ink); }).join(''));
    s += gG('stili', nodo('header', B[2], B[3], '#ffffff') + nodo('h1', B[0], B[2], B[3], 17) + nodo('img', S_[0], S_[2], S_[3]) +
      nodo('p', '#f1f5f9', '#64748b', GC.muted) + nodo('button', V[2], V[3], '#ffffff') +
      [['h1', ['blu', '32 px']], ['img', ['80×44']], ['p', ['grigio', '16 px']], ['button', ['verde', 'tondo']]].map(function (e) {
        return e[1].map(function (r, i) { return gT(N[e[0]][0], 348 + i * 16, r, 12.5, 600, GC.muted); }).join(''); }).join(''));
    s += gG('cls', gT(414, 125, 'class="scuro"', 12, 700, A[3], 'start', MONO));
    // a destra la finestra del browser
    s += gR(530, 40, 410, 400, 12, '#ffffff', '#cbd5e1', 2) + barra(534, 44, 402, 26, 'scuola.it', null);
    // impaginazione (passo 3): rettangoli vuoti, ciascuno del colore del suo elemento, e la larghezza della finestra
    function vuoto(x, y, w, h, col) { return gR(x, y, w, h, 6, 'none', col, 2, ' stroke-dasharray="6 4"'); }
    s += gG('layout', vuoto(546, 86, 378, 64, B[2]) + vuoto(558, 96, 72, 44, S_[2]) + vuoto(646, 103, 220, 30, B[2]) +
      vuoto(546, 164, 378, 260, '#94a3b8') + vuoto(562, 180, 346, 90, '#64748b') + vuoto(562, 290, 130, 40, V[2]));
    s += gG('largo', gFr(735, 456, 532, 456, GC.muted, 2) + gFr(735, 456, 938, 456, GC.muted, 2) + gR(655, 446, 160, 20, 4, '#ffffff') +
      gT(735, 460, 'larghezza della finestra', 12, 700, GC.muted));
    // disegno (passo 4): i pixel, un elemento dopo l'altro
    s += gG('d0', gR(546, 86, 378, 64, 8, B[2])) + gG('d1', gR(558, 96, 72, 44, 6, S_[1]) + gIc('image', 594, 118, 22, S_[3])) +
      gG('d2', gT(646, 128, 'Liceo «Galilei»', 24, 800, '#ffffff', 'start')) + gG('d3', righe(562, 186, 346, 5, '#94a3b8', 16)) +
      gG('d4', gR(562, 290, 130, 40, 20, V[2]) + gT(627, 315, 'Tema scuro', 14, 700, '#ffffff'));
    // la pagina scura (passo 5)
    s += gG('scuro', gR(534, 74, 402, 362, 0, '#0f172a') + gR(546, 86, 378, 64, 8, '#1e3a8a') + gR(558, 96, 72, 44, 6, S_[1]) + gIc('image', 594, 118, 22, S_[3]) +
      gT(646, 128, 'Liceo «Galilei»', 24, 800, '#e2e8f0', 'start') + righe(562, 186, 346, 5, '#475569', 16) +
      gR(562, 290, 130, 40, 20, V[3]) + gT(627, 315, 'Tema scuro', 14, 700, '#ffffff'));
    s += gG('clic', gIc('mouse-pointer-2', 650, 322, 26, GC.ink));
    gTela(svg, 960, 470, s);
  });
  passiGsap('f-costruzione', function (k, tl) {
    function pausa(et) { tl.to({}, { duration: 0.3 }); tl.addLabel(et); }
    function compare(n, t0) { tl.fromTo(k(n), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, t0); }
    // 1 · legge index.html: gli elementi, livello dopo livello
    tl.to(k('hf0'), { opacity: 1, duration: 0.3 }, 's0');
    compare('l0', '>');
    compare('l1', '>+0.1');
    compare('l2', '>+0.1');
    pausa('s1');
    // 2 · legge style.css e applica gli stili
    tl.to(k('hf0'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('hf1'), { opacity: 1, duration: 0.3 }, 's1');
    tl.to(k('stili'), { opacity: 1, duration: 0.6 }, '>');
    pausa('s2');
    // 3 · impagina: rettangoli vuoti, in base alla larghezza della finestra
    tl.to(k('hf1'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('largo'), { opacity: 1, duration: 0.4 }, 's2+=0.1');
    tl.to(k('layout'), { opacity: 1, duration: 0.6 }, '>');
    pausa('s3');
    // 4 · disegna: i pixel riempiono i rettangoli, uno dopo l'altro (il logo viene da logo.png)
    tl.to(k('largo'), { opacity: 0, duration: 0.3 }, 's3');
    ['d0', 'd1', 'd2', 'd3', 'd4'].forEach(function (d) {
      if (d === 'd1') tl.to(k('hf2'), { opacity: 1, duration: 0.25 }, '>');
      tl.to(k(d), { opacity: 1, duration: 0.35 }, '>');
    });
    tl.to(k('layout'), { opacity: 0, duration: 0.3 }, '>');
    pausa('s4');
    // 5 · esegue script.js: il clic su «Tema scuro» e la pagina ridisegnata, senza richieste al server
    tl.to(k('hf2'), { opacity: 0, duration: 0.3 }, 's4');
    tl.to(k('hf3'), { opacity: 1, duration: 0.3 }, 's4');
    tl.fromTo(k('clic'), { opacity: 0, x: 70, y: 70 }, { opacity: 1, x: 0, y: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, '>');
    tl.to(k('clic'), { scale: 0.85, svgOrigin: '650 322', duration: 0.12, yoyo: true, repeat: 1 }, '>');
    tl.to(k('cls'), { opacity: 1, duration: 0.35 }, '>');
    tl.to(k('scuro'), { opacity: 1, duration: 0.6 }, '>-0.05');
    tl.to(k('clic'), { opacity: 0, duration: 0.3 }, '>');
    pausa('s5');
  });

  /* ===================== 1.5 · sito statico e sito dinamico ===================== */
  costruisci('f-statico', function (svg) {
    var B = GC.blu, V = GC.verde, VI = GC.viola, S_ = GC.sabbia, s = '';
    function riquadro(y, tinta, nome) {
      return gR(16, y, 928, 236, 18, tinta[0], tinta[1], 2) + gT(36, y + 28, nome, 13, 800, tinta[3], 'start', ' letter-spacing="1.5"');
    }
    function finestra(x, y, w, h) { return gR(x, y, w, h, 10, '#ffffff', '#cbd5e1', 2) + barra(x + 4, y + 4, w - 8, 22, '', null); }
    function avatar(cx, cy, r, col) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col[0] + '"/><circle cx="' + cx + '" cy="' + (cy - r * 0.22) + '" r="' + r * 0.36 + '" fill="' + col[2] +
        '"/><path d="M' + (cx - r * 0.62) + ' ' + (cy + r * 0.66) + ' Q' + cx + ' ' + (cy + r * 0.05) + ' ' + (cx + r * 0.62) + ' ' + (cy + r * 0.66) + '" fill="' + col[2] + '"/>';
    }
    var Y = [12, 268];
    s += riquadro(Y[0], B, 'SITO STATICO') + riquadro(Y[1], VI, 'SITO DINAMICO');
    Y.forEach(function (y0, r) {
      // la persona e il suo browser
      s += '<g transform="translate(78 ' + (y0 + 222) + ') scale(0.82)">' + gG('giulia' + r, personaFumetto('ragazza'), true) + gG('marco' + r, personaFumetto('ragazzo')) + '</g>';
      s += gG('ng' + r, gT(78, y0 + 58, 'Giulia', 14, 700, GC.ink), true) + gG('nm' + r, gT(78, y0 + 58, 'Marco', 14, 700, GC.ink));
      s += finestra(140, y0 + 44, 236, 172);
      // il server
      s += server(560, y0 + 44, 92, 150) + gT(606, y0 + 218, r ? 'server dinamico' : 'server statico', 14, 800, GC.ink);
      s += '<path d="M384 ' + (y0 + 92) + ' L552 ' + (y0 + 92) + ' M384 ' + (y0 + 156) + ' L552 ' + (y0 + 156) + '" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="7 7"/>';
    });
    // statico: lo scaffale con i fogli già pronti
    var y0 = Y[0];
    s += gR(690, y0 + 196, 230, 8, 4, '#a07c46') + gR(694, y0 + 204, 8, 20, 2, '#a07c46') + gR(908, y0 + 204, 8, 20, 2, '#a07c46');
    ['home', 'profilo', 'contatti'].forEach(function (n_, i) {
      var x = 700 + i * 74;
      s += (n_ === 'profilo' ? gG('ev', gR(x - 6, y0 + 66, 72, 136, 8, 'none', B[2], 3)) : '') +
        gR(x, y0 + 72, 60, 124, 6, '#ffffff', '#cbd5e1', 2) + gIc('file-code', x + 30, y0 + 98, 20, B[3]) + righe(x + 10, y0 + 120, 40, 3, '#cbd5e1', 12) +
        gT(x + 30, y0 + 186, n_ + '.html', 11, 700, GC.muted);
    });
    // la pagina statica: la stessa per tutti
    function profilo(x, y) { return avatar(x + 40, y + 46, 26, ['#e5e7eb', '', '#9ca3af']) + gT(x + 80, y + 40, 'Profilo', 16, 800, GC.ink, 'start') + righe(x + 80, y + 54, 110, 3, '#cbd5e1', 12); }
    s += gG('pagS', profilo(146, y0 + 80));
    s += gG('foglio', gR(774, y0 + 72, 60, 124, 6, '#ffffff', B[2], 2) + gIc('file-code', 804, y0 + 98, 20, B[3]) + righe(784, y0 + 120, 40, 3, '#cbd5e1', 12));
    // dinamico: il programma (ingranaggio), il database e il modello di pagina
    var y1 = Y[1];
    s += gG('ingr', gIc('settings', 744, y1 + 82, 60, VI[2]), true) + gT(744, y1 + 132, 'programma', 13, 700, GC.muted);
    s += '<ellipse cx="878" cy="' + (y1 + 56) + '" rx="44" ry="14" fill="' + S_[0] + '" stroke="' + S_[2] + '" stroke-width="2"/>' +
      '<path d="M834 ' + (y1 + 56) + ' V' + (y1 + 120) + ' A44 14 0 0 0 922 ' + (y1 + 120) + ' V' + (y1 + 56) + '" fill="' + S_[0] + '" stroke="' + S_[2] + '" stroke-width="2"/>' +
      '<path d="M834 ' + (y1 + 88) + ' A44 14 0 0 0 922 ' + (y1 + 88) + '" fill="none" stroke="' + S_[2] + '" stroke-width="2"/>' + gT(878, y1 + 156, 'database', 13, 700, GC.muted);
    s += gR(684, y1 + 150, 122, 70, 10, '#ffffff', VI[1], 2) + gT(745, y1 + 172, 'modello', 11, 800, VI[3], 'middle', ' letter-spacing="1"');
    s += gG('tpl', gT(745, y1 + 200, 'Ciao ___', 15, 700, GC.muted), true);
    s += gG('tplG', gT(745, y1 + 200, 'Ciao Giulia', 15, 800, VI[3])) + gG('tplM', gT(745, y1 + 200, 'Ciao Marco', 15, 800, VI[3]));
    s += busta('dq', 790, y1 + 24, 'dati?', S_, { size: 12 }) + busta('dg', 830, y1 + 24, 'Giulia', S_, { size: 12 }) + busta('dm', 830, y1 + 24, 'Marco', S_, { size: 12 });
    // le pagine dinamiche: una per ciascuno
    function ciao(x, y, nome, col) { return avatar(x + 40, y + 46, 26, col) + gT(x + 80, y + 52, 'Ciao ' + nome, 18, 800, GC.ink, 'start') + righe(x + 80, y + 66, 110, 2, '#cbd5e1', 12); }
    s += gG('pagG', ciao(146, y1 + 80, 'Giulia', GC.arancio)) + gG('pagM', ciao(146, y1 + 80, 'Marco', B));
    // le buste: richieste in alto, risposte in basso
    Y.forEach(function (y, r) {
      s += busta('rq' + r, 452, y + 92, 'GET /profilo', B, { size: 13 });
      s += busta('rs' + r, 486, y + 156, r ? 'pagina nuova' : 'profilo.html', r ? VI : B, { size: 13 });
    });
    gTela(svg, 960, 520, s);
  });
  passiGsap('f-statico', function (k, tl, gsap) {
    function pausa(et) { tl.to({}, { duration: 0.3 }); tl.addLabel(et); }
    function chiede(t0, v) {
      v = v || 1;
      tl.fromTo(k('rq0', 'rq1'), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t0);
      tl.to(k('rq0', 'rq1'), { x: 30, duration: 0.8 * v }, '>');
      tl.to(k('rq0', 'rq1'), { opacity: 0, duration: 0.2 }, '>');
    }
    function risponde(r, pag, t0, v) {
      tl.fromTo(k('rs' + r), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t0);
      tl.to(k('rs' + r), { x: -60, duration: 0.8 * (v || 1) }, '>');
      tl.to(k('rs' + r), { opacity: 0, duration: 0.2 }, '>');
      tl.to(k(pag), { opacity: 1, duration: 0.4 }, '<');
    }
    function gira(t0, v) { tl.fromTo(k('ingr'), { rotation: 0 }, { rotation: 360, svgOrigin: '744 350', duration: 1.2 * (v || 1), ease: 'power1.inOut', immediateRender: false }, t0); }
    function dati(nome, t0, v) {
      v = v || 1;
      tl.fromTo(k('dq'), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t0);
      tl.to(k('dq'), { x: 40, duration: 0.5 * v }, '>');
      tl.to(k('dq'), { opacity: 0, duration: 0.15 }, '>');
      tl.fromTo(k(nome), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, '>');
      tl.to(k(nome), { x: -40, duration: 0.5 * v }, '>');
      tl.to(k(nome), { opacity: 0, duration: 0.15 }, '>');
    }
    // 1 · Giulia chiede /profilo a entrambi
    chiede('s0');
    pausa('s1');
    // 2 · il server statico prende il foglio già pronto dallo scaffale e lo invia così com'è
    tl.to(k('ev'), { opacity: 1, duration: 0.3 }, 's1');
    tl.to(k('foglio'), { opacity: 1, duration: 0.2 }, '>');
    tl.to(k('foglio'), { y: -10, duration: 0.3, ease: 'power1.out' }, '>');
    tl.to(k('foglio'), { opacity: 0, duration: 0.25 }, '>');
    risponde(0, 'pagS', '>');
    tl.to(k('ev'), { opacity: 0, duration: 0.3 }, '<');
    pausa('s2');
    // 3 · il server dinamico fa girare il programma, chiede al database i dati di Giulia e riempie il modello
    gira('s2');
    dati('dg', 's2+=0.2');
    tl.to(k('tpl'), { opacity: 0, duration: 0.2 }, '>');
    tl.to(k('tplG'), { opacity: 1, duration: 0.35 }, '<');
    pausa('s3');
    // 4 · la pagina «Ciao Giulia» arriva al browser
    risponde(1, 'pagG', 's3');
    pausa('s4');
    // 5 · ora chiede Marco: il foglio statico è lo stesso, quello dinamico è nuovo
    tl.to(k('giulia0', 'giulia1', 'ng0', 'ng1', 'pagG', 'tplG'), { opacity: 0, duration: 0.35 }, 's4');
    tl.to(k('pagS'), { opacity: 0.25, duration: 0.35 }, 's4');
    tl.to(k('marco0', 'marco1', 'nm0', 'nm1', 'tpl'), { opacity: 1, duration: 0.35 }, 's4+=0.2');
    chiede('>', 0.6);
    tl.to(k('ev'), { opacity: 1, duration: 0.25 }, '>');
    risponde(0, 'pagS', '>', 0.6);
    tl.to(k('ev'), { opacity: 0, duration: 0.25 }, '<');
    gira('<', 0.7);
    dati('dm', '<+0.1', 0.6);
    tl.to(k('tpl'), { opacity: 0, duration: 0.2 }, '>');
    tl.to(k('tplM'), { opacity: 1, duration: 0.3 }, '<');
    risponde(1, 'pagM', '>', 0.6);
    pausa('s5');
  });
