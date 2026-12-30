from pathlib import Path
s=Path("template.html").read_text()
for tag,name in [("__MODEL__","model.js"),("__DATA__","sprites.json"),("__UI__","ui.js")]:
 assert s.count(tag)==1;s=s.replace(tag,Path(name).read_text())
Path("guide.html").write_text(s)
