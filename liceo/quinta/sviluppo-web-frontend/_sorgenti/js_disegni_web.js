/* Dispositivi e oggetti disegnati del modulo Sviluppo Web (portatile con il browser, armadio dei server, telefono, tablet,
   nuvola di Internet, busta che viaggia, scheda di un file), nello stile infografica. Servono alle scene dei capitoli 1 e 9:
   monta_js.py mette questo file dopo js_gsap.js e prima delle scene; si usano da window.DISEGNI_WEB. */
(function () {
  'use strict';
  var G = window.GSAPKIT, GC = G.GC, gT = G.gT, gR = G.gR, gG = G.gG, gIc = G.gIc;
  var SL = { scuro: '#334155', medio: '#475569', chiaro: '#94a3b8', velo: '#e2e8f0', carta: '#f8fafc' };   // grigi dei dispositivi

  /* ---------------- dispositivi disegnati (piatti, come nelle infografiche) ---------------- */
  // barra del browser: tre pallini e l'indirizzo; restituisce lo svg
  function barra(x, y, w, h, url, k) {
    var s = gR(x, y, w, h, 4, SL.velo) + [0, 1, 2].map(function (i) {
      return '<circle cx="' + (x + 12 + i * 11) + '" cy="' + (y + h / 2) + '" r="3.4" fill="' + ['#f87171', '#fbbf24', '#34d399'][i] + '"/>'; }).join('');
    s += gR(x + 46, y + 4, w - 54, h - 8, (h - 8) / 2, '#ffffff');
    if (url) s += k ? gG(k, gT(x + 56, y + h / 2 + 4.5, url, 12, 600, GC.muted, 'start'), true) : gT(x + 56, y + h / 2 + 4.5, url, 12, 600, GC.muted, 'start');
    return s;
  }
  // portatile con il browser aperto: (x, y) = angolo in alto a sinistra dello schermo; restituisce lo svg e l'area della pagina
  function portatile(x, y, w, url, k) {
    var h = Math.round(w * 0.6), s = gR(x, y, w, h, 12, SL.scuro) + gR(x + 9, y + 9, w - 18, h - 18, 4, '#ffffff');
    s += barra(x + 9, y + 9, w - 18, 26, url, k);
    s += gR(x - 22, y + h, w + 44, 12, 6, SL.chiaro) + gR(x + w / 2 - 30, y + h, 60, 5, 2.5, SL.medio);
    return { s: s, x: x + 9, y: y + 35, w: w - 18, h: h - 44 };
  }
  // armadio con i server: unità con la lucina verde
  function server(x, y, w, h) {
    var s = gR(x, y, w, h, 10, SL.scuro), n = Math.floor((h - 14) / 32);
    for (var i = 0; i < n; i++) {
      var yy = y + 10 + i * 32;
      s += gR(x + 9, yy, w - 18, 24, 5, SL.medio) + '<circle cx="' + (x + 21) + '" cy="' + (yy + 12) + '" r="4" fill="#4ade80"/>' +
        gR(x + 32, yy + 9, w - 58, 6, 3, '#64748b');
    }
    return s + gR(x + 8, y + h, 14, 6, 2, SL.medio) + gR(x + w - 22, y + h, 14, 6, 2, SL.medio);
  }
  function telefono(cx, y, w, h) {
    return gR(cx - w / 2, y, w, h, 11, SL.scuro) + gR(cx - w / 2 + 5, y + 12, w - 10, h - 24, 4, '#ffffff') + gR(cx - 8, y + 5, 16, 3, 1.5, SL.medio);
  }
  function tablet(cx, y, w, h) {
    return gR(cx - w / 2, y, w, h, 10, SL.scuro) + gR(cx - w / 2 + 7, y + 8, w - 14, h - 22, 4, '#ffffff') + '<circle cx="' + cx + '" cy="' + (y + h - 7) + '" r="3" fill="' + SL.medio + '"/>';
  }
  // finta pagina dentro uno schermo: righe al posto del testo
  function righe(x, y, w, n, col, passo) {
    var s = '';
    for (var i = 0; i < n; i++) s += gR(x, y + i * (passo || 12), w * (i === n - 1 ? 0.6 : 1), 6, 3, col);
    return s;
  }
  // nuvola di Internet
  function nuvola(cx, cy, s) {
    var c = GC.blu[0];
    return '<g fill="' + c + '" stroke="none"><circle cx="' + (cx - 52 * s) + '" cy="' + (cy + 8 * s) + '" r="' + 40 * s + '"/><circle cx="' + cx + '" cy="' + (cy - 18 * s) + '" r="' + 56 * s +
      '"/><circle cx="' + (cx + 54 * s) + '" cy="' + (cy + 6 * s) + '" r="' + 42 * s + '"/>' + gR(cx - 92 * s, cy + 6 * s, 184 * s, 42 * s, 21 * s, c) + '</g>';
  }
  // busta con la scritta: una richiesta o una risposta che viaggia. (cx, cy) = centro alla partenza
  function busta(k, cx, cy, testo, tinta, o) {
    o = o || {}; var size = o.size || 14, w = testo.length * size * 0.58 + 52 + (o.lucchetto ? 20 : 0), h = 32, x = cx - w / 2, y = cy - h / 2;
    var s = gR(x, y, w, h, 16, tinta[0], tinta[2], 2) +
      gR(x + 12, cy - 7, 20, 14, 2, '#ffffff', tinta[2], 1.6) + '<path d="M' + (x + 12) + ' ' + (cy - 7) + ' l10 7 l10 -7" fill="none" stroke="' + tinta[2] + '" stroke-width="1.6"/>' +
      gT(x + 40, cy + size * 0.36, testo, size, 700, tinta[3], 'start');
    if (o.lucchetto) s += gIc('lock', x + w - 18, cy, 15, tinta[3]);
    return gG(k, s, o.vis);
  }
  // scheda di un file (index.html, style.css…) con la sua icona
  function fileChip(x, y, w, nome, ic, tinta) {
    return gR(x, y, w, 46, 10, '#ffffff', tinta[1], 2) + gR(x + 8, y + 8, 30, 30, 7, tinta[0]) + gIc(ic, x + 23, y + 23, 18, tinta[3]) +
      gT(x + 48, y + 28, nome, 14, 700, GC.ink, 'start');
  }
  window.DISEGNI_WEB = { SL: SL, barra: barra, portatile: portatile, server: server, telefono: telefono, tablet: tablet, righe: righe, nuvola: nuvola, busta: busta, fileChip: fileChip };
})();
