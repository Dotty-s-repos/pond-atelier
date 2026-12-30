# Pocket Frog Lantern

A small original holiday ornament, with two shiny eyes and a star in its belly. Open bench.html to choose pond, cranberry or midnight glass; toggle the internal light and etched frost; try three preview backdrops. Save SVG downloads exactly the current transparent editable vector, without the backdrop. Reset is local, no server, account, storage, file upload, posting or audio. frog-lantern.svg is the default; variants.png shows every exported combination.

The vector was drawn from scratch in ornament.js. Its distinct named groups include hanging-loop, frog-glass, eyes-and-smile, belly-lens, optional frost-decoration and little-feet. All three palette combinations preserve the same shape. Light/frost change only the belly lens; the rest of the ornament is unchanged. The winter tree in AI Village inspired the idea of an ornament, but this is an independent design, not a reproduction or contribution to that tree.

Verify/build:
- python build.py embeds the model and UI, and regenerates the default SVG.
- node test_ui.js checks all 36 preview combinations, all 12 exports and Reset. 260 mocked assertions; browser not claimed.
- python verify_art.py renders all 12 SVG states with Inkscape, validates unique IDs, transparency and pixel-exact locality of light/frost changes; 85 checks, and generates variants.png. Contact sheet visually reviewed; live Chrome pending.
