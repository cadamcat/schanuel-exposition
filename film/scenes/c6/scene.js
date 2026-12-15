/* Algebraic endpoints. Example endpoint 3, z = log 3 (a real path from 1 to 3), exact.
   (1) N = 8: the lift of the path through u -> u^8 ends at rho = 3^(1/8); the eight roots rho zeta^k, zeta = e^{2 pi i/8}.
       One Galois symmetry over Q: g zeta = zeta^3, g rho = rho zeta^5. It exists: Q(3^(1/16), zeta_16) has the full
       affine group mod 16 as Galois group over Q, since sqrt 3 is not in Q(zeta_16).
   (2) The tower N = 1, 2, 4, 8, 16 in 3D: level j (height 0.85 j) holds the 2^j roots of 3 at radius 3^(1/2^j); a
       root at level j+1 is joined to its square at level j. The marked chain is the positive real roots; its image
       under g is the chain of roots with index 5 mod 2^j.
   (3) H = M when all endpoints are algebraic; the proof map with its top row lit. */
import { stage3d, THREE, tokenColor, tint } from "../three3d/stage3d.js";
import { curve } from "../three3d/shapes3d.js";

installBeats(window.__BEATS__);

const D = {
  intro: need("c6b1", "lead", 2.8, "the proof map holds under the chapter title, then the plane is on screen before the first word"),
  lift: need("c6b1", "lift", 1.2, "the lift from 1 to rho draws"),
  galois: need("c6b1", "Galois", 1.0, "zeta moves to zeta^3"),
  mult: need("c6b1", "multiplies", 1.0, "rho moves to rho zeta^5"),
  tower: need("c6b2", "In", 1.0, "the plane gives way to the tower"),
  orbit: need("c6b2", "affine", 6.0, "slow camera turn around the tower"),
  map: need("c6b3", "This", 1.0, "the proof map returns, top row lit"),
  out: need("c6b3", "tail", 1.2, "map read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap, mix } = KIT;
const T = {
  b1: beatStart("c6b1"), lift: cue("c6b1", "Lift"), power: cue("c6b1", "power"), ends: cue("c6b1", "ends"),
  rho: cue("c6b1", "rho"), galois: cue("c6b1", "Galois"), mult: cue("c6b1", "multiplies"),
  b2: beatStart("c6b2"), limit: cue("c6b2", "limit"), scales: cue("c6b2", "scales"), affine: cue("c6b2", "affine"),
  lemma: cue("c6b2", "Lemma"), cut: cue("c6b2", "cut"),
  b3: beatStart("c6b3"), whole: cue("c6b3", "whole"), fixed: cue("c6b3", "fixed"), excludes: cue("c6b3", "excludes"),
  thisP: cue("c6b3", "This"), end: beatEnd("c6b3"), holdEnd: beatHoldEnd("c6b3"),
};

const content = KIT.layer();
const svg = KIT.overlay(content);
const chapter = chapterLabel({ n: 6, title: "Algebraic endpoints", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);

/* ---------- the proof map (opening and close) ---------- */
const mapLayer = KIT.layer(content), mapSvg = KIT.overlay(mapLayer);
const pm = KIT_PMAP.mount(mapLayer, mapSvg, { x: 120, y: 210, w: 1640, h: 600 });

/* ---------- (1) the u-plane at N = 8: origin (450, 480), 230 px per unit (axes and arcs inside x 120-1200, y 80-880) ---------- */
const plane = KIT.layer(content), ps = KIT.overlay(plane);
const S = 230, OX = 450, OY = 480, N8 = 8;
const X = v => OX + v * S, Y = v => OY - v * S;
const pe = (tag, a) => KIT.svgEl(ps, tag, a);
pe("line", { x1: X(-1.4), y1: Y(0), x2: X(3.2), y2: Y(0), stroke: "var(--ink-muted)", "stroke-width": 2 });
pe("line", { x1: X(0), y1: Y(-1.6), x2: X(0), y2: Y(1.6), stroke: "var(--ink-muted)", "stroke-width": 2 });
[1, 2, 3].forEach(k => pe("line", { x1: X(k), y1: Y(0), x2: X(k), y2: Y(0) + 9, stroke: "var(--ink-muted)", "stroke-width": 2 }));
const ticks = [1, 2, 3].map(k => KIT.text(plane, "t" + k, String(k), { x: X(k) - 30, y: Y(0) + 12, w: 60, align: "center", kind: "aux" }));
const R8 = Math.pow(3, 1 / 8);
pe("circle", { cx: X(0), cy: Y(0), r: S, fill: "none", stroke: "var(--loop)", "stroke-width": 1.5, "stroke-dasharray": "6 7" });
pe("circle", { cx: X(0), cy: Y(0), r: S * R8, fill: "none", stroke: "var(--ink-muted)", "stroke-width": 1.2 });
const zetas = [], roots = [];
for (let k = 0; k < N8; k++) {
  const a = 2 * Math.PI * k / N8;
  zetas.push(pe("circle", { cx: X(Math.cos(a)), cy: Y(Math.sin(a)), r: 6, fill: "var(--loop)", opacity: 0 }));
  roots.push(pe("circle", { cx: X(R8 * Math.cos(a)), cy: Y(R8 * Math.sin(a)), r: k === 0 ? 10 : 8, fill: k === 0 ? "var(--endpoint)" : "var(--paper)", stroke: "var(--endpoint)", "stroke-width": 3, opacity: 0 }));
}
const path = pe("line", { x1: X(1), y1: Y(0) - 0, x2: X(1), y2: Y(0), stroke: "var(--arg)", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 });
const lift = pe("line", { x1: X(1), y1: Y(0), x2: X(1), y2: Y(0), stroke: "var(--arg)", "stroke-width": 9, "stroke-linecap": "round", opacity: 0 });
const three = pe("circle", { cx: X(3), cy: Y(0), r: 10, fill: "var(--endpoint)", opacity: 0 });
const lThree = KIT.text(plane, "l-three", "endpoint $3$", { x: X(3) - 120, y: Y(0) - 58, w: 170, align: "right", kind: "label", color: "--endpoint" });
const lPath = KIT.text(plane, "l-path", "path $u=3^{r}$", { x: X(2) - 90, y: Y(0) - 58, w: 180, align: "center", kind: "aux", color: "--arg" });
const lRho = KIT.text(plane, "l-rho", "$\\rho=3^{1/8}$", { x: X(R8) + 16, y: Y(0) + 14, kind: "label", color: "--endpoint" });
const lZeta = KIT.text(plane, "l-zeta", "$\\zeta=e^{2\\pi i/8}$", { x: X(1.38 * Math.SQRT1_2) + 6, y: Y(1.38 * Math.SQRT1_2) - 34, kind: "label", color: "--loop" });
/* Galois arrows along the circles: zeta (angle pi/4) to zeta^3 (3 pi/4); rho (angle 0) to rho zeta^5 (5 pi/4), counterclockwise */
function arcArrow(r, a0, a1, token, width) {
  const p = pe("path", { d: "", fill: "none", stroke: `var(${token})`, "stroke-width": width, opacity: 0 });
  const h = pe("path", { d: "", fill: `var(${token})`, opacity: 0 });
  return {
    set(k) {
      if (k <= 0) { p.setAttribute("opacity", 0); h.setAttribute("opacity", 0); return; }
      const a = a0 + (a1 - a0) * k, rr = r * S;
      const large = a - a0 > Math.PI ? 1 : 0;
      p.setAttribute("d", `M ${X(r * Math.cos(a0))} ${Y(r * Math.sin(a0))} A ${rr} ${rr} 0 ${large} 0 ${X(r * Math.cos(a)).toFixed(2)} ${Y(r * Math.sin(a)).toFixed(2)}`);
      p.setAttribute("opacity", 1);
      const tx = X(r * Math.cos(a)), ty = Y(r * Math.sin(a)), dx = -Math.sin(a), dy = -Math.cos(a);   /* screen tangent, ccw */
      h.setAttribute("d", `M ${tx} ${ty} L ${tx - 14 * dx + 7 * dy} ${ty - 14 * dy - 7 * dx} L ${tx - 14 * dx - 7 * dy} ${ty - 14 * dy + 7 * dx} Z`);
      h.setAttribute("opacity", k >= 1 ? 1 : 0);
    },
  };
}
const gZ = arcArrow(0.86, Math.PI / 4 + 0.08, 3 * Math.PI / 4 - 0.08, "--loop", 2.5);
const gR = arcArrow(R8 + 0.17, 0.06, 5 * Math.PI / 4 - 0.06, "--endpoint", 2.5);

/* rail of part 1 */
const RX = 1250;
const r1 = KIT.text(content, "r-lift", "lift through $u\\mapsto u^{N}$, $N=8$", { x: RX, y: 170, kind: "label" });
const r2 = KIT.text(content, "r-ends", "it ends at a root $\\rho$ of the endpoint", { x: RX, y: 220, kind: "label" });
const r3 = KIT.text(content, "r-g", "one Galois symmetry $g$:", { x: RX, y: 320, kind: "label" });
const r4 = KIT.text(content, "r-gz", "$g\\zeta=\\htmlClass{c-loop}{\\zeta^{3}}$", { x: RX, y: 370, kind: "label" });
const r5 = KIT.text(content, "r-gr", "$g\\rho=\\rho\\,\\htmlClass{c-loop}{\\zeta^{5}}$", { x: RX, y: 420, kind: "label" });
const r6 = KIT.text(content, "r-ex", "example: endpoint $3$, $z=\\log 3$", { x: RX, y: 520, kind: "aux" });

/* ---------- (2) the tower ---------- */
const st = stage3d({ left: 120, top: 80, width: 1080, height: 800, fov: 30, parent: content });
const LEVELS = 5, HSTEP = 0.85;
const W = (re, im, j) => [re, HSTEP * j, -im];
const rootPos = (j, k) => { const r = Math.pow(3, 1 / Math.pow(2, j)), a = 2 * Math.PI * k / Math.pow(2, j); return W(r * Math.cos(a), r * Math.sin(a), j); };
const ballGeo = new THREE.SphereGeometry(0.055, 18, 12);
const balls = [];
const ringMat = new THREE.LineBasicMaterial({ color: tint("--ink-muted", 0.5), transparent: true, opacity: 0 });
const edgeMat = new THREE.LineBasicMaterial({ color: tint("--endpoint", 0.45), transparent: true, opacity: 0 });
const edgePos = [];
for (let j = 0; j < LEVELS; j++) {
  const n = Math.pow(2, j), r = Math.pow(3, 1 / n);
  if (j === 0) { /* a single root; no ring */ }
  const ringPts = [];
  for (let i = 0; i <= 96; i++) { const a = 2 * Math.PI * i / 96; ringPts.push(...W(r * Math.cos(a), r * Math.sin(a), j)); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(ringPts, 3));
  const ring = new THREE.Line(rg, ringMat); ring.renderOrder = 1; if (j > 0) st.scene.add(ring);
  for (let k = 0; k < n; k++) {
    const m = new THREE.Mesh(ballGeo, new THREE.MeshBasicMaterial({ color: tokenColor("--endpoint"), transparent: true, opacity: 0 }));
    m.position.set(...rootPos(j, k)); m.renderOrder = 50 + balls.length; st.scene.add(m);
    balls.push({ m, j, k });
    if (j > 0) edgePos.push(...rootPos(j, k), ...rootPos(j - 1, k % (n / 2)));
  }
}
const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.Float32BufferAttribute(edgePos, 3));
const edges = new THREE.LineSegments(eg, edgeMat); edges.renderOrder = 2; st.scene.add(edges);
const markedPts = [], imagePts = [];
for (let j = LEVELS - 1; j >= 0; j--) { markedPts.push(rootPos(j, 0)); imagePts.push(rootPos(j, 5 % Math.pow(2, j))); }
const marked = curve(st, markedPts, { token: "--arg", radius: 0.022, closed: false, hidden: "none", halo: 0 });
const image = curve(st, imagePts, { token: "--loop", radius: 0.022, closed: false, hidden: "none", halo: 0 });
marked.group.children.forEach(m => { m.renderOrder += 20; }); image.group.children.forEach(m => { m.renderOrder += 30; });
const levelLabs = [0, 1, 2, 3, 4].map(j => KIT.text(content, "lev" + j, `$N=${Math.pow(2, j)}$`, { x: 0, y: 0, kind: "aux" }));
const lMarked = KIT.text(content, "l-marked", "marked roots", { x: 0, y: 0, kind: "aux", color: "--arg" });
const lImage = KIT.text(content, "l-image", "their images under $g$", { x: 0, y: 0, kind: "aux", color: "--loop" });
const tw1 = KIT.text(content, "tw-1", "squaring joins each level to the one below", { x: RX, y: 170, kind: "aux" });
const tw2 = KIT.text(content, "tw-2", "$a=\\chi(g)$ scales the loop,\n$b(g)$ translates the paths", { x: RX, y: 230, kind: "label" });
const tw3 = KIT.text(content, "tw-3", "$(a,b)(a',b')=(aa',\\,b+ab')$", { x: RX, y: 340, kind: "label" });
const tw4 = KIT.text(content, "tw-4", "Lemma 3.1: closure $=H$,\ncut out by root-of-unity relations", { x: RX, y: 430, kind: "label" });
const tw5 = KIT.text(content, "tw-5", "all endpoints algebraic:\n$H=$ the whole group", { x: RX, y: 540, kind: "label" });
const tw6 = KIT.text(content, "tw-6", "fixed line test (companion manuscript):\nno polynomial relation among $\\theta, z_1,\\dots,z_s$", { x: RX, y: 650, w: 550, nowrap: false, kind: "aux" });
const place = (d, p, dx, dy) => { d.style.left = (p.x + dx).toFixed(2) + "px"; d.style.top = (p.y + dy).toFixed(2) + "px"; };

window.sceneEvents = [
  [T.lift, "c6b1", "N = 8: lift from 1 to rho = 3^(1/8); eight roots"],
  [T.galois, "c6b1", "g: zeta -> zeta^3, rho -> rho zeta^5"],
  [T.b2, "c6b2", "the tower of roots N = 1 ... 16, marked chain and its image"],
  [T.lemma, "c6b2", "Lemma 3.1: the group H"],
  [T.whole, "c6b3", "H is the whole group; fixed line test"],
  [T.thisP, "c6b3", "proof map, top row lit"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* the map: the opening picture (Kummer action lit), and the close (the top row done) */
  const sPlane = swap(t, T.b1 - 0.4, 0.25, 0.3), sTower = swap(t, T.b2 + 0.05, 0.4, 0.6), sMap = swap(t, T.thisP - 0.1, 0.4, 0.5);
  const endK = sMap.newK, openK = sPlane.oldK;
  op(mapLayer, Math.max(openK, endK));
  const lit = openK > 0 ? 1 : 1;
  pm.set({
    thm11: { k: 1 }, thm15: { k: 1 }, kummer: { k: 1, lit: openK > 0 ? 1 : 0 }, sheets: { k: 1 }, jets: { k: 1 }, germ: { k: 1 }, residue: { k: 1 },
    algind: { k: 1, lit: endK }, algdone: { k: 1, lit: endK },
  }, 1);

  /* part 1 */
  op(plane, sPlane.newK * sTower.oldK);
  op(r1, sPlane.newK * sTower.oldK); ticks.forEach(d => op(d, 1));
  const pk = sineInOut(t, T.lift - 0.2, 0.8);
  path.setAttribute("x2", X(1 + 2 * pk)); path.setAttribute("opacity", pk > 0 ? 0.55 : 0);
  three.setAttribute("opacity", powerOut(t, T.lift + 0.4, 0.4)); op(lThree, powerOut(t, T.lift + 0.4, 0.4)); op(lPath, powerOut(t, T.lift + 0.4, 0.4));
  const lk = sineInOut(t, T.power - 0.1, 1.0);
  lift.setAttribute("x2", X(1 + (R8 - 1) * lk)); lift.setAttribute("opacity", lk > 0 ? 1 : 0);
  const rk = powerOut(t, T.ends - 0.2, 0.4);
  roots.forEach((c, k) => c.setAttribute("opacity", k === 0 ? powerOut(t, T.rho - 0.3, 0.4) : rk));
  op(lRho, powerOut(t, T.rho - 0.3, 0.4));
  op(r2, powerOut(t, T.ends - 0.3, 0.4) * sTower.oldK);
  const zk = powerOut(t, T.galois - 0.3, 0.4);
  zetas.forEach(c => c.setAttribute("opacity", zk)); op(lZeta, zk);
  gZ.set(sineInOut(t, T.galois + 0.4, 0.8));
  gR.set(sineInOut(t, T.mult - 0.1, 1.0));
  op(r3, zk * sTower.oldK); op(r4, powerOut(t, T.galois + 0.6, 0.4) * sTower.oldK);
  op(r5, powerOut(t, T.mult + 0.2, 0.4) * sTower.oldK); op(r6, powerOut(t, T.lift + 0.4, 0.4) * sTower.oldK);

  /* part 2: the tower */
  const k2 = sTower.newK * sMap.oldK;
  st.setOpacity(k2);
  const az = mix(-30, 6, sineInOut(t, T.affine - 0.3, 6.0));
  st.orbit([0.2, 1.75, 0], az, 22, 10.2);
  ringMat.opacity = 0.9; edgeMat.opacity = 0.9;
  balls.forEach(b => { b.m.material.opacity = 1; });
  const mk = sineInOut(t, T.b2 + 0.6, 1.2);
  marked.setOpacity(mk > 0 ? 1 : 0); marked.setDraw(mk);
  const ik = sineInOut(t, T.scales + 0.2, 1.2);
  image.setOpacity(ik > 0 ? 1 : 0); image.setDraw(ik);
  st.render();
  levelLabs.forEach((d, j) => { place(d, st.project(rootPos(j, 0)), 22, -14); op(d, k2); });
  place(lMarked, st.project(rootPos(4, 0)), 22, -52); op(lMarked, k2 * powerOut(t, T.b2 + 1.6, 0.4));
  place(lImage, st.project(rootPos(4, 5)), -250, -50); op(lImage, k2 * powerOut(t, T.scales + 1.2, 0.4));
  op(tw1, k2); op(tw2, powerOut(t, T.scales - 0.3, 0.4) * sMap.oldK);
  op(tw3, powerOut(t, T.affine - 0.3, 0.4) * sMap.oldK);
  op(tw4, powerOut(t, T.lemma - 0.3, 0.4) * sMap.oldK);
  op(tw5, powerOut(t, T.whole - 0.6, 0.4) * sMap.oldK);
  op(tw6, powerOut(t, T.fixed - 0.3, 0.4) * sMap.oldK);
};
window.setTime(0);
