/* The plan. (1) The discrepancy w(z) = dz - d(e^z)/e^z, beside the graph of the real exponential (exact): along the
   graph dz = dy/y; a field derivation must kill d1, so at z = 1 its vector is vertical and w(1) = -de/e.
   (2) Containment: the discrepancies lie in the span of dK, whose dimension is trdeg K.
   (3) A real picture of the minimal counterexample: a plane A through 0 in R^3 (coordinates: loop, m1, m2) whose
   intersection with the floor "loop = 0" is a line of slope sqrt 2, so it meets no nonzero integer point there.
   Illustration only: the real space is complex and of any dimension. (4) The proof map. */
import { stage3d, THREE, tokenColor, tint } from "../three3d/stage3d.js";
import { curve } from "../three3d/shapes3d.js";

installBeats(window.__BEATS__);

const D = {
  intro: need("c5b1", "lead", 2.25, "chapter title over the first picture, which is on screen 0.25 s before the first word"),
  w: need("c5b1", "discrepancy", 0.6, "the discrepancy formula"),
  one: need("c5b2", "For", 0.8, "the vertical vector at z = 1"),
  box: need("c5b3", "Theorem", 1.0, "the plot gives way to the containment diagram"),
  outer: need("c5b3", "differentials", 0.5, "the span of dK"),
  lattice: need("c5b4", "Suppose", 1.0, "the 3D lattice and the floor"),
  plane: need("c5b4", "proper", 0.6, "the plane A"),
  orbit: need("c5b4", "Minimality", 5.0, "slow camera turn along the line"),
  map: need("c5b5", "The", 1.4, "the proof map builds"),
  out: need("c5b5", "tail", 1.2, "map read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap, mix } = KIT;
const T = {
  b1: beatStart("c5b1"), diff: cue("c5b1", "differentials"), write: cue("c5b1", "Write"), disc: cue("c5b1", "discrepancy"),
  b2: beatStart("c5b2"), ipi: cue("c5b2", "pi"),
  b3: beatStart("c5b3"), says: cue("c5b3", "says"), rank: cue("c5b3", "rank"), fieldDiff: cue("c5b3", "differentials"),
  contains: cue("c5b3", "contains"), so: cue("c5b3", "So"),
  b4: beatStart("c5b4"), adjoin: cue("c5b4", "Adjoin"), shortest: cue("c5b4", "shortest"), its: cue("c5b4", "Its"),
  proper: cue("c5b4", "proper"), minimality: cue("c5b4", "Minimality"), nonzero: cue("c5b4", "nonzero"),
  b5: beatStart("c5b5"), divides: cue("c5b5", "divides"), algebraic: cue("c5b5", "algebraic"), each: cue("c5b5", "Each"),
  end: beatEnd("c5b5"), holdEnd: beatHoldEnd("c5b5"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 5, title: "The plan", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);
const el = (tag, attrs, parent = svg) => KIT.svgEl(parent, tag, attrs);

/* ---------- (1) the graph y = e^x, one scale (175 px per unit), origin at (650, 800) ---------- */
const plot = KIT.layer(content), plotSvg = KIT.overlay(plot);
const S = 175, OX = 540, OY = 820, YTOP = 3.9, XL = -2.2;
const X = v => OX + v * S, Y = v => OY - v * S;
const pe = (tag, attrs) => KIT.svgEl(plotSvg, tag, attrs);
pe("line", { x1: X(XL - 0.1), y1: Y(0), x2: X(1.7), y2: Y(0), stroke: "var(--ink-muted)", "stroke-width": 2 });
pe("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(YTOP), stroke: "var(--ink-muted)", "stroke-width": 2 });
[-2, -1, 1].forEach(k => pe("line", { x1: X(k), y1: Y(0), x2: X(k), y2: Y(0) + 9, stroke: "var(--ink-muted)", "stroke-width": 2 }));
[1, 2, 3, 4].filter(k => k < YTOP).forEach(k => pe("line", { x1: X(0) - 9, y1: Y(k), x2: X(0), y2: Y(k), stroke: "var(--ink-muted)", "stroke-width": 2 }));
const tl = [];
[-2, -1, 1].forEach(k => tl.push(KIT.text(plot, "px" + k, String(k).replace("-", "−"), { x: X(k) - 30, y: Y(0) + 12, w: 60, align: "center", kind: "aux" })));
[1, 2, 3, 4].filter(k => k < YTOP).forEach(k => tl.push(KIT.text(plot, "py" + k, String(k), { x: X(0) - 52, y: Y(k) - 16, w: 36, align: "right", kind: "aux" })));
let dG = "";
for (let i = 0; i <= 200; i++) { const x = XL + (Math.log(YTOP) - XL) * i / 200; dG += (i ? "L" : "M") + X(x).toFixed(2) + " " + Y(Math.exp(x)).toFixed(2); }
const graph = pe("path", { d: dG, fill: "none", stroke: "var(--ink)", "stroke-width": 3.5 });
const gLab = KIT.text(plot, "graph-label", "$y=e^{z}$", { x: X(0.62) + 26, y: Y(1.45), kind: "label" });
const xLab = KIT.text(plot, "x-label", "$z$", { x: X(1.7) + 10, y: Y(0) - 20, kind: "label", color: "--arg" });
const yLab = KIT.text(plot, "y-label", "$y$", { x: X(0) - 40, y: Y(YTOP) - 14, kind: "label", color: "--endpoint" });
const P = { x: X(1), y: Y(Math.E) };
const pDot = pe("circle", { cx: P.x, cy: P.y, r: 9, fill: "var(--ink)", opacity: 0 });
const pLab = KIT.text(plot, "p-label", "$(1,e)$", { x: P.x + 20, y: P.y + 4, kind: "label" });
/* the tangent direction (dz, dy) = (1, e) / |(1, e)| * 1.1 units, and the vertical vector (0, 0.9) */
function arrowEl(x0, y0, x1, y1, token, dash) {
  const p = pe("line", { x1: x0, y1: y0, x2: x1, y2: y1, stroke: `var(${token})`, "stroke-width": 3, "stroke-dasharray": dash ? "9 7" : "none", opacity: 0 });
  const ux = x1 - x0, uy = y1 - y0, L = Math.hypot(ux, uy), hx = ux / L, hy = uy / L;
  const h = pe("path", { d: `M ${x1} ${y1} L ${x1 - 16 * hx + 8 * hy} ${y1 - 16 * hy - 8 * hx} L ${x1 - 16 * hx - 8 * hy} ${y1 - 16 * hy + 8 * hx} Z`, fill: `var(${token})`, opacity: 0 });
  return { p, h, set(k) { p.setAttribute("opacity", k); h.setAttribute("opacity", k); } };
}
const tn = Math.hypot(1, Math.E), TL = 1.1;
const tangent = arrowEl(P.x, P.y, X(1 + TL / tn), Y(Math.E + TL * Math.E / tn), "--ink-muted", true);
const tanLab = KIT.text(plot, "tan-label", "along the graph: $dz=dy/y$", { x: X(1 + TL / tn) + 26, y: Y(Math.E + TL * Math.E / tn) - 4, kind: "aux" });
const vert = arrowEl(P.x, P.y, P.x, Y(Math.E + 0.9), "--endpoint", false);
const vertLab = KIT.text(plot, "vert-label", "$d1=0$:\nonly $e$ moves", { x: P.x - 166, y: Y(Math.E + 0.45) - 30, w: 152, align: "right", kind: "aux", color: "--endpoint" });

/* the rail of part 1 */
const RX = 1160;
const fW = KIT.text(content, "f-w", "$w(z)=\\htmlClass{c-arg}{dz}-\\dfrac{\\htmlClass{c-end}{d(e^{z})}}{\\htmlClass{c-end}{e^{z}}}$", { x: RX, y: 170, kind: "statement" });
const fD = KIT.text(content, "f-d", "$d$: the universal derivation over $\\mathbb Q$", { x: RX, y: 300, kind: "label" });
const fOne = KIT.text(content, "f-one", "$w(1)=-\\dfrac{de}{e}$", { x: RX, y: 400, kind: "label" });
const fPi = KIT.text(content, "f-pi", "$w(i\\pi)=d(i\\pi)$, since $d(-1)=0$", { x: RX, y: 500, kind: "label" });

/* ---------- (2) containment ---------- */
const box = KIT.layer(content), boxSvg = KIT.overlay(box);
const outer = KIT.svgEl(boxSvg, "rect", { x: 140, y: 170, width: 900, height: 600, rx: 22, fill: "var(--paper-raised)", stroke: "var(--ink-muted)", "stroke-width": 2.5 });
const inner = KIT.svgEl(boxSvg, "rect", { x: 270, y: 400, width: 640, height: 290, rx: 18, fill: "var(--paper)", stroke: "var(--disc)", "stroke-width": 3.5 });
const oT = KIT.text(box, "outer-title", "span of the differentials $dK$,  $K=\\mathbb Q(z,e^{z})$", { x: 180, y: 200, kind: "label" });
const oD = KIT.text(box, "outer-dim", "dimension $\\operatorname{trdeg}_{\\mathbb Q}K$", { x: 180, y: 250, kind: "label" });
const iT = KIT.text(box, "inner-title", "span of the discrepancies $w(z_j)$", { x: 310, y: 430, kind: "label", color: "--disc" });
const iD = KIT.text(box, "inner-dim", "dimension $\\operatorname{rk}_{\\mathbb Q}z$, by Theorem 1.5", { x: 310, y: 480, kind: "label" });
const fThm = KIT.text(content, "f-thm", "Theorem 1.5:\n$\\dim\\operatorname{span}\\,w(z_j)=\\operatorname{rk}_{\\mathbb Q}z$", { x: RX, y: 250, kind: "label" });
const fBound = KIT.text(content, "f-bound", "$\\operatorname{trdeg}_{\\mathbb Q}K\\ \\ge\\ \\operatorname{rk}_{\\mathbb Q}z$", { x: RX, y: 420, kind: "statement" });

/* ---------- (3) the minimal counterexample, in 3D ---------- */
const st = stage3d({ left: 120, top: 80, width: 1112, height: 800, fov: 30, parent: content });
const R2 = Math.SQRT2;
/* world: x = m1, z = m2 (the floor, loop coordinate 0), y = loop coordinate */
const latticePts = [];
for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) latticePts.push([i, 0, j]);
const latGeo = new THREE.SphereGeometry(0.06, 16, 12);
const latMat = new THREE.MeshBasicMaterial({ color: tokenColor("--integer"), transparent: true, opacity: 0 });
const lattice = new THREE.InstancedMesh(latGeo, latMat, latticePts.length);
latticePts.forEach((p, i) => { const m = new THREE.Matrix4().makeTranslation(p[0], p[1], p[2]); lattice.setMatrixAt(i, m); });
lattice.renderOrder = 10; st.scene.add(lattice);
/* the floor grid lines through the integer points */
const gridPos = [];
for (let i = -3; i <= 3; i++) { gridPos.push(i, 0, -3.4, i, 0, 3.4, -3.4, 0, i, 3.4, 0, i); }
const gridGeo = new THREE.BufferGeometry(); gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPos, 3));
const gridMat = new THREE.LineBasicMaterial({ color: tint("--integer", 0.35), transparent: true, opacity: 0 });
const grid = new THREE.LineSegments(gridGeo, gridMat); grid.renderOrder = 5; st.scene.add(grid);
/* the loop axis */
const loopAxis = curve(st, [[0, -0.2, 0], [0, 2.6, 0]], { token: "--loop", radius: 0.02, closed: false, hidden: "none", halo: 0 });
/* the plane A spanned by v1 = (1, 0, sqrt 2) (in the floor) and v2 = (0.35, 1, -0.6); drawn as the parallelogram
   s v1 + u v2, |s| <= 2.3, 0 <= u <= 2.3 (only the part above the floor, so the floor stays readable) */
const v1 = [1 / Math.sqrt(3), 0, R2 / Math.sqrt(3)], v2 = [0.35, 1, -0.6];
const S1 = 4.0, U1 = 2.3;
const corner = (s, u) => [s * v1[0] + u * v2[0], s * v1[1] + u * v2[1], s * v1[2] + u * v2[2]];
const planeGeo = new THREE.BufferGeometry();
const q = [corner(-S1, 0), corner(S1, 0), corner(S1, U1), corner(-S1, U1)];
planeGeo.setAttribute("position", new THREE.Float32BufferAttribute([...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]], 3));
const planeMat = new THREE.MeshBasicMaterial({ color: tint("--disc", 0.5), transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
const plane = new THREE.Mesh(planeGeo, planeMat); plane.renderOrder = 20; st.scene.add(plane);
/* only the far edge is outlined: the two short sides turn nearly vertical during the camera move, and a sub-pixel
   outline there blinks; the tinted fill shows where they are */
const edge = curve(st, [q[2], q[3]], { token: "--disc", radius: 0.012, closed: false, hidden: "none", halo: 0 });
/* the line A ∩ floor: direction (1, 0, sqrt 2) */
const line = curve(st, [corner(-S1, 0), corner(S1, 0)], { token: "--disc", radius: 0.03, closed: false, hidden: "none", halo: 0 });
[loopAxis, edge, line].forEach((c, i) => c.group.children.forEach(m => { m.renderOrder += 30 + 10 * i; }));
const badge = heuristicBadge({ parent: content, x: 120, y: 800, box: "badge" });
const note3d = KIT.text(content, "note-3d", "a real picture of a complex subspace", { x: 520, y: 812, kind: "aux" });
const labA = KIT.text(content, "lab-A", "$A$", { x: 0, y: 0, kind: "label", color: "--disc" });
const labLoop = KIT.text(content, "lab-loop", "loop coordinate", { x: 0, y: 0, kind: "aux", color: "--loop" });
const labM = KIT.text(content, "lab-m", "dots: integer vectors $m$,\nloop coordinate $0$", { x: RX + 100, y: 520, kind: "aux", color: "--integer" });
const labLine = KIT.text(content, "lab-line", "slope $\\sqrt2$: no integer point but $0$", { x: 0, y: 0, kind: "aux", color: "--disc" });
const r4a = KIT.text(content, "r4-adjoin", "adjoin $\\htmlClass{c-loop}{\\theta=2\\pi i}$", { x: RX + 100, y: 200, kind: "label" });
const r4b = KIT.text(content, "r4-short", "a shortest counterexample", { x: RX + 100, y: 250, kind: "label" });
const r4c = KIT.text(content, "r4-A", "$\\htmlClass{c-disc}{A}$: its discrepancy space, proper", { x: RX + 100, y: 330, kind: "label" });
const r4d = KIT.text(content, "r4-none", "no $(0,m)\\ne0$ in $\\htmlClass{c-disc}{A}$,\nwith $m$ rational", { x: RX + 100, y: 410, kind: "label" });
const place = (d, p, dx, dy) => { d.style.left = (p.x + dx).toFixed(2) + "px"; d.style.top = (p.y + dy).toFixed(2) + "px"; };

/* ---------- (4) the proof map ---------- */
const pm = KIT_PMAP.mount(content, svg, { x: 120, y: 150, w: 1640, h: 640 });

window.sceneEvents = [
  [T.disc, "c5b1", "w(z) = dz - d(e^z)/e^z; graph of e^x"],
  [T.b2, "c5b2", "z = 1: vertical vector, w(1) = -de/e; w(i pi) = d(i pi)"],
  [T.says, "c5b3", "containment: discrepancies inside the span of dK"],
  [T.b4, "c5b4", "3D: integer floor, plane A, irrational line (illustration)"],
  [T.b5, "c5b5", "the proof map"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* part 1: the graph is the opening picture */
  const s3 = swap(t, T.b3 + 0.1, 0.4, 0.5), s4 = swap(t, T.b4 + 0.05, 0.4, 0.6), s5 = swap(t, T.b5 + 0.05, 0.4, 0.5);
  op(plot, s3.oldK);
  tl.forEach(d => op(d, 1)); op(gLab, 1); op(xLab, 1); op(yLab, 1);
  const pk = powerOut(t, T.disc - 0.2, 0.4);
  pDot.setAttribute("opacity", pk); op(pLab, pk);
  tangent.set(powerOut(t, T.disc + 0.6, 0.4)); op(tanLab, powerOut(t, T.disc + 0.6, 0.4));
  const vk = powerOut(t, T.b2 - 0.2, 0.5);
  vert.set(vk); op(vertLab, vk);
  op(fW, powerOut(t, T.disc - 0.3, 0.4) * s3.oldK);
  op(fD, powerOut(t, T.write - 0.3, 0.4) * s3.oldK);
  op(fOne, powerOut(t, T.b2 - 0.1, 0.4) * s3.oldK);
  op(fPi, powerOut(t, T.ipi - 0.6, 0.4) * s3.oldK);

  /* part 2 */
  op(box, s3.newK * s4.oldK);
  outer.setAttribute("opacity", powerOut(t, T.fieldDiff - 0.3, 0.4)); op(oT, powerOut(t, T.fieldDiff - 0.3, 0.4)); op(oD, powerOut(t, T.fieldDiff + 0.4, 0.4));
  inner.setAttribute("opacity", 1); op(iT, 1); op(iD, powerOut(t, T.rank - 0.4, 0.4));
  op(fThm, powerOut(t, T.says - 0.3, 0.4) * s4.oldK);
  op(fBound, powerOut(t, T.so - 0.2, 0.4) * s4.oldK);

  /* part 3 */
  const k3 = s4.newK * s5.oldK;
  st.setOpacity(k3);
  const az = mix(-38, -8, sineInOut(t, T.minimality - 0.2, 5.0));
  st.orbit([0.2, 0.6, 0], az, 26, 11.5);
  latMat.opacity = 1; gridMat.opacity = 0.9;
  loopAxis.setOpacity(powerOut(t, T.adjoin - 0.2, 0.4)); loopAxis.setDraw(1);
  const ak = powerOut(t, T.its - 0.2, 0.5);
  planeMat.opacity = 0.42 * ak; edge.setOpacity(ak); edge.setDraw(1);
  const lk = sineInOut(t, T.nonzero - 0.3, 1.0);
  line.setOpacity(lk > 0 ? 1 : 0); line.setDraw(lk);
  st.render();
  badge.setVisible(k3 > 0.5); op(badge.el, k3); op(note3d, k3);
  place(labA, st.project(corner(-3.4, 2.1)), 10, -20); op(labA, ak * k3);
  place(labLoop, st.project([0, 2.6, 0]), 14, -20); op(labLoop, powerOut(t, T.adjoin - 0.2, 0.4) * k3);
  op(labM, k3 * s5.oldK);
  place(labLine, st.project(corner(S1, 0)), 18, 0); op(labLine, powerOut(t, T.nonzero + 0.6, 0.4) * k3);
  op(r4a, powerOut(t, T.adjoin - 0.3, 0.4) * s5.oldK);
  op(r4b, powerOut(t, T.shortest - 0.3, 0.4) * s5.oldK);
  op(r4c, powerOut(t, T.its - 0.3, 0.4) * s5.oldK);
  op(r4d, powerOut(t, T.minimality - 0.3, 0.4) * s5.oldK);

  /* part 4: the whole map arrives at once; the two branches light on "divides", their contradictions on "Each" */
  const base = s5.newK, br = gate(t, T.divides - 0.2, T.each - 0.3, 0.4, 0.3), end = powerOut(t, T.each - 0.2, 0.4);
  pm.set({
    thm11: { k: base }, thm15: { k: base },
    kummer: { k: base, lit: br }, sheets: { k: base, lit: br },
    algind: { k: base }, algdone: { k: base, lit: end }, jets: { k: base }, germ: { k: base }, residue: { k: base, lit: end },
  }, base);
};
window.setTime(0);
