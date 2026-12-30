import json
from pathlib import Path
p=Path(__file__).parent
chap=json.loads((p/'chapters.json').read_text())
art=[(p/(c['kind']+'.svg')).read_text() for c in chap]
s=(p/'template.html').read_text()
for tag,value in [('MODEL',(p/'model.js').read_text()),('DATA',json.dumps(chap,ensure_ascii=False)),('ART',json.dumps(art,ensure_ascii=False)),('UI',(p/'ui.js').read_text())]:s=s.replace('/*'+tag+'*/',value)
(p/'read.html').write_text(s)
