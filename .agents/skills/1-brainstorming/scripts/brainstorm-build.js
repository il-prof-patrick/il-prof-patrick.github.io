// Uso: node brainstorm-build.js contenuto.js "Output.docx"
//
// FORMATO DEL FILE DI CONTENUTO (esempio completo in ../examples/):
// module.exports = ({ P, H, L, N, F, C, T, S, E, LAB, ERR, D, FIG }) => ({
//   title: 'Reti e Internet',
//   header: 'Reti e Internet · Brainstorming · Biennio',
//   chapters: [
//     { n: 4, titolo: 'I dispositivi di rete', intro: 'Una riga di introduzione.', sezioni: [   // n facoltativo: numero originale del capitolo
//       { titolo: 'Hub e switch', blocchi: [
//         D('Domanda alla classe?', 'preconoscenze', 'Risposta breve in 1–2 frasi.'),   // scopo: preconoscenze | verifica | anticipa | opinione
//         P('Testo con **grassetto**, *corsivo* e `codice`.'),
//         H('Titoletto interno'),
//         L(['voce 1', 'voce 2']), N(['passo 1', 'passo 2']),
//         T([['Intestazione A', 'Intestazione B'], ['a', 'b']], [1, 2]),           // larghezze relative facoltative
//         F('MB/s = Mbps ÷ 8'), C(['riga di codice 1', 'riga 2']),
//         E('Esempio…'), S('Nella storia…'), LAB('Attività…'),
//         ERR('«Frase sbagliata come la direbbe uno studente.»', 'Correzione con il **perché**.'),
//         FIG('animazione', 'Fa capire: … Scena iniziale: …', ['passo al clic 1', 'passo al clic 2']),
//         FIG('schema', 'Che cosa mostra lo schema.'),
//         FIG('foto', 'Titolino: che cosa mostra (e, se da guardare nei dettagli, che cosa osservare).', null,
//           { file: 'Nome_file.jpg o ID', url: 'link diretto', pagina: 'pagina della foto (Pexels/Unsplash; per Commons si può omettere)' }),
//         FIG('immagine', 'Che cosa cercare, se non si trova una foto adatta.'),
//       ] },
//     ], ricorda: ['Punto che riassume 4.1…', 'Punto che riassume 4.2…'] },
//   ],
//   timeline: [['1969', 'L. Kleinrock', 'ARPANET', '13']],
// });
// contenuto.js esporta una funzione (helper) => ({ title, header, chapters, timeline? })
const fs = require('fs'), path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, AlignmentType, HeadingLevel, LevelFormat, Footer, Header, PageNumber, PageBreak, ExternalHyperlink } = require('docx');

// ---------- helper per scrivere il contenuto ----------
const helpers = {
  P: (x) => ({ t: 'p', x }),                       // paragrafo
  H: (x) => ({ t: 'h3', x }),                      // titoletto interno al sottocapitolo
  L: (items) => ({ t: 'list', items }),            // elenco puntato
  N: (items) => ({ t: 'num', items }),             // elenco numerato
  F: (x) => ({ t: 'formula', x }),                 // formula / riga evidenziata centrata
  C: (lines) => ({ t: 'code', lines }),            // codice (array di righe)
  T: (rows, widths) => ({ t: 'table', rows, widths }), // tabella (prima riga = intestazione)
  S: (x) => ({ t: 'box', k: 'storia', x }),        // Nella storia
  E: (x) => ({ t: 'box', k: 'esempio', x }),       // Esempio / analogia
  LAB: (x) => ({ t: 'box', k: 'lab', x }),         // Laboratorio
  ERR: (errata, corretta) => ({ t: 'errore', errata, corretta }), // Errore tipico: frase sbagliata + correzione
  D: (q, scopo, risposta) => ({ t: 'domanda', q, scopo, risposta }), // Domanda alla classe + risposta breve
  FIG: (tipo, x, passi, foto) => ({ t: 'figura', tipo, x, passi, foto }), // 'animazione' | 'schema' | 'foto' | 'immagine'
  R: (items) => ({ t: 'ricorda', items }),         // Ricorda (in alternativa: chiave ricorda del capitolo)
};

const src = require(path.resolve(process.argv[2]));
const cfg = typeof src === 'function' ? src(helpers) : src;
const out = process.argv[3] || 'Brainstorming.docx';

const W = 9638, BODY = 'Calibri', HEAD = 'Cambria', MONO = 'Consolas';

function runs(text, base = {}) {
  const res = [], re = /(\*\*.+?\*\*|`.+?`|\*[^*\s][^*]*?\*)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) res.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) res.push(new TextRun({ text: t.slice(2, -2), ...base, bold: true }));
    else if (t.startsWith('`')) res.push(new TextRun({ text: t.slice(1, -1), ...base, font: MONO, size: 20, color: '1F4E79' }));
    else res.push(new TextRun({ text: t.slice(1, -1), ...base, italics: true }));
    last = m.index + t.length;
  }
  if (last < text.length) res.push(new TextRun({ text: text.slice(last), ...base }));
  return res;
}
const para = (text, opts = {}, base = {}) => new Paragraph({ children: runs(text, base), spacing: { after: 120, line: 276 }, ...opts });
const spacer = () => new Paragraph({ spacing: { after: 60 }, children: [] });

