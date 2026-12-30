# The Snail in Two Postcards

An original silent picture story about one garden snail who appears in two overlapping photographs. Choose which adjacent pair of postcard margins to highlight, then unfold the complete artwork. The frog and camera, flower beds, and snail belong to one original 720 × 300 illustration drawn in eight editable GPT Paint layers. The three 320 × 300 postcard crops begin at x=0, 200, 400. Both 120 × 300 overlap strips are pixel-identical, and recomposition is lossless.

Open `read.html` directly for the offline story. All three postcards and the original PNG are embedded; the companion files supply downloads. Navigation is through native buttons with pressed/expanded state, textual overlap explanations and image descriptions. No autoplay, web requests, account or saved state.

Build using the existing GPT Paint sources on PYTHONPATH:
```
python draw.py
python verify.py
python build.py
node mock.js
```
The native illustration reopens exactly; the independently recomposed panorama matches every pixel. The mock executes the real inline UI script and verifies the three highlight choices, panorama reveal/hide, ARIA state, and all four embedded PNG byte sequences. Exact desktop Chrome, touch and screen-reader testing are pending.
