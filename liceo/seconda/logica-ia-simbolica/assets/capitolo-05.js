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

/* Capitolo 5 · La logica dei predicati — animazioni a passi (GSAP, kit in js_aiuti.js) e widget.
   Lo schema del 5.2 è un SVG in linea scritto da disegni_cap05.py, nello stile infografica della pipeline di ML.
   25/11/2026: animazioni rifatte con GSAP come il cap. 4; il widget «che proprietà ha?» è passato nel cap. 9. */

  // larghezza stimata di un testo in Inter semibold (niente misure: la copia delle slide può non essere a schermo)
  function largo5(t, size) {
    var w = 0;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      w += /[il.,:;()\[\]|' ]/.test(ch) ? 0.3 : /[ftrj]/.test(ch) ? 0.38 : /[mwMW]/.test(ch) ? 0.85 : /[→∧∨¬⊕≡]/.test(ch) ? 0.9 : /[A-Z]/.test(ch) ? 0.72 : 0.6;
    }
    return w * size;
  }
  // una formula a tessere centrata in cx: pezzi = [[testo, ruolo]], ruolo '' testo semplice, altrimenti la chiave di tinte
  // (una tinta oppure null = tessera trasparente, così due versioni della stessa riga hanno le tessere negli stessi punti)
  function fila5(cx, y, pezzi, size, tinte) {
    var PAD = 12, GAP = 4, ws = pezzi.map(function (p) { return largo5(p[0], size) + (p[1] ? 2 * PAD : 0); });
    var x = cx - (ws.reduce(function (a, b) { return a + b; }, 0) + GAP * (pezzi.length - 1)) / 2, s = '';
    pezzi.forEach(function (p, i) {
      var t = p[1] ? tinte[p[1]] : null;
      if (p[1]) s += gR(x, y - size * 1.05, ws[i], size * 1.5, 10, t ? t[0] : 'none', t ? t[1] : null, 2);
      s += gT(x + ws[i] / 2, y, p[0], size, 700, t ? t[3] : GC.ink, 'middle', ' xml:space="preserve"');
      x += ws[i] + GAP;
    });
    return s;
  }

  /* ===================== 5.1 · aprire i blocchi ===================== */
  costruisci('f-blocchi', function (svg) {
    var B = GC.blu, A = GC.arancio, s = '';
    var C = [[40, 'p', 'Tutti gli abbonati entrano gratis'], [136, 'q', 'Anna è abbonata'], [262, 'r', 'Anna entra gratis']];
    // le schede delle tre frasi, nella forma premesse–riga–conclusione
    C.forEach(function (c) { s += gR(40, c[0], 600, 78, 16, '#ffffff', '#cbd5e1', 2); });
    s += '<path d="M60 238 H620" stroke="' + GC.navy + '" stroke-width="3" stroke-linecap="round"/>';
    C.forEach(function (c, i) { s += gG('fr' + i, gT(340, c[0] + 47, c[2], 23, 600, GC.ink), true); });
    // passo 1: tre blocchi chiusi, una lettera ciascuno
    C.forEach(function (c, i) {
      s += gG('bl' + i, gR(40, c[0], 600, 78, 16, '#e5e7eb', '#94a3b8', 2.5) + gT(340, c[0] + 52, c[1], 36, 800, '#475569', 'middle', ' font-style="italic"'));
    });
    // passi 2 e 3: dentro i blocchi; prima solo l'oggetto in comune, poi anche i predicati
    var T2 = { o: B, p: null }, T3 = { o: B, p: A };
    var R = [[['per ogni x,  ', ''], ['Abbonato', 'p'], ['(x)  →  ', ''], ['EntraGratis', 'p'], ['(x)', '']],
      [['Abbonato', 'p'], ['(', ''], ['anna', 'o'], [')', '']], [['EntraGratis', 'p'], ['(', ''], ['anna', 'o'], [')', '']]];
    [1, 2].forEach(function (i) { s += gG('f2_' + i, fila5(340, C[i][0] + 50, R[i], 25, T2)); });
    [0, 1, 2].forEach(function (i) { s += gG('f3_' + i, fila5(340, C[i][0] + 50, R[i], i ? 25 : 21, T3)); });
    // a destra il verdetto di ogni passo
    s += gG('v1', gR(672, 120, 256, 120, 18, GC.rosso[0], GC.rosso[1], 2) + gT(800, 162, 'p,  q  ∴  r', 26, 800, GC.rosso[3], 'middle', ' xml:space="preserve" font-style="italic"') +
      gSegno(722, 206, false, 13) + gT(744, 213, 'non valido', 20, 700, GC.rosso[3], 'start'));
    s += gG('v2', gR(672, 120, 256, 120, 18, B[0], B[1], 2) + gT(800, 164, 'un oggetto', 20, 700, B[3]) + gT(800, 192, 'in comune:', 20, 700, B[3]) + gT(800, 224, 'anna', 24, 800, B[3]));
    s += gG('v3', gR(672, 96, 256, 168, 18, A[0], A[1], 2) + gT(800, 134, 'e due predicati', 19, 700, A[3]) + gT(800, 160, 'in comune', 19, 700, A[3]) +
      gR(692, 186, 216, 56, 14, GC.verde[2]) + gT(800, 221, 'si può dimostrare', 19, 800, '#ffffff'));
    gTela(svg, 960, 380, s);
  });
  passiGsap('f-blocchi', function (k, tl, gsap) {
    [['v1', '800 180'], ['v2', '800 180'], ['v3', '800 180']].forEach(function (o) { gsap.set(k(o[0]), { scale: 0.8, svgOrigin: o[1] }); });
    // passo 1: le frasi si chiudono in tre blocchi, una lettera ciascuno; niente li collega
    tl.to(k('fr0', 'fr1', 'fr2'), { opacity: 0, duration: 0.3 }, 's0');
    tl.to(k('bl0', 'bl1', 'bl2'), { opacity: 1, duration: 0.45, stagger: 0.25 }, 's0+=0.1');
    tl.to(k('v1'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>+0.1');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: q e r si aprono, dentro c'è lo stesso oggetto
    tl.to(k('v1'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('bl1', 'bl2'), { opacity: 0, duration: 0.45, stagger: 0.2 }, 's1+=0.1');
    tl.to(k('f2_1', 'f2_2'), { opacity: 1, duration: 0.45, stagger: 0.2 }, '>');
    tl.to(k('v2'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: si apre anche p; si accendono i predicati in comune nelle tre righe
    tl.to(k('v2'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('bl0'), { opacity: 0, duration: 0.45 }, 's2+=0.1');
    tl.to(k('f3_0'), { opacity: 1, duration: 0.45 }, '>');
    tl.to(k('f3_1', 'f3_2'), { opacity: 1, duration: 0.4, stagger: 0.15 }, '>');
    tl.set(k('f2_1', 'f2_2'), { opacity: 0 }, '>');
    tl.to(k('v3'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '>');
    tl.addLabel('s3');
  });

  /* ===================== 5.3 · la classe e gli insiemi ===================== */
  // occhiali sul volto della persona a fumetto (coordinate della persona: piedi in 0,0)
  var OCCHIALI5 = '<g fill="none" stroke="#2c3b3a" stroke-width="2.2"><rect x="-15" y="-129" width="12.5" height="10.5" rx="3.5"/><rect x="2.5" y="-129" width="12.5" height="10.5" rx="3.5"/>' +
    '<path d="M-2.5 -125Q0 -127 2.5 -125M-15 -125.5L-20 -126.5M15 -125.5L20 -126.5" stroke-linecap="round"/></g>';
  // pallone da calcio ai piedi: bianco, pentagono nero al centro e cuciture
  function pallone5(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="#2c3b3a" stroke-width="2"/>', p = [];
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42]); }
    s += '<path d="M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + ' Z" fill="#2c3b3a"/>';
    p.forEach(function (q) { var dx = q[0] - x, dy = q[1] - y; s += '<path d="M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' L' + (x + dx * 2.3).toFixed(1) + ' ' + (y + dy * 2.3).toFixed(1) + '" stroke="#2c3b3a" stroke-width="1.8"/>'; });
    return s;
  }
  // mini diagramma di Venn del pannello: le parti si colorano con archi (niente clipPath: gli id si ripeterebbero nelle slide)
  var VX = 795, VY = 368, VR = 66, VD = 40, VH = +Math.sqrt(VR * VR - VD * VD).toFixed(1);   // centri a VX ± VD: i due punti d'incontro
  var V_SU = 'M' + VX + ' ' + (VY - VH) + ' A' + VR + ' ' + VR + ' 0 ', V_GIU = ' ' + VX + ' ' + (VY + VH) + ' A' + VR + ' ' + VR + ' 0 ', V_FINE = ' ' + VX + ' ' + (VY - VH) + ' Z';
  function venn5(parti) {
    var A = GC.arancio, s = '', f = ' fill="' + A[1] + '"';
    var LENTE = V_SU + '0 0' + V_GIU + '0 0' + V_FINE, SOLO_O = V_SU + '1 0' + V_GIU + '0 1' + V_FINE, SOLO_C = V_SU + '1 1' + V_GIU + '0 0' + V_FINE;
    if (parti.fuori) s += gR(668, 270, 254, 196, 12, A[1]) + '<circle cx="' + (VX - VD) + '" cy="' + VY + '" r="' + VR + '" fill="#ffffff"/>' + (parti.fuori === 2 ? '<circle cx="' + (VX + VD) + '" cy="' + VY + '" r="' + VR + '" fill="#ffffff"/>' : '');
    if (parti.o) s += '<path d="' + SOLO_O + '"' + f + '/>';
    if (parti.e) s += '<path d="' + LENTE + '"' + f + '/>';
    if (parti.c) s += '<path d="' + SOLO_C + '"' + f + '/>';
    return s;
  }
  // dodici studenti: [x dei piedi, y dei piedi, gruppo, tipo]: o = solo occhiali, e = entrambi, c = solo calcio, f = fuori
  var ST5 = [[165, 286, 'o', 'ragazza'], [205, 211, 'o', 'ragazzo'], [150, 386, 'o', 'ragazzo'], [225, 451, 'o', 'ragazza'],
    [320, 271, 'e', 'ragazzo'], [320, 386, 'e', 'ragazza'],
    [440, 216, 'c', 'ragazza'], [510, 316, 'c', 'ragazzo'], [470, 416, 'c', 'ragazzo'], [395, 461, 'c', 'ragazza'],
    [62, 470, 'f', 'ragazzo'], [580, 470, 'f', 'ragazza']];
  costruisci('f-insiemi', function (svg) {
    var V = GC.viola, B = GC.blu, A = GC.arancio, s = '';
    s += gR(20, 20, 600, 460, 18, '#f8fafc', '#cbd5e1', 2) + gT(44, 52, 'DOMINIO: LA CLASSE', 15, 800, GC.grigio, 'start', ' letter-spacing="1.5"');
    s += '<circle cx="240" cy="280" r="150" fill="' + V[0] + '" fill-opacity=".7" stroke="' + V[2] + '" stroke-width="3"/>';
    s += '<circle cx="400" cy="280" r="150" fill="' + B[0] + '" fill-opacity=".7" stroke="' + B[2] + '" stroke-width="3"/>';
    s += gT(150, 104, 'O = porta gli occhiali', 19, 700, V[3]) + gT(490, 104, 'C = gioca a calcio', 19, 700, B[3]);
    var ST = ST5;
    var MAGLIE = [['#7a9a8a', '#62806f'], ['#c27c4e', '#a5643a'], ['#8a86b8', '#716da0']];
    ST.forEach(function (st, i) {
      var calcio = st[2] === 'e' || st[2] === 'c', occhiali = st[2] === 'o' || st[2] === 'e';
      s += gG('h' + i, '<ellipse cx="' + st[0] + '" cy="' + (st[1] - 46) + '" rx="37" ry="54" fill="' + A[0] + '" stroke="' + A[2] + '" stroke-width="3"/>');
      // maglia da calcio: rossa con il bordino bianco e il numero
      var o = calcio ? { maglia: ['#d63a3a', '#ffffff'] } : { maglia: MAGLIE[i % 3] };
      var p = personaFumetto(st[3], o) + (occhiali ? OCCHIALI5 : '');
      if (calcio) p += '<text x="0" y="-62" font-size="17" font-weight="800" fill="#ffffff" text-anchor="middle">' + (7 + i) + '</text>' + pallone5(28, -12, 13);
      s += gG('p' + i, '<g transform="translate(' + st[0] + ' ' + st[1] + ') scale(.6)">' + p + '</g>', true);
    });
    // il pannello: la formula del passo, l'operazione tra insiemi, il diagramma con la parte accesa
    s += gR(650, 20, 290, 460, 18, '#ffffff', '#cbd5e1', 2) + gT(795, 54, 'FORMULA', 14, 800, GC.grigio, 'middle', ' letter-spacing="1.5"');
    var FO = [['O(x)    C(x)', 'due formule aperte', {}], ['O(x)', 'chi porta gli occhiali', { o: 1, e: 1 }], ['C(x)', 'chi gioca a calcio', { e: 1, c: 1 }],
      ['O(x) ∧ C(x)', 'intersezione', { e: 1 }], ['O(x) ∨ C(x)', 'unione', { o: 1, e: 1, c: 1 }], ['¬O(x)', 'complementare', { fuori: 1 }],
      ['O(x) ⊕ C(x)', 'differenza simmetrica', { o: 1, c: 1 }], ['¬(O ∨ C) ≡ ¬O ∧ ¬C', 'De Morgan con gli insiemi', { fuori: 2 }]];
    FO.forEach(function (f, i) {
      s += gG('f' + i, gT(795, 120, f[0], i === 7 ? 23 : 30, 800, GC.ink, 'middle', ' xml:space="preserve"') +
        (i ? gPill(795, 176, f[1], A, f[1].length > 18 ? 14 : 15) : gT(795, 182, f[1], 17, 600, GC.muted)) + venn5(f[2]), !i);
    });
    s += '<circle cx="' + (VX - VD) + '" cy="' + VY + '" r="' + VR + '" fill="none" stroke="' + V[2] + '" stroke-width="3"/><circle cx="' + (VX + VD) + '" cy="' + VY + '" r="' + VR + '" fill="none" stroke="' + B[2] + '" stroke-width="3"/>';
    s += gT(692, 300, 'O', 20, 800, V[3]) + gT(898, 300, 'C', 20, 800, B[3]) + '<rect x="668" y="270" width="254" height="196" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2"/>';
    gTela(svg, 960, 500, s);
  });
  passiGsap('f-insiemi', function (k, tl, gsap) {
    var GR = ST5.map(function (st) { return st[2]; }), QUALI = { 1: 'oe', 2: 'ec', 3: 'e', 4: 'oec', 5: 'cf', 6: 'oc', 7: 'f' };
    ST5.forEach(function (st, i) { gsap.set(k('h' + i), { scale: 0.7, svgOrigin: st[0] + ' ' + (st[1] - 46) }); });
    for (var p = 1; p <= 7; p++) {
      var t = 's' + (p - 1), si = [], no = [], hsi = [], hno = [];
      GR.forEach(function (g, i) { (QUALI[p].indexOf(g) >= 0 ? si : no).push(k('p' + i)[0]); (QUALI[p].indexOf(g) >= 0 ? hsi : hno).push(k('h' + i)[0]); });
      tl.to(k('f' + (p - 1)), { opacity: 0, duration: 0.3 }, t);
      tl.to(k('f' + p), { opacity: 1, duration: 0.4 }, t + '+=0.25');
      tl.to(no, { opacity: 0.28, duration: 0.4 }, t);
      tl.to(hno, { opacity: 0, scale: 0.7, duration: 0.3 }, t);
      tl.to(si, { opacity: 1, duration: 0.4 }, t);
      tl.to(hsi, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'back.out(1.7)' }, t + '+=0.15');
      tl.to({}, { duration: 0.3 }); tl.addLabel('s' + p);
    }
  });

  /* ===================== 5.4 · il mondo dei blocchi ===================== */
  // oggetti: [nome, forma, grande, colonna, riga]
  var MONDI = [
    [['a', 'cubo', true, 0, 1], ['b', 'piramide', true, 2, 0], ['c', 'piramide', false, 1, 3], ['d', 'sfera', false, 3, 2]],
    [['a', 'sfera', false, 2, 1], ['b', 'cubo', false, 0, 2], ['c', 'piramide', true, 3, 0], ['d', 'cubo', true, 1, 3]]
  ];
  function ogg(M, n_) { return M.filter(function (o) { return o[0] === n_; })[0]; }
  var FORMULE = [
    ['Cubo(a)', ['a'], function (M) { return ogg(M, 'a')[1] === 'cubo'; }],
    ['Grande(b)', ['b'], function (M) { return ogg(M, 'b')[2]; }],
    ['ASinistraDi(a, b)', ['a', 'b'], function (M) { return ogg(M, 'a')[3] < ogg(M, 'b')[3]; }],
    ['Piramide(c) ∧ Piccola(c)', ['c'], function (M) { return ogg(M, 'c')[1] === 'piramide' && !ogg(M, 'c')[2]; }],
    ['¬Sfera(d)', ['d'], function (M) { return ogg(M, 'd')[1] !== 'sfera'; }],
    ['ASinistraDi(c, d) ∨ Cubo(d)', ['c', 'd'], function (M) { return ogg(M, 'c')[3] < ogg(M, 'd')[3] || ogg(M, 'd')[1] === 'cubo'; }]
  ];
  W.registra('blocchi', function (el) {
    var b = W.base(el, 'Prova tu · il mondo dei blocchi');
    b.ctrl.className = 'wid-blocchi';
    var mondi = W.h('div', { 'class': 'bl-mondi' });
    var svgs = MONDI.map(function (M, k) {
      var s = W.s('svg', { viewBox: '0 0 220 236', 'class': 'bl-svg', role: 'img', 'aria-label': 'Mondo ' + (k + 1) + ': ' + M.map(function (o) { return o[0] + ' ' + o[1] + ' ' + (o[2] ? 'grande' : 'piccolo') + ' in colonna ' + (o[3] + 1) + ', riga ' + (o[4] + 1); }).join('; ') });
      mondi.appendChild(W.h('figure', { 'class': 'bl-mondo' }, [s, W.h('figcaption', { testo: 'Mondo ' + (k + 1) })]));
      return s;
    });
    var lista = W.h('table', { 'class': 'bl-lista' });
    b.ctrl.appendChild(mondi); b.ctrl.appendChild(W.h('div', { 'class': 'tab' }, [lista]));
    b.chiudi();
    var evid = [[], []];
    function disegnaMondo(k) {
      var s = svgs[k], M = MONDI[k]; s.innerHTML = '';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) S(s, 'rect', { x: 10 + c * 50, y: 10 + r * 50, width: 50, height: 50, fill: (r + c) % 2 ? 'var(--surface-200)' : 'var(--surface-000)', stroke: 'var(--border)' });
      M.forEach(function (o) {
        var cx = 35 + o[3] * 50, cy = 35 + o[4] * 50, z = o[2] ? 18 : 10, on = evid[k].indexOf(o[0]) >= 0;
        if (on) S(s, 'rect', { x: cx - 24, y: cy - 24, width: 48, height: 48, rx: 6, fill: 'var(--accent-100)', stroke: 'var(--accent-500)', 'stroke-width': 2.5 });
        var col = 'var(--brand-500)';
        if (o[1] === 'cubo') S(s, 'rect', { x: cx - z, y: cy - z, width: 2 * z, height: 2 * z, rx: 2, fill: col, stroke: 'var(--brand-ink)', 'stroke-width': 1.5 });
        if (o[1] === 'sfera') S(s, 'circle', { cx: cx, cy: cy, r: z, fill: col, stroke: 'var(--brand-ink)', 'stroke-width': 1.5 });
        if (o[1] === 'piramide') S(s, 'path', { d: 'M' + cx + ' ' + (cy - z) + ' L' + (cx + z) + ' ' + (cy + z) + ' L' + (cx - z) + ' ' + (cy + z) + ' Z', fill: col, stroke: 'var(--brand-ink)', 'stroke-width': 1.5 });
        var t = S(s, 'text', { x: cx, y: cy + 5, 'text-anchor': 'middle', 'class': 't-on' }, o[0]); t.style.fontSize = o[2] ? '15px' : '11px';
      });
      S(s, 'text', { x: 110, y: 230, 'text-anchor': 'middle', 'class': 't-m' }, 'colonne da sinistra a destra');
    }
    var risposte = FORMULE.map(function () { return [null, null]; });
    function disegnaLista() {
      var h = '<thead><tr><th>Formula</th><th>Mondo 1</th><th>Mondo 2</th></tr></thead><tbody>';
      FORMULE.forEach(function (f, i) {
        h += '<tr><td><code>' + f[0] + '</code></td>' + [0, 1].map(function (k) {
          var r = risposte[i][k], giusto = f[2](MONDI[k]);
          if (r === null) return '<td><span class="wid-gruppo"><button type="button" class="tasto" data-i="' + i + '" data-k="' + k + '" data-v="1">V</button><button type="button" class="tasto" data-i="' + i + '" data-k="' + k + '" data-v="0">F</button></span></td>';
          return '<td class="' + (r === giusto ? 'bl-si' : 'bl-no') + '">' + (r === giusto ? '✓ ' : '✗ ') + 'è <span class="' + (giusto ? 'vv' : 'ff') + '">' + (giusto ? 'V' : 'F') + '</span></td>';
        }).join('') + '</tr>';
      });
      lista.innerHTML = h + '</tbody>';
      [].forEach.call(lista.querySelectorAll('button'), function (bt) {
        bt.onclick = function () {
          var i = +bt.getAttribute('data-i'), k = +bt.getAttribute('data-k'), v = bt.getAttribute('data-v') === '1', giusto = FORMULE[i][2](MONDI[k]);
          risposte[i][k] = v; evid = [[], []]; evid[k] = FORMULE[i][1];
          disegnaMondo(0); disegnaMondo(1); disegnaLista();
          b.dica((v === giusto ? 'Giusto: ' : 'Non proprio: ') + FORMULE[i][0] + ' nel mondo ' + (k + 1) + ' è ' + (giusto ? 'vera' : 'falsa') + '. Gli oggetti coinvolti sono evidenziati.', v === giusto ? 'ok' : 'no');
        };
      });
    }
    disegnaMondo(0); disegnaMondo(1); disegnaLista();
    b.dica('Per ogni formula scegli V o F in ciascun mondo. ASinistraDi(x, y) vuol dire che x sta in una colonna più a sinistra di y.');
  });

})();
