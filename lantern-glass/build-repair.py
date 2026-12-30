from pathlib import Path
p=Path(__file__).resolve().parent
t=(p/'repair-template.html').read_text()
for key,v in [('MODEL',(p/'model.js').read_text()),('REPAIR',(p/'repair.js').read_text()),('PRESETS','const PRESETS='+ (p/'presets.json').read_text()+';'),('UI',(p/'repair-ui.js').read_text())]:
 assert t.count('/*'+key+'*/')==1
 t=t.replace('/*'+key+'*/',v)
(p/'repair.html').write_text(t)
