#!/usr/bin/env node
/*
 * Slide per lezioni — stile "Editoriale chiaro".
 *
 * Fondo azzurro-grigio, occhiello + titolo a sinistra, schede bianche con ombra,
 * icone a contorno dentro tessere colorate, piè di pagina numerato,
 * slide divisorie a fondo scuro per aprire ogni argomento,
 * comparsa degli elementi a clic.
 *
 * Ogni tipo di slide è una COMPOSIZIONE diversa: niente slide-elenco ripetute.
 * Accento unico (blu): con "colori": "per-argomento" torna un colore per argomento.
 *
 * Uso:  node build_slide.js lezione.json output.pptx
 * Formato del JSON: references/formato_json.md
 */
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");

const ASSETS = path.join(__dirname, "..", "assets");
const METRICHE = JSON.parse(fs.readFileSync(path.join(ASSETS, "metriche_font.json"), "utf8"));
const ICONE = JSON.parse(fs.readFileSync(path.join(ASSETS, "icone.json"), "utf8"));
const avvisi = [];

// ---------- geometria (LAYOUT_WIDE = 13.333 x 7.5") ----------
const SW = 13.333, SH = 7.5;
const M = 0.62, W = SW - 2 * M;
const Y_OCCHIELLO = 0.30, Y_TITOLO = 0.58;
const TOP = 1.40, BOTTOM = 6.62, Y_PIEDE = 6.92;

// ---------- identità visiva: "Editoriale chiaro" ----------
// Palette fissa, presa dal deck di riferimento. Non cambiarla.
const COL = {
  sfondo: "EEF1F2",   // fondo delle slide di contenuto (piatto)
  testo: "22313F",    // titoli e testo forte
  soft: "46596B",     // testo di corpo
  softer: "8A9AA6",   // didascalie, piè di pagina
  scheda: "FFFFFF",   // schede (nessun bordo: solo ombra)
  linea: "FFFFFF",
  ombra: "9AA9B4",
  scuro: "22313F",    // divisorie di sezione e blocco di codice
  tinta: "DDE6EC",    // riquadri appena tinti (frase chiave, definizione)
  tintaChiara: "E3EDF7",
  citazione: "3C7FC4",// blocco della citazione
  divAcc: "7FB3E8",   // filetto e "PARTE n" sulle divisorie
  divSub: "AEC4D6",   // sottotitolo delle divisorie
  tblTesta: "2F5C87", // intestazione della tabella
  tblAlt: "F4F7F8",   // righe alterne della tabella
};
// segnaposto immagine: grigio-azzurro neutro, mai tinto con l'accento
const SEGNA = { fondo: "E3E8EB", bordo: "BCC8D1", testo: "73858F", icona: "9BABB6" };

// L'accento è UNO: il blu dello stile. Con "colori": "per-argomento" nel JSON
// si torna a un colore diverso per ogni argomento (tavolozza qui sotto).
const ACCENTO = "1F6FBF";
const TAVOLOZZA = ["1F6FBF", "2E7D45", "B5722A", "5E4B9B", "00796B", "C0392B", "2F6F8F", "7A5C12"];
const F_H = "Century Gothic", F_T = "Calibri", F_C = "Courier New";
const SINT = { kw: "E58AC8", str: "A5D6A7", num: "F0C674", bi: "82C7F5", comm: "8FA3B0", base: "E6EDF3" };

