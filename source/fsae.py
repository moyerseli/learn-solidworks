from lib import *
from parts import *
from lessons import plane,PB,K,B,OR,CB,CP,bb
from jigs import GH,ph,PH
import json,sys
R4=7850
C=lambda *p:cq.Workplane(obj=cq.Compound.makeCompound([sh(q) for q in p]))
# ---- chassis tab, coped to a tube
def tab(d=35,t=3,od=25):
    x0,y0=15,-(d-5); D=math.hypot(x0,y0); a=math.atan2(y0,x0)+math.acos(12/D); P=(12*math.cos(a),12*math.sin(a))
    a1=F(-t/2).moveTo(-x0,y0).lineTo(x0,y0).lineTo(*P).threePointArc((0,12),(-P[0],P[1])).close().extrude(t)
    b=a1.cut(F(-9,(0,-d)).circle(od/2).extrude(18)); c=b.cut(F(-9).circle(4).extrude(18)); return [a1,b,c]
# ---- threaded tube insert, axis along +X, shoulder face at x=0
def insert(L=18):
    a=R(0).circle(8).extrude(8); b=a.union(R(8).circle(6.5).extrude(L)); c=b.cut(R(-1).circle(3.4).extrude(60)); d=c.faces('>X').edges(cq.selectors.RadiusNthSelector(1)).chamfer(1); return [a,b,c,d]
# ---- spherical bearing cup, axis Y, centered on the origin
def cup(od=36):
    a=T(-10).circle(od/2).extrude(20); b=a.cut(T(-6).circle(13).extrude(20)); c=b.cut(T(-11).circle(11).extrude(20)); d=c.cut(T(10-1.5-1.3).circle(13.8).extrude(1.3)); return [a,b,c,d]
# ---- A-arm: inboard points (+-160,0), outboard (0,-oy) in the arm plane
def arm(oy=280,parts=False):
    U=[]; ins=[]; tb=[]
    for s in(-1,1):
        p=np.array([160*s,0,0.]); q=np.array([0,0,oy*1.]); d=(q-p)/np.linalg.norm(q-p); L=np.linalg.norm(q-p); pl=lambda k:cq.Plane(tuple(p+d*k),(0,1,0),tuple(d))
        t=cq.Workplane(pl(38)).circle(8).circle(6.5).extrude(L-38).cut(T(-50,(0,-oy)).circle(18).extrude(100)); tb.append(t)
        i=insert()[-1]; m=cq.Workplane(pl(30)); ang=math.degrees(math.atan2(-d[2],d[0])); ins.append(i.rotate((0,0,0),(0,1,0),ang).translate(tuple(p+d*30)))
    c=cup()[-1].translate((0,0,oy))
    if parts: return c,tb,ins
    assert vol(tb[0].intersect(tb[1]))<1e-6
    return [C(c),C(c,*tb),C(c,*tb,*ins)]
# ---- weld jig for the arm. plate bottom at y=0, arm plane at y=h
def armjig(h=40,oy=280):
    a=T(0,(0,-140)).rect(400,360).extrude(12); b=a; hs=[]
    for s in(-1,1):
        p=np.array([160*s,0,0.]); d=np.array([0,0,oy])-p; d=d/np.linalg.norm(d); c=p+d*20; ax=cq.Plane((c[0],12,c[2]),(d[0],0,d[2]),(0,1,0)); b=b.union(cq.Workplane(ax).rect(20,36).extrude(h+15-12)); hs.append(cq.Workplane(cq.Plane(tuple(p+d*-5+np.array([0,h,0])),(0,1,0),tuple(d))).circle(4.2).extrude(50))
    c=b
    for q in hs: c=c.cut(q)
    d=c.union(T(12,(0,-oy)).circle(20).extrude(h-10-12)).union(T(h-10,(0,-oy)).circle(11).extrude(15)).clean(); e=d.cut(T(h+5-20,(0,-oy)).circle(3.4).extrude(30)); f=e.cut(T(-1).pushPoints([(x,y) for x in(-185,185) for y in(25,-305)]).circle(4.5).extrude(14)); return [a,b,c,d,e,f]
# ---- brake rotor
def rotor(n=24,t=4):
    a=F(-t/2).circle(110).circle(75).extrude(t); lug=lambda k:F(-t/2).polarArray(70.5,90,360,k).rect(19,20).extrude(t).cut(F(-9).circle(1).extrude(1)) if 0 else None
    def L(ks):
        s=None
        for k in ks: q=F(-t/2).center(0,69.5).rect(20,15).extrude(t).rotate((0,0,0),(0,0,1),60*k); s=q if s is None else s.union(q)
        return s
    H=lambda ks:F(-9).pushPoints([(68*math.sin(math.radians(-60*k)),68*math.cos(math.radians(60*k))) for k in ks]).circle(4).extrude(18)
    b=a.union(L([0])).clean(); c=b.cut(H([0])); d=a.union(L(range(6))).clean().cut(H(range(6)))
    V=lambda k:F(-9).pushPoints([(r*math.cos(math.radians(360/n*i+o)),r*math.sin(math.radians(360/n*i+o))) for i in range(k) for r,o in((86,0),(98,180/n))]).circle(4).extrude(18)
    e=d.cut(V(1)); f=d.cut(V(n)); return [a,b,c,d,e,f]
