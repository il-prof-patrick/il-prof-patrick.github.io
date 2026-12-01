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

/* Capitolo 6 · I quantificatori — animazioni a passi (GSAP, kit in js_aiuti.js).
   25/11/2026: tutte rifatte con GSAP come i cap. 4 e 5; nuove F6.2.1 (le quattro forme nel diagramma), F6.3.2 (la negazione
   entra) e F6.5.2 (introdurre ∃). Il quadrato delle opposizioni non c'è più; 27/11 via anche F6.5.3 e F6.5.4. */

  // larghezza stimata di un testo in Inter grassetto (niente misure: la copia delle slide può non essere a schermo)
  function largo6(t, size) {
    var w = 0;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      w += /[il.,:;()\[\]|' ]/.test(ch) ? 0.3 : /[ftrj]/.test(ch) ? 0.38 : /[mwMW]/.test(ch) ? 0.85 : /[→∧∨¬∀∃]/.test(ch) ? 0.9 : /[A-Z]/.test(ch) ? 0.72 : 0.62;
    }
    return w * size;
  }
  // tessera con un nome dentro (una costante o una variabile), centrata in cx
  function tessera6(cx, y, t, size, tinta, w) {
    return gR(cx - w / 2, y - size * 1.05, w, size * 1.5, 10, tinta[0], tinta[1], 2) + gT(cx, y, t, size, 800, tinta[3]);
  }
  // formula in una riga centrata in cx: pezzi = [[testo, tinta o null]]; i pezzi con la tinta sono tessere larghe w
  // (sempre uguali: così «x» e «anna» occupano lo stesso posto). Restituisce il markup e i centri delle tessere.
  function fila6(cx, y, pezzi, size, w, senzaTessere) {
    var GAP = 6, ws = pezzi.map(function (p) { return p[1] ? w : largo6(p[0], size); });
    var x = cx - (ws.reduce(function (a, b) { return a + b; }, 0) + GAP * (pezzi.length - 1)) / 2, s = '', c = [];
    pezzi.forEach(function (p, i) {
      if (p[1]) { c.push(x + w / 2); if (!senzaTessere) s += tessera6(x + w / 2, y, p[0], size, p[1], w); }
      else s += gT(x, y, p[0], size, 700, GC.ink, 'start', ' xml:space="preserve"');
      x += ws[i] + GAP;
    });
    return { s: s, c: c, fine: x - GAP };
  }
  function pop6(tl, el, t) { tl.to(el, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, t); }
  // un foglio in mano (piedi della persona in 0,0): si disegna prima della persona, così la mano gli sta sopra
  var FOGLIO6 = '<g transform="rotate(-10 30 -62)"><rect x="12" y="-86" width="34" height="44" rx="3" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="12" y="-86" width="34" height="9" rx="3" fill="#22c55e"/><path d="M18 -70 h22 M18 -63 h22 M18 -56 h14" stroke="#94a3b8" stroke-width="2.5"/></g>';

  /* ===================== 6.1 · il controllore ===================== */
  var X61 = [260, 370, 480, 590, 700, 810];
  costruisci('f-controllore', function (svg) {
    var Y = 360, SENZA = [2, 4], B = GC.blu, s = '';
    var FRASE = ':  tutti hanno la giustificazione', FRASE2 = ':  qualcuno ha la giustificazione';
    s += gG('t1', gParti(480, 50, [['∀x Giustificato(x)', B[3]], [FRASE, '']], 24, 'middle'), true);
    s += gG('t1r', gParti(480, 50, [['∀x Giustificato(x)', GC.rosso[3]], [FRASE, GC.rosso[3]]], 24, 'middle'));
    s += gG('t2', gParti(480, 50, [['∃x Giustificato(x)', B[3]], [FRASE2, '']], 24, 'middle'));
    s += gG('t2v', gParti(480, 50, [['∃x Giustificato(x)', GC.verde[3]], [FRASE2, GC.verde[3]]], 24, 'middle'));
    s += gG('pf', gPill(480, 94, 'falsa', GC.rosso, 16)) + gG('pv', gPill(480, 94, 'vera', GC.verde, 16));
    // il controllore con il registro (la mano sopra la cartellina)
    s += '<g transform="translate(100 ' + Y + ')"><rect x="8" y="-84" width="32" height="42" rx="4" fill="#a07c46"/><rect x="12" y="-78" width="24" height="32" rx="2" fill="#ffffff"/>' +
      '<path d="M16 -70 h16 M16 -64 h16 M16 -58 h10" stroke="#94a3b8" stroke-width="2"/>' + personaFumetto('uomo', { berretto: '#334155' }) + '</g>';
    s += gT(100, Y + 30, 'controllore', 15, 700, GC.grigio);
    // dove guarda il controllore: un riquadro che passa da uno studente all'altro
    s += gG('fr', gR(X61[0] - 50, 190, 100, 184, 16, 'none', GC.arancio[2], 3, ' stroke-dasharray="8 6"'));
    // sei studenti: il terzo e il quinto senza il foglio della giustificazione
    X61.forEach(function (x, i) {
      s += '<g transform="translate(' + x + ' ' + Y + ') scale(.95)">' + (SENZA.indexOf(i) < 0 ? FOGLIO6 : '') + personaFumetto(i % 2 ? 'ragazzo' : 'ragazza') + '</g>';
    });
    s += gG('c0', gSegno(X61[0], 172, true, 15)) + gG('c1', gSegno(X61[1], 172, true, 15)) + gG('x2', gSegno(X61[2], 172, false, 15)) + gG('c0b', gSegno(X61[0], 172, true, 15));
    s += gG('ns', gT(700, 178, 'non serve controllare', 17, 600, GC.grigio));
    gTela(svg, 960, 400, s);
  });
  passiGsap('f-controllore', function (k, tl, gsap) {
    ['c0', 'c1', 'x2', 'c0b'].forEach(function (n) { gsap.set(k(n), { scale: 0.3, svgOrigin: X61[+n[1]] + ' 172' }); });
    gsap.set(k('pf', 'pv'), { scale: 0.6, svgOrigin: '480 94' });
    // passo 1: il primo e il secondo ce l'hanno
    tl.to(k('fr'), { opacity: 1, duration: 0.3 }, 's0');
    pop6(tl, k('c0'), '>');
    tl.to(k('fr'), { x: 110, duration: 0.6 }, '>+0.15');
    pop6(tl, k('c1'), '>');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: il terzo no: la frase è falsa, gli altri non servono
    tl.to(k('fr'), { x: 220, duration: 0.6 }, 's1');
    pop6(tl, k('x2'), '>');
    tl.to(k('t1'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('t1r'), { opacity: 1, duration: 0.3 }, '<');
    pop6(tl, k('pf'), '>');
    tl.to(k('ns'), { opacity: 1, duration: 0.4 }, '<');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: si ricomincia con ∃
    tl.to(k('c0', 'c1', 'x2', 'pf', 'ns', 't1r', 'fr'), { opacity: 0, duration: 0.35 }, 's2');
    tl.set(k('fr'), { x: 0 }, '>');
    tl.to(k('t2'), { opacity: 1, duration: 0.4 }, '>');
    tl.addLabel('s3');
    // passo 4: il primo ce l'ha: basta un esempio
    tl.to(k('fr'), { opacity: 1, duration: 0.3 }, 's3');
    pop6(tl, k('c0b'), '>');
    tl.to(k('t2'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('t2v'), { opacity: 1, duration: 0.3 }, '<');
    pop6(tl, k('pv'), '>');
    tl.addLabel('s4');
  });

  /* ===================== 6.2 · le quattro forme nel diagramma ===================== */
  var FORME6 = [['universale affermativa', '∀x(Studente(x) → Promosso(x))'], ['universale negativa', '∀x(Studente(x) → ¬Bocciato(x))'],
    ['particolare affermativa', '∃x(Studente(x) ∧ Promosso(x))'], ['particolare negativa', '∃x(Studente(x) ∧ ¬Promosso(x))']];
  // il cerchio degli studenti (centro al passo 0) e i quattro studenti dentro: [dx, dy dei piedi dal centro, tipo]
  var SC6 = [250, 290], ST6 = [[-42, 34, 'ragazza'], [42, 34, 'ragazzo'], [-14, -18, 'ragazzo'], [8, 78, 'ragazza']];
  function cerchio6(cx, cy, r, t) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + t[0] + '" fill-opacity=".75" stroke="' + t[2] + '" stroke-width="3"/>'; }
  costruisci('f-forme', function (svg) {
    svg.parentNode.setAttribute('data-pari', '');   // quattro forme alla pari: l'ultimo passo non è una conclusione
    var B = GC.blu, V = GC.viola, A = GC.arancio, s = '';
    FORME6.forEach(function (f, i) {
      var cx = 144 + i * 224;
      s += gR(cx - 106, 20, 212, 40, 20, '#f8fafc', '#cbd5e1', 1.5) + gT(cx, 45, f[0], 14, 700, GC.grigio);
      s += gG('on' + i, gR(cx - 106, 20, 212, 40, 20, GC.navy) + gT(cx, 45, f[0], 14, 700, '#ffffff'));
      s += gG('fo' + i, gT(480, 100, f[1], 24, 700, GC.navy));
    });
    // il secondo cerchio: i promossi, che nel passo 2 diventano i bocciati
    s += '<g data-k="P">' + gG('Pp', cerchio6(640, 290, 150, B) + gT(640, 128, 'promossi', 20, 800, B[3]), true) +
      gG('Pb', cerchio6(640, 290, 150, A) + gT(640, 128, 'bocciati', 20, 800, A[3])) + '</g>';
    var g = cerchio6(SC6[0], SC6[1], 95, V) + gT(SC6[0], SC6[1] - 106, 'studenti', 20, 800, V[3]);
    ST6.forEach(function (p, i) {
      var x = SC6[0] + p[0], y = SC6[1] + p[1];
      g += gG('h' + i, '<ellipse cx="' + x + '" cy="' + (y - 33) + '" rx="22" ry="40" fill="' + A[1] + '" stroke="' + A[2] + '" stroke-width="3"/>');
      g += '<g transform="translate(' + x + ' ' + y + ') scale(.42)">' + personaFumetto(p[2]) + '</g>';
    });
    s += '<g data-k="S">' + g + '</g>';
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-forme', function (k, tl) {
    // dove va il cerchio degli studenti (spostamento dal passo 0) e quello dei promossi; lo studente da illuminare
    var POS = [[370, 10, 0], [-35, 0, 60], [215, 0, 0], [215, 0, 0]], LUCE = [null, null, 'h1', 'h0'];
    for (var p = 1; p <= 4; p++) {
      var t = 's' + (p - 1), q = POS[p - 1];
      if (p > 1) tl.to(k('on' + (p - 2), 'fo' + (p - 2)), { opacity: 0, duration: 0.3 }, t);
      tl.to(k('on' + (p - 1), 'fo' + (p - 1)), { opacity: 1, duration: 0.35 }, t + '+=0.15');
      // i promossi diventano bocciati solo dopo che i cerchi si sono separati, e tornano promossi prima di riavvicinarsi
      if (p === 3) { tl.to(k('Pb'), { opacity: 0, duration: 0.4 }, t + '+=0.15'); tl.to(k('Pp'), { opacity: 1, duration: 0.4 }, '<'); }
      if (p === 4) tl.to(k('h1'), { opacity: 0, duration: 0.3 }, t);
      else {
        tl.to(k('S'), { x: q[0], y: q[1], duration: 1.1, ease: 'power3.inOut' }, t + (p === 3 ? '+=0.5' : '+=0.3'));
        tl.to(k('P'), { x: q[2], duration: 1.1, ease: 'power3.inOut' }, '<');
      }
      if (p === 2) { tl.to(k('Pp'), { opacity: 0, duration: 0.4 }, '>'); tl.to(k('Pb'), { opacity: 1, duration: 0.4 }, '<'); }
      if (LUCE[p - 1]) tl.to(k(LUCE[p - 1]), { opacity: 1, duration: 0.45 }, '>');
      tl.to({}, { duration: 0.3 }); tl.addLabel('s' + p);
    }
  });

  /* ===================== 6.3 · la negazione entra ===================== */
  costruisci('f-negare', function (svg) {
    var B = GC.blu, A = GC.arancio, s = '';
    function riga(r, y, q1, q2, it1, it2, vis) {
      var o = gR(120, y - 72, 720, 150, 22, '#ffffff', '#cbd5e1', 2);
      o += gG(r + 'n', gT(250, y, '¬', 50, 800, A[2], 'start'), true);
      o += gG(r + 'q', gT(284, y, q1, 50, 800, B[3], 'start'), true);
      o += gG(r + 'q2', gT(250, y, q2, 50, 800, B[3], 'start'));
      o += gT(352, y, 'Giustificato(x)', 50, 700, GC.ink, 'start');
      o += gG(r + 'i1', gT(480, y + 54, it1, 23, 500, GC.muted), true);
      o += gG(r + 'i2', gT(480, y + 54, it2, 23, 700, GC.verde[3]));
      return gG(r, o, vis);
    }
    s += riga('a', 120, '∀x', '∃x', '«non tutti hanno la giustificazione»', '«qualcuno non ce l’ha»', true);
    s += riga('b', 300, '∃x', '∀x', '«nessuno ha la giustificazione»', '«ognuno ne è senza»');
    gTela(svg, 960, 400, s);
  });
  passiGsap('f-negare', function (k, tl, gsap) {
    function salta(r, y, t) {
      gsap.set(k(r + 'q2'), { scaleY: 0, svgOrigin: '280 ' + (y - 18) });
      // la negazione salta oltre il quantificatore, che si scambia
      tl.to(k(r + 'n'), { keyframes: [{ x: 34, y: -54, duration: 0.4, ease: 'power2.out' }, { x: 68, y: 0, duration: 0.4, ease: 'power2.in' }] }, t);
      tl.to(k(r + 'q'), { x: -40, opacity: 0, duration: 0.45, ease: 'power2.in' }, t + '+=0.15');
      tl.to(k(r + 'q2'), { opacity: 1, scaleY: 1, duration: 0.45, ease: 'back.out(2)' }, '>-0.05');
      tl.to(k(r + 'i1'), { opacity: 0, duration: 0.3 }, '>');
      tl.to(k(r + 'i2'), { opacity: 1, duration: 0.4 }, '>');
    }
    salta('a', 120, 's0+=0.1');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    tl.to(k('b'), { opacity: 1, duration: 0.45 }, 's1');
    salta('b', 300, '>+0.2');
    tl.addLabel('s2');
  });

  /* ===================== 6.4 · una ragazza per ciascuno, una per tutti ===================== */
  var Y64 = [225, 345, 465];
  // cuore centrato in (cx, cy): fa da punta delle frecce di «piace»
  function cuore6(cx, cy, r) {
    return 'M' + cx + ' ' + (cy + r) + ' C' + (cx - r * 1.7) + ' ' + (cy - r * 0.1) + ' ' + (cx - r * 0.8) + ' ' + (cy - r * 1.5) + ' ' + cx + ' ' + (cy - r * 0.5) +
      ' C' + (cx + r * 0.8) + ' ' + (cy - r * 1.5) + ' ' + (cx + r * 1.7) + ' ' + (cy - r * 0.1) + ' ' + cx + ' ' + (cy + r) + ' Z';
  }
  costruisci('f-ragazze', function (svg) {
    var A = GC.arancio, s = '';
    [[255, '∀x ∃y Piace(x, y)', 'a ciascuno la sua'], [705, '∃y ∀x Piace(x, y)', 'la stessa per tutti']].forEach(function (f, i) {
      s += gR(f[0] - 170, 12, 340, 76, 18, '#f8fafc', '#cbd5e1', 2) + gT(f[0], 46, f[1], 25, 700, '#9ca3af') + gT(f[0], 74, f[2], 16, 600, '#9ca3af');
      s += gG('on' + i, gR(f[0] - 170, 12, 340, 76, 18, A[0], A[2], 3) + gT(f[0], 46, f[1], 25, 800, GC.ink) + gT(f[0], 74, f[2], 16, 700, A[3]));
    });
    s += gG('alo', '<ellipse cx="800" cy="' + (Y64[1] - 46) + '" rx="42" ry="64" fill="' + A[0] + '" stroke="' + A[2] + '" stroke-width="3"/>');
    var MB = [['#5a8fb5', '#4a7ea0'], ['#4f8a5b', '#3f7449'], ['#8a86b8', '#716da0']], MR = [['#e9a313', '#cf8f0c'], ['#d9577a', '#bf3f62'], ['#3fa3a0', '#2f8784']];
    Y64.forEach(function (y, i) {
      s += '<g transform="translate(160 ' + y + ') scale(.62)">' + personaFumetto('ragazzo', { maglia: MB[i] }) + '</g>';
      s += '<g transform="translate(800 ' + y + ') scale(.62)">' + personaFumetto('ragazza', { maglia: MR[i] }) + '</g>';
    });
    s += gT(160, 116, 'ragazzi (x)', 16, 700, GC.grigio) + gT(800, 116, 'ragazze (y)', 16, 700, GC.grigio);
    // passo 1: ognuno verso una ragazza diversa; passo 2: tutti verso la stessa
    Y64.forEach(function (y, i) { s += gFreccia('a' + i, 'M196 ' + (y - 50) + ' L728 ' + (y - 50), cuore6(742, y - 50, 11), A[2]); });
    s += gFreccia('b0', 'M196 ' + (Y64[0] - 50) + ' C470 ' + (Y64[0] - 50) + ' 520 ' + (Y64[1] - 66) + ' 728 ' + (Y64[1] - 66), cuore6(742, Y64[1] - 66, 11), A[2]);
    s += gFreccia('b2', 'M196 ' + (Y64[2] - 50) + ' C470 ' + (Y64[2] - 50) + ' 520 ' + (Y64[1] - 34) + ' 728 ' + (Y64[1] - 34), cuore6(742, Y64[1] - 34, 11), A[2]);
    gTela(svg, 960, 480, s);
  });
  passiGsap('f-ragazze', function (k, tl) {
    tl.to(k('on0'), { opacity: 1, duration: 0.4 }, 's0');
    tl.to(k('a0', 'a1', 'a2'), { strokeDashoffset: 0, duration: 0.7, stagger: 0.2 }, '>');
    tl.to(k('a0p', 'a1p', 'a2p'), { opacity: 1, duration: 0.25, stagger: 0.2 }, '<+0.55');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    tl.to(k('on0'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('on1'), { opacity: 1, duration: 0.4 }, '<+0.1');
    tl.to(k('a0p', 'a2p'), { opacity: 0, duration: 0.2 }, '>');
    tl.to(k('a0', 'a2'), { strokeDashoffset: 1, duration: 0.5 }, '<');
    tl.to(k('b0', 'b2'), { strokeDashoffset: 0, duration: 0.8, stagger: 0.15 }, '>');
    tl.to(k('b0p', 'b2p'), { opacity: 1, duration: 0.25, stagger: 0.15 }, '<+0.65');
    tl.to(k('alo'), { opacity: 1, duration: 0.45 }, '>');
    tl.addLabel('s2');
  });

  /* ===================== 6.5 · eliminare ∀: dalla regola al caso ===================== */
  var VAR6 = GC.arancio, COST6 = GC.blu;
  function scheda6(x, y, w, h, eti) {
    return gR(x, y, w, h, 16, '#ffffff', '#cbd5e1', 2) + (eti ? gT(x + 22, y + 26, eti, 13, 800, GC.grigio, 'start', ' letter-spacing="1.5"') : '');
  }
  var SLOT65 = 72, P65 = [['Abbonato(', null], ['x', VAR6], [')  →  EntraGratis(', null], ['x', VAR6], [')', null]];
  function fatto65() { return fila6(790, 102, [['Abbonato(', null], ['anna', COST6], [')', null]], 22, SLOT65); }
  costruisci('f-istanza', function (svg) {
    var A = GC.arancio, V = GC.verde, s = '', SLOT = SLOT65;
    // la regola e il fatto
    s += scheda6(30, 30, 590, 104, 'REGOLA') + gG('lr', gR(30, 30, 590, 104, 16, A[0], A[2], 3));
    s += fila6(325, 102, [['∀x (  Abbonato(', null], ['x', VAR6], [')  →  EntraGratis(', null], ['x', VAR6], [')  )', null]], 22, SLOT).s;
    s += scheda6(650, 30, 280, 104, 'FATTO') + gG('lf', gR(650, 30, 280, 104, 16, A[0], A[2], 3));
    var fatto = fatto65();
    s += fatto.s;
    // riga 1: la regola con x, poi anna al posto di ogni x
    var r1 = fila6(370, 216, P65, 22, SLOT, true);
    var o = scheda6(30, 162, 900, 88) + gBadge(66, 206, '1', GC.navy) + r1.s;
    r1.c.forEach(function (c, i) { o += gG('x' + i, tessera6(c, 216, 'x', 22, VAR6, SLOT), true); });
    o += gG('d1', gT(908, 200, 'istanziazione universale', 16, 800, GC.viola[3], 'end') + gT(908, 226, 'x diventa anna', 16, 500, GC.muted, 'end'));
    s += gG('r1', o);
    r1.c.forEach(function (c, i) { s += gG('an' + i, tessera6(c, 216, 'anna', 22, COST6, SLOT)); });
    // riga 2: il modus ponens
    var r2 = fila6(370, 330, [['EntraGratis(', null], ['anna', COST6], [')', null]], 22, SLOT);
    s += gG('r2', scheda6(30, 276, 900, 88) + gG('v2', gR(30, 276, 900, 88, 16, V[0], V[2], 3)) + gBadge(66, 320, '2', GC.navy) + r2.s +
      gT(908, 314, '<tspan font-style="italic">modus ponens</tspan>', 16, 800, GC.viola[3], 'end') + gT(908, 340, 'con il fatto Abbonato(anna)', 16, 500, GC.muted, 'end'));
    s += gG('mi', gIc('cog', 470, 384, 22, V[3]) + gT(488, 391, 'ciò che fa un motore inferenziale', 16, 700, V[3], 'start'));
    gTela(svg, 960, 400, s);
  });
  passiGsap('f-istanza', function (k, tl) {
    var fc = fatto65().c[0], c = fila6(370, 216, P65, 22, SLOT65, true).c;
    // passo 1: la regola vale per ogni x, quindi anche per anna
    tl.to(k('lr'), { opacity: 1, duration: 0.4 }, 's0');
    tl.fromTo(k('r1'), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.5 }, '>');
    [0, 1].forEach(function (i) {
      tl.fromTo(k('an' + i), { opacity: 0, x: fc - c[i], y: 102 - 216 }, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, i ? '<+0.25' : '>+0.2');
      tl.to(k('x' + i), { opacity: 0, duration: 0.25 }, '>-0.2');
    });
    tl.to(k('d1'), { opacity: 1, duration: 0.4 }, '>');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    // passo 2: con il fatto, il modus ponens
    tl.to(k('lr'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('lf'), { opacity: 1, duration: 0.4 }, '<+0.1');
    tl.fromTo(k('r2'), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.55 }, '>+0.2');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s2');
    // passo 3: la conclusione
    tl.to(k('lf'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('v2'), { opacity: 1, duration: 0.45 }, '<+0.1');
    tl.to(k('mi'), { opacity: 1, duration: 0.45 }, '>');
    tl.addLabel('s3');
  });

  /* ===================== 6.5 · introdurre ∃: da Anna a qualcuno ===================== */
  // dove sta la tessera di anna nel fatto e nella formula di una scheda in basso (centrata in cx, preceduta da q)
  function geo652(cx, q) {
    var SLOT = 76, wq = largo6(q, 28) + 10, wb = largo6('EntraGratis(', 24) + SLOT + largo6(')', 24) + 12, x0 = cx - (wq + wb) / 2;
    var b = fila6(x0 + wq + wb / 2, 292, [['EntraGratis(', null], ['x', VAR6], [')', null]], 24, SLOT, true);
    var f = fila6(480, 82, [['EntraGratis(', null], ['anna', COST6], [')', null]], 24, SLOT);
    return { b: b, f: f, x0: x0, dx: f.c[0] - b.c[0] };
  }
  costruisci('f-esiste', function (svg) {
    var V = GC.verde, R = GC.rosso, s = '', SLOT = 76;
    s += scheda6(320, 22, 320, 112, 'FATTO');
    var f = geo652(240, '∃x').f;
    s += f.s + gT(480, 116, 'Anna entra gratis', 17, 500, GC.muted);
    // le due schede in basso: a sinistra ∃ (si ricava), a destra ∀ (no)
    function lato(r, cx, q, it, tinta, ok, frD, punta) {
      var G = geo652(cx, q), b = G.b, x0 = G.x0;
      var o = gFreccia(r + 'fr', frD, punta, tinta[2]);
      o += gG(r + 'c', scheda6(cx - 205, 220, 410, 150) + gR(cx - 205, 220, 410, 150, 16, tinta[0], tinta[2], 3));
      o += gG(r + 'b', b.s + gG(r + 'x', tessera6(b.c[0], 292, 'x', 24, VAR6, SLOT)) + gG(r + 'a', tessera6(b.c[0], 292, 'anna', 24, COST6, SLOT), true));
      o += gG(r + 'q', gT(x0, 293, q, 28, 800, GC.blu[3], 'start'));
      o += gG(r + 'i', gT(cx, 340, it, 18, 700, tinta[3]));
      o += gG(r + 's', gSegno(cx + 180, 244, ok, 16));
      return o;
    }
    s += lato('L', 240, '∃x', '«qualcuno entra gratis»', V, true, 'M410 134 C380 176 300 176 270 208', gPunta(266, 216, 120));
    s += lato('R', 720, '∀x', '«tutti entrano gratis»', R, false, 'M550 134 C580 176 660 176 690 208', gPunta(694, 216, 60));
    gTela(svg, 960, 390, s);
  });
  passiGsap('f-esiste', function (k, tl, gsap) {
    function lato(r, dx, dy, t) {
      gsap.set(k(r + 's'), { scale: 0.3, svgOrigin: (r === 'L' ? 420 : 900) + ' 244' });
      tl.to(k(r + 'fr'), { strokeDashoffset: 0, duration: 0.6 }, t);
      tl.to(k(r + 'frp'), { opacity: 1, duration: 0.15 }, '>-0.1');
      tl.to(k(r + 'c'), { opacity: 1, duration: 0.35 }, '>');
      // la formula scende dal fatto, anna si alza e lascia il posto a x; davanti arriva il quantificatore
      tl.fromTo(k(r + 'b'), { opacity: 0, x: dx, y: dy }, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, '<');
      tl.to(k(r + 'a'), { y: -34, opacity: 0, duration: 0.5, ease: 'power2.in' }, '>+0.15');
      tl.to(k(r + 'x'), { opacity: 1, duration: 0.35 }, '>-0.15');
      tl.fromTo(k(r + 'q'), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(1.7)' }, '>');
      tl.to(k(r + 'i'), { opacity: 1, duration: 0.4 }, '>');
      pop6(tl, k(r + 's'), '<');
    }
    lato('L', geo652(240, '∃x').dx, 82 - 292, 's0');
    tl.to({}, { duration: 0.3 }); tl.addLabel('s1');
    lato('R', geo652(720, '∀x').dx, 82 - 292, 's1');
    tl.addLabel('s2');
  });

})();