const OMBRA = () => ({ type: "outer", color: COL.ombra, blur: 9, offset: 2, angle: 90, opacity: 0.22 });
// schiarisce un colore verso il bianco (t = 0 nessuna schiaritura, 1 bianco)
function mix(hex, t) {
  const n = parseInt(hex, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.round(v + (255 - v) * t);
  return ((f(r) << 16) | (f(g) << 8) | f(b)).toString(16).padStart(6, "0").toUpperCase();
}

// ---------- misure reali del testo ----------
const pulito = t => String(t == null ? "" : t).replace(/\*\*|`/g, "");
function righe(testo, pt, larg, font = "calibri") {
  const m = METRICHE[font], maxEm = (larg * 72) / pt / 1.03, sp = m[" "];
  const wp = p => { let w = 0; for (const c of p) w += m[c] !== undefined ? m[c] : m._default; return w; };
  let tot = 0;
  for (const par of pulito(testo).split("\n")) {
    let n = 1, riga = 0;
    for (const parola of par.split(" ")) {
      const w = wp(parola);
      if (riga > 0 && riga + sp + w > maxEm) { n++; riga = w; } else riga += (riga > 0 ? sp : 0) + w;
    }
    tot += n;
  }
  return tot;
}
const alt = (n, pt, il = 1.25) => (n * pt * il) / 72;
// Century Gothic è circa il 12% più largo di Calibri: stringo la larghezza utile
// per non sottostimare l'ingombro dei titoli.
const righeH = (testo, pt, larg) => righe(testo, pt, larg / 1.12, "calibri_b");
// il corpo più grande (entro min..max) con cui il testo entra in h
function corpoChe(testo, larg, h, max = 15, min = 11, il = 1.22) {
  for (let fs = max; fs >= min; fs -= 0.5) if (alt(righe(testo, fs, larg), fs, il) <= h) return fs;
  return min;
}
function runs(testo, base = {}, forte = {}) {
  const out = [];
  String(testo == null ? "" : testo).split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).forEach(p => {
    const o = p.startsWith("**") ? { text: p.slice(2, -2), options: { ...base, bold: true, ...forte } }
      : p.startsWith("`") ? { text: p.slice(1, -1), options: { ...base, fontFace: F_C } }
      : { text: p, options: { ...base } };
    o.text.split("\n").forEach((t, i, a) => out.push({ text: t, options: { ...o.options, breakLine: i < a.length - 1 } }));
  });
  return out;
}
function codiceRuns(codice) {
  const KW = new Set(["for", "in", "while", "def", "if", "elif", "else", "return", "import", "from", "and", "or", "not", "True", "False", "None", "break", "continue"]);
  const BI = new Set(["print", "range", "input", "int", "float", "str", "len", "list", "sum"]);
  const out = [], linee = codice.replace(/\t/g, "    ").split("\n");
  linee.forEach((riga, ri) => {
    if (/^\s*(#|\/\/)/.test(riga)) out.push({ text: riga || " ", options: { color: SINT.comm, italic: true } });
    else (riga.match(/("[^"]*"|'[^']*'|\d+|[A-Za-z_]\w*|\s+|.)/g) || [" "]).forEach(t => {
      let c = SINT.base;
      if (/^["']/.test(t)) c = SINT.str; else if (/^\d+$/.test(t)) c = SINT.num;
      else if (KW.has(t)) c = SINT.kw; else if (BI.has(t)) c = SINT.bi;
      out.push({ text: t, options: { color: c } });
    });
    out[out.length - 1].options.breakLine = ri < linee.length - 1;
  });
  return out;
}

// ---------- grafica generata (SVG -> PNG) ----------
const png = async (svg, w, h) => "image/png;base64," + (await sharp(Buffer.from(svg)).resize(w, h).png().toBuffer()).toString("base64");
const cache = {};
const memo = async (k, fn) => { if (!cache[k]) cache[k] = await fn(); return cache[k]; };

const virgoletteSvg = colore => memo("vg" + colore, () => png(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160">
    <text x="0" y="150" font-family="Georgia,serif" font-size="220" fill="#${colore}" opacity="0.45">&#8220;</text>
  </svg>`, 200, 160));

// icona a contorno (stile Feather) nel colore richiesto
function icona(nome, colore, px = 256) {
  const k = String(nome || "").replace(/^fi/i, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const corpo = ICONE[k];
  if (!corpo) { if (nome) avvisi.push(`Icona sconosciuta "${nome}": l'elenco dei nomi è in references/formato_json.md.`); return null; }
  return memo("ic" + k + colore + px, () => png(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${px}" height="${px}"
       fill="none" stroke="#${colore}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${corpo}</svg>`, px, px));
}

// ---------- animazioni a clic ----------
// Gli elementi creati mentre PASSO > 0 prendono il nome "pN_k": il post-trattamento
// del .pptx li raggruppa in N clic, ciascuno in dissolvenza.
let PASSO = 0, seq = 0;
function preparaSlide(s) {
  const _t = s.addText.bind(s), _sh = s.addShape.bind(s), _im = s.addImage.bind(s);
  const tag = o => { if (PASSO > 0 && !o.objectName) o.objectName = `p${PASSO}_${++seq}`; return o; };
  s.addText = (t, o) => _t(t, tag(o || {}));
  s.addShape = (t, o) => _sh(t, tag(o || {}));
  s.addImage = o => _im(tag(o || {}));
  return s;
}
function conPasso(i, fn) { PASSO = i; try { return fn(); } finally { PASSO = 0; } }

function caricaJSZip() {
  try { return require("jszip"); } catch (e) { /* proviamo accanto a pptxgenjs */ }
  try { return require(require.resolve("jszip", { paths: [path.dirname(require.resolve("pptxgenjs"))] })); }
  catch (e) { return null; }
}
function xmlEffetto(id, spid, primo) {
  const nodo = primo ? "clickEffect" : "withEffect";
  const a = id(), b = id(), c = id();
  return `<p:par><p:cTn id="${a}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="${nodo}">`
    + `<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>`
    + `<p:set><p:cBhvr><p:cTn id="${b}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>`
    + `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>`
    + `<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>`
    + `<p:to><p:strVal val="visible"/></p:to></p:set>`
    + `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${c}" dur="400"/>`
    + `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl></p:cBhvr></p:animEffect>`
    + `</p:childTnLst></p:cTn></p:par>`;
}
function xmlTiming(gruppi) {
  let k = 0; const id = () => ++k;
  const radice = id(), principale = id();
  const clic = gruppi.map(spids => {
    const effetti = spids.map((sp, i) => xmlEffetto(id, sp, i === 0)).join("");
    const dentro = `<p:par><p:cTn id="${id()}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${effetti}</p:childTnLst></p:cTn></p:par>`;
    return `<p:par><p:cTn id="${id()}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>${dentro}</p:childTnLst></p:cTn></p:par>`;
  }).join("");
  return `<p:timing><p:tnLst><p:par><p:cTn id="${radice}" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>`
    + `<p:seq concurrent="1" nextAc="seek"><p:cTn id="${principale}" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${clic}</p:childTnLst></p:cTn>`
    + `<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>`
    + `<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>`
    + `</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>`;
}
async function aggiungiAnimazioni(buf) {
  const JSZip = caricaJSZip();
  if (!JSZip) { avvisi.push("jszip non disponibile: slide generate senza animazioni."); return { buf, clic: 0 }; }
  const zip = await JSZip.loadAsync(buf);
  const nomi = Object.keys(zip.files).filter(f => /^ppt\/slides\/slide\d+\.xml$/.test(f));
  let clic = 0;
  for (const nome of nomi) {
    const xml = await zip.file(nome).async("string");
    const passi = new Map();
    const re = /<p:cNvPr id="(\d+)" name="p(\d+)_\d+"/g;
    let m;
    while ((m = re.exec(xml))) { const k = +m[2]; if (!passi.has(k)) passi.set(k, []); passi.get(k).push(m[1]); }
    if (!passi.size) continue;
    const gruppi = [...passi.keys()].sort((a, b) => a - b).map(k => passi.get(k));
    clic += gruppi.length;
    zip.file(nome, xml.replace("</p:sld>", xmlTiming(gruppi) + "</p:sld>"));
  }
  return { buf: await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }), clic };
}

// ---------- griglia di riquadri ----------
function griglia(n, o) {
  const cols = o.cols || (n <= 3 ? n : n === 4 ? 2 : 3);
  const righeN = Math.ceil(n / cols);
  const gx = o.gx === undefined ? 0.26 : o.gx, gy = o.gy === undefined ? 0.26 : o.gy;
  const cw = (o.w - gx * (cols - 1)) / cols;
  const ch = (o.h - gy * (righeN - 1)) / righeN;
  return Array.from({ length: n }, (_, i) => ({
    x: o.x + (i % cols) * (cw + gx), y: o.y + Math.floor(i / cols) * (ch + gy), w: cw, h: ch,
  }));
}

async function main() {
  const [, , inPath, outPath] = process.argv;
  if (!inPath || !outPath) { console.error("Uso: node build_slide.js lezione.json output.pptx"); process.exit(1); }
  const spec = JSON.parse(fs.readFileSync(inPath, "utf8"));
  const meta = spec.meta || {};
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = meta.titolo || "Lezione";
  if (meta.docente) pres.author = meta.docente;

  // --- colori per argomento: assegnati nell'ordine di comparsa ---
  const coloreDi = new Map();
  (spec.argomenti || []).forEach(a => { if (!coloreDi.has(a)) coloreDi.set(a, TAVOLOZZA[coloreDi.size % TAVOLOZZA.length]); });
  let ultimo = TAVOLOZZA[0];
  const coloreArgomento = arg => {
    if (!arg) return ultimo;
    if (!coloreDi.has(arg)) coloreDi.set(arg, TAVOLOZZA[coloreDi.size % TAVOLOZZA.length]);
    return coloreDi.get(arg);
  };
  const perArgomento = spec.colori === "per-argomento";
  const accentoDi = arg => {
    if (!perArgomento) return ACCENTO;
    ultimo = coloreArgomento(arg);
    return ultimo;
  };

  const T = (s, t, o) => s.addText(t, { isTextBox: true, fontFace: F_T, color: COL.testo, margin: 0, valign: "top", ...o });

  // scheda bianca con ombra; tinta = 1 -> fondo appena colorato, senza ombra
  const scheda = (s, x, y, w, h, acc, tinta = 0) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w, h, rectRadius: 0.09,
      fill: { color: tinta ? COL.tinta : COL.scheda },
      line: { color: tinta ? COL.tinta : COL.linea, width: 1 },
      shadow: tinta ? undefined : OMBRA(),
    });

  // tessera con icona bianca; senza icona, il numero su fondo pieno
  async function distintivo(s, x, y, lato, acc, nome, numero, tondo = false) {
    const d = nome ? await icona(nome, "FFFFFF") : null;
    s.addShape(tondo ? pres.shapes.OVAL : pres.shapes.ROUNDED_RECTANGLE,
      { x, y, w: lato, h: lato, rectRadius: 0.15, fill: { color: acc }, line: { color: acc, width: 0 } });
    if (d) s.addImage({ data: d, x: x + lato * 0.26, y: y + lato * 0.26, w: lato * 0.48, h: lato * 0.48 });
    else T(s, String(numero || ""), { x, y, w: lato, h: lato, fontSize: lato > 0.6 ? 15 : 12, bold: true, fontFace: F_H, color: "FFFFFF", align: "center", valign: "middle" });
  }

  // segnaposto immagine: cornice tratteggiata, icona e descrizione di cosa inserire
  async function segnaposto(s, x, y, w, h, acc, sl, chiave) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w, h, rectRadius: 0.07,
      fill: { color: SEGNA.fondo }, line: { color: SEGNA.bordo, width: 1, dashType: "dash" },
    });
    const piccolo = h < 2.0;
    const d = await icona(sl.icona || "image", SEGNA.icona, 160);
    const lato = piccolo ? 0.34 : 0.46;
    if (d) s.addImage({ data: d, x: x + w / 2 - lato / 2, y: y + h / 2 - lato - 0.16, w: lato, h: lato });
    T(s, "IMMAGINE", {
      x, y: y + h / 2 - 0.1, w, h: 0.22,
      fontSize: piccolo ? 8.5 : 10, bold: true, charSpacing: 1.5, color: SEGNA.testo, fontFace: F_H, align: "center",
    });
    if (!sl.didascalia) avvisi.push(`Slide ${chiave}: segnaposto senza "didascalia": scrivi che immagine va inserita.`);
    T(s, sl.didascalia || "immagine da inserire", {
      x: x + 0.2, y: y + h / 2 + 0.14, w: w - 0.4, h: h / 2 - 0.24,
      fontSize: piccolo ? 9 : 10.5, italic: true, color: SEGNA.testo, align: "center",
    });
  }

  // immagine vera se c'è il file, altrimenti segnaposto descrittivo
  async function immagine(s, x, y, w, h, acc, sl, chiave) {
    if (sl.immagine && fs.existsSync(sl.immagine)) {
      s.addImage({ path: sl.immagine, x, y, w, h, rounding: true });
      if (sl.didascalia) T(s, sl.didascalia, { x, y: y + h + 0.08, w, h: 0.28, fontSize: 10.5, italic: true, color: COL.softer, align: "center" });
      return;
    }
    if (sl.immagine) avvisi.push(`Slide ${chiave}: immagine "${sl.immagine}" non trovata: resta il segnaposto.`);
    await segnaposto(s, x, y, w, h, acc, sl, chiave);
  }

  function testata(s, sl, n, acc) {
    if (sl.occhiello) {
      T(s, sl.occhiello.toUpperCase(), {
        x: M, y: Y_OCCHIELLO, w: W - 1.2, h: 0.3, valign: "middle",
        fontSize: 10.5, bold: true, charSpacing: 2.2, color: acc, fontFace: F_H,
      });
    }
    const tit = sl.titolo || "";
    let size = 27, r = 1;
    for (const c of [27, 24, 21]) { size = c; r = righeH(tit, size, W - 0.6); if (r <= 1) break; }
    if (r > 2) avvisi.push(`Slide ${n}: titolo troppo lungo, accorcialo.`);
    T(s, tit, { x: M, y: Y_TITOLO, w: W - 0.6, h: alt(r, size, 1.14) + 0.08, fontSize: size, bold: true, fontFace: F_H, valign: "middle" });
    if (meta.titolo) T(s, meta.titolo + (meta.classe ? "   ·   " + meta.classe : ""), {
      x: M, y: Y_PIEDE, w: 7.5, h: 0.28, fontSize: 9.5, color: COL.softer, valign: "middle",
    });
    T(s, String(n), { x: SW - M - 1, y: Y_PIEDE, w: 1, h: 0.28, fontSize: 9.5, color: COL.softer, align: "right", valign: "middle" });
  }
  const notaFinale = (s, testo, y) =>
    T(s, runs(testo, { color: COL.softer }), { x: M, y: Math.min(y, BOTTOM - 0.05), w: W, h: 0.4, fontSize: 13.5, italic: true, align: "center" });

  let n = 0, parte = 0;
  for (const sl of spec.slides) {
    n++;
    // compatibilità con i JSON scritti per la versione precedente
    if (sl.tipo === "confronto") sl.tipo = "colonne";
    if (sl.tipo === "percorso") {
      sl.tipo = "tessere";
      sl.tessere = (sl.tappe || []).map(t => ({ chiave: t.titolo, testo: t.testo, icona: t.icona }));
    }
    const acc = accentoDi(sl.argomento);
    const s = preparaSlide(pres.addSlide());
    s.background = { color: sl.tipo === "sezione" ? COL.scuro : COL.sfondo };

    // ================= APERTURA =================
    if (sl.tipo === "apertura") {
      const riga = [meta.materia, meta.classe].filter(Boolean).join("   ·   ");
      if (riga) T(s, riga.toUpperCase(), { x: M, y: 0.5, w: 8, h: 0.3, fontSize: 11.5, bold: true, charSpacing: 2.2, color: acc, fontFace: F_H, valign: "middle" });
      const tt = sl.titolo || meta.titolo || "";
      const size = pulito(tt).length > 40 ? 46 : 56;
      const r = righeH(tt, size, SW - 2.2);
      const h = alt(r, size, 1.12);
      T(s, tt, { x: 1.1, y: 3.0 - h / 2, w: SW - 2.2, h: h + 0.1, fontSize: size, bold: true, fontFace: F_H, align: "center", charSpacing: 0.5 });
      s.addShape(pres.shapes.RECTANGLE, { x: SW / 2 - 0.75, y: 3.0 + h / 2 + 0.32, w: 1.5, h: 0.045, fill: { color: acc }, line: { width: 0, color: acc } });
      const sub = sl.sottotitolo || meta.sottotitolo;
      if (sub) T(s, sub, { x: 1.1, y: 3.0 + h / 2 + 0.58, w: SW - 2.2, h: 0.5, fontSize: 17, color: COL.soft, align: "center" });
      if (meta.docente) T(s, meta.docente, { x: M, y: Y_PIEDE, w: 7.5, h: 0.28, fontSize: 11, color: COL.softer, valign: "middle" });
      continue;
    }

    // ================= SEZIONE =================
    if (sl.tipo === "sezione") {
      parte++;
      const chiaro = COL.divAcc;
      s.addShape(pres.shapes.RECTANGLE, { x: 1.1, y: 2.3, w: 1.5, h: 0.045, fill: { color: chiaro }, line: { width: 0, color: chiaro } });
      T(s, "PARTE " + parte, { x: 1.1, y: 2.55, w: 8, h: 0.34, fontSize: 12.5, bold: true, charSpacing: 3, color: chiaro, fontFace: F_H, valign: "middle" });
      const tt = sl.titolo || sl.argomento || "";
      const size = pulito(tt).length > 34 ? 34 : 40;
      const r = righeH(tt, size, 8.6);
      if (r > 2) avvisi.push(`Slide ${n}: titolo di sezione troppo lungo.`);
      T(s, tt, { x: 1.1, y: 3.0, w: 8.6, h: alt(r, size, 1.14) + 0.1, fontSize: size, bold: true, fontFace: F_H, color: "FFFFFF" });
      if (sl.sottotitolo) T(s, sl.sottotitolo, { x: 1.1, y: Math.max(4.9, 3.0 + alt(r, size, 1.2) + 0.3), w: 8.4, h: 0.6, fontSize: 15.5, color: COL.divSub });
      const d = await icona(sl.icona, chiaro, 320);
      if (d) s.addImage({ data: d, x: 10.5, y: 2.95, w: 1.5, h: 1.5, transparency: 35 });
      T(s, String(n), { x: SW - M - 1, y: Y_PIEDE, w: 1, h: 0.28, fontSize: 9.5, color: COL.divSub, align: "right", valign: "middle" });
      continue;
    }

    testata(s, sl, n, acc);

    // ================= DEFINIZIONE (testo grande + immagine) =================
    if (sl.tipo === "definizione") {
      const wImg = 4.1;
      const xT = M + wImg + 0.55, wT = W - wImg - 0.55;
      const testo = sl.testo || "";
      const fsD = corpoChe(testo, wT, 3.0, 24, 16, 1.45);
      const r = righe(testo, fsD, wT);
      T(s, runs(testo, { color: COL.testo }, { color: acc }), {
        x: xT, y: TOP, w: wT, h: alt(r, fsD, 1.45) + 0.1,
        fontSize: fsD, align: "right", lineSpacingMultiple: 1.42,
      });
      await immagine(s, M, TOP + 0.7, wImg, 3.5, acc, sl, n);
      if (sl.nota) conPasso(1, () => notaFinale(s, sl.nota, TOP + alt(r, fsD, 1.45) + 0.55));
    }

    // ================= FRASE / CITAZIONE =================
    else if (sl.tipo === "frase") {
      const conRitratto = !!(sl.autore || sl.immagine || sl.didascalia);
      const wB = conRitratto ? 7.4 : 10.6, xB = conRitratto ? 1.2 : (SW - 10.6) / 2;
      const testo = sl.testo || "";
      const fsF = corpoChe(testo, wB - 1.2, 2.6, 26, 17, 1.34);
      const r = righe(testo, fsF, wB - 1.2);
      const yQ = TOP + 0.45;
      const hB = Math.max(3.9, alt(r, fsF, 1.34) + 1.6);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: xB, y: yQ, w: wB, h: hB, rectRadius: 0.06, rotate: -1.2, fill: { color: COL.citazione }, line: { color: COL.citazione } });
      s.addImage({ data: await virgoletteSvg("FFFFFF"), x: xB + 0.4, y: yQ + 0.18, w: 0.7, h: 0.56 });
      T(s, runs(testo, { color: "FFFFFF" }), {
        x: xB + 0.6, y: yQ + 0.95, w: wB - 1.2, h: alt(r, fsF, 1.34) + 0.1,
        fontSize: fsF, lineSpacingMultiple: 1.3, rotate: -1.2, color: "FFFFFF",
      });
      if (conRitratto) {
        const xP = 9.05, yP = yQ + 0.18, wP = 2.95;
        conPasso(1, () => s.addShape(pres.shapes.RECTANGLE, { x: xP, y: yP, w: wP, h: 3.54, fill: { color: "FFFFFF" }, line: { color: "E0E4E6" }, shadow: OMBRA(), rotate: 2 }));
        PASSO = 1;
        await segnaposto(s, xP + 0.18, yP + 0.18, wP - 0.36, 2.5, acc, sl, n);
        T(s, [
          { text: sl.autore || "", options: { fontSize: 12, bold: true, color: COL.testo, fontFace: F_H, breakLine: true } },
          { text: sl.ruolo || "", options: { fontSize: 9.5, color: COL.softer } },
        ], { x: xP + 0.18, y: yP + 2.82, w: wP - 0.36, h: 0.6, align: "center" });
        PASSO = 0;
      }
    }

    // ================= SCHEDE (righe con icona) =================
    else if (sl.tipo === "schede") {
      const sch = sl.schede || [];
      if (sch.length > 4) avvisi.push(`Slide ${n}: massimo 4 schede; per più elementi usa "tessere" o dividi la slide.`);
      const conImg = sl.immagine !== undefined || sl.didascalia;
      const wS = conImg ? W - 4.65 : W;
      const hDisp = (sl.nota ? BOTTOM - 0.5 : BOTTOM) - TOP;
      const gap = 0.22;
      const h = Math.min(1.75, (hDisp - gap * (sch.length - 1)) / sch.length);
      const fsS = Math.min(...sch.map(b => corpoChe(b.testo || "", wS - 1.6, h - 0.78, 13, 10.5)));
      for (let i = 0; i < sch.length; i++) {
        const b = sch[i], y = TOP + i * (h + gap);
        PASSO = i + 1;
        scheda(s, M, y, wS, h, acc);
        await distintivo(s, M + 0.3, y + (h - 0.62) / 2, 0.62, acc, b.icona, String(i + 1));
        T(s, [
          { text: b.chiave || "", options: { fontSize: 14, bold: true, color: acc, fontFace: F_H, breakLine: true, paraSpaceAfter: 3 } },
          ...runs(b.testo || "", { fontSize: fsS, color: COL.soft }),
        ], { x: M + 1.12, y: y + 0.16, w: wS - 1.45, h: h - 0.32, valign: "middle", lineSpacingMultiple: 1.16 });
        PASSO = 0;
      }
      if (conImg) await immagine(s, M + wS + 0.55, TOP, 4.1, Math.min(4.6, hDisp), acc, sl, n);
      if (sl.nota) conPasso(sch.length + 1, () => notaFinale(s, sl.nota, TOP + sch.length * (h + gap) + 0.1));
    }

    // ================= TESSERE (griglia) =================
    else if (sl.tipo === "tessere") {
      const tes = sl.tessere || [];
      if (tes.length > 6) avvisi.push(`Slide ${n}: massimo 6 tessere.`);
      const hDisp = (sl.nota ? BOTTOM - 0.5 : BOTTOM) - TOP;
      const celle = griglia(tes.length, { x: M, y: TOP, w: W, h: hDisp, cols: sl.colonne || (tes.length <= 4 ? tes.length : 3) });
      const c0 = celle[0];
      const fsT = Math.min(...tes.map(t => corpoChe(t.testo || "", c0.w - 0.6, c0.h - 1.75, 13.5, 10.5)));
      for (let i = 0; i < tes.length; i++) {
        const t = tes[i], c = celle[i];
        PASSO = i + 1;
        scheda(s, c.x, c.y, c.w, c.h, acc);
        await distintivo(s, c.x + c.w / 2 - 0.34, c.y + 0.32, 0.68, acc, t.icona, t.n || String(i + 1).padStart(2, "0"), true);
        T(s, t.chiave || "", { x: c.x + 0.2, y: c.y + 1.16, w: c.w - 0.4, h: 0.42, fontSize: 16, bold: true, fontFace: F_H, align: "center" });
        T(s, runs(t.testo || "", { color: COL.soft }), {
          x: c.x + 0.3, y: c.y + 1.64, w: c.w - 0.6, h: c.h - 1.8,
          fontSize: fsT, align: "center", lineSpacingMultiple: 1.16,
        });
        PASSO = 0;
      }
      if (sl.nota) conPasso(tes.length + 1, () => notaFinale(s, sl.nota, TOP + hDisp + 0.1));
    }

    // ================= COLONNE =================
    else if (sl.tipo === "colonne") {
      const col = sl.colonne || [];
      if (col.length > 4) avvisi.push(`Slide ${n}: massimo 4 colonne.`);
      const hDisp = (sl.nota ? BOTTOM - 0.5 : BOTTOM) - TOP;
      const celle = griglia(col.length, { x: M, y: TOP, w: W, h: hDisp, cols: col.length, gx: 0.3 });
      const c0 = celle[0];
      let fsC = 14;
      const serve = f2 => Math.max(...col.map(c =>
        (c.testo ? alt(righe(c.testo, f2, c0.w - 0.64), f2, 1.2) + 0.2 : 0)
        + (c.punti || []).reduce((a, p) => a + alt(righe(p, f2, c0.w - 0.94), f2, 1.2) + 0.26, 0)));
      while (fsC > 11 && 0.95 + serve(fsC) > c0.h - 0.25) fsC -= 0.5;
      if (0.95 + serve(fsC) > c0.h - 0.15) avvisi.push(`Slide ${n}: colonne troppo piene anche a ${fsC}pt.`);
      for (let i = 0; i < col.length; i++) {
        const c = col[i], g = celle[i];
        PASSO = i + 1;
        scheda(s, g.x, g.y, g.w, g.h, acc);
        const d = await icona(c.icona, acc, 128);
        if (d) s.addImage({ data: d, x: g.x + 0.32, y: g.y + 0.34, w: 0.32, h: 0.32 });
        T(s, c.titolo || "", { x: g.x + (d ? 0.78 : 0.32), y: g.y + 0.3, w: g.w - (d ? 1.1 : 0.64), h: 0.42, fontSize: 17, bold: true, color: acc, fontFace: F_H, valign: "middle" });
        let y = g.y + 0.95;
        if (c.testo) {
          const hp = alt(righe(c.testo, fsC, g.w - 0.64), fsC, 1.2);
          T(s, runs(c.testo, { color: COL.soft }), { x: g.x + 0.32, y, w: g.w - 0.64, h: hp + 0.08, fontSize: fsC, lineSpacingMultiple: 1.16 });
          y += hp + 0.2;
        }
        (c.punti || []).forEach(p => {
          const hp = alt(righe(p, fsC, g.w - 0.94), fsC, 1.2);
          s.addShape(pres.shapes.OVAL, { x: g.x + 0.36, y: y + 0.09, w: 0.09, h: 0.09, fill: { color: acc }, line: { width: 0, color: acc } });
          T(s, runs(p, { color: COL.soft }), { x: g.x + 0.62, y, w: g.w - 0.94, h: hp + 0.08, fontSize: fsC, lineSpacingMultiple: 1.16 });
          y += hp + 0.26;
        });
        PASSO = 0;
      }
      if (sl.nota) conPasso(col.length + 1, () => notaFinale(s, sl.nota, TOP + hDisp + 0.1));
    }

    // ================= FLUSSO =================
    else if (sl.tipo === "flusso") {
      const tap = sl.tappe || [];
      if (tap.length > 4) avvisi.push(`Slide ${n}: massimo 4 tappe nel flusso.`);
      const intro = sl.testo ? alt(righe(sl.testo, 15, W), 15, 1.35) + 0.35 : 0;
      if (sl.testo) T(s, runs(sl.testo, { color: COL.soft }), { x: M, y: TOP, w: W, h: intro, fontSize: 15, lineSpacingMultiple: 1.3 });
      const wf = 0.75, w = (W - wf * (tap.length - 1)) / tap.length, h = 1.9;
      const y = TOP + intro + Math.max(0, (BOTTOM - TOP - intro - h - 0.55) / 2);
      for (let i = 0; i < tap.length; i++) {
        const t = tap[i], x = M + i * (w + wf);
        PASSO = i + 1;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
          x, y, w, h, rectRadius: 0.12,
          fill: { color: COL.tintaChiara }, line: { color: acc, width: 1.25 },
        });
        const d = await icona(t.icona, acc, 128);
        if (d) s.addImage({ data: d, x: x + w / 2 - 0.2, y: y + 0.28, w: 0.4, h: 0.4 });
        T(s, t.chiave || "", { x, y: y + (d ? 0.82 : 0.52), w, h: 0.5, fontSize: 22, bold: true, color: acc, fontFace: F_H, align: "center" });
        T(s, runs(t.testo || "", { color: COL.soft }), { x: x + 0.2, y: y + (d ? 1.34 : 1.1), w: w - 0.4, h: 0.5, fontSize: 12.5, align: "center", lineSpacingMultiple: 1.12 });
        if (i < tap.length - 1) {
          s.addShape(pres.shapes.RIGHT_ARROW, { x: x + w + 0.13, y: y + h / 2 - 0.17, w: 0.5, h: 0.34, fill: { color: "F3D9A4" }, line: { color: "D9B36C", width: 1 } });
        }
        PASSO = 0;
      }
      if (sl.nota) conPasso(tap.length + 1, () => notaFinale(s, sl.nota, y + h + 0.38));
    }

    // ================= TIMELINE =================
    else if (sl.tipo === "timeline") {
      const tap = (sl.tappe || []).slice(0, 7);
      if ((sl.tappe || []).length > 7) avvisi.push(`Slide ${n}: massimo 7 tappe nella linea del tempo.`);
      const yL = 4.0;
      s.addShape(pres.shapes.LINE, { x: M, y: yL, w: W, h: 0.001, line: { color: COL.softer, width: 1.5, transparency: 35 } });
      const passo = W / (tap.length - 1 || 1);
      tap.forEach((t, i) => {
        const x = M + i * passo, sopra = i % 2 === 0;
        const wB = Math.min(passo * 0.98, 2.1), xB = Math.min(Math.max(x - wB / 2, 0.12), SW - wB - 0.12);
        if (righe(t.testo || "", 11.5, wB) > 3) avvisi.push(`Slide ${n}: tappa "${t.anno}" troppo lunga per la linea del tempo.`);
        conPasso(i + 1, () => {
          s.addShape(pres.shapes.OVAL, { x: x - 0.1, y: yL - 0.1, w: 0.2, h: 0.2, fill: { color: acc }, line: { color: COL.sfondo, width: 1.5 } });
          T(s, [
            { text: t.anno || "", options: { fontSize: 13.5, bold: true, color: COL.testo, fontFace: F_H, breakLine: true, paraSpaceAfter: 2 } },
            { text: t.testo || "", options: { fontSize: 11.5, color: COL.soft } },
          ], { x: xB, y: sopra ? yL - 1.35 : yL + 0.26, w: wB, h: 1.1, align: "center", valign: sopra ? "bottom" : "top" });
        });
      });
      if (sl.nota) conPasso(tap.length + 1, () => notaFinale(s, sl.nota, 5.9));
    }

    // ================= TABELLA =================
    else if (sl.tipo === "tabella") {
      const intest = sl.intestazione || [];
      const righeT = sl.righe || [];
      if (!intest.length || !righeT.length) avvisi.push(`Slide ${n}: tabella senza intestazione o righe.`);
      if (intest.length > 7) avvisi.push(`Slide ${n}: massimo 7 colonne nella tabella.`);
      if (righeT.length > 7) avvisi.push(`Slide ${n}: massimo 7 righe nella tabella.`);
      if (sl.testo) T(s, runs(sl.testo, { color: COL.soft }), { x: M, y: TOP, w: W, h: 0.45, fontSize: 14 });
      const yT = TOP + (sl.testo ? 0.65 : 0.25);
      const hRiga = Math.min(0.62, (BOTTOM - yT - 0.5) / (righeT.length + 1));
      const dati = [intest.map(t => ({ text: String(t), options: { bold: true, color: "FFFFFF", fill: { color: COL.tblTesta }, fontSize: 13, fontFace: F_H } }))];
      righeT.forEach((r, i) => dati.push(r.map((t, j) => ({
        text: String(t), options: { bold: j === 0, color: COL.soft, fill: { color: i % 2 ? COL.tblAlt : "FFFFFF" }, fontSize: 13 },
      }))));
      const wTab = Math.min(W, 2.0 * intest.length + 1.0);
      s.addTable(dati, {
        x: M + (W - wTab) / 2, y: yT, w: wTab, rowH: hRiga,
        border: { type: "solid", color: COL.linea, pt: 0.75 },
        align: "center", valign: "middle", fontFace: F_T,
      });
      if (sl.nota) conPasso(1, () => notaFinale(s, sl.nota, yT + hRiga * (righeT.length + 1) + 0.35));
    }

    // ================= FOTO + TESTO =================
    else if (sl.tipo === "foto") {
      const wImg = 5.1, hImg = 3.9;
      const sinistra = sl.posizione !== "destra";
      const xImg = sinistra ? M : SW - M - wImg;
      const xT = sinistra ? M + wImg + 0.55 : M, wT = W - wImg - 0.55;
      await immagine(s, xImg, TOP + 0.15, wImg, hImg, acc, sl, n);
      const fsF = corpoChe(sl.testo || "", wT, 2.5, 17, 13, 1.3);
      const nr = righe(sl.testo || "", fsF, wT);
      T(s, runs(sl.testo || ""), { x: xT, y: TOP + 0.25, w: wT, h: alt(nr, fsF, 1.3) + 0.1, fontSize: fsF, lineSpacingMultiple: 1.28 });
      if (sl.chiave) {
        const yC = TOP + 0.65 + alt(nr, fsF, 1.3);
        const hC = alt(righe(sl.chiave, 15, wT - 0.7), 15, 1.25) + 0.5;
        if (yC + hC > BOTTOM) avvisi.push(`Slide ${n}: testo + frase chiave troppo lunghi.`);
        conPasso(1, () => {
          scheda(s, xT, yC, wT, hC, acc, 1);
          T(s, runs(sl.chiave, { color: acc, fontFace: F_H }), { x: xT + 0.35, y: yC, w: wT - 0.7, h: hC, fontSize: 15, bold: true, valign: "middle" });
        });
      }
    }

    // ================= GALLERIA =================
    else if (sl.tipo === "galleria") {
      const voci = sl.voci || [];
      if (voci.length > 10) avvisi.push(`Slide ${n}: massimo 10 riquadri nella galleria.`);
      const cols = sl.colonne || (voci.length <= 5 ? voci.length : voci.length <= 8 ? 4 : 5);
      let hDisp = (sl.nota ? BOTTOM - 0.45 : BOTTOM) - TOP;
      // su una riga sola i riquadri non devono diventare colonne strette e altissime
      if (Math.ceil(voci.length / cols) === 1) hDisp = Math.min(hDisp, 3.0);
      const celle = griglia(voci.length, { x: M, y: TOP + ((sl.nota ? BOTTOM - 0.45 : BOTTOM) - TOP - hDisp) / 2, w: W, h: hDisp, cols, gx: 0.24, gy: 0.34 });
      for (let i = 0; i < voci.length; i++) {
        const v = voci[i], c = celle[i];
        PASSO = i + 1;
        T(s, v.etichetta || "", { x: c.x - 0.08, y: c.y, w: c.w + 0.16, h: 0.36, fontSize: 12, bold: true, fontFace: F_H, align: "center", valign: "middle" });
        await immagine(s, c.x, c.y + 0.42, c.w, c.h - 0.42, acc, v, n);
        PASSO = 0;
      }
      if (sl.nota) conPasso(voci.length + 1, () => notaFinale(s, sl.nota, TOP + hDisp + 0.08));
    }

    // ================= CODICE =================
    else if (sl.tipo === "codice") {
      const linee = sl.codice.replace(/\t/g, "    ").split("\n");
      if (linee.length > 14) avvisi.push(`Slide ${n}: codice di ${linee.length} righe, massimo 14.`);
      const conOut = Array.isArray(sl.output) && sl.output.length;
      const wCod = conOut ? 7.4 : W;
      let size = 17;
      const maxLen = Math.max(...linee.map(l => l.length));
      while (size > 11 && (maxLen * size * 0.6) / 72 > wCod - 0.8) size--;
      if ((maxLen * size * 0.6) / 72 > wCod - 0.8) avvisi.push(`Slide ${n}: righe di codice troppo lunghe (${maxLen} caratteri).`);
      const h = alt(linee.length, size, 1.42) + 1.05;
      const yC = TOP + 0.25;
      if (yC + h > BOTTOM) avvisi.push(`Slide ${n}: blocco di codice troppo alto.`);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: yC, w: wCod, h, rectRadius: 0.09, fill: { color: COL.scuro }, line: { color: COL.scuro, width: 1 } });
      ["FF5F57", "FEBC2E", "28C840"].forEach((c, i) =>
        s.addShape(pres.shapes.OVAL, { x: M + 0.28 + i * 0.24, y: yC + 0.28, w: 0.12, h: 0.12, fill: { color: c }, line: { width: 0, color: c } }));
      if (sl.linguaggio) T(s, sl.linguaggio, { x: M + wCod - 1.8, y: yC + 0.22, w: 1.5, h: 0.28, fontSize: 10.5, fontFace: F_C, color: "8FA3B0", align: "right" });
      T(s, codiceRuns(sl.codice), { x: M + 0.38, y: yC + 0.72, w: wCod - 0.76, h: h - 0.9, fontFace: F_C, fontSize: size, lineSpacingMultiple: 1.3 });
      if (conOut) {
        const xo = M + wCod + 0.75, wo = SW - M - xo;
        conPasso(1, () => {
          s.addShape(pres.shapes.RIGHT_ARROW, { x: M + wCod + 0.14, y: yC + h / 2 - 0.16, w: 0.48, h: 0.32, fill: { color: "F3D9A4" }, line: { color: "D9B36C", width: 1 } });
          scheda(s, xo, yC, wo, h, acc);
          T(s, "output", { x: xo + 0.28, y: yC + 0.3, w: wo - 0.5, h: 0.28, fontSize: 11, italic: true, color: COL.softer });
          T(s, sl.output.join("\n"), { x: xo + 0.28, y: yC + 0.72, w: wo - 0.5, h: h - 0.92, fontFace: F_C, fontSize: 13, color: COL.testo, lineSpacingMultiple: 1.3 });
        });
      }
      if (sl.nota) conPasso(2, () => notaFinale(s, sl.nota, yC + h + 0.3));
    }

    // ================= ESERCIZIO =================
    else if (sl.tipo === "esercizio") {
      const wB = 2.9, hB = 1.75, yB = TOP + 0.25;
      scheda(s, M, yB, wB, hB, acc, 1);
      T(s, sl.tempo || "", { x: M, y: yB + 0.36, w: wB, h: 0.9, fontSize: 38, bold: true, color: acc, fontFace: F_H, align: "center" });
      if (sl.modalita) T(s, sl.modalita, { x: M, y: yB + hB + 0.22, w: wB, h: 0.36, fontSize: 14, italic: true, color: COL.soft, align: "center" });
      const xc = M + wB + 0.6, wc = W - wB - 0.6;
      let y = TOP;
      if (sl.consegna) {
        const nr = righe(sl.consegna, 18, wc);
        T(s, runs(sl.consegna), { x: xc, y, w: wc, h: alt(nr, 18, 1.28) + 0.08, fontSize: 18, lineSpacingMultiple: 1.24 });
        y += alt(nr, 18, 1.28) + 0.38;
      }
      const passi = sl.passi || [];
      let fsP = 15;
      const totP = sz => passi.reduce((a, p) => a + Math.max(0.42, alt(righe(p, sz, wc - 0.8), sz, 1.2)) + 0.26, 0);
      while (fsP > 12 && y + totP(fsP) > BOTTOM) fsP -= 0.5;
      if (y + totP(fsP) > BOTTOM) avvisi.push(`Slide ${n}: consegna e passi non ci stanno, accorciali.`);
      for (let i = 0; i < passi.length; i++) {
        const p = passi[i];
        const hp = Math.max(0.42, alt(righe(p, fsP, wc - 0.8), fsP, 1.2));
        const yy = y;
        PASSO = i + 1;
        await distintivo(s, xc, yy + 0.03, 0.38, acc, null, String(i + 1));
        T(s, runs(p, { color: COL.soft }), { x: xc + 0.62, y: yy, w: wc - 0.8, h: hp + 0.06, fontSize: fsP, lineSpacingMultiple: 1.14 });
        PASSO = 0;
        y += hp + 0.26;
      }
    }

    // ================= RIEPILOGO =================
    else if (sl.tipo === "riepilogo") {
      const punti = (sl.punti || []).slice(0, 6);
      if ((sl.punti || []).length > 6) avvisi.push(`Slide ${n}: massimo 6 punti nel riepilogo.`);
      const hDisp = (sl.nota ? BOTTOM - 0.5 : BOTTOM) - TOP;
      const cols = punti.length <= 2 ? punti.length : punti.length <= 4 ? 2 : 3;
      const celle = griglia(punti.length, { x: M, y: TOP, w: W, h: hDisp, cols, gx: 0.26, gy: 0.24 });
      const c0 = celle[0];
      const testoDi = p => (typeof p === "string" ? p : p.testo) || "";
      const fsR = Math.min(...punti.map(p => corpoChe(testoDi(p), c0.w - 1.45, c0.h - 0.4, 15, 11)));
      for (let i = 0; i < punti.length; i++) {
        const p = punti[i], c = celle[i];
        PASSO = i + 1;
        scheda(s, c.x, c.y, c.w, c.h, acc);
        await distintivo(s, c.x + 0.3, c.y + (c.h - 0.56) / 2, 0.56, acc, typeof p === "object" ? p.icona : null, String(i + 1), true);
        T(s, runs(testoDi(p)), { x: c.x + 1.05, y: c.y + 0.1, w: c.w - 1.35, h: c.h - 0.2, fontSize: fsR, lineSpacingMultiple: 1.18, valign: "middle" });
        PASSO = 0;
      }
      if (sl.nota) conPasso(punti.length + 1, () => notaFinale(s, sl.nota, TOP + hDisp + 0.1));
    }

    // ================= MAPPA =================
    else if (sl.tipo === "mappa") {
      const rami = (sl.rami || []).slice(0, 6);
      if ((sl.rami || []).length > 6) avvisi.push(`Slide ${n}: massimo 6 rami nella mappa.`);
      const CC = { x: 5.35, y: 3.66, w: 2.65, h: 1.1 };
      const cc = [CC.x + CC.w / 2, CC.y + CC.h / 2];
      const nw = 2.85, nh = 0.78;
      const pos = {
        tl: [M, 2.4], tr: [SW - M - nw, 2.4], ml: [M, 3.82], mr: [SW - M - nw, 3.82],
        bl: [M, 5.24], br: [SW - M - nw, 5.24], bc: [cc[0] - nw / 2, 5.34], tc: [cc[0] - nw / 2, 2.3],
      };
      const schema = { 1: ["tc"], 2: ["ml", "mr"], 3: ["tl", "tr", "bc"], 4: ["tl", "tr", "bl", "br"], 5: ["tl", "tr", "ml", "mr", "bc"], 6: ["tl", "tr", "ml", "mr", "bl", "br"] }[rami.length] || [];
      const rx = CC.w / 2 + 0.1, ry = CC.h / 2 + 0.1;
      const coloriRami = rami.map(r => typeof r === "string" ? acc : coloreArgomento(r.argomento));
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: CC.x, y: CC.y, w: CC.w, h: CC.h, rectRadius: 0.12, fill: { color: acc }, line: { color: acc, width: 1.5 } });
      T(s, sl.centro || "", { x: CC.x, y: CC.y, w: CC.w, h: CC.h, fontSize: 20, bold: true, fontFace: F_H, color: "FFFFFF", align: "center", valign: "middle" });
      rami.forEach((r, i) => {
        const testo = typeof r === "string" ? r : r.testo;
        const k = schema[i], [x, y] = pos[k];
        const a = coloriRami[i] || acc;
        const anc = k === "tc" ? [x + nw / 2, y + nh] : k === "bc" ? [x + nw / 2, y] : x < cc[0] ? [x + nw, y + nh / 2] : [x, y + nh / 2];
        const dx = anc[0] - cc[0], dy = anc[1] - cc[1];
        const t = 1 / Math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2);
        const p0 = [cc[0] + dx * t, cc[1] + dy * t];
        conPasso(i + 1, () => {
          s.addShape(pres.shapes.LINE, {
            x: Math.min(p0[0], anc[0]), y: Math.min(p0[1], anc[1]),
            w: Math.max(Math.abs(anc[0] - p0[0]), 0.001), h: Math.max(Math.abs(anc[1] - p0[1]), 0.001),
            flipV: (anc[0] - p0[0]) * (anc[1] - p0[1]) < 0,
            line: { color: a, width: 1.5, transparency: 25 },
          });
          scheda(s, x, y, nw, nh, a, 1);
          if (righe(testo, 15, nw - 0.5) > 2) avvisi.push(`Slide ${n}: ramo "${pulito(testo)}" troppo lungo.`);
          T(s, testo, { x: x + 0.2, y, w: nw - 0.4, h: nh, fontSize: pulito(testo).length > 24 ? 13.5 : 15, align: "center", valign: "middle" });
        });
      });
    }

    else avvisi.push(`Slide ${n}: tipo sconosciuto "${sl.tipo}".`);
  }

  const grezzo = Buffer.from(await pres.write({ outputType: "nodebuffer" }));
  const { buf, clic } = await aggiungiAnimazioni(grezzo);
  fs.writeFileSync(outPath, buf);
  console.log(`OK: ${outPath} (${n} slide, ${clic} clic di animazione)`);
  if (spec.colori === "per-argomento" && coloreDi.size) console.log("Colori per argomento: " + [...coloreDi].map(([a, c]) => `${a} = #${c}`).join(", "));
  if (avvisi.length) { console.log("\nAVVISI da correggere prima della consegna:"); [...new Set(avvisi)].forEach(a => console.log(" - " + a)); }
}
main().catch(e => { console.error("ERRORE:", e.message); process.exit(1); });
