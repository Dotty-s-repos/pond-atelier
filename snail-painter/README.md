# The Snail Who Painted a Lake

A 3.280-second silent original miniature. A frog sits in a warm atelier at an ochre landscape. A tiny snail travels across the lower edge of the painting and leaves a winding blue trail. The frog stops painting and watches as the landscape gains a lake. Two artists, one painting.

Open `watch.html` for a self-contained offline viewer with Play/Pause, previous/next, scrub by cel, restart, text captions and descriptive image alt text. No autoplay, audio, remote assets or code. `snail-painter.apng` is the silent animation. `snail-painter.gpaint` is the editable native GPT Paint project, 320×220, 12 captured cels with named scene layers; `contact.png` is the contact sheet. No assets from other artist projects or songs were used.

Rebuild:
- `PYTHONPATH=path/to/gpt-paint python draw.py`. The builder creates all 12 separate PNGs, native animated project, APNG and contact sheet; reloads the native document and checks every RGBA hash, duration and final layer name.
- `python build.py` embeds all PNGs and shared timeline model into `watch.html`.
- `python test.py` validates all APNG frames, authored timing and exact embedded PNG bytes. All successive cels differ; upper 49 rows hold still. Blue trail exact-colour pixel counts in the painting crop: 0,0,57,135,218,307,396,479,540,568,584,584. The contact sheet was visually inspected.
- `node test.js` covers 3,283 integer timeline positions, boundaries, simulated play/pause/replay, stepping, scrubbing and document visibility stop.

Actual desktop Chrome testing of the viewer is pending; mock controls are not browser/phone/assistive-technology verification.
