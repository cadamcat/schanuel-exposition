# Script: Schanuel's conjecture through periods and Lean

Narration written for the ear: short sentences, one idea per sentence, formulas said the way a lecturer says them at the board. The subtitles use exactly these words. Each beat is one line: `- **id** `status` text`. The status is the label the accompanying article gives the corresponding paragraph, and it sets the status line at the bottom of the picture:

- `classical`: **Classical**, established literature, cited;
- `manuscript`: **Manuscript claim**, asserted in a cited OpenAI manuscript, not independently refereed;
- `lean`: **Proved in the Lean source (source inspection)**, a declaration with a proof in the pinned Lean source, as read in text; nothing was rebuilt for this film;
- `interpretation`: **Interpretation**, our explanation or comparison, and every numerical illustration.

The voice reads one passage per chapter (long chapters in two); a line `<!-- passage -->` starts a passage. Beats on consecutive lines form one paragraph; a blank line starts a new paragraph. Every pause in the film is the voice's own. Where a scene declares that a motion needs more time than the voice gives (`need("beat", "word", seconds, "reason")` in its `scene.js`), `tools/narrate.py` lengthens the natural pause at that point by exactly the missing time.

Notation, each symbol defined once: `z` a complex argument and `e to the z` its exponential (the endpoint); `n` the number of arguments; `u` the variable of integration and `r` the path parameter; `theta`, the loop period two pi i; `w` the discrepancy and `d` the universal derivation; `A` the space of discrepancies; `N` a power of two; `rho` a root of an endpoint and `zeta` a root of unity; `H` the group cut out by the root-of-unity relations; `m` an integer vector; `L` and `C` the two constants of the jet count; `X` the Laurent variable and `f` a series.

Article sections (A) behind each chapter: c1 A 1; c2 A 1, 2; c3 A 2.1; c4 A 1, 4.1; c5 A 3; c6 A 4.1; c7 A 4.2, 4.3; c8 A 2; c9 A 5.1; c10 A 5.2, 5.3.

End card (not spoken; silent, about 7 s, music swelling): a left-aligned reference list for every work the film names, "Full list with locators: the accompanying article.", then: "Prepared by Yao Xu with AI assistance; the narration voice is synthesized with an open-source speech model."

## c1 · Two constants

<!-- passage -->
- **c1b1** `classical` The numbers e and pi are both transcendental. Neither solves a nonzero polynomial equation with rational coefficients.
- **c1b2** `classical` Could a nonzero polynomial in two variables, with rational coefficients, vanish at the pair e, pi?

- **c1b3** `classical` Linear independence is not enough. The square roots of 2 and 3 have an irrational ratio, yet together they satisfy three x squared minus two y squared equals zero.
- **c1b4** `classical` Stephen Schanuel's conjecture concerns this difference between linear and algebraic independence. He proposed it in the 1960s, and Serge Lang recorded it in 1966.

- **c1b5** `interpretation` OpenAI released a manuscript asserting a proof, with Lean source, on 12 December 2026. The proof has yet to receive independent refereeing. We have not rebuilt the Lean proof or audited its axioms.

## c2 · The conjecture

<!-- passage -->
- **c2b1** `interpretation` Take complex numbers z one to z n, linearly independent over the rationals: only the combination with all coefficients zero vanishes. List them together with their exponentials.
- **c2b2** `interpretation` The transcendence degree of the field they generate is the largest number of its elements that are algebraically independent over the rationals. Schanuel's conjecture asks that it be at least n. This is problem 316100 on MathDB.

- **c2b3** `manuscript` OpenAI's manuscript asserts the full result. To see its consequence for e and pi, take the arguments 1 and i pi. They are rationally independent, and their exponentials are e and minus 1.
- **c2b4** `manuscript` The algebraic numbers i, 1 and minus 1 contribute no transcendence. Thus the bound forces e and pi to be algebraically independent.

## c3 · What was known

<!-- passage -->
- **c3b1** `classical` For algebraic arguments, the theorem of Lindemann and Weierstrass settles the question. If z one to z n are algebraic and rationally independent, their n exponentials are algebraically independent. The bound holds, and it is sharp.
- **c3b2** `classical` At the other boundary, every exponential is algebraic, and the arguments are logarithms. Baker proved that rationally independent logarithms of nonzero algebraic numbers are linearly independent over the algebraic numbers. Schanuel asks for algebraic independence instead.

- **c3b3** `classical` James Ax proved an analogue for power series without constant term. There, the bound is n plus 1.

## c4 · A number as a path

<!-- passage -->
- **c4b1** `interpretation` The manuscript writes an argument z as an integral: the integral of d u over u, along the path u equals e to the r z, with r running from 0 to 1. Along the path, d u over u equals z d r, so the integral is z.
- **c4b2** `interpretation` An additional counterclockwise turn around zero adds two pi i, and leaves the endpoint e to the z unchanged.

