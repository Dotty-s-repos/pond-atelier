from pathlib import Path
import base64
s=Path('template.html').read_text()
for token,file in [('PIC1','postcard-1.png'),('PIC2','postcard-2.png'),('PIC3','postcard-3.png'),('FULL','garden.png')]:
    s=s.replace('src="'+token+'"','src="data:image/png;base64,'+base64.b64encode(Path(file).read_bytes()).decode()+'"')
Path('read.html').write_text(s)
