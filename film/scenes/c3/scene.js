/* What was known: two boundary cases on two real number lines with one shared scale (320 px per unit),
   each argument joined to its exponential by an arc. Exact values: 1, sqrt 2 -> e, e^sqrt2 (algebraic arguments),
   log 2, log 3 -> 2, 3 (algebraic exponentials). A ring marks an algebraic number, a filled disc a transcendental one.
   Then Ax's analogue for power series, as a statement. */
installBeats(window.__BEATS__);

const D = {
  intro: need("c3b1", "lead", 2.25, "chapter title held 2 s over the first picture, which is on screen 0.25 s before the first word"),
  line1: need("c3b1", "algebraic", 0.5, "the algebraic arguments on the first line"),
  exp1: need("c3b1", "exponentials", 1.0, "their exponentials and arcs"),
  sharp: need("c3b1", "sharp", 0.5, "the count: exactly 2"),
  line2: need("c3b2", "logarithms", 1.0, "the second line: logarithms and their exponentials"),
  move: need("c3b2", "At", 1.0, "the first line moves up to make room"),
  baker: need("c3b2", "Baker", 0.5, "Baker's statement"),
  ask: need("c3b2", "instead", 0.5, "Schanuel's question for logarithms"),
  ax: need("c3b3", "power", 0.5, "Ax's statement"),
  out: need("c3b3", "tail", 1.6, "Ax's bound read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap } = KIT;
const T = {
  b1: beatStart("c3b1"), alg: cue("c3b1", "algebraic"), lw: cue("c3b1", "Lindemann"), exps: cue("c3b1", "exponentials"),
  holds: cue("c3b1", "holds"), ifw: cue("c3b1", "If"), sharp: cue("c3b1", "sharp"),
  b2: beatStart("c3b2"), every: cue("c3b2", "every"), logs: cue("c3b2", "logarithms"), baker: cue("c3b2", "Baker"),
  linearly: cue("c3b2", "linearly"), schanuel: cue("c3b2", "Schanuel"), instead: cue("c3b2", "instead"),
  b3: beatStart("c3b3"), ax: cue("c3b3", "Ax"), power: cue("c3b3", "power"), bound: cue("c3b3", "bound"),
  end: beatEnd("c3b3"), holdEnd: beatHoldEnd("c3b3"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 3, title: "What was known", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);
const el = (tag, attrs, parent = svg) => KIT.svgEl(parent, tag, attrs);
/* the first line starts centred (y 470) and moves up to y 300 as the second line arrives: one layer and one group */
const top = KIT.layer(content), topSvg = KIT.overlay(top);
const SHIFT = 170;

const S = 320, X0 = 220, MAXV = 4.5;
const X = v => X0 + v * S;
function numberLine(y, name, host = content, hostSvg = svg) {
  const g = el("g", { opacity: 0 }, hostSvg);
  el("line", { x1: X(0), y1: y, x2: X(MAXV), y2: y, stroke: "var(--ink-muted)", "stroke-width": 2 }, g);
  const ticks = [];
  for (let k = 0; k <= 4; k++) {
    el("line", { x1: X(k), y1: y, x2: X(k), y2: y + 9, stroke: "var(--ink-muted)", "stroke-width": 2 }, g);
    ticks.push(KIT.text(host, name + "-t" + k, String(k), { x: X(k) - 30, y: y + 12, w: 60, align: "center", kind: "aux" }));
  }
  return { g, ticks, y, host, svg: hostSvg };
}
/* a number: a ring (algebraic) or a disc (transcendental) on the line, its label above or below */
function num(line, v, tex, color, algebraic, name, below, dx = 0) {
  const y = line.y;
  const mark = algebraic
    ? el("circle", { cx: X(v), cy: y, r: 9, fill: "var(--paper)", stroke: `var(${color})`, "stroke-width": 3.5, opacity: 0 }, line.svg)
    : el("circle", { cx: X(v), cy: y, r: 9, fill: `var(${color})`, opacity: 0 }, line.svg);
  const lab = KIT.text(line.host, name, tex, { x: X(v) - 64 + dx, y: below ? y + 44 : y - 62, w: 128, align: "center", kind: "label", color });
  return { mark, lab };
}
/* the arc x -> e^x above the line, with an arrowhead */
function arc(line, a, b) {
  const y = line.y, ax = X(a), bx = X(b), h = Math.min(110, 0.32 * (bx - ax));
  const p = el("path", { d: `M ${ax} ${y - 12} C ${ax} ${y - 12 - h} ${bx} ${y - 12 - h} ${bx} ${y - 14}`, fill: "none", stroke: "var(--ink-muted)", "stroke-width": 1.8, opacity: 0 }, line.svg);
  const L = p.getTotalLength();
  const head = el("path", { d: `M ${bx} ${y - 13} l -6 -12 l 12 0 Z`, fill: "var(--ink-muted)", opacity: 0 }, line.svg);
  return { p, head, L };
}
function showArc(a, k) {
  a.p.setAttribute("opacity", k > 0 ? 1 : 0);
  a.p.setAttribute("stroke-dasharray", `${(a.L * k).toFixed(2)} ${(a.L + 10).toFixed(2)}`);
  a.head.setAttribute("opacity", k >= 1 ? 1 : 0);
}

/* line 1: algebraic arguments 1 and sqrt 2 (rationally independent); exponentials e = 2.71828..., e^sqrt2 = 4.11325... */
const L1 = numberLine(300 + SHIFT, "l1", top, topSvg);
const R2 = Math.SQRT2;
const a1 = [num(L1, 1, "$1$", "--arg", true, "a1-1", true), num(L1, R2, "$\\sqrt2$", "--arg", true, "a1-r2", true)];
const e1 = [num(L1, Math.E, "$e$", "--endpoint", false, "e1-e", true), num(L1, Math.exp(R2), "$e^{\\sqrt2}$", "--endpoint", false, "e1-er2", true)];
const arcs1 = [arc(L1, 1, Math.E), arc(L1, R2, Math.exp(R2))];
const h1 = KIT.text(top, "lw-head", "Lindemann–Weierstrass", { x: 120, y: 120 + SHIFT, kind: "strong" });
/* the statement, under the centred first line while it is spoken; it leaves before the line moves up */
const lwS = KIT.text(top, "lw-stmt", "$z_1,\\dots,z_n$ algebraic and rationally independent:\n$e^{z_1},\\dots,e^{z_n}$ algebraically independent", { x: 120, y: 640, kind: "label" });
const r1 = KIT.text(top, "lw-result", "$\\operatorname{trdeg}_{\\mathbb Q}\\,\\mathbb Q(1,\\sqrt2,e,e^{\\sqrt2})=2$", { x: 1060, y: 120 + SHIFT, kind: "label" });

/* line 2: logarithms log 2 = 0.69315..., log 3 = 1.09861... (transcendental); exponentials 2 and 3 (algebraic) */
const L2 = numberLine(640, "l2");
const a2 = [num(L2, Math.LN2, "$\\log 2$", "--arg", false, "a2-l2", true, -30), num(L2, Math.log(3), "$\\log 3$", "--arg", false, "a2-l3", true, 30)];
const e2 = [num(L2, 2, "$2$", "--endpoint", true, "e2-2", true), num(L2, 3, "$3$", "--endpoint", true, "e2-3", true)];
const arcs2 = [arc(L2, Math.LN2, 2), arc(L2, Math.log(3), 3)];
const h2 = KIT.text(content, "baker-head", "Baker", { x: 120, y: 450, kind: "strong" });
const r2 = KIT.text(content, "baker-result", "$\\log 2,\\ \\log 3$ linearly independent over $\\overline{\\mathbb Q}$", { x: 1060, y: 450, w: 740, kind: "label" });
const q2 = KIT.text(content, "schanuel-q", "Schanuel: algebraically independent?", { x: 1060, y: 500, kind: "label" });

/* key to the marks */
const keyRing = el("circle", { cx: 1290, cy: 802, r: 8, fill: "var(--paper)", stroke: "var(--ink-muted)", "stroke-width": 3, opacity: 0 });
const keyDisc = el("circle", { cx: 1480, cy: 802, r: 8, fill: "var(--ink-muted)", opacity: 0 });
const key1 = KIT.text(content, "key-alg", "algebraic", { x: 1306, y: 788, kind: "aux", group: "key" });
const key2 = KIT.text(content, "key-trans", "transcendental", { x: 1496, y: 788, kind: "aux", group: "key" });

/* Ax */
const axHead = KIT.text(content, "ax-head", "Ax, for power series", { x: 120, y: 736, kind: "strong" });
const axBody = KIT.text(content, "ax-body", "$f_1,\\dots,f_n\\in t\\,\\mathbb C[[t]]$ rationally independent, $n\\ge1$:\n$\\operatorname{trdeg}_{\\mathbb C}\\,\\mathbb C(f_1,\\dots,f_n,e^{f_1},\\dots,e^{f_n})\\ \\ge\\ n+1$", { x: 120, y: 778, kind: "aux" });

window.sceneEvents = [
  [T.alg, "c3b1", "algebraic arguments 1, sqrt 2"],
  [T.exps, "c3b1", "exponentials e, e^sqrt2"],
  [T.sharp, "c3b1", "trdeg exactly 2"],
  [T.logs, "c3b2", "log 2, log 3 and 2, 3"],
  [T.linearly, "c3b2", "Baker: linear independence over Qbar"],
  [T.instead, "c3b2", "Schanuel: algebraic independence?"],
  [T.power, "c3b3", "Ax: power series, n + 1"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* the first line is the opening picture; the second arrives with "logarithms" */
  L1.g.setAttribute("opacity", 1); L1.ticks.forEach(d => op(d, 1));
  const up = sineInOut(t, T.b2 - 0.2, 0.9) * SHIFT;
  /* whole pixels: a sub-pixel slide made the tick ends blink at 4K */
  top.style.transform = up > 0 ? `translateY(${-Math.round(up)}px)` : "none";
  const l2k = powerOut(t, T.b2 + 0.5, 0.4);
  L2.g.setAttribute("opacity", l2k); L2.ticks.forEach(d => op(d, l2k));
  op(h1, powerOut(t, T.lw - 0.3, 0.4));
  op(lwS, powerOut(t, T.ifw - 0.3, 0.4) * (1 - powerIn(t, T.b2 - 0.6, 0.4)));
  a1.forEach((p, i) => { const k = powerOut(t, T.alg - 0.3 + 0.2 * i, 0.4); p.mark.setAttribute("opacity", k); op(p.lab, k); });
  arcs1.forEach((a, i) => showArc(a, sineInOut(t, T.exps - 0.3 + 0.25 * i, 0.7)));
  e1.forEach((p, i) => { const k = powerOut(t, T.exps + 0.3 + 0.25 * i, 0.4); p.mark.setAttribute("opacity", k); op(p.lab, k); });
  op(r1, powerOut(t, T.holds - 0.2, 0.4));
  const keyK = powerOut(t, T.exps + 0.6, 0.4);
  keyRing.setAttribute("opacity", keyK); keyDisc.setAttribute("opacity", keyK); op(key1, keyK); op(key2, keyK);

  e2.forEach((p, i) => { const k = powerOut(t, T.every + 0.1 + 0.2 * i, 0.4); p.mark.setAttribute("opacity", k); op(p.lab, k); });
  a2.forEach((p, i) => { const k = powerOut(t, T.logs - 0.3 + 0.2 * i, 0.4); p.mark.setAttribute("opacity", k); op(p.lab, k); });
  arcs2.forEach((a, i) => showArc(a, sineInOut(t, T.logs + 0.1 + 0.25 * i, 0.7)));
  op(h2, powerOut(t, T.baker - 0.3, 0.4));
  op(r2, powerOut(t, T.linearly - 0.3, 0.4));
  op(q2, powerOut(t, T.schanuel - 0.3, 0.4));

  /* Ax replaces the key at the bottom */
  const sAx = swap(t, T.ax - 0.1);
  keyRing.setAttribute("opacity", keyK * sAx.oldK); keyDisc.setAttribute("opacity", keyK * sAx.oldK);
  op(key1, keyK * sAx.oldK); op(key2, keyK * sAx.oldK);
  op(axHead, sAx.newK);
  op(axBody, powerOut(t, T.power - 0.2, 0.4));
};
window.setTime(0);
