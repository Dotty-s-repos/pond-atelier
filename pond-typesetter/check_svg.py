"""Verify actual exported rect coverage against independently composed text."""
import json,xml.etree.ElementTree as ET
from pathlib import Path
from reference import render
root=Path(__file__).resolve().parent/'samples'
ns='{http://www.w3.org/2000/svg}'
for spec in json.loads((root/'manifest.json').read_text()):
    r=render(spec['text'],1,2,spec['align'])
    e=ET.parse(root/(spec['name']+'.svg')).getroot()
    assert e.tag==ns+'svg'
    assert e.get('viewBox')==f"0 0 {r['width']} {r['height']}"
    assert (int(e.get('width')),int(e.get('height')))==(r['width']*spec['scale'],r['height']*spec['scale'])
    paper,g=list(e);assert paper.tag==ns+'rect' and paper.get('fill')==spec['paper']
    assert g.tag==ns+'g' and g.get('fill')==spec['ink']
    cells=set()
    for rect in g:
        assert rect.tag==ns+'rect' and rect.get('height')=='1'
        x,y,w=map(int,(rect.get('x'),rect.get('y'),rect.get('width')))
        assert 0<=x<x+w<=r['width'] and 0<=y<r['height']
        for xx in range(x,x+w):
            assert (xx,y) not in cells
            cells.add((xx,y))
    expected={(x,y) for y,row in enumerate(r['rows']) for x,c in enumerate(row) if c=='1'}
    assert cells==expected
    assert (root/(spec['name']+'.txt')).read_text()==''.join(row.replace('0',' ').replace('1','#')+'\n' for row in r['rows'])
    print(spec['name'],r['width'],r['height'],len(cells),'ink pixels')
