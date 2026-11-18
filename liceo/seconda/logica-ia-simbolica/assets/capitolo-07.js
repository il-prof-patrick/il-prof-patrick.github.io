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

/* Capitolo 7 · I limiti della logica classica — animazioni a passi e widget dell’acqua calda */

  /* Un uccello in volo (disegno geometrico), centrato in (x, y). */
  function uccello(svg, x, y, o, s) {
    s = s || 1;
    var g = S(svg, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, K.pa(o)));
    S(g, 'ellipse', { cx: 0, cy: 0, rx: 22, ry: 13, fill: 'var(--accent-500)' });
    S(g, 'circle', { cx: 20, cy: -8, r: 9, fill: 'var(--accent-500)' });
    S(g, 'path', { d: 'M28 -9 L38 -6 L28 -3 Z', fill: 'var(--ink)' });
    S(g, 'circle', { cx: 22, cy: -10, r: 1.8, fill: 'var(--ink)' });
    S(g, 'path', { d: 'M-6 -4 L-18 -30 L8 -6 Z', fill: 'var(--accent-ink)' });
    S(g, 'path', { d: 'M-20 2 L-34 -4 L-30 8 Z', fill: 'var(--accent-ink)' });
    return g;
  }
  /* Un pinguino in piedi (disegno geometrico), con i piedi in (x, y). */
  function pinguino(svg, x, y, o, s) {
    s = s || 1;
    var g = S(svg, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, K.pa(o)));
    S(g, 'ellipse', { cx: 0, cy: -30, rx: 20, ry: 30, fill: 'var(--ink)' });
    S(g, 'ellipse', { cx: 0, cy: -24, rx: 13, ry: 22, fill: '#fff' });
    S(g, 'circle', { cx: 0, cy: -58, r: 13, fill: 'var(--ink)' });
    S(g, 'circle', { cx: 4, cy: -61, r: 2.2, fill: '#fff' });
    S(g, 'path', { d: 'M9 -58 L18 -55 L9 -52 Z', fill: 'var(--accent-500)' });
    S(g, 'path', { d: 'M-12 0 h10 M2 0 h10', stroke: 'var(--accent-500)', 'stroke-width': 5, 'stroke-linecap': 'round' });
    return g;
  }

  /* ===================== 7.1 · la regola che non finisce mai ===================== */
  costruisci('f-eccezioni', function (svg, A) {
    var X = 50, Y0 = 52, D = 32;
    function mono(y, t, cls, o) { var e = A.txt(X, y, t, cls || 't-mono', o, 'start'); e.style.fontSize = '18px'; return e; }
    mono(Y0, '∀x ( Uccello(x)');
    // le eccezioni: [passo, riga, testo, nome]
    var E = [[1, 1, '∧ ¬Pinguino(x)', 'pinguino'], [2, 2, '∧ ¬Struzzo(x)', 'struzzo'], [2, 3, '∧ ¬Kiwi(x)', 'kiwi'],
      [3, 4, '∧ ¬AlaRotta(x)', 'ala rotta'], [3, 5, '∧ ¬AppenaNato(x)', 'appena nato']];
    E.forEach(function (e) {
      mono(Y0 + e[1] * D, '    ' + e[2], 't-mono', { p: e[0] });
      pillola(A, 420, Y0 + e[1] * D - 6, e[3], 'att', { p: e[0] }, 120);
    });
    var q = mono(Y0 + 6 * D, '    ∧ …?', 't-a', { p: 4 }); q.style.fontFamily = 'var(--font-mono)';
    // la conclusione scende di riga a ogni passo
    [[0, 1, { f: 0 }], [1, 2, { p: 1, f: 1 }], [2, 4, { p: 2, f: 2 }], [3, 6, { p: 3, f: 3 }], [4, 7, { p: 4 }]].forEach(function (c) {
      var t = mono(Y0 + c[1] * D, '→ Vola(x) )', 't-b', c[2]); t.style.fontFamily = 'var(--font-mono)';
    });
    // l’uccello in volo e, dal primo passo, il pinguino che non vola
    uccello(svg, 600, 80, {}, 1.4);
    A.txt(600, 130, 'vola', 't-b');
    pinguino(svg, 600, 270, { p: 1 }, 1.3);
    A.txt(600, 296, 'non vola', 't-e', { p: 1 });
  });

  /* ===================== 7.2 · Tweety vola? ===================== */
  costruisci('f-tweety', function (svg, A) {
    A.box(14, 14, 340, 296, 'fondo'); A.txt(30, 38, 'BASE DI CONOSCENZA', 't-eti', {}, 'start');
    A.box(376, 14, 330, 296, 'fondo'); A.txt(392, 38, 'CONCLUSIONI', 't-eti', {}, 'start');
    function riga_(x, y, w, t, cls, o, stile) {
      var g = A.g(o), b = A.box(x, y, w, 40, 'nodo', {}, g);
      b.setAttribute('style', stile || 'fill:var(--surface-000)');
      var e = A.txt(x + 12, y + 26, t, cls || 't-mono', {}, 'start', g); e.style.fontSize = '15px';
      return g;
    }
    var AMB = 'fill:var(--accent-100);stroke:var(--accent-500)', OK = 'fill:var(--brand-100);stroke:var(--brand-600)', NO = 'fill:var(--errore-bg);stroke:var(--errore-ink)';
    riga_(30, 54, 308, 'Uccello(tweety)');
    riga_(30, 104, 308, 'Regola: Uccello(x) → Vola(x)', 't-mono', { f: 3 });
    var d = A.g({ p: 4 });
    A.box(30, 100, 308, 62, 'nodo', {}, d).setAttribute('style', AMB);
    A.txt(42, 124, 'Default: Uccello(x) e non risulta', 't-mono', {}, 'start', d).style.fontSize = '14px';
    A.txt(42, 148, 'Pinguino(x) → Vola(x)', 't-mono', {}, 'start', d).style.fontSize = '14px';
    riga_(30, 186, 308, 'Pinguino(tweety)', 't-mono', { p: 2 }, AMB);
    riga_(30, 236, 308, 'Pinguino(x) → ¬Vola(x)', 't-mono', { p: 2 }, AMB);
    // conclusioni
    riga_(392, 54, 298, 'Vola(tweety)', 't-mono', { p: 1, f: 2 }, OK);
    riga_(392, 54, 298, 'Vola(tweety)', 't-mono', { p: 3, f: 3 }, NO);
    riga_(392, 104, 298, '¬Vola(tweety)', 't-mono', { p: 3, f: 3 }, NO);
    pillola(A, 541, 172, 'contraddizione!', 'no', { p: 3, f: 3 }, 160);
    var r = A.g({ p: 4 });
    var b = A.box(392, 54, 298, 40, 'nodo', {}, r); b.setAttribute('style', 'fill:var(--surface-100);stroke:var(--border-strong);opacity:.6');
    A.txt(404, 80, 'Vola(tweety)', 't-mono', {}, 'start', r).style.opacity = '.55';
    A.path('M398 74 H560', 'lin', {}, null, r).style.stroke = 'var(--ink-muted)';
    A.txt(676, 80, 'ritirata', 't-m', {}, 'end', r);
    riga_(392, 104, 298, 'Tweety non vola', 't-b', { p: 4 }, OK);
    // l’uccello, che al passo 2 si rivela un pinguino
    uccello(A.g({ f: 1 }), 541, 250, {}, 1.3).setAttribute('opacity', '.4');
    pinguino(svg, 541, 296, { p: 2 }, 1.1);
  });

  /* ===================== 7.3 · l’acqua è calda? ===================== */
  function fuzzy(t) { return t <= 25 ? 0 : (t >= 45 ? 1 : (t - 25) / 20); }
  W.registra('calda', function (el) {
    var b = W.base(el, 'Prova tu · l’acqua è calda?');
    var T = 39;
    var cur = W.cursore('Temperatura', 0, 80, T, 1, function (v) { T = v; disegna(); }, function (v) { return v + ' °C'; });
    var svg = W.s('svg', { viewBox: '0 0 660 250', 'class': 'calda-svg', role: 'img', 'aria-label': 'Termometro, lampadina della logica classica, barra della logica fuzzy e grafico delle due curve' });
    b.ctrl.appendChild(cur); b.ctrl.appendChild(svg);
    b.chiudi();
    var gx = 400, gy = 30, gw = 240, gh = 160;
    function px(t) { return gx + t / 80 * gw; }
    function py(v) { return gy + gh - v * gh; }
    function disegna() {
      svg.innerHTML = '';
      var A_ = function (tag, att, txt) { return S(svg, tag, att, txt); };
      // termometro
      A_('rect', { x: 34, y: 24, width: 24, height: 170, rx: 12, fill: 'var(--surface-000)', stroke: 'var(--border-strong)', 'stroke-width': 2 });
      var h = 150 * T / 80;
      A_('rect', { x: 40, y: 184 - h, width: 12, height: h + 10, rx: 6, fill: 'var(--errore-ink)' });
      A_('circle', { cx: 46, cy: 204, r: 18, fill: 'var(--errore-ink)' });
      A_('text', { x: 46, y: 246, 'text-anchor': 'middle', 'class': 't' }, T + ' °C');
      // logica classica: lampadina
      var on = T >= 40;
      A_('text', { x: 100, y: 46, 'class': 't-eti' }, 'LOGICA CLASSICA');
      A_('circle', { cx: 130, cy: 96, r: 26, fill: on ? 'var(--accent-500)' : 'var(--surface-200)', stroke: on ? 'var(--accent-ink)' : 'var(--border-strong)', 'stroke-width': 2 });
      A_('rect', { x: 120, y: 120, width: 20, height: 14, rx: 2, fill: 'var(--ink-muted)' });
      A_('text', { x: 170, y: 102, 'class': on ? 't-b' : 't-e' }, on ? 'vera' : 'falsa');
      A_('text', { x: 100, y: 160, 'class': 't-m' }, 'soglia: 40 °C');
      // logica fuzzy: barra
      var v = fuzzy(T);
      A_('text', { x: 100, y: 196, 'class': 't-eti' }, 'LOGICA FUZZY');
      A_('rect', { x: 100, y: 208, width: 200, height: 20, rx: 10, fill: 'var(--surface-200)', stroke: 'var(--border-strong)' });
      A_('rect', { x: 100, y: 208, width: Math.max(0, 200 * v), height: 20, rx: 10, fill: 'var(--brand-600)' });
      A_('text', { x: 312, y: 224, 'class': 't-b' }, v.toFixed(2).replace('.', ','));
      // grafico: gradino e rampa
      A_('path', { d: 'M' + gx + ' ' + gy + ' V' + (gy + gh) + ' H' + (gx + gw), stroke: 'var(--ink-muted)', 'stroke-width': 1.5, fill: 'none' });
      [0, 20, 40, 60, 80].forEach(function (t) { A_('text', { x: px(t), y: gy + gh + 16, 'text-anchor': 'middle', 'class': 't-m' }, t); });
      A_('text', { x: gx - 8, y: py(1) + 4, 'text-anchor': 'end', 'class': 't-m' }, '1');
      A_('text', { x: gx - 8, y: py(0) + 4, 'text-anchor': 'end', 'class': 't-m' }, '0');
      A_('path', { d: 'M' + px(0) + ' ' + py(0) + ' H' + px(40) + ' V' + py(1) + ' H' + px(80), stroke: 'var(--accent-500)', 'stroke-width': 3, fill: 'none' });
      A_('path', { d: 'M' + px(0) + ' ' + py(0) + ' H' + px(25) + ' L' + px(45) + ' ' + py(1) + ' H' + px(80), stroke: 'var(--brand-600)', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '7 4' });
      A_('path', { d: 'M' + px(T) + ' ' + gy + ' V' + (gy + gh), stroke: 'var(--errore-ink)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' });
      A_('circle', { cx: px(T), cy: py(on ? 1 : 0), r: 5, fill: 'var(--accent-500)' });
      A_('circle', { cx: px(T), cy: py(v), r: 5, fill: 'var(--brand-600)' });
      A_('text', { x: gx + gw, y: gy - 10, 'text-anchor': 'end', 'class': 't-a' }, 'classica: un gradino');
      A_('text', { x: gx + gw, y: gy + gh + 34, 'text-anchor': 'end', 'class': 't-b' }, 'fuzzy: una rampa');
      b.dica('A ' + T + ' °C la logica classica dice «' + (on ? 'vera' : 'falsa') + '»; la logica fuzzy dà un grado di verità di ' + v.toFixed(2).replace('.', ',') + '.');
    }
    disegna();
  });

})();
