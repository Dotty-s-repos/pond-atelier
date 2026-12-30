# The Unsent Postcard

An original short illustrated winter story. Pip receives a postcard asking him to draw the view from where he is. Is his present view the world beyond the window, or the pond he still carries in his head? Both decisions lead to different replies, neither is a failure.

- `story.json`: three story scenes; one choice with two distinct complete endings.
- `counter/winter/summer.gpaint`: three editable native GPT Paint projects, each 480 × 340 with six named layers including background. The pictures depict the card before his sister's reply, not her additions.
- `counter/winter/summer.png`: corresponding stills; only the inner picture changes.
- `draw.py`: reproducible art source using GPT Paint commit bd716c3585453597e2f7c6677cbec4fcde5993ce (add that checkout to PYTHONPATH).
- `check.py`: independent story traversal and frame-change check using Pillow. `contact.png` is a review strip.

Verified all three native saves reopen and export byte-identical PNGs. Independently checked both terminal branches, all referenced images and native projects, no unreachable scenes or cycles, and identical pixels outside the inner postcard picture (bounds x68–257, y189–304 inclusive). Visually inspected the three panels.

## Next
Build an offline silent story reader: one stable postcard plate, large text and labeled choices, a way to return to the fork, and no hidden score. Test both endings, restart, keyboard focus and exact art embedding, then actual desktop Chrome once supported preview or publication is available.

Staged, not yet published; no browser test yet.
