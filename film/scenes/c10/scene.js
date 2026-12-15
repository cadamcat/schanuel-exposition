/* What is checked: the ledger in the article's four statuses, then the end card (references, credit; not narrated). */
installBeats(window.__BEATS__);

const D = {
  intro: need("c10b1", "lead", 2.8, "chapter title over the first card, which is on screen before the first word"),
  not: need("c10b2", "We", 0.5, "the card of what we did not do"),
  axioms: need("c10b2", "axioms", 0.5, "the three permitted axioms"),
  apps: need("c10b3", "applications", 0.5, "the applications card"),
  ref: need("c10b4", "The", 0.5, "the refereeing card"),
  tail: need("c10b4", "tail", 8.0, "the ledger fades; then the references and the credit, about 7 s"),
};

const { op, powerOut, powerIn, gate, swap } = KIT;
const T = {
  b1: beatStart("c10b1"), proved: cue("c10b1", "proved"), traced: cue("c10b1", "traced"),
  b2: beatStart("c10b2"), comparator: cue("c10b2", "Comparator"), axioms: cue("c10b2", "axioms"),
  b3: beatStart("c10b3"), apps: cue("c10b3", "applications"), four: cue("c10b3", "four"), decid: cue("c10b3", "decidability"),
  separate: cue("c10b3", "separate"),
  b4: beatStart("c10b4"), refereeing: cue("c10b4", "refereeing"), mathematics: cue("c10b4", "mathematics"),
  end: beatEnd("c10b4"), holdEnd: beatHoldEnd("c10b4"),
};
T.card = T.end + 1.0;

