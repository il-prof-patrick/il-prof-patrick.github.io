/* Kit delle animazioni GSAP, copiato da Logica e IA simbolica (_sorgenti/js_aiuti.js): stesso stile infografica in tutti i moduli.
   Sta in una funzione sua e si espone in window.GSAPKIT; monta_js.py lo mette prima delle scene dei capitoli che lo usano. */
(function () {
  'use strict';
  /* ===================== kit delle animazioni GSAP (stile infografica della pipeline di ML) =====================
     Colori fissi su un fondo bianco proprio, come gli schemi: si leggono uguali nel tema chiaro e in quello scuro.
     Ogni scena disegna nel markup il passo 0 (i pezzi dei passi dopo hanno opacity="0" e un data-k) e registra in
     ANIM_HOOK una timeline GSAP con un'etichetta per passo (s0, s1, …): «Avanti» suona il tratto tra due etichette,
     «Indietro» e «Ricomincia» saltano. Regole: un pezzo con data-k non ha transform nel markup (lo gestisce GSAP);
     gli attributi (width, fill) si animano solo con fromTo, perché la copia delle slide eredita lo stato del momento. */
  var GC = { navy: '#1e2a4a', ink: '#111827', muted: '#374151', grigio: '#6b7280',
    blu: ['#dbeafe', '#93c5fd', '#2563eb', '#1d4ed8'], verde: ['#dcfce7', '#86efac', '#22c55e', '#15803d'],
    rosso: ['#fee2e2', '#fca5a5', '#ef4444', '#b91c1c'], arancio: ['#ffedd5', '#fdba74', '#f97316', '#c2410c'],
    viola: ['#ede9fe', '#c4b5fd', '#7c3aed', '#6d28d9'], sabbia: ['#fef3c7', '#fcd34d', '#d97706', '#92400e'] };
  function gT(x, y, s, size, w, fill, anchor, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 16) + '" font-weight="' + (w || 400) + '" fill="' + (fill || GC.ink) +
      '" text-anchor="' + (anchor || 'middle') + '"' + (extra || '') + '>' + s + '</text>';
  }
  function gR(x, y, w, h, r, fill, stroke, sw, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  // pezzo animato: lo trova la timeline con data-k; nascosto al passo 0 se vis è falso
  function gG(k, html, vis) { return '<g data-k="' + k + '"' + (vis ? '' : ' opacity="0"') + '>' + html + '</g>'; }
  function gIc(nome, x, y, s, col) {
    return '<g transform="translate(' + (x - s / 2) + ' ' + (y - s / 2) + ') scale(' + (s / 24) + ')" fill="none" stroke="' + col +
      '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ((window.ICONE || {})[nome] || '') + '</g>';
  }
  function gPill(cx, cy, testo, tinta, size) {
    size = size || 15; var w = testo.length * size * 0.62 + 30;
    return gR(cx - w / 2, cy - 15, w, 30, 15, tinta[2]) + gT(cx, cy + size * 0.36, testo, size, 700, '#ffffff');
  }
  // freccia che si disegna: tratto con pathLength 1 (dash 1, offset 1 = nascosto) e punta che compare alla fine
  function gFreccia(k, d, punta, col, tratt) {
    return '<path data-k="' + k + '" d="' + d + '" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="' + col + '" stroke-width="3"/>' +
      '<path data-k="' + k + 'p" d="' + punta + '" fill="' + col + '" opacity="0"/>';
  }
  function gTela(svg, w, h, corpo) {
    svg.setAttribute('style', "font-family:Inter,'Segoe UI',system-ui,sans-serif");
    svg.innerHTML = '<rect width="' + w + '" height="' + h + '" rx="20" fill="#ffffff"/>' + corpo;
  }
  // collega la timeline della scena al motore dei passi di sito.js (un hook per ogni copia: pagina e slide)
  function passiGsap(id, prepara) {
    window.ANIM_HOOK = window.ANIM_HOOK || {};
    window.ANIM_HOOK[id] = function (el, svg) {
      var gsap = window.gsap; if (!gsap) return {};       // senza GSAP resta disegnato il passo 0
      function k() { var a = []; [].forEach.call(arguments, function (n) { a = a.concat([].slice.call(svg.querySelectorAll('[data-k="' + n + '"]'))); }); return a; }
      gsap.set(svg.querySelectorAll('[data-k]'), { clearProps: 'all' });   // la copia delle slide eredita gli stili del momento in cui è stata clonata
      var tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'power2.inOut' } });
      tl.addLabel('s0', 0);
      prepara(k, tl, gsap, svg);
      var corsa = null;
      return {
        passo: function (i, anim, lista) {
          if (corsa) { corsa.kill(); corsa = null; }
          if (anim && i > 0) {
            tl.seek('s' + (i - 1), false);
            corsa = tl.tweenFromTo('s' + (i - 1), 's' + i);
            lista.push({ stop: function () { if (corsa) { corsa.kill(); corsa = null; } } });
          } else tl.seek('s' + i, false);
        }
      };
    };
  }
  // persona a fumetto, piatta, di fronte (examples/animazioni-riferimento/persone-fumetto.html): piedi in 0,0
  // tipo: 'ragazzo' | 'ragazza' | 'uomo'; o: { maglia: [colore, bordino], berretto: colore, binocolo: 'occhi' | 'mano', braccio: 'alza' }
  function personaFumetto(tipo, o) {
    o = o || {};
    var INK = '#2c3b3a', PE = '#f2b896', PE2 = '#e19d7c', F = tipo === 'ragazza', U = tipo === 'uomo';
    var MAGLIA = F ? '#e9a313' : U ? '#4f8a5b' : '#5a8fb5', MAGLIA2 = F ? '#cf8f0c' : U ? '#3f7449' : '#4a7ea0', PANT = F ? '#5b4a7a' : U ? '#4a4f57' : '#3d5a80', CAP = F ? '#7a3f22' : U ? '#6b5440' : '#3a2a22';
    if (o.maglia) { MAGLIA = o.maglia[0]; MAGLIA2 = o.maglia[1]; }
    var sp = F ? 16 : 19, s = '';
    function braccio(a, g, m) {
      var w = F ? 10 : 12, p = 'M' + a.join(' ') + 'L' + g.join(' '), f = 'M' + g.join(' ') + 'L' + m.join(' ');
      return '<path d="' + f + '" stroke="' + PE + '" stroke-width="' + (w - 2) + '" stroke-linecap="round" fill="none"/><circle cx="' + m[0] + '" cy="' + m[1] + '" r="' + (w / 2 + 0.5) + '" fill="' + PE + '"/>' +
        '<path d="' + p + '" stroke="' + MAGLIA2 + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/><path d="' + p + '" stroke="' + MAGLIA + '" stroke-width="' + (w - 3) + '" stroke-linecap="round" fill="none"/>';
    }
    if (F) s += '<path d="M-25 -126Q-28 -92 -18 -90L18 -90Q28 -92 25 -126Q25 -157 0 -157Q-25 -157 -25 -126Z" fill="' + CAP + '"/>';
    s += '<path d="M-19 0Q-20 -9 -10 -9Q-1 -9 -1 0Z" fill="' + INK + '"/><path d="M1 0Q1 -9 10 -9Q20 -9 19 0Z" fill="' + INK + '"/>';
    s += F ? '<path d="M-13 -54L-12 -8L-3 -8L-1 -54Z" fill="' + PANT + '"/><path d="M1 -54L3 -8L12 -8L13 -54Z" fill="' + PANT + '"/>'
      : '<path d="M-16 -54L-14 -8L-3 -8L-1 -54Z" fill="' + PANT + '"/><path d="M1 -54L3 -8L14 -8L16 -54Z" fill="' + PANT + '"/>';
    s += o.binocolo === 'occhi' ? '' : braccio([-sp, -86], [-sp - 5, -66], [-sp - 4, -48]);
    s += F ? '<path d="M-17 -50Q-14 -70 -16 -86Q-10 -95 0 -95Q10 -95 16 -86Q14 -70 17 -50Z" fill="' + MAGLIA + '"/>'
      : '<path d="M-20 -50L-21 -84Q-20 -94 -8 -95L8 -95Q20 -94 21 -84L20 -50Z" fill="' + MAGLIA + '"/>';
    s += U ? '<path d="M-7 -95L0 -86L7 -95" stroke="' + MAGLIA2 + '" stroke-width="2.2" fill="none" stroke-linejoin="round"/>'
      : '<path d="M-6 -94Q0 -89 6 -94" stroke="' + MAGLIA2 + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    s += '<rect x="' + (F ? -5 : -6) + '" y="-102" width="' + (F ? 10 : 12) + '" height="10" rx="3" fill="' + PE2 + '"/>';
    s += '<ellipse cx="-21" cy="-124" rx="4" ry="6" fill="' + PE2 + '"/><ellipse cx="21" cy="-124" rx="4" ry="6" fill="' + PE2 + '"/>';
    s += F ? '<path d="M-20 -128Q-20 -152 0 -152Q20 -152 20 -128Q20 -110 12 -103Q6 -99 0 -99Q-6 -99 -12 -103Q-20 -110 -20 -128Z" fill="' + PE + '"/>'
      : '<path d="M-21 -128Q-21 -153 0 -153Q21 -153 21 -128Q21 -110 15 -103Q9 -98 0 -98Q-9 -98 -15 -103Q-21 -110 -21 -128Z" fill="' + PE + '"/>';
    if (U) s += '<path fill-rule="evenodd" d="M-20 -118Q-20 -95 0 -94Q20 -95 20 -118Q15 -110 8 -110Q0 -112 -8 -110Q-15 -110 -20 -118ZM-8 -105A8 4.6 0 1 0 8 -105A8 4.6 0 1 0 -8 -105Z" fill="' + CAP + '"/>';
    s += F ? '<path d="M-21 -124Q-22 -153 0 -154Q22 -153 21 -124Q18 -137 6 -142Q-6 -135 -21 -124Z" fill="' + CAP + '"/>'
      : '<path d="M-22 -124Q-24 -152 -2 -157Q19 -158 23 -140Q24 -132 22 -124Q20 -134 14 -139Q4 -141 -6 -139Q-15 -137 -19 -131Q-21 -128 -22 -124Z" fill="' + CAP + '"/>';
    s += '<ellipse cx="-8" cy="-123" rx="2.4" ry="3" fill="' + INK + '"/><ellipse cx="8" cy="-123" rx="2.4" ry="3" fill="' + INK + '"/>';
    if (U) s += '<g fill="none" stroke="' + INK + '" stroke-width="1.8"><rect x="-14.5" y="-128.5" width="12" height="10" rx="3.5"/><rect x="2.5" y="-128.5" width="12" height="10" rx="3.5"/></g><path d="M-2.5 -124.5Q0 -126.5 2.5 -124.5M-14.5 -125L-19.5 -126M14.5 -125L19.5 -126" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    if (F) s += '<path d="M-11 -125L-12.5 -127M11 -125L12.5 -127" stroke="' + INK + '" stroke-width="1.3" stroke-linecap="round"/><path d="M-12 -130Q-8 -132 -4 -130M4 -130Q8 -132 12 -130" stroke="' + CAP + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>';
    else s += '<path d="M-13 -130.5Q-8.5 -132.5 -4 -131M4 -131Q8.5 -132.5 13 -130.5" stroke="' + CAP + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
    s += '<path d="M0 -120Q2.5 -115 -1 -113" stroke="' + PE2 + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    s += U ? '<path d="M-9 -109Q0 -114 9 -109Q4 -108.5 0 -110.5Q-4 -108.5 -9 -109Z" fill="' + CAP + '"/><path d="M-4 -104.5Q0 -102 4 -104.5" stroke="#8a4a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
      : '<path d="M-5 -107Q0 -104 5 -107" stroke="#8a4a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    if (o.berretto) s += '<path d="M-22 -128Q-22 -158 0 -158Q22 -158 22 -128Z" fill="' + o.berretto + '"/><rect x="-25" y="-132" width="50" height="6" rx="3" fill="' + INK + '"/>';
    if (o.binocolo === 'occhi') {   // le due mani portano il binocolo agli occhi
      s += braccio([-sp, -86], [-sp - 6, -72], [-10, -112]) + braccio([sp, -86], [sp + 6, -72], [10, -112]);
      s += '<rect x="-15" y="-131" width="12" height="16" rx="4" fill="' + INK + '"/><rect x="3" y="-131" width="12" height="16" rx="4" fill="' + INK + '"/><rect x="-3" y="-126" width="6" height="6" fill="#4b5563"/>';
    } else if (o.braccio === 'alza') s += braccio([sp, -86], [sp + 14, -96], [sp + 18, -118]);
    else s += braccio([sp, -86], [sp + 5, -66], [sp + 4, -48]);
    if (o.binocolo === 'mano') s += '<g transform="translate(' + (sp + 4) + ' -50)"><rect x="-11" y="-6" width="9" height="13" rx="3" fill="' + INK + '"/><rect x="2" y="-6" width="9" height="13" rx="3" fill="' + INK + '"/><rect x="-2" y="-3" width="4" height="6" fill="#4b5563"/></g>';
    return s;
  }
  // fascia del titolo blu notte, come nella pipeline
  function gBanner(w, testo, larg, y, size) {
    y = y || 18; size = size || 22;
    return gR((w - larg) / 2, y, larg, 48, 14, GC.navy) + gT(w / 2, y + 24 + size * 0.36, testo, size, 700, '#ffffff');
  }
  function gBadge(cx, cy, n, col, r) { r = r || 16; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (col || GC.navy) + '"/>' + gT(cx, cy + r * 0.38, n, Math.round(r * 0.95), 700, '#ffffff'); }
  // spunta verde o croce rossa in un cerchio
  function gSegno(x, y, ok, r) {
    r = r || 10;
    var d = ok ? 'M' + (x - r * 0.45) + ' ' + (y + r * 0.05) + ' l' + (r * 0.3) + ' ' + (r * 0.3) + ' l' + (r * 0.6) + ' ' + (-r * 0.65)
      : 'M' + (x - r * 0.4) + ' ' + (y - r * 0.4) + ' l' + (r * 0.8) + ' ' + (r * 0.8) + ' M' + (x + r * 0.4) + ' ' + (y - r * 0.4) + ' l' + (-r * 0.8) + ' ' + (r * 0.8);
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (ok ? GC.verde[2] : GC.rosso[2]) + '"/><path d="' + d + '" stroke="#fff" stroke-width="' + (r * 0.26) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  // riga con parole in evidenza: pezzi = [[testo, colore o ''], …]; i pezzi colorati in grassetto
  function gParti(x, y, pezzi, size, anchor, peso) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 17) + '" text-anchor="' + (anchor || 'start') + '" xml:space="preserve">' + pezzi.map(function (p) {
      return '<tspan font-weight="' + (p[1] ? 700 : (peso || 400)) + '" fill="' + (p[1] || GC.ink) + '">' + p[0] + '</tspan>'; }).join('') + '</text>';
  }
  // punta di freccia che arriva in (x, y) con direzione ang (gradi; 0 = verso destra): restituisce il d del triangolo
  function gPunta(x, y, ang, L) {
    var a = ang * Math.PI / 180; L = L || 12;
    var bx = x - L * Math.cos(a), by = y - L * Math.sin(a), s_ = Math.sin(a) * L * 0.55, c_ = Math.cos(a) * L * 0.55;
    return 'M' + x + ' ' + y + ' L' + (bx + s_).toFixed(1) + ' ' + (by - c_).toFixed(1) + ' L' + (bx - s_).toFixed(1) + ' ' + (by + c_).toFixed(1) + ' Z';
  }
  // freccia diritta ferma, con la punta disegnata (niente marker)
  function gFr(x1, y1, x2, y2, col, sw) {
    var a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 10 * Math.cos(a), by = y2 - 10 * Math.sin(a);
    return '<path d="M' + x1 + ' ' + y1 + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" stroke="' + (col || GC.navy) + '" stroke-width="' + (sw || 3) + '" fill="none"/>' +
      '<path d="' + gPunta(x2, y2, a * 180 / Math.PI) + '" fill="' + (col || GC.navy) + '"/>';
  }
  function gVF(x, y, v, size, spento) { return gT(x, y, v, size || 18, 800, spento ? '#9ca3af' : v === 'V' ? GC.verde[3] : v === 'F' ? GC.rosso[3] : GC.ink); }
  // tavola di verità: intestazione blu notte, V verdi e F rosse.
  // o: { h, hh, size, tinte: {c: tinta}, evid: {i: tinta}, spente: [i], k: prefisso; con k le celle della riga i stanno in data-k = k+i
  //      (nascoste se o.nascoste) e la sua evidenza in k+i+'e' (nascosta se o.evidNascoste) }
  function gTav(x0, y0, larg, intest, righe, o) {
    o = o || {}; var h = o.h || 40, hh = o.hh || 42, size = o.size || 18, X = [x0], s = '', W_;
    larg.forEach(function (l) { X.push(X[X.length - 1] + l); }); W_ = X[X.length - 1] - x0;
    Object.keys(o.tinte || {}).forEach(function (c) { s += gR(X[c], y0 + hh, larg[c], h * righe.length, 0, o.tinte[c][0]); });
    s += gR(x0, y0, W_, hh, 12, GC.navy) + gR(x0, y0 + hh - 12, W_, 12, 0, GC.navy);
    intest.forEach(function (t, c) { s += gT(X[c] + larg[c] / 2, y0 + hh / 2 + size * 0.36, t, size - 1, 700, '#ffffff'); });
    for (var c = 1; c < larg.length; c++) s += '<path d="M' + X[c] + ' ' + (y0 + hh) + ' V' + (y0 + hh + h * righe.length) + '" stroke="#e5e7eb" stroke-width="1.5"/>';
    righe.forEach(function (r, i) {
      var y = y0 + hh + i * h;
      if (i) s += '<path d="M' + x0 + ' ' + y + ' H' + (x0 + W_) + '" stroke="#e5e7eb" stroke-width="1.5"/>';
      var ev = (o.evid || {})[i];
      if (ev) { var re = gR(x0 + 4, y + 4, W_ - 8, h - 8, 10, ev[0], ev[2], 2.5); s += o.k ? gG(o.k + i + 'e', re, !o.evidNascoste) : re; }
      var celle = r.map(function (v, c) { return gVF(X[c] + larg[c] / 2, y + h / 2 + size * 0.36, v, size, (o.spente || []).indexOf(i) >= 0); }).join('');
      s += o.k ? gG(o.k + i, celle, !o.nascoste) : celle;
    });
    s += gR(x0, y0, W_, hh + h * righe.length, 12, 'none', '#cbd5e1', 2);
    return { s: s, X: X, riga: function (i) { return y0 + hh + i * h; }, h: h, fine: y0 + hh + h * righe.length };
  }
  window.GSAPKIT = { GC: GC, gT: gT, gR: gR, gG: gG, gIc: gIc, gPill: gPill, gFreccia: gFreccia, gTela: gTela, passiGsap: passiGsap, personaFumetto: personaFumetto, gBanner: gBanner, gBadge: gBadge, gSegno: gSegno, gParti: gParti, gPunta: gPunta, gFr: gFr, gVF: gVF, gTav: gTav };
})();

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

  /* ===================== Prova tu · e se spegnessi un linguaggio? ===================== */
  // Il mini sito è una pagina vera, in un iframe isolato (sandbox): i tre pezzi sono stringhe separate
  // e la pagina viene ricomposta ogni volta con solo i linguaggi accesi.
  var SITO_HTML = [
    '<header class="top"><a class="logo" href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M7 2v3M11 2v3M15 2v3"/></svg>Bottega Aurora</a>',
    '<nav><a href="#menu">Menu</a><a href="#dove">Dove siamo</a><a href="#dove">Contatti</a></nav>',
    '<div class="azioni"><button id="tema" type="button">Tema scuro</button><button id="carrello" type="button">Ordine: <span id="n">0</span></button></div></header>',
    '<section class="hero"><h1>Il caffè che ti sveglia il buonumore</h1><p>Torrefazione artigianale e dolci freschi ogni mattina, a due passi da scuola.</p><a class="cta" href="#menu">Guarda il menu</a></section>',
    '<main><h2 id="menu">Il menu di oggi</h2>',
    '<div class="filtri"><button type="button" data-f="tutti" class="on">Tutti</button><button type="button" data-f="caffe">Caffè</button><button type="button" data-f="dolci">Dolci</button></div>',
    '<ul class="griglia">',
    // categoria, nome, descrizione, prezzo, tracciato dell'icona
    [['caffe', 'Espresso', 'Corto, intenso, con la sua crema.', '1,20 €', 'M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4ZM7 2v3M11 2v3M15 2v3'],
     ['caffe', 'Cappuccino', 'Latte montato e una spolverata di cacao.', '1,80 €', 'M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4ZM7 2v3M11 2v3'],
     ['caffe', 'Tè matcha', 'Verde, vellutato, con latte d’avena.', '3,00 €', 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10ZM2 21c0-3 1.9-5.5 6-7 4-1.5 7-1.5 9-3'],
     ['dolci', 'Cornetto', 'Sfogliato, caldo di forno, alla crema.', '1,50 €', 'M3 15c2-7 7-11 13-12 2 0 3 1 3 3-1 6-5 11-12 13-3 .5-5-1.5-4-4ZM8 8l3 3M11 6l3 3'],
     ['dolci', 'Tiramisù', 'Fatto ogni mattina, con mascarpone vero.', '4,50 €', 'M3 11h18v9H3ZM3 11l3-7h12l3 7M8 15h.01M13 15h.01M17 17h.01'],
     ['dolci', 'Brownie', 'Cioccolato fondente e noci, ancora morbido.', '3,20 €', 'M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM4 9l2-5h12l2 5M9 14h.01M14 16h.01M15 12h.01']].map(function (c) {
      return '<li class="card" data-c="' + c[0] + '"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + c[4] + '"/></svg><h3>' + c[1] + '</h3><p>' + c[2] + '</p><div class="riga"><b>' + c[3] + '</b><button class="add" type="button">Aggiungi</button></div></li>';
    }).join(''),
    '</ul></main>',
    '<footer id="dove"><b>Via dei Mille 12</b> · aperti dalle 7:00 alle 19:00 · <a href="#menu">torna al menu</a></footer>'
  ].join('\n');

  var SITO_CSS = [
    ':root{--bg:#fffaf3;--card:#fff;--ink:#2a1e16;--mut:#7a6a5c;--acc:#c8541e;--line:#ecdfd0;--h1:#ffd9a8;--h2:#ff9d6c;--hi:#3b1d0e}',
    '[data-t=scuro]{--bg:#171210;--card:#241c18;--ink:#f6ece2;--mut:#b8a595;--acc:#ff8a4c;--line:#3a2d26;--h1:#4a2616;--h2:#8a3f1c;--hi:#fff1e4}',
    '*{box-sizing:border-box}',
    'body{margin:0;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--ink);transition:background .3s,color .3s}',
    '.top{position:sticky;top:0;z-index:2;display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px;padding:10px 18px;background:var(--bg);border-bottom:1px solid var(--line)}',
    '.logo{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--acc);text-decoration:none}',
    'nav{display:flex;gap:16px;margin-right:auto}nav a{color:var(--mut);font-weight:600;text-decoration:none;transition:color .15s}nav a:hover{color:var(--acc)}',
    '.azioni{display:flex;gap:8px}button{font:inherit;cursor:pointer}',
    '.azioni button,.filtri button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 14px;font-weight:600;transition:background .15s,color .15s,transform .15s}',
    '.azioni button:hover,.filtri button:hover{border-color:var(--acc)}',
    '#carrello.pop{transform:scale(1.12);background:var(--acc);color:#fff}',
    '.hero{padding:34px 18px;text-align:center;color:var(--hi);background:linear-gradient(135deg,var(--h1),var(--h2))}',
    '.hero h1{margin:0 0 8px;font-size:clamp(24px,5vw,34px);line-height:1.15}.hero p{margin:0 auto;max-width:34em}',
    '@media(min-width:700px){.hero{padding:20px 18px 22px}.hero h1{font-size:28px}}',
    '.cta{display:inline-block;margin-top:14px;padding:9px 22px;border-radius:999px;background:var(--hi);color:var(--h1);font-weight:700;text-decoration:none;transition:transform .15s}',
    '.cta:hover{transform:translateY(-2px)}',
    'main{padding:18px 18px 8px}h2{margin:0 0 10px;font-size:20px}',
    '.filtri{display:flex;gap:8px;margin-bottom:14px}.filtri .on{background:var(--acc);border-color:var(--acc);color:#fff}',
    '.griglia{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}',
    '.card{padding:14px;background:var(--card);border:1px solid var(--line);border-radius:14px;transition:transform .2s,box-shadow .2s}',
    '.card:hover{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.14)}',
    '.card svg{color:var(--acc)}.card h3{margin:6px 0 2px;font-size:16px}.card p{margin:0 0 10px;color:var(--mut);font-size:13px;line-height:1.4}',
    '.riga{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '.add{border:0;border-radius:999px;padding:5px 12px;background:var(--acc);color:#fff;font-weight:700;font-size:13px;transition:filter .15s}.add:hover{filter:brightness(1.12)}',
    'footer{padding:16px 18px 20px;color:var(--mut);font-size:13px}footer a{color:var(--acc)}'
  ].join('\n');

  var SITO_JS = [
    'var n=0,num=document.getElementById("n"),car=document.getElementById("carrello");',
    'document.addEventListener("click",function(e){if(e.target.closest("a"))e.preventDefault();});',
    '[].forEach.call(document.querySelectorAll(".add"),function(b){b.onclick=function(){n++;num.textContent=n;car.classList.add("pop");setTimeout(function(){car.classList.remove("pop");},220);',
    ' b.textContent="Aggiunto";setTimeout(function(){b.textContent="Aggiungi";},900);};});',
    '[].forEach.call(document.querySelectorAll(".filtri button"),function(f){f.onclick=function(){',
    ' [].forEach.call(document.querySelectorAll(".filtri button"),function(x){x.classList.toggle("on",x===f);});',
    ' [].forEach.call(document.querySelectorAll(".card"),function(c){c.hidden=f.dataset.f!=="tutti"&&c.dataset.c!==f.dataset.f;});};});',
    'var tema=document.getElementById("tema");tema.onclick=function(){var s=document.documentElement.dataset.t==="scuro";',
    ' document.documentElement.dataset.t=s?"":"scuro";tema.textContent=s?"Tema scuro":"Tema chiaro";};'
  ].join('\n');

  W.registra('linguaggi', function (el) {
    var b = W.base(el, 'Prova tu · e se spegnessi un linguaggio?', 'clicca HTML, CSS, JavaScript');
    var acceso = { html: true, css: true, js: true };
    var voci = [['html', 'HTML', 'struttura'], ['css', 'CSS', 'aspetto'], ['js', 'JavaScript', 'comportamento']];
    b.ctrl.className = 'wid-ling';
    var frame = W.h('iframe', { title: 'Anteprima della pagina web', sandbox: 'allow-scripts', loading: 'lazy' });
    var barra = W.h('div', { 'class': 'barra' }, [W.h('i'), W.h('i'), W.h('i'), W.h('span', { 'class': 'indirizzo', testo: 'https://www.bottegaaurora.it' })]);
    b.ctrl.appendChild(W.h('div', { 'class': 'quadro' }, [barra, frame]));
    var tasti = W.h('div', { 'class': 'wid-ling-tasti', role: 'group', 'aria-label': 'Linguaggi della pagina' });
    var bt = {};
    voci.forEach(function (v) {
      var t = W.h('button', { 'class': 'tasto', type: 'button', 'aria-pressed': 'true' }, [W.h('b', { testo: v[1] }), W.h('span', { testo: v[2] + ' · acceso' })]);
      t.onclick = function () { acceso[v[0]] = !acceso[v[0]]; disegna(); };
      bt[v[0]] = t; tasti.appendChild(t);
    });
    b.ctrl.appendChild(tasti);
    b.chiudi();
    function dica(t, tono) { b.stato.textContent = t; b.stato.className = 'stato passi-desc' + (tono ? ' ' + tono : ''); }
    function disegna() {
      voci.forEach(function (v) {
        bt[v[0]].setAttribute('aria-pressed', String(acceso[v[0]]));
        bt[v[0]].lastChild.textContent = v[2] + (acceso[v[0]] ? ' · acceso' : ' · spento');
      });
      var doc = '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bottega Aurora</title>' +
        (acceso.html && acceso.css ? '<style>' + SITO_CSS + '</style>' : '') + '</head><body style="margin:0">' +
        (acceso.html ? SITO_HTML : '') +
        (acceso.html && acceso.js ? '<script>' + SITO_JS + '<\/script>' : '') + '</body></html>';
      frame.srcdoc = doc;
      if (!acceso.html) dica('Senza HTML non c’è niente da mostrare: CSS e JavaScript descrivono come si vede e come si comporta una pagina, ma qui non c’è nessun elemento a cui applicarsi. Un arredamento e un impianto elettrico senza muri.', 'att');
      else if (acceso.css && acceso.js) dica('Tutti e tre accesi: una pagina moderna, bella e interattiva. Prova i filtri, il pulsante «Aggiungi» e il tema scuro.', 'ok');
      else if (!acceso.css && acceso.js) dica('Senza CSS la struttura c’è e tutto funziona (prova i filtri e il carrello), ma il browser usa l’aspetto di base: niente colori, niente impaginazione. La casa ha i muri e la luce, ma è spoglia.', 'att');
      else if (acceso.css && !acceso.js) dica('Senza JavaScript la pagina è bella ma ferma: i filtri, il carrello e il tema scuro non rispondono. La casa è arredata, ma manca l’impianto elettrico.', 'att');
      else dica('Solo HTML: titoli, testi, elenchi e pulsanti ci sono, ma senza aspetto e senza comportamento. Così erano le prime pagine del Web.', 'att');
    }
    disegna();
  });

})();
