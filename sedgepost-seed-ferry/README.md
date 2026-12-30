# Sedgepost Seed Ferry

Two original silent logic puzzles in the Sedgepost naturalist series. A round green ferry critter carries a fallen seedpod across currents that reverse after every stroke.

- Choose a cardinal step or Wait. A rock or bank blocks the chosen step and spends no turn.
- On the tile you reach, the **current in the present phase** pushes you one tile, if the destination isn't a rock or bank. It cannot chain. Wait can be pushed too.
- Only the final tile can collect the seed or deliver it to the lantern post. Then the tide reverses. Carry the seed until delivery; no drop action.

`play.html` is an offline single-file game. The move buttons include explicit landing and drift predictions, including blocked drift. Arrow keys/WASD plus Space, U for Undo; individual controls can also be used by keyboard. Undo restores position, tide and cargo. Each channel has independent in-memory history. Optional Check tells you the minimum remaining number of strokes but not the direction. Both boards have no reachable dead ends and exactly one shortest route; Shallow Bend needs 5 strokes, Lantern Channel 15. The latter needs a Wait on its unique shortest path.

Original Ferry sprite is embedded from Three Sedgeposts, pinned SHA-256 70ea2674e931b291372397cf538636a4056cac689bff1baf0ad145fb4d56a1d4; external artwork and music are not used.

To regenerate from the original sprite at `../sedgepost/ferry-moss.png` (or the sibling staging folder), use:
```
python solver.py
python build.py
python verify.py
node test.js
```

`solver.py` independently generates the fixed boards and searches via coordinate tuples. `model.js` uses a flattened grid. Reference fixtures cover 800 move decisions in all possible traversable-cell/tide/cargo states, even synthetic states not reachable from the starting position. Both match all shortest paths, state/action totals, and reachability. UI mock test executes the actual bundled script. `answers.json` and `fixtures.json` contain spoilers for debugging; the playable board does not contain the answers. Exact live Chrome and physical touch remain untested.
