from pathlib import Path
import subprocess
p=Path(__file__).parent
s=(p/'template.html').read_text()
for token,name in [('/*MODEL*/','ornament.js'),('/*UI*/','ui.js')]:
    c=(p/name).read_text();assert '</script' not in c.lower() and s.count(token)==1;s=s.replace(token,c)
(p/'bench.html').write_text(s)
(p/'frog-lantern.svg').write_bytes(subprocess.check_output(['node','-e',"process.stdout.write(require('./ornament').render('pond',true,false))"],cwd=p))
