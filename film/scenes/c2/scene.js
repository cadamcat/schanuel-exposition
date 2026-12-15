/* The conjecture. The complex plane on one scale: a rationally independent example z = (sqrt2/2, i sqrt3, -1 + i)
   and its exponentials (exact values), then the arguments 1 and i pi with their exponentials e and -1. */
installBeats(window.__BEATS__);

const D = {
  intro: need("c2b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word"),
  pts: need("c2b1", "Take", 0.5, "the example arguments"),
  list: need("c2b1", "List", 1.2, "the exponentials and their arrows"),
  formula: need("c2b2", "Schanuel's", 0.6, "the inequality"),
  db: need("c2b2", "MathDB", 0.5, "the MathDB tag"),
  swap: need("c2b3", "take", 1.0, "the example changes to 1 and i pi"),
  exps: need("c2b3", "exponentials", 0.8, "e and minus 1 with their arrows"),
  alg: need("c2b4", "algebraic", 0.5, "algebraic points ringed"),
  out: need("c2b4", "tail", 1.0, "conclusion read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap, mix } = KIT;
const T = {
  b1: beatStart("c2b1"), take: cue("c2b1", "Take"), indep: cue("c2b1", "linearly"), only: cue("c2b1", "only"),
  list: cue("c2b1", "List"), exps1: cue("c2b1", "exponentials"),
  b2: beatStart("c2b2"), trdeg: cue("c2b2", "transcendence"), largest: cue("c2b2", "largest"),
  schanuel: cue("c2b2", "Schanuel's"), least: cue("c2b2", "least"), problem: cue("c2b2", "problem"),
  b3: beatStart("c2b3"), openai: cue("c2b3", "OpenAI's"), take3: cue("c2b3", "take"), ipi: cue("c2b3", "i"),
  they: cue("c2b3", "They"), exps3: cue("c2b3", "exponentials"), minus: cue("c2b3", "minus"),
  b4: beatStart("c2b4"), alg: cue("c2b4", "algebraic"), thus: cue("c2b4", "Thus"), forces: cue("c2b4", "forces"),
  end: beatEnd("c2b4"), holdEnd: beatHoldEnd("c2b4"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 2, title: "The conjecture", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);
const el = (tag, attrs, parent = svg) => KIT.svgEl(parent, tag, attrs);
const set = (node, attrs) => { for (const k in attrs) node.setAttribute(k, typeof attrs[k] === "number" ? attrs[k].toFixed(2) : attrs[k]); };

/* the complex plane: 190 px per unit on both axes, origin at (454, 755); Re from -1.6 to 3.2, Im from -0.6 to 3.5 */
const O = { x: 454, y: 755 }, S = 190;
const X = v => O.x + v * S, Y = v => O.y - v * S;
const axes = el("g", {});
el("line", { x1: X(-1.6), y1: Y(0), x2: X(3.2), y2: Y(0), stroke: "var(--ink-muted)", "stroke-width": 2 }, axes);
el("line", { x1: X(0), y1: Y(-0.6), x2: X(0), y2: Y(3.5), stroke: "var(--ink-muted)", "stroke-width": 2 }, axes);
const tickText = [];
[-1, 1, 2, 3].forEach(k => {
  el("line", { x1: X(k), y1: Y(0), x2: X(k), y2: Y(0) + 9, stroke: "var(--ink-muted)", "stroke-width": 2 }, axes);
  tickText.push(KIT.text(content, "re" + k, String(k).replace("-", "−"), { x: X(k) - 30, y: Y(0) + 12, w: 60, align: "center", kind: "aux" }));
});
[1, 2, 3].forEach(k => {
  el("line", { x1: X(0) - 9, y1: Y(k), x2: X(0), y2: Y(k), stroke: "var(--ink-muted)", "stroke-width": 2 }, axes);
  /* the tick at 3i keeps no label: the arrow from i pi leaves through that corner */
  if (k < 3) tickText.push(KIT.text(content, "im" + k, (k === 1 ? "" : k) + "i", { x: X(0) - 64, y: Y(k) - 16, w: 48, align: "right", kind: "aux" }));
});

/* points: arguments in the argument colour, exponentials in the endpoint colour. Filled: the example's values;
   a ring marks an algebraic number in the last beat. */
function point(name, z, w, tex, color, dx, dy, opts = {}) {
  const dot = el("circle", { cx: X(z[0]), cy: Y(z[1]), r: 9, fill: `var(${color})`, opacity: 0 });
  const lab = KIT.text(content, name, tex, { x: X(z[0]) + dx, y: Y(z[1]) + dy, kind: "label", color, w: opts.w, align: opts.align });
  return { dot, lab, z };
}
/* an arrow z -> e^z: a gentle arc with an arrowhead, marking the map, not a path */
function arrow(a, b, bend) {
  const ax = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]);
  const mx = (ax + bx) / 2, my = (ay + by) / 2, nx = -(by - ay), ny = bx - ax, L = Math.hypot(nx, ny);
  const cx = mx + bend * nx / L, cy = my + bend * ny / L;
  const len = Math.hypot(bx - ax, by - ay);
  /* stop 16 px short of both points */
  const path = el("path", { d: `M ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`, fill: "none", stroke: "var(--ink-muted)", "stroke-width": 1.8, opacity: 0 });
  const L0 = path.getTotalLength();
  path.setAttribute("stroke-dasharray", `0 16 ${L0 - 32} 16`);
  const tip = path.getPointAtLength(L0 - 16), back = path.getPointAtLength(L0 - 30);
  const ux = tip.x - back.x, uy = tip.y - back.y, ul = Math.hypot(ux, uy) || 1;
  const hx = ux / ul, hy = uy / ul;
  const head = el("path", { d: `M ${tip.x} ${tip.y} L ${tip.x - 12 * hx + 6 * hy} ${tip.y - 12 * hy - 6 * hx} L ${tip.x - 12 * hx - 6 * hy} ${tip.y - 12 * hy + 6 * hx} Z`, fill: "var(--ink-muted)", opacity: 0 });
  return { path, head, len: L0 };
}

const R = Math.SQRT1_2, R3 = Math.sqrt(3);
const ex = (z) => [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])];
const zs = [[R, 0], [0, R3], [-1, 1]];
const gen = [
  point("z1", zs[0], null, "$z_1=\\tfrac{\\sqrt2}{2}$", "--arg", 10, -80),
  point("z2", zs[1], null, "$z_2=i\\sqrt3$", "--arg", 18, -48, { w: 200 }),
  point("z3", zs[2], null, "$z_3=-1+i$", "--arg", -100, -54),
];
const genE = [
  point("ez1", ex(zs[0]), null, "$e^{z_1}$", "--endpoint", -22, -56),
  point("ez2", ex(zs[1]), null, "$e^{z_2}$", "--endpoint", -96, 12),
  point("ez3", ex(zs[2]), null, "$e^{z_3}$", "--endpoint", 16, -40),
];
const genA = [arrow(zs[0], ex(zs[0]), 20), arrow(zs[1], ex(zs[1]), -50), arrow(zs[2], ex(zs[2]), 50)];

