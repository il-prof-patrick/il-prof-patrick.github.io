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

/* Capitolo 7 · I limiti della logica classica — animazioni a passi (GSAP, kit in js_aiuti.js) e widget dell’acqua calda.
   01/12/2026: F7.1.1 e F7.2.1 rifatte in GSAP come i cap. 4–6, con gli uccelli disegnati (in volo, fermo, pinguino,
   struzzo, kiwi, con l'ala fasciata, pulcino nel guscio): piedi in 0,0, colori fissi su fondo bianco. */

  // ---------- gli uccelli (piedi in 0,0; quello in volo è centrato in 0,0) ----------
  var BL7 = GC.blu, AR7 = GC.arancio, NERO7 = '#1f2937', ZAMPE7 = '#ea8a2a';
  function inVolo7() {
    return '<path d="M-24 -2 L-44 -12 L-40 8 Z" fill="' + BL7[3] + '"/>' +
      '<ellipse cx="0" cy="0" rx="27" ry="14" fill="' + BL7[2] + '"/><ellipse cx="5" cy="5" rx="16" ry="7" fill="' + BL7[0] + '"/>' +
      '<circle cx="24" cy="-8" r="11" fill="' + BL7[2] + '"/><circle cx="27" cy="-10" r="2.2" fill="' + NERO7 + '"/>' +
      '<path d="M34 -10 L47 -6 L34 -2 Z" fill="' + ZAMPE7 + '"/>' +
      '<path d="M-12 -6 C-22 -26 -16 -44 4 -50 C2 -36 8 -20 14 -6 Z" fill="' + BL7[3] + '"/>' +
      '<path d="M-4 -10 C-8 -26 -2 -38 8 -42 C7 -30 10 -18 14 -8 Z" fill="' + BL7[1] + '"/>';
  }
  function fermo7(fascia) {
    var s = '<path d="M-4 -18 V-2 M6 -18 V-2" stroke="' + ZAMPE7 + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M-10 -1 H2 M0 -1 H12" stroke="' + ZAMPE7 + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-17 -40 L-36 -52 L-31 -30 Z" fill="' + BL7[3] + '"/>' +
      '<ellipse cx="0" cy="-34" rx="23" ry="18" fill="' + BL7[2] + '"/><ellipse cx="7" cy="-29" rx="12" ry="10" fill="' + BL7[0] + '"/>' +
      '<circle cx="15" cy="-57" r="12" fill="' + BL7[2] + '"/><circle cx="19" cy="-59" r="2.2" fill="' + NERO7 + '"/>' +
      '<path d="M26 -60 L38 -56 L26 -52 Z" fill="' + ZAMPE7 + '"/>' +
      '<ellipse cx="-5" cy="-36" rx="14" ry="9" fill="' + BL7[3] + '"/>';
    if (fascia) s += '<g transform="rotate(-18 -5 -36)"><rect x="-21" y="-41" width="32" height="10" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M-13 -41 V-31 M-5 -41 V-31 M3 -41 V-31" stroke="#cbd5e1" stroke-width="1.5"/></g>';
    return s;
  }
  function pinguino7() {
    return '<ellipse cx="-7" cy="-2" rx="8" ry="3.5" fill="' + ZAMPE7 + '"/><ellipse cx="8" cy="-2" rx="8" ry="3.5" fill="' + ZAMPE7 + '"/>' +
      '<ellipse cx="0" cy="-34" rx="21" ry="32" fill="' + NERO7 + '"/><ellipse cx="3" cy="-30" rx="14" ry="25" fill="#f8fafc"/>' +
      '<path d="M-18 -50 Q-30 -32 -23 -16 Q-16 -30 -15 -46 Z" fill="#111827"/>' +
      '<circle cx="0" cy="-66" r="14" fill="' + NERO7 + '"/><circle cx="5" cy="-68" r="3.2" fill="#ffffff"/><circle cx="6" cy="-68" r="1.6" fill="' + NERO7 + '"/>' +
      '<path d="M12 -67 L24 -63 L12 -59 Z" fill="' + ZAMPE7 + '"/>';
  }
  function struzzo7() {
    return '<path d="M-6 -42 L-9 -2 M6 -42 L9 -2" stroke="#e8a283" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-15 -2 H-3 M3 -2 H15" stroke="#e8a283" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="-30" cy="-58" rx="9" ry="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<ellipse cx="-4" cy="-52" rx="29" ry="19" fill="#3f3f46"/>' +
      '<path d="M16 -60 Q22 -82 18 -98" stroke="#e8a283" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="21" cy="-101" rx="8" ry="7" fill="#e8a283"/><circle cx="23" cy="-103" r="1.8" fill="' + NERO7 + '"/>' +
      '<path d="M28 -102 L37 -99 L28 -97 Z" fill="#b45309"/>';
  }
  function kiwi7() {
    return '<path d="M-5 -8 V-1 M6 -8 V-1" stroke="#c7a06a" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-22" rx="23" ry="17" fill="#8b5e3c"/><path d="M-14 -28 Q-6 -34 4 -30 M-16 -18 Q-6 -24 6 -20" stroke="#6f4a2e" stroke-width="2" fill="none"/>' +
      '<circle cx="17" cy="-30" r="9" fill="#7a5133"/><circle cx="19" cy="-32" r="1.7" fill="' + NERO7 + '"/>' +
      '<path d="M25 -30 Q36 -22 42 -10" stroke="#d6b07a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  function pulcino7() {
    return '<circle cx="0" cy="-26" r="13" fill="#facc15"/><circle cx="4" cy="-29" r="1.9" fill="' + NERO7 + '"/>' +
      '<path d="M11 -28 L18 -25 L11 -22 Z" fill="' + ZAMPE7 + '"/>' +
      '<path d="M-20 -18 L-14 -25 L-8 -18 L-2 -25 L4 -18 L10 -25 L16 -18 L20 -22 Q22 0 0 0 Q-22 0 -20 -18 Z" fill="#fff7ed" stroke="#d6b07a" stroke-width="2" stroke-linejoin="round"/>';
  }
  function posa7(x, y, s, disegno) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + disegno + '</g>'; }

  /* ===================== 7.1 · la regola che non finisce mai ===================== */
  // righe della formula: la riga i sta a y = Y71(i); la conclusione «→ Vola(x) )» scende di riga a ogni passo
  function Y71(i) { return 66 + i * 48; }
  var ECC71 = [   // [passo, riga, testo, disegno, scala, nome]
    [1, 1, '∧ ¬Pinguino(x)', pinguino7, 0.5, 'pinguino'], [2, 2, '∧ ¬Struzzo(x)', struzzo7, 0.4, 'struzzo'],
    [2, 3, '∧ ¬Kiwi(x)', kiwi7, 0.85, 'kiwi'], [3, 4, '∧ ¬AlaRotta(x)', function () { return fermo7(true); }, 0.6, 'ala rotta'],
    [3, 5, '∧ ¬AppenaNato(x)', pulcino7, 0.9, 'appena nato']];
  var VOLA71 = [1, 2, 4, 6, 7], CONTA71 = ['0', '1', '3', '5', '5 + ?'];
  costruisci('f-eccezioni', function (svg) {
    var s = '', N = GC.navy;
    s += gT(70, Y71(0), '∀x ( Uccello(x)', 26, 700, N, 'start');
    ECC71.forEach(function (e, i) {
      var y = Y71(e[1]);
      s += gG('e' + i, gT(110, y, e[2], 26, 700, AR7[3], 'start') + posa7(470, y + 10, e[4], e[3]()) + gT(524, y, e[5], 17, 600, GC.grigio, 'start'));
    });
    s += gG('qq', gT(110, Y71(6), '∧ …?', 26, 800, GC.sabbia[2], 'start'));
    s += '<g data-k="vola">' + gT(110, Y71(1), '→ Vola(x) )', 26, 700, GC.verde[3], 'start') + '</g>';
    // a destra: di solito gli uccelli volano; e quante eccezioni bisogna scrivere
    s += gR(650, 24, 280, 412, 18, '#f8fafc', '#e2e8f0', 1.5);
    s += posa7(790, 122, 1.7, inVolo7()) + gPill(790, 196, 'di solito vola', GC.verde, 16);
    s += '<path d="M672 236 H908" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += gT(790, 276, 'eccezioni scritte', 17, 700, GC.grigio);
    CONTA71.forEach(function (n, i) { s += gG('n' + i, gT(790, 360, n, 64, 800, i === 4 ? GC.sabbia[2] : N), !i); });
    s += gG('mai', gT(790, 406, 'e non finiscono mai', 17, 600, GC.sabbia[3]));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-eccezioni', function (k, tl) {
    var RIGHE = [[0], [1, 2], [3, 4]];   // eccezioni (indici di ECC71) che arrivano ai passi 1, 2, 3
    for (var p = 1; p <= 4; p++) {
      var t = 's' + (p - 1);
      tl.to(k('vola'), { y: (VOLA71[p] - 1) * 48, duration: 0.6, ease: 'power2.inOut' }, t);
      var nuovi = p < 4 ? RIGHE[p - 1].map(function (i) { return 'e' + i; }) : ['qq'];
      tl.fromTo(k.apply(null, nuovi), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.25, ease: 'back.out(1.6)' }, '>-0.1');
      tl.to(k('n' + (p - 1)), { opacity: 0, duration: 0.25 }, '<');
      tl.fromTo(k('n' + p), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, '>');
      if (p === 4) tl.to(k('mai'), { opacity: 1, duration: 0.4 }, '>');
      tl.to({}, { duration: 0.2 }); tl.addLabel('s' + p);
    }
  });

  /* ===================== 7.2 · Tweety vola? ===================== */
  function riga72(x, y, w, h, testo, tinta, nota) {
    return gR(x, y, w, h, 12, tinta ? tinta[0] : '#ffffff', tinta ? tinta[2] : '#cbd5e1', 2) +
      gT(x + 18, y + h / 2 + 7, testo, 20, 700, tinta ? tinta[3] : GC.ink, 'start') +
      (nota ? gT(x + w - 14, y + h / 2 + 5, nota, 14, 600, GC.grigio, 'end') : '');
  }
  function testata72(x, testo) {
    return gR(x, 20, 420, 340, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, 20, 420, 46, 18, GC.navy) + gR(x, 48, 420, 18, 0, GC.navy) +
      gT(x + 210, 50, testo, 16, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  costruisci('f-tweety', function (svg) {
    var V = GC.verde, R = GC.rosso, A = AR7, G = ['#f1f5f9', '', '#cbd5e1', '#94a3b8'], s = '';
    s += testata72(30, 'BASE DI CONOSCENZA') + testata72(510, 'CONCLUSIONI');
    // base di conoscenza: il fatto, la regola (che al passo 4 diventa di default), il pinguino
    s += riga72(46, 84, 388, 50, 'Uccello(tweety)', null, 'fatto');
    s += gG('reg', riga72(46, 148, 388, 72, 'Uccello(x) → Vola(x)', null, 'regola'), true);
    s += gG('def', gR(46, 148, 388, 72, 12, A[0], A[2], 2) + gT(64, 177, 'Default: Uccello(x) e non risulta', 18, 700, A[3], 'start') +
      gT(64, 204, '¬Vola(x) → Vola(x)', 18, 700, A[3], 'start'));
    s += gG('p1', riga72(46, 234, 388, 50, 'Pinguino(tweety)', A, 'fatto'));
    s += gG('p2', riga72(46, 296, 388, 50, 'Pinguino(x) → ¬Vola(x)', A, 'regola'));
    // conclusioni
    s += gG('cv', riga72(526, 84, 388, 50, 'Vola(tweety)', V));
    s += gG('cvr', riga72(526, 84, 388, 50, 'Vola(tweety)', R));
    s += gG('cvg', riga72(526, 84, 388, 50, 'Vola(tweety)', G) + gT(900, 116, 'ritirata', 15, 700, GC.grigio, 'end'));
    s += '<path data-k="barra" d="M538 109 H680" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="' + GC.grigio + '" stroke-width="3"/>';
    s += gG('cnr', riga72(526, 148, 388, 50, '¬Vola(tweety)', R));
    s += gG('cno', riga72(526, 148, 388, 50, 'Tweety non vola', V));
    s += gG('contr', gPill(720, 250, 'contraddizione!', R, 18));
    // le derivazioni: dalla regola alla prima conclusione, dalla regola del pinguino alla seconda
    s += gFreccia('a1', 'M436 184 C478 184 478 109 512 109', gPunta(524, 109, 0), GC.navy);
    s += gFreccia('a2', 'M436 321 C484 321 478 173 512 173', gPunta(524, 173, 0), GC.navy);
    // Tweety: un uccello che al passo 2 si rivela un pinguino
    s += gG('tb', posa7(470, 458, 1.25, fermo7()), true) + gG('tp', posa7(470, 458, 1.15, pinguino7()));
    s += gT(530, 440, 'Tweety', 20, 700, GC.grigio, 'start');
    gTela(svg, 960, 480, s);
  });
  passiGsap('f-tweety', function (k, tl, gsap) {
    function freccia(n, t) { tl.to(k(n), { strokeDashoffset: 0, duration: 0.6 }, t); tl.to(k(n + 'p'), { opacity: 1, duration: 0.2 }, '>-0.05'); }
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.45 }, t); }
    gsap.set(k('contr'), { scale: 0.6, svgOrigin: '720 250' });
    gsap.set(k('tp'), { scale: 0.7, svgOrigin: '470 458' });
    // passo 1: modus ponens, Tweety vola
    freccia('a1', 's0'); entra('cv', '>'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    // passo 2: arriva il fatto nuovo; l'uccello è un pinguino
    entra('p1', 's1'); entra('p2', '>+0.1');
    tl.to(k('tb'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('tp'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, '>-0.1');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    // passo 3: la conclusione vecchia resta e arriva quella opposta: contraddizione
    freccia('a2', 's2'); entra('cnr', '>');
    tl.to(k('cv'), { opacity: 0, duration: 0.3 }, '>'); tl.to(k('cvr'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('contr'), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '>');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s3');
    // passo 4: la regola diventa di default e la conclusione vecchia si ritira
    tl.to(k('reg'), { opacity: 0, duration: 0.35 }, 's3'); tl.to(k('def'), { opacity: 1, duration: 0.35 }, '<');
    tl.to(k('contr', 'a1', 'a1p'), { opacity: 0, duration: 0.3 }, '>');
    tl.to(k('cvr'), { opacity: 0, duration: 0.3 }, '<'); tl.to(k('cvg'), { opacity: 1, duration: 0.3 }, '<');
    tl.to(k('barra'), { strokeDashoffset: 0, duration: 0.45 }, '>');
    tl.to(k('cnr'), { opacity: 0, duration: 0.3 }, '>'); tl.to(k('cno'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('s4');
  });

  /* ===================== 7.1 · un pappagallo vola? ===================== */
  // il pappagallo Polly: verde con la testa rossa e la coda blu, becco a uncino (piedi in 0,0)
  function pappagallo7() {
    return '<path d="M-8 -24 Q-20 -6 -22 8 L-12 8 Q-6 -8 2 -20 Z" fill="' + BL7[3] + '"/>' +
      '<path d="M-4 -16 V-2 M6 -16 V-2" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M-10 -1 H2 M0 -1 H12" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-38" rx="18" ry="25" fill="#16a34a"/><ellipse cx="6" cy="-33" rx="9" ry="16" fill="#86efac"/>' +
      '<ellipse cx="-7" cy="-37" rx="10" ry="19" fill="#15803d"/><path d="M-12 -24 Q-8 -14 -2 -20" stroke="' + BL7[2] + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="6" cy="-66" r="14" fill="#ef4444"/><circle cx="10" cy="-68" r="4.6" fill="#ffffff"/><circle cx="11" cy="-68" r="2.1" fill="' + NERO7 + '"/>' +
      '<path d="M17 -71 Q31 -70 27 -55 Q24 -60 17 -60 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-linejoin="round"/>';
  }
  var NEG71 = ['¬Pinguino(polly)', '¬Struzzo(polly)', '¬Kiwi(polly)', '¬AlaRotta(polly)', '¬AppenaNato(polly)'];
  function testata71(x, w, testo) {
    return gR(x, 96, w, 344, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, 96, w, 46, 18, GC.navy) + gR(x, 124, w, 18, 0, GC.navy) +
      gT(x + w / 2, 126, testo, 16, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  costruisci('f-pappagallo', function (svg) {
    var V = GC.verde, G = ['#f1f5f9', '', '#cbd5e1', '#94a3b8'], s = '';
    // la regola classica, con le eccezioni nella condizione
    s += gG('rc', gT(480, 60, '∀x ( Uccello(x) ∧ ¬Pinguino(x) ∧ ¬Struzzo(x) ∧ ¬Kiwi(x) ∧ … → Vola(x) )', 22, 700, GC.navy), true);
    // Polly
    s += gR(30, 96, 200, 344, 18, '#f8fafc', '#e2e8f0', 1.5);
    s += posa7(130, 326, 2.1, pappagallo7()) + gT(130, 384, 'Polly', 22, 700, GC.ink) + gT(130, 408, 'pappagallo', 16, 600, GC.grigio);
    // base di conoscenza: il fatto e i fatti negativi
    s += testata71(250, 400, 'BASE DI CONOSCENZA');
    s += riga72(266, 156, 368, 40, 'Uccello(polly)', null, 'fatto');
    NEG71.forEach(function (t, i) { s += gG('m' + i, riga72(266, 208 + i * 45, 368, 38, t, AR7, 'fatto')); });
    // conclusioni e il conto dei fatti negativi
    s += testata71(670, 260, 'CONCLUSIONI');
    s += gG('cq', riga72(686, 156, 228, 44, 'Vola(polly)?', G), true);
    s += gG('cv', riga72(686, 156, 228, 44, 'Vola(polly)', V));
    s += gG('conto', gT(800, 304, 'fatti negativi', 16, 700, GC.grigio) + gT(800, 324, 'per un solo pappagallo', 16, 600, GC.grigio));
    s += gG('n5', gT(800, 280, '5', 60, 800, AR7[3]));
    s += gG('ogni', posa7(745, 398, 0.55, fermo7()) + posa7(800, 398, 0.55, fermo7()) + posa7(855, 398, 0.55, fermo7()) +
      gT(800, 426, '× ogni altro uccello', 16, 700, GC.sabbia[3]));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-pappagallo', function (k, tl, gsap) {
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(1.6)' }, t); }
    gsap.set(k('cv'), { scale: 0.85, svgOrigin: '800 178' });
    // passo 1: il primo fatto negativo
    entra('m0', 's0'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    // passo 2: gli altri quattro, uno dopo l'altro
    [1, 2, 3, 4].forEach(function (i, j) { entra('m' + i, j ? '>-0.15' : 's1'); });
    tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    // passo 3: la regola si applica; il conto e gli altri uccelli
    tl.to(k('cq'), { opacity: 0, duration: 0.3 }, 's2');
    tl.to(k('cv'), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '<');
    tl.fromTo(k('n5', 'conto'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, '>+0.1');
    tl.fromTo(k('ogni'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, '>+0.2');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s3');
  });

  /* ===================== 7.3 · aiuti comuni ===================== */
  // pannello con la testata blu notte (come «BASE DI CONOSCENZA» del 7.1)
  function pannello7(x, y, w, h, testo) {
    return gR(x, y, w, h, 18, '#f8fafc', '#e2e8f0', 1.5) + gR(x, y, w, 46, 18, GC.navy) + gR(x, y + 28, w, 18, 0, GC.navy) +
      gT(x + w / 2, y + 30, testo, 15, 700, '#ffffff', 'middle', ' letter-spacing="1.5"');
  }
  // gettone con una formula, centrato in (x, y)
  function gettone7(x, y, t, tinta, size) {
    size = size || 18; var w = t.length * size * 0.58 + 28;
    return gR(x - w / 2, y - 19, w, 38, 12, '#ffffff', tinta[2], 2) + gT(x, y + size * 0.35, t, size, 700, tinta[3]);
  }
  function spunta7(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + GC.verde[2] + '"/><path d="M' + (x - 6) + ' ' + y + ' L' + (x - 1) + ' ' + (y + 5) +
      ' L' + (x + 7) + ' ' + (y - 5) + '" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function croce7(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + GC.rosso[2] + '"/><path d="M' + (x - 5) + ' ' + (y - 5) + ' L' + (x + 5) + ' ' + (y + 5) +
      ' M' + (x + 5) + ' ' + (y - 5) + ' L' + (x - 5) + ' ' + (y + 5) + '" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
  }
  var NO_IR = { immediateRender: false };
  function da7(a, b) { var o = {}; for (var k in a) o[k] = a[k]; for (var j in b) o[j] = b[j]; return o; }

  /* ===================== 7.3 · corretta e completa ===================== */
  // tabella: una riga per formula, a sinistra la conseguenza logica, a destra la derivazione
  var FORM74 = ['q', 'p ∧ q', 'p ∨ r', '¬q'];
  var CONS74 = ['vera in tutti i casi', 'vera in tutti i casi', 'vera in tutti i casi', 'falsa se p e q sono vere'];
  var DER74 = ['modus ponens', 'introduzione della congiunzione', 'introduzione della disgiunzione', 'nessuna catena di regole'];
  function Y74(i) { return 156 + i * 64; }
  function testata74(x, w, t1, t2) {
    return gR(x, 80, w, 60, 14, GC.navy) + gT(x + w / 2, 105, t1, 15, 700, '#ffffff', 'middle', ' letter-spacing="1.5"') + gT(x + w / 2, 127, t2, 13, 500, '#cbd5e1');
  }
  costruisci('f-corcom', function (svg) {
    var V = GC.verde, R = GC.rosso, s = '';
    s += gT(40, 52, 'Premesse:  p → q,  p', 22, 700, GC.navy, 'start');
    s += testata74(220, 320, 'È CONSEGUENZA LOGICA?', 'vera in ogni caso in cui lo sono le premesse') + testata74(600, 320, 'SI DIMOSTRA?', 'si ricava dalle premesse con le regole');
    FORM74.forEach(function (f, i) {
      var y = Y74(i), si = i < 3;
      s += gettone7(120, y + 28, f, si ? GC.blu : GC.blu);
      s += gR(220, y, 320, 56, 12, '#f8fafc', '#e2e8f0', 1.5) + gR(600, y, 320, 56, 12, '#f8fafc', '#e2e8f0', 1.5);
      s += gG('c' + i, (si ? spunta7(244, y + 28) : croce7(244, y + 28)) + gT(264, y + 34, CONS74[i], 16, 600, si ? V[3] : R[3], 'start'));
      s += gG('d' + i, (si ? spunta7(624, y + 28) : croce7(624, y + 28)) + gT(644, y + 34, DER74[i], 16, 600, si ? V[3] : R[3], 'start'));
      if (si) {
        s += gG('l' + i, gT(570, y + 37, '⟵', 26, 800, GC.navy));
        s += gG('r' + i, gT(570, y + 37, '⟶', 26, 800, GC.navy));
      }
      s += gG('u' + i, gT(570, y + 38, '=', 30, 800, V[3]));
    });
    s += gG('vc', gT(570, 438, 'Corretta: ciò che si dimostra è conseguenza logica', 18, 700, GC.navy));
    s += gG('vk', gT(570, 438, 'Completa: ogni conseguenza logica si dimostra', 18, 700, GC.navy));
    s += gG('vf', gT(570, 438, 'Corretta e completa: le due colonne coincidono', 18, 800, V[3]));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-corcom', function (k, tl) {
    function entra(nomi, t) { tl.fromTo(k.apply(null, nomi), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.25 }, t); }
    // passo 1 e 2: le due colonne, una riga dopo l'altra
    entra(['c0', 'c1', 'c2', 'c3'], 's0'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    entra(['d0', 'd1', 'd2', 'd3'], 's1'); tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    // passo 3: corretta, dalla derivazione alla conseguenza
    tl.fromTo(k('l0', 'l1', 'l2'), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.15 }, 's2');
    tl.to(k('vc'), { opacity: 1, duration: 0.3 }, '>'); tl.to({}, { duration: 0.2 }); tl.addLabel('s3');
    // passo 4: completa, dalla conseguenza alla derivazione
    tl.to(k('l0', 'l1', 'l2', 'vc'), { opacity: 0, duration: 0.25 }, 's3');
    tl.fromTo(k('r0', 'r1', 'r2'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.15 }, '>');
    tl.to(k('vk'), { opacity: 1, duration: 0.3 }, '>'); tl.to({}, { duration: 0.2 }); tl.addLabel('s4');
    // passo 5: le due colonne coincidono, anche dove la risposta è no
    tl.to(k('r0', 'r1', 'r2', 'vk'), { opacity: 0, duration: 0.25 }, 's4');
    [0, 1, 2, 3].forEach(function (i) {
      tl.fromTo(k('u' + i), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', svgOrigin: '570 ' + (Y74(i) + 28) }, i ? '>-0.18' : '>');
    });
    tl.to(k('vf'), { opacity: 1, duration: 0.3 }, '>');
    tl.addLabel('s5');
  });

  /* ===================== 7.3 · la frase di Gödel ===================== */
  function frase78(x, y, w, t, col) { return gT(x + w / 2, y, t, 17, 600, col || GC.ink); }
  costruisci('f-godel', function (svg) {
    var R = GC.rosso, Sa = GC.sabbia, s = '';
    // la frase che parla di sé
    s += gR(150, 24, 660, 70, 16, Sa[0], Sa[2], 2.5);
    s += gT(186, 68, 'G', 30, 800, Sa[3]) + gT(500, 66, '«Questa frase non si può dimostrare dagli assiomi»', 20, 700, GC.ink);
    // le due strade
    s += '<path d="M400 96 L250 128 M560 96 L710 128" stroke="' + GC.navy + '" stroke-width="2.5"/>';
    s += gR(40, 132, 420, 44, 12, GC.navy) + gT(250, 160, 'Se la teoria dimostra G', 17, 700, '#ffffff');
    s += gR(500, 132, 420, 44, 12, GC.navy) + gT(710, 160, 'Se la teoria non dimostra G', 17, 700, '#ffffff');
    s += gR(40, 184, 420, 150, 12, '#f8fafc', '#e2e8f0', 1.5) + gR(500, 184, 420, 150, 12, '#f8fafc', '#e2e8f0', 1.5);
    s += gG('s1', frase78(40, 216, 420, 'allora G è falsa') + frase78(40, 246, 420, 'la teoria ha dimostrato una cosa falsa') +
      croce7(110, 298) + gT(132, 304, 'impossibile, se le regole sono corrette', 16, 700, R[3], 'start'));
    s += gG('s2', frase78(500, 216, 420, 'allora ciò che G dice è vero') + frase78(500, 246, 420, 'G è vera') +
      gR(590, 280, 240, 38, 12, Sa[0], Sa[2], 2) + gT(710, 305, 'vera, ma non si dimostra', 16, 700, Sa[3]));
    // aggiungerla agli assiomi non basta
    s += gG('s3', gT(480, 370, 'Aggiungiamo G agli assiomi?', 17, 700, GC.navy) +
      gR(150, 384, 660, 60, 16, Sa[0], Sa[2], 2.5) + gT(186, 424, 'G′', 26, 800, Sa[3]) +
      gT(505, 421, '«Questa frase non si può dimostrare dai nuovi assiomi»', 18, 700, GC.ink));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-godel', function (k, tl) {
    tl.fromTo(k('s1'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, 's0'); tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    tl.fromTo(k('s2'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, 's1'); tl.to({}, { duration: 0.2 }); tl.addLabel('s2');
    tl.fromTo(k('s3'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, 's2'); tl.addLabel('s3');
  });

  /* ===================== 7.3 · cercare una dimostrazione ===================== */
  // ogni derivazione è la formula che ricava dalle premesse, con la regola usata; la croce dice «non è la conclusione»
  var SI76 = [['Uccello(tweety) ∧ Uccello(tweety)', 'introduzione della congiunzione'], ['Uccello(tweety) ∨ Pesce(tweety)', 'introduzione della disgiunzione'],
    ['Uccello(tweety) → Vola(tweety)', 'dal «per ogni»'], ['Vola(tweety)', 'modus ponens']];
  var NO76 = [['Uccello(tweety) ∧ Uccello(tweety)', 'introduzione della congiunzione'], ['Uccello(tweety) ∨ Pesce(tweety)', 'introduzione della disgiunzione'],
    ['Vola(tweety)', 'modus ponens'], ['Vola(tweety) ∨ Nuota(tweety)', 'introduzione della disgiunzione']];
  var GRANDI76 = ['100', '10 000', '1 000 000'];
  function Y76(i) { return 98 + i * 58; }
  function riga76(x, y, w, t, col) { return gR(x, y, w, 42, 10, '#ffffff', '#cbd5e1', 2) + gT(x + 14, y + 27, t, 16, 700, col || GC.ink, 'start'); }
  function deriv76(i, f) {
    var y = Y76(i);
    return gR(300, y, 390, 50, 10, '#ffffff', '#cbd5e1', 1.5) + gT(318, y + 31, String(i + 1), 15, 700, '#94a3b8') +
      gT(340, y + 23, f[0], 16, 700, GC.navy, 'start') + gT(340, y + 42, f[1], 12, 600, GC.grigio, 'start');
  }
  costruisci('f-cerca', function (svg) {
    var V = GC.verde, s = '';
    s += pannello7(30, 40, 250, 400, 'PREMESSE');
    s += riga76(42, 98, 226, '∀x (Uccello(x) → Vola(x))') + riga76(42, 150, 226, 'Uccello(tweety)');
    s += gT(155, 232, 'CONCLUSIONE', 13, 700, GC.grigio, 'middle', ' letter-spacing="1.5"');
    s += gG('k1', riga76(42, 246, 226, 'Vola(tweety)', V[3]), true) + gG('k2', riga76(42, 246, 226, 'Nuota(tweety)', GC.rosso[3]));
    s += pannello7(290, 40, 410, 400, 'DERIVAZIONI PROVATE');
    SI76.forEach(function (f, i) { s += gG('a' + i, deriv76(i, f) + (i < 3 ? croce7(668, Y76(i) + 25) : spunta7(668, Y76(i) + 25))); });
    NO76.forEach(function (f, i) { s += gG('b' + i, deriv76(i, f) + croce7(668, Y76(i) + 25)); });
    s += gG('b4', gT(495, Y76(4) + 30, '… e così via, senza fine', 17, 700, GC.grigio));
    s += gT(505, 424, 'provate:', 15, 600, GC.grigio, 'end');
    for (var i = 0; i <= 4; i++) s += gG('n' + i, gT(515, 425, String(i), 20, 800, GC.navy, 'start'), !i) + gG('m' + i, gT(515, 425, String(i), 20, 800, GC.navy, 'start'));
    GRANDI76.forEach(function (c, j) { s += gG('g' + j, gT(515, 425, c, 20, 800, GC.navy, 'start')); });
    s += pannello7(710, 40, 220, 400, 'RISPOSTA');
    s += gG('r0', gT(820, 260, '?', 70, 800, '#94a3b8'), true);
    s += gG('rS', gT(820, 260, 'sì', 70, 800, V[3]) + gT(820, 306, 'la conclusione segue', 15, 600, V[3]));
    s += gG('rN', gT(820, 260, '…', 70, 800, '#94a3b8') + gT(820, 306, 'nessuna risposta', 15, 600, GC.grigio));
    gTela(svg, 960, 460, s);
  });
  passiGsap('f-cerca', function (k, tl) {
    var i;
    function cambia(a, b, t) { tl.to(k(a), { opacity: 0, duration: 0.1 }, t); tl.to(k(b), { opacity: 1, duration: 0.1 }, '<'); }
    function entra(n, t) { tl.fromTo(k(n), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.3 }, t); }
    // passo 1: la conclusione segue, la quarta derivazione la ricava
    for (i = 0; i < 4; i++) { entra('a' + i, i ? '>+0.35' : 's0'); cambia('n' + i, 'n' + (i + 1), '<'); }
    cambia('r0', 'rS', '>+0.3');
    tl.to({}, { duration: 0.2 }); tl.addLabel('s1');
    // passo 2: la conclusione non segue, il programma non smette mai di cercare
    tl.to(k('a0', 'a1', 'a2', 'a3', 'n4', 'rS', 'k1'), { opacity: 0, duration: 0.3 }, 's1');
    tl.to(k('k2', 'm0', 'r0'), { opacity: 1, duration: 0.3 }, 's1');
    for (i = 0; i < 4; i++) { entra('b' + i, i ? '>+0.3' : 's1+=0.5'); cambia('m' + i, 'm' + (i + 1), '<'); }
    entra('b4', '>+0.3');
    cambia('m4', 'g0', '>+0.3'); cambia('g0', 'g1', '>+0.4'); cambia('g1', 'g2', '>+0.4');
    cambia('r0', 'rN', '>+0.2');
    tl.addLabel('s2');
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
