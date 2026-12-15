/* The proof map of the manuscript's argument (the article's Figure 1), shared by chapters 5-7.
   Nine nodes on three rows; every step is a manuscript claim (amber outline, and the caption says so in words).
   Text is always full ink. A lit node gets a thick outline and the raised paper; nothing is greyed.
     const pm = KIT_PMAP.mount(layer, svg, {x, y, w, h});
     pm.set({nodeId: {k, lit}, ...}, captionK)    k: opacity 0..1 (a node appears), lit: 0..1
   Edges show with the lesser opacity of their two ends. Ids: kummer, algind, algdone, sheets, jets, germ, residue, thm15, thm11. */
(function (root) {
  const NODES = [
    { id: "kummer", row: 0, col: 0, label: "Kummer action", loc: "Lemma 3.1" },
    { id: "algind", row: 0, col: 1, label: "Algebraic independence", loc: "Proposition 3.2, via the fixed line test" },
    { id: "algdone", row: 0, col: 2, label: "Algebraic endpoints excluded", loc: "§3" },
    { id: "sheets", row: 1, col: 0, label: "Marked sheets", loc: "small group equations, §4" },
    { id: "jets", row: 1, col: 1, label: "Jet orders collide", loc: "lower and upper bounds, §§5–6" },
    { id: "germ", row: 1, col: 2, label: "Subgroup germ", loc: "Proposition 2.1, §7" },
    { id: "residue", row: 2, col: 2, label: "Forbidden integer vector", loc: "a residue, §2" },
    { id: "thm15", row: 2, col: 1, label: "Theorem 1.5", loc: "discrepancies span rk z" },
    { id: "thm11", row: 2, col: 0, label: "Theorem 1.1", loc: "Schanuel's bound" },
  ];
  const EDGES = [["kummer", "algind"], ["algind", "algdone"], ["kummer", "sheets"], ["sheets", "jets"], ["jets", "germ"],
    ["germ", "residue"], ["residue", "thm15"], ["algdone", "thm15"], ["thm15", "thm11"]];

  function mount(layer, svg, o) {
    const gapX = 70, gapY = 64;
    const nw = (o.w - 2 * gapX) / 3, nh = (o.h - 2 * gapY) / 3;
    const pos = {};
    const g = root.KIT.svgEl(svg, "g", {});
    const nodes = {};
    NODES.forEach(n => {
      const x = o.x + n.col * (nw + gapX), y = o.y + n.row * (nh + gapY);
      pos[n.id] = { x, y, cx: x + nw / 2, cy: y + nh / 2 };
      const rect = root.KIT.svgEl(g, "rect", { x, y, width: nw, height: nh, rx: 10, fill: "var(--paper)", stroke: "var(--status-claimed)", "stroke-width": 2, opacity: 0 });
      const lab = root.KIT.text(layer, "pm-" + n.id, n.label, { x: x + 20, y: y + nh / 2 - 38, w: nw - 40, kind: "label", group: "pm-" + n.id });
      const loc = root.KIT.text(layer, "pm-" + n.id + "-loc", n.loc, { x: x + 20, y: y + nh / 2 + 4, w: nw - 40, kind: "aux", group: "pm-" + n.id });
      nodes[n.id] = { rect, lab, loc };
    });
    /* edges: straight within a row or column; the edge from "algebraic endpoints excluded" down to Theorem 1.5 is an
       elbow through the right margin of the middle row's gap */
    function arrowPath(a, b) {
      const A = pos[a], B = pos[b];
      if (a === "algdone" && b === "thm15") {
        const x0 = A.x + nw + 26, yA = A.cy, yB = B.cy;
        /* it hops over the vertical edge from the subgroup germ (column 3), so the two do not read as a junction */
        const yG = B.y - gapY / 2, xc = pos.germ.cx, r = 11;
        return `M ${A.x + nw} ${yA} H ${x0} V ${yG} H ${xc + r} A ${r} ${r} 0 0 0 ${xc - r} ${yG} H ${B.cx} V ${B.y}`;
      }
      if (A.y === B.y) { const s = B.cx > A.cx ? 1 : -1; return `M ${s > 0 ? A.x + nw : A.x} ${A.cy} H ${s > 0 ? B.x : B.x + nw}`; }
      return `M ${A.cx} ${A.y + nh} V ${B.y}`;
    }
    const edges = EDGES.map(([a, b]) => {
      const p = root.KIT.svgEl(g, "path", { d: arrowPath(a, b), fill: "none", stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0 });
      const L = p.getTotalLength(), tip = p.getPointAtLength(L), back = p.getPointAtLength(L - 1);
      const ux = tip.x - back.x, uy = tip.y - back.y;
      const head = root.KIT.svgEl(g, "path", { d: `M ${tip.x} ${tip.y} L ${tip.x - 12 * ux + 6 * uy} ${tip.y - 12 * uy - 6 * ux} L ${tip.x - 12 * ux - 6 * uy} ${tip.y - 12 * uy + 6 * ux} Z`, fill: "var(--ink-muted)", opacity: 0 });
      return { a, b, p, head };
    });
    const caption = root.KIT.text(layer, "pm-caption", "every step: a manuscript claim", { x: o.x, y: o.y + o.h + 14, kind: "aux" });
    return {
      pos, nw, nh,
      set(states, captionK) {
        NODES.forEach(n => {
          const s = states[n.id] || { k: 0, lit: 0 }, k = s.k || 0, lit = s.lit || 0;
          const nd = nodes[n.id];
          nd.rect.setAttribute("opacity", k);
          nd.rect.setAttribute("stroke-width", (2 + 3 * lit).toFixed(2));
          nd.rect.setAttribute("fill", lit > 0.5 ? "var(--paper-raised)" : "var(--paper)");
          root.KIT.op(nd.lab, k); root.KIT.op(nd.loc, k);
        });
        edges.forEach(e => {
          const k = Math.min((states[e.a] || {}).k || 0, (states[e.b] || {}).k || 0);
          e.p.setAttribute("opacity", k); e.head.setAttribute("opacity", k);
        });
        root.KIT.op(caption, captionK == null ? 0 : captionK);
      },
    };
  }
  root.KIT_PMAP = { mount, NODES };
})(typeof globalThis !== "undefined" ? globalThis : this);