const Ipi = [0, Math.PI];
const ex2 = [
  point("one", [1, 0], null, "$1$", "--arg", -8, -54),
  point("ipi", Ipi, null, "$i\\pi$", "--arg", 20, -20),
];
const ex2E = [
  point("e", [Math.E, 0], null, "$e$", "--endpoint", -8, -54),
  point("minus1", [-1, 0], null, "$-1$", "--endpoint", -70, -48),
];
const ex2A = [arrow([1, 0], [Math.E, 0], -40), arrow(Ipi, [-1, 0], 70)];
const rings = [[1, 0], [-1, 0]].map(z => el("circle", { cx: X(z[0]), cy: Y(z[1]), r: 17, fill: "none", stroke: "var(--ink)", "stroke-width": 2, opacity: 0 }));
const algTags = [1, -1].map((v, i) => KIT.text(content, "alg-tag-" + i, "algebraic", { x: X(v) - 70, y: Y(0) + 46, w: 140, align: "center", kind: "aux", group: "alg" }));

/* the rail */
const RX = 1160, RW = 640;
const indep = KIT.text(content, "indep", "linearly independent over $\\mathbb Q$", { x: RX, y: 200, kind: "label" });
const only = KIT.text(content, "only", "$a_1z_1+\\dots+a_nz_n=0,\\ a_j\\in\\mathbb Q$\nonly when all $a_j=0$", { x: RX, y: 250, kind: "aux" });
const rowA = KIT.text(content, "row-args", "$z_1,\\ \\dots,\\ z_n$", { x: RX, y: 380, w: 400, kind: "label", color: "--arg" });
const rowE = KIT.text(content, "row-exps", "$e^{z_1},\\ \\dots,\\ e^{z_n}$", { x: RX, y: 430, kind: "label", color: "--endpoint" });
const f1 = KIT.text(content, "trdeg-1", "$\\operatorname{trdeg}_{\\mathbb Q}\\,\\mathbb Q(z_1,\\dots,z_n,$", { x: RX, y: 360, kind: "statement", group: "trdeg" });
const f2 = KIT.text(content, "trdeg-2", "$e^{z_1},\\dots,e^{z_n})\\ \\ge\\ n$", { x: RX + 60, y: 424, kind: "statement", group: "trdeg" });
const defn = KIT.text(content, "trdeg-def", "trdeg: the largest number of\nalgebraically independent elements", { x: RX, y: 520, kind: "aux" });
const db = KIT.text(content, "mathdb", "MathDB problem 316100", { x: RX, y: 600, kind: "label" });
const card = KIT.card(content, { box: "card-ms", status: "manuscript", title: "Manuscript claim", lines: ["the full result"], x: RX, y: 170 });
const row3A = KIT.text(content, "row3-args", "$z=(1,\\ i\\pi)$", { x: RX, y: 340, kind: "label", color: "--arg" });
const row3E = KIT.text(content, "row3-exps", "$e^{z}=(e,\\ -1)$", { x: RX, y: 390, kind: "label", color: "--endpoint" });
const algR = KIT.text(content, "alg-rail", "$i,\\ 1,\\ -1$ algebraic", { x: RX, y: 470, kind: "label" });
const concl = KIT.text(content, "conclusion", "$e$ and $\\pi$ algebraically\nindependent", { x: RX, y: 560, kind: "strong" });

