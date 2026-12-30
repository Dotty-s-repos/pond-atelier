from pathlib import Path as P
import base64
s=P('template.html').read_text()
for name in ['night','dusk']:
 s=s.replace('__'+name.upper()+'__',base64.b64encode(P(name+'.png').read_bytes()).decode())
P('view.html').write_text(s.replace('__JS__',P('ui.js').read_text()))
