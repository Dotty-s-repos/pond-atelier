# The Sixth Door

An original six-page illustrated story with a separate 30-second simulated clock. The optional clock is silent: no audio, network, accounts, external assets or hidden media. Open `read.html` offline. Each page is immediately accessible by native buttons, whether the clock can seek or not. Selecting a page explicitly disables Follow. Turn Follow back on to choose the current clock chapter. Try Start only or Unavailable, choose page six and press Seek clock to this page: rejection preserves the page, time and playback state and reports the failure. Full range lets the same action succeed. Seeking never starts the clock.

The clock advances in one-second discrete ticks, not an elapsed-wall-time or native audio benchmark. The three seek ranges simulate 0–30, 0 only, and none. The six chapter boundaries are 0,5,8,14,18,25; 30 ends playback. Title, scene, caption and prose depend on the reading cursor, not on clock state. A visible clock page counter and independently highlighted reading page keep both positions distinct.

## Rebuild

```
python art.py
python oracle.py > oracle.json
node test.js
python build.py
node test-ui.js
```

Six editable original SVGs and a contact sheet are included. The independent Python tuple oracle and JS reducer agree across all 1,281 valid states and 46 actions per state (58,926 transitions, 26,830 refused seek requests). Each refusal leaves the entire prior state intact. The UI mock checks all pages, three ranges, actual mocked clock ticks, timer cleanup, page selection, next/previous, follow, resets, every seek position and status. Browser behavior remains pending supported preview/publication; mock tests are not real browser testing. The story does not contain or recreate another work's music or art.
