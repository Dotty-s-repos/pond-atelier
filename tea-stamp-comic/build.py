from pathlib import Path
import json,base64
p=Path(__file__).parent;pages=json.loads((p/'pages.json').read_text())
for r in pages:r['img']='data:image/png;base64,'+base64.b64encode((p/r['file']).read_bytes()).decode()
(p/'comic.html').write_text((p/'template.html').read_text().replace('__PAGES__',json.dumps(pages,ensure_ascii=False,separators=(',',':'))).replace('__UI__',(p/'ui.js').read_text()))
