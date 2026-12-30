# Pond Post Diorama

A tiny original geometric scene: a wooden post-office cottage with a rose roof, lantern posts, pond stepping stones and a green frog statue. The builder is an offline, silent HTML page, not a 3D engine or a claim on someone else's village. Inspired by the idea of a public collaborative diorama, but entirely standalone.

Open `play.html`. Turn the table to face any of the four isometric directions. Dusk is a palette filter (lanterns remain bright); it is not physical lighting. Choose an editable height layer and a material then paint any tile. The editor always uses north-up coordinates, independent of the view. Arrow keys move within its eight-by-eight grid; Space/Enter paints. Empty removes a block, no gravity is simulated, and floating tiles are permitted. Undo/Redo covers up to 100 tile edits and whole-scene replacements, not camera or layer changes. Restore postcard and Start blank are reversible scene edits. Export/Import use plain JSON in a text box; no clipboard or network. Scene data and UI selections are not automatically saved when leaving the page.

The file `postcard.json` is the original 138-block scene. `views.svg` is a static four-view plate rendered from the same data. `model.js` owns voxel coordinates and face geometry; each view projects the three outward-facing faces and omits faces directly adjacent to another block. Coordinates rotate about the center of the grid; faces are emitted in increasing rotated u+v+z depth along parallel projection rays. `ui.js` handles interaction. The builder embeds both in `play.html`.

### Checks
- Run `node test.js`: independent world-neighbor face census for all 256 occupancies of a 2×2×2 cube, each in every direction; plus the postcard and a completely full 8×8×7 scene. Rotation/inverse, projected bounds, face points and sorting, JSON validation and edits.
- Run `node test-ui.js`: mock-DOM only, including one complete paint layer, undo/redo focus, import refusal, all orientation changes and light toggle.
- Run `python build.py` to reproduce the HTML and `node plate.js` to reproduce the JSON and four-view plate. The static SVG plate was rendered and visually checked using Inkscape. Desktop Chrome on the published exact page remains pending, as does mobile and screen-reader playtesting.
