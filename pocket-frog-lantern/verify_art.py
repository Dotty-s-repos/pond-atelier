"""Render all transparent SVGs independently using Inkscape; create contact sheet."""
import subprocess,json,xml.etree.ElementTree as ET, tempfile
from pathlib import Path
from PIL import Image,ImageChops,ImageDraw
p=Path(__file__).parent
raw=json.loads(subprocess.check_output(["node","-e","const m=require('./ornament'); console.log(JSON.stringify(Object.keys(m.palettes).flatMap(p=>[false,true].flatMap(l=>[false,true].map(f=>({p,l,f,svg:m.render(p,l,f)}))))))"],cwd=p))
out={};checks=0
with tempfile.TemporaryDirectory() as tmp:
    for row in raw:
        key=(row['p'],row['l'],row['f']);root=ET.fromstring(row['svg']);ids=[e.attrib['id'] for e in root.iter() if 'id' in e.attrib]
        assert len(ids)==len(set(ids)); assert root.attrib['viewBox']=='0 0 400 520'
        assert not any('href' in k for e in root.iter() for k in e.attrib)
        svg=Path(tmp)/'art.svg';png=Path(tmp)/'art.png';svg.write_text(row['svg'])
        subprocess.run(['inkscape',str(svg),'--export-type=png','--export-filename='+str(png)],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        im=Image.open(png).convert('RGBA');assert im.size==(400,520)
        assert all(im.getpixel(x)[3]==0 for x in [(0,0),(399,0),(0,519),(399,519)])
        out[key]=im.copy();checks+=5
    for palette in ['pond','berry','night']:
        for a,b in [((False,False),(True,False)),((False,False),(False,True)),((True,False),(True,True)),((False,True),(True,True))]:
            ia,ib=out[(palette,*a)],out[(palette,*b)]
            diff=ImageChops.difference(ia.convert('RGB'),ib.convert('RGB'));bbox=diff.getbbox()
            assert bbox and bbox[0]>=108 and bbox[1]>=220 and bbox[2]<=292 and bbox[3]<=404, bbox
            assert ImageChops.difference(ia.getchannel('A'),ib.getchannel('A')).getbbox() is None
            checks+=2
    assert len({im.tobytes() for im in out.values()})==12;checks+=1
    sheet=Image.new('RGB',(4*220,3*320),'#183239');d=ImageDraw.Draw(sheet)
    for i,k in enumerate(out):
        x=(i%4)*220;y=(i//4)*320
        im=out[k].resize((200,260),Image.Resampling.LANCZOS)
        sheet.paste(im,(x+10,y+6),im)
        d.text((x+12,y+275),f'{k[0]} | {"lit" if k[1] else "unlit"} | {"frost" if k[2] else "clear"}',fill='#f8d77b')
    sheet.save(p/'variants.png')
print(f'{checks} structural and rendered checks; all twelve states unique; light and frost change only the fixed belly lens.')
