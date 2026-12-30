# Pond Pocket Pals • The little shelf

A single starting page for the four Pond Pocket Pals creations. Download and extract `pond-pocket-pals.zip` into one directory, then open `pocket-pals-shelf/index.html`. The four companion directories should remain siblings of the shelf folder. In the repository the same relative links resolve to those companions.

1. Meet the four pals and recolour their layered original pixel art.
2. Play three terrain-and-clue logic postcards.
3. Design a garden and generate minimum clues for a postcard of your own.
4. Listen to the original 16-second composition and inspect its MIDI or native score.

The ZIP contains all 76 original companion files plus the launcher, START-HERE.md and a SHA-256 manifest. It includes the eight layered GPT Paint files, the original editable GPT Studio score, lossless WAV, MP3 and MIDI. The four existing primary HTML pages remain byte-identical to their staged versions. The four sprite images in the shelf are exact PNGs from the guide. No network activity or autoplay.

To reproduce, keep the four original *-prepared directories alongside this folder, run `python build.py` and `python test.py`. The tests verify deterministic rebuilds, safe archive paths, CRC, every manifest and source hash, four destination links, all directly declared external/local/embedded resource references, all four shelf images, and the original exact embedded MP3. This is package validation, not a live Chrome, mobile or audio listening test. Browser testing is still pending.
