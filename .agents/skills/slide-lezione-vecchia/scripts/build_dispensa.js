#!/usr/bin/env node
/*
 * Genera la dispensa per gli studenti (.docx) coerente con lo stile delle slide.
 * Uso:  node build_dispensa.js dispensa.json output.docx
 * Formato del JSON: references/formato_json.md
 */
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, Header, Footer, PageNumber, TabStopType,
} = require("docx");

const C = {
  ink: "1F2937", testo: "1E293B", secondario: "475569",
  spiegazione: "1D4ED8", esempio: "6D28D9", esercizio: "C2410C", riepilogo: "15803D",
  tSpiegazione: "DBEAFE", tEsempio: "EDE9FE", tEsercizio: "FFEDD5", tRiepilogo: "DCFCE7", tAttenzione: "FEF3C7", attenzione: "92400E",
  codiceBg: "F8FAFC", bordo: "E2E8F0",
};
const PAGE_W = 11906, MARGIN = 1134, CONTENT_W = PAGE_W - 2 * MARGIN; // A4, margini 2 cm
const BODY = 24; // 12 pt

const numberingConfigs = [
  { reference: "punti", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] },
];
let nLista = 0;
function nuovaListaNumerata() {
  const ref = "numeri" + (++nLista);
  numberingConfigs.push({ reference: ref, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] });
  return ref;
}

// **grassetto** e `codice` inline
function runs(testo, base = {}) {
  return String(testo).split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map(p => {
    if (p.startsWith("**")) return new TextRun({ text: p.slice(2, -2), bold: true, ...base });
    if (p.startsWith("`")) return new TextRun({ text: p.slice(1, -1), font: "Courier New", size: 21, ...base });
    return new TextRun({ text: p, ...base });
  });
}
const par = (testo, o = {}) => new Paragraph({ children: runs(testo, o.run || {}), spacing: { after: 140, line: 312 }, ...o.p });

function riquadro(tinta, figli, bordoColore) {
  const b = bordoColore ? { style: BorderStyle.SINGLE, size: 6, color: bordoColore } : { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W],
    rows: [new TableRow({ cantSplit: true, children: [new TableCell({
      width: { size: CONTENT_W, type: WidthType.DXA },
      shading: { fill: tinta, type: ShadingType.CLEAR, color: "auto" },
      margins: { top: 160, bottom: 120, left: 240, right: 240 },
      borders: { top: b, bottom: b, left: b, right: b },
      children: figli,
    })] })],
  });
}
const spazio = () => new Paragraph({ children: [], spacing: { after: 120 } });
const etichetta = (testo, colore) => new Paragraph({ children: [new TextRun({ text: testo.toUpperCase(), bold: true, color: colore, size: 18, characterSpacing: 40 })], spacing: { after: 80 } });

function codice(testo) {
  const linee = String(testo).replace(/\t/g, "    ").split("\n");
  const commento = /^\s*(#|\/\/|--|')/;
  return linee.map((l, i) => new Paragraph({
    children: [new TextRun({ text: l.length ? l : " ", font: "Courier New", size: 20, color: commento.test(l) ? "64748B" : C.testo, italics: commento.test(l) })],
    spacing: { after: 0, line: 260 },
  }));
}

function blocco(b) {
  const out = [];
  switch (b.tipo) {
    case "paragrafo": out.push(par(b.testo)); break;
    case "elenco":
      (b.voci || []).forEach(v => out.push(new Paragraph({ numbering: { reference: "punti", level: 0 }, children: runs(v), spacing: { after: 80, line: 300 } })));
      out.push(spazio()); break;
    case "elenco_numerato": {
      const ref = nuovaListaNumerata();
      (b.voci || []).forEach(v => out.push(new Paragraph({ numbering: { reference: ref, level: 0 }, children: runs(v), spacing: { after: 80, line: 300 } })));
      out.push(spazio()); break;
    }
    case "definizione":
      out.push(riquadro(C.tSpiegazione, [
        etichetta("Definizione", C.spiegazione),
        new Paragraph({ children: [new TextRun({ text: b.termine, bold: true, font: "Cambria", size: 26, color: C.spiegazione })], spacing: { after: 80 } }),
        par(b.testo, { p: { spacing: { after: 60, line: 300 } } }),
      ])); out.push(spazio()); break;
    case "attenzione":
      out.push(riquadro(C.tAttenzione, [etichetta("Attenzione", C.attenzione), par(b.testo, { p: { spacing: { after: 60, line: 300 } } })]));
      out.push(spazio()); break;
    case "codice":
      if (b.linguaggio) out.push(etichetta(b.linguaggio, C.secondario));
      out.push(riquadro(C.codiceBg, codice(b.codice), C.bordo)); out.push(spazio()); break;
    case "esempio": {
      const figli = [etichetta("Esempio" + (b.titolo ? " · " + b.titolo : ""), C.esempio)];
      if (b.testo) figli.push(par(b.testo, { p: { spacing: { after: 100, line: 300 } } }));
      if (b.codice) figli.push(...codice(b.codice), new Paragraph({ children: [], spacing: { after: 40 } }));
      if (b.spiegazione) figli.push(par(b.spiegazione, { p: { spacing: { after: 60, line: 300 } } }));
      out.push(riquadro(C.tEsempio, figli)); out.push(spazio()); break;
    }
    case "esercizio": {
      const figli = [etichetta("Esercizio" + (b.titolo ? " · " + b.titolo : ""), C.esercizio)];
      if (b.testo) figli.push(par(b.testo, { p: { spacing: { after: 100, line: 300 } } }));
      if (b.passi) { const ref = nuovaListaNumerata(); b.passi.forEach(p => figli.push(new Paragraph({ numbering: { reference: ref, level: 0 }, children: runs(p), spacing: { after: 60, line: 300 } }))); }
      out.push(riquadro(C.tEsercizio, figli)); out.push(spazio()); break;
    }
    case "tabella": {
      const nc = b.intestazioni.length, cw = Math.floor(CONTENT_W / nc), widths = Array(nc).fill(cw);
      widths[nc - 1] = CONTENT_W - cw * (nc - 1);
      const bordo = { style: BorderStyle.SINGLE, size: 4, color: C.bordo };
      const cella = (t, i, head) => new TableCell({
        width: { size: widths[i], type: WidthType.DXA }, borders: { top: bordo, bottom: bordo, left: bordo, right: bordo },
        shading: head ? { fill: "F1F5F9", type: ShadingType.CLEAR, color: "auto" } : undefined,
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: runs(t, head ? { bold: true } : {}), spacing: { after: 0 } })],
      });
      out.push(new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths,
        rows: [new TableRow({ tableHeader: true, children: b.intestazioni.map((t, i) => cella(t, i, true)) }),
          ...b.righe.map(r => new TableRow({ children: r.map((t, i) => cella(t, i, false)) }))] }));
      out.push(spazio()); break;
    }
    default: throw new Error("Blocco sconosciuto: " + b.tipo);
  }
  return out;
}

