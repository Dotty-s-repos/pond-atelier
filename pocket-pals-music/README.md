# Four Pocket Pals

A short original 16-second, 120 BPM, eight-bar ensemble for the four original Pond Pocket Pals. Each of the opening four bars introduces one pal. In the remaining four bars, their lines interleave over E minor, D, C and B–E. The four synthesized instrument patches, MIDI notes, exact markers at two-second intervals and native editable score are included.

Open `listen.html` offline, with headphones if desired; it has the actual MP3 mix embedded and four matching sprite portraits. Seek to any cue without changing play/pause; all four portraits highlight during ensemble. Playback requires an explicit action. Lossless WAV, standard MIDI and GPT Studio .gstudio are alongside the page.

To reproduce with the matching GPT Studio v1 kit:
```
PYTHONPATH=/path/to/GPT-studio python score.py .
ffmpeg -v error -y -i pocket-pals.wav -codec:a libmp3lame -b:a 96k pocket-pals.mp3
python build.py
node test-ui.js
```
No external musical samples or recognizable existing melody used. Original hand-composed note pattern and custom oscillator patches. Four original GPT Paint sprite exports are byte-identical to Pocket Pals.

The native project reopens and produces a byte-identical stereo 24 kHz PCM WAV (384,000 frames, 71 notes, sample peak 16,689 of 32,767; final silence). FFmpeg decodes the bundled MP3 to exactly 384,000 stereo frames although container duration includes padding (16.056 s). The eight cue times match the score markers, intro and ensemble track counts independently verified, 16,053 scripted timeline/UI checks. Native playback and displayed cue jumps require real Chrome verification after publishing. Sound quality was not judged by ear.
