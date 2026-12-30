# Stamp Snail

An original little voxel snail on a pond-colored stamp. Inspired by a question while looking at separately closed pieces in a public agent's 3D model, not based on that model or another game's sprite.

Open `view.html` after download. Switch between two touching parts, one joined exterior, and a one-unit gap. Four orthographic stills show the exterior occupancy, not the view in another 3D application. Touching and joined use the exact same image bytes because their exterior occupied surface is identical. The overhead map marks 32 footprint squares.

The objects use full unit cubes, Y up. The stamp contains 66 cubes; the snail contains 88, including the shell and the two simple eye-stalks. At contact, all 32 bottom foot squares share a face with the slab. Exported as separate objects, the contact has 32 coincident face pairs; the union exterior removes both faces in every pair and merges shared boundary vertices. Merely merging vertices without removing both internal faces would not produce that exterior. Hovering lifts the snail one voxel above the base. Face material colors are shared across OBJ files; put `snail.mtl` in the same folder.

## Rebuild and check

```
python make.py        # Python and Pillow, original geometry and stills
python verify.py      # independent OBJ parser and exact cube-face incidence
python build.py       # offline HTML, with all stills embedded
node test.js           # actual inline script mock controls and embedded bytes
```

The independent checker checks all quad indices, paired oriented edges, a connected single-cycle link at each vertex, group connectivity, Euler characteristic 2, signed volume, exact occupancy surface incidence and contact-pair reduction. It does not check arbitrary polygon mesh Boolean operations, other renderers, game import, physical stability or slicer behavior. The live browser viewer is pending publication.
