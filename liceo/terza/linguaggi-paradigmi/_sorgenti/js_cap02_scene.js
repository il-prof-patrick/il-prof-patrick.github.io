/* Capitolo 2 · Dal programma all'esecuzione — animazioni a passi: le fasi della traduzione (2.1) e la pila delle chiamate (2.3) */

  var MONO = 'var(--font-mono)';
  /* Riga di codice in carattere a spaziatura fissa */
  function codice(A, x, y, t, o, cls, dim, anchor) {
    var e = A.txt(x, y, t, cls || 't-mono', o, anchor || 'start');
    e.style.fontFamily = MONO; e.style.fontSize = (dim || 12.5) + 'px';
    return e;
  }
  /* Banda colorata dietro una riga di codice */
  function banda(A, x, y, w, h, o) {
    var b = A.box(x, y, w, h, 'nodo', o);
    b.style.fill = 'var(--brand-100)'; b.style.stroke = 'none'; b.setAttribute('rx', 3);
    return b;
  }

  /* ===================== 2.1 · una riga attraversa le fasi della traduzione ===================== */
  costruisci('f-fasi', function (svg, A) {
    var TAPPE = ['1 · lessicale', '2 · sintattica', '3 · semantica', '4 · codice'];
    TAPPE.forEach(function (t, i) {                                   // le quattro tappe: la corrente si accende
      var x = 20 + i * 175;
      A.box(x, 8, 155, 34, 'nodo');
      A.box(x, 8, 155, 34, 'nodo evid', { p: i + 1, f: i + 1 });
      A.txt(x + 77, 30, t, 't-eti');
    });

    /* passo 0: la riga, ancora solo testo */
    var r0 = codice(A, 360, 200, 'z = x + y * 2', { f: 0 }, 't-mono', 34, 'middle');

    /* passo 1: i token, ciascuno con il suo tipo */
    var TOK = [['z', 'nome'], ['=', 'simbolo'], ['x', 'nome'], ['+', 'operatore'], ['y', 'nome'], ['*', 'operatore'], ['2', 'numero']];
    TOK.forEach(function (t, i) {
      var x = 100 + i * 78;
      A.box(x, 150, 58, 46, 'nodo evid', { p: 1, f: 1, r: i * 90 });
      codice(A, x + 29, 181, t[0], { p: 1, f: 1, r: i * 90 }, 't-mono', 24, 'middle');
      A.txt(x + 29, 222, t[1], 't-m', { p: 1, f: 1, r: 700 }).style.fontSize = '15px';
    });

    /* passi 2 e 3: l'albero sintattico */
    var N = { '=': [360, 92], 'z': [250, 170], '+': [470, 170], 'x': [400, 248], '*': [550, 248], 'y': [500, 326], '2': [600, 326] };
    [['=', 'z'], ['=', '+'], ['+', 'x'], ['+', '*'], ['*', 'y'], ['*', '2']].forEach(function (l, i) {
      var a = N[l[0]], b = N[l[1]];
      A.path('M' + a[0] + ' ' + (a[1] + 16) + ' L' + b[0] + ' ' + (b[1] - 16), 'lin', { p: 2, f: 3, r: 500 + i * 120 });
    });
    Object.keys(N).forEach(function (k, i) {
      var c = N[k];
      A.box(c[0] - 24, c[1] - 16, 48, 32, 'nodo evid', { p: 2, f: 3, r: i * 120 });
      codice(A, c[0], c[1] + 6, k, { p: 2, f: 3, r: i * 120 }, 't-mono', 20, 'middle');
    });
    /* passo 3: i controlli della semantica */
    ['x e y esistono', 'i tipi sono compatibili', 'z può ricevere il valore'].forEach(function (t, i) {
      A.txt(24, 258 + i * 28, '✓ ' + t, 't-b', { p: 3, f: 3, r: i * 500 }, 'start').style.fontSize = '16px';
    });

    /* passo 4: le istruzioni di arrivo (bytecode semplificato) */
    A.box(205, 62, 310, 280, 'nodo', { p: 4 }).style.fill = 'var(--surface-000)';
    A.txt(360, 86, 'BYTECODE (SEMPLIFICATO)', 't-eti', { p: 4 });
    ['carica x', 'carica y', 'carica 2', 'moltiplica', 'somma', 'memorizza in z'].forEach(function (t, i) {
      codice(A, 250, 130 + i * 34, String(i + 1), { p: 4, r: 300 + i * 220 }, 't-s', 12, 'end');
      codice(A, 262, 130 + i * 34, t, { p: 4, r: 300 + i * 220 }, 't-mono', 20);
    });
  });

  /* ===================== 2.3 · la pila delle chiamate ===================== */
  costruisci('f-pila', function (svg, A) {
    var CODICE = ['int quadrato(int n) {', '    return n * n;', '}', 'int somma_quadrati(int a, int b) {', '    return quadrato(a) + quadrato(b);', '}',
                  'int main(void) {', '    printf("%d", somma_quadrati(3, 4));', '}'];
    var YR = function (i) { return 66 + i * 24; };
    var RIGA = { 1: 7, 2: 4, 3: 1, 4: 4, 5: 1, 6: 4, 7: 7 };         // quale riga lavora a ogni passo
    A.txt(20, 30, 'CODICE', 't-s', {}, 'start');
    A.box(20, 38, 330, 238, 'nodo').style.fill = 'var(--surface-100)';
    for (var p in RIGA) banda(A, 24, YR(RIGA[p]) - 16, 322, 22, { p: +p, f: +p });
    CODICE.forEach(function (r, i) { codice(A, 34, YR(i), r, null, null, 13.5); });
    A.txt(20, 304, 'OUTPUT', 't-s', {}, 'start');
    A.box(20, 312, 330, 30, 'nodo').style.fill = 'var(--surface-000)';
    codice(A, 34, 333, '25', { p: 7 }, 't-mono', 16);

    /* lo stack: i blocchi si impilano dal basso */
    A.txt(545, 30, 'STACK', 't-s');
    var f = A.box(400, 38, 290, 304, 'fondo'); f.style.fill = 'var(--surface-000)'; f.style.stroke = 'var(--border-strong)'; f.style.strokeWidth = 1.5;
    A.txt(545, 68, 'in cima, la funzione in esecuzione', 't-m', { p: 1 }).style.fontSize = '14px';
    function blocco(y, nome, vars, da, a, attivi) {
      A.box(412, y, 266, 66, 'nodo', { p: da, f: a });
      attivi.forEach(function (p) { A.box(412, y, 266, 66, 'nodo evid', { p: p, f: p }); });
      codice(A, 428, y + 26, nome, { p: da, f: a }, 't-mono', 16);
      if (vars) codice(A, 428, y + 49, vars, { p: da, f: a }, 't-m', 14.5);
    }
    blocco(268, 'main', 'nessuna variabile', 1, 7, [1, 7]);
    blocco(196, 'somma_quadrati', 'a = 3    b = 4', 2, 6, [2, 4, 6]);
    blocco(124, 'quadrato', 'n = 3', 3, 3, [3]);
    blocco(124, 'quadrato', 'n = 4', 5, 5, [5]);
    A.txt(666, 244, '→ 9', 't-b', { p: 4, f: 5 }, 'end');
    A.txt(666, 244, '→ 9 + 16 = 25', 't-b', { p: 6, f: 6 }, 'end');
  });
