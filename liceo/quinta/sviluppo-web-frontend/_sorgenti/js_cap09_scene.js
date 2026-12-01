/* Capitolo 9 · Git, GitHub e pubblicazione — animazioni a passi (GSAP, stile infografica) e widget a carte.
   Kit in js_gsap.js (window.GSAPKIT), dispositivi in js_disegni_web.js (window.DISEGNI_WEB): monta_js.py li mette prima. */
(function () {
  'use strict';
  var W = window.WIDGET, K = window.SCENA, costruisci = K.costruisci;
  var G = window.GSAPKIT, GC = G.GC, gT = G.gT, gR = G.gR, gG = G.gG, gIc = G.gIc, gTela = G.gTela, gSegno = G.gSegno, passiGsap = G.passiGsap;
  var D = window.DISEGNI_WEB, portatile = D.portatile, server = D.server, busta = D.busta;
  var MONO = " font-family=\"'JetBrains Mono',Consolas,monospace\"";

  /* ===================== 9.2 · il giro di un commit (prima di GitHub Desktop: i pulsanti dicono solo push, fetch, pull) ===================== */
  // la finestra di GitHub Desktop dentro lo schermo di un portatile: barra scura con il nome del repository e il pulsante, poi i file
  function app(P, k) {
    var s = gR(P.x, P.y - 26, P.w, 30, 0, '#24292f') + gT(P.x + 10, P.y - 6, 'sito-classe', 12, 700, '#ffffff', 'start');
    ['index.html', 'style.css'].forEach(function (f, i) {
      var y = P.y + 14 + i * 30;
      s += gR(P.x + 8, y, P.w - 16, 24, 5, '#f8fafc', '#e5e7eb', 1) + gT(P.x + 18, y + 16, f, 12, 600, GC.ink, 'start');
    });
    return s;
  }
  // il pulsante in alto a destra della finestra (push, fetch, pull)
  function pulsante(k, P, testo, vis, col) {
    var w = testo.length * 6.6 + 20;
    return gG(k, gR(P.x + P.w - w - 6, P.y - 22, w, 22, 5, col || '#373e47') + gT(P.x + P.w - w / 2 - 6, P.y - 7, testo, 11, 700, '#ffffff'), vis);
  }
  // la cronologia: pallini dei commit uniti da un filo
  function cronologia(cx, y, k, tinta) {
    var s = gT(cx, y - 22, 'cronologia', 12, 800, GC.muted, 'middle', ' letter-spacing="1"') +
      '<path d="M' + (cx - 50) + ' ' + y + ' H' + cx + '" stroke="#94a3b8" stroke-width="3"/>' +
      '<circle cx="' + (cx - 50) + '" cy="' + y + '" r="10" fill="#94a3b8"/><circle cx="' + cx + '" cy="' + y + '" r="10" fill="#94a3b8"/>';
    s += gG(k, '<path d="M' + cx + ' ' + y + ' H' + (cx + 50) + '" stroke="' + tinta[2] + '" stroke-width="3"/><circle cx="' + (cx + 50) + '" cy="' + y + '" r="12" fill="' + tinta[2] + '"/>');
    return s;
  }
  costruisci('f-giro', function (svg) {
    var B = GC.blu, V = GC.verde, A = GC.arancio, s = '';
    var PG = portatile(40, 70, 250), PM = portatile(670, 70, 250);
    s += gT(165, 50, 'Giulia', 17, 800, GC.ink) + PG.s + app(PG);
    s += gT(795, 50, 'Marco', 17, 800, GC.ink) + PM.s + app(PM);
    s += server(420, 66, 120, 156) + gT(480, 250, 'GitHub', 17, 800, GC.ink) + gT(480, 270, 'repository remoto', 13, 600, GC.muted);
    // i pulsanti delle due finestre
    s += pulsante('pushG', PG, 'push', true) + pulsante('fetchM', PM, 'fetch', true) + pulsante('pullM', PM, 'pull', false, B[2]);
    s += gG('anelloM', gR(PM.x + PM.w - 69, PM.y - 26, 67, 30, 8, 'none', B[2], 2.5));
    // index.html modificato (Giulia) e aggiornato (Marco)
    s += gG('modG', gR(PG.x + 8, PG.y + 14, PG.w - 16, 24, 5, 'none', A[2], 2.5) + gR(PG.x + PG.w - 30, PG.y + 20, 12, 12, 3, A[0], A[2], 2));
    s += gG('aggM', gR(PM.x + 8, PM.y + 14, PM.w - 16, 24, 5, 'none', V[2], 2.5) + gSegno(PM.x + PM.w - 24, PM.y + 26, true, 8));
    // le tre cronologie
    s += cronologia(165, 360, 'cG', B) + cronologia(480, 360, 'cH', B) + cronologia(795, 360, 'cM', B);
    s += gG('nota', gT(165, 410, 'commit «Nuovo titolo»', 13, 700, B[3]));
    // il commit che viaggia
    s += busta('vaG', 345, 150, 'Nuovo titolo', B, { size: 12 }) + busta('vaM', 610, 150, 'Nuovo titolo', B, { size: 12 });
    gTela(svg, 960, 450, s);
  });
  passiGsap('f-giro', function (k, tl) {
    function pausa(et) { tl.to({}, { duration: 0.3 }); tl.addLabel(et); }
    // 1 · Giulia modifica index.html
    tl.to(k('modG'), { opacity: 1, duration: 0.4 }, 's0');
    pausa('s1');
    // 2 · commit: un pallino in più solo nella cronologia di Giulia
    tl.fromTo(k('cG'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.8)', immediateRender: false }, 's1');
    tl.to(k('nota'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('modG'), { opacity: 0, duration: 0.3 }, '<');
    pausa('s2');
    // 3 · push: il commit va su GitHub
    tl.to(k('pushG'), { scale: 0.9, svgOrigin: '252 94', duration: 0.12, yoyo: true, repeat: 1 }, 's2');
    tl.fromTo(k('vaG'), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, '>');
    tl.to(k('vaG'), { x: 135, duration: 0.9 }, '>');
    tl.to(k('vaG'), { opacity: 0, duration: 0.2 }, '>');
    tl.fromTo(k('cH'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.8)', immediateRender: false }, '<');
    pausa('s3');
    // 4 · fetch: Marco vede la novità, il pulsante diventa pull
    tl.to(k('anelloM'), { opacity: 1, duration: 0.3 }, 's3');
    tl.to(k('fetchM'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('pullM'), { opacity: 1, duration: 0.3 }, '<');
    pausa('s4');
    // 5 · pull: il commit arriva da Marco e il suo index.html si aggiorna
    tl.to(k('anelloM'), { opacity: 0, duration: 0.2 }, 's4');
    tl.fromTo(k('vaM'), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, 's4');
    tl.to(k('vaM'), { x: 140, duration: 0.9 }, '>');
    tl.to(k('vaM'), { opacity: 0, duration: 0.2 }, '>');
    tl.fromTo(k('cM'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.8)', immediateRender: false }, '<');
    tl.to(k('aggM'), { opacity: 1, duration: 0.4 }, '<');
    tl.to(k('pullM'), { opacity: 0, duration: 0.3 }, '<');
    tl.to(k('fetchM'), { opacity: 1, duration: 0.3 }, '<');
    pausa('s5');
  });

  /* ===================== 9.3 · come nasce un conflitto ===================== */
  // scheda di style.css: intestazione con il nome, una riga di codice; le varianti della riga sono pezzi a parte
  function scheda(x, nome, tinta) {
    return gR(x, 40, 270, 150, 16, tinta[0], tinta[1], 2) + gT(x + 20, 70, nome, 16, 800, tinta[3], 'start') +
      gIc('file-code', x + 26, 104, 18, GC.muted) + gT(x + 42, 109, 'style.css', 13, 700, GC.muted, 'start') +
      gR(x + 16, 124, 238, 46, 10, '#ffffff', '#e5e7eb', 1.5);
  }
  function riga(k, x, colore, vis, tono) {
    return gG(k, gT(x + 30, 153, 'h1 { color: <tspan font-weight="800" fill="' + (tono || GC.ink) + '">' + colore + '</tspan>; }', 15, 500, GC.ink, 'start', MONO), vis);
  }
  costruisci('f-conflitto', function (svg) {
    var B = GC.blu, V = GC.verde, R = GC.rosso, VI = GC.viola, s = '';
    var X = [30, 345, 660];
    s += scheda(X[0], 'Giulia', B) + scheda(X[1], 'GitHub', VI) + scheda(X[2], 'Marco', B);
    X.forEach(function (x, i) { s += riga('nv' + i, x, 'navy', true); s += riga('rd' + i, x, 'red', false, R[3]); });
    s += riga('gr2', X[2], 'green', false, V[3]);
    s += gG('commitM', gR(X[2] + 176, 54, 78, 26, 13, B[2]) + gT(X[2] + 215, 72, 'commit', 12, 700, '#ffffff'));
    // le buste
    s += busta('pG', 240, 230, 'push', B, { size: 13 }) + busta('pM', 720, 230, 'push', B, { size: 13 });
    s += gG('no', gSegno(612, 230, false, 13) + gR(520, 252, 184, 30, 15, R[0], R[2], 2) + gT(612, 272, 'prima fai pull!', 14, 700, R[3]));
    s += busta('pl', 560, 230, 'pull', B, { size: 13 });
    // il file di Marco in conflitto, e risolto
    var cy = 270, cx = 530;
    s += gG('conf', gR(cx, cy, 400, 166, 14, '#ffffff', R[2], 3) + gR(cx + 18, cy - 14, 116, 28, 14, R[2]) + gT(cx + 76, cy + 5, 'CONFLITTO', 13, 800, '#ffffff') +
      ['<<<<<<< HEAD', 'h1 { color: green; }', '=======', 'h1 { color: red; }', '>>>>>>> a1b2c3d'].map(function (r, i) {
        var segno = i % 2 === 0;
        return gT(cx + 24, cy + 40 + i * 26, r.replace(/</g, '&lt;').replace(/>/g, '&gt;'), 15, segno ? 800 : 500, segno ? R[3] : GC.ink, 'start', MONO);
      }).join(''));
    s += gG('ris', gR(cx, cy, 400, 166, 14, '#ffffff', V[2], 3) + gR(cx + 18, cy - 14, 100, 28, 14, V[2]) + gT(cx + 68, cy + 5, 'RISOLTO', 13, 800, '#ffffff') +
      gT(cx + 24, cy + 66, 'h1 { color: red; }', 15, 500, GC.ink, 'start', MONO) + gT(cx + 24, cy + 104, 'segni cancellati, scelta fatta insieme', 13, 600, GC.muted, 'start') +
      gSegno(cx + 368, cy + 60, true, 12));
    s += busta('pF', 720, 230, 'merge e push', V, { size: 13 });
    s += gG('fine', gSegno(480, 230, true, 14));
    gTela(svg, 960, 450, s);
  });
  passiGsap('f-conflitto', function (k, tl) {
    function pausa(et) { tl.to({}, { duration: 0.3 }); tl.addLabel(et); }
    function viaggio(b, dx, t0) {
      tl.fromTo(k(b), { opacity: 0, x: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t0);
      tl.to(k(b), { x: dx, duration: 0.9 }, '>');
    }
    function cambia(da, a, t0) { tl.to(k(da), { opacity: 0, duration: 0.25 }, t0); tl.to(k(a), { opacity: 1, duration: 0.3 }, '<+0.1'); }
    // 1 · Giulia: red, commit e push; GitHub ha la sua versione
    cambia('nv0', 'rd0', 's0');
    viaggio('pG', 240, '>');
    tl.to(k('pG'), { opacity: 0, duration: 0.2 }, '>');
    cambia('nv1', 'rd1', '<');
    pausa('s1');
    // 2 · Marco, senza pull, cambia la stessa riga in green e fa commit
    cambia('nv2', 'gr2', 's1');
    tl.fromTo(k('commitM'), { opacity: 0, scale: 0.6, svgOrigin: '875 67' }, { opacity: 1, scale: 1, svgOrigin: '875 67', duration: 0.4, ease: 'back.out(2)', immediateRender: false }, '>');
    pausa('s2');
    // 3 · il push di Marco viene respinto
    viaggio('pM', -90, 's2');
    tl.to(k('pM'), { x: -40, duration: 0.3, ease: 'power2.out' }, '>');
    tl.to(k('no'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('pM'), { opacity: 0, duration: 0.2 }, '>+0.2');
    pausa('s3');
    // 4 · pull: la stessa riga è diversa, merge conflict
    tl.to(k('no'), { opacity: 0, duration: 0.25 }, 's3');
    viaggio('pl', 150, 's3+=0.1');
    tl.to(k('pl'), { opacity: 0, duration: 0.2 }, '>');
    tl.fromTo(k('conf'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, '<');
    pausa('s4');
    // 5 · scelta fatta insieme, segni cancellati, commit del merge e push: tutti uguali
    cambia('conf', 'ris', 's4');
    cambia('gr2', 'rd2', '<');
    tl.to(k('commitM'), { opacity: 0, duration: 0.25 }, '<');
    viaggio('pF', -120, '>+0.2');
    tl.to(k('pF'), { opacity: 0, duration: 0.2 }, '>');
    tl.fromTo(k('fine'), { opacity: 0, scale: 0.5, svgOrigin: '480 230' }, { opacity: 1, scale: 1, svgOrigin: '480 230', duration: 0.4, ease: 'back.out(2)', immediateRender: false }, '<');
    pausa('s5');
  });