# ---- simplified front upright, wheel axis Z
def upright(bore=62):
    w=lambda x,y,r:hull2(F(-7),0,0,40,x,y,r).extrude(14)
    a=w(0,105,17).union(w(0,-105,17)).clean(); b=a.union(w(-72,28,12)).union(w(-72,-28,12)).clean()
    c=b.union(F(-20).circle(42).extrude(40)).clean()
    d=c
    for s in(1,-1): d=d.union(F(-40,(0,105*s)).rect(34,40).extrude(47))
    d=d.clean(); e=d
    for s in(1,-1): e=e.cut(F(-41,(0,105*s)).rect(90,24).extrude(39))
    g=e.cut(F(-15).circle(bore/2).extrude(40)).cut(F(-30).circle(27).extrude(60))
    h=g.cut(T(-200,(0,22)).circle(4).extrude(400)) if 0 else g
    for s in(1,-1): h=h.cut(T(105*s-30,(0,22)).circle(4).extrude(60))
    h=h.cut(F(-9).pushPoints([(-72,28),(-72,-28)]).circle(4.2).extrude(20)); return [a,b,c,d,e,g,h]
def hull3(w,cs):
    P=[]
    for i in range(3):
        (x1,y1,r1),(x2,y2,r2)=cs[i],cs[(i+1)%3]; dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy); t=math.atan2(dy,dx)-math.pi/2+math.asin((r2-r1)/L)*0; k=(r1-r2)/L; ux,uy=dx/L,dy/L; nx,ny=uy,-ux; q=math.sqrt(1-k*k); n=(k*ux+q*nx,k*uy+q*ny); P.append(((x1+r1*n[0],y1+r1*n[1]),(x2+r2*n[0],y2+r2*n[1]),n))
    w=w.moveTo(*P[0][0])
    for i in range(3):
        c=cs[(i+1)%3]; n1=P[i][2]; n2=P[(i+1)%3][2]; m=(n1[0]+n2[0],n1[1]+n2[1]); h=math.hypot(*m); w=w.lineTo(*P[i][1]).threePointArc((c[0]+c[2]*m[0]/h,c[1]+c[2]*m[1]/h),P[(i+1)%3][0])
    return w.close()
# ---- rocker: pivot on the origin (axis Y), arms at sketch (L,0) and (0,60)
def rparts(L=70):
    sl=T(-13).circle(12).circle(8).extrude(26); pl=hull3(T(-13),[(0,0,18),(L,0,12),(0,60,12)]).extrude(4).cut(T(-20).circle(12).extrude(40)).cut(T(-20).pushPoints([(L,0),(0,60)]).circle(4).extrude(40)).cut(T(-20,(25,23)).circle(11).extrude(40)); return sl,pl,pl.translate((0,22,0))
def rocker(L=70):
    a,b,c=rparts(L); return [C(a),C(a,b),C(a,b,c)]
def rockerjig(L=70):
    a=T(-35).moveTo(-35,-35).lineTo(L+25,-35).lineTo(L+25,85).lineTo(-35,85).close().extrude(12); b=a.union(T(-23).pushPoints([(0,0),(L,0),(0,60)]).circle(10).extrude(10)); c=b.cut(T(-40).circle(8).extrude(60)).cut(T(-40).pushPoints([(L,0),(0,60)]).circle(4).extrude(60)); d=c.cut(T(-40).pushPoints([(x,y) for x in(-25,L+15) for y in(-25,75)]).circle(3.3).extrude(30)); return [a,b,c,d]
def rextra(L=70):
    pins=[T(-35).circle(8).extrude(56)]+[T(-35,p).circle(4).extrude(56) for p in((L,0),(0,60))]; sp=[T(-9,p).circle(10).circle(4).extrude(18) for p in((L,0),(0,60))]; return pins,sp
def rodend():
    r=T(-5).circle(11).circle(4).extrude(10).union(R(9).circle(4).extrude(24)).cut(T(-9).circle(4).extrude(18)); return r.clean()
