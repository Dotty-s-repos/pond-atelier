from pathlib import Path
import base64,json
p=Path(__file__).resolve().parent
data=lambda name,typ:'data:'+typ+';base64,'+base64.b64encode((p/name).read_bytes()).decode()
s=(p/'template.html').read_text().replace('/*MP3*/',data('pocket-pals.mp3','audio/mpeg')).replace('/*DATA*/','const SPRITES='+json.dumps([data(n+'-normal.png','image/png') for n in ['rillcap','cupwinkle','wickflutter','siltseed']])+';').replace('/*UI*/',(p/'ui.js').read_text())
(p/'listen.html').write_text(s)
