/* Three statements. (1) MathDB and the manuscript's Theorem 1.1, and the reduction by a basis, on an exact example:
   z = (1, i pi, 1 + i pi) has rational rank 2; 1 + i pi = 1 + i pi, and e^{1 + i pi} = e * (-1).
   (2) MathDB's clauses beside the Lean solution header (verbatim from the pinned source, article/lean-quotes/solution.lean.txt;
   only the line breaks of the last clause are ours). (3) n = 0, and the Comparator challenge. */
installBeats(window.__BEATS__);

const D = {
  intro: need("c8b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word"),
  ms: need("c8b1", "manuscript's", 0.5, "Theorem 1.1"),
  basis: need("c8b1", "basis", 1.0, "the example reduction"),
  table: need("c8b2", "The", 0.8, "the clause table replaces the statements"),
  concl: need("c8b2", "concludes", 0.5, "the conclusion row lights"),
  zero: need("c8b3", "empty", 0.5, "the n row lights; 0 <= 0"),
  comp: need("c8b3", "Comparator", 0.5, "the Comparator card"),
  out: need("c8b3", "tail", 1.2, "card read, then the picture fades"),
};

const { op, powerOut, powerIn, sineInOut, gate, swap } = KIT;
const T = {
  b1: beatStart("c8b1"), every: cue("c8b1", "every"), ms: cue("c8b1", "manuscript's"), rank: cue("c8b1", "rank"),
  basis: cue("c8b1", "basis"), equivalent: cue("c8b1", "equivalent"),
  b2: beatStart("c8b2"), natural: cue("c8b2", "natural"), rationally: cue("c8b2", "rationally"), fin: cue("c8b2", "Fin"),
  concludes: cue("c8b2", "concludes"), field: cue("c8b2", "field"),
  b3: beatStart("c8b3"), empty: cue("c8b3", "empty"), source: cue("c8b3", "source"), comparator: cue("c8b3", "Comparator"),
  placeholder: cue("c8b3", "placeholder"), end: beatEnd("c8b3"), holdEnd: beatHoldEnd("c8b3"),
};

const content = KIT.layer();
const chapter = chapterLabel({ n: 8, title: "Three statements", intro: 2.0 });
const strip = mountStripJX(document.body);
const subs = mountSubtitles(document.body, window.__BEATS__);

/* ---------- (1) the two statements and the reduction ---------- */
const one = KIT.layer(content);
const mdbH = KIT.text(one, "mdb-head", "MathDB problem 316100", { x: 120, y: 170, kind: "strong" });
const mdbS = KIT.text(one, "mdb-stmt", "$n\\ge1$, $z_1,\\dots,z_n$ rationally independent:\n$\\operatorname{trdeg}_{\\mathbb Q}\\mathbb Q(z_1,\\dots,z_n,e^{z_1},\\dots,e^{z_n})\\ \\ge\\ n$", { x: 120, y: 226, kind: "statement" });
const msH = KIT.text(one, "ms-head", "Manuscript, Theorem 1.1", { x: 120, y: 440, kind: "strong" });
const msS = KIT.text(one, "ms-stmt", "any $z\\in\\mathbb C^{m}$:\n$\\operatorname{trdeg}_{\\mathbb Q}\\mathbb Q(z,e^{z})\\ \\ge\\ \\operatorname{rk}_{\\mathbb Q}z$", { x: 120, y: 496, kind: "statement" });
const ex0 = KIT.text(one, "ex-0", "example: $z=(1,\\ i\\pi,\\ 1+i\\pi)$, rank $2$", { x: 1080, y: 450, kind: "label" });
const ex1 = KIT.text(one, "ex-1", "basis $(1,\\ i\\pi)$:  $1+i\\pi=1\\cdot1+1\\cdot i\\pi$", { x: 1080, y: 520, kind: "label", color: "--arg" });
const ex2 = KIT.text(one, "ex-2", "$e^{1+i\\pi}=e\\cdot(-1)$: algebraic over the rest", { x: 1080, y: 590, kind: "label", color: "--endpoint" });
const eqv = KIT.text(one, "equiv", "the two statements are equivalent", { x: 1080, y: 700, kind: "strong" });