window.sceneEvents = [
  [T.take, "c2b1", "example arguments in the plane"],
  [T.list, "c2b1", "their exponentials"],
  [T.trdeg, "c2b2", "trdeg >= n"],
  [T.problem, "c2b2", "MathDB 316100"],
  [T.take3, "c2b3", "1 and i pi; e and -1"],
  [T.alg, "c2b4", "algebraic numbers ringed; e and pi algebraically independent"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

function showPoint(p, k) { p.dot.setAttribute("opacity", k); op(p.lab, k); }
function showArrow(a, k) {
  a.path.setAttribute("opacity", k > 0 ? 1 : 0);
  const L0 = a.len, vis = Math.max(0, (L0 - 32) * k);
  a.path.setAttribute("stroke-dasharray", `0 16 ${vis.toFixed(2)} ${(L0 + 16).toFixed(2)}`);
  a.head.setAttribute("opacity", k >= 1 ? 1 : 0);
}

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  if (t >= 2) op(chapter.el, stay);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* the plane is on screen when the title card cuts away */
  const ex1Out = swap(t, T.take3 - 0.2, 0.4, 0.4);
  op(axes, 1); axes.setAttribute("opacity", 1); tickText.forEach(d => op(d, 1));
  gen.forEach((p, i) => showPoint(p, powerOut(t, T.take - 0.3 + 0.25 * i, 0.4) * ex1Out.oldK));
  genA.forEach((a, i) => showArrow(a, sineInOut(t, T.list - 0.2 + 0.15 * i, 0.7) * ex1Out.oldK));
  genE.forEach((p, i) => showPoint(p, powerOut(t, T.list + 0.35 + 0.15 * i, 0.4) * ex1Out.oldK));
  ex2.forEach((p, i) => showPoint(p, powerOut(t, T.take3 + 0.3 + 0.5 * i, 0.4)));
  ex2A.forEach((a, i) => showArrow(a, sineInOut(t, T.exps3 - 0.2 + 0.3 * i, 0.7)));
  ex2E.forEach((p, i) => showPoint(p, powerOut(t, T.exps3 + 0.4 + 0.3 * i, 0.4)));
  const rk = powerOut(t, T.alg - 0.2, 0.4);
  rings.forEach(r => r.setAttribute("opacity", rk));
  algTags.forEach(d => op(d, rk));

  /* rail: independence, the two lists; the inequality; the e, pi example; the conclusion */
  const sF = swap(t, T.trdeg - 0.1), s3 = swap(t, T.openai - 0.1);
  op(indep, powerOut(t, T.indep - 0.3, 0.4) * sF.oldK);
  op(only, powerOut(t, T.only - 0.3, 0.4) * sF.oldK);
  op(rowA, powerOut(t, T.list - 0.3, 0.4) * sF.oldK);
  op(rowE, powerOut(t, T.exps1 - 0.3, 0.4) * sF.oldK);
  op(f1, sF.newK * s3.oldK); op(f2, sF.newK * s3.oldK);   /* the inequality arrives whole */
  op(defn, powerOut(t, T.largest - 0.3, 0.4) * s3.oldK);
  op(db, powerOut(t, T.problem - 0.3, 0.4) * s3.oldK);
  card.setK(s3.newK);
  op(row3A, powerOut(t, T.take3 + 0.3, 0.4));
  op(row3E, powerOut(t, T.exps3 + 0.2, 0.4));
  op(algR, powerOut(t, T.alg - 0.2, 0.4));
  op(concl, powerOut(t, T.forces - 0.2, 0.4));
};
window.setTime(0);
