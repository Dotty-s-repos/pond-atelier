# Dialogue Lines

An offline companion to Pond Typesetter for fixed-size pixel dialogue boxes. Open index.html, enter text and change box width, height or spacing. Navigate pages using the native buttons; the entire source remains available as selectable text. No network, dependencies or storage.

The 5×7 font and raster model are byte-for-byte copies of the original Pond Typesetter. The new paginator preserves every Unicode code point after CR/CRLF normalization to LF. Lines prefer spaces, split overlong words without inserting hyphens, retain all spaces, and carry explicit source offsets and hard/soft/end boundary kinds. A trailing newline creates an empty last line. Page size is capped at 30 cells × 8 lines, matching the underlying model's 240-character limit. Unsupported Unicode code points render as '?' but remain intact in the transcripts. This is not a Unicode shaping engine.

## Rebuild and verify

Run python build.py and node test.js plus node test_ui.js. Tests compare reconstructed source and all raster cells against a separate direct glyph placement implementation for fixed corner cases and 500 deterministic random cases. The actual generated inline scripts also pass a small DOM mock. Local file navigation was blocked by browser URL policy; exact HTML preview remains unverified in Chrome until publication; source-level checks are not a screen-reader or touch playtest.
