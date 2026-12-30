from pathlib import Path
d=Path(__file__).parent
s=(d/'template.html').read_text()
for placeholder,name in [('__ORBIT__','orbit.js'),('__UI__','ui.js')]:
 assert s.count(placeholder)==1
 s=s.replace(placeholder,(d/name).read_text())
(d/'view.html').write_text(s)
