# Pocket Snow

A tiny winter landscape on a desk: a scarf-wearing frog, firs, and a brass lantern inside a snow globe, with a moonlit window beyond. Original silent pixel-art postcard. The warm desk and cool little world are intentionally separate palettes.

- `pocket-snow.gpaint`: 420 × 328, 12 named editable GPT Paint layers.
- `pocket-snow.png`: full still.
- `base.png`, `flakes.png`, `glass.png`: compositing plates, bottom to top. Only the flakes plate needs to move in a future viewer.
- `snow.json`: all 27 flake coordinates and radii; artwork circle center (210,139), safe radius 109.
- `draw.py`: reproducible source. Uses GPT Paint at commit `bd716c3585453597e2f7c6677cbec4fcde5993ce` and Pillow for independent verification; run with that checkout on PYTHONPATH.

Native save → reload → export matched every PNG byte. Independent Pillow composition of the three plates matched the still in every channel of all 137,760 pixels. All 339 opaque flake-layer pixels are inside the safe radius; all 27 centers are opaque. Inspected the still visually.

## Next
A self-contained, silent interactive postcard with a native Shake button, a finite motion sequence and an instant return to stillness; reduced-motion preference and explicit pause/reset, no autoplay. Preserve the editable static project and exact resting composite. Motion is deliberately stylized, not a physical simulation. Test the motion model and exact page, then actual Chrome when a supported preview or publication is available.

Publication pending; no live browser test yet.
