# Snowprint Atelier

A little offline hexagonal ink studio. Open `play.html`. Paint a single tile, a six-rotation stamp, or an entire rotation-and-mirror orbit. Paper erases. The axial board has 61 cells and three inks; text labels and arrow/X/Z keys make changing cells possible without a pointer.

The present print and the closest repair are shown side by side. The display separately counts six rotations and six reflections that preserve every cell. A generic orbit contains six different positions under rotation, twelve under rotation plus reflection; center and axes have fewer. A symmetric repaired pattern is constant within each orbit. Changing as few tiles as possible means choosing a most frequent color in each orbit; the product of tied choices is the exact number of nearest repairs. The preview resolves tied choices in ink order Paper, Blue, Gold. Applying the repair is a single Undo step. Undo/Redo keep up to 100 changes. Export and Import are plain text JSON, no cloud or automatic persistence.

The Turning Swirl has 6/6 rotations, 0/6 reflections and needs **12** edits for all mirrors; **4** equally close repairs exist. Mirror Fern is already fully symmetric. Torn Fern requires **2** changes to repair either condition, with a unique closest repair. `snowprints.svg` is an exact three-image comparison, drawn from the same cell data; it is not a snow-growth physics simulation.

Build: `python build.py`, `node plate.js`. Test: `node test.js` (independent cube-coordinate transformation and exhaustive radius-one and sampled radius-two brute-force nearest-pattern comparisons), `node test-ui.js` (mock controls and focus, not live browser). No external scripts, sound or network. Chrome exact page pending publication; no phone or screen-reader certification.
