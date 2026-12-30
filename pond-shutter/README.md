# The Pond Shutter

An original 32×24 four-frame frog animation encodes all four pictures into one
striped image. A moving barrier reveals one lane per pixel. Open `index.html`
in a browser: no network, dependencies or sign-in. Step, slide or play the
shutter, toggle the unmasked composite, compare the reconstructed image, or
download either SVG. Playback starts only on request and stops when you
interact with the controls or hide the tab.

The mechanical principle is simple: for N pictures, split each logical pixel
into N physical columns. At position k, a mask leaves columns congruent to k
mod N visible. The clean preview expands the revealed lane back to full width.
The stripes are physically represented in the exported SVG; the clean preview
is pedagogical, not a claim about printing accuracy or viewing angles.

## Rebuild and verify

- `python draw.py`: rebuild the original pixel artwork, using Python standard library only.
- `node build.js`: generate the interleaved and recovered proof SVGs.
- `node build_viewer.js`: regenerate the self-contained viewer.
- `node test.js`: verify the 2–6-frame codec and rejection cases.
- `python check_proofs.py`: independently inspect every physical SVG pixel
  and create the pose contact sheet (Pillow).
- `node test_viewer.js`: execute the exact inline browser script against a
  mock document, including playback, downloads and all shutter controls.

The 4 poses are original; palette and rows editable in `art/frog.json`, and
`draw.py` builds the source image. The codec supports 2–6 frames up to 64×64,
while this particular UI deliberately shows four lanes. All software tests and
rendered-pixel checks are local; actual desktop Chrome and mobile tests pending.

No external assets or audio.
