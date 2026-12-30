from lib import *
from parts import *
from lessons import sk,wl,plane,PB,K,B,OR,CB,CP,bb
import json,sys
GH=dict(color=CB,alpha=.32,ealpha=.45); BR=(.86,.74,.42)
def new_only(s): return (s,dict(allnew=1))
# ---------------- workpiece plate, variable length; and the drill jig built off it
def work(L=120,hx=90): return T().rect(L,80).extrude(12).edges('|Y').fillet(12).cut(T(-1).slot2D(60,20).extrude(14)).cut(T(-1).rect(hx,50,forConstruction=True).vertices().circle(5).extrude(14))
def jbase(L=120,hx=90):
    a=T(-15).rect(L+50,130).extrude(15).edges('|Y').fillet(37)
    b=a.union(T(0).pushPoints([(-40,-45),(40,-45),(-L/2-5,0)]).circle(5).extrude(9))
    c=b.union(T(0).pushPoints([(-L/2-14,-20),(L/2+14,20)]).circle(6).extrude(24))
    d=c.cut(T(-16).rect(hx,50,forConstruction=True).vertices().circle(8).extrude(17)); return [a,b,c,d]
def jplate(L=120,hx=90):
    a=T(12).rect(L+50,90).extrude(12); b=a.cut(T(11).pushPoints([(-L/2-14,-20),(L/2+14,20)]).circle(6).extrude(14))
    c=b.cut(T(11).rect(hx,50,forConstruction=True).vertices().circle(7.5).extrude(14)); d=c.cut(T(11).slot2D(76,36).extrude(14)); return [a,b,c,d]
def bush(hx=90): return T(12).rect(hx,50,forConstruction=True).vertices().circle(7.5).circle(5).extrude(12)
# ---------------- flange cover
def flg(OD=140,bore=50,bc=110):
    f=T().circle(OD/2).extrude(16).union(T(16).circle(35).extrude(29)).clean().cut(T(-1).circle(bore/2).extrude(60)); return f.cut(T(-1).polarArray(bc/2,0,360,6).circle(7).extrude(20))
def cover(OD=140,bore=50,bc=110):
    a=T(-12).circle(OD/2).extrude(12); b=a.union(T(0).circle(bore/2-.5).extrude(6)); c=b.cut(T(-13).polarArray(bc/2,0,360,6).circle(7).extrude(14)); return [a,b,c]
# ---------------- weld fixture for two tabs on a tube
def weldwork(od=25,gap=14):
    t=R(-80,(0,40)).circle(od/2).circle(od/2-2).extrude(160); s=t
    tab=lambda x:R(x).moveTo(0,30).lineTo(-35,30).threePointArc((-45,40),(-35,50)).lineTo(0,50).close().extrude(4).cut(R(x-1,(0,40)).circle(od/2).extrude(6)).cut(R(x-1,(-35,40)).circle(4).extrude(6))
    return s,tab(gap/2),tab(-gap/2-4)
def wfix(od=25,gap=14):
    a=T(0,(0,-10)).rect(180,90).extrude(12); b=a
    for s in(-1,1): b=b.union(T(12,(55*s,0)).rect(20,50).extrude(28))
    h=od/2*math.sqrt(2); c=b.cut(R(-90).polyline([(0,40-h),(h+5,45),(-h-5,45)]).close().extrude(180)) 
    d=c.union(T(12,(0,-35)).rect(gap,20).extrude(38)).clean(); e=d.cut(R(-20,(-35,40)).circle(4).extrude(40))
    f=e.cut(T(-1).pushPoints([(x,y) for x in(-80,80) for y in(-45,25)]).circle(4.5).extrude(14)); return [a,b,c,d,e,f]
PH='16 4 3 4 3 4'
def ph(v,pts,close=True): v.ln(pts,'#1f5fe0',1.3,PH,close=close)
def rr(L,H,r): # rounded rectangle outline
    P=[]
    for sx,sy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)): P+=[(sx*(L/2-r)+r*math.cos(math.radians(a+i*10)),sy*(H/2-r)+r*math.sin(math.radians(a+i*10))) for i in range(10)]
    return P
