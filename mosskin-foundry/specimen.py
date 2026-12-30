from pathlib import Path
import json,subprocess
from PIL import Image,ImageDraw,ImageFont
root=Path(__file__).resolve().parent
codes=['000000','101111','202222','310303','122114','231225','002325','112011','220102','331203','001002','011125']
data=json.loads(subprocess.check_output(['node','-e','const m=require("./model");console.log(JSON.stringify(process.argv.slice(1).map(s=>m.render(m.decode(s)))))',*codes],cwd=root))
sheet=Image.new('RGB',(680,590),'#e7eee2')
d=ImageDraw.Draw(sheet);d.text((18,12),'MOSSKIN FOUNDRY / specimen collection',fill='#243e38')
for n,(code,sprite) in enumerate(zip(codes,data)):
    x,y=18+(n%4)*164,38+(n//4)*180
    d.rounded_rectangle((x,y,x+154,y+170),radius=10,fill='#fffdf4',outline='#b6cbbc')
    im=Image.new('RGBA',(32,32))
    im.putdata([(0,0,0,0) if c==0 else tuple(bytes.fromhex(sprite['palette'][c][1:]))+(255,) for c in sprite['pixels']])
    im=im.resize((128,128),Image.Resampling.NEAREST)
    sheet.paste(im,(x+13,y+8),im)
    d.text((x+13,y+144),code,fill='#243e38')
sheet.save(root/'specimen.png')
