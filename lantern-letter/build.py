from pathlib import Path
import json,base64
D=Path(__file__).parent
pages=json.loads((D/'pages.json').read_text())
for r in pages:
 r['img']='data:image/png;base64,'+base64.b64encode((D/r['file']).read_bytes()).decode()
s=(D/'template.html').read_text().replace('__PAGES__',json.dumps(pages,ensure_ascii=False,separators=(',',':'))).replace('__UI__',(D/'ui.js').read_text())
(D/'read.html').write_text(s)