def drawings():
    s=cover()[-1]; D=Draw(1000,620,2.7); t=D.view(s,'top',(230,300),hidden=False); t.circ(0,0,55,DIM,.9,'9 3 3 3'); [t.cm(55*math.cos(math.radians(60*i)),55*math.sin(math.radians(60*i)),7) for i in range(6)]; t.cm(0,0,24.5); t.lead(55*.5+3.5,55*.866+6,40,-60,'6X Ø14, CONVERTED\nFROM FLANGE HOLES'); t.lead(-70*.7071,-70*.7071,-14,50,'EDGE CONVERTED FROM FLANGE (Ø140)') if 0 else t.lead(0,-70,30,40,'Ø140, CONVERTED\nFROM FLANGE EDGE')
    half=s.cut(F(0).rect(400,400).extrude(200)); f=D.view(half,'front',(690,500),hidden=False); f.hatch(s,'z',0); fl=flg(); w=D.view(None,'',(690,500))
    for sg in(-1,1): ph(w,[(sg*x,y) for x,y in((25,0),(70,0),(70,16),(35,16),(35,45),(25,45))])
    f.v(-12,0,30,70); f.v(0,6,-30,-70); f.h(-24.5,24.5,40,-12,t='Ø#'); D.text(690,370-20,'FLANGE (BLUE) FOR REFERENCE',13); f.lead(24.5,4,66,-150,'0.5 GAP ALL ROUND') if 0 else D.text(690,600,'SPIGOT = FLANGE BORE OFFSET 0.5 INWARD',13)
    D.view(s,'iso',(800,190),hidden=False,k=1.5); D.svg('cover')
    s=jbase()[-1]; D=Draw(1000,710,3.0); t=D.view(s,'top',(340,270),hidden=False); ph(t,rr(120,80,12)); [t.circ(x,y,5,'#1f5fe0',1.2,PH) for x in(-45,45) for y in(-25,25)]
    t.h(-85,-60,-40,65,40); t.v(40,65,34,60,60); t.h(-40,40,-26,-40) if 0 else None; t.h(-40,40,70,-45); t.v(-20,0,-40,-74,-60) if 0 else None
    t.lead(45+5.7,25+5.7,150,-40,'4X Ø16 THRU,\nPART HOLES OFFSET 3'); t.lead(40+3.5,-45-3.5,90,46,'3X LOCATING PIN Ø10 x 9 HIGH,\nTANGENT TO THE PART'); t.lead(74+5.5,20+2,70,8,'2X GUIDE POST Ø12 x 24 HIGH'); t.h(60,74,-150,40,20) if 0 else None
    t.h(-74,-60,56,-20,-28); t.v(-20,0,-40,-85,-85); t.cl(-95,0,95,0); t.cl(0,-72,0,72); D.text(340,22,'BASE OUTLINE = PART OUTLINE OFFSET 25',13); D.text(340,522,'PART (BLUE) FOR REFERENCE',13)
    f=D.view(s,'front',(340,630),hidden=False); f.v(-15,0,46,85); f.v(0,24,46,80); f.v(0,9,-40,-65,-65) ; D.view(s,'iso',(855,560),hidden=False,k=1.35); D.svg('jigbase')
    s=jplate()[-1]; D=Draw(1000,600,3.2); t=D.view(s,'top',(320,230),hidden=False); ph(t,rr(120,80,12)); t.h(-85,-60,-30,45,20) if 0 else t.h(60,85,-30,40,45); t.v(40,45,40,60,85); t.lead(-45-5.3,-25-5.3,-60,80,'4X Ø15 THRU, CONCENTRIC\nWITH PART HOLES') if 0 else t.lead(-45+5.3,-25-5.3,30,70,'4X Ø15 THRU, CONCENTRIC WITH PART HOLES')
    t.lead(74+6,20,60,0,'2X Ø12 THRU, CONCENTRIC\nWITH GUIDE POSTS'); t.lead(20+15.6,-9,120,40,'WINDOW = PART SLOT\nOFFSET 8, THRU'); [t.cm(x,y,7.5) for x in(-45,45) for y in(-25,25)]; [t.cm(x,y,6) for x,y in((74,20),(-74,-20))]
    f=D.view(s,'front',(320,520),hidden=False); f.v(12,24,30,85); D.text(320,555,'BOTTOM FACE SITS ON THE PART. 12 THICK',13); D.text(320,24,'OUTSIDE: PART EDGES OFFSET, SQUARE CORNERS',13); D.view(s,'iso',(800,420),hidden=False,k=1.7); D.svg('jigplate')
    S=wfix(); s=S[-1]; W=weldwork(); D=Draw(1000,760,2.9); t=D.view(s,'top',(330,230),hidden=False); t.h(-90,90,-40,35); t.v(-55,35,-40,-90); t.h(-80,80,34,-55,-45); t.v(-45,25,34,90,80); t.h(-55,55,-70,35,25) if 0 else None; t.v(-45,-25,74,90,7,ty=1); t.v(-25,0,74,90,90); t.v(0,35,74,90,90); t.lead(80+3,25+3,60,-60,'4X Ø9 THRU'); t.cl(-100,0,100,0)
    ph(t,[(-80,-12.5),(80,-12.5),(80,12.5),(-80,12.5)]); [ph(t,[(x,-12.5),(x+4,-12.5),(x+4,-45),(x,-45)]) for x in(7,-11)]
    f=D.view(s,'front',(330,620),hidden=False); f.h(-65,-45,-50,40); f.h(-55,55,40,0) ; f.v(0,12,34,90); f.v(0,40,-40,-90,-65); f.h(-7,7,-34,50); ph(f,[(-80,27.5),(80,27.5),(80,52.5),(-80,52.5)])
    r=D.view(s,'right',(830,620),hidden=False); r.circ(0,40,12.5,'#1f5fe0',1.4,PH); ph(r,[(-10,47.5),(-35,50)]+[(-35+10*math.cos(math.radians(a)),40+10*math.sin(math.radians(a))) for a in range(90,271,15)]+[(-10,32.5)],False); r.h(-25,25,40,0); r.h(-35,0,-80,40,40); r.v(0,50,-34,-55,-45); r.dia(-35,40,8,250,36); r.ang(0,40-12.5*math.sqrt(2),40,45,135,'90°'); r.v(0,40,60,35,0)
    D.text(810,680,'V FLATS TANGENT TO THE TUBE (BLUE)',13); D.text(810,698,'POST FILLS THE GAP BETWEEN THE TABS',13); D.text(330,738,'WORK: TUBE Ø25 x 2, 160 LONG. TABS 4 THICK, R10, Ø8 HOLE, 14 GAP',13); D.view(s,'iso',(845,260),hidden=False,k=1.35); D.svg('weldjig')
