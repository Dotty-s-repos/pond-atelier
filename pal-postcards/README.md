# Pond Pocket Pals: Lost Postcards

Open `play.html` in a browser, offline. Rebuild three lost photographs of the four original Pond Pocket Pals from their row/column counts, terrain preferences, and spatial clues. Select a pal and a square; you can move it, undo, return it to the tray, or clear the individual card. The optional count tells you how many complete valid placements extend your current board without giving the positions. The alternate palette is entirely cosmetic.

Touch/pointer buttons and keyboard navigation (Tab/Enter/Space, arrow keys within the garden) use actual DOM controls, not a canvas. Every square names its coordinate, terrain, occupant, and suitability to the currently selected pal. Each card retains its progress separately while the page remains open; reload starts fresh. No persistence, score submissions, external assets, sound, or network.

The eight PNGs are byte-identical to the earlier Pond Pocket Pals GPT Paint exports; editable layers remain in that companion project. This file is self-contained and includes no answer data (source `cards.json` contains solutions for independent verification).

## Reproduce
- `python generate.py` deterministically selects the cards, seed 826.
- `python build.py` embeds the cards and sprites; no dependencies beyond Python standard library.
- `node test.js` compares legal states, all placements, partial extensions, and clue removal against independent brute force.
- `node test-ui.js` runs UI event-handler mocks on the exact embedded scripts.

## Verification
Rain Barrel / Window Garden / Twilight Courtyard respectively have 6 / 18 / 30 valid placements under terrain and rows/columns alone. Their one / two / three named clues narrow these to one each. Removing any one clue leaves respectively 6; 4 or 9; and 4, 4, or 4 possibilities. Total 7,776 valid partial placements across all three cards and 4,077 complete terrain-compatible placements; 791,205 model checks, 135 UI mocks. All eight embedded PNGs independently match their original hashes. Desktop Chrome interaction still pending after publication; mocks are not a browser or screen-reader test.
