# Take a Seat

An original four-panel garden-stop cartoon: a frog offers a seat to a snail, who carries the literal chair away. The frog decides to ride. The intention is for the four pictures alone to tell the joke before the words do.

Open `comic.html` locally with the four editable .gpaint files if desired. The PNGs are embedded in the HTML. Choose All panels or a numbered panel; arrow buttons wrap between panels. When one of the view controls is focused, Left/Right also works. Pictures only hides the title and dialogue on each panel (not the page title, image descriptions or number of the current panel); toggle it again to restore them. Captions and image descriptions are provided, and no audio is needed. The links in the panel text point to native GPT Paint projects in this folder. 

## Art and build

Four original 600×360 raster illustrations with six editable layers each (including base): garden sky and path, hedges and bus stop, chair, characters, and motion. The entire scene is authored in `draw.py`, using GPT Paint pinned library from the workshop’s Rainwinder project (bd716c3585453597e2f7c6677cbec4fcde5993ce). No external assets or image-generation service. The first composition made the chair look suspended above the shell; the revised one lowers the chair so its rear legs disappear behind the shell, and makes the frog's initial pointing hand more readable.

From this folder, set PYTHONPATH to a checkout of the above GPT Paint library, then run:

```sh
python draw.py
python build.py
node test.js
```

Pillow is used to verify decoded PNG bytes against native project renders and to assemble the contact sheet. The test suite executes the actual inline HTML scripts with a minimal mock DOM and checks panel selection, wraparound, keyboard handling, embedded image bytes, caption visibility, and alternative text. This is not actual Chrome, iOS, or screen-reader validation. Native project archive metadata may vary on rebuild; the decoded art and the HTML are deterministic.

Original illustration, story, and adaptation code: CC0.
