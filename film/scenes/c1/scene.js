/* Cold open: e and pi on the number line, the pair (e, pi) in the plane, and the zero set of 3x^2 - 2y^2 through
   (sqrt 2, sqrt 3). Every point and curve is placed by its exact value on one shared scale. */
installBeats(window.__BEATS__);

const D = {
  line: need("c1b1", "lead", 0.5, "number line on screen before the first word"),
  pi: need("c1b2", "two", 1.0, "pi moves to the vertical axis as it grows"),
  pt: need("c1b2", "pair", 0.8, "the point (e, pi) and its guides"),
  layout: need("c1b2", "Could", 1.0, "the number line settles into the axis of the plane"),
  roots: need("c1b3", "square", 0.6, "the point (sqrt 2, sqrt 3) and its guides"),
  curve: need("c1b3", "three", 1.2, "the zero set of 3x^2 - 2y^2 draws from the origin"),
  rail: need("c1b4", "Stephen", 0.6, "the rail changes to the conjecture"),
  cards: need("c1b5", "OpenAI", 0.5, "the rail clears for the cards"),
  out: need("c1b5", "tail", 1.2, "last card read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap, mix } = KIT;
const T = {
  e: cue("c1b1", "e"), pi: cue("c1b1", "pi"), trans: cue("c1b1", "transcendental"),
  neither: cue("c1b1", "Neither"),
  b2: beatStart("c1b2"), poly: cue("c1b2", "polynomial"), two: cue("c1b2", "two"), pair: cue("c1b2", "pair"),
  b3: beatStart("c1b3"), linear: cue("c1b3", "Linear"), square: cue("c1b3", "square"), ratio: cue("c1b3", "ratio"),
  three: cue("c1b3", "three"), zero: cue("c1b3", "zero"),
  b4: beatStart("c1b4"), stephen: cue("c1b4", "Stephen"), difference: cue("c1b4", "difference"),
  proposed: cue("c1b4", "proposed"), lang: cue("c1b4", "Lang"),
  b5: beatStart("c1b5"), openai: cue("c1b5", "OpenAI"), yet: cue("c1b5", "yet"),
  rebuilt: cue("c1b5", "We"), end: beatEnd("c1b5"), holdEnd: beatHoldEnd("c1b5"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 1, title: "Two constants" });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);
const el = (tag, attrs, parent = svg) => KIT.svgEl(parent, tag, attrs);

/* One scale for both axes. The opening number line (360 px per unit, centred) settles into the plot's x-axis
   (170 px per unit, origin at (300, 830)) as the second beat begins; both are the same line, so it moves. */
const L0 = { ox: 240, oy: 520, s: 360 }, L1 = { ox: 300, oy: 830, s: 170 }, MAX = 4;
let G = L1;
const X = v => G.ox + v * G.s, Y = v => G.oy - v * G.s;
const E = Math.E, PI = Math.PI, R2 = Math.SQRT2, R3 = Math.sqrt(3);
const set = (node, attrs) => { for (const k in attrs) node.setAttribute(k, typeof attrs[k] === "number" ? attrs[k].toFixed(2) : attrs[k]); };
const place = (d, x, y) => { d.style.left = x.toFixed(2) + "px"; d.style.top = y.toFixed(2) + "px"; };

const xAxis = el("line", { stroke: "var(--ink-muted)", "stroke-width": 2 });
const yAxis = el("line", { stroke: "var(--ink-muted)", "stroke-width": 2 });
const xTicks = [], yTicks = [];
for (let k = 0; k <= MAX; k++) {
  xTicks.push({ k, line: el("line", { stroke: "var(--ink-muted)", "stroke-width": 2 }),
    text: KIT.text(content, "xt" + k, String(k), { x: 0, y: 0, w: 60, align: "center", kind: "aux" }) });
  if (k > 0) yTicks.push({ k, line: el("line", { stroke: "var(--ink-muted)", "stroke-width": 2 }),
    text: KIT.text(content, "yt" + k, String(k), { x: 0, y: 0, w: 40, align: "right", kind: "aux" }) });
}

/* e and pi; pi then travels to the vertical axis along a quarter circle about the origin */
const eDot = el("circle", { r: 9, fill: "var(--endpoint)", opacity: 0 });
const piDot = el("circle", { r: 9, fill: "var(--arg)", opacity: 0 });
const eLab = KIT.text(content, "e-label", "$e = 2.71828\\ldots$", { x: 0, y: 0, w: 260, align: "right", kind: "label", color: "--endpoint" });
const eLab2 = KIT.text(content, "e-label-2", "$e = 2.71828\\ldots$", { x: 0, y: 0, kind: "label", color: "--endpoint" });
const piLab = KIT.text(content, "pi-label", "$\\pi = 3.14159\\ldots$", { x: 0, y: 0, kind: "label", color: "--arg" });
const trans = KIT.text(content, "transcendental", "both transcendental", { x: 0, y: 0, w: 400, align: "center", kind: "label" });
const piArc = el("path", { d: "", fill: "none", stroke: "var(--arg)", "stroke-width": 1.5, "stroke-dasharray": "5 6", opacity: 0 });

/* the pair (e, pi): guides from both axes */
const gx = el("line", { stroke: "var(--endpoint)", "stroke-width": 1.5, "stroke-dasharray": "6 6", opacity: 0 });
const gy = el("line", { stroke: "var(--arg)", "stroke-width": 1.5, "stroke-dasharray": "6 6", opacity: 0 });
const pairDot = el("circle", { r: 11, fill: "var(--ink)", opacity: 0 });
const pairLab = KIT.text(content, "pair-label", "$(e,\\pi)$", { x: 0, y: 0, kind: "label" });

/* (sqrt 2, sqrt 3) and a piece of the zero set of 3x^2 - 2y^2 around it: the ray y = sqrt(3/2) x for 0 <= x <= 2.05.
   The whole ray passes 0.19 units from (e, pi); a longer piece would look as if it went through that point. */
const SLOPE = Math.sqrt(1.5), XEND = 2.05;
const r2x = el("line", { stroke: "var(--ink-muted)", "stroke-width": 1.5, "stroke-dasharray": "6 6", opacity: 0 });
const r3y = el("line", { stroke: "var(--ink-muted)", "stroke-width": 1.5, "stroke-dasharray": "6 6", opacity: 0 });
const curve = el("line", { stroke: "var(--ink)", "stroke-width": 3.5, "stroke-linecap": "round", opacity: 0 });
const rootDot = el("circle", { r: 10, fill: "var(--paper)", stroke: "var(--ink)", "stroke-width": 3, opacity: 0 });
const rootLab = KIT.text(content, "root-label", "$(\\sqrt2,\\sqrt3)$", { x: 0, y: 0, kind: "label" });
const curveLab = KIT.text(content, "curve-label", "$3x^2-2y^2=0$", { x: 0, y: 0, kind: "label" });

/* the rail (x 1256-1800): one group of text at a time */
const RX = 1256, RW = 544;
const q1 = KIT.text(content, "q-poly", "a nonzero polynomial $P(x,y)$\nwith rational coefficients", { x: RX, y: 290, w: RW, kind: "label", nowrap: false });
const q2 = KIT.text(content, "q-zero", "$P(e,\\pi)=0\\;?$", { x: RX, y: 400, kind: "statement" });
const l1 = KIT.text(content, "lin-1", "$\\sqrt3/\\sqrt2$ is irrational:", { x: RX, y: 270, kind: "label" });
const l2 = KIT.text(content, "lin-2", "linearly independent over $\\mathbb Q$", { x: RX, y: 316, kind: "label" });
const l3 = KIT.text(content, "lin-3", "$3\\cdot2-2\\cdot3=0$:", { x: RX, y: 420, kind: "label" });
const l4 = KIT.text(content, "lin-4", "algebraically dependent", { x: RX, y: 466, kind: "label" });
const c1 = KIT.text(content, "conj-1", "Schanuel's conjecture", { x: RX, y: 270, kind: "strong" });
const c2 = KIT.text(content, "conj-2", "linear versus\nalgebraic independence", { x: RX, y: 326, w: RW, kind: "label", nowrap: false });
const c3 = KIT.text(content, "conj-3", "Stephen Schanuel, 1960s", { x: RX, y: 470, kind: "aux" });
const c4 = KIT.text(content, "conj-4", "recorded by Serge Lang, 1966", { x: RX, y: 506, kind: "aux" });
const rel = KIT.text(content, "release", "OpenAI, 12 December 2026", { x: RX, y: 190, kind: "label" });
const card1 = KIT.card(content, { box: "card-ms", status: "manuscript", title: "Manuscript claim", lines: ["not yet independently refereed"], x: RX, y: 270 });
const card2 = KIT.card(content, { box: "card-lean", status: "interpretation", title: "Lean proof", lines: ["not rebuilt by us; axioms not audited"], x: RX, y: 430 });

window.sceneEvents = [
  [T.e, "c1b1", "e and pi on the number line"],
  [T.two, "c1b2", "the plane: pi moves to the vertical axis"],
  [T.pair, "c1b2", "the point (e, pi)"],
  [T.square, "c1b3", "(sqrt 2, sqrt 3)"],
  [T.three, "c1b3", "3x^2 - 2y^2 = 0 through it"],
  [T.stephen, "c1b4", "Schanuel's conjecture: linear versus algebraic independence"],
  [T.openai, "c1b5", "release card; Lean card"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* layout: the opening number line settles into the plot's axis as the second beat begins */
  const lay = sineInOut(t, T.b2 - 0.2, 1.0);
  G = { ox: mix(L0.ox, L1.ox, lay), oy: mix(L0.oy, L1.oy, lay), s: mix(L0.s, L1.s, lay) };
  set(xAxis, { x1: X(0), y1: Y(0), x2: X(MAX), y2: Y(0) });
  xTicks.forEach(k => { set(k.line, { x1: X(k.k), y1: Y(0), x2: X(k.k), y2: Y(0) + 9 }); place(k.text, X(k.k) - 30, Y(0) + 12); op(k.text, 1); });
  const eK = powerOut(t, T.e - 0.3, 0.4), piK = powerOut(t, T.pi - 0.3, 0.4);
  set(eDot, { cx: X(E), cy: Y(0), opacity: eK });
  /* the label of e changes sides with the layout (left of the point on the line, right of its guide in the plane) */
  const eSw = swap(t, Math.max(T.b2 + 0.9, T.two + 0.45));   /* after pi has left the line, so the labels never meet */
  place(eLab, X(E) - 274, Y(0) - 58); op(eLab, eK * eSw.oldK);
  place(eLab2, X(E) + 16, Y(0) - 58); op(eLab2, eSw.newK);
  /* pi travels to the vertical axis (sine in-out, 1 s) as "pair" is said; its label goes with it */
  const mv = sineInOut(t, T.two - 0.3, 1.0);
  const ang = mv * Math.PI / 2;
  const px = X(PI * Math.cos(ang)), py = Y(PI * Math.sin(ang));
  set(piDot, { cx: px, cy: py, opacity: piK });
  set(piArc, { d: `M ${X(PI).toFixed(2)} ${Y(0).toFixed(2)} A ${(PI * G.s).toFixed(2)} ${(PI * G.s).toFixed(2)} 0 0 0 ${px.toFixed(2)} ${py.toFixed(2)}`, opacity: mv > 0 && mv < 1 ? 0.8 : 0 });
  if (mv < 0.5) place(piLab, X(PI) + 16, Y(0) - 58); else place(piLab, X(0) + 22, Y(PI) - 50);
  op(piLab, piK * (mv < 0.5 ? 1 - powerIn(mv, 0.2, 0.3) : powerOut(mv, 0.5, 0.5)));
  place(trans, (X(E) + X(PI)) / 2 - 200, Y(0) - 120);
  op(trans, gate(t, T.trans - 0.2, T.b2 - 0.5, 0.4, 0.3));
  /* vertical axis grows with the move of pi */
  const yk = sineInOut(t, T.two - 0.6, 0.8);
  set(yAxis, { x1: X(0), y1: Y(0), x2: X(0), y2: Y(0) - yk * MAX * G.s });
  yTicks.forEach(k => {
    set(k.line, { x1: X(0) - 9, y1: Y(k.k), x2: X(0), y2: Y(k.k), opacity: yk >= k.k / MAX ? 1 : 0 });
    place(k.text, X(0) - 60, Y(k.k) - 16); op(k.text, powerOut(t, T.two - 0.6 + 0.8 * k.k / MAX, 0.3));
  });
  /* the pair */
  const pK = powerOut(t, T.pair + 0.4, 0.4);
  set(gx, { x1: X(E), y1: Y(0), x2: X(E), y2: Y(PI), opacity: pK });
  set(gy, { x1: X(0), y1: Y(PI), x2: X(E), y2: Y(PI), opacity: pK });
  set(pairDot, { cx: X(E), cy: Y(PI), opacity: pK });
  place(pairLab, X(E) + 22, Y(PI) - 56); op(pairLab, pK);
  /* (sqrt 2, sqrt 3) and the piece of its curve */
  const rK = powerOut(t, T.square - 0.3, 0.45);
  set(r2x, { x1: X(R2), y1: Y(0), x2: X(R2), y2: Y(R3), opacity: rK });
  set(r3y, { x1: X(0), y1: Y(R3), x2: X(R2), y2: Y(R3), opacity: rK });
  set(rootDot, { cx: X(R2), cy: Y(R3), opacity: rK });
  place(rootLab, X(R2) + 22, Y(R3) + 2); op(rootLab, rK);
  const cK = sineInOut(t, T.three - 0.2, 1.0);
  set(curve, { x1: X(0), y1: Y(0), x2: X(XEND * cK), y2: Y(XEND * cK * SLOPE), opacity: cK > 0 ? 1 : 0 });
  place(curveLab, X(XEND) - 300, Y(XEND * SLOPE) - 50); op(curveLab, powerOut(t, T.three + 0.5, 0.4));

  /* rail: question (b2), linear versus algebraic (b3), the conjecture (b4), the cards (b5); never text over text */
  const s3 = swap(t, T.linear), s4 = swap(t, T.stephen), s5 = swap(t, T.openai);
  op(q1, powerOut(t, T.poly - 0.3, 0.4) * s3.oldK); op(q2, powerOut(t, T.pair - 0.1, 0.4) * s3.oldK);
  op(l1, powerOut(t, T.ratio - 0.4, 0.4) * s4.oldK); op(l2, powerOut(t, T.ratio - 0.4, 0.4) * s4.oldK);
  op(l3, powerOut(t, T.three - 0.2, 0.4) * s4.oldK); op(l4, powerOut(t, T.zero - 0.1, 0.4) * s4.oldK);
  op(c1, s4.newK * s5.oldK); op(c2, powerOut(t, T.difference - 0.3, 0.4) * s5.oldK);
  op(c3, powerOut(t, T.proposed - 0.3, 0.4) * s5.oldK); op(c4, powerOut(t, T.lang - 0.3, 0.4) * s5.oldK);
  op(rel, s5.newK);
  card1.setK(powerOut(t, T.yet - 0.6, 0.4));
  card2.setK(powerOut(t, T.rebuilt - 0.3, 0.4));
};
window.setTime(0);
