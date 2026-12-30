# Read The Unsent Postcard

Open `read.html` locally in a browser. The whole story and all three PNGs are embedded; the single file needs no server or assets, makes no network requests, and has no sounds or timers. Both replies are valid endings. Return to the counter to choose again.

The picture keeps the same dimensions throughout, so only the original inner postcard image changes. On narrow screens the illustration sits above the text. Choices and Return are native buttons; the scene heading receives focus on a deliberate scene change, not on initial load. Each image has a specific alternative description.

Rebuild with `python build_reader.py` from the included template, UI source, original art and story. Two consecutive builds are byte-identical. `node reader-check.cjs` executes the exact embedded script in a mock DOM, covering 572 state, text, source, focus, and re-entry assertions across both endings and repeated choices. `python verify_reader.py` independently extracts the embedded story and all three PNGs, matching original bytes and checking initial alt, dimensions, unique IDs, and absence of remote resource attributes.

The original eleven files from the illustrated story are unchanged. Desktop Chrome/phone/screen-reader acceptance still pending; mock DOM and static responsive CSS are not a live rendering or device test.