def pics():
    m=p_mount()[-1]; r=(-55,55,0,90,-45,45); fz=-33; sq=F(fz,(0,52)).rect(76,76); c=F(fz,(0,52)).circle(19); h=F(fz,(0,52)).polarArray(31,45,360,4).circle(3.5)
    render('ct1',[m],planes=[(plane('F',fz+.2,-55,55,12,90),PB)],ref=r,labels=[((-30,76,fz),'Pick this face for the new part',-60,-70)])
    render('ct2',[(m,GH)],lines=sk(sq,K)+sk(c,OR,4)+sk(h,OR,4),ref=r,labels=[((13,66,fz),'Converted from the mount',70,-90)])
    def ad(b): return F(fz,(0,52)).rect(76,76).extrude(10).cut(F(fz-1,(0,52)).circle(b/2).extrude(12)).cut(F(fz-1,(0,52)).polarArray(31,45,360,4).circle(3.5).extrude(12))
    render('ct3',[(m,GH),new_only(ad(38))],ref=r); m5=p_mount(bore=50)[-1]; render('ct4',[m5,(ad(50),dict(color=NEW))],ref=r,labels=[((0,77,fz+10),'Mount bore now Ø50. Adapter followed.',-20,-90)])
    # reference geometry taken from other parts
    c=p_clevis()[-1]; rc=(-30,30,-62,30,-32,32); gz=dict(size=(560,440),ref=rc)
    render('xr1',[c],planes=[(plane('R',0,-32,32,-30,30),PB)],**gz); render('xr2',[c],lines=[([(-48,0,0),(48,0,0)],OR,4)],**gz)
    render('xr3',[c],planes=[(plane('R',38,-28,28,-30,28),PB)],**gz)
    tb,t1,t2=weldwork(); rw=(-50,50,20,75,-30,50); tt=R(-40,(0,40)).circle(12.5).circle(10.5).extrude(80); render('xr4',[tt],planes=[(plane('T',52.5,-45,45,-30,30),PB)],size=(560,440))
    # drill jig
    w=work(); r=(-85,85,-15,24,-65,65); ar=lambda p,q:([p,q],OR,7)
    render('jg1',[(w,dict(color=CB,alpha=.55))],lines=[([(x,-15,z),(x,-1,z)],OR,7) for x,z in((-45,30),(45,30),(0,-30))]+[ar((-40,6,66),(-40,6,42)),ar((40,6,66),(40,6,42)),ar((-86,6,0),(-62,6,0))],ref=r,labels=[((-45,-12,30),'3 underneath',-50,70),((40,6,60),'2 on the long side',40,60),((-82,6,0),'1 on the end',-10,-80)])
    B_=jbase(); P_=jplate(); render('jg2',[(w,GH),new_only(B_[0])],ref=r); render('jg3',[(w,GH),(B_[1],dict(prev=B_[0]))],ref=r); render('jg4',[(B_[3],dict(prev=B_[1]))],ref=r,labels=[((45,0,25),'Chip and drill clearance',40,70)])
    render('jg5',[B_[3],(w,dict(color=CB)),new_only(P_[2])],ref=r); render('jg6',[B_[3],(w,dict(color=CB)),P_[3],(bush(),dict(color=BR))],ref=r,labels=[((45,24,25),'Press-fit bushing',50,-120)])
    render('jg7',[jbase(150,120)[3],(work(150,120),dict(color=CB)),jplate(150,120)[3],(bush(120),dict(color=BR))],ref=(-100,100,-15,24,-65,65),labels=[((-60,24,-25),'Part grew 30 mm. Jig followed.',-40,-60)])
    up=lambda s,y:s.translate((0,y,0)); render('jg0',[B_[3],(up(w,38),dict(color=CB)),up(P_[3],80),(up(bush(),112),dict(color=BR))],ref=(-85,85,-15,140,-65,65),size=(980,700),labels=[((-85,-8,20),'Base with pins and posts',-10,90),((60,44,30),'Workpiece',110,50),((85,98,0),'Bushing plate',60,-50),((45,136,25),'Drill bushings',90,-70)])
    X=lambda *p:cq.Compound.makeCompound([sh(q) for q in p]); st=[('Workpiece',X(w)),('Base from offset outline',X(w,B_[0])),('Three locating pins',X(w,B_[1])),('Guide posts',X(w,B_[2])),('Drill clearance',X(w,B_[3])),('Bushing plate',X(w,B_[3],P_[3])),('Bushings',X(w,B_[3],P_[3],bush()))]
    mesh('jigasm',[(l,s,st[i-1][1] if i else None) for i,(l,s) in enumerate(st)])
