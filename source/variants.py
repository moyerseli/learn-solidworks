# Weight Test: exact volumes for many dimension changes of every practice part
from parts import *; import jigs, json
f=lambda s:s
V={ # id: (builder, [(kwargs, text)...])
'plate':(p_plate,[(dict(sw=w),f'Slot width {w} mm') for w in(14,17,23,26,30)]+[(dict(t=t),f'Plate thickness {t} mm') for t in(8,10,15,18)]),
'lbracket':(p_lbr,[(dict(hd=h),f'Large bore Ø{h}') for h in(16,20,28,30,34)]),
'stepblock':(p_step,[(dict(w=w),f'Block depth {w} mm, holes and channel still on the center plane') for w in(36,40,44,56,60,70)]),
'shaft':(p_shaft,[(dict(L=l),f'Ø30 section {l} mm long, groove still at its right end') for l in(45,56,60,65,70,80)]),
'flange':(p_flange,[(dict(n=n),f'{n} equally spaced bolt holes') for n in(4,8,10)]),
'pulley':(p_pulley,[(dict(bore=b),f'Bore Ø{b}, keyway top {b+3.3:.1f} mm from the bottom of the bore') for b in(18,20,22,28,30)]),
'clevis':(p_clevis,[(dict(gap=g),f'Slot width {g} mm') for g in(14,16,18,22,24)]),
'pillow':(p_pillow2,[(dict(bore=b),f'Bore Ø{b}') for b in(30,35,45,47)]),
'bellcrank':(p_bell,[(dict(L=l),f'Horizontal arm {l} mm between centers') for l in(65,70,90,100,110)]),
'enclosure':(p_box,[(dict(t=t),f'Wall thickness {fmt(t)} mm, boss tops still 30 mm above the base') for t in(1.5,2,3)]),
'angled':(lambda **k:p_angle(**k)[0],[(dict(ang=a),f'Arm at {a}° instead of 45°') for a in(20,30,60)]),
'hopper':(lambda **k:p_hopper(**k)[0],[(dict(H=h),f'Lofted section {h} mm tall') for h in(60,75,100,120)]),
'handle':(lambda **k:p_handle(**k)[0],[(dict(dr=d),f'Rod Ø{d}') for d in(12,14,18,20)]),
'mount':(p_mount,[(dict(bore=b),f'Motor bore Ø{b}') for b in(22,28,45,50)]),
'cover':(jigs.cover,[(dict(OD=o),f'Flange (and cover) outside diameter Ø{o}') for o in(150,160,170)]+[(dict(bore=b),f'Flange bore Ø{b}, so the spigot follows') for b in(30,62)]),
'jigbase':(jigs.jbase,[(dict(L=l),f'Workpiece {l} mm long, its holes still 90 mm apart') for l in(130,140,150,160)]),
'jigplate':(jigs.jplate,[(dict(L=l),f'Workpiece {l} mm long, its holes still 90 mm apart') for l in(130,140,150,160)]),
'weldjig':(jigs.wfix,[(dict(gap=g),f'Gap between tabs {g} mm') for g in(8,10,20,24)])}
out={}; n=0
for k,(b,L) in V.items():
    base=vol(b()[-1]); rows=[]
    for kw,t in L:
        s=b(**kw)[-1]; v=vol(s); d=abs(v/base-1); ns=len(s.solids().vals())
        vv,tt=sh(s).tessellate(.004,.03); vv=np.array([p.toTuple() for p in vv]); tt=np.array(tt); mv=abs(np.einsum('ij,ij->i',vv[tt[:,0]],np.cross(vv[tt[:,1]],vv[tt[:,2]])).sum()/6)
        flag='' if d>.011 and ns==1 and abs(mv/v-1)<4e-4 else '  <-- drop'
        if flag: print(k,t,f'{100*d:.2f}% solids {ns} mesh {100*(mv/v-1):.3f}%',flag)
        else: rows.append([t,round(v,2)]); n+=1
    out[k]=dict(v0=round(base,2),c=rows)
print(n,'variants',{k:len(v['c']) for k,v in out.items()})
open(OUT+'variants.js','w').write('// Volumes in mm³ from the CAD models. v0 is the part as drawn, c lists each change and its new volume.\nwindow.VARIANTS = '+json.dumps(out,ensure_ascii=False,indent=1)+';\n')
