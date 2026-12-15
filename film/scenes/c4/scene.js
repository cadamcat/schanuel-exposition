/* A number as a path. The u-plane is the floor (x = Re u, depth = -Im u); above each point of a path the height is
   H times the imaginary part of the integral of du/u so far (H = 0.3), so the lifted curve shows how the integral grows.
   Example z = 0.35 + 2.4i, exact: the path u = e^{rz}, 0 <= r <= 1, from 1 to e^z; one more counterclockwise turn
   around 0 at radius |e^z| climbs by 2 pi H and returns to e^z. Then the four 4th roots of e^z, with e^{z/4} reached by
   the path u = e^{rz/4}. */
import { stage3d, THREE, tokenColor, tint } from "../three3d/stage3d.js";
import { curve } from "../three3d/shapes3d.js";

installBeats(window.__BEATS__);

const D = {
  intro: need("c4b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word"),
  path: need("c4b1", "path", 3.0, "the path u = e^{rz} draws from 1 to e^z, with its lift"),
  dr: need("c4b1", "Along", 0.6, "du/u = z dr"),
  loop: need("c4b2", "turn", 2.6, "the extra loop draws and climbs one turn"),
  orbit: need("c4b2", "An", 6.0, "slow camera turn to show the climb"),
  roots: need("c4b3", "roots", 1.2, "the four roots of the endpoint"),
  push: need("c4b3", "The", 3.0, "camera pushes in on the floor"),
  out: need("c4b3", "tail", 1.0, "picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap, mix } = KIT;
const T = {
  b1: beatStart("c4b1"), integral: cue("c4b1", "integral"), path: cue("c4b1", "path"), running: cue("c4b1", "running"),
  along: word("c4b1", 33),   /* the second "along" (cue() finds the first) */ dr: cue("c4b1", "Along"), so: cue("c4b1", "so"),
  b2: beatStart("c4b2"), turn: cue("c4b2", "turn"), adds: cue("c4b2", "adds"), leaves: cue("c4b2", "leaves"),
  unchanged: cue("c4b2", "unchanged"),
  b3: beatStart("c4b3"), roots: cue("c4b3", "roots"), marked: cue("c4b3", "marked"),
  end: beatEnd("c4b3"), holdEnd: beatHoldEnd("c4b3"),
};

const content = KIT.layer();
const chapter = chapterLabel({ n: 4, title: "A number as a path", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);

const st = stage3d({ left: 120, top: 80, width: 1112, height: 800, fov: 30, parent: content });
const ZX = 0.35, ZY = 2.4, H = 0.3, RE = Math.exp(ZX);
const W = (re, im, h = 0) => [re, h, -im];          // u-plane point (and height) to world coordinates
const N = 240;

/* floor: the two axes, and the vertical axis over 0 for the height */
const axisOpts = { token: "--ink-muted", radius: 0.012, closed: false, hidden: "none", halo: 0 };
const reAxis = curve(st, [W(-1.9, 0), W(1.95, 0)], axisOpts);
const imAxis = curve(st, [W(0, -1.7), W(0, 1.7)], axisOpts);
const hTop = H * (ZY + 2 * Math.PI) + 0.25;
const hAxis = curve(st, [W(0, 0, 0), W(0, 0, hTop)], Object.assign({}, axisOpts, { token: "--loop", radius: 0.012 }));
/* height ticks at 0, Im z and Im z + 2 pi */
const tickH = [0, H * ZY, H * (ZY + 2 * Math.PI)];
const ticks = tickH.map(h => curve(st, [W(0, 0, h), W(-0.14, 0, h)], Object.assign({}, axisOpts, { token: "--loop", radius: 0.012 })));

/* the path, its floor shadow and the lift */
const floorPts = [], liftPts = [];
for (let k = 0; k <= N; k++) {
  const r = k / N, m = Math.exp(ZX * r);
  floorPts.push(W(m * Math.cos(ZY * r), m * Math.sin(ZY * r), 0));
  liftPts.push(W(m * Math.cos(ZY * r), m * Math.sin(ZY * r), H * ZY * r));
}
const pathFloor = curve(st, floorPts, { token: "--arg", radius: 0.026, closed: false, hidden: "none", halo: 1.6 });
const pathLift = curve(st, liftPts, { token: "--arg", radius: 0.022, closed: false, hidden: "none", halo: 1.6 });
/* the curtain between them: vertical rulings at every 8th sample */
const ruleGeo = new THREE.BufferGeometry();
const rulePos = [];
for (let k = 0; k <= N; k += 8) { rulePos.push(...floorPts[k], ...liftPts[k]); }
ruleGeo.setAttribute("position", new THREE.Float32BufferAttribute(rulePos, 3));
const ruleMat = new THREE.LineBasicMaterial({ color: tint("--arg", 0.55), transparent: true, opacity: 0 });
const rulings = new THREE.LineSegments(ruleGeo, ruleMat);
rulings.renderOrder = 0.2;
st.scene.add(rulings);

/* the extra counterclockwise loop at radius |e^z|, from angle Im z to Im z + 2 pi, floor and lift */
const loopFloorPts = [], loopLiftPts = [];
for (let k = 0; k <= N; k++) {
  const a = ZY + 2 * Math.PI * k / N;
  loopFloorPts.push(W(RE * Math.cos(a), RE * Math.sin(a), 0));
  loopLiftPts.push(W(RE * Math.cos(a), RE * Math.sin(a), H * a));
}
const loopFloor = curve(st, loopFloorPts, { token: "--loop", radius: 0.022, closed: false, hidden: "none", halo: 1.6 });
const loopLift = curve(st, loopLiftPts, { token: "--loop", radius: 0.022, closed: false, hidden: "none", halo: 1.6 });
const climb = curve(st, [W(RE * Math.cos(ZY), RE * Math.sin(ZY), H * ZY), W(RE * Math.cos(ZY), RE * Math.sin(ZY), H * (ZY + 2 * Math.PI))],
  { token: "--loop", radius: 0.008, closed: false, hidden: "none", halo: 0 });

/* points: 1, e^z (floor), the moving marker, the 4th roots of e^z */
function ball(token, r) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: tokenColor(token), transparent: true, opacity: 0 }));
  m.renderOrder = 3; st.scene.add(m); return m;
}
const one = ball("--ink", 0.055); one.position.set(...W(1, 0));
const end = ball("--endpoint", 0.07); end.position.set(...W(RE * Math.cos(ZY), RE * Math.sin(ZY)));
const endLift = ball("--endpoint", 0.05);
const marker = ball("--arg", 0.06), markerLift = ball("--arg", 0.05);
const RR = Math.exp(ZX / 4);
const roots = [0, 1, 2, 3].map(k => {
  const a = (ZY + 2 * Math.PI * k) / 4;
  const b = ball("--endpoint", k === 0 ? 0.06 : 0.045);
  b.position.set(...W(RR * Math.cos(a), RR * Math.sin(a)));
  return { b, a };
});
const rootPathPts = [];
for (let k = 0; k <= N; k++) { const r = k / N, m = Math.exp(ZX * r / 4); rootPathPts.push(W(m * Math.cos(ZY * r / 4), m * Math.sin(ZY * r / 4), 0)); }
const rootPath = curve(st, rootPathPts, { token: "--endpoint", radius: 0.016, closed: false, hidden: "none", halo: 1.6 });

