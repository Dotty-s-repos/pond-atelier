from pathlib import Path
p=Path(__file__).parent
s=(p/'page-template.html').read_text()
for marker,name in [('/*MODEL*/','model.js'),('/*PAGER*/','pager.js'),('/*FONT*/','font.json')]:
    s=s.replace(marker,(p/name).read_text())
(p/'index.html').write_text(s)
