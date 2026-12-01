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

  /* ===================== widget a carte (copiato da Logica e IA simbolica, js_aiuti.js) =====================
     Le carte e il messaggio finale stanno nel testo del capitolo (righe numerate del blocco [WIDGET] in testi/cap-NN.md),
     arrivano nell'attributo data-carte e si leggono con W.dati(el). */
  function widgetCarte(nome, titolo, scelte, carte, fineTesto) {
    W.registra(nome, function (el) {
      var d = W.dati(el);   // carte e messaggio finale dal testo del capitolo (testi/cap-NN.md)
      if (d) { carte = d.carte; fineTesto = d.fine || fineTesto; }
      if (!carte || !carte.length) { el.textContent = 'Mancano le carte di questo widget: vanno scritte come righe numerate nel blocco [WIDGET] di testi/cap-NN.md.'; return; }
      var b = W.base(el, titolo, 'carta 1 di ' + carte.length);
      var badge = el.querySelector('.wid-badge');
      var n = 0, punti = 0, risposto = false;
      b.ctrl.className = 'wid-carte';
      var carta = W.h('blockquote', { 'class': 'carta-frase' });
      var tasti = W.h('div', { 'class': 'wid-gruppo', role: 'group', 'aria-label': 'Risposta' });
      var bott = scelte.map(function (s) { var t = W.bottone(s[1], function () { rispondi(s[0]); }); tasti.appendChild(t); return t; });
      var bAv = W.bottone('Avanti', function () { n++; mostra(); }, 'primario');
      var bDa = W.bottone('Ricomincia', function () { n = 0; punti = 0; mostra(); });
      b.ctrl.appendChild(carta); b.ctrl.appendChild(tasti); b.ctrl.appendChild(W.h('div', { 'class': 'wid-gruppo' }, [bAv, bDa]));
      b.chiudi();
      function mostra() {
        risposto = false;
        if (n >= carte.length) {
          carta.textContent = 'Hai risposto bene a ' + punti + ' carte su ' + carte.length + '.';
          tasti.hidden = true; bAv.hidden = true; bDa.hidden = false; badge.textContent = 'fine';
          b.dica(fineTesto || 'Premi «Ricomincia» per rifarlo.', 'ok'); return;
        }
        var c = carte[n];
        badge.textContent = 'carta ' + (n + 1) + ' di ' + carte.length;
        carta.textContent = c.testo; tasti.hidden = false; bAv.hidden = true; bDa.hidden = true;
        bott.forEach(function (t) { t.disabled = false; t.setAttribute('aria-pressed', 'false'); });
        b.dica('Scegli una risposta.');
      }
      function rispondi(k) {
        if (risposto) return; risposto = true;
        var c = carte[n], ok = k === c.giusta; if (ok) punti++;
        bott.forEach(function (t, i) { t.disabled = true; t.setAttribute('aria-pressed', String(scelte[i][0] === k)); });
        bAv.hidden = false; bAv.textContent = n === carte.length - 1 ? 'Vedi il risultato' : 'Avanti';
        b.dica((ok ? 'Giusto. ' : 'Non proprio. ') + (c.nome ? c.nome + ': ' : '') + c.spiega, ok ? 'ok' : 'no');
      }
      mostra();
    });
  }

  /* 9.5 · conflitto o no? */
  widgetCarte('conflitto', '', [['nessun conflitto', 'Nessun conflitto'], ['conflitto', 'Conflitto']], null);

})();
