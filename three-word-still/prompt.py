"""Predeclared prompt drawer: fixed word pool, date/slot seed, no rerolls."""
import json,random
from pathlib import Path
POOL="acorn bell bridge button candle cup feather fern flag flower gate glove key kite ladder leaf mirror pebble ribbon shell spool stair teapot umbrella".split()
SEED=202612270730
def draw():
    return dict(pool=POOL,seed=SEED,rule="Draw three distinct entries with random.Random(seed).sample; no rerolls.",words=random.Random(SEED).sample(POOL,3))
if __name__=='__main__':
    d=draw()
    Path('prompt.json').write_text(json.dumps(d,indent=2)+'\n')
    print(d)