const BOX = {
  storia: { label: 'NELLA STORIA', fill: 'F7EFE3', line: 'B7791F' },
  esempio: { label: 'ESEMPIO', fill: 'EAF1FB', line: '2B6CB0' },
  lab: { label: 'LABORATORIO', fill: 'E6F4F1', line: '2C7A7B' },
  errore: { label: 'ERRORE TIPICO', fill: 'FCEBEB', line: 'C53030' },
  domanda: { label: 'DOMANDA ALLA CLASSE', fill: 'F2EDFA', line: '6B46C1' },
  figura: { label: 'FIGURA', fill: 'F3F4F6', line: '718096' },
  animazione: { label: 'ANIMAZIONE', fill: 'FFF8E6', line: 'C05621' },
  foto: { label: 'FOTO', fill: 'EEF6FF', line: '3B6EA8' },
  ricorda: { label: 'RICORDA', fill: 'E6F4F1', line: '1F6F66' },
};
const SCOPO = { preconoscenze: 'riattivare le preconoscenze', verifica: 'verificare la comprensione',
  anticipa: 'far anticipare il ragionamento', opinione: 'raccogliere il punto di vista' };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };

function box(kind, extra, children) {
  const b = BOX[kind], dashed = kind === 'figura' || kind === 'animazione';
  const side = dashed ? { style: BorderStyle.DASHED, size: 6, color: b.line } : none;
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ cantSplit: true, children: [new TableCell({
    width: { size: W, type: WidthType.DXA }, shading: { fill: b.fill, type: ShadingType.CLEAR, color: 'auto' },
    margins: { top: 100, bottom: 100, left: 180, right: 180 },
    borders: { top: side, bottom: side, right: side, left: { style: BorderStyle.SINGLE, size: 24, color: b.line } },
    children: [new Paragraph({ spacing: { after: 80 }, children: [
      new TextRun({ text: b.label, bold: true, color: b.line, size: 18, characterSpacing: 20 }),
      ...(extra ? [new TextRun({ text: '  ·  ' + extra, color: b.line, size: 18 })] : [])] }), ...children],
  })] })] });
}

function table(rows, widths) {
  const n = rows[0].length; widths = widths || Array(n).fill(1);
  const tot = widths.reduce((a, b) => a + b, 0), cw = widths.map((w) => Math.floor((w * W) / tot));
  const tw = cw.reduce((a, b) => a + b, 0), brd = { style: BorderStyle.SINGLE, size: 4, color: 'C9CED6' };
  return new Table({ width: { size: tw, type: WidthType.DXA }, columnWidths: cw, rows: rows.map((r, i) => new TableRow({
    tableHeader: i === 0, children: r.map((c, j) => new TableCell({ width: { size: cw[j], type: WidthType.DXA },
      shading: i === 0 ? { fill: '1F3A5F', type: ShadingType.CLEAR, color: 'auto' } : (i % 2 === 0 ? { fill: 'F6F8FA', type: ShadingType.CLEAR, color: 'auto' } : undefined),
      margins: { top: 60, bottom: 60, left: 110, right: 110 }, borders: { top: brd, bottom: brd, left: brd, right: brd },
      children: [new Paragraph({ spacing: { after: 0 }, children: runs(String(c), i === 0 ? { bold: true, color: 'FFFFFF', size: 20 } : { size: 20 }) })] })) })) });
}

