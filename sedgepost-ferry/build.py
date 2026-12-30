from pathlib import Path
import base64,json
D=Path(__file__).parent
data=json.loads((D/'poses.json').read_text())
for p in data['poses']:p['src']='data:image/png;base64,'+base64.b64encode((D/p['image']).read_bytes()).decode('ascii')
(D/'study.html').write_text((D/'template.html').read_text().replace('/*DATA*/',json.dumps(data,separators=(',',':'))).replace('/*UI*/',(D/'ui.js').read_text()))
