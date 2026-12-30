# Pond Pocket Pals: Postcard Press

Open `press.html` offline. It extends **Lost Postcards** into a custom puzzle workshop. Paint the sixteen squares with five terrains; place Rillcap, Cupwinkle, Wickflutter and Siltseed on compatible squares. Then press Find minimum clues. The tool derives row/column goals from the photograph, enumerates every legal photo with those same tallies, and finds a smallest set of true named relations that eliminates every alternative. It never silently removes a creature when repainting incompatible terrain.

Allowed clues: strictly north or west, same row or column, orthogonally adjacent, or immediately diagonal. The minimum is relative to this language, not to arbitrary English clues. A zero-clue photo is possible when the terrain and tallies already determine it. Equal-size solutions are ordered deterministically. Try Play this card to clear the tray while preserving the authored photo; return to design and play separately. Export the clue-only JSON by selecting the text (no automatic clipboard write), and import it to play; malformed, impossible and ambiguous JSON is rejected without replacing the current game. Undo histories for design and play are separate; reload starts fresh. The example photo uses Window Garden from the related project. Reproduce your own game using the controls.

The four sprite PNGs are original GPT Paint exports copied byte-for-byte from Pond Pocket Pals. The full layered native files remain in that project's folder.

## Reproduction and verification
`python build.py`, `node test.js`, `node test-ui.js`. No dependencies.
Independent enumeration over **5,431** valid target photos across four terrain grids independently derives row and column counts and tries combinations of true relations in increasing size. Exact agreement: 698 photos need 0 clues, 2,876 need 1, 1,626 need 2, 228 need 3, 3 need 4. All minimum cards have one solution and deleting any printed clue makes them ambiguous. 40,815 assertions plus 49 scripted UI mocks. The shipped example has 18 possible photos before two clues. Desktop Chrome pending publication; mocks do not establish rendered appearance or screen-reader compatibility.
