/* Modulo Machine learning — aiuti comuni a tutte le scene e ai widget (montato in testa a ogni assets/capitolo-NN.js da monta_js.py) */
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

  /* In Presenta in aula un widget deve stare tutto nel palco: parte da uno zoom di 1,5 (si legge da lontano)
     e scende finché tutto sta nello spazio; si ricalcola quando il contenuto cambia (come nel modulo CSS). */
  var registraOrig = W.registra;
  W.registra = function (nome, fn) { registraOrig(nome, function (el) { fn(el); adattaAula(el); }); };
  function adattaAula(el) {
    var fig = el.closest && el.closest('.pl-figura'); if (!fig) return;
    var t = 0;
    function fit() {
      var z = 1.5;
      for (var k = 0; k < 8; k++) {
        el.style.zoom = z.toFixed(3);
        var sh = fig.scrollHeight, ch = fig.clientHeight;
        if (sh <= ch + 1 || ch < 100) break;
        z = Math.max(0.4, z * (ch / sh) * 0.99);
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
    intest.forEach(function (t, c) { var tt = A.txt(X[c] + larg[c] / 2, y + h / 2 + 5, t, 't', {}, 'middle', g); tt.style.fontFamily = 'var(--font-mono)'; });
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

/* Pinguini di Palmer (palmerpenguins): i 342 con le misure. [specie 0=Adelia 1=antartico 2=papua, lunghezza becco, altezza becco, pinna, massa, isola 0=Biscoe 1=Dream 2=Torgersen] */
  var PING = [
    [0,39.1,18.7,181,3750,2],  [0,39.5,17.4,186,3800,2],  [0,40.3,18.0,195,3250,2],  [0,36.7,19.3,193,3450,2],  [0,39.3,20.6,190,3650,2],  [0,38.9,17.8,181,3625,2],
    [0,39.2,19.6,195,4675,2],  [0,34.1,18.1,193,3475,2],  [0,42.0,20.2,190,4250,2],  [0,37.8,17.1,186,3300,2],  [0,37.8,17.3,180,3700,2],  [0,41.1,17.6,182,3200,2],
    [0,38.6,21.2,191,3800,2],  [0,34.6,21.1,198,4400,2],  [0,36.6,17.8,185,3700,2],  [0,38.7,19.0,195,3450,2],  [0,42.5,20.7,197,4500,2],  [0,34.4,18.4,184,3325,2],
    [0,46.0,21.5,194,4200,2],  [0,37.8,18.3,174,3400,0],  [0,37.7,18.7,180,3600,0],  [0,35.9,19.2,189,3800,0],  [0,38.2,18.1,185,3950,0],  [0,38.8,17.2,180,3800,0],
    [0,35.3,18.9,187,3800,0],  [0,40.6,18.6,183,3550,0],  [0,40.5,17.9,187,3200,0],  [0,37.9,18.6,172,3150,0],  [0,40.5,18.9,180,3950,0],  [0,39.5,16.7,178,3250,1],
    [0,37.2,18.1,178,3900,1],  [0,39.5,17.8,188,3300,1],  [0,40.9,18.9,184,3900,1],  [0,36.4,17.0,195,3325,1],  [0,39.2,21.1,196,4150,1],  [0,38.8,20.0,190,3950,1],
    [0,42.2,18.5,180,3550,1],  [0,37.6,19.3,181,3300,1],  [0,39.8,19.1,184,4650,1],  [0,36.5,18.0,182,3150,1],  [0,40.8,18.4,195,3900,1],  [0,36.0,18.5,186,3100,1],
    [0,44.1,19.7,196,4400,1],  [0,37.0,16.9,185,3000,1],  [0,39.6,18.8,190,4600,1],  [0,41.1,19.0,182,3425,1],  [0,37.5,18.9,179,2975,1],  [0,36.0,17.9,190,3450,1],
    [0,42.3,21.2,191,4150,1],  [0,39.6,17.7,186,3500,0],  [0,40.1,18.9,188,4300,0],  [0,35.0,17.9,190,3450,0],  [0,42.0,19.5,200,4050,0],  [0,34.5,18.1,187,2900,0],
    [0,41.4,18.6,191,3700,0],  [0,39.0,17.5,186,3550,0],  [0,40.6,18.8,193,3800,0],  [0,36.5,16.6,181,2850,0],  [0,37.6,19.1,194,3750,0],  [0,35.7,16.9,185,3150,0],
    [0,41.3,21.1,195,4400,0],  [0,37.6,17.0,185,3600,0],  [0,41.1,18.2,192,4050,0],  [0,36.4,17.1,184,2850,0],  [0,41.6,18.0,192,3950,0],  [0,35.5,16.2,195,3350,0],
    [0,41.1,19.1,188,4100,0],  [0,35.9,16.6,190,3050,2],  [0,41.8,19.4,198,4450,2],  [0,33.5,19.0,190,3600,2],  [0,39.7,18.4,190,3900,2],  [0,39.6,17.2,196,3550,2],
    [0,45.8,18.9,197,4150,2],  [0,35.5,17.5,190,3700,2],  [0,42.8,18.5,195,4250,2],  [0,40.9,16.8,191,3700,2],  [0,37.2,19.4,184,3900,2],  [0,36.2,16.1,187,3550,2],
    [0,42.1,19.1,195,4000,2],  [0,34.6,17.2,189,3200,2],  [0,42.9,17.6,196,4700,2],  [0,36.7,18.8,187,3800,2],  [0,35.1,19.4,193,4200,2],  [0,37.3,17.8,191,3350,1],
    [0,41.3,20.3,194,3550,1],  [0,36.3,19.5,190,3800,1],  [0,36.9,18.6,189,3500,1],  [0,38.3,19.2,189,3950,1],  [0,38.9,18.8,190,3600,1],  [0,35.7,18.0,202,3550,1],
    [0,41.1,18.1,205,4300,1],  [0,34.0,17.1,185,3400,1],  [0,39.6,18.1,186,4450,1],  [0,36.2,17.3,187,3300,1],  [0,40.8,18.9,208,4300,1],  [0,38.1,18.6,190,3700,1],
    [0,40.3,18.5,196,4350,1],  [0,33.1,16.1,178,2900,1],  [0,43.2,18.5,192,4100,1],  [0,35.0,17.9,192,3725,0],  [0,41.0,20.0,203,4725,0],  [0,37.7,16.0,183,3075,0],
    [0,37.8,20.0,190,4250,0],  [0,37.9,18.6,193,2925,0],  [0,39.7,18.9,184,3550,0],  [0,38.6,17.2,199,3750,0],  [0,38.2,20.0,190,3900,0],  [0,38.1,17.0,181,3175,0],
    [0,43.2,19.0,197,4775,0],  [0,38.1,16.5,198,3825,0],  [0,45.6,20.3,191,4600,0],  [0,39.7,17.7,193,3200,0],  [0,42.2,19.5,197,4275,0],  [0,39.6,20.7,191,3900,0],
    [0,42.7,18.3,196,4075,0],  [0,38.6,17.0,188,2900,2],  [0,37.3,20.5,199,3775,2],  [0,35.7,17.0,189,3350,2],  [0,41.1,18.6,189,3325,2],  [0,36.2,17.2,187,3150,2],
    [0,37.7,19.8,198,3500,2],  [0,40.2,17.0,176,3450,2],  [0,41.4,18.5,202,3875,2],  [0,35.2,15.9,186,3050,2],  [0,40.6,19.0,199,4000,2],  [0,38.8,17.6,191,3275,2],
    [0,41.5,18.3,195,4300,2],  [0,39.0,17.1,191,3050,2],  [0,44.1,18.0,210,4000,2],  [0,38.5,17.9,190,3325,2],  [0,43.1,19.2,197,3500,2],  [0,36.8,18.5,193,3500,1],
    [0,37.5,18.5,199,4475,1],  [0,38.1,17.6,187,3425,1],  [0,41.1,17.5,190,3900,1],  [0,35.6,17.5,191,3175,1],  [0,40.2,20.1,200,3975,1],  [0,37.0,16.5,185,3400,1],
    [0,39.7,17.9,193,4250,1],  [0,40.2,17.1,193,3400,1],  [0,40.6,17.2,187,3475,1],  [0,32.1,15.5,188,3050,1],  [0,40.7,17.0,190,3725,1],  [0,37.3,16.8,192,3000,1],
    [0,39.0,18.7,185,3650,1],  [0,39.2,18.6,190,4250,1],  [0,36.6,18.4,184,3475,1],  [0,36.0,17.8,195,3450,1],  [0,37.8,18.1,193,3750,1],  [0,36.0,17.1,187,3700,1],
    [0,41.5,18.5,201,4000,1],  [2,46.1,13.2,211,4500,0],  [2,50.0,16.3,230,5700,0],  [2,48.7,14.1,210,4450,0],  [2,50.0,15.2,218,5700,0],  [2,47.6,14.5,215,5400,0],
    [2,46.5,13.5,210,4550,0],  [2,45.4,14.6,211,4800,0],  [2,46.7,15.3,219,5200,0],  [2,43.3,13.4,209,4400,0],  [2,46.8,15.4,215,5150,0],  [2,40.9,13.7,214,4650,0],
    [2,49.0,16.1,216,5550,0],  [2,45.5,13.7,214,4650,0],  [2,48.4,14.6,213,5850,0],  [2,45.8,14.6,210,4200,0],  [2,49.3,15.7,217,5850,0],  [2,42.0,13.5,210,4150,0],
    [2,49.2,15.2,221,6300,0],  [2,46.2,14.5,209,4800,0],  [2,48.7,15.1,222,5350,0],  [2,50.2,14.3,218,5700,0],  [2,45.1,14.5,215,5000,0],  [2,46.5,14.5,213,4400,0],
    [2,46.3,15.8,215,5050,0],  [2,42.9,13.1,215,5000,0],  [2,46.1,15.1,215,5100,0],  [2,44.5,14.3,216,4100,0],  [2,47.8,15.0,215,5650,0],  [2,48.2,14.3,210,4600,0],
    [2,50.0,15.3,220,5550,0],  [2,47.3,15.3,222,5250,0],  [2,42.8,14.2,209,4700,0],  [2,45.1,14.5,207,5050,0],  [2,59.6,17.0,230,6050,0],  [2,49.1,14.8,220,5150,0],
    [2,48.4,16.3,220,5400,0],  [2,42.6,13.7,213,4950,0],  [2,44.4,17.3,219,5250,0],  [2,44.0,13.6,208,4350,0],  [2,48.7,15.7,208,5350,0],  [2,42.7,13.7,208,3950,0],
    [2,49.6,16.0,225,5700,0],  [2,45.3,13.7,210,4300,0],  [2,49.6,15.0,216,4750,0],  [2,50.5,15.9,222,5550,0],  [2,43.6,13.9,217,4900,0],  [2,45.5,13.9,210,4200,0],
    [2,50.5,15.9,225,5400,0],  [2,44.9,13.3,213,5100,0],  [2,45.2,15.8,215,5300,0],  [2,46.6,14.2,210,4850,0],  [2,48.5,14.1,220,5300,0],  [2,45.1,14.4,210,4400,0],
    [2,50.1,15.0,225,5000,0],  [2,46.5,14.4,217,4900,0],  [2,45.0,15.4,220,5050,0],  [2,43.8,13.9,208,4300,0],  [2,45.5,15.0,220,5000,0],  [2,43.2,14.5,208,4450,0],
    [2,50.4,15.3,224,5550,0],  [2,45.3,13.8,208,4200,0],  [2,46.2,14.9,221,5300,0],  [2,45.7,13.9,214,4400,0],  [2,54.3,15.7,231,5650,0],  [2,45.8,14.2,219,4700,0],
    [2,49.8,16.8,230,5700,0],  [2,46.2,14.4,214,4650,0],  [2,49.5,16.2,229,5800,0],  [2,43.5,14.2,220,4700,0],  [2,50.7,15.0,223,5550,0],  [2,47.7,15.0,216,4750,0],
    [2,46.4,15.6,221,5000,0],  [2,48.2,15.6,221,5100,0],  [2,46.5,14.8,217,5200,0],  [2,46.4,15.0,216,4700,0],  [2,48.6,16.0,230,5800,0],  [2,47.5,14.2,209,4600,0],
    [2,51.1,16.3,220,6000,0],  [2,45.2,13.8,215,4750,0],  [2,45.2,16.4,223,5950,0],  [2,49.1,14.5,212,4625,0],  [2,52.5,15.6,221,5450,0],  [2,47.4,14.6,212,4725,0],
    [2,50.0,15.9,224,5350,0],  [2,44.9,13.8,212,4750,0],  [2,50.8,17.3,228,5600,0],  [2,43.4,14.4,218,4600,0],  [2,51.3,14.2,218,5300,0],  [2,47.5,14.0,212,4875,0],
    [2,52.1,17.0,230,5550,0],  [2,47.5,15.0,218,4950,0],  [2,52.2,17.1,228,5400,0],  [2,45.5,14.5,212,4750,0],  [2,49.5,16.1,224,5650,0],  [2,44.5,14.7,214,4850,0],
    [2,50.8,15.7,226,5200,0],  [2,49.4,15.8,216,4925,0],  [2,46.9,14.6,222,4875,0],  [2,48.4,14.4,203,4625,0],  [2,51.1,16.5,225,5250,0],  [2,48.5,15.0,219,4850,0],
    [2,55.9,17.0,228,5600,0],  [2,47.2,15.5,215,4975,0],  [2,49.1,15.0,228,5500,0],  [2,47.3,13.8,216,4725,0],  [2,46.8,16.1,215,5500,0],  [2,41.7,14.7,210,4700,0],
    [2,53.4,15.8,219,5500,0],  [2,43.3,14.0,208,4575,0],  [2,48.1,15.1,209,5500,0],  [2,50.5,15.2,216,5000,0],  [2,49.8,15.9,229,5950,0],  [2,43.5,15.2,213,4650,0],
    [2,51.5,16.3,230,5500,0],  [2,46.2,14.1,217,4375,0],  [2,55.1,16.0,230,5850,0],  [2,44.5,15.7,217,4875,0],  [2,48.8,16.2,222,6000,0],  [2,47.2,13.7,214,4925,0],
    [2,46.8,14.3,215,4850,0],  [2,50.4,15.7,222,5750,0],  [2,45.2,14.8,212,5200,0],  [2,49.9,16.1,213,5400,0],  [1,46.5,17.9,192,3500,1],  [1,50.0,19.5,196,3900,1],
    [1,51.3,19.2,193,3650,1],  [1,45.4,18.7,188,3525,1],  [1,52.7,19.8,197,3725,1],  [1,45.2,17.8,198,3950,1],  [1,46.1,18.2,178,3250,1],  [1,51.3,18.2,197,3750,1],
    [1,46.0,18.9,195,4150,1],  [1,51.3,19.9,198,3700,1],  [1,46.6,17.8,193,3800,1],  [1,51.7,20.3,194,3775,1],  [1,47.0,17.3,185,3700,1],  [1,52.0,18.1,201,4050,1],
    [1,45.9,17.1,190,3575,1],  [1,50.5,19.6,201,4050,1],  [1,50.3,20.0,197,3300,1],  [1,58.0,17.8,181,3700,1],  [1,46.4,18.6,190,3450,1],  [1,49.2,18.2,195,4400,1],
    [1,42.4,17.3,181,3600,1],  [1,48.5,17.5,191,3400,1],  [1,43.2,16.6,187,2900,1],  [1,50.6,19.4,193,3800,1],  [1,46.7,17.9,195,3300,1],  [1,52.0,19.0,197,4150,1],
    [1,50.5,18.4,200,3400,1],  [1,49.5,19.0,200,3800,1],  [1,46.4,17.8,191,3700,1],  [1,52.8,20.0,205,4550,1],  [1,40.9,16.6,187,3200,1],  [1,54.2,20.8,201,4300,1],
    [1,42.5,16.7,187,3350,1],  [1,51.0,18.8,203,4100,1],  [1,49.7,18.6,195,3600,1],  [1,47.5,16.8,199,3900,1],  [1,47.6,18.3,195,3850,1],  [1,52.0,20.7,210,4800,1],
    [1,46.9,16.6,192,2700,1],  [1,53.5,19.9,205,4500,1],  [1,49.0,19.5,210,3950,1],  [1,46.2,17.5,187,3650,1],  [1,50.9,19.1,196,3550,1],  [1,45.5,17.0,196,3500,1],
    [1,50.9,17.9,196,3675,1],  [1,50.8,18.5,201,4450,1],  [1,50.1,17.9,190,3400,1],  [1,49.0,19.6,212,4300,1],  [1,51.5,18.7,187,3250,1],  [1,49.8,17.3,198,3675,1],
    [1,48.1,16.4,199,3325,1],  [1,51.4,19.0,201,3950,1],  [1,45.7,17.3,193,3600,1],  [1,50.7,19.7,203,4050,1],  [1,42.5,17.3,187,3350,1],  [1,52.2,18.8,197,3450,1],
    [1,45.2,16.6,191,3250,1],  [1,49.3,19.9,203,4050,1],  [1,50.2,18.8,202,3800,1],  [1,45.6,19.4,194,3525,1],  [1,51.9,19.5,206,3950,1],  [1,46.8,16.5,189,3650,1],
    [1,45.7,17.0,195,3650,1],  [1,55.8,19.8,207,4000,1],  [1,43.5,18.1,202,3400,1],  [1,49.6,18.2,193,3775,1],  [1,50.8,19.0,210,4100,1],  [1,50.2,18.7,198,3775,1]
  ];

/* Capitolo 2 · I dati — quattro animazioni a passi (cifra a 8 × 8, il becco dei pinguini, la persona alta 17 metri, scaling),
   dieci schemi (anatomia di un dataset, sei problemi dei dati, quartetto di Anscombe, box plot, one-hot) e due widget (media e mediana, correlazione).
   I 342 pinguini con le misure sono in js_cap02_dati.js (PING). */

  var BLU = '#5b7fd6';                       // terzo colore (la palette del sito ne ha due: verde acqua e ambra)
  var COL = [AMBRA, BLU, VERDE];             // Adelia, antartico, papua
  var SPECIE = ['Adelia', 'antartico', 'papua'];

  /* Un pinguino in piedi (disegno geometrico), con i piedi in (x, y). */
  function pinguino(par, x, y, o, s) {
    var g = S(par, 'g', Object.assign({ transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')' }, K.pa(o)));
    S(g, 'ellipse', { cx: 0, cy: -30, rx: 20, ry: 30, fill: 'var(--ink)' });
    S(g, 'ellipse', { cx: 0, cy: -24, rx: 13, ry: 22, fill: '#fff' });
    S(g, 'circle', { cx: 0, cy: -58, r: 13, fill: 'var(--ink)' });
    S(g, 'circle', { cx: 4, cy: -61, r: 2.2, fill: '#fff' });
    S(g, 'path', { d: 'M9 -58 L18 -55 L9 -52 Z', fill: AMBRA });
    S(g, 'path', { d: 'M-12 0 h10 M2 0 h10', stroke: AMBRA, 'stroke-width': 5, 'stroke-linecap': 'round' });
    return g;
  }
  /* Assi cartesiani con le tacche: X = [x0, x1], Y = [y0, y1] in pixel (y0 in basso); tx, ty = [[valore, pixel]…] */
  function assi(A, X, Y, tx, ty, nomeX, nomeY) {
    A.path('M' + X[0] + ' ' + Y[0] + ' V' + Y[1] + ' M' + X[0] + ' ' + Y[0] + ' H' + X[1], 'lin').style.stroke = 'var(--ink-muted)';
    tx.forEach(function (t) { A.path('M' + t[1] + ' ' + Y[0] + ' v5', 'lin').style.strokeWidth = 1.5; A.txt(t[1], Y[0] + 20, t[0], 't-m'); });
    ty.forEach(function (t) { A.path('M' + X[0] + ' ' + t[1] + ' h-5', 'lin').style.strokeWidth = 1.5; A.txt(X[0] - 10, t[1] + 4, t[0], 't-m', {}, 'end'); });
    A.txt((X[0] + X[1]) / 2, Y[0] + 40, nomeX, 't');
    var n = A.txt(0, 0, nomeY, 't'); n.setAttribute('transform', 'translate(' + (X[0] - 46) + ',' + (Y[0] + Y[1]) / 2 + ') rotate(-90)');
  }
  function meno(s) { return s.replace('-', '−'); }
  /* Coefficiente di correlazione e retta dei minimi quadrati [pendenza, intercetta] di una lista di coppie [x, y]. */
  function corr(P) {
    var n = P.length, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    P.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; syy += q[1] * q[1]; sxy += q[0] * q[1]; });
    return (n * sxy - sx * sy) / Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  }
  function retta(P) {
    var n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    P.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; sxy += q[0] * q[1]; });
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return [m, (sy - m * sx) / n];
  }
  function lerp(a, b, q) { return a + (b - a) * q; }
  function dolce(q) { return q * q * (3 - 2 * q); }

  /* ===================== 2.2 · un'immagine è una riga di numeri ===================== */
  var TRE = [[0, 0, 7, 15, 15, 9, 0, 0], [0, 2, 13, 5, 3, 14, 6, 0], [0, 0, 0, 0, 4, 15, 3, 0], [0, 0, 0, 9, 15, 7, 0, 0],
             [0, 0, 0, 2, 8, 14, 4, 0], [0, 0, 0, 0, 0, 5, 12, 0], [0, 6, 5, 3, 7, 15, 8, 0], [0, 1, 10, 15, 14, 8, 1, 0]];   // una cifra «3» 8 × 8, valori da 0 (bianco) a 16 (nero)
  var CW = 9.8;   // larghezza di una casella quando le 64 stanno in fila
  costruisci('f-cifra', function (svg, A) {
    // la cornice della tabella (passo 3) sta sotto le caselle
    A.box(14, 156, 640, 116, 'nodo', { p: 3 }).style.fill = 'var(--surface-000)';
    A.box(662, 156, 44, 116, 'nodo evid', { p: 3 });
    // le 64 caselle sono gruppi che il hook sposta tra la griglia e la riga (dati in data-*)
    var k = 0;
    TRE.forEach(function (riga_, r) {
      riga_.forEach(function (v, c) {
        var g = S(svg, 'g', { 'class': 'cella', 'data-k': k, 'data-r': r, 'data-c': c, transform: 'translate(' + (40 + c * 27) + ',' + (72 + r * 27) + ')' });
        S(g, 'rect', { width: 27, height: 27, fill: 'var(--surface-000)', stroke: 'var(--border-strong)', 'stroke-width': 1 });
        S(g, 'rect', { width: 27, height: 27, fill: 'var(--ink)', 'fill-opacity': (v / 16 * .92).toFixed(2) });
        S(g, 'text', Object.assign({ x: 13.5, y: 18, 'text-anchor': 'middle', 'font-size': 13, 'class': 't-mono', fill: v > 8 ? 'var(--surface-000)' : 'var(--ink)' }, K.pa({ p: 1 })), v);
        k++;
      });
    });
    // passi 0 e 1: a destra della griglia
    A.txt(300, 150, '8 × 8 = 64 pixel', 't', { f: 1 }, 'start').style.fontSize = '20px';
    A.txt(300, 178, 'una cifra scritta a mano', 't-m', { f: 1 }, 'start');
    A.txt(300, 198, '(dataset digits di scikit-learn)', 't-m', { f: 1 }, 'start');
    // scala dei grigi (passo 1)
    var sc = A.g({ p: 1, f: 1 });
    [0, 4, 8, 12, 16].forEach(function (v, i) {
      S(sc, 'rect', { x: 300 + i * 34, y: 232, width: 34, height: 22, fill: 'var(--surface-000)', stroke: 'var(--border-strong)' });
      S(sc, 'rect', { x: 300 + i * 34, y: 232, width: 34, height: 22, fill: 'var(--ink)', 'fill-opacity': (v / 16 * .92).toFixed(2) });
      A.txt(317 + i * 34, 274, v, 't-m', {}, 'middle', sc);
    });
    A.txt(300, 296, '0 = bianco · 16 = nero', 't-m', {}, 'start', sc);
    // passo 2: la riga da 64
    A.txt(350, 138, '64 numeri = 64 caratteristiche', 't-b', { p: 2, f: 2 }).style.fontSize = '17px';
    // passo 3: la tabella
    var R = [[3, 0, 3, 4, 0, 6, 7, 2], [7, 1, 3, 2, 2, 1, 6, 7], [0, 0, 8, 6, 7, 1, 4, 3]], r_ = K.rnd(29);
    A.txt(20, 148, 'pixel 1', 't-m', { p: 3 }, 'start');
    A.txt(344, 148, 'X · 64 caratteristiche', 't-b', { p: 3 });
    A.txt(648, 148, 'pixel 64', 't-m', { p: 3 }, 'end');
    A.txt(684, 148, 'y', 't-b', { p: 3 });
    [['3', 0], ['7', 1], ['0', 2], ['4', 3]].forEach(function (e) { A.txt(684, 183 + e[1] * 26 + 6, e[0], e[1] === 0 ? 't-b' : 't', { p: 3, r: 500 }).style.fontSize = '20px'; });
    [1, 2, 3].forEach(function (rr) {
      var g = A.g({ p: 3, r: 200 + rr * 150 });
      for (var j = 0; j < 64; j++) {
        var v = r_() < .35 ? 0 : r_();
        S(g, 'rect', { x: 20 + j * CW, y: 160 + rr * 26, width: CW, height: 24, fill: 'var(--ink)', 'fill-opacity': (v * .9).toFixed(2), stroke: 'var(--border-strong)', 'stroke-width': .5 });
      }
    });
    A.txt(344, 296, 'ogni immagine è un esempio · la cifra che rappresenta è l’etichetta', 't-m', { p: 3, r: 700 });
  });
  window.ANIM_HOOK = window.ANIM_HOOK || {};
  ANIM_HOOK['f-cifra'] = function (el, svg) {
    var ora = 0;
    function dest(i, g) {
      var k = +g.getAttribute('data-k'), r = +g.getAttribute('data-r'), c = +g.getAttribute('data-c');
      if (i <= 1) return { x: 40 + c * 27, y: 72 + r * 27, w: 27, h: 27, fs: 13 };
      if (i === 2) return { x: 20 + k * CW, y: 80, w: CW, h: 30, fs: 6.2 };
      return { x: 20 + k * CW, y: 160, w: CW, h: 24, fs: 6.2 };
    }
    function metti(g, d) {
      g.setAttribute('transform', 'translate(' + d.x.toFixed(1) + ',' + d.y.toFixed(1) + ')');
      var f = g.children; f[0].setAttribute('width', d.w.toFixed(1)); f[0].setAttribute('height', d.h.toFixed(1));
      f[1].setAttribute('width', d.w.toFixed(1)); f[1].setAttribute('height', d.h.toFixed(1));
      f[2].setAttribute('x', (d.w / 2).toFixed(1)); f[2].setAttribute('y', (d.h / 2 + d.fs * .36).toFixed(1)); f[2].setAttribute('font-size', d.fs.toFixed(1));
    }
    return {
      passo: function (i, anim, lista) {
        var da = ora; ora = i;
        var G = [].slice.call(svg.querySelectorAll('g.cella')), A_ = G.map(function (g) { return dest(da, g); }), B_ = G.map(function (g) { return dest(i, g); });
        var scalone = (da === 1 && i === 2) || (da === 2 && i === 1);        // le righe si staccano una alla volta
        function disegna(q) {
          G.forEach(function (g, j) {
            var r = +g.getAttribute('data-r'), d = scalone ? (da < i ? r : 7 - r) * .075 : 0;
            var p = dolce(Math.min(1, Math.max(0, (q - d) / (1 - (scalone ? .525 : 0)))));
            metti(g, { x: lerp(A_[j].x, B_[j].x, p), y: lerp(A_[j].y, B_[j].y, p), w: lerp(A_[j].w, B_[j].w, p), h: lerp(A_[j].h, B_[j].h, p), fs: lerp(A_[j].fs, B_[j].fs, p) });
          });
        }
        if (!anim || da === i) { disegna(1); return; }
        lista.push(W.tween(el, scalone ? 2600 : 1100, disegna, function () { disegna(1); }));
      }
    };
  };

  /* ===================== 2.5 · il becco dei pinguini: un colore cambia tutto ===================== */
  costruisci('f-becco', function (svg, A) {
    function px(x) { return 90 + (x - 31) * 13.0; }
    function py(y) { return 300 - (y - 12.5) * 28; }
    assi(A, [px(31), px(60)], [py(12.5), py(22)], [35, 40, 45, 50, 55, 60].map(function (v) { return [v, px(v)]; }), [14, 16, 18, 20, 22].map(function (v) { return [v, py(v)]; }), 'lunghezza del becco (mm)', 'altezza del becco (mm)');
    PING.forEach(function (q) { S(svg, 'circle', { cx: px(q[1]).toFixed(1), cy: py(q[2]).toFixed(1), r: 4, fill: 'var(--ink-soft)', 'fill-opacity': .6 }); });
    PING.forEach(function (q) { S(svg, 'circle', Object.assign({ cx: px(q[1]).toFixed(1), cy: py(q[2]).toFixed(1), r: 4, fill: COL[q[0]], stroke: 'var(--surface-000)', 'stroke-width': .8 }, K.pa({ p: 2 }))); });
    function seg(P, a, b, col, o, larg) {
      var rt = retta(P), l = A.path('M' + px(a).toFixed(1) + ' ' + py(rt[0] * a + rt[1]).toFixed(1) + ' L' + px(b).toFixed(1) + ' ' + py(rt[0] * b + rt[1]).toFixed(1), 'lin', o);
      l.style.stroke = col; l.style.strokeWidth = larg || 4; l.style.strokeLinecap = 'round'; return l;
    }
    // passo 1: la retta su tutti i pinguini (grigia, sbiadisce al passo 3)
    var tutti = PING.map(function (q) { return [q[1], q[2]]; });
    var l1 = seg(tutti, 32, 59.5, 'var(--ink)', { p: 1, f: 2 }, 4); l1.style.strokeDasharray = '9 6';
    pillola(A, 606, 150, 'r = ' + meno(K.num(corr(tutti), 2)), 'att', { p: 1, f: 2, r: 400 }, 120);
    A.txt(606, 180, 'tutti i pinguini insieme', 't-m', { p: 1, f: 2, r: 400 });
    // legenda
    S(svg, 'circle', Object.assign({ cx: 510, cy: 66, r: 5, fill: 'var(--ink-soft)', 'fill-opacity': .6 }, K.pa({ f: 1 })));
    A.txt(524, 71, 'un pinguino', 't-n', { f: 1 }, 'start');
    // passo 2: i colori delle specie; passo 3: una retta per specie
    var rr = [0, 1, 2].map(function (s) { return PING.filter(function (q) { return q[0] === s; }).map(function (q) { return [q[1], q[2]]; }); });
    [0, 1, 2].forEach(function (s) {
      S(svg, 'circle', Object.assign({ cx: 510, cy: 66 + s * 26, r: 5, fill: COL[s] }, K.pa({ p: 2 })));
      A.txt(524, 71 + s * 26, SPECIE[s], 't-n', { p: 2, f: 2 }, 'start');
      A.txt(524, 71 + s * 26, SPECIE[s] + ' · r = ' + K.num(corr(rr[s]), 2), 't-n', { p: 3 }, 'start');
    });
    rr.forEach(function (P, s) {
      var x0 = Math.min.apply(null, P.map(function (q) { return q[0]; })), x1 = Math.max.apply(null, P.map(function (q) { return q[0]; }));
      seg(P, x0, x1, COL[s], { p: 3, r: 300 + s * 300 }, 4.5).style.filter = 'drop-shadow(0 0 2px var(--surface-000))';
    });
    // passo 4: il papua, becco lungo ma basso
    var fr = S(svg, 'defs', {}); var mk = S(fr, 'marker', { id: 'bec-a', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto' }); S(mk, 'path', { d: 'M0 0 L10 5 L0 10 z', fill: AMBRA });
    A.path('M500 250 L474 250', 'lin att', { p: 4 }).setAttribute('marker-end', 'url(#bec-a)');
    A.txt(506, 246, 'becco lungo', 't-a', { p: 4 }, 'start'); A.txt(506, 266, 'ma basso', 't-a', { p: 4 }, 'start');
    A.txt(606, 308, 'paradosso di Simpson', 't-eti', { p: 4, r: 500 });
  });

  /* ===================== 2.5 · i sette problemi dei dati: un disegno per ciascuno ===================== */
  var ROSSO = 'var(--errore-ink)';
  /* Tabellina: x, y in alto a sinistra; larg = larghezze; intest; righe di testi ('' = cella vuota); h = altezza riga.
     o.cella(r, c, x, y) può disegnare qualcosa al posto del testo (restituisce true). */
  function tabellina(A, x, y, larg, intest, righe, h, o) {
    o = o || {};
    var X = [x], tot = 0;
    larg.forEach(function (w) { X.push(X[X.length - 1] + w); tot += w; });
    A.box(x, y, tot, h * (righe.length + 1), 'nodo').style.fill = 'var(--surface-000)';
    if (o.fondo) o.fondo(X, tot);
    A.box(x, y, tot, h, 'fondo');
    intest.forEach(function (t, c) { A.txt(X[c] + larg[c] / 2, y + h / 2 + 5, t, 't-mono').style.fontSize = '13px'; });
    for (var r = 1; r <= righe.length; r++) A.path('M' + x + ' ' + (y + r * h) + ' H' + (x + tot), 'lin').style.strokeWidth = r === 1 ? 2 : 1;
    righe.forEach(function (rg, r) {
      rg.forEach(function (v, c) {
        var cx = X[c] + larg[c] / 2, cy = y + (r + 1) * h + h / 2 + 5;
        if (o.cella && o.cella(r, c, X[c], y + (r + 1) * h)) return;
        if (v !== '') A.txt(cx, cy, v, 't-n');
      });
    });
    return { X: X, tot: tot, riga: function (r) { return y + (r + 1) * h; } };
  }
  function sfondo(el, colore) { el.setAttribute('style', 'fill:' + colore + ';stroke:none'); return el; }

  /* 1 · valori mancanti */
  costruisci('s-mancanti', function (svg, A) {
    var R = [['Anna', '23', 'Torino', '120'], ['Bruno', '', 'Roma', '85'], ['Carla', '31', 'Milano', '240'], ['Dario', '', 'Napoli', '60'],
             ['Elena', '27', 'Bari', '150'], ['Franco', '', 'Roma', '95'], ['Giulia', '35', 'Milano', '310'], ['Ivo', '29', 'Torino', '75']];
    var VERA = { 1: 68, 3: 74, 5: 66 };
    tabellina(A, 20, 24, [92, 66, 92, 92], ['cliente', 'età', 'città', 'spesa (€)'], R, 30, {
      cella: function (r, c, x, y) {
        if (c !== 1 || !VERA[r]) return false;
        A.box(x + 8, y + 5, 50, 20, 'nodo').setAttribute('style', 'fill:none;stroke:var(--ink-muted);stroke-width:1.6;stroke-dasharray:4 3');
        var t = A.txt(x + 33, y + 20, VERA[r], 't-m'); t.style.fontStyle = 'italic'; t.style.opacity = '.55';
        return true;
      }
    });
    var n = A.txt(20, 312, 'in grigio: l’età vera, che nessuno ha scritto', 't-m', {}, 'start'); n.style.fontStyle = 'italic';
    // celle vuote per colonna
    A.txt(410, 40, 'CELLE VUOTE PER COLONNA', 't-eti', {}, 'start');
    [['cliente', 0], ['età', 3], ['città', 0], ['spesa', 0]].forEach(function (e, k) {
      var y = 66 + k * 26;
      A.txt(470, y + 5, e[0], 't-mono', {}, 'end').style.fontSize = '13px';
      if (e[1]) { sfondo(A.box(482, y - 8, e[1] * 26, 16), AMBRA); A.txt(490 + e[1] * 26, y + 5, '3 su 8', 't-a', {}, 'start'); }
      else A.txt(486, y + 5, '0', 't-m', {}, 'start');
    });
    // età media
    A.txt(410, 188, 'ETÀ MEDIA', 't-eti', {}, 'start');
    A.txt(410, 214, 'delle righe complete', 't-n', {}, 'start');
    sfondo(A.box(410, 222, 29 * 5.4, 20), AMBRA); A.txt(418 + 29 * 5.4, 237, '29 anni', 't-a', {}, 'start');
    A.txt(410, 270, 'di tutti i clienti', 't-n', {}, 'start');
    sfondo(A.box(410, 278, 44 * 5.4, 20), VERDE); A.txt(418 + 44 * 5.4, 293, '44 anni', 't-b', {}, 'start');
  });

  /* 2 · rumore: gatti e cani, prima e dopo */
  costruisci('s-rumore', function (svg, A) {
    var r = K.rnd(7), rn = K.rnd(23), P = [], k;
    for (k = 0; k < 44; k++) {
      var cane = k % 2, a = r() * 6.283, d = Math.sqrt(r()) * .17;
      P.push({ c: cane, u: (cane ? .68 : .3) + Math.cos(a) * d, v: (cane ? .65 : .35) + Math.sin(a) * d, du: (rn() - .5) * .3, dv: (rn() - .5) * .3 });
    }
    // due etichette sbagliate: il gatto e il cane più vicini al proprio centro
    function vicino(c) { var m = null; P.forEach(function (p) { if (p.c === c && (!m || Math.hypot(p.u - (c ? .68 : .3), p.v - (c ? .65 : .35)) < Math.hypot(m.u - (c ? .68 : .3), m.v - (c ? .65 : .35)))) m = p; }); return m; }
    var sb = [vicino(0), vicino(1)];
    // confine: retta perpendicolare al segmento tra i centri, dentro il quadrato [0,1]
    var mu = .49, mv = .5, du = -.30, dv = .38;
    function taglia() { var t0 = -9, t1 = 9; [[mu, du], [mv, dv]].forEach(function (q) { var a = (0 - q[0]) / q[1], b = (1 - q[0]) / q[1]; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); }); return [t0, t1]; }
    var T = taglia();
    [[30, 'misure ed etichette giuste', false], [390, 'con il rumore', true]].forEach(function (pn) {
      var x0 = pn[0];
      function X(u) { return x0 + 20 + Math.min(.97, Math.max(.03, u)) * 280; }
      function Y(v) { return 270 - Math.min(.97, Math.max(.03, v)) * 220; }
      A.txt(x0 + 160, 28, pn[1], 't').style.fontWeight = '700';
      if (pn[2]) {   // fascia dove le nuvole si mescolano
        var w = .1, q = [[T[0], -w], [T[1], -w], [T[1], w], [T[0], w]].map(function (s) { var n = Math.hypot(du, dv); return X(mu + s[0] * du + s[1] * dv / n * 1.3) + ' ' + Y(mv + s[0] * dv - s[1] * du / n * 1.3); });
        S(svg, 'path', { d: 'M' + q.join(' L') + ' Z', fill: 'var(--ink-soft)', 'fill-opacity': .14 });
      } else {
        var l = A.path('M' + X(mu + T[0] * du) + ' ' + Y(mv + T[0] * dv) + ' L' + X(mu + T[1] * du) + ' ' + Y(mv + T[1] * dv), 'lin'); l.style.stroke = 'var(--ink)'; l.style.strokeWidth = 2.5; l.style.strokeDasharray = '8 5';
      }
      A.path('M' + (x0 + 20) + ' 50 V270 H' + (x0 + 300), 'lin').style.stroke = 'var(--ink-muted)';
      A.txt(x0 + 160, 292, 'peso', 't-m');
      var ay = A.txt(0, 0, 'altezza', 't-m'); ay.setAttribute('transform', 'translate(' + (x0 + 8) + ',160) rotate(-90)');
      P.forEach(function (p) {
        var sbagliata = pn[2] && sb.indexOf(p) >= 0, c = sbagliata ? 1 - p.c : p.c, u = p.u + (pn[2] ? p.du : 0), v = p.v + (pn[2] ? p.dv : 0);
        S(svg, 'circle', { cx: X(u).toFixed(1), cy: Y(v).toFixed(1), r: 5, fill: c ? BLU : AMBRA, stroke: 'var(--surface-000)', 'stroke-width': .8 });
        if (sbagliata) S(svg, 'circle', { cx: X(u).toFixed(1), cy: Y(v).toFixed(1), r: 11, fill: 'none', stroke: ROSSO, 'stroke-width': 2.2 });
      });
      if (pn[2]) { A.txt(x0 + 300, 46, 'il confine non è più chiaro', 't-m', {}, 'end'); A.txt(x0 + 300, 64, '2 etichette sbagliate', 't-e', {}, 'end'); }
    });
    S(svg, 'circle', { cx: 290, cy: 310, r: 5, fill: AMBRA }); A.txt(300, 315, 'gatto', 't-n', {}, 'start');
    S(svg, 'circle', { cx: 370, cy: 310, r: 5, fill: BLU }); A.txt(380, 315, 'cane', 't-n', {}, 'start');
  });

  /* 3 · outlier: una persona alta 17 metri (animazione) */
  var ALT = [[1.55, 52], [1.60, 56], [1.63, 60], [1.66, 58], [1.70, 65], [1.72, 70], [1.75, 68], [1.78, 75], [1.80, 79], [1.83, 82], [1.86, 86], [1.90, 92]];
  var OUT = 4;                                                        // la persona di 1,70 m scritta 17
  var VERI = [[2.05, 99], [1.62, 95]];                             // due outlier sensati: un cestista e una persona robusta
  var RA = retta(ALT), RB = retta(ALT.map(function (p, j) { return j === OUT ? [17, p[1]] : p; })), RC = retta(ALT.concat(VERI));
  function ox(h, s) { return 100 + (h - s[0]) / (s[1] - s[0]) * 570; }
  function oy(w) { return 290 - (w - 45) * 240 / 55; }
  function statoOut(i) {
    var R = i < 2 ? [RA, [1.52, 1.93]] : (i === 2 ? [RB, [1, 17.5]] : [RC, [1.52, 2.08]]);
    return { s: i === 0 ? [1.5, 1.95] : (i < 3 ? [0, 18] : [1.5, 2.1]), h: (i === 1 || i === 2) ? 17 : 1.70, v: i === 3 ? 1 : 0,
             L: R[1].map(function (x) { return [x, R[0][0] * x + R[0][1]]; }) };
  }
  costruisci('f-outlier', function (svg, A) {
    A.path('M100 40 V290 H690', 'lin').style.stroke = 'var(--ink-muted)';
    [50, 60, 70, 80, 90, 100].forEach(function (v) { A.path('M100 ' + oy(v) + ' h-5', 'lin').style.strokeWidth = 1.5; A.txt(90, oy(v) + 4, v, 't-m', {}, 'end'); });
    A.txt(395, 332, 'altezza (m)', 't');
    var n = A.txt(0, 0, 'peso (kg)', 't'); n.setAttribute('transform', 'translate(44,165) rotate(-90)');
    [1.5, 1.6, 1.7, 1.8, 1.9, 2.0].forEach(function (v) { var g = S(svg, 'g', { 'class': 'tk-a', 'data-v': v }); A.path('M0 290 v5', 'lin', {}, null, g).style.strokeWidth = 1.5; A.txt(0, 310, String(v).replace('.', ','), 't-m', {}, 'middle', g); });
    [0, 3, 6, 9, 12, 15, 18].forEach(function (v) { var g = S(svg, 'g', { 'class': 'tk-b', 'data-v': v, opacity: 0 }); A.path('M0 290 v5', 'lin', {}, null, g).style.strokeWidth = 1.5; A.txt(0, 310, v, 't-m', {}, 'middle', g); });
    var re = A.path('M0 0 L0 0', 'lin'); re.setAttribute('class', 'lin retta-o'); re.style.stroke = 'var(--ink)'; re.style.strokeWidth = 3; re.style.strokeDasharray = '9 6';
    ALT.forEach(function (p, j) { S(svg, 'circle', { 'class': 'pt', r: 6, fill: VERDE, stroke: 'var(--surface-000)', 'stroke-width': 1 }); });
    VERI.forEach(function () { S(svg, 'circle', { 'class': 'pt2', r: 7, fill: AMBRA, stroke: 'var(--surface-000)', 'stroke-width': 1, opacity: 0 }); });
    var lg = A.path('M110 20 h22', 'lin'); lg.style.stroke = 'var(--ink)'; lg.style.strokeWidth = 3; lg.style.strokeDasharray = '6 4'; A.txt(140, 25, 'retta del modello', 't-n', {}, 'start');
    A.txt(690, 25, 'altezza media 1,73 m', 't-b', { f: 0 }, 'end').style.fontWeight = '700';
    A.txt(690, 25, 'altezza media 3,01 m', 't-e', { p: 1, f: 2 }, 'end').style.fontWeight = '700';
    A.txt(ox(17, [0, 18]), oy(65) - 18, '17 m?', 't-e', { p: 1, f: 2, r: 900 }).style.fontWeight = '700';
    A.txt(690, 25, 'altezza media 1,75 m', 't-b', { p: 3 }, 'end').style.fontWeight = '700';
    A.txt(ox(2.05, [1.5, 2.1]) - 14, oy(99) - 8, 'cestista, 2,05 m', 't-a', { p: 3, r: 900 }, 'end');
    A.txt(ox(1.62, [1.5, 2.1]) + 14, oy(95) + 5, 'pesa 95 kg', 't-a', { p: 3, r: 900 }, 'start');
  });
  ANIM_HOOK['f-outlier'] = function (el, svg) {
    var ora = 0;
    function disegna(a, b, q) {
      var s = [lerp(a.s[0], b.s[0], q), lerp(a.s[1], b.s[1], q)], h = lerp(a.h, b.h, q);
      [].forEach.call(svg.querySelectorAll('circle.pt'), function (c, j) {
        var x = j === OUT ? h : ALT[j][0];
        c.setAttribute('cx', ox(x, s).toFixed(1)); c.setAttribute('cy', oy(ALT[j][1]).toFixed(1));
        if (j === OUT) c.setAttribute('fill', h > 1.71 ? ROSSO : VERDE);
      });
      [].forEach.call(svg.querySelectorAll('circle.pt2'), function (c, j) { c.setAttribute('cx', ox(VERI[j][0], s).toFixed(1)); c.setAttribute('cy', oy(VERI[j][1]).toFixed(1)); c.setAttribute('opacity', lerp(a.v, b.v, q).toFixed(2)); });
      var ta = Math.min(1, s[0] / 1.5);                     // le tacche vecchie spariscono, le nuove compaiono
      [].forEach.call(svg.querySelectorAll('g.tk-a, g.tk-b'), function (g) {
        var x = ox(+g.getAttribute('data-v'), s), b_ = g.getAttribute('class') === 'tk-b';
        g.setAttribute('transform', 'translate(' + x.toFixed(1) + ',0)');
        g.setAttribute('opacity', (x < 96 || x > 694) ? 0 : (b_ ? 1 - ta : ta).toFixed(2));
      });
      var L = [0, 1].map(function (k) { return [lerp(a.L[k][0], b.L[k][0], q), lerp(a.L[k][1], b.L[k][1], q)]; });
      svg.querySelector('path.retta-o').setAttribute('d', 'M' + ox(L[0][0], s).toFixed(1) + ' ' + oy(L[0][1]).toFixed(1) + ' L' + ox(L[1][0], s).toFixed(1) + ' ' + oy(L[1][1]).toFixed(1));
    }
    disegna(statoOut(0), statoOut(0), 1);
    return {
      passo: function (i, anim, lista) {
        var da = ora; ora = i;
        var a = statoOut(da), b = statoOut(i);
        if (!anim || da === i) { disegna(b, b, 1); return; }
        lista.push(W.tween(el, 1500, function (q) { disegna(a, b, dolce(q)); }, function () { disegna(b, b, 1); }));
      }
    };
  };

  /* 4 · duplicati */
  costruisci('s-duplicati', function (svg, A) {
    frecce(svg, 'du');
    var R = [['1041', 'Rossi', '25,00'], ['1042', 'Bianchi', '12,50'], ['1043', 'Verdi', '40,00'], ['1043', 'Verdi', '40,00'], ['1044', 'Neri', '8,90'], ['1045', 'Gallo', '19,00']];
    var T = tabellina(A, 20, 30, [96, 100, 110], ['ordine', 'cliente', 'importo (€)'], R, 34, {
      fondo: function (X, tot) { [2, 3].forEach(function (r) { sfondo(A.box(22, 30 + (r + 1) * 34 + 2, tot - 4, 30), 'var(--accent-100)'); }); }
    });
    A.txt(173, 290, 'lo stesso ordine: «Paga» premuto due volte', 't-a');
    // i due insiemi
    function insieme(y, h, tit, righe_) {
      A.box(420, y, 280, h, 'nodo').style.fill = 'var(--surface-000)';
      A.txt(436, y + 24, tit, 't-eti', {}, 'start');
      righe_.forEach(function (rg, k) {
        var yy = y + 52 + k * 30;
        if (rg[1] === 'Verdi') sfondo(A.box(428, yy - 19, 264, 27), 'var(--accent-100)');
        A.txt(440, yy, rg[0], 't-mono', {}, 'start').style.fontSize = '13px'; A.txt(500, yy, rg[1], 't-n', {}, 'start'); A.txt(600, yy, rg[2], 't-n', {}, 'end');
      });
    }
    insieme(24, 132, 'DATI DI ADDESTRAMENTO', [R[0], R[2], R[4]]);
    insieme(172, 136, 'DATI DI PROVA', [R[1], R[3]]);
    [[T.riga(2) + 17, 90], [T.riga(3) + 17, 228]].forEach(function (f) {
      var p = A.path('M334 ' + f[0] + ' C380 ' + f[0] + ' 370 ' + f[1] + ' 414 ' + f[1], 'lin'); p.setAttribute('marker-end', 'url(#du-n)'); p.style.strokeWidth = 2.5;
    });
    var ck = A.path('M640 248 l6 6 l12 -13', 'lin ok'); ck.style.strokeWidth = 3.5; ck.setAttribute('stroke-linecap', 'round');
    A.txt(692, 290, 'giusto, ma l’aveva già visto', 't-b', {}, 'end');
  });

  /* 5 · incoerenze: formati diversi (a sinistra) e valori che si contraddicono (a destra) */
  costruisci('s-incoerenze', function (svg, A) {
    function riquadro(x, w) { var r = A.box(x, 10, w, 320, 'nodo'); r.setAttribute('rx', 14); r.style.fill = 'var(--surface-000)'; }
    riquadro(10, 462);
    A.txt(28, 38, '1 · FORMATI DIVERSI', 't-eti', {}, 'start');
    A.txt(28, 64, 'valori distinti della colonna città', 't-m', {}, 'start');
    var C = [['Milano', 52, 1], ['milano', 9, 1], ['MI', 6, 1], ['Roma', 47, 0], ['Torino', 30, 0]];
    C.forEach(function (c, k) {
      var y = 92 + k * 32;
      A.txt(96, y + 6, c[0], 't-mono', {}, 'end');
      sfondo(A.box(108, y - 10, c[1] * 4, 20), c[2] ? AMBRA : 'var(--border-strong)');
      A.txt(116 + c[1] * 4, y + 6, c[1], c[2] ? 't-a' : 't-n', {}, 'start');
    });
    var br = A.path('M352 80 q10 0 10 10 V114 q0 10 10 10 q-10 0 -10 10 V158 q0 10 -10 10', 'lin att'); br.style.strokeWidth = 2.5;
    A.txt(382, 106, 'la stessa', 't-a', {}, 'start'); A.txt(382, 124, 'città:', 't-a', {}, 'start'); A.txt(382, 142, '67 clienti', 't-a', {}, 'start');
    A.path('M28 246 H454', 'lin').style.strokeDasharray = '4 4';
    A.txt(28, 274, 'colonna del peso (g)', 't-m', {}, 'start');
    ['3250', '2900', '3,1', '3400'].forEach(function (v, k) {
      var t_ = A.txt(60 + k * 62, 304, v, k === 2 ? 't-e' : 't-mono');
      if (k === 2) { t_.style.fontWeight = '700'; t_.style.fontSize = '16px'; }
    });
    A.txt(300, 304, 'chili, non grammi', 't-e', {}, 'start');
    riquadro(488, 222);
    A.txt(506, 38, '2 · VALORI CHE', 't-eti', {}, 'start'); A.txt(506, 56, 'SI CONTRADDICONO', 't-eti', {}, 'start');
    A.txt(506, 104, 'nascita', 't-m', {}, 'start'); A.txt(506, 130, '12/05/2009', 't-mono', {}, 'start').style.fill = ROSSO;
    A.txt(506, 172, 'iscrizione', 't-m', {}, 'start'); A.txt(506, 198, '03/09/2004', 't-mono', {}, 'start').style.fill = ROSSO;
    A.txt(506, 240, 'iscritto prima', 't-e', {}, 'start').style.fontSize = '15px'; A.txt(506, 260, 'di nascere', 't-e', {}, 'start').style.fontSize = '15px';
    A.txt(506, 298, 'ogni data da sola è normale', 't-m', {}, 'start');
  });

  /* 6 · dati sbilanciati */
  costruisci('s-sbilanciati', function (svg, A) {
    A.txt(30, 22, 'PAGAMENTI PER CATEGORIA', 't-eti', {}, 'start');
    A.path('M40 250 H300', 'lin').style.stroke = 'var(--ink-muted)';
    sfondo(A.box(70, 60, 80, 190), VERDE); A.txt(110, 50, '999 700', 't-b').style.fontWeight = '700'; A.txt(110, 272, 'regolare', 't-n');
    sfondo(A.box(190, 249.5, 80, 0.6), ROSSO); A.txt(230, 272, 'frode', 't-e');
    A.txt(230, 196, '300', 't-e').style.fontWeight = '700';
    var f = A.path('M230 204 V240', 'lin'); f.style.stroke = ROSSO; f.style.strokeWidth = 2;
    S(svg, 'path', { d: 'M224 236 L230 246 L236 236', fill: 'none', stroke: ROSSO, 'stroke-width': 2 });
    A.txt(230, 160, 'la barra', 't-m'); A.txt(230, 177, 'non si vede', 't-m');
    // il modello: tutto «regolare»
    A.txt(360, 22, 'ogni punto è un pagamento', 't-m', {}, 'start');
    sfondo(A.box(360, 32, 340, 230), 'var(--brand-100)').setAttribute('rx', 10);
    A.txt(530, 56, 'il modello dice «regolare» ovunque', 't-b').style.fontWeight = '700';
    var r = K.rnd(19), k;
    for (k = 0; k < 110; k++) S(svg, 'circle', { cx: (376 + r() * 308).toFixed(1), cy: (72 + r() * 178).toFixed(1), r: 3.5, fill: VERDE, 'fill-opacity': .75 });
    [[452, 120], [610, 196], [548, 150]].forEach(function (p) {
      S(svg, 'circle', { cx: p[0], cy: p[1], r: 5.5, fill: ROSSO });
      S(svg, 'circle', { cx: p[0], cy: p[1], r: 12, fill: 'none', stroke: ROSSO, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    });
    A.txt(530, 286, 'le 3 frodi sono sbagliate: sul totale degli errori contano poco', 't-e');
  });

  /* 7 · bias di campionamento */
  costruisci('s-bias', function (svg, A) {
    [['PELLE', 30], ['CASI VERI', 170], ['FOTO RACCOLTE', 380], ['IL MODELLO', 590]].forEach(function (c) { A.txt(c[1], 30, c[0], 't-eti', {}, 'start'); });
    [['chiara', '#f1d3b8', 150, 170, 'riconosce', 'ok'], ['media', '#c68e5f', 140, 30, 'sbaglia spesso', 'no'], ['scura', '#7a4b2e', 132, 7, 'sbaglia spesso', 'no']].forEach(function (p, k) {
      var y = 80 + k * 70;
      S(svg, 'circle', { cx: 46, cy: y, r: 16, fill: p[1], stroke: 'var(--ink-muted)', 'stroke-width': 1 });
      A.txt(72, y + 5, p[0], 't-n', {}, 'start');
      sfondo(A.box(170, y - 11, p[2], 22), BLU).setAttribute('rx', 3);
      sfondo(A.box(380, y - 11, p[3], 22), AMBRA).setAttribute('rx', 3);
      pillola(A, 652, y, p[4], p[5], {}, 124);
    });
    A.path('M355 50 V250 M570 50 V250', 'lin').style.strokeDasharray = '4 4';
  });

  /* ===================== 2.7 · chi è il vicino più simile? ===================== */
  var PA = { x: 150, y: 266 };                                  // il punto A resta fermo
  var RAW = { b: [16, -160], c: [51.2, 0] };                    // spostamenti B e C rispetto ad A con la stessa scala sui due assi (3,2 px per mm e per g)
  var SCAL = { b: [5 / 14.04 * 140, -50 / 800.8 * 140], c: [16 / 14.04 * 140, 0] };   // dopo la divisione per le deviazioni standard (140 px per deviazione)
  costruisci('f-scala', function (svg, A) {
    // passo 0: i tre pinguini con le loro misure
    [['A', 'Adelia', 181, 3750, 130], ['B', 'Adelia', 186, 3800, 360], ['C', 'antartico', 197, 3750, 590]].forEach(function (p, k) {
      pinguino(svg, p[4], 220, { f: 0 }, 1.5);
      A.txt(p[4], 92, p[0], 't', { f: 0 }).style.fontSize = '26px';
      S(svg, 'circle', Object.assign({ cx: p[4] - 56, cy: 252, r: 5, fill: COL[k === 2 ? 1 : 0] }, K.pa({ f: 0 })));
      A.txt(p[4] - 46, 257, p[1], 't-n', { f: 0 }, 'start');
      A.txt(p[4] - 56, 282, 'pinna ' + p[2] + ' mm', 't-n', { f: 0 }, 'start');
      A.txt(p[4] - 56, 304, 'massa ' + p[3] + ' g', 't-n', { f: 0 }, 'start');
    });
    // dal passo 1: il piano con A, B, C (li sposta il hook)
    var g = A.g({ p: 1 });
    A.path('M90 312 V40 M90 312 H430', 'lin', {}, null, g).style.stroke = 'var(--ink-muted)';
    A.txt(260, 30, 'stessa scala sui due assi', 't-m', { p: 1, f: 1 });
    A.txt(260, 340, 'pinna (mm)', 't', { p: 1, f: 1 });
    A.txt(260, 340, 'pinna (in deviazioni standard)', 't', { p: 2 });
    var n1 = A.txt(0, 0, 'massa (g)', 't', { p: 1, f: 1 }); n1.setAttribute('transform', 'translate(44,176) rotate(-90)');
    var n2 = A.txt(0, 0, 'massa (in deviazioni standard)', 't', { p: 2 }); n2.setAttribute('transform', 'translate(44,176) rotate(-90)');
    var ab = A.path('M0 0 L0 0', 'lin att', {}, null, g); ab.setAttribute('class', 'lin att sc-ab'); ab.style.strokeWidth = 3.5;
    var ac = A.path('M0 0 L0 0', 'lin ok', {}, null, g); ac.setAttribute('class', 'lin ok sc-ac'); ac.style.strokeWidth = 3.5;
    [['a', 'A', 0], ['b', 'B', 0], ['c', 'C', 1]].forEach(function (p) {
      S(g, 'circle', { 'class': 'sc-p-' + p[0], r: 9, fill: COL[p[2]], stroke: 'var(--ink)', 'stroke-width': 2 });
      var t = A.txt(0, 0, p[1], 't', {}, 'middle', g); t.setAttribute('class', 't sc-t-' + p[0]); t.style.fontWeight = '700';
    });
    ['ab', 'ac'].forEach(function (k) { var t = A.txt(0, 0, '', 't-b', {}, 'middle', g); t.setAttribute('class', 't-b sc-l-' + k); t.style.fontSize = '17px'; t.style.fontWeight = '700'; });
    // pannello a destra
    A.txt(560, 70, 'DISTANZA DA A', 't-eti', { p: 1, f: 1 }); A.txt(560, 70, 'DISTANZA DA A', 't-eti', { p: 3 });
    A.txt(560, 100, 'A–B', 't-a', { p: 1, f: 1 }, 'end'); A.txt(570, 100, '50', 't-a', { p: 1, f: 1 }, 'start');
    A.txt(560, 130, 'A–C', 't-b', { p: 1, f: 1 }, 'end'); A.txt(570, 130, '16', 't-b', { p: 1, f: 1 }, 'start');
    A.txt(560, 100, 'A–B', 't-a', { p: 3 }, 'end'); A.txt(570, 100, '0,36', 't-a', { p: 3 }, 'start');
    A.txt(560, 130, 'A–C', 't-b', { p: 3 }, 'end'); A.txt(570, 130, '1,14', 't-b', { p: 3 }, 'start');
    pillola(A, 600, 176, 'il più vicino: C', 'att', { p: 1, f: 1, r: 300 }, 160);
    pillola(A, 600, 176, 'il più vicino: B', 'ok', { p: 3, r: 300 }, 160);
    A.txt(600, 230, 'pinna ÷ 14 mm', 't-mono', { p: 2, f: 2 }); A.txt(600, 256, 'massa ÷ 800 g', 't-mono', { p: 2, f: 2 });
    A.txt(600, 290, 'ogni colonna è divisa', 't-m', { p: 2, f: 2 }); A.txt(600, 310, 'per la sua deviazione standard', 't-m', { p: 2, f: 2 });
  });
  ANIM_HOOK['f-scala'] = function (el, svg) {
    var ora = 0;
    function disegna(k) {
      var B = [PA.x + lerp(RAW.b[0], SCAL.b[0], k), PA.y + lerp(RAW.b[1], SCAL.b[1], k)], C = [PA.x + lerp(RAW.c[0], SCAL.c[0], k), PA.y + lerp(RAW.c[1], SCAL.c[1], k)];
      function p(n, x, y) { var c = svg.querySelector('.sc-p-' + n), t = svg.querySelector('.sc-t-' + n); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); t.setAttribute('x', (x + 16).toFixed(1)); t.setAttribute('y', (y - 12).toFixed(1)); }
      p('a', PA.x, PA.y); p('b', B[0], B[1]); p('c', C[0], C[1]);
      svg.querySelector('.sc-ab').setAttribute('d', 'M' + PA.x + ' ' + PA.y + ' L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1));
      svg.querySelector('.sc-ac').setAttribute('d', 'M' + PA.x + ' ' + PA.y + ' L' + C[0].toFixed(1) + ' ' + C[1].toFixed(1));
      var lab = svg.querySelector('.sc-l-ab'), lac = svg.querySelector('.sc-l-ac');
      var alto = Math.abs(B[1] - PA.y) > Math.abs(B[0] - PA.x);      // segmento verticale: etichetta a sinistra; quasi orizzontale: sopra
      lab.setAttribute('x', ((PA.x + B[0]) / 2 - (alto ? 18 : 0)).toFixed(1)); lab.setAttribute('y', ((PA.y + B[1]) / 2 + (alto ? 5 : -24)).toFixed(1));
      lac.setAttribute('x', ((PA.x + C[0]) / 2).toFixed(1)); lac.setAttribute('y', (PA.y + 30).toFixed(1));
    }
    return {
      passo: function (i, anim, lista) {
        var da = ora; ora = i;
        var a = da >= 2 ? 1 : 0, b = i >= 2 ? 1 : 0;
        var lab = [svg.querySelector('.sc-l-ab'), svg.querySelector('.sc-l-ac')];
        lab[0].textContent = i >= 3 ? '0,36' : '50'; lab[1].textContent = i >= 3 ? '1,14' : '16';
        lab.forEach(function (l) { l.style.opacity = (i === 2 || i === 0) ? 0 : 1; });
        if (!anim || a === b) { disegna(b); return; }
        lista.push(W.tween(el, 1800, function (q) { disegna(lerp(a, b, dolce(q))); }, function () { disegna(b); }));
      }
    };
  };

  /* ===================== 2.1 · anatomia di un dataset (schema) ===================== */
  costruisci('s-anatomia', function (svg, A) {
    var X0 = 90, CW_ = 100, YH = 100, HH = 42, RH = 34, XS = 560, WS = 120;
    var intest = [['lunghezza', 'becco (mm)'], ['altezza', 'becco (mm)'], ['lunghezza', 'pinna (mm)'], ['massa', '(g)']];
    var R = [['39,1', '18,7', '181', '3750', 'Adelia'], ['39,5', '17,4', '186', '3800', 'Adelia'], ['46,5', '17,9', '192', '3500', 'antartico'], ['46,1', '13,2', '211', '4500', 'papua'], ['40,3', '18,0', '195', '3250', 'Adelia']];
    function cx(c) { return X0 + c * CW_ + CW_ / 2; }
    // le due parti della tabella
    A.box(X0, YH, 4 * CW_, HH + 5 * RH, 'nodo').style.fill = 'var(--surface-000)';
    A.box(XS, YH, WS, HH + 5 * RH, 'nodo evid');
    A.box(X0, YH, 4 * CW_, HH, 'fondo'); A.box(XS, YH, WS, HH, 'fondo').style.fill = 'var(--accent-100)';
    intest.forEach(function (h, c) { A.txt(cx(c), YH + 18, h[0], 't-m'); A.txt(cx(c), YH + 35, h[1], 't-m'); });
    A.txt(XS + WS / 2, YH + 26, 'specie', 't-m');
    for (var r = 0; r <= 5; r++) A.path('M' + X0 + ' ' + (YH + HH + r * RH) + ' H' + (X0 + 4 * CW_), 'lin').style.strokeWidth = r === 0 ? 2 : 1;
    for (var c = 1; c < 4; c++) A.path('M' + (X0 + c * CW_) + ' ' + YH + ' V' + (YH + HH + 5 * RH), 'lin').style.strokeWidth = 1;
    R.forEach(function (q, r) {
      var y = YH + HH + r * RH + RH / 2 + 5;
      [0, 1, 2, 3].forEach(function (c) { A.txt(cx(c) - (r === 0 && c === 2 ? 14 : 0), y, q[c], 't-mono'); });
      A.txt(XS + WS / 2, y, q[4], 't-mono');
      if (r < 4) A.path('M' + XS + ' ' + (YH + HH + (r + 1) * RH) + ' H' + (XS + WS), 'lin').style.strokeWidth = 1;
    });
    // «esempio»: una riga incorniciata
    var fr = A.box(X0 - 4, YH + HH + 2, XS + WS - X0 + 8, RH - 4, 'nodo'); fr.setAttribute('style', 'fill:none;stroke:var(--accent-500);stroke-width:3'); fr.setAttribute('rx', 6);
    A.txt(X0 - 12, YH + HH + RH / 2 + 5, 'esempio', 't-a', {}, 'end').style.fontWeight = '700';
    // «caratteristica»: una colonna incorniciata
    var fc = A.box(X0 + 3 * CW_ + 3, YH - 4, CW_ - 6, HH + 5 * RH + 8, 'nodo'); fc.setAttribute('style', 'fill:none;stroke:var(--brand-600);stroke-width:3'); fc.setAttribute('rx', 6);
    A.txt(cx(3), YH + HH + 5 * RH + 30, 'caratteristica', 't-b').style.fontWeight = '700';
    // x₁₃ sulla cella 181
    A.txt(cx(2) + 24, YH + HH + RH / 2 + 5, 'x₁₃', 't-a', {}, 'middle').style.fontWeight = '700';
    // graffa su X e scritta su y
    var gx0 = X0 + 4, gx1 = X0 + 4 * CW_ - 4, gy = YH - 12;
    var br = A.path('M' + gx0 + ' ' + gy + ' q0 -12 12 -12 H' + ((gx0 + gx1) / 2 - 10) + ' q10 0 10 -12 q0 12 10 12 H' + (gx1 - 12) + ' q12 0 12 12', 'lin'); br.style.stroke = 'var(--brand-600)'; br.style.strokeWidth = 2.5;
    A.txt((gx0 + gx1) / 2, gy - 36, 'X: n righe × m colonne', 't-b').style.fontWeight = '700';
    A.txt(XS + WS / 2, gy - 36, 'y: l’etichetta', 't-a').style.fontWeight = '700';
    A.txt(XS + WS / 2, gy - 12, '(un’altra colonna, a parte)', 't-m');
  });

  /* ===================== 2.5 · il quartetto di Anscombe (schema) ===================== */
  var ANS = {
    x: [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5],
    y: [[8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68], [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74],
        [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]],
    x4: [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
  };
  costruisci('s-anscombe', function (svg, A) {
    ['I', 'II', 'III', 'IV'].forEach(function (nome, k) {
      var x0 = 30 + k * 176, W_ = 146, H_ = 156, y0 = 40;
      function ax(x) { return x0 + (x - 2) * W_ / 18; }
      function ay(y) { return y0 + H_ - (y - 2) * H_ / 12.5; }
      A.txt(x0 + W_ / 2, 26, nome, 't-eti');
      A.box(x0, y0, W_, H_, 'nodo').style.fill = 'var(--surface-000)';
      var l = A.path('M' + ax(3).toFixed(1) + ' ' + ay(4.5).toFixed(1) + ' L' + ax(20).toFixed(1) + ' ' + ay(13).toFixed(1), 'lin ok'); l.style.strokeWidth = 3;
      var X = k === 3 ? ANS.x4 : ANS.x;
      X.forEach(function (x, i) { S(svg, 'circle', { cx: ax(x).toFixed(1), cy: ay(ANS.y[k][i]).toFixed(1), r: 4.2, fill: AMBRA, stroke: 'var(--surface-000)', 'stroke-width': .8 }); });
      A.txt(x0 + W_ / 2, 230, 'media di x 9', 't-n'); A.txt(x0 + W_ / 2, 250, 'media di y 7,5', 't-n');
      A.txt(x0 + W_ / 2, 276, 'r = 0,82', 't-b').style.fontWeight = '700';
    });
    A.txt(360, 308, 'in ogni grafico la stessa retta: y = 3 + 0,5x', 't-m');
  });

  /* ===================== 2.5 · come si legge un box plot (schema) ===================== */
  costruisci('s-boxplot', function (svg, A) {
    var m = PING.map(function (q) { return q[4]; });
    function px(v) { return 40 + (v - 2500) * 0.16; }
    var bins = [], i;
    for (i = 0; i < 12; i++) bins.push(0);
    m.forEach(function (v) { bins[Math.min(11, Math.floor((v - 2700) / 300))]++; });
    var mx = Math.max.apply(null, bins), YB = 126;
    A.path('M' + px(2500) + ' ' + YB + ' H' + px(6500), 'lin').style.stroke = 'var(--ink-muted)';
    bins.forEach(function (n, k) {
      var h = n / mx * 96, b = A.box(px(2700 + k * 300) + 1, YB - h, 300 * .16 - 2, h, 'nodo evid'); b.setAttribute('rx', 1);
    });
    A.txt(40, 22, 'istogramma della massa', 't-eti', {}, 'start');
    A.txt(40, 152, 'stessa scala, stessa colonna: la massa dei pinguini', 't-m', {}, 'start');
    // il box plot
    var YC = 220, Q1 = 3550, MD = 4050, Q3 = 4750, MN = 2700, MXV = 6300;
    A.path('M' + px(MN) + ' ' + YC + ' H' + px(Q1) + ' M' + px(Q3) + ' ' + YC + ' H' + px(MXV) + ' M' + px(MN) + ' ' + (YC - 9) + ' V' + (YC + 9) + ' M' + px(MXV) + ' ' + (YC - 9) + ' V' + (YC + 9), 'lin').style.strokeWidth = 2.5;
    var sc = A.box(px(Q1), YC - 18, px(Q3) - px(Q1), 36, 'nodo evid'); sc.setAttribute('rx', 3); sc.style.strokeWidth = 2.5;
    var md = A.path('M' + px(MD) + ' ' + (YC - 18) + ' V' + (YC + 18), 'lin att'); md.style.strokeWidth = 4;
    // etichette sopra la scatola
    [[Q1, 'Q₁ = 3550 g', 'end'], [MD, 'mediana = 4050 g', 'middle'], [Q3, 'Q₃ = 4750 g', 'start']].forEach(function (e) {
      A.path('M' + px(e[0]) + ' ' + (YC - 18) + ' V' + (YC - 32), 'lin').style.strokeWidth = 1.5;
      A.txt(px(e[0]) + (e[2] === 'end' ? 6 : e[2] === 'start' ? -6 : 0), YC - 40, e[1], 't-n', {}, e[2]);
    });
    // graffa sotto la scatola e estremi dei baffi
    var by = YC + 26, br = A.path('M' + px(Q1) + ' ' + by + ' q0 10 10 10 H' + ((px(Q1) + px(Q3)) / 2 - 8) + ' q8 0 8 10 q0 -10 8 -10 H' + (px(Q3) - 10) + ' q10 0 10 -10', 'lin'); br.style.stroke = 'var(--brand-600)'; br.style.strokeWidth = 2.5;
    A.txt((px(Q1) + px(Q3)) / 2, by + 36, 'metà dei pinguini', 't-b').style.fontWeight = '700';
    A.txt(px(MN), YC + 36, 'minimo 2700 g', 't-n'); A.txt(px(MXV), YC + 36, 'massimo 6300 g', 't-n');
    // il valore oltre i baffi (non c'è nei dati: si disegna a tratteggio)
    S(svg, 'circle', { cx: 694, cy: YC, r: 7, fill: 'none', stroke: 'var(--ink-muted)', 'stroke-width': 2, 'stroke-dasharray': '3 3' });
    A.path('M694 ' + (YC - 12) + ' V' + (YC - 40), 'lin').style.strokeWidth = 1.5;
    A.txt(710, YC - 70, 'un valore oltre i baffi', 't-m', {}, 'end'); A.txt(710, YC - 52, 'si disegna come punto isolato', 't-m', {}, 'end');
    // asse
    var YA = 322; A.path('M' + px(2500) + ' ' + YA + ' H' + px(6500), 'lin').style.stroke = 'var(--ink-muted)';
    [3000, 4000, 5000, 6000].forEach(function (v) { A.path('M' + px(v) + ' ' + YA + ' v5', 'lin').style.strokeWidth = 1.5; A.txt(px(v), YA + 20, v, 't-m'); });
    A.txt(px(6500) - 4, YA + 20, 'g', 't-m', {}, 'end');
  });

  /* ===================== 2.7 · la codifica one-hot (schema) ===================== */
  costruisci('s-onehot', function (svg, A) {
    frecce(svg, 'oh');
    var Y0 = 70, RH = 44, X0 = 70, W1 = 160, X1 = 350, W2 = 118;
    var ISOLE = ['Torgersen', 'Biscoe', 'Dream', 'Biscoe'], COLS = ['isola_Biscoe', 'isola_Dream', 'isola_Torgersen'];
    A.box(X0, 30, W1, 32, 'fondo'); A.txt(X0 + W1 / 2, 51, 'isola', 't-mono');
    A.box(X0, Y0 - 8, W1, 4 * RH + 8, 'nodo').style.fill = 'var(--surface-000)';
    ISOLE.forEach(function (n, r) { A.txt(X0 + W1 / 2, Y0 + r * RH + RH / 2 + 4, n, 't-mono'); if (r) A.path('M' + X0 + ' ' + (Y0 + r * RH - 2) + ' H' + (X0 + W1), 'lin').style.strokeWidth = 1; });
    var fr = A.path('M' + (X0 + W1 + 18) + ' ' + (Y0 + 2 * RH) + ' H' + (X1 - 18), 'lin ok'); fr.setAttribute('marker-end', 'url(#oh-ok)'); fr.style.strokeWidth = 3;
    A.txt((X0 + W1 + X1) / 2, Y0 + 2 * RH - 12, 'one-hot', 't-b').style.fontWeight = '700';
    COLS.forEach(function (c, k) {
      var x = X1 + k * W2;
      A.box(x, 30, W2 - 6, 32, 'fondo'); A.txt(x + W2 / 2 - 3, 51, c, 't-mono').style.fontSize = '13px';
      A.box(x, Y0 - 8, W2 - 6, 4 * RH + 8, 'nodo').style.fill = 'var(--surface-000)';
    });
    ISOLE.forEach(function (n, r) {
      COLS.forEach(function (c, k) {
        var uno = c === 'isola_' + n, x = X1 + k * W2 + W2 / 2 - 3, y = Y0 + r * RH + RH / 2;
        if (uno) { var b = A.box(x - 26, y - 15, 52, 30, 'nodo evid'); b.setAttribute('rx', 15); A.txt(x, y + 6, '1', 't-b').style.fontWeight = '700'; }
        else A.txt(x, y + 5, '0', 't-m');
      });
    });
    A.txt(360, 262, 'in ogni riga un solo 1: la colonna della categoria giusta', 't-m');
  });

  /* ===================== 2.4 · media e mediana (widget) ===================== */
  function numI(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d).replace('.', ','); }
  W.registra('mediamediana', function (el) {
    var b = W.base(el, 'Prova tu · media e mediana', '7 punti');
    var X0 = 40, X1 = 680, LY = 170, INIZ = [38, 42, 45, 47, 50, 53, 58];
    var vals = INIZ.slice(), estremo = false, trascina = -1;
    function badge(t) { el.querySelector('.wid-badge').textContent = t; }
    var bAgg = W.bottone('Aggiungi un valore estremo', function () {
      estremo = !estremo; if (estremo) vals.push(100); else vals.pop();
      bAgg.textContent = estremo ? 'Togli il valore estremo' : 'Aggiungi un valore estremo'; badge(vals.length + ' punti'); disegna(true);
    }, 'primario');
    var bRip = W.bottone('Rimetti i valori', function () { vals = INIZ.slice(); estremo = false; bAgg.textContent = 'Aggiungi un valore estremo'; badge('7 punti'); disegna(false); });
    b.ctrl.appendChild(W.h('div', { 'class': 'wid-gruppo' }, [bAgg, bRip]));
    var svg = W.s('svg', { viewBox: '0 0 720 250', role: 'img', 'aria-label': 'Linea dei numeri da 0 a 100 con punti trascinabili, la media e la mediana' });
    svg.style.touchAction = 'none'; el.appendChild(svg); b.chiudi();
    function px(v) { return X0 + v / 100 * (X1 - X0); }
    function sposta(ev) { var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 720; return Math.max(0, Math.min(100, (x - X0) / (X1 - X0) * 100)); }
    S(svg, 'path', { d: 'M' + X0 + ' ' + LY + ' H' + X1, stroke: 'var(--ink-muted)', 'stroke-width': 3, 'stroke-linecap': 'round' });
    for (var t = 0; t <= 100; t += 20) { S(svg, 'path', { d: 'M' + px(t) + ' ' + (LY + 8) + ' v8', stroke: 'var(--ink-muted)', 'stroke-width': 1.5 }); S(svg, 'text', { x: px(t), y: LY + 36, 'text-anchor': 'middle', 'class': 't-m' }, t); }
    var gMed = S(svg, 'g', {}), gMd = S(svg, 'g', {}), gP = S(svg, 'g', {});
    var tri = S(gMed, 'path', { fill: AMBRA, stroke: 'var(--ink)', 'stroke-width': 1.5 }), lMed = S(gMed, 'path', { stroke: AMBRA, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    var tMed = S(gMed, 'text', { 'class': 't-n', 'text-anchor': 'start', 'font-weight': 700 });
    var dia = S(gMd, 'path', { fill: VERDE, stroke: 'var(--ink)', 'stroke-width': 1.5 }), lMd = S(gMd, 'path', { stroke: VERDE, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    var tMd = S(gMd, 'text', { 'class': 't-n', 'text-anchor': 'end', 'font-weight': 700 });
    var tEst = S(svg, 'text', { x: px(100), y: LY - 24, 'text-anchor': 'end', 'class': 't-e' }, 'valore estremo'); tEst.style.opacity = 0;
    var cerchi = [];
    function cerchio(i) {
      var c = S(gP, 'circle', { cx: 0, cy: LY, r: 11, fill: i === 7 ? 'var(--errore-ink)' : 'var(--ink-soft)', stroke: 'var(--surface-000)', 'stroke-width': 2, tabindex: 0, role: 'slider', 'aria-label': 'punto ' + (i + 1), 'aria-valuemin': 0, 'aria-valuemax': 100 });
      c.style.cursor = 'grab';
      c.addEventListener('pointerdown', function (e) { e.preventDefault(); trascina = i; try { c.setPointerCapture(e.pointerId); } catch (x) {} c.style.cursor = 'grabbing'; });
      c.addEventListener('pointermove', function (e) { if (trascina === i) { vals[i] = sposta(e); disegna(); } });
      c.addEventListener('pointerup', function () { trascina = -1; c.style.cursor = 'grab'; });
      c.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); vals[i] = Math.max(0, Math.min(100, vals[i] + d)); disegna(); } });
      cerchi[i] = c; return c;
    }
    for (var i0 = 0; i0 < 7; i0++) cerchio(i0);
    function disegna(msg) {
      var n = vals.length, somma = 0; vals.forEach(function (v) { somma += v; });
      var media = somma / n, ord = vals.slice().sort(function (a, b_) { return a - b_; }), med = n % 2 ? ord[(n - 1) / 2] : (ord[n / 2 - 1] + ord[n / 2]) / 2;
      if (estremo && !cerchi[7]) cerchio(7);
      if (cerchi[7]) cerchi[7].style.display = estremo ? '' : 'none';
      cerchi.forEach(function (c, i) { if (vals[i] != null) { c.setAttribute('cx', px(vals[i]).toFixed(1)); c.setAttribute('aria-valuenow', Math.round(vals[i])); } });
      tEst.style.opacity = estremo ? 1 : 0;
      var xm = px(media), xd = px(med);
      tri.setAttribute('d', 'M' + (xm - 10) + ' ' + (LY - 50) + ' H' + (xm + 10) + ' L' + xm + ' ' + (LY - 30) + ' Z'); lMed.setAttribute('d', 'M' + xm + ' ' + (LY - 30) + ' V' + (LY - 12));
      tMed.setAttribute('x', xm + 16); tMed.setAttribute('y', LY - 50); tMed.textContent = 'media ' + numI(media, 1);
      dia.setAttribute('d', 'M' + xd + ' ' + (LY - 108) + ' l10 12 l-10 12 l-10 -12 Z'); lMd.setAttribute('d', 'M' + xd + ' ' + (LY - 84) + ' V' + (LY - 12));
      tMd.setAttribute('x', xd - 16); tMd.setAttribute('y', LY - 92); tMd.textContent = 'mediana ' + numI(med, 1);
      b.dica(msg === true && estremo ? 'Un solo punto a 100: la media è salita a ' + numI(media, 1) + ', la mediana a ' + numI(med, 1) + '.' :
             msg === false ? 'Valori rimessi come all’inizio.' : 'Trascina i punti: la mediana è il valore di mezzo, la media è sensibile ai punti lontani.', msg === true && estremo ? 'att' : '');
    }
    disegna();
  });

  /* ===================== 2.4 · quanto vale r? (widget) ===================== */
  W.registra('correlazione', function (el) {
    var b = W.base(el, 'Prova tu · quanto vale r?', 'r = 0,00');
    var N = 60, X0 = 90, X1 = 650, Y0 = 250, Y1 = 20, r_ = K.rnd(23), px_ = [], zz = [], i;
    function gauss() { return Math.sqrt(-2 * Math.log(r_() || 1e-6)) * Math.cos(2 * Math.PI * r_()); }
    for (i = 0; i < N; i++) { px_.push(gauss()); zz.push(gauss()); }
    function std(a) { var m = 0, s = 0; a.forEach(function (v) { m += v; }); m /= a.length; a.forEach(function (v) { s += (v - m) * (v - m); }); s = Math.sqrt(s / a.length); return a.map(function (v) { return (v - m) / s; }); }
    var XS = std(px_), Z0 = std(zz), cz = 0; XS.forEach(function (v, k) { cz += v * Z0[k]; }); cz /= N;
    var ZR = std(Z0.map(function (v, k) { return v - cz * XS[k]; }));      // la parte di z non legata a x: così r è esattamente quello del cursore
    var r = 0, pinguini = false;
    var cur = W.cursore('r', -1, 1, 0, 0.01, function (v) { r = v; disegna(); }, function (v) { return numI(v, 2); });
    var bPin = W.bottone('Pinguini', function () { pinguini = !pinguini; cur.input.disabled = pinguini; bPin.textContent = pinguini ? 'Nuvola di prova' : 'Pinguini'; disegna(); }, 'primario');
    b.ctrl.appendChild(cur); b.ctrl.appendChild(bPin);
    var svg = W.s('svg', { viewBox: '0 0 720 300', role: 'img', 'aria-label': 'Nuvola di punti: il cursore cambia il coefficiente di correlazione' }); el.appendChild(svg); b.chiudi();
    S(svg, 'path', { d: 'M' + X0 + ' ' + Y0 + ' V' + Y1 + ' M' + X0 + ' ' + Y0 + ' H' + X1, stroke: 'var(--ink-muted)', 'stroke-width': 2, fill: 'none' });
    var nx = S(svg, 'text', { x: (X0 + X1) / 2, y: 290, 'text-anchor': 'middle', 'class': 't' }), ny = S(svg, 'text', { 'text-anchor': 'middle', 'class': 't', transform: 'translate(40,135) rotate(-90)' });
    var ticks = S(svg, 'g', {});
    var gP = S(svg, 'g', {}), P = [], PG = [];
    for (i = 0; i < N; i++) P.push(S(gP, 'circle', { r: 5.5, fill: VERDE, 'fill-opacity': .85, stroke: 'var(--surface-000)', 'stroke-width': 1 }));
    for (i = 0; i < PING.length; i++) PG.push(S(gP, 'circle', { r: 3.8, fill: VERDE, 'fill-opacity': .7, stroke: 'var(--surface-000)', 'stroke-width': .6 }));
    var FR = PING.map(function (q) { return q[3]; }), MA = PING.map(function (q) { return q[4]; });
    function fx(v) { return X0 + (v - 165) / (235 - 165) * (X1 - X0); }
    function fy(v) { return Y0 - (v - 2500) / (6500 - 2500) * (Y0 - Y1); }
    function disegna() {
      var rv = pinguini ? corr(PING.map(function (q) { return [q[3], q[4]]; })) : r;
      ticks.textContent = '';
      if (pinguini) {
        PG.forEach(function (c, k) { c.style.display = ''; c.setAttribute('cx', fx(FR[k]).toFixed(1)); c.setAttribute('cy', fy(MA[k]).toFixed(1)); });
        P.forEach(function (c) { c.style.display = 'none'; });
        [170, 190, 210, 230].forEach(function (v) { S(ticks, 'text', { x: fx(v), y: Y0 + 20, 'text-anchor': 'middle', 'class': 't-m' }, v); });
        [3000, 4000, 5000, 6000].forEach(function (v) { S(ticks, 'text', { x: X0 - 8, y: fy(v) + 4, 'text-anchor': 'end', 'class': 't-m' }, v); });
        nx.textContent = 'lunghezza della pinna (mm)'; ny.textContent = 'massa (g)';
      } else {
        PG.forEach(function (c) { c.style.display = 'none'; });
        P.forEach(function (c, k) {
          var x = XS[k], y = r * XS[k] + Math.sqrt(Math.max(0, 1 - r * r)) * ZR[k];
          c.style.display = ''; c.setAttribute('cx', (X0 + (Math.max(-3, Math.min(3, x)) + 3) / 6 * (X1 - X0)).toFixed(1)); c.setAttribute('cy', (Y0 - (Math.max(-3, Math.min(3, y)) + 3) / 6 * (Y0 - Y1)).toFixed(1));
        });
        nx.textContent = 'una colonna'; ny.textContent = 'l’altra colonna';
      }
      el.querySelector('.wid-badge').textContent = 'r = ' + numI(rv, 2);
      var dice = Math.abs(rv) > .95 ? 'i punti stanno quasi su una retta' : Math.abs(rv) > .6 ? 'si vede una tendenza, ma con molta dispersione' : Math.abs(rv) > .2 ? 'una tendenza debole' : 'nessun legame lungo una retta';
      b.dica(pinguini ? 'Pinguini veri: più la pinna è lunga, più il pinguino pesa. r = ' + numI(rv, 2) + ' (' + dice + ').' : 'r = ' + numI(rv, 2) + (rv > .005 ? ': quando una colonna cresce, cresce anche l’altra; ' : rv < -.005 ? ': quando una cresce, l’altra diminuisce; ' : ': ') + dice + '.', pinguini ? 'ok' : '');
    }
    disegna();
  });

  /* ===================== 2.6 · trova i problemi (widget) ===================== */
  /* 200 case inventate (città, superficie m², locali, età dell'edificio, prezzo in migliaia di €) con sei problemi nascosti:
     una riga ripetuta, 80 età mancanti (soprattutto nelle case vecchie), 1200 m² invece di 120, la città scritta in tre modi,
     un'età di 1965 anni, solo 4 case di Napoli. Si scopre ciascuno cliccando dove si vede, in una delle cinque schede. */
  var TP_PROB = [
    ['dup', 'Righe ripetute', 'le righe 3 e 4 sono identiche: la stessa casa inserita due volte.'],
    ['man', 'Valori mancanti', '80 età su 200 sono vuote (il 40%), e mancano soprattutto nelle case vecchie.'],
    ['out', 'Outlier', 'una casa di 1200 m² con un prezzo da 120 m²: quasi certamente uno zero in più.'],
    ['cit', 'Incoerenza nei nomi', 'la stessa città scritta in tre modi, Milano, milano e MI: per il computer sono tre città.'],
    ['eta', 'Incoerenza: valore impossibile', 'un edificio di 1965 anni: è l’anno di costruzione scritto al posto dell’età.'],
    ['nap', 'Bias di campionamento', 'solo 4 case di Napoli su 200: se il modello servirà anche lì, ne ha viste troppo poche.']
  ];
  var CASE = (function () {
    var r = K.rnd(97), i, a = [];
    function g() { return Math.sqrt(-2 * Math.log(r() || 1e-6)) * Math.cos(2 * Math.PI * r()); }
    var cit = [], k;
    for (k = 0; k < 105; k++) cit.push('Milano'); for (k = 0; k < 83; k++) cit.push('Roma');
    cit = cit.concat(['Napoli', 'Napoli', 'Napoli', 'Napoli', 'milano', 'milano', 'milano', 'milano', 'milano', 'MI', 'MI', 'MI']);
    for (i = cit.length - 1; i > 0; i--) { k = Math.floor(r() * (i + 1)); var t = cit[i]; cit[i] = cit[k]; cit[k] = t; }
    var PPM = { Milano: 5.2, milano: 5.2, MI: 5.2, Roma: 3.9, Napoli: 2.9 };
    for (i = 0; i < 200; i++) {
      var sup = Math.round(Math.max(38, Math.min(210, 92 + 32 * g()))), eta = Math.round(Math.max(2, Math.min(105, 42 + 24 * g())));
      var loc = Math.max(1, Math.min(7, Math.round(sup / 27 + .5 * g())));
      var pr = Math.round(sup * PPM[cit[i]] * (1.12 - eta * .004) * (1 + .1 * g()));
      a.push({ c: cit[i], s: sup, l: loc, e: eta, p: pr, ord: eta + 18 * g() });
    }
    var vecchie = a.map(function (x, j) { return j; }).filter(function (j) { return [0, 2, 3, 5, 57, 121].indexOf(j) < 0; }).sort(function (x, y) { return a[y].ord - a[x].ord; });
    vecchie.slice(0, 79).forEach(function (j) { a[j].e = null; });
    a[5].e = null;                                                               // nelle prime righe c'è una cella vuota
    a[3] = Object.assign({}, a[2]);                                              // la riga ripetuta (righe 3 e 4)
    a[57].s = 1200; a[57].p = Math.round(120 * PPM[a[57].c] * (1.12 - (a[57].e || 40) * .004)); a[57].l = 4;
    a[121].e = 1965;
    return a;
  })();
  W.registra('trovaproblemi', function (el) {
    var b = W.base(el, 'Prova tu · trova i problemi', '0 su 6');
    var trovati = {}, scheda = 'tab', col = 's';
    var tabs = W.scelta([['tab', 'Struttura'], ['ria', 'Riassunto'], ['col', 'Una variabile'], ['due', 'Due variabili'], ['coe', 'Coerenza']], scheda, function (k) { scheda = k; vista(); });
    b.ctrl.appendChild(tabs);
    b.ctrl.appendChild(W.bottone('Ricomincia', function () { trovati = {}; segna(); vista(); b.dica('Ricominciamo: sei problemi da trovare.'); }));
    var corpo = W.h('div', { 'class': 'tp-corpo' }), area = W.h('div', { 'class': 'tp-vista' }), lista = W.h('ol', { 'class': 'tp-lista', 'aria-label': 'Problemi trovati' });
    corpo.appendChild(area); corpo.appendChild(lista); el.appendChild(corpo); b.chiudi();
    function segna() {
      lista.textContent = '';
      TP_PROB.forEach(function (q) {
        var ok = trovati[q[0]];
        lista.appendChild(W.h('li', { 'class': ok ? 'si' : '' }, [W.h('b', { testo: ok ? q[1] : '?' }), ok ? W.h('span', { testo: q[2][0].toUpperCase() + q[2].slice(1) }) : W.h('span', { testo: 'Problema ancora da trovare' })]));
      });
      var n = Object.keys(trovati).length;
      el.querySelector('.wid-badge').textContent = n + ' su 6';
    }
    function clic(d, normale) {
      return function () {
        if (!d) { b.dica(normale || 'Qui non c’è niente di strano.', ''); return; }
        var q = TP_PROB.filter(function (x) { return x[0] === d; })[0];
        if (trovati[d]) { b.dica('Già trovato: ' + q[1].toLowerCase() + '.', ''); return; }
        trovati[d] = true; segna(); vista();
        var n = Object.keys(trovati).length;
        b.dica(n === 6 ? 'Tutti e sei trovati! Nel 2.7 vediamo come si sistemano.' : 'Trovato: ' + q[1].toLowerCase() + '. ' + q[2][0].toUpperCase() + q[2].slice(1), 'ok');
      };
    }
    function x_(node, d, normale) { node.classList.add('tp-x'); node.setAttribute('tabindex', '0'); node.setAttribute('role', 'button'); var f = clic(d, normale); node.onclick = function (e) { if (e) e.stopPropagation(); f(); }; node.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); node.onclick(); } }; if (d && trovati[d]) node.classList.add('tp-ok'); return node; }
    function num(v) { return v == null ? '' : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    function tabella(intest, righe) {
      var t = W.h('table', { 'class': 'tp-tab' }), tr = W.h('tr');
      intest.forEach(function (h) { tr.appendChild(W.h('th', { testo: h })); }); t.appendChild(tr);
      righe.forEach(function (r) { t.appendChild(r); }); return t;
    }
    function svgVista(vb, aria) { var s = W.s('svg', { viewBox: vb, role: 'img', 'aria-label': aria }); area.appendChild(s); return s; }
    function vista() {
      area.textContent = '';
      if (scheda === 'tab') {
        var R = CASE.slice(0, 8).map(function (c, i) {
          var tr = W.h('tr'); tr.appendChild(W.h('td', { testo: i + 1 }));
          [c.c, c.s, c.l, c.e == null ? '' : c.e, num(c.p)].forEach(function (v, j) {
            var td = W.h('td', { testo: v === '' ? '—' : String(v) });
            if (j === 3 && v === '') x_(td, 'man');
            if (j === 0 && (v === 'milano' || v === 'MI')) x_(td, 'cit');
            tr.appendChild(td);
          });
          return x_(tr, i === 2 || i === 3 ? 'dup' : '', 'Riga ' + (i + 1) + ': niente di strano.');
        });
        area.appendChild(tabella(['', 'città', 'superficie (m²)', 'locali', 'età (anni)', 'prezzo (migliaia di €)'], R)).classList.add('prime');
        area.appendChild(W.h('p', { 'class': 'tp-nota', testo: 'Le prime 8 righe di 200. Clicca su una riga o su una cella che ti sembra strana.' }));
      } else if (scheda === 'ria') {
        function col_(nome, f, fmt) {
          var v = CASE.map(f).filter(function (x) { return x != null; }), s = 0; v.forEach(function (x) { s += x; });
          return [nome, v.length, 200 - v.length, Math.min.apply(null, v), Math.max.apply(null, v), Math.round(s / v.length)];
        }
        var righe = [col_('superficie (m²)', function (c) { return c.s; }), col_('locali', function (c) { return c.l; }), col_('età (anni)', function (c) { return c.e; }), col_('prezzo (migliaia di €)', function (c) { return c.p; })];
        var R2 = righe.map(function (r) {
          var tr = W.h('tr'); tr.appendChild(W.h('th', { testo: r[0] }));
          r.slice(1).forEach(function (v, j) {
            var td = W.h('td', { testo: num(v) }), d = '';
            if (r[0].indexOf('età') === 0 && j === 1) d = 'man';
            if (r[0].indexOf('età') === 0 && j === 3) d = 'eta';
            if (r[0].indexOf('superficie') === 0 && j === 3) d = 'out';
            tr.appendChild(x_(td, d, 'Questo numero è plausibile.'));
          });
          return tr;
        });
        var tc = W.h('tr'); tc.appendChild(W.h('th', { testo: 'città' }));
        var cv = {}; CASE.forEach(function (c) { cv[c.c] = 1; });
        tc.appendChild(W.h('td', { testo: '200' })); tc.appendChild(x_(W.h('td', { testo: '0' }), '', 'Nessuna città manca.'));
        tc.appendChild(x_(W.h('td', { colspan: 3, testo: Object.keys(cv).length + ' valori distinti' }), 'cit'));
        R2.push(tc);
        area.appendChild(tabella(['colonna', 'valori', 'mancanti', 'minimo', 'massimo', 'media'], R2));
        area.appendChild(W.h('p', { 'class': 'tp-nota', testo: 'Un numero per ogni colonna. Clicca su quelli che non tornano.' }));
      } else if (scheda === 'col') {
        var sc = W.scelta([['s', 'Superficie'], ['p', 'Prezzo'], ['c', 'Città']], col, function (k) { col = k; vista(); });
        sc.classList.add('tp-sotto'); area.appendChild(sc);
        var s3 = svgVista('0 0 640 260', 'Distribuzione di una colonna');
        var X0 = 60, X1 = 620, Y0 = 220, Y1 = 20;
        S(s3, 'path', { d: 'M' + X0 + ' ' + Y1 + ' V' + Y0 + ' H' + X1, stroke: 'var(--ink-muted)', 'stroke-width': 1.5, fill: 'none' });
        if (col === 'c') {
          var cnt = {}, ordine = ['Milano', 'Roma', 'Napoli', 'milano', 'MI'];
          CASE.forEach(function (c) { cnt[c.c] = (cnt[c.c] || 0) + 1; });
          ordine.forEach(function (nome, i) {
            var h = cnt[nome] / 110 * (Y0 - Y1), x = X0 + 30 + i * 110;
            var g = S(s3, 'g', {});
            S(g, 'rect', { x: x, y: Y0 - h, width: 70, height: Math.max(h, 2), fill: VERDE, rx: 3 });
            S(g, 'rect', { x: x - 10, y: Y1, width: 90, height: Y0 - Y1, fill: 'transparent' });
            S(g, 'text', { x: x + 35, y: Y0 - h - 6, 'text-anchor': 'middle', 'class': 't-n' }, cnt[nome]);
            S(g, 'text', { x: x + 35, y: Y0 + 20, 'text-anchor': 'middle', 'class': 't-n' }, nome);
            x_(g, nome === 'Napoli' ? 'nap' : (nome === 'milano' || nome === 'MI') ? 'cit' : '', 'Molte case di ' + nome + ': niente di strano.');
          });
          S(s3, 'text', { x: (X0 + X1) / 2, y: 256, 'text-anchor': 'middle', 'class': 't-m' }, 'numero di case per città');
        } else {
          var f = col === 's' ? function (c) { return c.s; } : function (c) { return c.p; };
          var max = col === 's' ? 1250 : 1000, nb = col === 's' ? 50 : 25, w = max / nb, cont = [];
          for (var i = 0; i < nb; i++) cont.push(0);
          CASE.forEach(function (c) { cont[Math.min(nb - 1, Math.floor(f(c) / w))]++; });
          var top = Math.max.apply(null, cont);
          cont.forEach(function (n, i) {
            if (!n) return;
            var h = n / top * (Y0 - Y1 - 10), x = X0 + i * (X1 - X0) / nb;
            var g = S(s3, 'g', {});
            S(g, 'rect', { x: x + 1, y: Y0 - Math.max(h, 3), width: (X1 - X0) / nb - 2, height: Math.max(h, 3), fill: VERDE });
            S(g, 'rect', { x: x, y: Y1, width: (X1 - X0) / nb, height: Y0 - Y1, fill: 'transparent' });
            x_(g, col === 's' && i * w >= 1000 ? 'out' : '', 'Una fascia di valori normale.');
          });
          for (var t = 0; t <= max; t += 250) S(s3, 'text', { x: X0 + t / max * (X1 - X0), y: Y0 + 20, 'text-anchor': 'middle', 'class': 't-m' }, num(t));
          S(s3, 'text', { x: (X0 + X1) / 2, y: 256, 'text-anchor': 'middle', 'class': 't-m' }, col === 's' ? 'superficie (m²)' : 'prezzo (migliaia di €)');
        }
        area.appendChild(W.h('p', { 'class': 'tp-nota', testo: 'Clicca su una barra che non ti convince.' }));
      } else if (scheda === 'due') {
        var s4 = svgVista('0 0 640 280', 'Diagramma a dispersione: superficie e prezzo delle case');
        var A0 = 70, A1 = 620, B0 = 240, B1 = 15;
        function sx(v) { return A0 + v / 1250 * (A1 - A0); }
        function sy(v) { return B0 - v / 1300 * (B0 - B1); }
        S(s4, 'path', { d: 'M' + A0 + ' ' + B1 + ' V' + B0 + ' H' + A1, stroke: 'var(--ink-muted)', 'stroke-width': 1.5, fill: 'none' });
        [0, 250, 500, 750, 1000, 1250].forEach(function (v) { S(s4, 'text', { x: sx(v), y: B0 + 18, 'text-anchor': 'middle', 'class': 't-m' }, num(v)); });
        [0, 500, 1000].forEach(function (v) { S(s4, 'text', { x: A0 - 8, y: sy(v) + 4, 'text-anchor': 'end', 'class': 't-m' }, num(v)); });
        S(s4, 'text', { x: (A0 + A1) / 2, y: 274, 'text-anchor': 'middle', 'class': 't-m' }, 'superficie (m²)');
        S(s4, 'text', { 'text-anchor': 'middle', 'class': 't-m', transform: 'translate(18,128) rotate(-90)' }, 'prezzo (migliaia di €)');
        var fondo = S(s4, 'rect', { x: A0, y: B1, width: A1 - A0, height: B0 - B1, fill: 'transparent' });
        x_(fondo, '', 'Questi punti seguono l’andamento: case più grandi, prezzi più alti.');
        CASE.forEach(function (c, i) {
          var p = S(s4, 'circle', { cx: sx(c.s).toFixed(1), cy: sy(c.p).toFixed(1), r: i === 57 ? 7 : 4.5, fill: VERDE, 'fill-opacity': .7, stroke: 'var(--surface-000)', 'stroke-width': 1 });
          if (i === 57) x_(p, 'out');
          else x_(p, '', 'Questa casa segue l’andamento delle altre.');
        });
        area.appendChild(W.h('p', { 'class': 'tp-nota', testo: 'Ogni punto è una casa. Clicca su ciò che non torna.' }));
      } else {
        var regole = [
          ['La superficie è maggiore di 0', function (c) { return c.s > 0; }, ''],
          ['L’età è tra 0 e 300 anni', function (c) { return c.e == null || (c.e >= 0 && c.e <= 300); }, 'eta'],
          ['Il prezzo è maggiore di 0', function (c) { return c.p > 0; }, ''],
          ['La città è Milano, Roma o Napoli', function (c) { return ['Milano', 'Roma', 'Napoli'].indexOf(c.c) >= 0; }, 'cit'],
          ['Ogni locale ha almeno 10 m²', function (c) { return c.s >= 10 * c.l; }, '']
        ];
        var R5 = regole.map(function (rg) {
          var fuori = CASE.filter(function (c) { return !rg[1](c); }).length;
          var tr = W.h('tr', {}, [W.h('td', { testo: rg[0] }), W.h('td', { 'class': fuori ? 'tp-no' : 'tp-si', testo: fuori ? fuori + (fuori === 1 ? ' riga fuori' : ' righe fuori') : 'rispettata' })]);
          return x_(tr, fuori ? rg[2] : '', 'Questa regola è rispettata da tutte le righe.');
        });
        area.appendChild(tabella(['regola', 'righe che non la rispettano'], R5));
        area.appendChild(W.h('p', { 'class': 'tp-nota', testo: 'Le regole che i dati devono rispettare. Clicca su quelle che non tornano.' }));
      }
    }
    segna(); vista();
    b.dica('Sei problemi sono nascosti in 200 case. Esplora le cinque schede e clicca su ciò che ti sembra strano.');
  });

})();
