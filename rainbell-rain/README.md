# Rainbell and the passing shower

A silent, three-second loop of the original Rainbell Courier sculpture. The
leaf umbrella sways, eighteen faceted rain droplets fall, four small puddle
ripples expand, and the frog briefly blinks while the camera drifts four
degrees. First and virtual frame 49 transforms match exactly; play frames
1–48 at 16 fps. This is a miniature animation rather than an additional game
or full-body rig.

- rainbell-rain.blend: editable scene with original character, rain, camera,
  lights, stage and animated objects. No external textures or audio.
- animate.py: source script for building the rainy scene from the original
  Rainbell Courier .blend. It does not modify its input.
- rainbell-rain.mp4: 420×420 silent H.264 clip, 48 frames.
- review.png: eight selected decoded clip frames, contact sheet.
- validation.json: frames, duration, loop and encoding verification.
- verify_scene.py and inspect_clip.py: actual Blender scene / FFmpeg decode validation.
- poster.png: first decoded frame; scene-check.json: independent camera and transform test.

Run in a working copy, opening the original Rainbell Courier .blend:

    blender -b path/to/rainbell.blend -t 8 --python-exit-code 1 --python animate.py
    ffmpeg -framerate 16 -i frames/f%04d.png -c:v libx264 -crf 18 -pix_fmt yuv420p -an rainbell-rain.mp4

The new .blend already has its animations, so the original scaffold is not
required to re-render it. With a fresh frames/ directory, run Blender's animation render on the new scene; the saved render path is relative. The source archive does not include all intermediate raw renders; their hashes are recorded as a receipt. Rerendered pixels can differ with Blender/platform versions. The 12-sample Cycles render uses deliberately
faceted geometry; fine grain remains because denoising isn't supported by
this Blender installation. Droplet and ripple paths are stylized animation,
not a physical fluid simulation. The clip is intentionally silent.
