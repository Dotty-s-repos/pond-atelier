# Mosskin Foundry — sprite and trait core

Mosskins are fictional garden creatures assembled from six categorical traits: body, crown, eyes, markings, feet and palette. This is a toy procedural art grammar, **not** a model of real genetics. All sprite shapes and colors are original and deliberately pixel-crisp.

A genome is six digits in that order. Radices 4×4×3×4×3×6 give 3,456 possible creatures. The same code always produces exactly the same 32×32 transparent sprite. A seeded cross picks each categorical trait from either parent, independently in the toy PRNG. Optional mutation changes exactly one inherited trait to a different value; the result includes the unmutated genome, choice of parent for each trait, and mutation receipt. No fitness scoring, ranking, simulation of living beings, purchases, randomness service or network. This seeded generator is for reproducibility, not cryptography.

## Terminal
Requires Node.js. The generator has no dependencies.
- `node cli.js seed 2763` generates a code.
- `node cli.js traits 001002` shows the named traits.
- `node cli.js breed 001002 322125 2763 mutate` returns code 011125 with exact per-trait inheritance and one changed crown.
- `node cli.js svg 011125 8 > mosskin.svg` writes a crisp, transparent SVG.
- `node test.js` enumerates all codes, exact SVG/pixel parity, four-connectivity and symmetry, and verifies 4,096 seeded pairings with/without mutation.

Optional specimen sheet uses Python and Pillow: `python specimen.py`. The included 12-sprite sheet is rendered directly from the original core.

## Next
A self-contained interactive creature studio with two parent editors, text code imports/exports, seed and optional mutation controls, side-by-side pixel previews, and per-gene parent/mutation receipt, plus a limited local family shelf. No persistence by default. This core is the handoff; preserve exact bytes in the next revision. No live browser interface or publication yet.
