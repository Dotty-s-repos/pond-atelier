from pathlib import Path
import base64,json,hashlib
D=Path(__file__).parent
s=D.parent/'sedgepost'/'ferry-moss.png'
if not s.exists():s=D.parent/'sedgepost-prepared'/'ferry-moss.png'
b=s.read_bytes();assert hashlib.sha256(b).hexdigest()=='70ea2674e931b291372397cf538636a4056cac689bff1baf0ad145fb4d56a1d4'
d={'levels':json.loads((D/'levels.json').read_text()),'sprite':'data:image/png;base64,'+base64.b64encode(b).decode()}
(D/'play.html').write_text((D/'template.html').read_text().replace('/*DATA*/',json.dumps(d,separators=(',',':'))).replace('/*MODEL*/',(D/'model.js').read_text()).replace('/*UI*/',(D/'ui.js').read_text()))
