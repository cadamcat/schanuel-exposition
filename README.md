# Schanuel's conjecture through periods and Lean

An exposition of OpenAI's December 2026 proof of Schanuel's conjecture: the problem and its consequences, the three statements (MathDB, manuscript, Lean) compared, the manuscript's argument through marked periods, Kummer descent and jet bounds, the different route taken by the Lean proof, and the Lean declarations that carry each step.

[Read the article (PDF)](https://github.com/cadamcat/schanuel-exposition/releases/latest/download/schanuel-exposition-article.pdf) · [MathDB problem #316100](https://mathdb.com/p/316100)

- Author: Yao Xu.
- Version: v1.0.0.
- Date: 13 December 2026.

## Status of each part

- **Manuscript claim:** OpenAI's *Schanuel's conjecture* (Theorem 1.1) proves that for complex z₁,…,z_m the transcendence degree of ℚ(z, e^z) is at least the rational rank of z.
- **Lean:** the Comparator challenge statement `schanuel` (n ≤ trdeg over ℚ for ℚ-linearly independent z) is proved in the pinned source as `OAI.NumberTheory.Transcendence.schanuel`. Its proof follows a different route from the manuscript (a Laurent-series residue and an affine packet, rather than the manuscript's subgroup germ and projective residue); the article explains both. We have **not yet rebuilt** the development or run Comparator. A later version will report our build.
- **Not established here:** independent refereeing of the manuscripts.

Every paragraph of the article carries one of four labels: **Classical** (established literature, cited), **Manuscript claim** (asserted in a cited OpenAI manuscript, with section and page), **Proved in the Lean source** (a declaration with a proof body in the pinned Lean source, checked by reading the source; we have not yet rebuilt it), and **Interpretation** (our explanation or comparison).

This exposition is our own work and has not been peer reviewed. Our contribution is the explanation, the comparison of the MathDB, manuscript and Lean statements, and the map from the manuscript's argument to the Lean declarations. The mathematics is due to the authors cited. Developed with AI assistance.

## Sources

- OpenAI, the December 2026 manuscripts cited in the article's bibliography, published with the Lean source in [openai/math](https://github.com/openai/math) (commit `0a7d702ba75db81ba09de7600adeefcd637588c1`).
- The Lean citations refer to that commit (Lean v4.34.1, Mathlib `d13f23b723b8a846827a245b89c10fc7d3f11612`).

## Build

```bash
cd article
latexmk -xelatex main.tex
```

## Licences

- Article text and figures: [CC BY 4.0](LICENSE-CC-BY-4.0.txt).
- Third-party material keeps its rights: The article quotes verbatim the Lean challenge and solution statements in `article/lean-quotes/` and short declaration headers. See [THIRD_PARTY.md](THIRD_PARTY.md).
