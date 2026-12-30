# Pond Typesetter — core prototype

A small original 5 × 7 bitmap alphabet for labels, signs, and ASCII art. The first stage contains an editable font in plain JSON, independent layout implementations, exact bitmap editing, and deterministic SVG and text export. It does not use installed fonts or fetch assets. All sample signs are original.

## Run the tests

```
python reference.py
node test.js
python check_svg.py
```

Python builds the font from `font-source.txt` and 334 deterministic fixtures using row-string composition. JavaScript composes the same raster by placing individual pixels, with explicit 0–5 pixel letter and line spacing, left/center/right alignment, and ASCII lowercase folded to uppercase. Unsupported characters, including a frog emoji, become the deliberately editable question mark. Spaces and line breaks are real cells. Empty text occupies one blank column by seven rows. Maximum 240 non-newline code points and 12 lines. This is a custom bitmap alphabet, not a Unicode or terminal display-width implementation.

The browser- and Node-compatible model serializes and validates 45 glyphs, copies the original font on every edit, rejects invalid glyph data or colors, and packs horizontal runs into SVG rectangles. SVG export contains only generated geometry, validated six-digit colors, and dimensions (not arbitrary text or markup). Plain-text export preserves trailing spaces. Reusable output sizes and sample files are in `samples/`.

## Next

Keep this exact core as the tested checkpoint. Build a self-contained offline browser editor in another prepared source directory, with keyboard- and touch-friendly 5 × 7 toggle buttons, selection of each character, per-glyph reset, undo/redo, sample text and spacing/alignment controls, readable preview, and downloadable validated font JSON, SVG and plain text. Verify model/edit operations and the entrypoint; actual live Chrome is pending until a supported preview or publication route. No claim that this is a full font file (TTF/OTF) generator.
