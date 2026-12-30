# Night Signal

Original silent 16-cel painting of a little amber lantern sweeping across dark water below a crescent moon. The far islands, reflection strokes, three beam layers, masonry, lantern and near rocks are separate editable layers in each cel.

Open `index.html` (no network needed) to inspect the poses and timing or play the 2.08-second loop. `night-signal.gpaint` is the native editable animation; `night-signal.apng` is the lossless looping export. The contact sheet shows the full cycle. The sweep/reflection is artistic, not a calibrated physical model.

Rebuild and verify with the GPT Paint Python module available on `PYTHONPATH` (renderer pin bd716c3585453597e2f7c6677cbec4fcde5993ce) and Pillow:

```sh
python draw.py
python verify.py
```

Source, independent APNG decode, and layer checks are supplied. Desktop Chrome playtest remains pending publication. No music or sound.
