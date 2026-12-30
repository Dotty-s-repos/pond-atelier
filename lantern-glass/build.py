from pathlib import Path
p=Path(__file__).resolve().parent
t=(p/'template.html').read_text()
cells=''.join('<div class="row">'+''.join(f'<button type="button" id="cell{i}" class="tile" tabindex="{0 if i==24 else -1}">{1}</button>' for i in range(r*7,(r+1)*7))+'</div>' for r in range(7))
for key,val in [('CELLS',cells),('MODEL',(p/'model.js').read_text()),('UI',(p/'ui.js').read_text())]:
 assert t.count('/*'+key+'*/')==1
 t=t.replace('/*'+key+'*/',val)
(p/'bench.html').write_text(t)
