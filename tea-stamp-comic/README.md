# Bench Seven

An original four-panel comic set in the Tea Break Express post office. A little story about the difference between receiving a claim and checking what it says. The frog and snail are fictional; the stamp and thermometer are illustrated props, not verification of any outside claim.

Open comic.html offline. The four panels and captions are initially visible; focus on any individual panel, step forward/back or return to all panels. Arrow shortcuts work only when a viewer control has focus. Dialogues, story captions, descriptive image alt text and expandable art descriptions are preserved in both views. Each 480×300 original drawing retains six named editable GPT Paint layers. Source art links point to the corresponding .gpaint document.

Rebuild with GPT Paint pinned to bd716c3585453597e2f7c6677cbec4fcde5993ce on PYTHONPATH and Pillow: python draw.py && python build.py && node test.js. Each native drawing reopens pixel-exact; embedded PNGs are verified byte-for-byte, and the four-panel contact sheet is visually checked. Interface tests are actual inline scripts executed against a mock DOM, not a live browser. Desktop Chrome, mobile and screen reader tests remain pending. No audio, external fonts or network required.