/* fixed draw order for every transparent object (no depth sort between them, so no order flips while the camera moves) */
[reAxis, imAxis, hAxis, ...ticks, climb, pathFloor, loopFloor, rootPath, pathLift, loopLift].forEach((c, i) => {
  c.group.children.forEach(m => { m.renderOrder = m.renderOrder + 10 * (i + 1); });
});
[one, end, endLift, marker, markerLift, ...roots.map(r => r.b)].forEach((m, i) => { m.renderOrder = 200 + i; });
/* the point 1 is drawn last and without a depth test: at r = 0 the moving marker sits exactly on it, and a depth tie
   let the marker win for one frame (a blink) */
one.material.depthTest = false; one.renderOrder = 300;
rulings.renderOrder = 5;

/* DOM labels that follow projected points */
const svg = KIT.overlay(content);
const lab = (name, tex, opts = {}) => KIT.text(content, name, tex, Object.assign({ x: 0, y: 0, kind: "label" }, opts));
const lOne = lab("one", "$1$"), lZero = lab("zero", "$0$", { kind: "aux" }), lEnd = lab("end", "$e^{z}$", { color: "--endpoint" });
const lRe = lab("re-axis", "Re $u$", { kind: "aux" }), lIm = lab("im-axis", "Im $u$", { kind: "aux" });
const lH = lab("h-axis", "Im of the integral", { kind: "aux", color: "--loop" });
const lT = [lab("h0", "$0$", { kind: "aux", color: "--loop" }), lab("h1", "$\\operatorname{Im} z$", { kind: "aux", color: "--loop" }), lab("h2", "$\\operatorname{Im} z+2\\pi$", { kind: "aux", color: "--loop" })];
const lRoot = lab("root", "$e^{z/4}$", { color: "--endpoint" });
const readR = lab("read-r", "", { kind: "label" }), readI = lab("read-int", "", { kind: "label", color: "--arg" });
const lead = KIT.leader(svg);
function place(d, p, dx, dy) { d.style.left = (p.x + dx).toFixed(2) + "px"; d.style.top = (p.y + dy).toFixed(2) + "px"; }

