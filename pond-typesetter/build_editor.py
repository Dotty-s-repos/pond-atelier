from pathlib import Path
p=Path(__file__).resolve().parent
t=(p/'editor-template.html').read_text()
for tag,f in [('FONT','font.json'),('MODEL','model.js'),('UI','editor-ui.js')]:
    marker='/* '+tag+' */';assert t.count(marker)==1
    src=(p/f).read_text()
    assert '</script' not in src.lower(),f
    t=t.replace(marker,src)
(p/'index.html').write_text(t)
