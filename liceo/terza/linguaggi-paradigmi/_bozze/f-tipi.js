/* Scena tolta dal capitolo 1 (18/11/2026), per il capitolo 3: un testo dove serve un numero (tipizzazione). Usa codice() e banda() di js_cap01_scene.js. */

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
