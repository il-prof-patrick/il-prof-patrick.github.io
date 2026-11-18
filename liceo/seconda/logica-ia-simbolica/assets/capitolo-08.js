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

/* Capitolo 8 · Sistemi a regole e sistemi esperti — schemi, animazioni a passi e widget del meccanico */

  var BIANCO = 'fill:var(--surface-000)';
  function piccola(svg, x, y, s, o) {   // persona rimpicciolita con i piedi in (x, y)
    var g = S(svg, 'g', { transform: 'translate(' + x + ' ' + y + ') scale(' + s + ') translate(' + (-x) + ' ' + (-y) + ')' });
    persona(g, x, y, o || {});
    return g;
  }
  function luceBox(A, x, y, w, h, tono, o) {
    var b = A.box(x, y, w, h, 'nodo', o);
    b.setAttribute('style', { att: 'fill:var(--accent-500);fill-opacity:.15;stroke:var(--accent-500);stroke-width:3', ok: 'fill:var(--brand-500);fill-opacity:.15;stroke:var(--brand-600);stroke-width:3', no: 'fill:var(--errore-ink);fill-opacity:.08;stroke:var(--errore-ink);stroke-width:3', grigio: 'fill:var(--surface-200);fill-opacity:.7;stroke:var(--ink-muted);stroke-width:2;stroke-dasharray:5 4' }[tono]);
    return b;
  }
  function mono(A, x, y, t, o, anchor, dim, par) { var e = A.txt(x, y, t, 't-mono', o, anchor || 'start', par); e.style.fontSize = (dim || 14) + 'px'; return e; }

  /* ===================== 8.1 · la nascita dell’IA simbolica (linea del tempo) ===================== */
  costruisci('s-linea', function (svg, A) {
    var P = [[1956, 'Dartmouth', 'nasce l’espressione «intelligenza artificiale»'], [1956, 'Logic Theorist', 'dimostra teoremi di logica'],
      [1957, 'General Problem Solver', 'risolve problemi con sotto-obiettivi'], [1970, 'SHRDLU', 'capisce comandi nel mondo dei blocchi']];
    A.path('M40 76 H680', 'lin').style.strokeWidth = 3;
    P.forEach(function (p, i) {
      var x = 110 + i * 166;
      S(svg, 'circle', { cx: x, cy: 76, r: 9, fill: 'var(--surface-000)', stroke: 'var(--brand-600)', 'stroke-width': 3 });
      var a = A.txt(x, 52, String(p[0]), 't-b'); a.style.fontSize = '24px'; a.style.fontWeight = '800';
      A.txt(x, 112, p[1], 't').style.fontStyle = i === 1 || i === 2 ? 'italic' : 'normal';
      righe(A, x, 134, p[2], 22, 't-m', {}, 'middle');
    });
  });

  /* ===================== 8.2 · la famiglia in fatti e regole ===================== */
  costruisci('s-famiglia', function (svg, A) {
    var N = { mario: [150, 110, 'Mario'], anna: [80, 220, 'Anna'], luigi: [220, 220, 'Luigi'], carla: [170, 330, 'Carla'], paolo: [270, 330, 'Paolo'] };
    [['mario', 'anna'], ['mario', 'luigi'], ['luigi', 'carla'], ['luigi', 'paolo']].forEach(function (e) {
      var a = N[e[0]], b = N[e[1]];
      A.path('M' + a[0] + ' ' + (a[1] + 20) + ' L' + b[0] + ' ' + (b[1] - 62), 'lin');
    });
    Object.keys(N).forEach(function (k, i) {
      var n = N[k];
      piccola(svg, n[0], n[1], 0.5, { maglia: ['var(--ink-muted)', 'var(--accent-500)', 'var(--brand-600)', 'var(--accent-500)', 'var(--brand-500)'][i], capelli: k === 'anna' || k === 'carla' ? 'coda' : 'corti' });
      A.txt(n[0], n[1] + 16, n[2], 't');
    });
    A.box(350, 14, 356, 160, 'nodo').setAttribute('style', BIANCO);
    A.txt(366, 38, 'FATTI', 't-eti', {}, 'start');
    ['Genitore(mario, anna)', 'Genitore(mario, luigi)', 'Genitore(luigi, carla)', 'Genitore(luigi, paolo)'].forEach(function (f, i) { mono(A, 366, 66 + i * 28, f); });
    A.box(350, 186, 356, 70, 'nodo').setAttribute('style', BIANCO);
    A.txt(366, 208, 'REGOLA', 't-eti', {}, 'start');
    mono(A, 366, 236, 'Nonno(X, Z) se Genitore(X, Y) e Genitore(Y, Z)', {}, 'start', 13);
    var d = A.box(350, 268, 356, 82, 'nodo'); d.setAttribute('style', 'fill:var(--surface-100);stroke:var(--border-strong);stroke-dasharray:5 4');
    A.txt(366, 290, 'RICAVATI, NON SCRITTI', 't-eti', {}, 'start');
    ['Nonno(mario, carla)', 'Nonno(mario, paolo)'].forEach(function (f, i) { mono(A, 366, 316 + i * 24, f).setAttribute('fill', 'var(--ink-muted)'); });
  });

  /* ===================== 8.2 · anatomia di una regola (clausola di Horn) ===================== */
  costruisci('s-horn', function (svg, A) {
    var F = frase(svg, 360, 104, [['Nonno(X, Z)', 'a'], ['  ←  ', 'm'], ['Genitore(X, Y) ∧ Genitore(Y, Z)', 'b']], {}, 24);
    var p = F.pezzi;
    function graffa(a, cls) { A.path('M' + (a.x0 + 2) + ' 70 V62 H' + (a.x1 - 2) + ' V70', 'lin ' + cls); }
    graffa(p[0], 'att'); graffa(p[2], 'ok');
    A.txt(p[0].c, 50, 'testa: la conclusione (una sola)', 't-a');
    A.txt(p[1].c, 50, 'se', 't');
    A.txt(p[2].c, 50, 'corpo: le condizioni (in AND)', 't-b');
    var E = [['Luce ← Sera ∧ Buio', true, 'di Horn'], ['Genitore(mario, luigi)', true, 'di Horn: un fatto, testa senza corpo'], ['Cane(X) ∨ Gatto(X) ← AnimaleDomestico(X)', false, 'non di Horn: due conclusioni in OR']];
    E.forEach(function (e, i) {
      var x = 14 + i * 236, w = i === 2 ? 222 : 222;
      A.box(x, 160, w, 96, 'nodo').setAttribute('style', e[1] ? 'fill:var(--brand-100);stroke:var(--brand-600)' : 'fill:var(--errore-bg);stroke:var(--errore-ink)');
      righe(A, x + 12, 190, e[0], i === 2 ? 26 : 30, 't-mono', {}, 'start', 18).forEach(function (t) { t.style.fontSize = '13px'; });
      A.txt(x + 12, 244, (e[1] ? '✓ ' : '✗ ') + e[2], e[1] ? 't-b' : 't-e', {}, 'start').style.fontSize = '12px';
    });
  });

  /* ===================== 8.2 · la risoluzione ===================== */
  costruisci('s-risoluzione', function (svg, A) {
    A.box(40, 24, 290, 60, 'nodo').setAttribute('style', BIANCO);
    A.box(390, 24, 290, 60, 'nodo').setAttribute('style', BIANCO);
    var a = frase(svg, 185, 62, [['piove ∨ ', ''], ['nevica', 'k']], {}, 22);
    var b = frase(svg, 535, 62, [['¬nevica', 'k'], [' ∨ fa freddo', '']], {}, 22);
    [a.g.children[1], b.g.children[0]].forEach(function (t) { t.setAttribute('fill', 'var(--errore-ink)'); });
    var x1 = a.pezzi[1].c, x2 = b.pezzi[0].c;
    A.path('M' + x1 + ' 70 Q' + ((x1 + x2) / 2) + ' 130 ' + x2 + ' 70', 'lin err').style.strokeDasharray = '6 4';
    A.txt((x1 + x2) / 2, 128, 'si cancellano', 't-e');
    A.path('M160 156 H560', 'lin').style.strokeWidth = 3;
    A.box(220, 170, 280, 56, 'nodo evid');
    var r = A.txt(360, 206, 'piove ∨ fa freddo', 't-b'); r.style.fontSize = '22px';
    A.txt(360, 252, '«Piove o nevica; non nevica o fa freddo; quindi piove o fa freddo.»', 't-m');
  });

  /* ===================== 8.3 · la rete che eredita ===================== */
  costruisci('f-rete', function (svg, A) {
    frecce(svg, 'rs');
    var N = { animale: [360, 50, 'Animale'], uccello: [220, 160, 'Uccello'], pesce: [500, 160, 'Pesce'], canarino: [220, 270, 'Canarino'], squalo: [500, 270, 'Squalo'] };
    var P = { animale: [560, 50, 'respira'], uccello: [70, 160, 'ali'], pesce: [650, 160, 'squame'], canarino: [70, 270, 'è giallo'], squalo: [650, 270, 'morde'] };
    function isa(a, b, o) {
      var p = A.path('M' + N[a][0] + ' ' + (N[a][1] - 20) + ' L' + N[b][0] + ' ' + (N[b][1] + 22), o ? 'lin ok' : 'lin', o || {});
      p.setAttribute('marker-end', 'url(#rs-' + (o ? 'ok' : 'n') + ')');
      if (!o) A.txt((N[a][0] + N[b][0]) / 2 + (N[a][0] < N[b][0] ? -24 : 24), (N[a][1] + N[b][1]) / 2, 'è un', 't-m');
    }
    function prop(k, o) { var p = A.path('M' + (N[k][0] + (P[k][0] < N[k][0] ? -62 : 62)) + ' ' + N[k][1] + ' H' + (P[k][0] + (P[k][0] < N[k][0] ? 46 : -46)), 'lin', o); p.style.strokeDasharray = '5 4'; }
    [['uccello', 'animale'], ['pesce', 'animale'], ['canarino', 'uccello'], ['squalo', 'pesce']].forEach(function (e) { isa(e[0], e[1]); });
    Object.keys(P).forEach(function (k) { prop(k); });
    Object.keys(N).forEach(function (k) {
      var n = N[k]; A.box(n[0] - 62, n[1] - 20, 124, 40, 'nodo').setAttribute('style', BIANCO);
      A.txt(n[0], n[1] + 5, n[2], 't');
      pillola(A, P[k][0], P[k][1], P[k][2], 'att', {}, 92);
    });
    // passo 1: il canarino; passo 2: risale a Uccello e trova le ali; passo 3: fino ad Animale
    luceBox(A, 158, 250, 124, 40, 'att', { p: 1, f: 1 });
    isa('canarino', 'uccello', { p: 2, f: 2 }); luceBox(A, 158, 140, 124, 40, 'ok', { p: 2, f: 2 }); luceBox(A, 24, 148, 92, 24, 'ok', { p: 2, f: 2 });
    isa('canarino', 'uccello', { p: 3 }); isa('uccello', 'animale', { p: 3 });
    luceBox(A, 158, 250, 124, 40, 'ok', { p: 3 }); luceBox(A, 158, 140, 124, 40, 'ok', { p: 3 }); luceBox(A, 298, 30, 124, 40, 'ok', { p: 3 }); luceBox(A, 514, 38, 92, 24, 'ok', { p: 3 });
    pillola(A, 360, 340, 'Il canarino ha le ali?', 'att', { p: 1, f: 1 }, 220);
    pillola(A, 360, 340, 'Il canarino ha le ali? Sì', 'ok', { p: 2, f: 2 }, 240);
    pillola(A, 360, 340, 'Il canarino respira? Sì', 'ok', { p: 3, f: 3 }, 240);
    pillola(A, 360, 340, 'Ereditarietà', 'ok', { p: 4 }, 160);
  });

  /* ===================== 8.4 · tutti i nonni della famiglia (forward chaining) ===================== */
  costruisci('f-nonni', function (svg, A) {
    A.box(14, 40, 226, 220, 'fondo'); A.txt(28, 62, 'FATTI', 't-eti', {}, 'start');
    A.box(254, 40, 216, 220, 'fondo'); A.txt(268, 62, 'REGOLA', 't-eti', {}, 'start');
    A.box(484, 40, 222, 220, 'fondo'); A.txt(498, 62, 'FATTI RICAVATI', 't-eti', {}, 'start');
    var F = ['Genitore(mario, anna)', 'Genitore(mario, luigi)', 'Genitore(luigi, carla)', 'Genitore(luigi, paolo)'];
    F.forEach(function (f, i) { A.box(26, 76 + i * 44, 202, 34, 'nodo').setAttribute('style', BIANCO); mono(A, 36, 98 + i * 44, f, {}, 'start', 13); });
    A.box(266, 76, 192, 72, 'nodo').setAttribute('style', BIANCO);
    mono(A, 276, 100, 'Nonno(X, Z) se', {}, 'start', 13); mono(A, 276, 120, 'Genitore(X, Y) e', {}, 'start', 13); mono(A, 276, 140, 'Genitore(Y, Z)', {}, 'start', 13);
    var G1 = A.txt(690, 30, 'giro 1', 't-a', { f: 3 }, 'end'), G2 = A.txt(690, 30, 'giro 2', 't-a', { p: 4 }, 'end');
    function sost(t, o) { A.box(266, 162, 192, 84, 'nodo', o).setAttribute('style', 'fill:var(--accent-100);stroke:var(--accent-500)'); righe(A, 276, 186, t, 24, 't-a', o, 'start', 20); }
    luceBox(A, 26, 120, 202, 34, 'att', { p: 1, f: 2 }); luceBox(A, 26, 164, 202, 34, 'att', { p: 1, f: 1 });
    sost('X = mario, Y = luigi, Z = carla', { p: 1, f: 1 });
    luceBox(A, 26, 208, 202, 34, 'att', { p: 2, f: 2 });
    sost('X = mario, Y = luigi, Z = paolo', { p: 2, f: 2 });
    var d1 = A.g({ p: 1 }); A.box(496, 76, 198, 34, 'nodo evid', {}, d1); mono(A, 506, 98, 'Nonno(mario, carla)', {}, 'start', 13, d1);
    var d2 = A.g({ p: 2 }); A.box(496, 120, 198, 34, 'nodo evid', {}, d2); mono(A, 506, 142, 'Nonno(mario, paolo)', {}, 'start', 13, d2);
    luceBox(A, 26, 76, 202, 34, 'grigio', { p: 3, f: 3 });
    sost('Y = anna: nessun Genitore(anna, …) tra i fatti', { p: 3, f: 3 });
    K.croce(A, 216, 93, { p: 3, f: 3 });
    pillola(A, 360, 296, 'nessun fatto nuovo: fine', 'ok', { p: 4 }, 220);
  });

  /* ===================== 8.4 · Mario è nonno di Carla? (backward chaining) ===================== */
  costruisci('f-backward', function (svg, A) {
    A.box(14, 14, 250, 320, 'fondo'); A.txt(28, 38, 'FATTI E REGOLA', 't-eti', {}, 'start');
    var F = ['Genitore(mario, anna)', 'Genitore(mario, luigi)', 'Genitore(luigi, carla)'];
    F.forEach(function (f, i) { A.box(26, 52 + i * 44, 226, 34, 'nodo').setAttribute('style', BIANCO); mono(A, 36, 74 + i * 44, f, {}, 'start', 13); });
    A.box(26, 196, 226, 72, 'nodo').setAttribute('style', BIANCO);
    mono(A, 36, 220, 'Nonno(X, Z) se', {}, 'start', 13); mono(A, 36, 240, 'Genitore(X, Y) e', {}, 'start', 13); mono(A, 36, 260, 'Genitore(Y, Z)', {}, 'start', 13);
    luceBox(A, 26, 52, 226, 34, 'att', { p: 2, f: 3 }); luceBox(A, 26, 96, 226, 34, 'att', { p: 4, f: 4 }); luceBox(A, 26, 140, 226, 34, 'ok', { p: 5 }); luceBox(A, 26, 96, 226, 34, 'ok', { p: 5 });
    // l’albero: radice e due sotto-obiettivi
    var R = A.box(390, 30, 220, 40, 'nodo'); R.setAttribute('style', 'fill:var(--accent-100);stroke:var(--accent-500)');
    luceBox(A, 390, 30, 220, 40, 'ok', { p: 5 });
    mono(A, 500, 56, 'Nonno(mario, carla)?', {}, 'middle', 14);
    function figlio(x, t, tono, o) {
      var g = A.g(o);
      A.path('M500 70 L' + x + ' 140', tono === 'no' ? 'lin err' : (tono === 'ok' ? 'lin ok' : 'lin'), {}, null, g);
      var b = A.box(x - 104, 140, 208, 40, 'nodo', {}, g);
      b.setAttribute('style', { ok: 'fill:var(--brand-100);stroke:var(--brand-600)', no: 'fill:var(--errore-bg);stroke:var(--errore-ink)' }[tono] || BIANCO);
      mono(A, x, 166, t, {}, 'middle', 13, g);
      return g;
    }
    figlio(392, 'Genitore(mario, Y)?', '', { p: 1, f: 1 }); figlio(608, 'Genitore(Y, carla)?', '', { p: 1, f: 1 });
    figlio(392, 'Genitore(mario, anna)?', 'ok', { p: 2, f: 3 }); figlio(608, 'Genitore(anna, carla)?', '', { p: 2, f: 2 });
    figlio(608, 'Genitore(anna, carla)?', 'no', { p: 3, f: 3 }); A.txt(608, 200, '✗ nessun fatto', 't-e', { p: 3, f: 3 });
    figlio(392, 'Genitore(mario, luigi)?', '', { p: 4, f: 4 }); figlio(608, 'Genitore(luigi, carla)?', '', { p: 4, f: 4 });
    A.txt(392, 200, 'anna: già provata, fallita', 't-m', { p: 4 });
    figlio(392, 'Genitore(mario, luigi)?', 'ok', { p: 5 }); figlio(608, 'Genitore(luigi, carla)?', 'ok', { p: 5 });
    pillola(A, 500, 290, 'Sì: Nonno(mario, carla), con Y = luigi', 'ok', { p: 5 }, 330);
  });

  /* ===================== 8.4 · un motore, tante basi di conoscenza ===================== */
  costruisci('s-motore', function (svg, A) {
    A.icona('cog', 330, 150, { s: 120 });
    A.txt(330, 236, 'motore inferenziale', 't-b');
    function cartuccia(x, y, nome, pred, dentro) {
      var b = A.box(x - 80, y - 36, 160, 72, 'nodo'); b.setAttribute('style', dentro ? 'fill:var(--brand-100);stroke:var(--brand-600);stroke-width:2' : 'fill:var(--surface-000);stroke:var(--border-strong);stroke-dasharray:5 4');
      A.txt(x, y - 8, nome, dentro ? 't-b' : 't');
      A.txt(x, y + 16, pred, 't-m');
    }
    cartuccia(560, 150, 'casa smart', 'Sera, Buio, Luce', true);
    A.path('M398 150 H480', 'lin ok');
    A.txt(560, 208, 'inserita', 't-b');
    cartuccia(110, 70, 'famiglia', 'Genitore, Nonno');
    cartuccia(110, 230, 'guasti dello scooter', 'NonParte, Batteria, Candela');
    A.txt(110, 128, 'in attesa', 't-m'); A.txt(110, 288, 'in attesa', 't-m');
    A.icona('repeat', 560, 60, { s: 34 });
    A.txt(560, 98, 'si possono scambiare', 't-m');
  });

  /* ===================== 8.5 · com’è fatto un sistema esperto ===================== */
  costruisci('s-esperto', function (svg, A) {
    frecce(svg, 'se');
    function parte(x, y, ic, nome, sotto, cls) {
      A.box(x - 86, y - 44, 172, 88, 'nodo').setAttribute('style', cls || BIANCO);
      A.icona(ic, x, y - 12, { s: 30 });
      A.txt(x, y + 22, nome, 't');
      if (sotto) A.txt(x, y + 38, sotto, 't-m');
    }
    function doppia(d) { var p = A.path(d, 'lin'); p.setAttribute('marker-end', 'url(#se-n)'); p.setAttribute('marker-start', 'url(#se-n)'); }
    parte(400, 186, 'cog', 'motore inferenziale', 'applica le regole', 'fill:var(--brand-100);stroke:var(--brand-600)');
    parte(400, 56, 'library', 'base di conoscenza', 'le regole del campo');
    parte(620, 186, 'clipboard-list', 'memoria di lavoro', 'i fatti del caso');
    parte(190, 186, 'monitor', 'interfaccia', 'domande e risposte');
    parte(400, 318, 'message-circle-question', 'modulo di spiegazione', '«perché?» · «come?»');
    piccola(svg, 46, 244, 0.6, { maglia: 'var(--accent-500)' }); A.txt(46, 262, 'utente', 't-m');
    doppia('M70 186 H100'); doppia('M280 186 H310'); doppia('M400 104 V138'); doppia('M490 186 H530');
    var s1 = A.path('M400 234 V270', 'lin'); s1.setAttribute('marker-end', 'url(#se-n)');
    var s2 = A.path('M314 318 H190 V234', 'lin'); s2.setAttribute('marker-end', 'url(#se-n)');
  });

  /* ===================== 8.5 · il meccanico dello scooter ===================== */
  var SC = {
    acceso: { q: 'Lo scooter si accende?', perche: 'Tutte le regole partono da qui: R1 e R2 valgono se non si accende, R3, R4 e R5 se si accende.', si: 'parte', no: 'spia' },
    spia: { q: 'La spia della batteria è accesa?', perche: 'Sto verificando R1: SE non si accende E la spia della batteria è accesa ALLORA la batteria è scarica.', si: 'R1', no: 'R2' },
    parte: { q: 'Parte?', perche: 'Sto verificando R5: SE si accende E parte ALLORA nessun guasto.', si: 'R5', no: 'benzina' },
    benzina: { q: 'C’è benzina?', perche: 'Sto verificando R4: SE si accende, non parte E c’è benzina ALLORA controlla la candela.', si: 'R4', no: 'R3' }
  };
  var DIAG = {
    R1: ['Batteria scarica: ricaricala.', 'R1: SE non si accende E la spia della batteria è accesa ALLORA batteria scarica'],
    R2: ['Fusibile bruciato: fallo controllare.', 'R2: SE non si accende E la spia della batteria è spenta ALLORA fusibile bruciato'],
    R3: ['Fai il pieno.', 'R3: SE si accende, non parte E non c’è benzina ALLORA fai il pieno'],
    R4: ['Controlla la candela.', 'R4: SE si accende, non parte E c’è benzina ALLORA controlla la candela'],
    R5: ['Nessun guasto: buon viaggio!', 'R5: SE si accende E parte ALLORA nessun guasto']
  };
  W.registra('scooter', function (el) {
    var b = W.base(el, 'Prova tu · il meccanico dello scooter');
    var dom = W.h('blockquote', { 'class': 'carta-frase' });
    var tasti = W.h('div', { 'class': 'wid-gruppo' });
    var bSi = W.bottone('Sì', function () { avanti('si'); }), bNo = W.bottone('No', function () { avanti('no'); });
    var bPerche = W.bottone('perché?', function () { spiega(); }), bCome = W.bottone('come?', function () { spiega(); }), bDa = W.bottone('Ricomincia', function () { via(); });
    [bSi, bNo, bPerche, bCome, bDa].forEach(function (t) { tasti.appendChild(t); });
    var memoria = W.h('div', { 'class': 'stato' });
    b.ctrl.appendChild(dom); b.ctrl.appendChild(tasti); b.ctrl.appendChild(W.h('div', { 'class': 'wid-badge', testo: 'MEMORIA DI LAVORO' })); b.ctrl.appendChild(memoria);
    b.chiudi();
    var nodo, fatti;
    function via() { nodo = 'acceso'; fatti = []; mostra(); }
    function mostra() {
      var fine = !SC[nodo];
      dom.textContent = fine ? DIAG[nodo][0] : SC[nodo].q;
      bSi.hidden = bNo.hidden = bPerche.hidden = fine; bCome.hidden = !fine;
      memoria.textContent = fatti.length ? fatti.join(' · ') : '(ancora nessun fatto)';
      b.dica(fine ? 'Diagnosi trovata. Premi «come?» per vedere la regola usata.' : 'Rispondi sì o no. Premi «perché?» per sapere perché il sistema lo chiede.', fine ? 'ok' : '');
    }
    function avanti(r) { fatti.push(SC[nodo].q.replace('?', '') + ': ' + (r === 'si' ? 'sì' : 'no')); nodo = SC[nodo][r]; mostra(); }
    function spiega() {
      if (SC[nodo]) b.dica('Perché? ' + SC[nodo].perche);
      else b.dica('Come? Fatti: ' + fatti.join('; ') + '. È scattata la regola ' + DIAG[nodo][1] + '.', 'ok');
    }
    via();
  });

  /* ===================== 8.6 · cercare le chiavi ===================== */
  costruisci('s-chiavi', function (svg, A) {
    var STANZE = [['cucina', ['tavolo', 'cassetto']], ['camera', ['letto', 'armadio']], ['soggiorno', ['divano', 'tv']]];
    function albero(cx, ordine, titolo, did) {
      A.txt(cx, 22, titolo, 't-b');
      var nodi = [['casa', cx, 60]];
      STANZE.forEach(function (s, i) {
        var x = cx + (i - 1) * 112; nodi.push([s[0], x, 150]);
        s[1].forEach(function (m, j) { nodi.push([m, x + (j ? 26 : -26), 240]); });
      });
      // rami
      STANZE.forEach(function (s, i) {
        var x = cx + (i - 1) * 112; A.path('M' + cx + ' 72 L' + x + ' 136', 'lin');
        [-26, 26].forEach(function (d) { A.path('M' + x + ' 162 L' + (x + d) + ' 226', 'lin'); });
      });
      nodi.forEach(function (n, k) {
        S(svg, 'circle', { cx: n[1], cy: n[2], r: 12, fill: 'var(--brand-100)', stroke: 'var(--brand-600)', 'stroke-width': 1.5 });
        A.txt(n[1], n[2] + 4, String(ordine[k]), 't-b').style.fontSize = '12px';
        A.txt(n[1], n[2] + (k > 3 && STANZE.length ? 30 : 30), n[0], 't-m').style.fontSize = n[2] === 240 ? '11px' : '13px';
      });
      A.txt(cx, 296, did, 't-a');
    }
    // ordine di visita dei nodi elencati: casa, cucina, tavolo, cassetto, camera, letto, armadio, soggiorno, divano, tv
    albero(180, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 'in profondità', 'smonto una stanza alla volta');
    albero(540, [1, 2, 5, 6, 3, 7, 8, 4, 9, 10], 'in ampiezza', 'prima un’occhiata a tutte le stanze, poi i cassetti');
    A.path('M360 20 V290', 'lin').style.strokeDasharray = '4 4';
  });

  /* ===================== 8.6 · l’albero del tris ===================== */
  function vince(c, g) { var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; return L.some(function (l) { return l.every(function (i) { return c[i] === g; }); }); }
  function minimax(c, turno) {
    if (vince(c, 'X')) return 1; if (vince(c, 'O')) return -1;
    var lib = c.map(function (v, i) { return v ? -1 : i; }).filter(function (i) { return i >= 0; });
    if (!lib.length) return 0;
    var vals = lib.map(function (i) { var d = c.slice(); d[i] = turno; return minimax(d, turno === 'X' ? 'O' : 'X'); });
    return turno === 'X' ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
  }
  function griglia(A, x, y, s, c, o, nuova) {
    var g = A.g(o);
    A.box(x, y, s, s, 'nodo', {}, g).setAttribute('style', 'fill:var(--surface-000);stroke:var(--border)');
    for (var k = 1; k < 3; k++) {
      A.path('M' + (x + k * s / 3) + ' ' + (y + 3) + ' V' + (y + s - 3) + ' M' + (x + 3) + ' ' + (y + k * s / 3) + ' H' + (x + s - 3), 'lin', {}, null, g).style.strokeWidth = 1.2;
    }
    c.forEach(function (v, i) {
      if (!v) return;
      var cx = x + (i % 3 + .5) * s / 3, cy = y + (Math.floor(i / 3) + .5) * s / 3, r = s / 10;
      var col = i === nuova ? (v === 'X' ? 'var(--accent-500)' : 'var(--errore-ink)') : 'var(--ink)';
      if (v === 'X') S(g, 'path', { d: 'M' + (cx - r) + ' ' + (cy - r) + ' L' + (cx + r) + ' ' + (cy + r) + ' M' + (cx + r) + ' ' + (cy - r) + ' L' + (cx - r) + ' ' + (cy + r), stroke: col, 'stroke-width': Math.max(1.6, s / 26), 'stroke-linecap': 'round' });
      else S(g, 'circle', { cx: cx, cy: cy, r: r, fill: 'none', stroke: col, 'stroke-width': Math.max(1.6, s / 26) });
    });
    return g;
  }
  costruisci('f-tris', function (svg, A) {
    var R = ['X', 'X', '', 'O', 'O', '', 'X', '', ''];
    var lib = R.map(function (v, i) { return v ? -1 : i; }).filter(function (i) { return i >= 0; });
    griglia(A, 330, 6, 60, R);
    var X1 = [135, 285, 435, 585], conto = 1 + lib.length;
    var val1 = [];
    lib.forEach(function (m, k) {
      var c = R.slice(); c[m] = 'X';
      var x = X1[k];
      A.path('M360 66 L' + x + ' 104', 'lin', { p: 1 });
      griglia(A, x - 24, 104, 48, c, { p: 1 }, m);
      var v;
      if (vince(c, 'X')) { v = 1; A.txt(x, 172, 'vince subito', 't-b', { p: 2 }); }
      else {
        var lib2 = c.map(function (q, i) { return q ? -1 : i; }).filter(function (i) { return i >= 0; });
        var vs = [];
        lib2.forEach(function (m2, j) {
          var d = c.slice(); d[m2] = 'O'; conto++;
          var x2 = x + (j - (lib2.length - 1) / 2) * 44;
          A.path('M' + x + ' 152 L' + x2 + ' 196', 'lin', { p: 2 });
          griglia(A, x2 - 18, 196, 36, d, { p: 2 }, m2);
          var w = minimax(d, 'X'); vs.push(w);
          A.txt(x2, 250, (w > 0 ? '+' : '') + w, w > 0 ? 't-b' : (w < 0 ? 't-e' : 't'), { p: 3 });
        });
        v = Math.min.apply(null, vs);
      }
      val1.push(v);
      var t = A.txt(x + 34, 132, (v > 0 ? '+' : '') + v, v > 0 ? 't-b' : (v < 0 ? 't-e' : 't'), { p: 3 }, 'start'); t.style.fontSize = '16px';
    });
    var best = val1.indexOf(Math.max.apply(null, val1));
    luceBox(A, X1[best] - 30, 98, 60, 60, 'ok', { p: 3 });
    A.txt(670, 24, 'posizioni esplorate', 't-m', {}, 'end');
    [[1, { f: 0 }], [1 + lib.length, { p: 1, f: 1 }], [conto, { p: 2 }]].forEach(function (c) { var t = A.txt(670, 46, String(c[0]), 't-b', c[1], 'end'); t.style.fontSize = '20px'; });
    pillola(A, 196, 300, 'tris: al massimo 255.168 partite possibili', 'ok', { p: 4 }, 316);
    pillola(A, 528, 300, 'scacchi: più partite che atomi nell’universo', 'no', { p: 4 }, 316);
  });

  /* ===================== 8.7 · due filtri antispam ===================== */
  costruisci('f-antispam', function (svg, A) {
    A.box(14, 14, 250, 300, 'fondo'); A.txt(28, 38, 'FILTRO A REGOLE', 't-eti', {}, 'start');
    A.box(456, 14, 250, 300, 'fondo'); A.txt(470, 38, 'FILTRO CHE HA IMPARATO', 't-eti', {}, 'start');
    var reg = [['SE il testo contiene', '«hai vinto» ALLORA spam'], ['SE il mittente è sconosciuto', 'E c’è un link ALLORA spam']];
    reg.forEach(function (r, i) { A.box(26, 56 + i * 76, 226, 62, 'nodo').setAttribute('style', BIANCO); A.txt(38, 80 + i * 76, r[0], 't-n', {}, 'start').style.fontSize = '13px'; A.txt(38, 100 + i * 76, r[1], 't-n', {}, 'start').style.fontSize = '13px'; });
    // la rete: tre colonne di nodi
    var C = [[500, [80, 130, 180]], [580, [70, 115, 160, 205]], [660, [130]]];
    for (var a = 0; a < C.length - 1; a++) C[a][1].forEach(function (y1) { C[a + 1][1].forEach(function (y2) { A.path('M' + C[a][0] + ' ' + y1 + ' L' + C[a + 1][0] + ' ' + y2, 'lin').style.strokeWidth = 1; }); });
    C.forEach(function (c) { c[1].forEach(function (y) { S(svg, 'circle', { cx: c[0], cy: y, r: 9, fill: 'var(--brand-100)', stroke: 'var(--brand-600)', 'stroke-width': 2 }); }); });
    // la pila di esempi
    [0, 1, 2].forEach(function (k) { A.box(486 + k * 6, 236 - k * 6, 110, 56, 'nodo').setAttribute('style', BIANCO); });
    A.icona('mails', 553, 262, { s: 26 }); A.txt(553, 306, 'mille esempi', 't-m');
    A.txt(658, 262, 'spam /', 't-m'); A.txt(658, 278, 'non spam', 't-m');
    // la busta al centro e l’email del passo
    A.icona('mail', 360, 64, { s: 54 });
    function email(t, o) { var g = A.g(o); A.box(280, 104, 160, 48, 'nodo', {}, g).setAttribute('style', BIANCO); righe(A, 360, 124, t, 20, 't-n', {}, 'middle', 18).forEach(function (e) { e.style.fontSize = '13px'; g.appendChild(e); }); }
    A.txt(360, 124, 'email in arrivo', 't-m', { f: 0 });
    email('«Hai vinto un iPhone! Clicca qui»', { p: 1, f: 1 });
    email('«H4i v1nt0 un iPh0ne!!»', { p: 2 });
    // passo 1: tutti e due rossi
    luceBox(A, 14, 14, 250, 300, 'no', { p: 1, f: 1 }); luceBox(A, 456, 14, 250, 300, 'no', { p: 1, f: 1 });
    pillola(A, 139, 278, 'spam', 'no', { p: 1, f: 1 }, 80); pillola(A, 581, 330, 'spam', 'no', { p: 1, f: 1 }, 80);
    // passo 2: la regola non scatta, il modello sì
    pillola(A, 139, 278, 'non spam', 'att', { p: 2, f: 2 }, 100); luceBox(A, 456, 14, 250, 300, 'no', { p: 2, f: 2 }); pillola(A, 581, 330, 'spam', 'no', { p: 2, f: 2 }, 80);
    // passo 3: perché?
    luceBox(A, 26, 56, 226, 62, 'att', { p: 3 });
    pillola(A, 139, 278, 'perché? questa regola', 'att', { p: 3 }, 200);
    [[540, 92, '0,8'], [540, 150, '−1,2'], [620, 120, '2,3'], [620, 175, '0,4']].forEach(function (n) { A.txt(n[0], n[1], n[2], 't-s', { p: 3 }); });
    pillola(A, 581, 330, 'perché? 0,97 spam', 'att', { p: 3 }, 180);
  });

  /* ===================== 8.7 · scatola trasparente e scatola nera ===================== */
  costruisci('s-scatole', function (svg, A) {
    frecce(svg, 'sb');
    pillola(A, 360, 26, '«Concedo il prestito a Mario?»', 'att', {}, 280);
    [['M300 40 L180 80'], ['M420 40 L540 80']].forEach(function (d) { A.path(d[0], 'lin').setAttribute('marker-end', 'url(#sb-n)'); });
    var v = A.box(30, 84, 300, 150, 'nodo'); v.setAttribute('style', 'fill:var(--brand-100);fill-opacity:.4;stroke:var(--brand-600);stroke-width:2');
    A.txt(46, 106, 'SCATOLA TRASPARENTE', 't-eti', {}, 'start');
    ['SE reddito alto ALLORA prestito concesso', 'SE reddito sotto la soglia E altri debiti', 'SE garante ALLORA prestito concesso'].forEach(function (r, i) {
      var b = A.box(44, 116 + i * 36, 272, 28, 'nodo'); b.setAttribute('style', i === 1 ? 'fill:var(--accent-100);stroke:var(--accent-500);stroke-width:2' : BIANCO);
      A.txt(54, 135 + i * 36, i === 1 ? 'SE reddito sotto la soglia E altri debiti → no' : r, 't-n', {}, 'start').style.fontSize = '12px';
    });
    var n = A.box(390, 84, 300, 150, 'nodo'); n.setAttribute('style', 'fill:var(--ink);stroke:var(--ink)');
    var q = A.txt(540, 172, '?', 't'); q.style.fill = '#fff'; q.style.fontSize = '48px';
    A.txt(406, 106, 'SCATOLA NERA', 't-eti', {}, 'start').style.fill = '#cbd5e1';
    A.path('M180 234 V258', 'lin').setAttribute('marker-end', 'url(#sb-n)'); A.path('M540 234 V258', 'lin').setAttribute('marker-end', 'url(#sb-n)');
    pillola(A, 180, 276, 'no, per questa regola', 'att', {}, 200);
    pillola(A, 540, 276, 'no (91%)', 'no', {}, 110);
  });

  /* ===================== 8.7 · il collo di bottiglia della conoscenza ===================== */
  costruisci('s-imbuto', function (svg, A) {
    S(svg, 'path', { d: 'M120 60 H600 L400 190 V250 H320 V190 Z', fill: 'var(--surface-200)', stroke: 'var(--border-strong)', 'stroke-width': 2 });
    var nuv = A.box(150, 14, 420, 70, 'nodo'); nuv.setAttribute('rx', 35); nuv.setAttribute('style', 'fill:var(--brand-100);stroke:var(--brand-600)');
    [['book-open', 220, 'libri'], ['folder-open', 300, 'casi'], ['star', 380, 'esperienza'], ['lightbulb', 460, 'intuizioni']].forEach(function (i) {
      A.icona(i[0], i[1], 40, { s: 26 }); A.txt(i[1], 72, i[2], 't-m');
    });
    A.txt(360, 112, 'la conoscenza di un medico esperto', 't');
    piccola(svg, 360, 244, 0.42, { maglia: 'var(--accent-500)' });
    A.txt(470, 220, 'l’ingegnere della conoscenza', 't-a', {}, 'start');
    [276, 296].forEach(function (y, i) { S(svg, 'circle', { cx: 360, cy: y, r: 5 - i, fill: 'var(--brand-600)' }); });
    pillola(A, 360, 314, '3 regole al giorno', 'ok', {}, 160);
  });

})();
