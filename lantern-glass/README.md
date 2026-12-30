# Glass at the Lantern Bench

A silent, local glass-mosaic editor made from scratch as an accessible mini-toy. A square 7×7 lantern window has clear, amber and teal glass. Choose a color and symmetry rule, then paint any square. The rule only affects **new strokes**. The preview lists every square that will be colored, and whether the existing design already matches the selected symmetry. One stroke is one Undo, even when eight cells change. Applying the same color to already-matching cells is a no-op and does not remove Redo.

Keyboard: Tab to the board; arrow keys move between squares; Home/End go to the row ends. Enter or Space paint the focused square. Colors and symmetry use ordinary native select controls. Alternate column/row selectors and a large Paint button offer the same preview and stroke without needing to tap small grid cells. Preview in the framed lantern uses a native modal dialog and restores focus to its opener on close. The grid uses native buttons with a roving tab stop and explicit coordinate/color names. No global shortcuts. A square remains a valid destination even if no paint changes. The modal is a snapshot, not a separate edit session.

## Counting patterns

Let a symmetry group act on the square grid. Applying one color to a square and every image of that square under the group is a stroke. Every perfectly symmetric whole board is constant within each orbit. An orbit may independently choose any of the three colors, so there are 3^k such boards for k orbits. For the 7×7 window:

| Rule | Orbits (size: count) | Possible symmetric boards |
|---|---|---:|
| Single | 1:49 | 239299329230617529590083 |
| Mirror (left-right) | 1:7, 2:21 | 22876792454961 |
| Quarter-turn (90°) | 1:1, 4:12 | 1594323 |
| Eight-way (rotation and reflection) | 1:1, 4:6, 8:3 | 59049 |

These are counts of all possible boards under each rule, not a count of undo histories. Switching symmetry never changes a previously made asymmetric board.

Independent oracle uses generator closure. JS model compares all 1,120 coordinate/mode cases for square sizes 3–9, including even sizes and duplicates. All inside-orbit three-color assignments at size 7 exercised for all three selected colors (64,512 paint checks), plus 16,800 journal actions against separate snapshot reference. Run:
```sh
python oracle.py > oracle.json
node test.js
python build.py
node test-ui.js
```
Open bench.html. No network, storage, audio or external assets. Browser controls tested with mocked DOM; live Chrome focus behavior and phone use require verification after supported preview or publication.
