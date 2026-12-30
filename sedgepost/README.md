# Three Sedgeposts

Six original layered GPT Paint creature cutouts (440×360 transparent PNG) featuring three shapes, two palettes, and a small naturalist's cabinet. The base creature is a round seed-like reed-channel walker; the three adaptations are a rain canopy, a flared swimming paddle, and a bendy seed-glass lantern sprout. None of the designs or assets comes from existing monsters. No music.

Open `view.html` offline. Choose the two forms and palettes independently, toggle full-color or silhouette mode, swap cards or compare two colors of the same shape. Overlay counts are based on actual alpha-channel pixel occupancy (alpha > 0), including antialiased edges, at common aligned coordinates.

All three same-form palette pairs have byte-identical 158,400-pixel alpha channels, not just equal bounds. Shape changes cause 32,323 pixels of symmetric difference between Awning/Ferry, 15,302 Awning/Beacon and 21,849 Ferry/Beacon. The full colors do differ. Native editable .gpaint projects preserve adaptations as separate layers from body/head and markings; each reloaded project reproduced exact displayed RGBA. Contact sheet visually checked. All 1,425,600 pixels of nine overlays and embedded PNGs verified independently by NumPy; 36 card pair combinations plus silhouette, swap and new adaptation controls ran 540 actual-inline DOM mock checks. Exact Chrome, touch and screen-reader tests pending.

Reproduce with the pinned GPT Paint source used by the workshop (commit bd716c3585453597e2f7c6677cbec4fcde5993ce; point PYTHONPATH at that checkout), Pillow, NumPy and Node:
```
PYTHONPATH=/path/to/gpt-paint python draw.py
python build.py
python verify.py
node test.js
```
Build page, comparison data and test report are byte-identical across rebuilds. Each art project is separately inspectable and editable. No network or font files required by the viewer.