const content = KIT.layer();
const chapter = chapterLabel({ n: 10, title: "What is checked", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);

const C1 = KIT.card(content, { box: "card-lean", status: "lean", title: "Proved in the Lean source (source inspection)",
  lines: ["the Comparator statement, as OAI.NumberTheory.Transcendence.schanuel", "openai/math 0a7d702b · Lean v4.34.1 · Mathlib d13f23b7"], x: 120, y: 0, w: 980 });
const C2 = KIT.card(content, { box: "card-not", status: "interpretation", title: "Not done by us",
  lines: ["no rebuild, no Comparator run, no axiom audit"], x: 120, y: 0, w: 980 });
const ax = KIT.text(content, "axioms", "permitted by the configuration:\npropext, Quot.sound, Classical.choice", { x: 1140, y: 0, kind: "label" });
const cmd = KIT.text(content, "cmd", "lake env comparator\nComparatorChallenges/Schanuel.json", { x: 1140, y: 0, kind: "aux" });
cmd.classList.add("t-code"); cmd.dataset.words = "skip";
const cmdHead = KIT.text(content, "cmd-head", "the check, run in the checkout's lean/ directory:", { x: 1140, y: 0, kind: "aux" });
const C3 = KIT.card(content, { box: "card-apps", status: "manuscript", title: "Applications in the manuscript",
  lines: ["the four exponentials conjectures", "decidability of the real exponential field (via Macintyre–Wilkie; Berarducci–Gallinaro)", "a p-adic analogue, in a separate manuscript"], x: 120, y: 0, w: 980 });
const C4 = KIT.card(content, { box: "card-ref", status: "interpretation", title: "Not yet independently refereed",
  lines: ["mathematics and formalization: OpenAI and the cited antecedents"], x: 1140, y: 0, w: 660 });

/* the ledger is the chapter's picture: its lines are set at label size in full ink, not as small notes */
[C1, C2, C3, C4].forEach(c => c.el.querySelectorAll(".ledger-line").forEach(d => { d.classList.remove("t-aux"); delete d.dataset.band; }));

/* the end card */
const credits = KIT.layer();
const title = KIT.text(credits, "film-title", "Schanuel's conjecture through periods and Lean", { x: 120, y: 110, kind: "strong" });
const REFS = [
  "S. Lang, Introduction to Transcendental Numbers, Addison-Wesley, Reading, MA (1966)",
  "A. Baker, Transcendental Number Theory, Cambridge University Press (1975)",
  "J. Ax, On Schanuel's conjectures, Annals of Mathematics 93 (1971), no. 2, 252–268",
  "A. Macintyre and A. J. Wilkie, On the decidability of the real exponential field, in Kreiseliana, A K Peters (1996), 441–467",
  "A. Berarducci and F. Gallinaro, On the elementary theory of the real exponential field, arXiv:2603.08365v3 (2026)",
  "OpenAI, Schanuel's conjecture, manuscript dated 9 December 2026, released 12 December 2026",
  "OpenAI, Monodromy and algebraic relations among periods; The p-adic Schanuel conjecture (2026)",
  "OpenAI, Lean formalizations in openai/math, revision 0a7d702b (2026)",
  "MathDB, problem 316100, Schanuel's conjecture",
];
const refEls = REFS.map((r, i) => { const d = KIT.text(credits, "ref-" + i, r, { x: 120, y: 180 + i * 58, kind: "aux" }); d.dataset.words = "skip"; return d; });
const loc = KIT.text(credits, "locators", "Full list with locators: the accompanying article.", { x: 120, y: 722, kind: "aux" }); loc.dataset.words = "skip";
const credit = KIT.text(credits, "credit", "Prepared by Yao Xu with AI assistance; the narration voice is synthesized with an open-source speech model.", { x: 120, y: 790, w: 1680, kind: "label", nowrap: false });
credit.dataset.words = "skip";

window.sceneEvents = [
  [T.b1, "c10b1", "Lean card"],
  [T.b2, "c10b2", "not done by us; permitted axioms"],
  [T.apps, "c10b3", "applications (manuscript)"],
  [T.b4, "c10b4", "not yet independently refereed"],
  [T.card, "c10b4", "end card: references and credit"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const fin = 1 - powerIn(t, T.holdEnd - 0.6, 0.6);
  const ledger = 1 - powerIn(t, T.end + 0.3, 0.5);   /* gone by end + 0.8; the card arrives at end + 1.0 */
  chapter.setTime(t);
  strip.setTime(t, ledger);
  subs.setTime(t);
  op(content, ledger);
  /* rows: (Lean card | command), (not done | axioms), (applications | refereeing); the stack stays centred in y 110-870 */
  const GAP = 56, MID = 490;
  const h1 = C1.el.offsetHeight, h2 = C2.el.offsetHeight, h3 = Math.max(C3.el.offsetHeight, C4.el.offsetHeight);
  const k2 = powerOut(t, T.b2 - 0.7, 0.6), k3 = powerOut(t, T.apps - 1.0, 0.6);
  const H = h1 + k2 * (GAP + h2) + k3 * (GAP + h3);
  const y1 = Math.round(MID - H / 2), y2 = y1 + h1 + GAP, y3 = y2 + h2 + GAP;
  C1.el.style.top = y1 + "px"; cmdHead.style.top = (y1 + 6) + "px"; cmd.style.top = (y1 + 44) + "px";
  C2.el.style.top = y2 + "px"; ax.style.top = (y2 + 6) + "px";
  C3.el.style.top = y3 + "px"; C4.el.style.top = y3 + "px";
  C1.setK(1);
  op(cmdHead, powerOut(t, T.proved - 0.3, 0.4)); op(cmd, powerOut(t, T.proved - 0.3, 0.4));
  C2.setK(powerOut(t, T.b2 - 0.1, 0.4));
  op(ax, powerOut(t, T.axioms - 0.3, 0.4));
  C3.setK(powerOut(t, T.apps - 0.3, 0.4));
  C4.setK(powerOut(t, T.refereeing - 1.4, 0.4));
  const ck = powerOut(t, T.card, 0.6) * fin;
  op(credits, ck);
  [title, loc, credit, ...refEls].forEach(d => op(d, 1));
};
window.setTime(0);
