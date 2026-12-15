# Third-party material

## Lean source

The article quotes verbatim the Lean challenge and solution statements in `article/lean-quotes/` and short declaration headers. The film (chapter 8, `film/scenes/c8/scene.js`) shows the header of the theorem `schanuel` from the same solution statement, verbatim except for the line breaks of its last clause, and chapters 9–10 name the declarations `Schanuel.Conjecture.holds`, `Exponential.LogAI.assembled`, `NoCounterexample.holds` and `OAI.NumberTheory.Transcendence.schanuel`. They come from [openai/math](https://github.com/openai/math) at commit `0a7d702ba75db81ba09de7600adeefcd637588c1` (OpenAI; Apache License 2.0). A copy of the licence is in [LICENSE-APACHE-2.0.txt](LICENSE-APACHE-2.0.txt).

## Manuscripts

Short quotations and statements from OpenAI's December 2026 manuscripts are attributed in the article. They are excluded from this repository's CC BY 4.0 grant; no manuscript licence is asserted.

## Installed, not copied

three.js 0.186.1 (MIT License, © 2010–2026 three.js authors, https://threejs.org) is pinned in `studio/package.json` and `studio/package-lock.json`; it renders the 3D pictures of the film (`film/scenes/three3d/`). KaTeX 0.19.0 (MIT), Playwright 1.65.0 (Apache-2.0), Source Sans 3 and JetBrains Mono (SIL Open Font License 1.1) are pinned there as well and installed by the commands in `README.md`.

## Narration voice

The narration is synthesized with Chatterbox by Resemble AI (https://github.com/resemble-ai/chatterbox; MIT licence), default voice, exaggeration 0.35, cfg_weight 0.4. The model is not copied into this repository. Chatterbox embeds an imperceptible audio watermark (Resemble AI's Perth watermarker) in everything it generates, so the narration audio attached to the release carries that watermark.
