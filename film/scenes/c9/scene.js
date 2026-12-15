/* The Lean route: the article's crosswalk (Table 2), manuscript beside Lean source, rows lit as they are read, the Lean
   declarations named as in the pinned source; and an exact Laurent example for the residue identity:
   f = X^3 (1 + 2X): X f'/f = 3 + 2X/(1 + 2X) = 3 + 2X - 4X^2 + 8X^3 - ..., constant coefficient 3 = order of f. */
installBeats(window.__BEATS__);

const D = {
  intro: need("c9b1", "lead", 2.8, "chapter title over the table header; the first row on screen before the first word"),
  rdc: need("c9b1", "inducts", 0.5, "reduction row"),
  alg: need("c9b1", "separate", 0.5, "algebraic endpoints row"),
  res: need("c9b2", "residue", 0.5, "moving-endpoint row, residue first"),
  ex: need("c9b2", "Laurent", 0.6, "the Laurent example"),
  plane: need("c9b3", "plane", 0.5, "approximation plane"),
  pack: need("c9b3", "packing", 0.5, "jet and packing bounds"),
  out: need("c9b3", "tail", 1.2, "last row read, then the picture fades"),
};

const { op, powerOut, powerIn, gate, swap } = KIT;
const T = {
  b1: beatStart("c9b1"), different: cue("c9b1", "different"), inducts: cue("c9b1", "inducts"), primitive: cue("c9b1", "primitive"),
  separate: cue("c9b1", "separate"), elim: cue("c9b1", "eliminates"),
  b2: beatStart("c9b2"), residue: cue("c9b2", "residue"), laurent: cue("c9b2", "Laurent"), constant: cue("c9b2", "constant"),
  extract: cue("c9b2", "extract"),
  b3: beatStart("c9b3"), plane: cue("c9b3", "plane"), ultra: cue("c9b3", "ultrafilter"), spans: cue("c9b3", "spans"),
  jet: cue("c9b3", "jet"), packing: cue("c9b3", "packing"), excluded: cue("c9b3", "excluded"),
  end: beatEnd("c9b3"), holdEnd: beatHoldEnd("c9b3"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 9, title: "The Lean route", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);

/* table: row labels x 120-400, manuscript column x 420-1020, Lean column x 1060-1800 */
const RL = 120, MX = 430, LX = 1070, MW = 600, LW = 730;
const hM = KIT.text(content, "h-ms", "Manuscript", { x: MX + 22, y: 150, kind: "strong" });
const hL = KIT.text(content, "h-lean", "Lean source", { x: LX + 22, y: 150, kind: "strong" });
const hMbar = KIT.svgEl(svg, "rect", { x: MX, y: 196, width: MW, height: 5, fill: "var(--status-claimed)" });
const hLbar = KIT.svgEl(svg, "rect", { x: LX, y: 196, width: LW, height: 5, fill: "var(--status-lean)" });
const ROWS = [
  { id: "rdc", label: "Reduction", y: 212, h: 160,
    ms: "shortest counterexample\nafter adjoining $2\\pi i$",
    lean: "induction on the rational dimension;\na primitive counterexample", code: "Schanuel.Conjecture.holds" },
  { id: "alg", label: "Algebraic\nendpoints", y: 384, h: 160,
    ms: "Galois action, fixed line test\n(Proposition 3.2)",
    lean: "a separate chain on logarithms\nof nonzero algebraic numbers", code: "Exponential.LogAI.assembled" },
  { id: "mov", label: "Moving\nendpoint", y: 556, h: 206,
    ms: "jets force a subgroup germ;\na residue gives\na forbidden integer vector",
    lean: "residue first: Laurent series;\nan approximation plane;\njet and packing bounds collide", code: "NoCounterexample.holds" },
];
function cell(name, x, y, w, h) {
  const d = document.createElement("div");
  d.className = "crow stage-abs"; d.dataset.box = name; d.dataset.group = name.split("-")[0] + "-" + name.split("-")[1];
  Object.assign(d.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
  content.appendChild(d); return d;
}
const rows = ROWS.map(r => {
  const lab = KIT.text(content, "lab-" + r.id, r.label, { x: RL, y: r.y + 14, w: 290, kind: "label", nowrap: false });
  const cm = cell("ms-" + r.id, MX, r.y, MW, r.h), cl = cell("ln-" + r.id, LX, r.y, LW, r.h);
  const tm = KIT.text(cm, "ms-t-" + r.id, r.ms, { x: 22, y: 12, w: MW - 40, kind: "label", nowrap: false }); tm.dataset.group = "ms-" + r.id;
  const tl = KIT.text(cl, "ln-t-" + r.id, r.lean, { x: 22, y: 12, w: LW - 40, kind: "label", nowrap: false }); tl.dataset.group = "ln-" + r.id;
  const code = KIT.text(content, "code-" + r.id, r.code, { x: LX + 22, y: r.y + r.h - 40, kind: "aux" });
  code.classList.add("t-code"); code.dataset.words = "skip"; code.dataset.group = "ln-" + r.id;
  return { r, lab, cm, cl, tm, tl, code };
});
/* thin rules between the rows: the table's frame, on screen from the start */
ROWS.forEach(r => KIT.svgEl(svg, "line", { x1: RL, y1: r.y + r.h + 5, x2: LX + LW, y2: r.y + r.h + 5, stroke: "var(--rule)", "stroke-width": 1.5 }));
/* the Laurent example, under the table */
const ex1 = KIT.text(content, "ex-1", "$f=X^{3}(1+2X)$:", { x: RL, y: 806, kind: "label", color: "--integer" });
const ex2 = KIT.text(content, "ex-2", "$\\dfrac{X f'}{f}=3+\\dfrac{2X}{1+2X}=\\htmlClass{c-int}{3}+2X-4X^{2}+8X^{3}-\\cdots$", { x: RL + 330, y: 788, kind: "label" });
const exNote = KIT.text(content, "ex-note", "constant coefficient $3$:\nthe order of $f$", { x: 1360, y: 796, kind: "aux", color: "--integer" });

window.sceneEvents = [
  [T.inducts, "c9b1", "reduction row"],
  [T.separate, "c9b1", "algebraic endpoints row (LogAI)"],
  [T.residue, "c9b2", "moving endpoint: the residue first"],
  [T.laurent, "c9b2", "exact Laurent example"],
  [T.plane, "c9b3", "approximation plane; jet and packing bounds"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* the table frame and the first row are the opening picture */
  [hM, hL].forEach(d => op(d, 1));
  const show = [1, powerOut(t, T.separate - 0.3, 0.4), powerOut(t, T.residue - 0.3, 0.4)];
  const lit = [gate(t, T.inducts - 0.2, T.separate - 0.3, 0.3, 0.25), gate(t, T.separate - 0.2, T.b2 - 0.3, 0.3, 0.25), powerOut(t, T.residue - 0.2, 0.3)];
  rows.forEach((x, i) => {
    /* the row names are the table's frame and stand from the start; the cells arrive as they are read */
    op(x.lab, 1);
    [x.tm, x.tl].forEach(d => op(d, show[i]));
    op(x.cm, 1); op(x.cl, 1);
    op(x.code, show[i]);
    const on = lit[i] > 0.5;
    x.cm.className = "crow stage-abs" + (on ? " on-ms" : "");
    x.cl.className = "crow stage-abs" + (on ? " on" : "");
  });
  op(ex1, powerOut(t, T.laurent - 0.3, 0.4)); op(ex2, powerOut(t, T.laurent + 0.2, 0.4));
  op(exNote, powerOut(t, T.constant - 0.3, 0.4));
};
window.setTime(0);