def drawings():
    s=tab()[-1]; D=Draw(900,590,7.2); f=D.view(s,'front',(300,190),hidden=False); ph(f,[(12.5*math.cos(a/20*math.pi),-35+12.5*math.sin(a/20*math.pi)) for a in range(40)]); f.cm(0,0,12); f.cm(0,-35,12.5); f.v(-35,0,-70,-15,-12); f.v(-35,-30,60,12.5,15); f.h(-15,15,74,-32); f.rad(0,0,12,50,46); f.dia(0,0,8,205,120,'',' THRU'); f.lead(12.5*.7071,-35-12.5*.7071,60,30,'TUBE Ø25 (BLUE)\nCOPE TO MATCH'); r=D.view(s,'right',(610,190),hidden=False); r.h(-1.5,1.5,-34,12,tx=1); D.text(690,40,'SIDES ARE STRAIGHT AND TANGENT TO R12',13); D.view(s,'iso',(770,360),hidden=False,k=4); D.svg('tab')
    s=insert()[-1]; D=Draw(900,470,11); hs=s.cut(F(0).rect(200,200).extrude(50)); f=D.view(hs,'front',(130,220),hidden=False); f.hatch(s,'z',0); f.cl(-4,0,31,0); f.h(0,8,60,-8); f.h(8,26,60,-8,-6.5); f.v(-8,8,-40,0,t='Ø#'); f.v(-6.5,6.5,46,26,t='Ø#'); f.lead(18,3.4,40,-110,'Ø6.8 THRU (M8 TAP DRILL)'); f.lead(25.5,6,60,-40,'1 x 45°'); D.text(280,440,'SECTION THROUGH AXIS',13); D.view(s,'iso',(700,250),hidden=False,k=8); D.svg('insert')
    s=cup()[-1]; D=Draw(1000,520,9); hs=s.cut(F(0).rect(200,200).extrude(50)); f=D.view(hs,'front',(270,250),hidden=False); f.hatch(s,'z',0); f.cl(0,-14,0,14); f.h(-18,18,86,-10,t='Ø#'); f.h(-11,11,44,-10,t='Ø#'); f.h(-13,13,-44,10,t='Ø# BEARING BORE'); f.v(-10,10,-50,-18); f.v(-10,-6,50,18,11); f.lead(13.8,7.85,90,-30,'GROOVE Ø27.6 x 1.3 WIDE,\nTOP EDGE 1.5 BELOW THE RIM'); D.text(270,500,'SECTION THROUGH AXIS',13); D.view(s,'iso',(790,340),hidden=False,k=6); D.svg('cup')
    S=arm(); s=S[-1]; D=Draw(1000,760,1.75); t=D.view(s,'top',(400,90),hidden=False); L=math.hypot(160,280); u=(-160/L,-280/L)
    for sg in(-1,1): t.dot(160*sg,0,'#c23a00',4); t.cl(160*sg,0,0,-280)
    t.dot(0,-280,'#c23a00',4); t.h(-160,160,-46,0); t.v(-280,0,-70,-160,0); q=(160+u[0]*30,u[1]*30); t.al((160,0),q,-30); t.lead(80+8*.87,-140-8*.5,70,20,'2X TUBE Ø16 x 1.5 WALL'); q2=(160+u[0]*34+7,u[1]*34); t.lead(q2[0],q2[1],70,30,'2X TUBE INSERT, FACE 30\nFROM THE INBOARD POINT'); t.lead(18*.9,-280-18*.43,70,34,'BEARING CUP Ø36 x 20,\nCENTERED ON THE OUTBOARD POINT'); D.text(400,18,'RED DOTS ARE THE SUSPENSION POINTS',13)
    f=D.view(s,'front',(400,680),hidden=False); D.text(400,735,'EVERYTHING IS CENTERED ON ONE PLANE',13); D.text(810,735,'CUP AND INSERTS HAVE THEIR OWN DRAWINGS',13); D.view(s,'iso',(800,440),hidden=False,k=.95) if 0 else None; D.svg('arm')
    s=armjig()[-1]; A=arm(); D=Draw(1180,870,1.6); t=D.view(s,'top',(450,120),hidden=False); 
    for sg in(-1,1): t.ln([(160*sg,0),(0,-280)],'#1f5fe0',1.3,PH); t.dot(160*sg,0,'#c23a00',4)
    t.dot(0,-280,'#c23a00',4); t.h(-200,200,-34,40); t.v(-320,40,-40,-200); t.h(-185,185,30,-320,-305); t.v(-305,25,34,200,185); t.h(-160,160,-14,40) if 0 else None; t.v(0,40,80,200,160); q=(160+u[0]*30,u[1]*30); t.al((160,0),(160+u[0]*30,u[1]*30),52) if 0 else None
    t.lead(160+u[0]*20-8,u[1]*20-14,-46,70,'2X BLOCK 20 x 36, SQUARE TO THE TUBE,\nFACE 30 FROM THE POINT') if 0 else t.lead(-160-u[0]*22+6,u[1]*22-12,40,60,'2X BLOCK 20 x 36,\nSQUARE TO THE TUBE,\nFACE 30 FROM THE POINT'); t.lead(185+3,-305-3,70,24,'4X Ø9 THRU')
    f=D.view(s,'front',(450,810),hidden=False); f.v(0,12,40,200); f.v(0,40,-40,-200,-160); f.v(0,55,-84,-200,-150); f.h(-20,20,24,0) if 0 else None
    r=D.view(s,'right',(720,560),hidden=False,k=1.6) if 0 else None
    p=s.intersect(F(200).rect(90,400).extrude(120)); g=D.view(p.cut(R(0).rect(900,900).extrude(200)),'right',(1180,560),hidden=False,k=3) if 0 else None
    o=D.o; v=D.view(None,'',(800,700),k=3); ps=s.cut(R(0).rect(2000,900).extrude(400)).intersect(F(235).rect(400,200).extrude(90)).translate((0,0,-280)); w=D.view(ps,'right',(1000,560),hidden=False,k=3); w.hatch(s.intersect(F(235).rect(400,200).extrude(90)).translate((0,0,-280)),'x',0); w.h(-20,20,40,0,t='Ø#'); w.h(-11,11,-40,45,t='Ø#'); w.v(0,30,-50,-40,-20); w.v(30,45,50,11,20); w.lead(3.4,30,70,-10+0,'') if 0 else None; D.text(1000,700,'OUTBOARD POST, SECTION',13); D.text(1000,718,'Ø6.8 x 20 DEEP FROM THE TOP (M8)',13); D.text(1000,262,'BLOCKS: Ø8.4 THRU ON THE TUBE AXIS,',13); D.text(1000,280,'40 ABOVE THE PLATE BOTTOM',13); D.view(s,'iso',(1010,130),hidden=False,k=.5); D.svg('armjig')
    s=rotor()[-1]; D=Draw(1000,640,2.4); f=D.view(s,'front',(300,320),hidden=False); f.circ(0,0,68,DIM,.9,'9 3 3 3'); f.dia(0,0,220,130,24); f.dia(0,0,150,-20,150) if 0 else f.lead(75*math.cos(math.radians(-110)),75*math.sin(math.radians(-110)),30,-50,'Ø150') ; f.lead(0,68,0.1,100,'') if 0 else None; f.lead(68*.866+3,34+3,-40,30,'6X Ø8 ON Ø136,\nLUG 20 WIDE') ; f.lead(86+3,2.8,210,-60,'24X Ø8 ON Ø172'); f.lead(98*math.cos(math.radians(-7.5))+3.6,98*math.sin(math.radians(-7.5))-1.6,186,40,'24X Ø8 ON Ø196,\nTURNED 7.5°'); f.v(0,62,-0.1-0,0,0) if 0 else None; f.cm(0,0,8); f.v(0,62,-34,-10,-10)
    r=D.view(s,'right',(880,320),hidden=False,k=2.4); r.h(-2,2,40,-110,tx=-1); D.text(300,622,'LUG ENDS FLAT, 62 FROM CENTER',13); D.svg('rotor')
    s=upright()[-1]; D=Draw(1200,860,2.7); f=D.view(s,'front',(370,400),hidden=False); f.cl(0,-135,0,135); f.cl(-90,0,50,0); f.v(0,105,84,42,17); f.v(-105,0,84,17,42); f.h(-17,17,-34,125); f.v(-28,28,-60,-84,-84); f.h(-72,0,300,-28,-125) if 0 else f.h(-72,0,60,-125,-125) ; f.rad(-72,28,12,130,30,'2X '); f.dia(-72,-28,8.4,-130,60,'2X ',' THRU'); f.dia(0,0,84,-40,60); f.dia(0,0,54,20,120) if 0 else None; f.lead(17,113,40,-20,'WEB: R17 ENDS TANGENT TO\nØ80, HIDDEN BY BLOCK AND HUB')
    hs=s.cut(R(0).rect(900,900).extrude(200)); r=D.view(hs,'right',(830,400),hidden=False); r.hatch(s,'x',0); r.h(-7,40,-34,125); r.h(-20,20,30,-42) if 0 else None; r.v(93,117,-30,-7,40) if 0 else r.v(93,117,60,40,40); r.v(85,125,100,40,40); r.h(2,40,-14,93,93) if 0 else None; r.h(-7,22,30,-125,-125); r.h(-7,2,64,-125,-117) if 0 else None; r.lead(22,-100,90,30,'Ø8 THRU BOTH EARS'); r.lead(2,-105,-60,0.1,'SLOT 24 TALL,\n38 DEEP'); r.v(-31,31,-70,-20,t='Ø# x 35 DEEP'); r.lead(17.5,27,96,-34,'Ø54 THRU'); r.h(-20,20,-20,42) if 0 else None; r.lead(20,-40,60,34,'HUB 40 WIDE,\nWEB 14, BOTH CENTERED'); D.text(830,800,'SECTION ON THE CENTER PLANE',13); D.svg('upright')
    s=rocker()[-1]; D=Draw(1240,640,3.6); t=D.view(s,'top',(230,340),hidden=False); t.cm(0,0,18); t.cm(70,0,12); t.cm(0,60,12); t.h(0,70,-52,-20,-14); t.v(0,60,-40,-20,-14); t.rad(0,0,18,215,44,'',''); t.rad(70,0,12,45,46,'2X '); t.dia(70,0,8,-60,90,'2X ',' THRU'); t.dia(25,23,22,35,80); t.h(0,25,60,72,34) if 0 else None; t.lead(25,23,-0.1,-0.1,'') if 0 else None; D.text(330,610,'Ø22 HOLE IS 25 RIGHT AND 23 UP FROM THE PIVOT. OUTLINE IS TANGENT.',13)
    hs=s.cut(F(0).rect(400,200).extrude(200)); f=D.view(hs,'front',(790,220),hidden=False); f.hatch(s,'z',0); f.v(-13,13,-56,-18); f.v(-13,-9,60,82,82); f.v(-9,9,96,82,82); f.h(-12,12,-46,13,t='Ø#'); f.h(-8,8,46,-13,t='Ø#'); D.text(910,350,'SECTION THROUGH THE PIVOT AND LONG ARM',13); D.text(910,372,'SLEEVE IS FLUSH WITH BOTH PLATES',13); D.view(s,'iso',(860,540),hidden=False,k=2) ; D.svg('rocker')
    s=rockerjig()[-1]; D=Draw(1200,700,3.2); t=D.view(s,'top',(200,360),hidden=False); hull=[]
    for i in range(3): t.cm([0,70,0][i],[0,0,60][i],11)
    t.h(-35,95,-44,85); t.v(-35,85,-60,-35); t.h(0,70,-24,0,0) if 0 else None; t.h(0,95,66,-35,-35); t.h(0,70,34,-35,-35); t.v(-35,0,-30,-35,-35) if 0 else None; t.v(0,60,44,95,12); t.v(-35,0,70,95,95); t.dia(0,0,16,150,40,'',' THRU'); t.dia(70,0,8,130,60,'2X ',' THRU'); t.lead(-25+3.4,-25,46,0.1,'4X Ø6.6 THRU, 10 FROM EDGES'); t.lead(0+7,60-7,50,30,'3X BOSS Ø20 x 10')
    hs=s.cut(F(0).rect(400,200).extrude(200)); f=D.view(hs,'front',(780,250),hidden=False); f.hatch(s,'z',0); f.v(-35,-23,46,95); f.v(-35,-13,-40,-35,-10); D.text(880,400,'SECTION THROUGH THE PIVOT AND LONG ARM',13); D.view(s,'iso',(850,540),hidden=False,k=1.6); D.svg('rockerjig')