/* ---------- (2) the clause table ---------- */
const two = KIT.layer(content);
const LX = 120, LW = 520, CX = 690, CW = 1110;
const headL = KIT.text(two, "head-l", "MathDB", { x: LX + 22, y: 120, kind: "strong" });
const headR = KIT.text(two, "head-r", "Lean solution, pinned source", { x: CX + 22, y: 120, kind: "strong", color: "--status-lean" });
const thm = document.createElement("div"); thm.className = "crow stage-abs"; thm.dataset.box = "lean-head"; thm.dataset.words = "skip";
Object.assign(thm.style, { left: CX + "px", top: "170px", width: CW + "px" }); thm.appendChild(renderLeanLine("theorem schanuel")); two.appendChild(thm);
const ROWS = [
  { id: "n", left: "for every $n\\ge1$", code: ["(n : ℕ)"], y: 240 },
  { id: "z", left: "$z_1,\\dots,z_n\\in\\mathbb C$", code: ["(z : Fin n → ℂ)"], y: 330 },
  { id: "h", left: "linearly independent over $\\mathbb Q$", code: ["(hz : LinearIndependent ℚ z) :"], y: 420 },
  { id: "c", left: "$\\operatorname{trdeg}_{\\mathbb Q}\\mathbb Q(z,e^{z})\\ \\ge\\ n$", code: ["(n : Cardinal) ≤ Algebra.trdeg ℚ", "  (IntermediateField.adjoin ℚ", "    (Set.range z ∪ Set.range (Complex.exp ∘ z)))"], y: 510 },
];
const rows = ROWS.map(r => {
  const h = 30 + 42 * r.code.length;
  const L = document.createElement("div"); L.className = "crow stage-abs"; L.dataset.box = "row-l-" + r.id; L.dataset.group = "row-" + r.id;
  Object.assign(L.style, { left: LX + "px", top: r.y + "px", width: LW + "px", height: h + "px" });
  const lt = KIT.text(L, "row-l-text-" + r.id, r.left, { x: 22, y: 10, kind: "label" }); lt.classList.remove("stage-abs"); lt.style.position = "absolute"; lt.dataset.group = "row-" + r.id;
  const R = document.createElement("div"); R.className = "crow stage-abs"; R.dataset.box = "row-r-" + r.id; R.dataset.words = "skip"; R.dataset.group = "row-" + r.id;
  Object.assign(R.style, { left: CX + "px", top: r.y + "px", width: CW + "px", height: h + "px" });
  r.code.forEach(line => R.appendChild(renderLeanLine(line)));
  two.appendChild(L); two.appendChild(R);
  return { L, R, lt };
});
const zeroNote = KIT.text(two, "zero-note", "Lean also allows $n=0$: the bound reads $0\\le0$", { x: LX + 22, y: 720, kind: "label" });
const card = KIT.card(two, { box: "card-comp", status: "interpretation", title: "Comparator challenge: the same type", lines: ["its proof is a placeholder; on source inspection"], x: CX + 120, y: 700 });

window.sceneEvents = [
  [T.every, "c8b1", "MathDB statement"],
  [T.ms, "c8b1", "Theorem 1.1 with rank"],
  [T.basis, "c8b1", "example reduction by a basis"],
  [T.b2, "c8b2", "clause table, MathDB beside the Lean header"],
  [T.empty, "c8b3", "n = 0: 0 <= 0"],
  [T.comparator, "c8b3", "Comparator challenge card"],
].map(([t, beat, what]) => ({ t, beat, what }));
window.sceneDuration = Math.ceil(window.__BEATS__.duration * 30 - 1e-6) / 30;

window.setTime = function (t) {
  t = Math.max(0, Math.min(t, T.holdEnd));
  const stay = 1 - powerIn(t, T.holdEnd - 0.5, 0.5);
  chapter.setTime(t);
  strip.setTime(t, stay);
  subs.setTime(t);
  op(content, stay);

  const s2 = swap(t, T.b2 + 0.05, 0.4, 0.6);
  /* the MathDB statement is the opening picture */
  op(one, s2.oldK);
  op(mdbH, 1); op(mdbS, 1);
  op(msH, powerOut(t, T.ms - 0.3, 0.4)); op(msS, powerOut(t, T.ms - 0.3, 0.4));
  op(ex0, powerOut(t, T.basis - 0.4, 0.4)); op(ex1, powerOut(t, T.basis - 0.1, 0.4)); op(ex2, powerOut(t, T.basis + 0.3, 0.4));
  op(eqv, powerOut(t, T.equivalent - 0.3, 0.4));

  op(two, s2.newK);
  [headL, headR].forEach(d => op(d, 1));
  rows.forEach(r => op(r.lt, 1));
  const lit = [
    gate(t, T.natural - 0.2, T.rationally - 0.3, 0.3, 0.25) + gate(t, T.empty - 0.2, T.source - 0.3, 0.3, 0.25),
    gate(t, T.rationally - 0.2, T.concludes - 0.3, 0.3, 0.25),
    gate(t, T.rationally - 0.2, T.concludes - 0.3, 0.3, 0.25),
    gate(t, T.concludes - 0.2, T.b3 - 0.3, 0.3, 0.25),
  ];
  rows.forEach((r, i) => { const on = lit[i] > 0.5; r.L.className = "crow stage-abs" + (on ? " on" : ""); r.R.className = "crow stage-abs" + (on ? " on" : ""); });
  op(zeroNote, powerOut(t, T.empty - 0.3, 0.4));
  card.setK(powerOut(t, T.comparator - 0.3, 0.4));
};
window.setTime(0);
