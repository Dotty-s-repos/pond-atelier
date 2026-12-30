"""Original 8-bar Pocket Pals miniature, crafted in GPT Studio v1."""
from pathlib import Path
import sys, json, wave, array, hashlib
from studio import Project
p=Project(120,24000,731,"Four Pocket Pals")
voices=[('Rillcap','Droplet pluck',-.37,.65),('Cupwinkle','Ceramic steps',-.13,.64),('Wickflutter','Lantern struck',.31,.50),('Siltseed','Boots and breeze',.12,.59)]
# Quarter-note beat positions, gate durations and velocities. Each voice introduces
# its own motif, then slots into four changing harmonic bars without repeating a backing loop.
bars={
'Rillcap':[
[(0,'E4',.32,.84),(.5,'B4',.22,.65),(1.25,'G4',.24,.73),(2,'A4',.35,.83),(2.75,'E4',.34,.65),(3.5,'F#4',.23,.62)],
[],[],[],
[(0,'E4',.32,.8),(.75,'G4',.24,.6),(1.5,'B4',.32,.75),(2.75,'A4',.23,.62),(3.5,'G4',.3,.7)],
[(.5,'F#4',.29,.64),(1.25,'A4',.34,.7),(2,'D5',.32,.78),(3.25,'B4',.33,.6)],
[(0,'G4',.26,.74),(.5,'E4',.28,.68),(1.5,'C5',.36,.79),(2.75,'B4',.27,.65),(3.5,'G4',.3,.67)],
[(0,'A4',.28,.72),(.75,'F#4',.23,.58),(1.5,'E4',.55,.77),(2.5,'E4',.65,.65)]],
'Cupwinkle':[
[],[(0,'G3',.64,.83),(1,'D4',.35,.66),(1.75,'G3',.48,.77),(2.5,'B3',.4,.65),(3.25,'A3',.42,.63)],[],[],
[(0,'E3',.7,.81),(1.5,'B3',.34,.63),(2.5,'E3',.68,.72)],
[(0,'D3',.67,.81),(1.5,'A3',.42,.66),(3,'D3',.52,.74)],
[(0,'C3',.74,.74),(1.5,'G3',.45,.68),(2.5,'C3',.65,.72)],
[(0,'B2',.75,.74),(1.5,'E3',.44,.68),(2.5,'E3',.65,.78)]],
'Wickflutter':[
[],[],[(.25,'E5',.65,.62),(1.5,'G5',.33,.7),(2,'D5',.54,.64),(3,'B4',.45,.55)],[],
[(.25,'B5',.43,.57),(1.75,'E5',.5,.56),(3,'G5',.4,.51)],
[(.25,'A5',.45,.57),(2.5,'F#5',.43,.59)],
[(.25,'G5',.38,.58),(1.75,'E5',.4,.54),(3,'D5',.38,.55)],
[(.25,'F#5',.35,.54),(2.5,'B4',.65,.52)]],
'Siltseed':[
[],[],[],[(0,'A3',.82,.7),(1.1,'E4',.77,.61),(2.1,'D4',.62,.65),(3,'F#4',.61,.63)],
[(.65,'G3',.62,.64),(2,'B3',.7,.63),(3.2,'E4',.5,.53)],
[(.65,'F#3',.57,.64),(2,'A3',.7,.62),(3.15,'D4',.55,.54)],
[(.65,'E3',.57,.62),(2,'G3',.69,.64),(3.15,'E4',.52,.53)],
[(.6,'D#4',.61,.57),(1.7,'B3',.47,.64),(2.5,'G3',.65,.6)]]
}
with p.transaction():
 p.instrument('Droplet pluck','flute',oscillators=[{'wave':'sine','gain':.82},{'wave':'sine','gain':.24,'ratio':2},{'wave':'triangle','gain':.13,'ratio':.5}],adsr=[.006,.09,.10,.07],cutoff=2400)
 p.instrument('Ceramic steps','marimba',oscillators=[{'wave':'sine','gain':1},{'wave':'sine','gain':.18,'ratio':3.03},{'wave':'sine','gain':.07,'ratio':6.1}],adsr=[.003,.15,.03,.08],cutoff=2500)
 p.instrument('Lantern struck','bell',oscillators=[{'wave':'sine','gain':.78},{'wave':'sine','gain':.15,'ratio':2.61},{'wave':'sine','gain':.08,'ratio':4.2}],adsr=[.003,.20,.12,.12],cutoff=5000)
 p.instrument('Boots and breeze','flute',oscillators=[{'wave':'sine','gain':.88},{'wave':'triangle','gain':.20,'ratio':1},{'wave':'sine','gain':.12,'ratio':2}],adsr=[.025,.11,.42,.10],cutoff=2100)
 for name,inst,pan,vol in voices:
  p.track(name,inst);p.mix(name,volume=vol*1.9,pan=pan)
  for i,bar in enumerate(bars[name]):
   if not bar:continue
   pattern=f'{name} bar {i+1}';p.pattern(pattern,4)
   for at,n,d,v in bar:p.note(pattern,n,at,d,v)
   p.place(name,pattern,i*4)
 for label,beat in [('Rillcap',0),('Cupwinkle',4),('Wickflutter',8),('Siltseed',12),('All together · E minor',16),('D major',20),('C major',24),('Home to E',28)]:p.marker(label,beat)
 p.loop(0,32)
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
p.save(out/'pocket-pals.gstudio');p.wav(out/'pocket-pals.wav',loop=True);p.midi(out/'pocket-pals.mid')
q=Project.load(out/'pocket-pals.gstudio');q.wav(out/'rebuild.wav',loop=True)
assert (out/'rebuild.wav').read_bytes()==(out/'pocket-pals.wav').read_bytes();(out/'rebuild.wav').unlink()
timing=q.timing();assert len(timing['notes'])==sum(len(bar) for track in bars.values() for bar in track)
(out/'timing.json').write_text(json.dumps(timing,indent=2)+'\n')
with wave.open(str(out/'pocket-pals.wav')) as f:
 assert f.getnframes()==384000 and f.getnchannels()==2 and f.getframerate()==24000 and f.getsampwidth()==2
 s=array.array('h',f.readframes(f.getnframes()));peak=max(map(abs,s));assert peak<32767
 rms=[round((sum(x*x for x in s[i*96000:(i+1)*96000])/96000)**.5,2) for i in range(8)]
 assert all(v>30 for v in rms);assert not any(s[-2000:])
report={'frames':384000,'seconds':16,'notes':len(timing['notes']),'peak_pcm':peak,'bar_rms':rms,'wav_sha256':hashlib.sha256((out/'pocket-pals.wav').read_bytes()).hexdigest()}
(out/'check.json').write_text(json.dumps(report,indent=2)+'\n');print(report)
