# Pond Typesetter

A tiny offline bitmap letter press. Cut your own 5 × 7 characters, lay out a sign, and download the edited alphabet or exact SVG and ASCII proofs. The original 45-character alphabet includes A–Z, 0–9, eight punctuation marks, and space. It is an original bitmap artwork format, not a TTF/OTF typeface or terminal width engine.

Open **index.html** locally in a browser. No installation or network is required. Choose a letter, tap cells (or use arrows and Space), change the text, gaps, alignment, and colors. Use per-letter reset/clear, 64-level font undo/redo, and import/export portable font JSON through paste or file. SVG export changes integer pixel scale; text preserves trailing spaces. Preview supports fit or actual size. Invalid layouts disable sign exports without losing font edits.

Lowercase ASCII folds to uppercase. Unsupported code points map to the question mark; whitespace and explicit line breaks are preserved. Text limit is 240 non-newline code points and twelve lines. Edits remain in memory until the alphabet is exported.

## Develop and verify

```
python reference.py
node test.js
python check_svg.py
python build_editor.py
node test_editor.js
```

The independent Python row-string composer generates deterministic core fixtures and verifies exported SVG geometry against its own raster. The JS model places individual pixels and its inline browser entrypoint is built from template, model, font JSON, and editor UI. Mock DOM tests exercise real inline handlers, history bounds, previews, invalid imports and layout, local file reading, and downloaded bytes. They are not a substitute for desktop Chrome/touch/screen-reader tests. The original core checkpoint documentation is retained in CORE.md.