function main() {
  const [, , inPath, outPath] = process.argv;
  if (!inPath || !outPath) { console.error("Uso: node build_dispensa.js dispensa.json output.docx"); process.exit(1); }
  const d = JSON.parse(fs.readFileSync(inPath, "utf8"));
  const m = d.meta || {};
  const figli = [];
  const intest = [m.materia, m.classe ? "Classe " + m.classe : null, m.docente].filter(Boolean).join("  ·  ");
  if (intest) figli.push(new Paragraph({ children: [new TextRun({ text: intest, color: C.secondario, size: 20, bold: true })], spacing: { after: 120 } }));
  figli.push(new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(m.titolo || "Dispensa")] }));
  if (m.sottotitolo) figli.push(new Paragraph({ children: [new TextRun({ text: m.sottotitolo, size: 28, color: C.secondario })], spacing: { after: 360 } }));
  if (d.introduzione) figli.push(par(d.introduzione));

  (d.sezioni || []).forEach((s, i) => {
    figli.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(`${i + 1}. ${s.titolo}`)] }));
    (s.blocchi || []).forEach(b => figli.push(...blocco(b)));
  });

  if (d.riepilogo && d.riepilogo.length) {
    figli.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Riepilogo")] }));
    figli.push(riquadro(C.tRiepilogo, [etichetta("Cosa portiamo a casa", C.riepilogo),
      ...d.riepilogo.map(p => new Paragraph({ numbering: { reference: "punti", level: 0 }, children: runs(p), spacing: { after: 80, line: 300 } }))]));
    figli.push(spazio());
  }
  if (d.glossario && d.glossario.length) {
    figli.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Glossario")] }));
    d.glossario.forEach(g => figli.push(new Paragraph({ children: [new TextRun({ text: g.termine + ": ", bold: true }), ...runs(g.definizione)], spacing: { after: 100, line: 300 } })));
  }

  const doc = new Document({
    creator: m.docente || "", title: m.titolo || "Dispensa",
    styles: {
      default: { document: { run: { font: "Calibri", size: BODY, color: C.testo } } },
      paragraphStyles: [
        { id: "Title", name: "Title", basedOn: "Normal", next: "Normal", run: { font: "Cambria", size: 52, bold: true, color: C.ink }, paragraph: { spacing: { after: 120 } } },
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: "Cambria", size: 32, bold: true, color: C.ink }, paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 0, keepNext: true } },
      ],
    },
    numbering: { config: numberingConfigs },
    sections: [{
      properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: m.titolo || "", size: 18, color: "94A3B8" })] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
        new TextRun({ text: "Pagina ", size: 18, color: "94A3B8" }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "94A3B8", font: "Calibri" }),
        new TextRun({ text: " di ", size: 18, color: "94A3B8" }), new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: "94A3B8", font: "Calibri" })] })] }) },
      children: figli,
    }],
  });
  Packer.toBuffer(doc).then(buf => { fs.writeFileSync(outPath, buf); console.log("OK: " + outPath); });
}
main();
