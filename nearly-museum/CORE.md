# The Museum of Things That Nearly Happened

Original short comic interactive fiction. Play in a terminal with Node.js:

```sh
node play.js
node test.js
```

Five rooms, four absurdly ordinary objects to curate, three possible main
endings and choice-specific visitor reactions. There is no "perfect"
collection, no timed pressure, leaderboard, monetization, or wrong answer.
Your input changes the displayed objects, plaques, conversations and eventual
gallery. Undo lets you choose differently, Restart makes a new collection,
Quit exits. In the terminal, choose a listed number, U, R or Q.

All writing is in `story.json`; the small state model is separate and
immutable. 364 reachable prefixes, 243 distinct completed catalog/ending
combinations and 3,648 assertions across all transitions, undo, and invalid
input. This does not claim 243 completely separate stories; the five scenes
are shared and choices produce different exhibits and callbacks.

Real terminal playtest: one five-choice route plus undo/reselect of final
choice and exit status 0. Fixed two small narrative continuity details
after that readthrough (visitor name introduction, sign instead of arrow).
Next: offline illustrated browser edition; the terminal game is already
playable. No external art, music or other assets.
