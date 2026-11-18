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

/* Capitolo 6 · I quantificatori — animazioni a passi e schema del quadrato delle opposizioni */

  /* Un foglio (giustificazione) in mano a una persona con i piedi in (x, y). */
  function foglio(svg, x, y, o) {
    var g = S(svg, 'g', K.pa(o));
    S(g, 'rect', { x: x + 14, y: y - 58, width: 18, height: 24, rx: 2, fill: '#fff', stroke: 'var(--ink-muted)', 'stroke-width': 1.5 });
    [0, 1, 2].forEach(function (k) { S(g, 'path', { d: 'M' + (x + 18) + ' ' + (y - 51 + k * 6) + ' h10', stroke: 'var(--border-strong)', 'stroke-width': 1.5 }); });
    return g;
  }
  function spunta(A, x, y, ok, o) {
    var g = A.g(o);
    S(g, 'circle', { cx: x, cy: y, r: 15, fill: ok ? 'var(--brand-100)' : 'var(--errore-bg)', stroke: ok ? 'var(--brand-600)' : 'var(--errore-ink)', 'stroke-width': 2 });
    S(g, 'path', { d: ok ? 'M' + (x - 7) + ' ' + y + ' l5 5 l9 -10' : 'M' + (x - 6) + ' ' + (y - 6) + ' l12 12 M' + (x + 6) + ' ' + (y - 6) + ' l-12 12', stroke: ok ? 'var(--brand-600)' : 'var(--errore-ink)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' });
    return g;
  }

  /* ===================== 6.1 · il controllore ===================== */
  costruisci('f-controllore', function (svg, A) {
    var X = [210, 290, 370, 450, 530, 610], Y = 300, senza = [2, 4];
    // la frase in alto: ∀ (passi 0–2), poi ∃ (passi 3–4)
    var t1 = riga(svg, 360, 34, [['∀x Giustificato(x)', 'k'], [': tutti hanno la giustificazione', '']], { f: 2 }, 'middle'); t1.style.fontSize = '18px';
    var t2 = riga(svg, 360, 34, [['∃x Giustificato(x)', 'k'], [': qualcuno ha la giustificazione', '']], { p: 3 }, 'middle'); t2.style.fontSize = '18px';
    pillola(A, 360, 62, 'falsa', 'no', { p: 2, f: 2 }, 80);
    pillola(A, 360, 62, 'vera', 'ok', { p: 4 }, 80);
    // il controllore con il registro
    persona(svg, 80, Y, { maglia: 'var(--ink-muted)', berretto: 'var(--ink-muted)' });
    A.box(92, Y - 70, 26, 32, 'nodo').style.fill = 'var(--surface-000)';
    A.txt(80, Y + 18, 'il controllore', 't-m');
    // gli studenti: il terzo e il quinto senza foglio
    X.forEach(function (x, i) {
      persona(svg, x, Y, { maglia: i % 2 ? 'var(--accent-500)' : 'var(--brand-500)', capelli: i % 3 === 1 ? 'coda' : 'corti' });
      if (senza.indexOf(i) < 0) foglio(svg, x, Y);
    });
    // dove guarda il controllore (riquadro tratteggiato sotto lo studente)
    function qui(i, o) { var b = A.box(X[i] - 34, Y - 140, 68, 154, 'nodo', o); b.setAttribute('style', 'fill:none;stroke:var(--accent-500);stroke-width:2.5;stroke-dasharray:6 4'); }
    qui(1, { p: 1, f: 1 }); qui(2, { p: 2, f: 2 }); qui(0, { p: 4 });
    spunta(A, X[0], Y - 158, true, { p: 1, f: 2 }); spunta(A, X[1], Y - 158, true, { p: 1, f: 2 });
    spunta(A, X[2], Y - 158, false, { p: 2, f: 2 });
    A.txt(X[4], Y - 158, 'non serve controllare', 't-m', { p: 2, f: 2 });
    spunta(A, X[0], Y - 158, true, { p: 4 });
    A.txt(X[3], Y - 158, 'basta un esempio', 't-b', { p: 4 });
  });

  /* ===================== 6.3 · il quadrato delle opposizioni ===================== */
  costruisci('s-opposizioni', function (svg, A) {
    var B = { A: [30, 70, 'A', 'universale affermativa', '«Tutti hanno lo smartphone»'], E: [450, 70, 'E', 'universale negativa', '«Nessuno ha lo smartphone»'],
      I: [30, 290, 'I', 'particolare affermativa', '«Qualcuno ha lo smartphone»'], O: [450, 290, 'O', 'particolare negativa', '«Qualcuno non ha lo smartphone»'] };
    var W = 240, H = 78;
    function c(k) { return [B[k][0] + W / 2, B[k][1] + H / 2]; }
    // diagonali (contraddittorie) e lato in alto (contrarie)
    [['A', 'O'], ['E', 'I']].forEach(function (d) {
      var a = c(d[0]), b = c(d[1]);
      var p = A.path('M' + a[0] + ' ' + (a[1] + (a[1] < b[1] ? H / 2 : -H / 2)) + ' L' + b[0] + ' ' + (b[1] + (a[1] < b[1] ? -H / 2 : H / 2)), 'lin err');
      p.style.strokeDasharray = 'none'; p.style.strokeWidth = 3;
    });
    var top = A.path('M' + (B.A[0] + W) + ' ' + c('A')[1] + ' H' + B.E[0], 'lin att');
    A.box(250, 195, 220, 48, 'nodo').setAttribute('style', 'fill:var(--errore-bg);stroke:var(--errore-ink);stroke-width:2');
    A.txt(360, 215, 'contraddittorie', 't-e');
    A.txt(360, 233, 'una è la negazione dell’altra', 't-e').style.fontWeight = '400';
    A.txt(360, 30, 'contrarie', 't-a');
    A.txt(360, 50, 'possono essere false tutte e due', 't-m');
    Object.keys(B).forEach(function (k) {
      var b = B[k];
      A.box(b[0], b[1], W, H, 'nodo').style.fill = 'var(--surface-000)';
      var L = A.txt(b[0] + 26, b[1] + 50, b[2], 't-b', {}, 'middle'); L.style.fontSize = '30px';
      A.txt(b[0] + 50, b[1] + 28, b[3], 't-eti', {}, 'start');
      A.txt(b[0] + 50, b[1] + 54, b[4], 't-n', {}, 'start').style.fontSize = '13px';
    });
  });

  /* ===================== 6.4 · ognuno ha il suo compagno di banco ===================== */
  costruisci('f-compagni', function (svg, A) {
    frecce(svg, 'cb');
    var X = [110, 190, 320, 400, 530, 610], Y = 310;
    var f1 = riga(svg, 360, 30, [['∀x ∃y CompagnoDiBanco(y, x)', 'k'], ['   ognuno ha il suo', '']], {}, 'middle'); f1.style.fontSize = '16px';
    var f2 = riga(svg, 360, 58, [['∃y ∀x CompagnoDiBanco(y, x)', 'k'], ['   uno solo per tutti', '']], {}, 'middle'); f2.style.fontSize = '16px';
    [f1, f2].forEach(function (t) { t.setAttribute('fill', 'var(--ink-muted)'); });
    function luce(y, o) { var b = A.box(150, y - 20, 420, 28, 'nodo', o); b.setAttribute('style', 'fill:var(--accent-500);fill-opacity:.15;stroke:var(--accent-500);stroke-width:2'); }
    luce(30, { p: 1, f: 1 }); luce(58, { p: 2 });
    // tre banchi da due
    [0, 2, 4].forEach(function (i) { A.box(X[i] - 30, Y - 66, X[i + 1] - X[i] + 60, 14, 'nodo').style.fill = '#c9a77c'; });
    X.forEach(function (x, i) { persona(svg, x, Y, { maglia: i % 2 ? 'var(--accent-500)' : 'var(--brand-500)', capelli: i % 3 === 0 ? 'coda' : 'corti' }); });
    // passo 1: ognuno verso il proprio compagno (frecce in alto, nei due versi)
    [0, 2, 4].forEach(function (i) {
      var a = X[i], b = X[i + 1], y = Y - 140;
      var p1 = A.path('M' + a + ' ' + y + ' Q' + ((a + b) / 2) + ' ' + (y - 34) + ' ' + (b - 4) + ' ' + y, 'lin att', { p: 1, f: 1 }); p1.setAttribute('marker-end', 'url(#cb-att)');
      var p2 = A.path('M' + b + ' ' + (y + 6) + ' Q' + ((a + b) / 2) + ' ' + (y - 14) + ' ' + (a + 4) + ' ' + (y + 6), 'lin att', { p: 1, f: 1 }); p2.setAttribute('marker-end', 'url(#cb-att)');
    });
    A.txt(360, 110, 'tre coppie: compagni diversi', 't-a', { p: 1, f: 1 });
    // passo 2: tutti verso un solo studente al centro
    var c = X[3];
    X.forEach(function (x, i) {
      if (i === 3) return;
      var p = A.path('M' + x + ' ' + (Y - 140) + ' Q' + ((x + c) / 2) + ' ' + (Y - 200 - Math.abs(x - c) / 6) + ' ' + (c + (x < c ? -10 : 10)) + ' ' + (Y - 146), 'lin att', { p: 2 }); p.setAttribute('marker-end', 'url(#cb-att)');
    });
    var b = A.box(c - 34, Y - 140, 68, 154, 'nodo', { p: 2 }); b.setAttribute('style', 'fill:none;stroke:var(--accent-500);stroke-width:2.5;stroke-dasharray:6 4');
    pillola(A, 620, 100, 'in classe è falsa', 'no', { p: 2 }, 150);
  });

  /* ===================== 6.5 · dalla regola al caso ===================== */
  costruisci('f-istanza', function (svg, A) {
    function scheda(x, y, w, eti, testo, o) {
      var g = A.g(o);
      A.box(x, y, w, 62, 'nodo', {}, g).style.fill = 'var(--surface-000)';
      A.txt(x + 14, y + 20, eti, 't-eti', {}, 'start', g);
      var t = A.txt(x + 14, y + 46, testo, 't-mono', {}, 'start', g); t.style.fontSize = '16px';
      return g;
    }
    function luce(x, y, w, h, tono, o) { var b = A.box(x, y, w, h, 'nodo', o); b.setAttribute('style', tono === 'att' ? 'fill:var(--accent-500);fill-opacity:.15;stroke:var(--accent-500);stroke-width:3' : 'fill:var(--brand-500);fill-opacity:.15;stroke:var(--brand-600);stroke-width:3'); }
    scheda(20, 16, 430, 'REGOLA', '∀x ( Abbonato(x) → EntraGratis(x) )');
    scheda(470, 16, 230, 'FATTO', 'Abbonato(anna)');
    luce(20, 16, 430, 62, 'att', { p: 1, f: 1 }); luce(470, 16, 230, 62, 'att', { p: 2, f: 2 });
    var P = [
      [1, '1.  Abbonato(anna) → EntraGratis(anna)', 'istanziazione universale: x diventa anna'],
      [2, '2.  EntraGratis(anna)', 'modus ponens con il fatto Abbonato(anna)'],
      [3, '3.  ∃x EntraGratis(x)', 'generalizzazione esistenziale: qualcuno entra gratis']
    ];
    P.forEach(function (r, i) {
      var y = 104 + i * 64, g = A.g({ p: r[0] });
      A.box(20, y, 680, 52, 'nodo', {}, g).style.fill = 'var(--surface-000)';
      var t = A.txt(36, y + 32, r[1], 't-mono', {}, 'start', g); t.style.fontSize = '16px';
      A.txt(684, y + 32, r[2], 't-m', {}, 'end', g);
    });
    luce(20, 168, 680, 52, 'ok', { p: 4 });
  });

})();
