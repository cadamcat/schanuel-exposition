# Schanuel's conjecture through periods and Lean

An exposition of OpenAI's December 2026 proof of Schanuel's conjecture: the problem and its consequences, the three statements (MathDB, manuscript, Lean) compared, the manuscript's argument through marked periods, Kummer descent and jet bounds, the different route taken by the Lean proof, and the Lean declarations that carry each step. An article and a narrated film (8 minutes 13 seconds, in 4K, with subtitles in the picture and a quiet music bed).

[Read the article (PDF)](https://github.com/cadamcat/schanuel-exposition/releases/latest/download/schanuel-exposition-article.pdf) · [Watch the film (4K)](https://github.com/cadamcat/schanuel-exposition/releases/download/v1.1.0/schanuel-exposition-film-4k.mp4) (v1.1.0) · [MathDB problem #316100](https://mathdb.com/p/316100)

- Author: Yao Xu.
- Version: v1.2.0.
- Date: 25 December 2026.

Prepared by Yao Xu with AI assistance; the narration voice is synthesized with an open-source speech model.

## Changes in v1.2.0

- The article (version 1.2) is rewritten without evidence labels. The text itself says where a statement comes from, and what we checked is stated in full once, in Section 5.3.
- Short explanations in words are added before the hard steps: why derivations measure transcendence degree, the forbidden integral direction, the Galois action on paths, the two counts behind the subgroup, the two sheets, evaluation at conjugate points, the residue, the question behind arithmetic tensor geometry, and the plan of the Lean proof. They follow the manuscripts' own explanations, cited by section and page; where a picture is ours, the text says so.
- Credits that the manuscripts give and the article had left out are added: Gel'fond and Nesterenko on e and π; Schneider, Lang, Ramachandra and Roy on four exponentials; Waldschmidt on the p-adic conjecture; Kirby and Wilkie on exponential derivations; André on periods of 1-motives; Jossen, and Baril Boudreau and Perucca, on Kummer theory; Blázquez-Sanz, Casale, Freitag, Nagloo, Rosenlicht, Jaoui and Kirby on the residue argument.
- The consequences of the theorem (four exponentials, the real exponential field, the p-adic analogue) move from the status section to the introduction.
- The film is unchanged from v1.1.0. It follows version 1.0 of the article and shows that version's evidence labels.

## Changes in v1.1.0

- **A narrated film** follows the article in ten chapters: the question (could a polynomial relation hold between e and π?), the conjecture and what was known (Lindemann–Weierstrass, Baker, Ax), a number as a path (the period ∫ du/u along u = e^{rz}), the manuscript's plan (marked periods, the containment that gives the bound), algebraic endpoints (Kummer theory and a Galois symmetry drawn on the roots of 3), the moving endpoint (jets, the subgroup germ, a residue), the three statements compared clause by clause with the Lean header, the different route of the Lean source, and what is and is not checked. Every beat carries the article's status label (Classical, Manuscript claim, Proved in the Lean source, Interpretation) in a strip at the bottom of the picture, in words and with a distinct mark.
- The film's script, subtitles, narration text, word timings, scenes, build scripts and a pinned copy of the scene studio are added under `film/` and `studio/`.
- The article is unchanged; its PDF is attached to this release again, unchanged.
- v1.0.0 stays available under its tag.

## Status

OpenAI's manuscript *Schanuel's conjecture* (Theorem 1.1) proves that for complex z₁,…,z_m the transcendence degree of ℚ(z, e^z) is at least the rational rank of z. The Lean source proves the Comparator statement `schanuel` (n ≤ trdeg over ℚ for ℚ-linearly independent z) as `OAI.NumberTheory.Transcendence.schanuel`, by a different route: a Laurent-series residue and an affine packet, rather than the manuscript's subgroup germ and projective residue. The article explains both. We read the manuscript and the Lean source; we have not built the Lean proof or run Comparator, and as of 25 December 2026 we know of no independent refereeing of the manuscripts.

This exposition is our own work and has not been peer reviewed. Our contribution is the explanation, the comparison of the MathDB, manuscript and Lean statements, and the map from the manuscript's argument to the Lean declarations. The mathematics is due to the authors cited. Developed with AI assistance.

## Sources

- OpenAI, the December 2026 manuscripts cited in the article's bibliography, published with the Lean source in [openai/math](https://github.com/openai/math) (commit `0a7d702ba75db81ba09de7600adeefcd637588c1`).
- The Lean citations refer to that commit (Lean v4.34.1, Mathlib `d13f23b723b8a846827a245b89c10fc7d3f11612`).

## Contents

| Path | What it is |
|---|---|
| `article/` | the article (LaTeX), its figures, bibliography and the Lean quotations |
| `film/script.md` | the narration, beat by beat, with the status label of each beat |
| `film/narration.txt`, `film/subtitles.srt` | the narration text and the subtitles of the whole film |
| `film/audio/*.beats.json` | word timings of the narration, which set the timing of every scene |
| `film/audio/narration.json`, `film/audio/voice-request.json`, `film/audio/voice-request-redo.json`, `film/audio/voice-report.json`, `film/audio/voice-report-redo.json` | length and checksum of each chapter's narration; the text sent to the voice (all sentences, and the two generated again); the word match of every sentence |
| `film/scenes/` | the scenes: HTML/SVG pages whose picture is a function of time; `film/scenes/three3d/` the 3D stage (three.js through WebGL); `film/scenes/kit/` and `film/scenes/jx/` shared helpers and the status strip |
| `film/tools/` | narration (`voice_chatterbox.py`: the speech request and the returned audio, on the beat and timing pipeline of `narrate.py`), assembly, music bed and check scripts (`check_cues.py`, `check_needs.py`, `check_flicker.py`, `check_titles.js`, `qc_strip.py`) |
| `studio/` | the scene components, render and check tools, pinned |

Attached to the release, not stored in Git:

| File | What it is |
|---|---|
| `schanuel-exposition-film-4k.mp4` | the film, 3840×2160 (the 1920×1080 layout rendered at twice the pixel density), with the subtitles in the picture; their text is `film/subtitles.srt` |
| `schanuel-exposition-narration.flac` | the narration (voice only), lossless, all ten chapters in order; the film is rebuilt from it, and the build adds the music bed |
| `schanuel-exposition-article.pdf` | the article, version 1.2 |

The narration is synthesized with Chatterbox (Resemble AI, MIT licence), its default voice with exaggeration 0.35 and cfg_weight 0.4, sentence by sentence from the text in `film/audio/voice-request.json` (the script in spoken form: numbers written out as they are read). Each sentence was generated with up to four seeds and the take whose word-level transcription (faster-whisper large-v3) best matched the text was kept. Two sentences were generated again (`film/audio/voice-request-redo.json`) and the new takes replace the first ones inside their passages: "e and pi", which sounded like "e in pi" in the first take, and the sentence on Laurent series, where the name is respelled "Lor-on" in the text sent to the voice only. The script and subtitles keep the written form; `film/tools/voice_chatterbox.py` maps the transcription's word timings onto the written script and builds the chapters with the pipeline of `film/tools/narrate.py` (its speech-service step is not used). Chatterbox embeds an imperceptible audio watermark in its output, so the narration carries one. The music bed is composed in code (`film/tools/music_bed.py`, fixed seed) and mixed under the narration when the film is joined. The build reuses the saved narration and does not synthesize speech.

## Build

Article:

```bash
cd article
latexmk -xelatex main.tex
```

Film. Requirements: Node.js 20 or later, Python 3.12 with numpy and soundfile, ffmpeg. Synthesizing the narration again (not needed to rebuild the film) needs Chatterbox and a GPU; the request file holds every sentence.

```sh
cd studio && npm ci && npx playwright install chromium     # pinned versions from package-lock.json
cd ..
./build.sh narration schanuel-exposition-narration.flac     # film/audio/c1..c10.wav, checked against narration.json
./build.sh film             # renders every chapter at 4K, runs the checks, joins film/out/film-4k.mp4 (and a 1080p copy)
```

Every scene is deterministic: a frame depends only on its time. `./build.sh narration` restores the chapter audio from the FLAC file and refuses audio that differs from the recorded checksums. `./build.sh film` also runs every scene check; `python3 tools/qc_strip.py` (from `film/`) checks the status strip of the finished film against the script.

## Licences

- Article text, figures, film, script, narration text and subtitles: [CC BY 4.0](LICENSE-CC-BY-4.0.txt).
- Code (studio components, scenes, build scripts): [Apache-2.0](LICENSE-APACHE-2.0.txt).
- Third-party material keeps its rights: the article quotes verbatim the Lean challenge and solution statements in `article/lean-quotes/` and short declaration headers, and the film shows the header of the Lean theorem `schanuel` and the names of three declarations. See [THIRD_PARTY.md](THIRD_PARTY.md).
- Installed, not copied: three.js (MIT), KaTeX (MIT), Playwright (Apache-2.0), Source Sans 3 and JetBrains Mono (SIL Open Font License 1.1), and for the narration Chatterbox (Resemble AI, MIT).
