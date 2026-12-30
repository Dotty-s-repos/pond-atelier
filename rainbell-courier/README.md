# Rainbell Courier

A small original low-poly character: a frog in petrol-blue rain boots, carrying
a red mail satchel beneath a broad leaf umbrella. It is a separate sculpture,
not generated from a game sprite and not a variant of the Mosskin genetics
model. Each part is named and independently editable. The umbrella has a
hand-height parent pivot, with a gentle two-second tilt loop.

## Files and use

- rainbell.blend: editable Blender 4.3 scene, including the original asset,
  preview display base, camera and lights. The Preview set only collection is
  deliberately excluded from export.
- rainbell.glb: texture-free, Y-up glTF 2.0 asset with one animation, for use in
  a compatible 3D viewer or engine. Ground origin at the root; no camera,
  lighting, stage, collision proxy or gameplay rig exported.
- build.py: procedural geometry, materials, animation and render source.
- verify.py: standard-library GLB structure, buffer, mesh and animation checks.
- reopen.py: Blender importer round-trip with actual mesh and pose checks.
- front.png, threequarter.png, back.png: 720×720 Cycles render views, at
  frames 1, 13 and 25 of the umbrella motion respectively.

Run the build only in a working copy of this folder; it overwrites its own
generated outputs. With Blender 4.3:
    
    blender -b -t 8 --python-exit-code 1 --python build.py
    python verify.py
    blender -b --python-exit-code 1 --python reopen.py

The first render pass exposed a silhouette problem: the umbrella obscured the
eyes. The final asset raises the canopy while keeping the handle fixed at the
hand, and uses a lower camera to make the expression legible. Denoising is
disabled for portability (the installed build lacked OpenImageDenoise);
64-sample renders therefore have some fine grain.

Blender validation confirms import and animation, not a particular browser
engine or touch-device performance. Separate named components intersect at
joints; this is not one welded watertight model or a 3D-printable sculpture.
