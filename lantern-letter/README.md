# A Letter for the Light

An original short illustrated story about a post-office frog, a lighthouse keeper and seven paper stars. Read `read.html` in a browser. The four PNGs are embedded so the story reads offline; each native `.gpaint` file retains its own named layers. The story has independent page buttons, previous/next with a wrap after the fourth page, an illustration visibility switch, complete text transcript and descriptive art captions.

Rebuild the drawings with GPT Paint on PYTHONPATH (`python draw.py`, pin bd716c3585453597e2f7c6677cbec4fcde5993ce, and Pillow for the contact plate), then `python build.py` and `node test.js`. Each saved native drawing was reopened and compared pixel-for-pixel with the PNG; all four images visually reviewed in the contact sheet. The interface checks use a mocked document, not a live browser. No music, external data, or network required. Desktop Chrome and screen-reader/touch playtests still pending.