Q=[('cover','Blind cover for a flange',['context','relations'],'AISI 1020',lambda **k:cover(**k),dict(OD=160,bore=60,bc=130),'Open the <b>flange</b>, not the cover. Make its outside Ø160, bolt circle Ø130 and bore Ø60. Rebuild the assembly. If your cover is really built off the flange, it updates by itself.','You need your finished <a href="#part-flange">Hubbed pipe flange</a> for this one.',
  [('Disc','New assembly, insert the flange. Assembly tab, New Part, then click the underside of the flange. In the sketch, select the outer edge and Convert Entities. Extrude 12 mm away from the flange.','Boss'),('Spigot','Sketch on the same face. Select the bore edge, Offset Entities, 0.5 mm inward. Extrude 6 mm into the bore.','Boss'),('Bolt holes','Select all six flange hole edges, Convert Entities, Extruded Cut, Through All. No dimensions needed.','Cut')],lambda:(flg(),'low')),
 ('jigbase','Drill jig: base',['jigs','context'],'6061 Alloy',lambda **k:jbase(**k),dict(L=150,hx=120),'Open the <b>plate</b> and stretch it from 120 to 150 mm, with the holes 120 apart instead of 90. Rebuild. Read the base again without editing it.','The workpiece is your <a href="#part-plate">Slotted mounting plate</a> at its original sizes.',
  [('Base','New assembly, insert the plate. New Part on the underside of the plate. Select the bottom face outline, Offset Entities, 25 mm outward. Extrude 15 mm down.','Boss'),('Locating pins','Sketch on the base top. Three Ø10 circles, each Tangent to a plate edge: two on the long front side, 80 apart, and one at the middle of the left end. Extrude 9 mm, lower than the plate.','Boss'),('Guide posts','Two Ø12 circles, 14 out from each end and 20 off center, on opposite corners. For the end condition use Offset From Surface: 12 mm above the plate’s top face.','Boss'),('Drill clearance','Select the four plate hole edges, Offset Entities, 3 mm outward. Cut Through All the base, so the drill exits into air.','Cut')],lambda:(work(),'iso')),
 ('jigplate','Drill jig: bushing plate',['jigs','holes','context'],'6061 Alloy',lambda **k:jplate(**k),dict(L=150,hx=120),'Make the same change to the <b>plate</b>: 150 long, holes 120 apart. Rebuild and read the bushing plate again.','Work in the same assembly as <a href="#part-jigbase">Drill jig: base</a>.',
  [('Plate','New Part on the top face of the workpiece. Rectangle with each side dimensioned from the part’s edge: 25 past both ends, 5 past both long sides. Extrude 12 mm up.','Boss'),('Post holes','Two circles, Coradial with the guide posts. Cut Through All. On a real jig, add a small sliding clearance.','Cut'),('Bushing holes','Four Ø15 circles, each Concentric with a part hole. Dimension one and set the rest Equal. Cut Through All.','Cut'),('Window','Select the part’s slot edges, Offset Entities, 8 mm outward. Cut Through All, so you can see that the part is seated.','Cut')],lambda:(work(),'iso')),
 ('weldjig','Weld fixture for tube tabs',['jigs','refgeo','context'],'AISI 1020',lambda **k:wfix(**k),dict(od=32,gap=18),'Change the <b>workpiece</b>: tube Ø32 and an 18 mm gap between the tabs. The tube axis and tab hole stay put. Rebuild and read the fixture again.','Model the blue tube and tabs first, with the tube axis 40 above the origin. They are the workpiece.',
  [('Base','New Part on an assembly plane 40 below the tube axis. 180 x 90 plate, 12 thick. Its back edge is 35 behind the tube axis.','Boss'),('V blocks','Two blocks 20 x 50, centers 110 apart. Extrude Up To Surface, picking an assembly plane through the tube axis, 40 above the bottom.','Boss'),('Cut the V','Sketch on the end face: two lines at 90°, each Tangent to the tube’s outside circle, symmetric about its center. Cut Through All both blocks.','Cut'),('Tab post','Sketch on the base: a rectangle 20 deep, 25 to 45 in front of the tube axis. Its two sides are Collinear with the inner faces of the tabs, so it sets the gap. Extrude to 50 above the bottom.','Boss'),('Pin hole','Ø8, Concentric with the tab holes, through the post. A pin through both tabs and the post holds them in line.','Cut'),('Table holes','Four Ø9 through holes, 160 x 70.','Cut')],lambda:(cq.Workplane(obj=cq.Compound.makeCompound([sh(q) for q in weldwork()])),'iso'))]