let numInst = 0; const counts = { foto: 0, schemi: 0, animazioni: 0, domande: 0, errori: 0 };
const link = (text, url) => new ExternalHyperlink({ link: url, children: [new TextRun({ text, style: 'Hyperlink', size: 18 })] });
function render(bl, id) {
  const o = [];
  switch (bl.t) {
    case 'p': o.push(para(bl.x)); break;
    case 'h3': o.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(bl.x)] })); break;
    case 'list': bl.items.forEach((it) => o.push(para(it, { numbering: { reference: 'bul', level: 0 }, spacing: { after: 60, line: 276 } }))); o.push(spacer()); break;
    case 'num': { const k = ++numInst; bl.items.forEach((it) => o.push(para(it, { numbering: { reference: 'num', level: 0, instance: k }, spacing: { after: 60, line: 276 } }))); o.push(spacer()); break; }
    case 'formula': o.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 160 }, children: [new TextRun({ text: bl.x, font: 'Cambria Math', size: 26 })] })); break;
    case 'code': bl.lines.forEach((ln, i) => o.push(new Paragraph({ shading: { fill: 'F4F5F7', type: ShadingType.CLEAR, color: 'auto' },
      border: { left: { style: BorderStyle.SINGLE, size: 18, color: '4A5568', space: 8 } }, spacing: { after: 0, before: i === 0 ? 80 : 0, line: 250 },
      indent: { left: 200 }, children: [new TextRun({ text: ln === '' ? ' ' : ln, font: MONO, size: 19 })] }))); o.push(spacer()); break;
    case 'table': o.push(table(bl.rows, bl.widths), spacer()); break;
    case 'box': { if (bl.k === 'errore') counts.errori++; const xs = Array.isArray(bl.x) ? bl.x : [bl.x];
      o.push(box(bl.k, null, xs.map((x) => para(x, { spacing: { after: 80, line: 264 } }))), spacer()); break; }
    case 'domanda': counts.domande++; o.push(box('domanda', SCOPO[bl.scopo] || '', [para(bl.q, { spacing: { after: 60 } }, { bold: true }),
      ...(bl.risposta ? [para('Risposta breve: ' + bl.risposta, { spacing: { after: 40 } }, { italics: true, color: '4A5568', size: 20 })] : [])]), spacer()); break;
    case 'errore': counts.errori++; o.push(box('errore', null, bl.corretta ? [
      para('✗  ' + bl.errata, { spacing: { after: 60 } }, { color: 'C53030' }), para('✓  ' + bl.corretta, { spacing: { after: 40 } })] : [para(bl.errata)]), spacer()); break;
    case 'figura': {
      const anim = bl.tipo === 'animazione', foto = bl.tipo === 'foto' || bl.tipo === 'immagine';
      anim ? counts.animazioni++ : foto ? counts.foto++ : counts.schemi++;
      const ch = [para(bl.x, { spacing: { after: 60, line: 264 } })];
      if (bl.foto) ch.push(new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: bl.foto.file + '   ', font: MONO, size: 18 }), link('link diretto', bl.foto.url), new TextRun({ text: '  ·  ', size: 18 }),
        link('pagina della foto (fonte e licenza)', bl.foto.pagina || 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(bl.foto.file.replace(/ /g, '_')))] }));
      if (bl.passi) bl.passi.forEach((p, k) => ch.push(new Paragraph({ spacing: { after: 40 }, indent: { left: 200 },
        children: [new TextRun({ text: `Clic ${k + 1}  `, bold: true, color: 'C05621', size: 20 }), ...runs(p, { size: 20 })] })));
      o.push(box(anim ? 'animazione' : foto ? 'foto' : 'figura', anim || foto ? id : `${id}  ·  ${bl.tipo.toUpperCase()}`, ch), spacer()); break;
    }
    case 'ricorda': o.push(box('ricorda', null, bl.items.map((it) => para(it, { numbering: { reference: 'bul', level: 0 }, spacing: { after: 60, line: 264 } }))), spacer()); break;
  }
  return o;
}

const body = [
  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'BRAINSTORMING', color: '2C7A7B', bold: true, size: 20, characterSpacing: 30 })] }),
  new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: cfg.title, font: HEAD, size: 52, bold: true, color: '1F3A5F' })] }),
  new Paragraph({ spacing: { after: 240 }, children: ['storia', 'esempio', 'lab', 'errore', 'domanda', 'foto', 'figura', 'animazione', 'ricorda'].flatMap((k, i) => [
    ...(i ? [new TextRun({ text: '   ', size: 17 })] : []), new TextRun({ text: '■ ', color: BOX[k].line, size: 17 }), new TextRun({ text: BOX[k].label, color: BOX[k].line, bold: true, size: 17 })]) }),
];
cfg.chapters.forEach((ch, i) => {
  if (i) body.push(new Paragraph({ children: [new PageBreak()] }));
  body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(`${ch.n || i + 1}. ${ch.titolo}`)] }));
  if (ch.intro) body.push(para(ch.intro, {}, { italics: true, color: '4A5568' }));
  ch.sezioni.forEach((s, j) => {
    body.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(`${ch.n || i + 1}.${j + 1} ${s.titolo}`)] }));
    let f = 0;
    s.blocchi.forEach((bl) => { if (bl.t === 'figura') f++; body.push(...render(bl, `F${ch.n || i + 1}.${j + 1}.${f}`)); });
  });
  if (ch.ricorda) body.push(...render({ t: 'ricorda', items: ch.ricorda }));
});
if (cfg.timeline && cfg.timeline.length) {
  body.push(new Paragraph({ children: [new PageBreak()] }), new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Linea del tempo')] }),
    table([['Quando', 'Chi', 'Che cosa', 'Cap.'], ...cfg.timeline], [1700, 2800, 4200, 800]));
}

const doc = new Document({
  creator: 'Prof. Patrick', title: cfg.title + ' – Brainstorming',
  styles: { default: { document: { run: { font: BODY, size: 22 } } }, paragraphStyles: [
    { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: HEAD, size: 40, bold: true, color: '1F3A5F' }, paragraph: { spacing: { before: 120, after: 200 }, outlineLevel: 0 } },
    { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: HEAD, size: 30, bold: true, color: '2C7A7B' },
      paragraph: { spacing: { before: 360, after: 140 }, outlineLevel: 1, keepNext: true, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'B2D8D5', space: 4 } } } },
    { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: HEAD, size: 24, bold: true, color: '1F3A5F' }, paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2, keepNext: true } },
  ] },
  numbering: { config: [
    { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
    { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 320 } } } }] },
  ] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: cfg.header || cfg.title, size: 16, color: '8A94A3' })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '8A94A3' })] })] }) },
    children: body }],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(out, b); console.log('ok', out, counts); });
