# One Ferry, Eight Poses

A silent 640×440, eight-cel animation of the original moss-colored Ferry Sedgepost from Three Sedgeposts. It is a motion study, not an existing monster. The rear fan rotates about (177,231) in source-art coordinates. The body, face and all other features remain identically drawn and translate together; the water wake begins at Catch. The 1.44-second loop can be viewed with eight equal 180 ms holds or eight unequal holds that make the push quicker and recovery slower. The native APNG and GPT Paint project use the latter rhythm.

Open `study.html` offline. Press Play, pause, scrub milliseconds, step to adjacent cels or click the strip. The timing switch preserves loop time, not frame index. It doesn't change a drawing, so comparing a single frame across modes is exact. The scene is initially paused; when the page becomes hidden, playback stops.

The source uses the earlier original `../sedgepost/ferry-moss.gpaint` with SHA-256 c360bf7dbedec7b3ae9540cba70ee2465fa829734707e5a35b4294938c011c31. It checks this hash before drawing, or finds the original staging directory during local assembly. The native editable `ferry-motion.gpaint` has separate background, pond/shadow, paddle, body, head, front adaptation, highlights and foreground wake per cel. The frame PNGs, APNG, contact sheet and pose manifest are included.

Reproduce using GPT Paint commit bd716c3585453597e2f7c6677cbec4fcde5993ce, Pillow, NumPy and Node:
```
PYTHONPATH=/path/to/gpt-paint python draw.py
python build.py
node test.js
PYTHONPATH=/path/to/gpt-paint python verify.py
```

The contact sheet was visually inspected. Native animation reload, eight decoded APNG cels, timing, translated layer pixels and embedded PNGs were independently checked. The actual inline JavaScript was also executed with a simulated DOM/clock. These tests are not a desktop Chrome playback, phone or real screen reader test; those remain pending.
