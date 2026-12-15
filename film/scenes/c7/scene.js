/* A moving endpoint. (1) The proof map, the middle row lit. (2) The two counts as straight lines in the degree d:
   upper bound C d (arithmetic), lower bound L d - c (geometry, if the germ were missed); constants chosen for the
   picture (C = 2, L = 3, c = 6), so it is an illustration. (3) A residue, exact: on the circle |xi| = 0.4, the endpoints
   y1 = xi^2 (1 + xi/2) and y2 = (1 - xi)/xi wind 2 and -1 times around 0, so m = (2, -1). (4) The map, bottom row lit. */
installBeats(window.__BEATS__);

const D = {
  intro: need("c7b1", "lead", 2.8, "the proof map holds under the chapter title"),
  plot: need("c7b2", "Suppose", 0.8, "the map gives way to the plot of the two bounds"),
  lower: need("c7b2", "push", 1.0, "the lower bound draws"),
  upper: need("c7b2", "caps", 1.0, "the upper bound draws"),
  cross: need("c7b2", "impossible", 0.6, "the region past the crossing"),
  res: need("c7b3", "A", 0.8, "the residue picture"),
  wind: need("c7b3", "residue", 2.4, "the images of the circle wind around 0"),
  map: need("c7b4", "So", 0.8, "the map returns"),
  out: need("c7b4", "tail", 1.2, "map read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap, mix } = KIT;
const T = {
  b1: beatStart("c7b1"), transc: cue("c7b1", "transcendental"), compares: cue("c7b1", "compares"),
  b2: beatStart("c7b2"), missed: cue("c7b2", "missed"), push: cue("c7b2", "push"), caps: cue("c7b2", "caps"),
  fixed: cue("c7b2", "fixed"), larger: cue("c7b2", "larger"), impossible: cue("c7b2", "impossible"),
  so2: cue("c7b2", "So"), germ: cue("c7b2", "germ"),
  b3: beatStart("c7b3"), residue: cue("c7b3", "residue"), near: cue("c7b3", "Near"), power: cue("c7b3", "power"),
  logd: cue("c7b3", "logarithmic"), integer: cue("c7b3", "integer"),
  b4: beatStart("c7b4"), lies: cue("c7b4", "lies"), minimality: cue("c7b4", "Minimality"), proves: cue("c7b4", "proves"),
  bound: cue("c7b4", "bound"), end: beatEnd("c7b4"), holdEnd: beatHoldEnd("c7b4"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 7, title: "A moving endpoint", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);
const RX = 1160;

/* ---------- the map ---------- */
const mapLayer = KIT.layer(content), mapSvg = KIT.overlay(mapLayer);
const pm = KIT_PMAP.mount(mapLayer, mapSvg, { x: 120, y: 210, w: 1640, h: 600 });
const mapNote = KIT.text(mapLayer, "map-note", "a transcendental endpoint moves on the algebraic locus", { x: 120, y: 152, kind: "label" });

/* ---------- (2) the two bounds ---------- */
const plot = KIT.layer(content), ps = KIT.overlay(plot);
const ch = KIT.chart(plot, ps, { box: "jet", x: 240, y: 170, w: 760, h: 560, xr: [0, 12], yr: [0, 30],
  xTicks: [{ v: 0, text: "0" }, { v: 6, text: "6" }, { v: 12, text: "12" }], yTicks: [{ v: 15, text: "15" }, { v: 30, text: "30" }] });
const Cc = 2, Lc = 3, c0 = 6;
const up = ch.curve({ token: "--ink", fn: d => Cc * d, from: 0, to: 12 });
const lo = ch.curve({ token: "--disc", fn: d => Lc * d - c0, from: c0 / Lc, to: 12 });
/* the region past the crossing (d > 6), where the lower bound exceeds the upper one */
const dx = 6;
const wedge = KIT.svgEl(ps, "path", { d: `M ${ch.X(dx)} ${ch.Y(Cc * dx)} L ${ch.X(12)} ${ch.Y(Cc * 12)} L ${ch.X(12)} ${ch.Y(Lc * 12 - c0)} Z`, fill: "var(--disc)", opacity: 0 });
const xName = KIT.text(plot, "x-name", "degree $d$", { x: 1000 - 140, y: 730 + 44, w: 140, align: "right", kind: "aux" });
const yName = KIT.text(plot, "y-name", "mean order of vanishing", { x: 240, y: 126, kind: "aux" });
const upLab = KIT.text(plot, "up-lab", "arithmetic: at most $Cd$", { x: ch.X(12) + 14, y: ch.Y(24) - 6, kind: "label" });
const loLab = KIT.text(plot, "lo-lab", "geometry: about $Ld$", { x: ch.X(10.4) - 300, y: ch.Y(Lc * 10.4 - c0) - 28, kind: "label", color: "--disc" });
const wedgeLab = KIT.text(plot, "wedge-lab", "impossible", { x: ch.X(12) + 14, y: ch.Y(29.5) - 6, kind: "aux" });
const badge = heuristicBadge({ parent: plot, x: 240, y: 820, box: "badge" });
const constNote = KIT.text(plot, "const-note", "constants chosen for the picture", { x: 640, y: 832, kind: "aux" });
const j1 = KIT.text(content, "j1", "if the image missed\nthe germ of $H$:", { x: RX + 160, y: 420, kind: "label" });
const j2 = KIT.text(content, "j2", "$L>C$: impossible\nfor large $d$", { x: RX + 160, y: 540, kind: "label" });
const j3 = KIT.text(content, "j3", "so a subgroup germ (Proposition 2.1)\nwhose inverse image moves the endpoint", { x: RX + 160, y: 660, kind: "aux" });

/* ---------- (3) the residue ---------- */
const res = KIT.layer(content), rs = KIT.overlay(res);
const re = (tag, a) => KIT.svgEl(rs, tag, a);
/* three panels: the xi-disk, the y1-plane, the y2-plane, each with its own scale (written beside it) */
const PAN = [
  { x: 330, y: 480, s: 300, name: "xi", tex: "$\\xi$-disk" },
  { x: 860, y: 480, s: 900, name: "y1", tex: "$y_1=\\xi^{2}(1+\\xi/2)$" },
  { x: 1450, y: 480, s: 75, name: "y2", tex: "$y_2=(1-\\xi)/\\xi$" },
];
PAN.forEach(p => {
  re("line", { x1: p.x - 200, y1: p.y, x2: p.x + 200, y2: p.y, stroke: "var(--ink-muted)", "stroke-width": 1.5 });
  re("line", { x1: p.x, y1: p.y - 200, x2: p.x, y2: p.y + 200, stroke: "var(--ink-muted)", "stroke-width": 1.5 });
  re("circle", { cx: p.x, cy: p.y, r: 6, fill: "var(--ink)" });
});
const panLabs = PAN.map(p => KIT.text(res, "pan-" + p.name, p.tex, { x: p.x - 200, y: p.y - 270, w: 400, align: "center", kind: "label", color: p.name === "xi" ? "--ink" : "--endpoint" }));
const scaleLabs = [KIT.text(res, "sc-xi", "circle $|\\xi|=0.4$", { x: PAN[0].x - 200, y: PAN[0].y + 214, w: 400, align: "center", kind: "aux" }),
  KIT.text(res, "sc-y1", "tick: $0.1$", { x: PAN[1].x - 200, y: PAN[1].y + 214, w: 400, align: "center", kind: "aux" }),
  KIT.text(res, "sc-y2", "tick: $1$", { x: PAN[2].x - 200, y: PAN[2].y + 214, w: 400, align: "center", kind: "aux" })];
re("line", { x1: PAN[1].x + 0.1 * PAN[1].s, y1: PAN[1].y - 6, x2: PAN[1].x + 0.1 * PAN[1].s, y2: PAN[1].y + 6, stroke: "var(--ink-muted)", "stroke-width": 2 });
re("line", { x1: PAN[2].x + PAN[2].s, y1: PAN[2].y - 6, x2: PAN[2].x + PAN[2].s, y2: PAN[2].y + 6, stroke: "var(--ink-muted)", "stroke-width": 2 });
const NS = 400, RXI = 0.4;
function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
function cdiv(a, b) { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
const xiAt = k => [RXI * Math.cos(2 * Math.PI * k / NS), RXI * Math.sin(2 * Math.PI * k / NS)];
const y1At = x => cmul(cmul(x, x), [1 + x[0] / 2, x[1] / 2]);
const y2At = x => cdiv([1 - x[0], -x[1]], x);
function polyline(f, pan, token, width) {
  const pts = [];
  for (let k = 0; k <= NS; k++) { const v = f(xiAt(k)); pts.push([pan.x + pan.s * v[0], pan.y - pan.s * v[1]]); }
  const p = re("path", { d: "", fill: "none", stroke: `var(${token})`, "stroke-width": width, "stroke-linejoin": "round" });
  return { pts, p, set(k) { const n = Math.round(k * NS); let d = ""; for (let i = 0; i <= n; i++) d += (i ? "L" : "M") + pts[i][0].toFixed(2) + " " + pts[i][1].toFixed(2); p.setAttribute("d", d); } };
}
const cXi = polyline(x => x, PAN[0], "--ink", 3);
const cY1 = polyline(y1At, PAN[1], "--endpoint", 3);
const cY2 = polyline(y2At, PAN[2], "--endpoint", 3);
const dots = [PAN[0], PAN[1], PAN[2]].map(() => re("circle", { r: 8, fill: "var(--ink)", opacity: 0 }));
/* winding numbers, measured from the drawn polylines (sum of angle steps / 2 pi) */
function winding(pts, cx, cy) { let w = 0; for (let i = 1; i < pts.length; i++) { const a0 = Math.atan2(pts[i - 1][1] - cy, pts[i - 1][0] - cx), a1 = Math.atan2(pts[i][1] - cy, pts[i][0] - cx); let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; w += d; } return -w / (2 * Math.PI); }
const W1 = Math.round(winding(cY1.pts, PAN[1].x, PAN[1].y)), W2 = Math.round(winding(cY2.pts, PAN[2].x, PAN[2].y));
const wLab1 = KIT.text(res, "w1", `winds $${W1}$ times: $m_1=${W1}$`, { x: PAN[1].x - 200, y: PAN[1].y + 250, w: 400, align: "center", kind: "label", color: "--integer" });
const wLab2 = KIT.text(res, "w2", `winds $${W2 < 0 ? "-" : ""}${Math.abs(W2)}$ time: $m_2=${W2}$`, { x: PAN[2].x - 200, y: PAN[2].y + 250, w: 400, align: "center", kind: "label", color: "--integer" });
const resF = KIT.text(res, "res-f", "residue of $dy_i/y_i$ $=m_i$", { x: PAN[0].x - 200, y: PAN[0].y + 262, w: 400, align: "center", kind: "label" });

window.sceneEvents = [
  [T.b1, "c7b1", "proof map, middle row lit"],
  [T.b2, "c7b2", "the two bounds (illustration)"],
  [T.impossible, "c7b2", "past the crossing: impossible"],
  [T.b3, "c7b3", "residue: xi-circle and the images of y1, y2"],
  [T.b4, "c7b4", "map: bottom row lit"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  const sPlot = swap(t, T.b2 + 0.05, 0.4, 0.5), sRes = swap(t, T.b3 + 0.05, 0.4, 0.5), sMap = swap(t, T.b4 + 0.05, 0.4, 0.5);
  /* the map: open and close */
  const endK = sMap.newK;
  op(mapLayer, Math.max(sPlot.oldK, endK));
  op(mapNote, powerOut(t, T.transc - 0.3, 0.4) * sPlot.oldK);
  const algDone = { k: 1, lit: 0 };
  pm.set({
    kummer: { k: 1 }, algind: { k: 1 }, algdone: algDone,
    sheets: { k: 1, lit: sPlot.oldK > 0 ? 1 : 0 }, jets: { k: 1, lit: sPlot.oldK > 0 ? 1 : 0 }, germ: { k: 1, lit: sPlot.oldK > 0 ? 1 : 0 },
    residue: { k: 1, lit: endK * powerOut(t, T.lies - 0.3, 0.4) },
    thm15: { k: 1, lit: endK * powerOut(t, T.proves - 0.3, 0.4) },
    thm11: { k: 1, lit: endK * powerOut(t, T.bound - 0.3, 0.4) },
  }, 1);

  /* the bounds */
  const k2 = sPlot.newK * sRes.oldK;
  op(plot, k2); ch.setK(1); op(xName, 1); op(yName, 1);
  op(j1, powerOut(t, T.missed - 0.3, 0.4) * sRes.oldK);
  const lk = sineInOut(t, T.push - 0.2, 1.0), uk = sineInOut(t, T.caps - 0.2, 1.0);
  lo.set(c0 / Lc + (12 - c0 / Lc) * lk, lk > 0 ? 1 : 0); op(loLab, powerOut(t, T.push + 0.6, 0.4));
  up.set(12 * uk, uk > 0 ? 1 : 0); op(upLab, powerOut(t, T.caps + 0.6, 0.4));
  const wk = powerOut(t, T.impossible - 0.3, 0.4);
  wedge.setAttribute("opacity", 0.25 * wk); op(wedgeLab, wk);
  op(j2, powerOut(t, T.larger - 0.3, 0.4) * sRes.oldK);
  op(j3, powerOut(t, T.so2 - 0.3, 0.4) * sRes.oldK);
  badge.setVisible(true); op(badge.el, 1); op(constNote, 1);

  /* the residue */
  op(res, sRes.newK * sMap.oldK);
  panLabs.forEach(d => op(d, 1)); scaleLabs.forEach(d => op(d, 1));
  const rk = KIT.linear(t, T.residue - 0.2, 2.4);
  cXi.set(rk); cY1.set(rk); cY2.set(rk);
  const xi = xiAt(rk * NS), v = [xi, y1At(xi), y2At(xi)];
  dots.forEach((d, i) => { d.setAttribute("cx", PAN[i].x + PAN[i].s * v[i][0]); d.setAttribute("cy", PAN[i].y - PAN[i].s * v[i][1]); d.setAttribute("opacity", rk > 0 && rk < 1 ? 1 : 0); });
  op(resF, powerOut(t, T.logd - 0.3, 0.4));
  op(wLab1, powerOut(t, T.integer - 0.5, 0.4)); op(wLab2, powerOut(t, T.integer - 0.5, 0.4));
};
window.setTime(0);
