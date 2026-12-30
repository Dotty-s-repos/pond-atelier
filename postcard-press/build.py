from pathlib import Path
import json,base64
p=Path(__file__).resolve().parent
example=json.loads((p/'example.json').read_text())
sprites=['data:image/png;base64,'+base64.b64encode((p/f'{n}-normal.png').read_bytes()).decode() for n in ['rillcap','cupwinkle','wickflutter','siltseed']]
s=(p/'template.html').read_text()
for key,val in [('DATA','const EXAMPLE='+json.dumps(example)+';const SPRITES='+json.dumps(sprites)+';'),('MODEL',(p/'model.js').read_text()),('PRESS',(p/'press.js').read_text()),('UI',(p/'ui.js').read_text())]:s=s.replace('/*'+key+'*/',val)
(p/'press.html').write_text(s)
