"""Original silent cel animation. Rebuild with GPT Paint on PYTHONPATH."""
from pathlib import Path
import hashlib,json,math
from gpt_paint import Canvas
from PIL import Image
D=Path(__file__).resolve().parent
W,H=240,160
INK="#263d4a";G="#82a96d";L="#b9d08d";DARK="#4b7a61";WATER="#527c89";AMBER="#c68b51";STRAW="#edc78c"
# hat x, y, snail ride height, frog arm endpoint, head tilt/bob, eye open, caption, duration
POSES=[
 (102,113,0,(87,109),0,True,"Pip has a hat.",480),
 (105,113,-2,(91,108),0,True,"A passenger has other ideas.",240),
 (109,114,-5,(94,107),-1,True,"The hat becomes a boat.",180),
 (114,115,-5,(96,104),-2,True,"The hat becomes a boat.",180),
 (121,116,-3,(94,98),-2,True,"One snail, no luggage.",180),
 (131,116,0,(91,90),-1,True,"One snail, no luggage.",180),
 (143,116,0,(88,87),0,True,"Bon voyage!",180),
 (156,117,-2,(89,94),0,True,"Bon voyage!",180),
 (169,117,0,(87,87),0,False,"Bon voyage!",180),
 (182,118,0,(89,94),0,True,"The hat is a ferry now.",180),
 (194,118,-1,(85,91),0,True,"The hat is a ferry now.",180),
 (204,118,0,(83,102),0,True,"The hat is a ferry now.",680),
]
def draw(p):
 x,y,hop,hand,bob,eye,caption,dur=p
 c=Canvas(W,H,"#a0b9bd");c.set_quality(1)
 c.add_layer("Morning sky")
 c.gradient((0,0),(0,93),("#6b98a6","#bad3c5"))
 c.ellipse((172,13,207,48),"#f9e6ab")
 c.ellipse((15,26,49,39),"#d3dfc9");c.ellipse((29,20,58,39),"#d3dfc9")
 c.ellipse((43,27,68,39),"#d3dfc9");c.rectangle((25,33,60,39),"#d3dfc9")
 c.add_layer("Far bank and trees")
 c.polygon([(0,74),(27,60),(51,65),(73,47),(108,61),(131,51),(157,65),(182,57),(210,68),(240,53),(240,102),(0,102)],"#779b8e")
 c.polygon([(0,85),(41,70),(76,78),(119,68),(142,80),(191,69),(240,77),(240,105),(0,105)],"#526f72")
 for tx,ty in [(13,60),(25,64),(204,63),(221,58),(231,69)]:
  c.rectangle((tx-1,ty+7,tx+2,85),"#4a6463")
  for q in (0,7,14):c.polygon([(tx,ty-8+q),(tx-8,ty+7+q),(tx+8,ty+7+q)],"#597f74")
 c.add_layer("Pond and distant ripples")
 c.rectangle((0,90,W,H),"#547d89")
 c.select((0,90,W,H));c.gradient((0,90),(0,159),("#739ea1","#335b73"));c.select()
 for a,b,n in [(89,94,38),(165,96,42),(116,105,34),(205,106,28),(145,134,65),(89,144,28),(178,151,45),(8,150,46)]:
  c.stroke([(a,b),(a+n,b)],"#83a5a6",width=1)
 c.add_layer("Mossy foreground")
 c.polygon([(0,89),(38,89),(58,97),(75,103),(94,115),(94,127),(74,139),(30,149),(0,145)],"#476c67",outline="#38585b")
 c.polygon([(0,89),(38,89),(58,97),(75,103),(91,113),(85,116),(69,112),(54,113),(32,105),(0,110)],"#a2b275")
 for a,b in [(15,98),(41,103),(56,105),(76,112),(13,129)]:
  c.ellipse((a-3,b-1,a+3,b+2),"#708b65")
 for a,b in [(13,115),(26,121),(32,99)]:
  c.stroke([(a,b),(a-3,b-10),(a-4,b-17)],"#486c61",width=2);c.stroke([(a,b),(a+5,b-8)],"#486c61",width=2)
  c.ellipse((a-6,b-20,a-2,b-14),"#c5946e")
 c.add_layer("Lily leaves")
 for a,b,dx in [(158,143,1),(218,130,-1),(128,147,1)]:
  c.ellipse((a-12,b-4,a+12,b+5),"#678e79",outline="#3e666a")
  c.polygon([(a,b),(a+dx*13,b-4),(a+dx*13,b+2)],"#507a85")
  c.stroke([(a-5,b+2),(a,b),(a+dx*6,b-3)],"#93ac81",width=1)
 c.add_layer("Pip's feet and coat")
 c.ellipse((34,110,75,119),"#3c5f61")
 c.ellipse((35,105,50,114),DARK,outline=INK);c.ellipse((60,105,74,114),G,outline=INK)
 c.ellipse((39,81,70,110),G,outline=INK,width=2)
 c.ellipse((47,87,66,105),L)
 c.rectangle((44,88,67,93),"#c47863")
 c.polygon([(59,91),(65,91),(67,105),(60,101)],"#b96958",outline="#9b5f52")
 c.add_layer("Pip's expressive eyes")
 c.ellipse((34,66+bob,73,91+bob),G,outline=INK,width=2)
 for ey in (42,65):
  c.ellipse((ey-8,61+bob,ey+8,77+bob),L,outline=INK,width=2)
  c.ellipse((ey-5,65+bob,ey+5,74+bob),"#f6eabd")
  if eye:
   c.ellipse((ey-1,66+bob,ey+4,73+bob),INK)
   c.rectangle((ey,66+bob,ey+1,67+bob),"#fff4d6")
  else:c.stroke([(ey-5,69+bob),(ey+5,69+bob)],INK,width=1)
 c.ellipse((39,79+bob,45,82+bob),"#d2a479");c.ellipse((63,79+bob,69,82+bob),"#d2a479")
 c.stroke([(46,83+bob),(53,86+bob),(60,83+bob)],INK,width=1)
 c.add_layer("Pip's waving hand")
 c.stroke([(64,96),(76,98),(hand[0],hand[1])],INK,width=5)
 c.stroke([(64,96),(76,98),(hand[0],hand[1])],G,width=3)
 c.ellipse((hand[0]-4,hand[1]-3,hand[0]+4,hand[1]+3),L,outline=INK)
 c.add_layer("Hat reflection and wake")
 c.ellipse((x-18,y+3,x+18,y+9),"#416a78")
 for i in range(3):
  a=x-20-i*4;c.stroke([(a,y+3+i*2),(a-5-i*2,y+3+i*2)],"#b4ccc5",width=1)
 c.add_layer("Upside-down straw hat")
 # oval brim, bowl below waterline, band
 c.polygon([(x-12,y-1),(x+12,y-1),(x+9,y+8),(x-7,y+8)],AMBER,outline=INK)
 c.polygon([(x-9,y+3),(x+11,y+3),(x+10,y+5),(x-8,y+5)],"#b76751")
 c.ellipse((x-18,y-4,x+18,y+4),STRAW,outline=INK,width=1)
 c.ellipse((x-11,y-3,x+11,y+2),"#846553",outline="#a97c50")
 c.stroke([(x-15,y+1),(x-8,y+3),(x+7,y+3),(x+15,y+1)],"#f3d39a",width=1)
 c.add_layer("Snail passenger")
 sx,sy=x+1,y-3+hop
 c.ellipse((sx-9,sy-4,sx+10,sy+1),"#c7c79a",outline=INK)
 c.stroke([(sx+5,sy-3),(sx+10,sy-6),(sx+10,sy-12)],INK,width=5)
 c.stroke([(sx+5,sy-3),(sx+10,sy-6),(sx+10,sy-12)],"#c7c79a",width=3)
 c.ellipse((sx-8,sy-14,sx+4,sy-2),"#b87359",outline=INK,width=1)
 c.stroke([(sx-3,sy-12),(sx+1,sy-10),(sx+1,sy-7),(sx-3,sy-6),(sx-5,sy-8),(sx-3,sy-10)],"#e9bd91",width=1)
 c.stroke([(sx+9,sy-13),(sx+7,sy-16)],INK,width=1);c.stroke([(sx+11,sy-13),(sx+13,sy-16)],INK,width=1)
 c.ellipse((sx+6,sy-17,sx+8,sy-15),INK);c.ellipse((sx+12,sy-17,sx+14,sy-15),INK)
 c.add_layer("Water glints")
 for a,b,n in [(12,153,11),(101,139,8),(169,124,9),(221,149,14)]:
  c.stroke([(a,b),(a+n,b)],"#9dbab5",width=1)
 return c