def loads():
    a=lambda x1,y1,x2,y2,c:f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="5" marker-end="url(#{"o" if c=="#e04400" else "b"})"/>'
    t=lambda x,y,s,c="#111214",z=19,an="middle":f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="{z}" fill="{c}" text-anchor="{an}">{s}</text>'
    m=''.join(f'<marker id="{i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>' for i,c in(('o','#e04400'),('b','#1f5fe0')))
    o=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440"><defs>{m}</defs><rect width="1000" height="440" fill="#fff"/>'
    for X,T1 in((250,'Cornering: force along the arm'),(750,'Braking: force across the arm')):
        o+=t(X,34,T1,z=22); br=X>500
        o+=f'<path d="M{X-120} 90L{X} 300L{X+120} 90" fill="none" stroke="#c9ccd1" stroke-width="16" stroke-linejoin="round"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="9" fill="#111214"/>' for x,y in((X-120,90),(X+120,90),(X,300)))
        if br: o+=a(X+20,300,X+130,300,'#e04400')+t(X+140,307,'F',an='start')+a(X-48,216,X-22,262,'#1f5fe0')+a(X-72,174,X-98,128,'#1f5fe0')+a(X+100,125,X+72,174,'#1f5fe0')+a(X+20,265,X+48,216,'#1f5fe0')+t(X-110,215,'1.01 F',an='end')+t(X-110,238,'pull',z=16,an='end')+t(X+110,215,'1.01 F',an='start')+t(X+110,238,'push',z=16,an='start')
        else: o+=a(X,410,X,325,'#e04400')+t(X+18,390,'F',an='start')+a(X-100,125,X-72,174,'#1f5fe0')+a(X-20,265,X-48,216,'#1f5fe0')+a(X+100,125,X+72,174,'#1f5fe0')+a(X+20,265,X+48,216,'#1f5fe0')+t(X-110,215,'0.58 F',an='end')+t(X-110,238,'push',z=16,an='end')+t(X+110,215,'0.58 F',an='start')+t(X+110,238,'push',z=16,an='start')
    open(OUT+'draw/loads.svg','w').write(o+'</svg>')
