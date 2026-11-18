/* Capitolo 1 · I linguaggi di programmazione — animazioni a passi: compilatore e interprete (1.4), un testo dove serve un numero (1.5) */

  var MONO = 'var(--font-mono)';
  /* Riga di codice in carattere a spaziatura fissa */
  function codice(A, x, y, t, o, cls, dim) {
    var e = A.txt(x, y, t, cls || 't-mono', o, 'start');
    e.style.fontFamily = MONO; e.style.fontSize = (dim || 12.5) + 'px';
    return e;
  }
  /* Banda colorata dietro una riga: ok (verde chiaro), err (rosso chiaro), spenta (grigio) */
  function banda(A, x, y, w, h, tono, o) {
    var b = A.box(x, y, w, h, 'nodo', o);
    b.style.fill = { ok: 'var(--brand-100)', err: 'var(--errore-bg)', spenta: 'var(--surface-200)' }[tono];
    b.style.stroke = 'none'; b.setAttribute('rx', 3);
    return b;
  }

  /* ===================== 1.4 · lo stesso programma, compilato e interpretato ===================== */
  costruisci('f-compila', function (svg, A) {
    var PROG = ['stampa "Inizio"', 'a = 2 + 3', 'stampa a', 'stampa b', 'stampa "Fine"'];
    var YR = function (i) { return 70 + i * 22; };                    // linea di base della riga i del programma
    var YO = function (i) { return 226 + i * 22; };                   // linea di base della riga i dell'output

    function corsia(x0, titolo, bande) {
      var f = A.box(x0, 8, 340, 334, 'fondo'); f.style.fill = 'var(--surface-000)'; f.style.stroke = 'var(--border-strong)'; f.style.strokeWidth = 1.5;
      A.txt(x0 + 170, 32, titolo, 't-eti');
      A.box(x0 + 20, 46, 300, 122, 'nodo').style.fill = 'var(--surface-100)';
      bande(x0 + 18);                                                 // le bande stanno dietro il testo del programma
      PROG.forEach(function (r, i) {
        A.txt(x0 + 36, YR(i), String(i + 1), 't-s', {}, 'end');
        if (i === 3) {                                                // la riga 4 cambia al passo 6
          codice(A, x0 + 50, YR(i), r, { f: 5 });
          codice(A, x0 + 50, YR(i), 'stampa a * 2', { p: 6 });
        } else codice(A, x0 + 50, YR(i), r);
      });
      A.txt(x0 + 20, 194, 'OUTPUT', 't-s', {}, 'start');
      A.box(x0 + 20, 202, 300, 98, 'nodo').style.fill = 'var(--surface-000)';
    }
    corsia(10, 'COMPILATORE', function (x) {
      for (var i = 0; i < 5; i++) banda(A, x, YR(i) - 15, 300, 20, 'ok', { p: 1, f: 1, r: i * 120 }).style.fillOpacity = .9;   // legge tutto (passo 1)
      banda(A, x, YR(3) - 15, 300, 20, 'err', { p: 2, f: 5 });                                                                   // trova l'errore (passo 2)
    });
    corsia(370, 'INTERPRETE', function (x) {
      banda(A, x, YR(0) - 15, 300, 20, 'ok', { p: 3, f: 3 });                                                                    // una riga alla volta
      banda(A, x, YR(1) - 15, 300, 20, 'ok', { p: 4, f: 4 });
      banda(A, x, YR(2) - 15, 300, 20, 'ok', { p: 4, f: 4, r: 500 });
      banda(A, x, YR(3) - 15, 300, 20, 'err', { p: 5, f: 5 });                                                                   // si ferma alla riga 4
      banda(A, x, YR(4) - 15, 300, 20, 'spenta', { p: 5, f: 5 });
    });

    /* compilatore: legge tutto (passo 1), trova l'errore (passo 2), corretto produce l'eseguibile (passo 6) */
    codice(A, 40, YO(0), 'errore alla riga 4: b non esiste', { p: 2, f: 5 }, 't-e');
    codice(A, 40, 326, 'nessun eseguibile prodotto', { p: 2, f: 5 }, 't-e', 13);
    ['Inizio', '5', '10', 'Fine'].forEach(function (t, i) { codice(A, 40, YO(i), t, { p: 6, r: i * 260 }); });
    A.txt(180, 322, 'programma.exe prodotto', 't-b', { p: 6 });
    A.txt(180, 338, 'gira anche senza il compilatore', 't-m', { p: 6, r: 300 });

    /* interprete: una riga alla volta (passi 3 e 4), si ferma alla riga 4 (passo 5), poi corretto (passo 6) */
    codice(A, 400, YO(0), 'Inizio', { p: 3 });
    codice(A, 400, YO(1), '5', { p: 4, r: 900 });
    codice(A, 400, YO(2), 'errore alla riga 4: b non esiste', { p: 5, f: 5, r: 300 }, 't-e');
    A.txt(540, 330, 'si ferma: la riga 5 non parte', 't-e', { p: 5, f: 5, r: 300 });
    ['10', 'Fine'].forEach(function (t, i) { codice(A, 400, YO(2 + i), t, { p: 6, r: i * 260 }); });
    A.txt(540, 322, 'l’interprete serve', 't-m', { p: 6 });
    A.txt(540, 338, 'a ogni esecuzione', 't-m', { p: 6, r: 300 });
  });

  /* ===================== 1.5 · un testo dove serve un numero ===================== */
  costruisci('f-tipi', function (svg, A) {
    function corsia(x0, titolo, tag, banda_) {
      var f = A.box(x0, 8, 232, 314, 'fondo'); f.style.fill = 'var(--surface-000)'; f.style.stroke = 'var(--border-strong)'; f.style.strokeWidth = 1.5;
      A.txt(x0 + 116, 32, titolo, 't-eti');
      A.txt(x0 + 116, 50, tag, 't-m');
      A.box(x0 + 12, 62, 208, 88, 'nodo').style.fill = 'var(--surface-100)';
      banda_();                                                       // le bande stanno dietro il testo del codice
      A.txt(x0 + 12, 168, 'RISULTATO', 't-s', {}, 'start');
      A.box(x0 + 12, 176, 208, 136, 'nodo').style.fill = 'var(--surface-000)';
    }
    corsia(8, 'JAVA', 'statica · forte', function () { banda(A, 20, 73, 188, 20, 'err', { p: 1 }).style.fillOpacity = .9; });
    corsia(244, 'PYTHON', 'dinamica · forte', function () {
        });
    corsia(480, 'JAVASCRIPT', 'dinamica · debole', function () { banda(A, 492, 73, 188, 20, 'ok', { p: 3 }); });

    /* Java: l'errore si trova prima di eseguire (passo 1) */
    codice(A, 30, 88, 'int x = "3";');
    codice(A, 24, 200, 'errore di compilazione:', { p: 1 }, 't-e', 12);
    codice(A, 24, 220, 'String non si può', { p: 1, r: 250 }, 't-m', 12);
    codice(A, 24, 238, 'convertire in int', { p: 1, r: 250 }, 't-m', 12);
    A.txt(124, 290, 'il programma non parte', 't-e', { p: 1, r: 500 });

    /* Python: esegue le righe prima, si ferma alla somma (passo 2) */
    codice(A, 266, 88, 'print("Inizio")');
    codice(A, 266, 108, 'x = "3"');
    codice(A, 266, 128, 'print(x + 5)');
    codice(A, 260, 200, 'Inizio', { p: 2 });
    codice(A, 260, 230, 'TypeError: can only', { p: 2, r: 1000 }, 't-e', 12);
    codice(A, 260, 248, 'concatenate str (not', { p: 2, r: 1000 }, 't-e', 12);
    codice(A, 260, 266, '"int") to str', { p: 2, r: 1000 }, 't-e', 12);

    /* JavaScript: converte da sé (passo 3) */
    codice(A, 502, 88, 'console.log("3" + 5)');
    var r = codice(A, 500, 236, '35', { p: 3 }, 't-mono', 30);
    A.txt(596, 290, 'nessun errore', 't-m', { p: 3, r: 400 });
  });