/* the rail */
const RX = 1256;
const fInt = KIT.text(content, "f-int", "$z=\\displaystyle\\int_{1}^{e^{z}}\\frac{du}{u}$", { x: RX, y: 150, kind: "statement" });
const fPath = KIT.text(content, "f-path", "along $u=e^{rz}$, $0\\le r\\le 1$", { x: RX, y: 316, kind: "label" });
const fDr = KIT.text(content, "f-dr", "$\\dfrac{du}{u}=z\\,dr$", { x: RX, y: 384, kind: "label" });
const fEx = KIT.text(content, "f-ex", "example: $z=0.35+2.4i$", { x: RX, y: 470, kind: "aux" });
const fLoop = KIT.text(content, "f-loop", "one more turn: $+\\,2\\pi i$", { x: RX, y: 560, kind: "label", color: "--loop" });
const fSame = KIT.text(content, "f-same", "endpoint $e^{z}$ unchanged", { x: RX, y: 610, kind: "label" });
const fRoots = KIT.text(content, "f-roots", "roots $\\rho$ with $\\rho^4=e^{z}$", { x: RX, y: 700, kind: "label", color: "--endpoint" });
const fMark = KIT.text(content, "f-mark", "the path $u=e^{rz/4}$ marks one", { x: RX, y: 750, kind: "aux" });