def pics():
    J=lambda p,q,c=B,w=4:([p,q],c,w); up=[(-130,210,60),(130,210,60),(0,210,280)]; lo=[(-160,0,0),(160,0,0),(0,0,280)]
    pts=lambda P,r=5:[(cq.Workplane('XY').sphere(r).translate(p),dict(color=OR,edge=OR)) for p in P]
    L=[J(up[0],up[2]),J(up[1],up[2]),J(lo[0],lo[2]),J(lo[1],lo[2]),J(up[2],lo[2],(.2,.2,.22),3),J((90,60,20),(75,60,285),(.1,.55,.25),4)]
    render('hp1',pts(up+lo+[(90,60,20),(75,60,285)]),lines=L,ref=(-170,170,-10,220,-10,300),labels=[(up[2],'Upper outboard',60,-60),(lo[2],'Lower outboard',40,60),(lo[0],'Lower inboard front',-10,80),(up[1],'Upper inboard rear',40,-60),((82,60,150),'Tie rod',90,40)])
    render('hp2',pts(lo),lines=L[2:4],planes=[(plane('T',0,-190,190,-310,30),PB)],ref=(-190,190,-10,40,-30,310),labels=[(lo[2],'Outboard point',50,50),(lo[0],'Inboard points',-30,-90)])
    c,tb,ins=arm(parts=True); rf=(-170,170,-12,12,0,296); sk=[J(lo[0],lo[2],B,3),J(lo[1],lo[2],B,3)]
    render('aa1',[(c,dict(allnew=1))],lines=sk,ref=rf); render('aa2',[c]+[(t,dict(allnew=1)) for t in tb],ref=rf)
    render('aa3',[(c,GH)]+tb,ref=(-26,26,-14,14,225,300),labels=[((9,4,263),'Coped to fit the cup',60,-90)]); r_=[]
    for s in(-1,1):
        p=np.array([160*s,0,0.]); d=np.array([0,0,280.])-p; d/=np.linalg.norm(d); r_.append(rodend().rotate((0,0,0),(0,1,0),math.degrees(math.atan2(-d[2],d[0]))).translate(tuple(p)))
    render('aa4',[c]+tb+[(i,dict(allnew=1)) for i in ins]+[(q,dict(color=CP)) for q in r_],ref=rf,labels=[((160,5,0),'Rod end threads in here',-40,-110)])
    # one corner of the car
    U=upright()[-1].translate((0,105,302)); A=arm()[-1]; Q=[A,A.translate((0,210,0))]; rr=[q.translate((0,h,0)) for q in r_ for h in(0,210)]
    render('aa5',[(U,dict(color=CB))]+Q+[(q,dict(color=CP)) for q in rr]+[(rotor()[-1].translate((0,105,340)),dict(color=(.55,.57,.6)))],view=((-1,.6,-.75),(0,1,0)),size=(980,640),ref=(-175,175,-40,225,-50,350),labels=[((0,150,300),'Upright',90,-60),((-95,210,115),'Upper A-arm',-60,-90),((-80,0,140),'Lower A-arm',-40,80),((0,215,340),'Rotor',80,-30)])
    # weld jig
    S=armjig(); g=arm()[-1].translate((0,40,0)); rj=bb(S[-1]); render('wj1',[(g,dict(color=CB)),],planes=[(plane('T',0,-200,200,-320,40),PB)],ref=rj,labels=[((-150,0,300),'Assembly plane 40 below the arm',10,70)])
    render('wj2',[(g,GH),(S[0],dict(allnew=1))],ref=rj); render('wj3',[(g,GH),(S[2],dict(prev=S[0]))],ref=rj); render('wj4',[(g,GH),(S[5],dict(prev=S[2]))],ref=rj); render('wj5',[S[5],(g,dict(color=CB))],ref=rj)
    k=(130,175,20,62,-8,40); render('wj6',[S[5],(g,dict(color=CB))],ref=(105,185,0,62,-25,75),labels=[((160-.496*30,55,.868*30),'Insert sits flat on the block',-60,-70)])
    # tabs in double shear
    tu=R(-45).circle(12.5).circle(10.5).extrude(90); tt=tab()[-1].rotate((0,0,0),(0,1,0),90).translate((0,35,0)); pr=[tt.translate((x,0,0)) for x in(-7.5,7.5)]
    re=rodend().rotate((0,0,0),(0,0,1),90).rotate((0,0,0),(0,1,0),0); re=R(-5,(0,35)).circle(11).extrude(10).union(T(44).circle(4).extrude(26)).cut(R(-9,(0,35)).circle(4).extrude(18)); bolt=R(-16,(0,35)).circle(4).extrude(32).union(R(-21,(0,35)).polygon(6,15).extrude(5)).union(R(12,(0,35)).polygon(6,15).extrude(6))
    render('tb1',[tu]+[(q,dict(allnew=1)) for q in pr]+[(re,dict(color=CP)),(bolt,dict(color=(.45,.47,.5)))],labels=[((9,20,0),'Two tabs: double shear',70,50),((0,68,0),'Rod end',-70,-20)])
    one=[pr[1],(re,dict(color=CP)),(R(-13,(0,35)).circle(4).extrude(31).union(R(-18,(0,35)).polygon(6,15).extrude(5)).union(R(12,(0,35)).polygon(6,15).extrude(6)),dict(color=(.45,.47,.5)))]; render('tb2',[tu]+one,labels=[((9,20,0),'One tab: the bolt bends',70,50)])
    w=C(A); mesh('aarm',[('Bearing cup',arm()[0],None),('Coped tubes',arm()[1],arm()[0]),('Threaded inserts',arm()[2],arm()[1])]); X=[C(S[0]),C(S[2]),C(S[4]),C(S[5]),C(S[5],g)]; a_,b_,c_=rparts(); J=rockerjig(); pins,sp=rextra(); rj=(-35,95,-35,45,-85,35); r1=(-18,82,-13,13,-72,18); BR=dict(color=(.80,.66,.32)); BL=dict(color=CB)
    render('rk1',[(a_,dict(allnew=1))],ref=r1,labels=[((0,13,0),'Sleeve on the origin',60,-60)]); render('rk2',[a_,(b_,dict(allnew=1))],ref=r1); render('rk3',[a_,b_,(c_,dict(allnew=1))],ref=r1)
    e=30; render('rk0',[a_,b_.translate((0,-e,0)),c_.translate((0,e,0))],lines=[([(0,-60,0),(0,65,0)],K,1.5)],ref=(-18,82,-45,45,-72,18),labels=[((0,13,12),'Pivot sleeve',-90,10),((60,43,0),'Side plate (x2)',50,-50)])
    W=[(a_,BL),(b_,BL),(c_,BL)]; g=C(a_,b_,c_)
    render('rj1',W,planes=[(plane('T',-23,-35,95,-85,35),PB)],ref=rj,labels=[((50,-23,30),'Plane 10 below the rocker',50,50)])
    render('rj2',[(g,GH),(J[0],dict(allnew=1))],ref=rj); render('rj3',[(g,GH),(J[1],dict(prev=J[0]))],ref=rj); render('rj4',[(J[3],dict(prev=J[1]))],ref=rj)
    render('rj5',[J[3]]+[(p,BR) for p in pins]+[(p,dict(allnew=1)) for p in sp],ref=rj,labels=[((0,21,0),'Ø16 pin',-60,-40),((70,5,0),'18 mm spacer sleeve',60,-60)])
    render('rj6',[J[3]]+[(p,BR) for p in pins]+[(p,dict(color=OR)) for p in sp]+W,ref=rj); up=[(b_,14),(sp[0],30),(sp[1],30),(a_,46),(c_,62)]
    render('rj7',[J[3]]+[(p,BR) for p in pins]+[(q.translate((0,h,0)),dict(color=OR) if q in sp else BL) for q,h in up],ref=(-35,95,-35,85,-85,35),labels=[((85,-23,0),'Jig base',40,40),((60,1,0),'1. Bottom plate',80,20),((70,38,0),'2. Spacers',80,-10),((0,59,0),'3. Sleeve',-110,-10),((40,75,0),'4. Top plate',80,-50)])
    Xr=[C(a_),C(a_,b_),C(a_,b_,c_),C(a_,b_,c_,J[3]),C(a_,b_,c_,J[3],*pins,*sp)]; mesh('rockerasm',[(n,q,Xr[i-1] if i else None) for i,(n,q) in enumerate(zip(('Pivot sleeve','Bottom plate','Top plate: assembly done','Jig base built under it','Pins and spacers'),Xr))])
    mesh('armjigasm',[(n,s,X[i-1] if i else None) for i,(n,s) in enumerate(zip(('Base plate','Inboard blocks','Outboard post','Table holes','A-arm in place'),X))])