- **c4b3** `interpretation` The manuscript uses arithmetic information about roots of the endpoints to study these marked integrals.

## c5 · The plan

<!-- passage -->
- **c5b1** `manuscript` The manuscript's intermediate target concerns differentials. Write d for the universal derivation over the rationals. The discrepancy w of z is d z minus d e to the z, over e to the z.
- **c5b2** `interpretation` For z equal to 1, the discrepancy is minus d e over e. For z equal to i pi, it is d of i pi.

- **c5b3** `manuscript` Theorem 1.5 says that the discrepancies span as many dimensions as the rational rank of z. The differentials of the field span a space whose dimension is its transcendence degree, and that space contains every discrepancy. So Theorem 1.5 gives Schanuel's bound.

<!-- passage -->
- **c5b4** `manuscript` Suppose it fails. Adjoin theta, equal to two pi i, and take a shortest counterexample. Its space of discrepancies, A, is a proper subspace. Minimality shows that A contains no nonzero vector with loop coordinate zero and rational entries.
- **c5b5** `manuscript` The proof now divides by whether all endpoints, e to the z j, are algebraic. Each case must end in a contradiction.

## c6 · Algebraic endpoints

<!-- passage -->
- **c6b1** `manuscript` Lift the path through u to the power N, where N is a power of two. The lift ends at a root rho of the endpoint. A Galois symmetry raises the root of unity zeta to a power, and multiplies rho by a power of zeta.
- **c6b2** `manuscript` In the limit, Galois scales the loop and translates the paths, inside an affine group. Lemma 3.1 identifies the closure of this action with a group H, cut out by the root-of-unity relations among the endpoints.

- **c6b3** `manuscript` When all endpoints are algebraic, there is no nontrivial such relation, so H is the whole group. The fixed line test of a companion manuscript then excludes every polynomial relation among theta and the z j. This is Proposition 3.2.

## c7 · A moving endpoint

<!-- passage -->
- **c7b1** `manuscript` Otherwise, the manuscript lets a transcendental endpoint move on the algebraic locus of the tuple, and compares algebraic coordinates with marked logarithms nearby.
- **c7b2** `manuscript` Suppose the local image missed the germ of the group H. Geometry would then push the mean order of vanishing to about L times the degree, while arithmetic caps it at C times the degree, with C fixed. With L larger than C, that is impossible. So the image contains a subgroup germ, whose inverse image still moves the endpoint.

<!-- passage -->
- **c7b3** `manuscript` A residue finishes the argument. Near a divisor where the moving endpoint has a zero or a pole, each endpoint is a power of a local coordinate times a unit. The logarithmic differential of the i-th endpoint then has residue m i, an integer.
- **c7b4** `manuscript` So a nonzero integer vector m, with loop coordinate zero, lies in the space A. Minimality excluded exactly such a vector. The contradiction proves Theorem 1.5, and with it the bound.

## c8 · Three statements

<!-- passage -->
- **c8b1** `interpretation` MathDB asks for the bound for every n at least 1 and every rationally independent tuple. The manuscript's Theorem 1.1 allows any complex tuple, with the rational rank in place of n. Choosing a basis from the entries shows that the two are equivalent.
- **c8b2** `lean` The Lean theorem schanuel takes a natural number n and a rationally independent tuple z, indexed by Fin n. It concludes that n is at most the transcendence degree, over the rationals, of the field generated by the values of z and of the complex exponential of z.

- **c8b3** `interpretation` Lean also includes the empty tuple, where the bound reads zero at most zero. On source inspection, the Comparator challenge states the same type, with a placeholder for its proof.

## c9 · The Lean route

<!-- passage -->
- **c9b1** `lean` The Lean proof takes a different route. It inducts on the rational dimension, after adjoining two pi i, down to a primitive counterexample with a transcendental endpoint. A separate chain, on logarithms of nonzero algebraic numbers, eliminates algebraic endpoints.
- **c9b2** `lean` The residue comes first. In Laurent series, for f equal to X to the m times a unit, X times f prime over f has constant coefficient m. The source uses this to extract an integer order vector.

- **c9b3** `lean` A plane of rational approximations, taken along an ultrafilter, then spans the whole space together with the discrepancies. On that plane a jet inequality and a packing bound contradict each other, and the moving endpoint is excluded.

## c10 · What is checked

<!-- passage -->
- **c10b1** `lean` In the pinned source, the Comparator statement is proved as the theorem schanuel. We traced this by reading the source.
- **c10b2** `interpretation` We have not rebuilt the development or run Comparator. Its configuration permits three axioms: propositional extensionality, quotient soundness and classical choice.

- **c10b3** `manuscript` The manuscript also gives applications: the four exponentials conjectures, and the decidability of the real exponential field, through earlier conditional results. A separate manuscript states a p-adic analogue.
- **c10b4** `interpretation` The proof has yet to receive independent refereeing. The mathematics and the formalization are due to OpenAI and the cited antecedents.
