# The Window That Could Be Repaired Two Ways

A companion to the lantern bench. The objective is not fewest brush strokes; it is **fewest individual panes whose colors change**, with the repaired 7×7 window required to be invariant under rotations and reflections (eight-way symmetry).

Each pane belongs to exactly one of ten orbits. A repaired window must use one color throughout each orbit. If an orbit has k panes and color counts a, b, c, making it one color costs k minus that color's count; choosing a most frequent color gives k - max(a,b,c). Add the costs of the independent orbits. If multiple colors tie for most frequent, every tied choice gives the same minimal cost. Multiply the numbers of tied colors over the orbits to count every optimal finished window. The center has one pane and never needs repair; all noncentral orbits have four or eight panes, so at most two colors can tie (three equal counts cannot sum to four/eight). Thus at most 2^9 = 512 distinct minimum repairs, attained by the Half and half preset.

Four original preset windows:
- Whole window: no changes; exactly one solution.
- Two chips: two changes; exactly one solution.
- Split panes: two changes; two different repairs.
- Half and half: 24 changes; 512 different repairs. Every noncentral orbit has an equal amber/teal split.

Independent Python oracle groups by sorted absolute coordinate offsets, builds all 59,049 symmetric windows with two bitplanes for the three colors, and checks all possible symmetric outputs for each of 36 source boards (2,125,764 comparisons). The JS orbit-majority model reconstructs all 709 minimum repairs across those fixtures and compares exact candidate sets, not merely counts.

Open repair.html. Compare originals to numbered minimum repairs, scrub with native range or Previous/Next, and see which panes change and per-orbit reasons. For a custom source window use seven rows of seven C (clear), A (amber), or T (teal) letters; only a valid explicit Compare replaces the current analysis. The gallery never modifies the first bench's unsaved state. No sound, network, score, storage or external dependencies.

Reproduce:
```sh
python repair-oracle.py > repair-oracle.json
node test-repair.js
python build-repair.py
node test-repair-ui.js
```
Generated repair-oracle.json omitted from publication; presets.json is a reproducible public fixture. Live desktop Chrome remains pending.
