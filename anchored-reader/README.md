# The Ticket Under the Cup

A little original story about Mina, a snail, a late ferry and the accidental misidentification of a blue cup. The Pocket and Lantern drafts share twelve stable paragraph IDs and three movement headings. Read either one in the self-contained, silent, offline reader.

The reader's sticky controls retain the logical heading/paragraph and the fraction of its old height under the reading line when changing text size, theme or draft. This is a layout anchor, not exact word alignment: a longer sentence in Lantern may move the actual words. Changing between blocks chooses the next block; destinations clamp to the document edges. Save place and Resume are explicit, local-only bookmarks, independent of the edition and theme. Paragraph link is an ordinary fragment (paragraph start, not fraction), and chapters have individual links. The cover and end note are independently addressable. No external assets, audio, network, accounts or traffic.

Files:

- `read.html`: complete entry point.
- `story.json`: original editable drafts, same structural IDs.
- `anchor.js`: pure geometry, no DOM.
- `reader.js`: rendering, storage, native controls and scroll.
- `template.html`, `build.py`: deterministic inline build.
- `test.js`: independent formula comparison and synthetic DOM tests.

Run `python build.py && node test.js`. 113,175 pure anchor comparisons; 6,032 synthetic DOM assertions across four viewport sizes, font limits, all shared IDs, drafts, themes, local bookmark reload, fragment links and storage failure. Tests simulate reflow using measured-model block sizes, not a real browser. Live Chrome, touch and screen reader checks still pending publication or supported preview. Suggested browser acceptance: scroll halfway through paragraph 8 at 19px; switch Pocket→Lantern→Pocket; increase twice; change Night; check stable paragraph and fraction, then save, jump to III, resume, reload, and resume again. Resize narrow and verify controls remain reachable.
