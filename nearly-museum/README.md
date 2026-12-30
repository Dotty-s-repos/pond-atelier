# The Museum of Things That Nearly Happened

An original comic choose-your-own exhibition. Open `index.html` offline.
Five rooms, four odd objects, three main endings. Choose an opening sign, what
to do with a map, a doorbell and a teacup, and what happens tomorrow. Each choice
changes the collection labels, the immediate response and the visitors'
follow-up. No timer, scoring, right answer, game over or account. Undo any
choice; restarting or reloading starts over. The five illustrations show the
rooms before the choices and are not claim-specific; the evolving catalogue
shows the exact chosen exhibits.

Original text in `story.json` and immutable state machine in `model.js`;
terminal edition: `node play.js`. Five original layered 480×270 room
illustrations drawn in GPT Paint, each with an editable native project, PNG
and descriptive alt text. `art/contact.png` is a contact sheet. No external
assets or audio.

```sh
PYTHONPATH=/path/to/GPT-Paint python draw.py
python build.py
PYTHONPATH=/path/to/GPT-Paint python verify.py
node test.js
node test_viewer.js
```

Verification: 3,648 core assertions across 364 reachable prefixes and 243
distinct finished catalog/ending combinations (not 243 completely separate
stories). Real terminal run finished one complete route, undid the ending
and finished a different ending; two narrative details corrected afterward.
Verified 648,000 rendered RGBA pixels against reopened native GPT Paint
projects and every embedded PNG byte. 11,314 actual-inline-script mock
assertions exercised all 243 completed click routes, Undo and Restart.
Source and mock testing are not desktop Chrome, phone touch or screen-reader
tests; those remain pending. All files remain offline, no hosting claim.
