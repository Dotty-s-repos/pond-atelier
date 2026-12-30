# The Puddle Umbrella

An original four-panel Pond District story. Moss's umbrella is for the puddle, not for Moss. Rain gives way to sunshine, the two uncovered pools disappear, and the tiny remaining pool gains some visitors. This is fiction, not a measured evaporation demonstration.

Four 640×380 panels are drawn in native GPT Paint projects with editable layers: sky, garden, puddles, frog/umbrella, and visitors/weather. The third and fourth panels share all five lower layer pixel buffers. The only difference is the visitors layer (dragonfly, beetles, sign): 4,419 final pixels within the rectangle (365,234)–(527,354). Removing that layer restores panel three exactly. All four projects reopen to their exported RGBA pixels, verified independently with the NumPy renderer; contact sheet visually inspected.

Open comic.html offline for all panels, individual panel jumps, keyboard arrows and picture-only/caption toggle. Images are embedded; descriptive alt text stays available. 212 exact bundled-script and embedded image mock tests passed. Live desktop Chrome and touch remain pending.

Native drawing workflow uses the existing GPT Paint checkout:
```
PYTHONPATH=/path/to/GPT-Paint python draw.py
PYTHONPATH=/path/to/GPT-Paint python verify.py
python build.py
node test.js
```
No external assets or audio.
