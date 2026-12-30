from pathlib import Path
import json,base64
p=Path(__file__).parent
d=json.loads((p/'cels.json').read_text())
for i,c in enumerate(d['cels']):
 c['src']="data:image/png;base64,"+base64.b64encode((p/f'cel-{i:02}.png').read_bytes()).decode()
s=(p/'template.html').read_text().replace('/*DATA*/',json.dumps(d,separators=(',',':'))).replace('/*MODEL*/',(p/'timeline.js').read_text())
(p/'watch.html').write_text(s)
