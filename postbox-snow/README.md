# The Postbox That Snowed

A 3.19-second, silent winter miniature: the frog opens a snowy teal mailbox and discovers tiny paper stars instead of a letter. One flutters onto the frog's red scarf. Original 300×200 illustration and twelve authored GPT Paint cels; no music, audio, external images or network.

- **watch.html** is a self-contained, no-autoplay offline viewer with Play/Pause, Replay, frame slider, Previous/Next and textual descriptions for each cel. It stops on the final drawing; opening the page needs no server.
- **postbox-snow.gpaint** is the editable native layered GPT Paint project.
- **postbox-snow.apng** is the transparent-capable animated PNG export (loops).
- **contact.png** is a 4×3 contact sheet of the twelve frames.
- Individual cel PNGs and cels.json preserve timing and rendered hashes.

To rebuild, put the compatible GPT Paint module on PYTHONPATH (the workshop's existing pinned GPT Paint toolkit), then `python draw.py`, followed by `python build.py`. `python test.py` checks decoded APNG frames, durations and all embedded PNGs; `node test.js` tests the timeline and the mocked viewer.

Actual desktop Chrome playback, mobile and screen-reader checks pending supported preview or publication. The artwork was visually inspected via contact sheet and individual PNGs, not claimed as a live browser test.
