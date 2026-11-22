/* Modulo Logica e IA simbolica — aiuti comuni a tutte le scene e ai widget (montato in testa a ogni assets/capitolo-NN.js da monta_js.py) */
(function () {
  'use strict';
  var K = window.SCENA, S = K.S, costruisci = K.costruisci, W = window.WIDGET;
  var PELLE = '#e8b48c', CAPELLI = '#3a2b24', VERDE = 'var(--brand-600)', AMBRA = 'var(--accent-500)';

  /* Punta di freccia comune (una per scena, colore del tratto). */
  function frecce(svg, pre) {
    var d = S(svg, 'defs', {});
    [['ok', VERDE], ['att', AMBRA], ['n', 'var(--border-strong)']].forEach(function (c) {
      var m = S(d, 'marker', { id: pre + '-' + c[0], viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto' });
      S(m, 'path', { d: 'M0 0 L10 5 L0 10 z', fill: c[1] });
    });
  }

  /* Persona con volto minimo e braccia corte, in piedi con i piedi in (x, y).
     o: { maglia, capelli: 'corti'|'coda', berretto: colore, binocolo: 'occhi'|'mano', p, f } */
  function persona(svg, x, y, o) {
    o = o || {};
    var g = S(svg, 'g', K.pa(o)), maglia = o.maglia || VERDE;
    function E(t, a) { return S(g, t, a); }
    // gambe e scarpe
    E('path', { d: 'M' + (x - 7) + ' ' + (y - 36) + ' V' + (y - 4) + ' M' + (x + 7) + ' ' + (y - 36) + ' V' + (y - 4), stroke: 'var(--ink-muted)', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
    E('path', { d: 'M' + (x - 13) + ' ' + y + ' h11 M' + (x + 2) + ' ' + y + ' h11', stroke: 'var(--ink)', 'stroke-width': 6, 'stroke-linecap': 'round' });
    // busto
    E('rect', { x: x - 16, y: y - 80, width: 32, height: 48, rx: 10, fill: maglia });
    // braccia (spalla → gomito in basso → mano); con il binocolo agli occhi le mani salgono al viso
    var mani;
    if (o.binocolo === 'occhi') {
      E('path', { d: 'M' + (x - 13) + ' ' + (y - 74) + ' L' + (x - 18) + ' ' + (y - 58) + ' L' + (x - 6) + ' ' + (y - 96), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      E('path', { d: 'M' + (x + 13) + ' ' + (y - 74) + ' L' + (x + 18) + ' ' + (y - 58) + ' L' + (x + 6) + ' ' + (y - 96), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      mani = [[x - 6, y - 96], [x + 6, y - 96]];
    } else {
      E('path', { d: 'M' + (x - 14) + ' ' + (y - 74) + ' L' + (x - 22) + ' ' + (y - 54) + ' L' + (x - 18) + ' ' + (y - 36), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      E('path', { d: 'M' + (x + 14) + ' ' + (y - 74) + ' L' + (x + 22) + ' ' + (y - 54) + ' L' + (x + 18) + ' ' + (y - 36), stroke: maglia, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
      mani = [[x - 18, y - 36], [x + 18, y - 36]];
    }
    // testa: collo, viso, capelli, occhi con pupille, sopracciglia, bocca
    E('rect', { x: x - 4, y: y - 88, width: 8, height: 8, fill: PELLE });
    var ty = y - 104;
    if (o.capelli === 'coda') E('path', { d: 'M' + (x + 12) + ' ' + (ty - 6) + ' q12 6 8 24', stroke: CAPELLI, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' });
    E('circle', { cx: x, cy: ty, r: 16, fill: PELLE });
    E('path', { d: 'M' + (x - 16) + ' ' + (ty - 1) + ' a16 16 0 0 1 32 0 q-8 -9 -16 -7 q-9 -2 -16 7 z', fill: CAPELLI });
    if (o.berretto) {   // berretto con visiera (guardia)
      E('path', { d: 'M' + (x - 16) + ' ' + (ty - 5) + ' a16 14 0 0 1 32 0 z', fill: o.berretto });
      E('rect', { x: x - 19, y: ty - 7, width: 38, height: 5, rx: 2.5, fill: 'var(--ink)' });
    }
    if (o.binocolo !== 'occhi') {
      [-6, 6].forEach(function (d) {
        E('circle', { cx: x + d, cy: ty + 2, r: 3.4, fill: '#fff' });
        E('circle', { cx: x + d, cy: ty + 2.4, r: 1.9, fill: 'var(--ink)' });
        E('path', { d: 'M' + (x + d - 4) + ' ' + (ty - 4) + ' h8', stroke: CAPELLI, 'stroke-width': 1.6, 'stroke-linecap': 'round' });
      });
    }
    E('path', { d: 'M' + (x - 5) + ' ' + (ty + 9) + ' q5 4 10 0', stroke: 'var(--ink)', 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' });
    // binocolo
    if (o.binocolo === 'occhi') binocolo(g, x, ty + 1);
    else if (o.binocolo === 'mano') binocolo(g, mani[1][0] + 2, mani[1][1] - 6);
    // mani (sopra il binocolo)
    mani.forEach(function (m) { E('circle', { cx: m[0], cy: m[1], r: 4.2, fill: PELLE }); });
    return g;
  }
  function binocolo(g, x, y) {
    [-6, 6].forEach(function (d) { S(g, 'rect', { x: x + d - 5, y: y - 6, width: 10, height: 13, rx: 3, fill: 'var(--ink)' }); });
    S(g, 'rect', { x: x - 2, y: y - 3, width: 4, height: 6, fill: 'var(--ink-muted)' });
  }

  /* Riga di testo con alcune parole in evidenza: parti = [[testo, 'b'|'a'|''], …] */
  function riga(svg, x, y, parti, o, anchor) {
    var t = S(svg, 'text', Object.assign({ x: x, y: y, 'class': 't-n', 'text-anchor': anchor || 'start' }, K.pa(o)));
    parti.forEach(function (p) {
      var s = S(t, 'tspan', {}, p[0]);
      if (p[1] === 'b') { s.setAttribute('font-weight', 700); s.setAttribute('fill', 'var(--brand-ink)'); }
      if (p[1] === 'a') { s.setAttribute('font-weight', 700); s.setAttribute('fill', 'var(--accent-ink)'); }
      if (p[1] === 'k') { s.setAttribute('font-weight', 700); }
    });
    return t;
  }

  /* ---------- altri aiuti comuni: tavole di verità, frasi a pezzi, testo a capo, widget a carte ---------- */
  var ROSSO = 'var(--errore-ink)';

  /* In Presenta in aula un widget deve stare tutto nel palco e occupare lo spazio (le figure sono grandi): parte da uno zoom di 2,2
     e scende finché tutto sta nello spazio, in altezza e in larghezza; si ricalcola quando il contenuto cambia (come nel modulo CSS). */
  var registraOrig = W.registra;
  W.registra = function (nome, fn) { registraOrig(nome, function (el) { fn(el); adattaAula(el); }); };
  function adattaAula(el) {
    var fig = el.closest && el.closest('.pl-figura'); if (!fig) return;
    var t = 0;
    function fit() {
      var z = 2.2;
      for (var k = 0; k < 8; k++) {
        el.style.zoom = z.toFixed(3);
        var sh = fig.scrollHeight, ch = fig.clientHeight, sw = fig.scrollWidth, cw = fig.clientWidth;
        if ((sh <= ch + 1 && sw <= cw + 1) || ch < 100) break;
        z = Math.max(0.4, z * Math.min(ch / sh, cw / sw) * 0.99);
      }
    }
    requestAnimationFrame(fit);
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(fit, 30); }).observe(el, { childList: true, subtree: true, characterData: true });
  }


  /* Valore di verità scritto in una cella: V verde, F rosso. */
  function vf(A, x, y, v, o, g) {
    var t = A.txt(x, y, v, v === 'V' ? 't-b' : (v === 'F' ? 't-e' : 't'), o, 'middle', g);
    t.style.fontSize = '15px'; t.style.fontWeight = '700';
    return t;
  }

  /* Tavola di verità disegnata nello svg.
     x, y: angolo in alto a sinistra; larg: larghezze delle colonne; intest: intestazioni; righe: valori ('V'/'F'/'');
     o.alt: altezza riga (34); o.cella(r, c): opzioni di passo per la cella (null = non disegnarla); o.testa: opzioni per l'intestazione;
     o.finale: indice della colonna da evidenziare (sfondo verde chiaro). Restituisce le coordinate per aggiungere evidenze. */
  function tavola(svg, A, x, y, larg, intest, righe, o) {
    o = o || {};
    var h = o.alt || 34, X = [x], tot = 0;
    larg.forEach(function (w) { X.push(X[X.length - 1] + w); tot += w; });
    var g = A.g(o.testa || {});
    A.box(x, y, tot, h + righe.length * h, 'nodo', {}, g).style.fill = 'var(--surface-000)';
    [].concat(o.finale == null ? [] : o.finale).forEach(function (fc) { var f = A.box(X[fc], y + h, larg[fc], righe.length * h, 'fondo', o.finaleP || {}, g); f.style.fill = { no: 'var(--errore-bg)', att: 'var(--accent-100)' }[o.finaleTono] || 'var(--brand-100)'; });
    A.box(x, y, tot, h, 'fondo', {}, g);
    // intestP: il passo in cui compare l'intestazione di ogni colonna (se la tavola si riempie per colonne, anche l'intestazione arriva con la sua colonna)
    intest.forEach(function (t, c) { var tt = A.txt(X[c] + larg[c] / 2, y + h / 2 + 5, t, 't', (o.intestP && o.intestP[c]) || {}, 'middle', g); tt.style.fontFamily = 'var(--font-mono)'; });
    for (var c = 1; c < larg.length; c++) A.path('M' + X[c] + ' ' + y + ' V' + (y + h + righe.length * h), 'lin', {}, null, g).style.strokeWidth = 1;
    for (var r = 0; r <= righe.length; r++) A.path('M' + x + ' ' + (y + h + r * h) + ' H' + (x + tot), 'lin', {}, null, g).style.strokeWidth = r === 0 ? 2 : 1;
    righe.forEach(function (riga_, r) {
      riga_.forEach(function (v, c) {
        var op = o.cella ? o.cella(r, c) : {};
        if (op === null || !v) return;
        vf(A, X[c] + larg[c] / 2, y + h + r * h + h / 2 + 5, v, op);
      });
    });
    return { X: X, y: y, h: h, tot: tot, riga: function (r) { return y + h + r * h; } };
  }

  /* Evidenzia una riga intera della tavola (rettangolo sotto i valori): cls 'evid' verde, 'guasto' rosso, 'att' ambra. */
  function evidRiga(A, T, r, cls, o) {
    var b = A.box(T.X[0] + 2, T.riga(r) + 2, T.tot - 4, T.h - 4, 'nodo', o);
    var st = { evid: 'fill:var(--brand-100);stroke:var(--brand-600)', guasto: 'fill:var(--errore-bg);stroke:var(--errore-ink)', att: 'fill:var(--accent-100);stroke:var(--accent-500)', tratt: 'fill:none;stroke:var(--accent-500);stroke-dasharray:6 4' }[cls];
    b.setAttribute('style', st + ';stroke-width:2');
    return b;
  }

  /* Frase scritta a pezzi, centrata in cx: pezzi = [[testo, tipo]], tipo '' normale, 'a' ambra (connettivo), 'b' verde (atomica), 'k' grassetto.
     Misura i pezzi dopo averli scritti e restituisce per ciascuno { x0, x1, centro }. */
  function frase(svg, cx, y, pezzi, o, dim) {
    var g = S(svg, 'g', K.pa(o)), xs = [], x = 0;
    pezzi.forEach(function (p) {
      var t = S(g, 'text', { x: x, y: y, 'class': 't-n', 'text-anchor': 'start' }, p[0]);
      t.style.fontSize = (dim || 20) + 'px';
      t.style.whiteSpace = 'pre';   // gli spazi in testa e in coda contano nella misura
      if (p[1] === 'a') { t.setAttribute('fill', 'var(--accent-ink)'); t.style.fontWeight = '700'; }
      if (p[1] === 'b') { t.setAttribute('fill', 'var(--brand-ink)'); t.style.fontWeight = '700'; }
      if (p[1] === 'k') { t.style.fontWeight = '700'; }
      if (p[1] === 'm') { t.style.fontFamily = 'var(--font-mono)'; }
      var w = t.getComputedTextLength ? t.getComputedTextLength() : p[0].length * (dim || 20) * 0.5;
      if (!w) w = p[0].length * (dim || 20) * 0.5;
      // la larghezza resta quella misurata anche quando arriva il carattere del sito: sottolineature e frecce restano allineate
      if (p[0].trim()) { t.setAttribute('textLength', w.toFixed(1)); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
      xs.push([x, x + w]); x += w;
    });
    var sp = cx - x / 2;
    [].forEach.call(g.children, function (t, i) { t.setAttribute('x', xs[i][0] + sp); });
    return { g: g, pezzi: xs.map(function (a) { return { x0: a[0] + sp, x1: a[1] + sp, c: (a[0] + a[1]) / 2 + sp }; }) };
  }

  /* Testo su più righe (a capo dopo circa n caratteri). */
  function acapo(testo, n) {
    var parole = testo.split(' '), righe = [''];
    parole.forEach(function (p) {
      var r = righe[righe.length - 1];
      if (r && (r + ' ' + p).length > n) righe.push(p); else righe[righe.length - 1] = r ? r + ' ' + p : p;
    });
    return righe;
  }
  function righe(A, x, y, testo, n, cls, o, anchor, passo) {
    return acapo(testo, n).map(function (r, i) { return A.txt(x, y + i * (passo || 18), r, cls || 't-n', o, anchor || 'start'); });
  }

  /* Pillola con una scritta (vera / falsa / certo / probabile). tono: 'ok' | 'no' | 'att' */
  function pillola(A, cx, cy, testo, tono, o, w) {
    w = w || Math.max(54, testo.length * 8 + 18);
    var g = A.g(o);
    var b = A.box(cx - w / 2, cy - 12, w, 24, tono === 'ok' ? 'nodo evid' : (tono === 'no' ? 'nodo guasto' : 'nodo'), {}, g); b.setAttribute('rx', 12);
    if (tono === 'att') b.setAttribute('style', 'fill:var(--accent-100);stroke:var(--accent-500)');
    A.txt(cx, cy + 5, testo, tono === 'ok' ? 't-b' : (tono === 'no' ? 't-e' : 't-a'), {}, 'middle', g);
    return g;
  }

  /* Widget a carte: una frase per volta, lo studente sceglie e al clic vede la spiegazione.
     carte: [{ testo, giusta: chiave, spiega, nome? }]; scelte: [[chiave, etichetta]] */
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


  /* Widget «scrivi tu»: una carta per volta, lo studente scrive la risposta.
     formula = true: scrive una formula, controllata con la tavola di verità (va bene ogni formula equivalente);
     formula = false: scrive una frase in italiano, la confronta con la soluzione e dice lui se era giusta.
     carte: [{ testo, legenda: 'p = «…», q = «…»', sol, spiega }] */
  var SIMBOLI = ['¬', '∧', '∨', '⊕', '→', '↔', '(', ')'];
  // dalla tastiera: ! o ~ per ¬, & per ∧, | per ∨, ^ per ⊕, -> per →, <-> per ↔
  function normalizza(s) {
    return s.replace(/<->|<=>/g, '↔').replace(/->|=>/g, '→').replace(/[!~]/g, '¬').replace(/&/g, '∧').replace(/\|/g, '∨').replace(/\^/g, '⊕');
  }
  // precedenza del capitolo: ¬, poi ∧, poi ∨ e ⊕, poi →, infine ↔. null se la formula non è ben formata
  function leggiFormula(s) {
    var t = normalizza(s).replace(/\s+/g, ''), i = 0, lettere = {};
    function no() { throw 0; }
    function bin(a, b, f) { return function (v) { return f(a(v), b(v)); }; }
    function sse() { var a = imp(); while (t[i] === '↔') { i++; a = bin(a, imp(), function (x, y) { return x === y; }); } return a; }
    function imp() { var a = o(); if (t[i] === '→') { i++; a = bin(a, imp(), function (x, y) { return !x || y; }); } return a; }
    function o() {
      var a = e();
      while (t[i] === '∨' || t[i] === '⊕') {
        var vel = t[i++] === '∨';
        a = bin(a, e(), vel ? function (x, y) { return x || y; } : function (x, y) { return x !== y; });
      }
      return a;
    }
    function e() { var a = non(); while (t[i] === '∧') { i++; a = bin(a, non(), function (x, y) { return x && y; }); } return a; }
    function non() {
      var c = t[i];
      if (c === '¬') { i++; var a = non(); return function (v) { return !a(v); }; }
      if (c === '(') { i++; var b = sse(); if (t[i++] !== ')') no(); return b; }
      if (c && /[a-z]/.test(c)) { i++; lettere[c] = 1; return function (v) { return v[c]; }; }
      no();
    }
    try { var f = sse(); if (i !== t.length) no(); return { f: f, lettere: Object.keys(lettere) }; } catch (x) { return null; }
  }
  function equivalenti(a, b, lettere) {
    for (var k = 0; k < 1 << lettere.length; k++) {
      var v = {}; lettere.forEach(function (l, j) { v[l] = !!(k >> j & 1); });
      if (a.f(v) !== b.f(v)) return false;
    }
    return true;
  }
  function widgetScrivi(nome, titolo, carte, formula, fineTesto) {
    W.registra(nome, function (el) {
      var d = W.dati(el);   // carte e messaggio finale dal testo del capitolo (testi/cap-NN.md)
      if (d) { carte = d.carte; fineTesto = d.fine || fineTesto; }
      if (!carte || !carte.length) { el.textContent = 'Mancano le carte di questo widget: vanno scritte come righe numerate nel blocco [WIDGET] di testi/cap-NN.md.'; return; }
      var b = W.base(el, titolo, 'carta 1 di ' + carte.length);
      var badge = el.querySelector('.wid-badge');
      var n = 0, punti = 0, fatto = false;
      b.ctrl.className = 'wid-carte';
      var carta = W.h('blockquote', { 'class': 'carta-frase' }), leg = W.h('p', { 'class': 'carta-legenda' });
      var campo = W.h(formula ? 'input' : 'textarea', { 'class': 'carta-campo', spellcheck: 'false', autocomplete: 'off', 'aria-label': formula ? 'La tua formula' : 'La tua frase' });
      if (!formula) campo.rows = 2;
      var simboli = W.h('div', { 'class': 'wid-gruppo', role: 'group', 'aria-label': 'Simboli' }, SIMBOLI.map(function (s) {
        return W.bottone(s, function () { campo.setRangeText(s, campo.selectionStart, campo.selectionEnd, 'end'); campo.focus(); });
      }));
      var bCo = W.bottone(formula ? 'Controlla' : 'Confronta con la soluzione', controlla, 'primario');
      var bSo = W.bottone('Soluzione', function () { chiudi(false); });
      var bSi = W.bottone('La mia diceva la stessa cosa', function () { punti++; avanti(); });
      var bNo = W.bottone('La mia era diversa', avanti);
      var bAv = W.bottone('Avanti', avanti, 'primario');
      var bDa = W.bottone('Ricomincia', function () { n = 0; punti = 0; mostra(); });
      var tutti = [bCo, bSo, bSi, bNo, bAv, bDa];
      b.ctrl.appendChild(carta); b.ctrl.appendChild(campo); if (formula) b.ctrl.appendChild(simboli);
      b.ctrl.appendChild(W.h('div', { 'class': 'wid-gruppo' }, tutti));
      b.chiudi();
      function vedi(q) { tutti.forEach(function (t) { t.hidden = q.indexOf(t) < 0; }); }
      function avanti() { n++; mostra(); }
      function mostra() {
        if (n >= carte.length) {
          carta.textContent = 'Risposte giuste: ' + punti + ' su ' + carte.length + '.';
          campo.hidden = simboli.hidden = true; vedi([bDa]); badge.textContent = 'fine';
          b.dica(fineTesto || 'Premi «Ricomincia» per rifarlo.', 'ok'); return;
        }
        var c = carte[n]; fatto = false;
        badge.textContent = 'carta ' + (n + 1) + ' di ' + carte.length;
        carta.textContent = c.testo; leg.textContent = c.legenda; carta.appendChild(leg);
        campo.hidden = simboli.hidden = false; campo.value = ''; campo.readOnly = false;
        vedi(formula ? [bCo, bSo] : [bCo]);
        b.dica(formula ? 'Scrivi la formula con le lettere della legenda (tasti qui sotto, oppure ! & | ^ -> <->), poi «Controlla».'
                       : 'Scrivi la frase in italiano, poi confrontala con la soluzione.');
      }
      function chiudi(ok) {
        var c = carte[n]; fatto = true; campo.readOnly = true; if (ok) punti++;
        vedi([bAv]); bAv.textContent = n === carte.length - 1 ? 'Vedi il risultato' : 'Avanti';
        b.dica((ok ? 'Giusto. ' : 'Una soluzione: ' + c.sol + '. ') + c.spiega, ok ? 'ok' : 'no');
      }
      function controlla() {
        var c = carte[n];
        if (!campo.value.trim()) return b.dica(formula ? 'Scrivi prima la formula.' : 'Scrivi prima la frase.', 'no');
        if (!formula) {
          fatto = true; campo.readOnly = true; vedi([bSi, bNo]);
          return b.dica('Una traduzione: ' + c.sol + '. ' + c.spiega + ' La tua diceva la stessa cosa?');
        }
        var tua = leggiFormula(campo.value), legenda = c.legenda.match(/\b[a-z](?= =)/g);
        if (!tua) return b.dica('Non è una formula ben formata: controlla connettivi e parentesi.', 'no');
        var fuori = tua.lettere.filter(function (l) { return legenda.indexOf(l) < 0; });
        if (fuori.length) return b.dica('La lettera ' + fuori[0] + ' non è nella legenda.', 'no');
        if (equivalenti(tua, leggiFormula(c.sol), legenda)) chiudi(true);
        else b.dica('Non ancora: questa formula dice una cosa diversa dalla frase. Riprova, oppure guarda la soluzione.', 'no');
      }
      if (formula) campo.addEventListener('input', function () {   // -> diventa → mentre si scrive
        var v = campo.value, w = normalizza(v);
        if (w !== v) { var k = campo.selectionStart - (v.length - w.length); campo.value = w; campo.setSelectionRange(k, k); }
      });
      campo.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && formula) { ev.preventDefault(); if (fatto) avanti(); else controlla(); }
      });
      mostra();
    });
  }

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
  function personaFumetto(tipo) {
    var INK = '#2c3b3a', PE = '#f2b896', PE2 = '#e19d7c', F = tipo === 'ragazza', U = tipo === 'uomo';
    var MAGLIA = F ? '#e9a313' : U ? '#4f8a5b' : '#5a8fb5', MAGLIA2 = F ? '#cf8f0c' : U ? '#3f7449' : '#4a7ea0', PANT = F ? '#5b4a7a' : U ? '#4a4f57' : '#3d5a80', CAP = F ? '#7a3f22' : U ? '#6b5440' : '#3a2a22';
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
    s += braccio([-sp, -86], [-sp - 5, -66], [-sp - 4, -48]);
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
    s += braccio([sp, -86], [sp + 5, -66], [sp + 4, -48]);
    return s;
  }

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

})();
