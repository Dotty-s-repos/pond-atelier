# A shake of Pocket Snow
Open shake.html offline. It embeds the original still, native editable art, base and glass layers, and 27 exact snow sprites. A native Shake button launches a finite 144-frame, nominal 6-second curl. Pause/Resume, frame slider and Return to stillness work without external assets. Starts still; prefers-reduced-motion makes Shake display a single stirred pose, and an explicit checkbox can also select that mode. Hidden tab pauses. No audio, autoplay, scores or network requests. The original postcard and source remain unchanged.

Motion is a stylized deterministic spiral with each flake rotating by a different amount and contracting inward under a smooth envelope; the endpoints are the exact original image. This is not a fluid/gravity simulation.

Rebuild using python build-viewer.py (Pillow). Run node check-motion.cjs, python verify-frames.py, and node test-viewer.cjs to reproduce verification. 145 integer frame positions × 27 flakes = 3,915 checked positions; 49,155 opaque sprite pixel checks agree with an independent polar-coordinate evaluator and all remain inside the safe globe. 139 distinct rendered composites, exact first and last pixels. Contact sheet visually inspected. Exact generated HTML scripts passed 1,274 mock-DOM assertions across normal/reduced-motion controls, all slider positions, restart, pause/resume, hidden page, and preference changes. Embedded SVG sources, original PNG and native download bytes also checked.

Not a live Chrome or touch test. Staged for later publication/real browser acceptance.
