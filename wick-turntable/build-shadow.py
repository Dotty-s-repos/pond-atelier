from pathlib import Path
d=Path(__file__).parent
s=(d/'shadow-template.html').read_text()
for tag,n in [('__ORBIT__','orbit.js'),('__SHADOW__','shadow.js'),('__UI__','shadow-ui.js')]:
 assert s.count(tag)==1
 s=s.replace(tag,(d/n).read_text())
(d/'shadow.html').write_text(s)
