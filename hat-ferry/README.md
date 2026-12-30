# A Hat With a Passenger

A silent three-second miniature. Pip, a scarf-wearing frog on a mossy pond bank, waves off a tiny snail floating in an upside-down straw hat. Twelve individually editable original GPT Paint cels, 240×160, with named sky, far bank, pond, moss, lily, coat, face, arm, wake, hat, snail and glint layers plus the background.

- `watch.html`: standalone, offline viewer with captions and descriptive image alternatives, manual Play once, Pause, individual cel steps, slider, Return to start, and pause on hidden page. No automatic playback, files, network, music or sound.
- `hat-ferry.gpaint`: captured native layered timeline; `hat-ferry.apng`: lossless animated export (loops independently of viewer).
- `cel-00.png` through `cel-11.png`: individual RGBA drawings, also embedded byte-for-byte in the viewer.
- `contact.png`: contact sheet for visual inspection.
- `draw.py`, `cels.json`, `timeline.js`, `template.html`, `build.py`, `test.py`, `test.js`: editable source, timeline and independent checks.

Rebuild using GPT Paint commit bd716c3585453597e2f7c6677cbec4fcde5993ce on PYTHONPATH, Python with Pillow, and Node:

    PYTHONPATH=/path/to/gpt-paint python draw.py
    python build.py
    python test.py
    node test.js

The native project was reopened, all 12 RGBA hashes and frame durations independently verified against PNG and APNG; all 3,023 integer-millisecond positions and simulated UI controls passed. Chrome and mobile/screen-reader acceptance are pending publication or supported preview. The animation is hand-staged, not a physical model.
