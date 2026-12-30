from pathlib import Path
from base64 import b64encode
import json,re
d=Path(__file__).parent
read=lambda n:(d/n).read_text()
def enc(o):return json.dumps(o,ensure_ascii=True,separators=(',',':')).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')
story=json.loads(read('story.json'))
art={r['id']:{'src':'data:image/png;base64,'+b64encode((d/'art'/r['file']).read_bytes()).decode(),'alt':r['alt']} for r in json.loads(read('art/rooms.json'))}
assert set(art)=={r['id'] for r in story['rooms']+[story['final']]}
blocks={'MODEL':read('model.js'),'STORY':'globalThis.MUSEUM_STORY='+enc(story)+';','ART':'globalThis.MUSEUM_ART='+enc(art)+';','UI':read('ui.js')}
t=read('template.html')
assert all(t.count('/* @'+k+'@ */')==1 for k in blocks)
out=re.sub(r'/\* @(MODEL|STORY|ART|UI)@ \*/',lambda m:blocks[m.group(1)],t)
(d/'index.html').write_text(out)