def main():
 master=Canvas(W,H);master.set_quality(1);cels=[]
 for i,p in enumerate(POSES):
  c=draw(p);master.layers=c.layers;master.active=c.active;master.add_frame(p[-1],capture=True)
  c.export(D/f"cel-{i:02}.png");cels.append({"caption":p[-2],"duration":p[-1],"rgba":hashlib.sha256(c.render()).hexdigest()})
 master.layers=draw(POSES[0]).layers;master.active=0;master.set_loop(0)
 master.save(D/"hat-ferry.gpaint")
 master.export_animation(D/"hat-ferry.apng")
 restored=Canvas.load(D/"hat-ferry.gpaint")
 for i,cel in enumerate(cels):
  assert restored.frames[i]["duration"]==cel["duration"]
  assert hashlib.sha256(restored.frame_image(i)).hexdigest()==cel["rgba"]
  assert restored.open_frame(i).layers[-1]["name"]=="Water glints"
 sheet=Image.new("RGB",(W*4,H*3))
 for i in range(len(cels)):sheet.paste(Image.open(D/f"cel-{i:02}.png").convert("RGB"),(i%4*W,i//4*H))
 sheet.save(D/"contact.png")
 (D/"cels.json").write_text(json.dumps({"width":W,"height":H,"cels":cels,"duration":sum(c["duration"] for c in cels)},indent=2)+"\n")
 print(len(cels),"native cels, exact RGBA reopens")
if __name__=="__main__":main()