window.sceneEvents = [
  [T.path, "c4b1", "the path u = e^{rz} and its lift"],
  [T.dr, "c4b1", "du/u = z dr"],
  [T.turn, "c4b2", "one more turn around 0: + 2 pi i"],
  [T.roots, "c4b3", "the four 4th roots of e^z; the marked one"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  /* camera: one slow turn while the loop climbs (az -24 -> +10 over 6.5 s, peak 8.2 deg/s), then still */
  const az = mix(-24, 10, sineInOut(t, T.b2 - 0.2, 6.5));
  /* in the third beat the camera pushes in on the floor, where the roots are (3 s, after the turn has stopped) */
  const push = sineInOut(t, T.b3 - 0.1, 3.0);
  st.orbit([mix(0.05, 0.1, push), mix(0.85, 0.05, push), mix(0.15, 0.1, push)], az, 24, mix(8.6, 5.6, push));

  /* the path: drawn with r running linearly from 0 to 1 over 3 s from "path"; floor and lift share r */
  const r = KIT.linear(t, T.path - 0.2, 3.0);
  [pathFloor, pathLift].forEach(c => { c.setOpacity(r > 0 ? 1 : 0); c.setDraw(r); });
  ruleMat.opacity = 0.9 * powerOut(t, T.path + 2.9, 0.4);
  const m = Math.exp(ZX * r), re = m * Math.cos(ZY * r), im = m * Math.sin(ZY * r);
  /* the marker fades in as it leaves the point 1 and out as it reaches e^z (over about 0.1 units of path), so it never
     appears or vanishes in one frame on top of those points (that was a one-frame blink) */
  const dStart = Math.hypot(re - 1, im), dEnd = Math.hypot(re - RE * Math.cos(ZY), im - RE * Math.sin(ZY));
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const onPath = r > 0 && r < 1 ? clamp01((dStart - 0.115) / 0.1) * clamp01((dEnd - 0.115) / 0.1) : 0;
  marker.position.set(...W(re, im)); markerLift.position.set(...W(re, im, H * ZY * r));
  marker.material.opacity = onPath; markerLift.material.opacity = onPath;
  one.material.opacity = 1;
  end.material.opacity = powerOut(t, T.path + 2.6, 0.4);
  [reAxis, imAxis].forEach(c => { c.setOpacity(1); c.setDraw(1); });
  const hk = powerOut(t, T.path - 0.2, 0.4);
  hAxis.setOpacity(hk); hAxis.setDraw(1);
  ticks[0].setOpacity(hk); ticks[1].setOpacity(powerOut(t, T.path + 2.6, 0.4)); ticks.forEach(c => c.setDraw(1));

  /* the extra loop: angle from Im z to Im z + 2 pi over 2.4 s, floor and lift together */
  const lk = sineInOut(t, T.turn - 0.2, 2.4);
  [loopFloor, loopLift].forEach(c => { c.setOpacity(lk > 0 ? 1 : 0); c.setDraw(lk); });
  const a = ZY + 2 * Math.PI * lk;
  endLift.position.set(...W(RE * Math.cos(a), RE * Math.sin(a), H * a));
  endLift.material.opacity = lk > 0 ? 1 : 0;
  ticks[2].setOpacity(powerOut(t, T.turn + 2.2, 0.4));
  climb.setOpacity(powerOut(t, T.turn + 2.2, 0.4) * 0.9); climb.setDraw(1);

  /* the third beat keeps the floor: the lifts and the loop step back for the roots */
  const back = 1 - powerIn(t, T.b3 - 0.1, 0.6);
  [pathLift, loopLift, loopFloor, climb, hAxis, ...ticks].forEach(c => { if (back < 1) c.setOpacity(Math.min(back, c.material.opacity)); });
  ruleMat.opacity *= back; endLift.material.opacity *= back;
  /* the roots */
  const rk = powerOut(t, T.roots - 0.3, 0.4);
  roots.forEach((q, k) => { q.b.material.opacity = k === 0 ? rk : rk * 0.85; });
  const rp = sineInOut(t, T.roots + 0.1, 1.0);
  rootPath.setOpacity(rp > 0 ? 1 : 0); rootPath.setDraw(rp);
  st.render();

  /* labels at projected points */
  place(lOne, st.project(W(1, 0)), 10, 4); op(lOne, 1);
  place(lZero, st.project(W(0, 0)), -30, 4); op(lZero, 1);
  place(lEnd, st.project(W(RE * Math.cos(ZY), RE * Math.sin(ZY))), -78, -46); op(lEnd, end.material.opacity);
  place(lRe, st.project(W(1.95, 0)), 10, -14); op(lRe, 1);
  /* the far end of the imaginary axis lies behind the lifted path until the lifts step back */
  place(lIm, st.project(W(0, 1.7)), 12, -10); op(lIm, 1 - back);
  place(lH, st.project(W(0, 0, hTop)), -90, -40); op(lH, hk * back);
  /* heights are named at the ends of the lifted curves: Im z where the path ends, Im z + 2 pi after the extra turn */
  place(lT[1], st.project(liftPts[N]), -112, -44);
  place(lT[2], st.project(W(RE * Math.cos(ZY), RE * Math.sin(ZY), H * (ZY + 2 * Math.PI))), -170, -40);
  op(lT[0], 0); op(lT[1], powerOut(t, T.path + 2.6, 0.4) * back); op(lT[2], powerOut(t, T.turn + 2.2, 0.4) * back);
  place(lRoot, st.project(roots[0].b.position.toArray()), 12, -40); op(lRoot, rk);
  /* the readout: r and the integral so far, rz, at the marker */
  const readK = gate(t, T.path - 0.1, T.so - 0.3, 0.3, 0.3);
  const mp = st.project(W(re, im, H * ZY * r));
  /* one decimal: each value then holds for several frames (two decimals changed every frame, and a counter that changes
     every frame blinks); Im(rz) is the height of the lifted marker and ends at exactly 2.4 */
  KIT.fill(readR, `$r=${r.toFixed(1)}$`);
  KIT.fill(readI, `$\\operatorname{Im}(rz)=${(ZY * r).toFixed(1)}$`);
  /* the readout sits on the rail under the example (beside the marker it crossed the vertical axis late in the path) */
  place(readR, { x: RX, y: 512 }, 0, 0); place(readI, { x: RX + 190, y: 512 }, 0, 0);
  op(readR, readK); op(readI, readK);
  lead.set(mp.x, mp.y, mp.x, mp.y, 0);

  /* rail */
  op(fInt, powerOut(t, T.integral - 0.3, 0.4));
  op(fPath, powerOut(t, T.path - 0.3, 0.4));
  op(fDr, powerOut(t, T.along - 0.2, 0.4));
  op(fEx, powerOut(t, T.path - 0.3, 0.4));
  op(fLoop, powerOut(t, T.adds - 0.2, 0.4));
  op(fSame, powerOut(t, T.leaves - 0.2, 0.4));
  op(fRoots, rk);
  op(fMark, powerOut(t, T.marked - 0.3, 0.4));
};
window.setTime(0);