def probs():
    old=[p for p in json.load(open('problems.json')) if p['level']!=5]; out=[]
    for pid,title,les,mat,fn,kw,vt,note,steps,gh in Q:
        S=fn(); rho=MAT[mat]/1e6; V=[vol(s) for s in S]; vb=vol(fn(**kw)[-1]); assert len(S)==len(steps),pid; g,view=gh(); b=bb(cq.Workplane(obj=cq.Compound.makeCompound([sh(S[-1]),sh(g)]))); st=[]
        v,t=sh(S[-1]).tessellate(.004,.03); v=np.array([p.toTuple() for p in v]); t=np.array(t); mv=abs(np.einsum('ij,ij->i',v[t[:,0]],np.cross(v[t[:,1]],v[t[:,2]])).sum()/6); print(pid,round(V[-1]*rho,2),round(vb*rho,2),'mesh err %+.3f%%'%(100*(mv/V[-1]-1)),len(S[-1].solids().vals()))
        for i,s in enumerate(S): render(f'p_{pid}{i+1}',([] if pid=='cover' and i==1 else [(g,GH)])+[(s,dict(prev=S[i-1]) if i else dict(allnew=1))],ref=b,view='iso' if pid=='cover' and i==1 else view,size=(720,500)); st.append(dict(t=steps[i][0],d=steps[i][1],f=steps[i][2],img=f'p_{pid}{i+1}',m=round(V[i]*rho,2)))
        render(f'p_{pid}',[(g,GH),S[-1]],ref=b,view=view,size=(560,390)); mesh(pid,[('Finished part',S[-1],None)])
        out.append(dict(id=pid,title=title,level=5,kind='part',les=les,mat=mat,rho=MAT[mat],ask='Mass',unit='g',a=round(V[-1]*rho,2),b=round(vb*rho,2),vary=vt,note=note,draw=pid,steps=st,mesh=1))
    P=old+out; json.dump(P,open('problems.json','w'),ensure_ascii=False)
    open(OUT+'problems.js','w').write('// Generated from the CAD models: drawings, answers and step masses all come from the same geometry.\nwindow.PROBLEMS = '+json.dumps(P,ensure_ascii=False,indent=1)+';\n')
if __name__=='__main__': drawings(); pics(); probs()
