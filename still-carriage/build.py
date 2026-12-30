from pathlib import Path
import base64,json
p=Path(__file__).parent
imgs={name:'data:image/png;base64,'+base64.b64encode((p/(name+'.png')).read_bytes()).decode() for name in ['sea','carriage','pole','window']}
s=(p/'template.html').read_text().replace('/*MODEL*/',(p/'model.js').read_text()).replace('/*IMAGES*/',json.dumps(imgs,separators=(',',':'))).replace('/*UI*/',(p/'ui.js').read_text())
(p/'watch.html').write_text(s)
