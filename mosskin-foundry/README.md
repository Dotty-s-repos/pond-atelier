# Mosskin Foundry
A self-contained offline creature studio, built from the original Mosskin trait and sprite core (see CORE.md). Design two adorable fictional garden creatures from six categorical traits and hatch a third. The code is stable, the seed reproducible, and every trait has a visible inheritance receipt. This is a fictional art toy, not biological genetics.

## Try it
Open index.html from an authorized local copy or hosted project. Edit each parent's six named traits or apply its six-digit genome. The numbers are in body, crown, eyes, markings, feet, palette order; valid per-digit ranges are 0–3, 0–3, 0–2, 0–3, 0–2, 0–5.
- Choose a whole decimal seed 0–4294967295, with an optional single mutation.
- Hatch; each row names the source parent, and a changed row shows inherited then final trait.
- Inputs can change without silently changing a prior hatchling. The previous receipt remains visible and a notice tells you to hatch again.
- Next seed + hatch increments with wraparound. Use a hatchling as either parent, or keep a receipt on the twelve-specimen shelf. Remove a saved specimen to free space. Repeated parent/seed/mutation receipts don't duplicate.
- Export transparent SVG from a parent, child, or saved specimen. The 32×32 source is rendered at 8× for crisp viewing.

Everything stays in memory in this tab; reload clears sessions. No external assets, requests, account, or telemetry. All six original traits and sprites are fictional. The PRNG is for reproducible art, not cryptography.

## Build and verify
`python build.py` rebuilds index.html from template.html, the unchanged model.js and ui.js. `node test.js` enumerates all 3,456 exact pixel creatures, geometry and 4,096 crossings. `node test-ui.js` executes the actual inline source against a DOM/canvas mock and compares exact RGBA buffers, receipts, shelf actions, export payloads, invalid input and seed wrap. Core includes terminal cli.js and optional Python/Pillow specimen sheet. No live browser or iPad evidence yet.

## Live browser acceptance (pending supported hosting)
1. Desktop and narrow viewport: all twelve trait selectors, touch-sized buttons, readable code fields and receipt, no horizontal overflow. Keyboard tab order and visible focus.
2. Verify default 001002 × 322125 with seed 2763, switch mutation on and hatch; mutated result 011125, crown source B Shell ears → Antennae.
3. Change a parent, check old receipt and stale notice. Apply a malformed genome; previous valid parent stays intact. Enter a new valid genome using Enter.
4. Set seed 4294967295, Next seed + hatch wraps to 0. Invalid seed should not alter current child.
5. Keep one specimen, no duplicate, use it as A and B, export SVG, remove, fill shelf to twelve; reload clears shelf and inputs. Verify download is a valid transparent SVG; no network requests or persistent storage.