B1='AISI 4130 Steel'
Q=[('tab','Chassis tab',['fsaeparts','relations'],tab,dict(d=45),'Move the hole to 45 mm from the tube center.','',[('Outline','Front Plane: R12 arc centered on the origin, a flat base 30 wide and 30 below it, joined by two lines Tangent to the arc. Extrude 3 mm, Mid Plane.','Boss-Extrude'),('Cope','Circle Ø25, centered 35 below the origin. Cut Through All, Both. This is the tube the tab gets welded to.','Cut-Extrude'),('Bolt hole','Ø8 on the origin. Cut Through All, Both.','Cut-Extrude')],None),
('insert','Threaded tube insert',['fsaeparts','revolve'],insert,dict(L=25),'Make the spigot 25 mm long instead of 18.','',[('Shoulder','Ø16 x 8, the same size as the tube outside.','Boss-Extrude'),('Spigot','Ø13 x 18. It slides inside a Ø16 x 1.5 tube.','Boss-Extrude'),('Tap drill','Ø6.8 all the way through, ready for an M8 tap.','Cut-Extrude'),('Lead-in','1 mm x 45° chamfer on the outside of the spigot end.','Chamfer')],None),
('cup','Spherical bearing cup',['fsaeparts','revolve'],cup,dict(od=40),'Make the outside Ø40 for a thicker wall.','',[('Blank','Ø36 x 20, Mid Plane. You can also do the whole cup as one revolve.','Boss-Extrude'),('Bearing bore','Ø26, 16 deep from the top.','Cut-Extrude'),('Lip','Ø22 through. The 4 mm lip left at the bottom stops the bearing.','Cut-Extrude'),('Snap ring groove','Ø27.6 x 1.3 wide, with its top edge 1.5 below the rim. Revolved Cut.','Cut-Revolve')],None),
('rocker','Suspension rocker (assembly)',['asmjig','mates','assemblies'],rocker,dict(L=85),'Lengthen the long arm from 70 to 85 mm on the side plate. Both copies should update.','An assembly of three parts: one sleeve and two copies of the same side plate.',[('Pivot sleeve','Its own part: Ø24 outside, Ø16 inside, 26 long, Mid Plane. Put its origin on the assembly origin.','Component'),('First side plate','Its own part: outline tangent to R18, R12 and R12, 4 mm thick, with Ø24, 2X Ø8 and Ø22 holes. Mate it Concentric with the sleeve and Coincident with the sleeve’s end face.','Component'),('Second side plate','Insert the same plate again. Concentric with the sleeve, Coincident with the other end face, and Concentric at one arm hole so the two plates line up.','Component')],None),
('rockerjig','Rocker weld jig: base',['asmjig','jigs','context'],rockerjig,dict(L=85),'The rocker’s long arm grows from 70 to 85 mm. The plate still ends 25 past the arm hole.','Build it inside your <a href="#part-rocker">Suspension rocker</a> assembly, so its holes come from the rocker’s holes. Weigh only the jig base.',[('Base plate','On a plane 10 below the rocker. 12 thick, going down. The edges sit 35 and 25 past the holes.','Boss-Extrude'),('Bosses','Three Ø20 circles, Concentric with the rocker’s holes. Extrude Up To Surface: the bottom face of the rocker.','Boss-Extrude'),('Pin holes','Ø16 at the pivot and Ø8 at each arm, through everything.','Cut-Extrude'),('Table holes','Four Ø6.6 holes, 10 in from the edges.','Cut-Extrude')],lambda:rocker()[-1]),
('arm','Lower A-arm',['aarm','weldments','mates'],arm,dict(oy=310),'Move the outboard point out to 310 mm. The tubes and copes should update by themselves.','Uses your <a href="#part-cup">Spherical bearing cup</a> and <a href="#part-insert">Threaded tube insert</a> at their original sizes.',[('Cup on the point','Sketch the three points first. Place the cup with its center on the outboard point.','Component'),('Tubes','Ø16 x 1.5 along each line, starting 38 from the inboard point (30 to the insert face, plus the 8 shoulder). End them with Up To Surface on the outside of the cup, which copes them.','Boss-Extrude'),('Inserts','One in each tube end, shoulder tight against the tube.','Component')],None),
('armjig','A-arm weld jig',['aarmjig','jigs','context'],armjig,dict(h=60),'Raise the arm plane from 40 to 60 mm above the plate bottom, for more torch room. Everything except the plate grows with it.','Build it around your <a href="#part-arm">Lower A-arm</a>. The arm’s center plane sits 40 above the bottom of the plate.',[('Base plate','Plane 40 below the arm. 400 x 360 plate, 12 thick, with its inboard edge 40 behind the inboard points.','Boss-Extrude'),('Inboard blocks','Rectangle 20 x 36, square to each tube. Its front face touches the insert’s end face. Extrude to 15 above the arm plane.','Boss-Extrude'),('Bolt holes','Ø8.4, Concentric with each insert. An M8 bolt pulls the insert tight against the block.','Cut-Extrude'),('Outboard post','Ø40 up to the bottom face of the cup, then Ø22 x 15 to locate the cup.','Boss-Extrude'),('Clamp thread','Ø6.8 x 20 deep in the top of the post, for an M8 clamp bolt.','Cut-Extrude'),('Table holes','Four Ø9 holes on 370 x 330.','Cut-Extrude')],lambda:arm()[-1].translate((0,40,0))),
('rotor','Brake rotor',['fsaeparts','patterns'],rotor,dict(n=18),'Use 18 instances in the vent pattern instead of 24. The outer row then turns 10°, half a step.','',[('Ring','Ø220 and Ø150 circles. Extrude 4 mm, Mid Plane.','Boss-Extrude'),('One lug','20 wide, with a flat end 62 from the center. Merge it into the ring.','Boss-Extrude'),('Lug hole','Ø8, 68 from the center.','Cut-Extrude'),('Pattern the lug','Circular Pattern of both features, 6 instances.','CirPattern'),('Two vent holes','Ø8 at radius 86, and Ø8 at radius 98 turned half a step (7.5°).','Cut-Extrude'),('Pattern the vents','Circular Pattern, 24 instances.','CirPattern')],None),
('upright','Front upright (simplified)',['fsaeparts','extrude','relations'],upright,dict(bore=68),'Open the bearing bore to Ø68. The Ø54 lip hole stays.','A simplified practice part with no steering arm. It is not a finished design for a car.',[('Main web','Front Plane: Ø80 circle on the origin joined by tangent lines to R17 arcs 105 above and below. Extrude 14, Mid Plane.','Boss-Extrude'),('Caliper arms','Two more tangent links to R12 arcs at 72 across, 28 up and 28 down. Extrude 14, Mid Plane.','Boss-Extrude'),('Hub','Ø84 x 40, Mid Plane. It is 2 mm bigger all around than the web circle, so no faces line up by accident.','Boss-Extrude'),('Clevis blocks','34 x 40 blocks centered on the two arc centers. From the front of the web back to 40 behind center.','Boss-Extrude'),('Slots','24 tall, 38 deep from the back, so the A-arm’s bearing cup fits between two ears.','Cut-Extrude'),('Bearing bore','Ø62 x 35 deep from the front, then Ø54 through to leave a lip.','Cut-Extrude'),('Holes','Ø8 down through both ears of each clevis, 22 behind center. Ø8.4 in each caliper arm.','Cut-Extrude')],None)]
def probs():
    old=[p for p in json.load(open('problems.json')) if p['level']!=6]; out=[]
    for pid,title,les,fn,kw,vt,note,steps,gh in Q:
        mat='6061 Alloy' if pid in('armjig','upright') else 'AISI 1020' if pid=='rockerjig' else B1; dens={'6':2700}.get(mat[0],7900 if mat=='AISI 1020' else R4); rho=dens/1e6; S=fn(); V=[vol(s) for s in S]; vb=vol(fn(**kw)[-1]); assert len(S)==len(steps),(pid,len(S)); g=gh() if gh else None; b=bb(C(S[-1],g) if g else C(S[-1])); st=[]
        mv=0
        for so in S[-1].solids().vals():
            v,t=so.tessellate(.004,.03); v=np.array([p.toTuple() for p in v]); t=np.array(t); mv+=abs(np.einsum('ij,ij->i',v[t[:,0]],np.cross(v[t[:,1]],v[t[:,2]])).sum()/6)
        print(pid,round(V[-1]*rho,2),round(vb*rho,2),'mesh %+.3f%%'%(100*(mv/V[-1]-1)),'solids',len(S[-1].solids().vals()),[round(x*rho,2) for x in V])
        view={'upright':((-.8,.55,-1),(0,1,0)),'insert':((-1,.7,1),(0,1,0)),'rotor':((.6,.4,1),(0,1,0))}.get(pid,'iso')
        for i,s in enumerate(S): render(f'p_{pid}{i+1}',([(g,GH)] if g else [])+[(s,dict(prev=S[i-1]) if i else dict(allnew=1) if g or pid in('arm','rocker') else {})],lines=[([(-160,0,0),(0,0,280),(160,0,0)],B,3)] if pid=='arm' and i==0 else [],ref=b,view=view,size=(720,500)); st.append(dict(t=steps[i][0],d=steps[i][1],f=steps[i][2],img=f'p_{pid}{i+1}',m=round(V[i]*rho,2)))
        render(f'p_{pid}',([(g,GH)] if g else [])+[S[-1]],ref=b,view=view,size=(560,390)); mesh(pid,[('Finished part',S[-1],None)])
        o=dict(id=pid,title=title,level=6,kind='part',les=les,mat=mat,rho=dens,ask='Mass',unit='g',a=round(V[-1]*rho,2),b=round(vb*rho,2),vary=vt,draw=pid,steps=st,mesh=1); 
        if note: o['note']=note
        out.append(o)
    for p in old: # straight lines from top of arc to top of arc, no Tangent relations: 2601.3 and 3241.3
        if p['id']=='sketch3':
            nt=lambda c:math.pi/2*(400+144)+c*32-math.pi/4*(22**2+12**2); p['tol']=.2; p['hint']=[[round(nt(70),1),'a'],[round(nt(90),1),'b']]; p['hintt']='Your two slanted lines are not tangent to the arcs. Add a Tangent relation between each line and both arcs, four in total.'
            p['steps'][1]['d']='Draw two lines, each with a Tangent relation to both circles: four in total. If the lines stay blue, one is missing. Then trim the inner arcs away.'
    P=old+out; json.dump(P,open('problems.json','w'),ensure_ascii=False)
    open(OUT+'problems.js','w').write('// Generated from the CAD models: drawings, answers and step masses all come from the same geometry.\nwindow.PROBLEMS = '+json.dumps(P,ensure_ascii=False,indent=1)+';\n')
if __name__=='__main__':
    for f in (sys.argv[1:] or ['drawings','loads','pics','probs']): globals()[f]()
