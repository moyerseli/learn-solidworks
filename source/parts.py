from lib import *
import sys
MAT={'AISI 1020':7900,'1060 Alloy':2700,'6061 Alloy':2700,'Plain Carbon Steel':7800,'ABS':1020,'AISI 304':8000}
def hull2(w,x1,y1,r1,x2,y2,r2):
    """tangent link between two circles, as points for a sketch: returns wire on workplane w"""
    d=math.dist((x1,y1),(x2,y2)); a=math.atan2(y2-y1,x2-x1); b=math.acos((r1-r2)/d)
    P=lambda x,y,r,t:(x+r*math.cos(t),y+r*math.sin(t))
    return w.moveTo(*P(x1,y1,r1,a+b)).lineTo(*P(x2,y2,r2,a+b)).threePointArc(P(x2,y2,r2,a),P(x2,y2,r2,a-b)).lineTo(*P(x1,y1,r1,a-b)).threePointArc(P(x1,y1,r1,a+math.pi),P(x1,y1,r1,a+b)).close()
def p_plate(sw=20,t=12):
    a=T().rect(120,80).extrude(t); b=a.edges('|Y').fillet(12)
    c=b.cut(T(-1).slot2D(40+sw,sw).extrude(t+2)); d=c.cut(T(-1).rect(90,50,forConstruction=True).vertices().circle(5).extrude(t+2)); return [a,b,c,d]
def d_plate():
    s=p_plate()[-1]; D=Draw(1000,640,3.6); v=D.view(s,'top',(330,240)); t=v
    v.h(-60,60,-34,40); v.v(-40,40,-34,-60); v.h(-45,45,42,-40); v.v(-25,25,34,60)
    v.h(-20,20,-62,40,t='#') if 0 else None
    for x in(-45,45):
        for y in(-25,25): v.cm(x,y,5)
    v.cm(-20,0,10); v.cm(20,0,10); v.dia(45,25,10,40,84,'4X '); v.rad(-48,-28,12,225,46,'4X '); v.h(-20,20,-16,10); v.v(-10,10,26,30)
    f=D.view(s,'front',(330,570)); f.v(0,12,34,60); D.view(s,'iso',(800,330),hidden=False,k=2.1)
    return D
def p_lbr(hd=24):
    a=T().rect(80,50).extrude(12)
    b=a.union(R(-40).moveTo(-25,0).lineTo(25,0).lineTo(25,55).threePointArc((0,80),(-25,55)).close().extrude(12)).clean()
    c=b.cut(R(-41,(0,55)).circle(hd/2).extrude(14)); d=c.cut(T(-1).pushPoints([(15,-13),(15,13)]).circle(5.5).extrude(14))
    e=d.edges(cq.selectors.NearestToPointSelector((-28,12,0))).fillet(6); return [a,b,c,d,e]
def d_lbr():
    s=p_lbr()[-1]; D=Draw(1000,680,3.4); f=D.view(s,'front',(240,560)); f.h(-40,40,46); f.v(0,12,40,40); f.h(-40,-28,-26,80,tx=1); f.rad(-22,18,6,225,70,inside=True)
    r=D.view(s,'right',(560,560)); r.h(-25,25,46); r.v(0,55,60,25,0); r.cm(0,55,12); r.dia(0,55,24,205,86); r.rad(0,55,25,50,40)
    t=D.view(s,'top',(240,170)); t.h(-40,15,-36,25,13); t.v(-13,13,40,40,15); t.cm(15,13,5.5); t.cm(15,-13,5.5); t.dia(15,-13,11,-60,70,'2X ',' THRU')
    D.view(s,'iso',(800,300),hidden=False,k=2.2); return D
def p_step(w=50):
    a=F(-w/2).polyline([(0,0),(90,0),(90,20),(50,20),(30,45),(0,45)]).close().extrude(w)
    b=a.cut(R(-1).rect(20,20).extrude(92)); c=b.cut(T(-1).center(70,0).circle(7).extrude(30)); d=c.cut(T(33,(15,0)).circle(5).extrude(20)); return [a,b,c,d]
def d_step():
    s=p_step()[-1]; D=Draw(1000,680,3.4); f=D.view(s,'front',(130,560)); f.h(0,90,66); f.h(50,90,34,0) ; f.h(0,30,-28,45); f.v(0,45,-34,0); f.v(0,20,36,90); 
    r=D.view(s,'right',(620,560)); r.h(-25,25,66); r.h(-10,10,30); r.v(0,10,44,25,10)
    t=D.view(s,'top',(130,210)); t.h(0,70,-60,25,0); t.h(0,15,-28,25,0); t.cm(70,0,7); t.cm(15,0,5); t.dia(70,0,14,-50,74,'',' THRU'); t.dia(15,0,10,-60,100,'',' x 12 DEEP')
    D.text(620,665,'HOLES AND SLOT ON THE CENTER PLANE',12); D.view(s,'iso',(720,310),hidden=False,k=2.2); return D
def p_shaft(L=50):
    a=F().polyline([(0,0),(0,20),(30,20),(30,15),(30+L,15),(30+L,10),(70+L,10),(70+L,0)]).close().revolve(360,(0,0,0),(1,0,0))
    b=a.cut(F().polyline([(30+L-3,20),(30+L,20),(30+L,13),(30+L-3,13)]).close().revolve(360,(0,0,0),(1,0,0)))
    c=b.cut(T(11).center(55,0).slot2D(30,8).extrude(10)); d=c.faces('<X or >X').edges().chamfer(2); return [a,b,c,d]
def d_shaft():
    s=p_shaft()[-1]; D=Draw(1000,660,5.2); f=D.view(s,'front',(110,440)); f.cl(-6,0,126,0)
    f.h(0,30,40,-20,-15); f.h(30,80,40,-15); f.h(80,120,40,-15,-10); f.h(0,120,76,-20,-10)
    f.v(-20,20,-46,0,t='Ø#'); f.v(-15,15,0,37,37,t='') if 0 else None
    f.lead(35,-15,40,20,'Ø30') if 0 else None
    f.v(-10,10,36,120,t='Ø#'); f.lead(66,15,14,-66,'Ø30'); f.h(77,80,-46,15,tx=1); f.lead(78.5,-13,-60,-0.1,'Ø26') if 0 else None; f.lead(78.6,13,62,-12,'Ø26 GROOVE'); f.lead(1,19,26,-34,'2X 2 x 45°')
    t=D.view(s,'top',(110,170)); t.cl(-6,0,126,0); t.h(40,70,-112,4); t.v(-4,4,1,70) if 0 else None; t.h(30,40,-55,15,4); t.lead(70,0,120,-108,'KEYWAY 8 WIDE,\nBOTTOM 11 FROM AXIS')
    return D
def p_flange(n=6):
    a=T().circle(70).extrude(16); b=a.union(T(16).circle(35).extrude(29)).clean(); c=b.cut(T(-1).circle(25).extrude(60))
    d=c.edges('%CIRCLE').edges(cq.selectors.BoxSelector((-99,15.9,-99),(99,16.1,99))).filter(lambda e:abs(e.radius()-35)<.01).fillet(6)
    e=d.cut(T(-1).center(55,0).circle(7).extrude(20)); f=d.cut(T(-1).polarArray(55,0,360,n).circle(7).extrude(20)); return [a,b,c,d,e,f]
def d_flange():
    s=p_flange()[-1]; D=Draw(1000,640,2.9); t=D.view(s,'top',(255,300)); t.cm(0,0,70); t.circ(0,0,55,DIM,.9,'9 3 3 3')
    for i in range(6): a=math.radians(60*i); t.cm(55*math.cos(a),55*math.sin(a),7)
    t.dia(27.5,47.63,14,50,64,'6X ',' THRU EQ SP'); t.dia(0,0,110,-105,92,'',' B.C.'); t.dia(0,0,140,120,30)
    half=s.cut(F(0).rect(400,400).extrude(200)); f=D.view(half,'front',(700,600),hidden=False); f.hatch(s,'z',0); f.cl(0,-6,0,52); f.h(-25,25,-34,45,t='Ø#'); f.h(-35,35,-62,45,t='Ø#'); f.v(0,16,30,70); f.v(0,45,-34,-70,-35); f.rad(41,22,6,225,58,inside=True)
    D.text(700,632,'SECTION THROUGH AXIS',12); D.view(s,'iso',(720,250),hidden=False,k=1.75); return D
def p_pulley(bore=25):
    g=17/2; bt=g-15*math.tan(math.radians(19))
    a=F().polyline([(-15,0),(-15,60),(-g,60),(-bt,45),(bt,45),(g,60),(15,60),(15,0)]).close().revolve(360,(0,0,0),(1,0,0))
    b=a.cut(R(7).circle(40).circle(25).extrude(9)); c=b.cut(R(-16).circle(40).circle(25).extrude(9))
    d=c.cut(R(-20).circle(bore/2).extrude(40)); e=d.cut(R(-20,(0,(bore/2+3.3)/2)).rect(8,bore/2+3.3).extrude(40)); return [a,b,c,d,e]
def d_pulley():
    s=p_pulley()[-1]; D=Draw(1000,640,3.6); r=D.view(s,'right',(300,310),hidden=False); r.cm(0,0,60)
    r.dia(0,0,120,135,24); r.dia(0,0,80,-140,130); r.dia(0,0,50,-35,180); r.dia(0,0,25,205,190); r.v(-12.5,15.8,250,0,0); r.h(-4,4,-205,15.8)
    half=s.cut(F(0).rect(400,400).extrude(200)); f=D.view(half,'front',(700,310),hidden=False); f.hatch(s,'z',0); f.cl(-22,0,22,0)
    f.h(-15,15,40,-60); f.h(-8.5,8.5,-28,60); f.v(45,60,66,15,8.5) ; f.h(7,15,70,-40,-60) if 0 else None; f.lead(11,-30,80,26,'8 DEEP RECESS\nBOTH SIDES'); 
    X,Y=f.p(0,45); D.text(700,250,''); f.lead(-6,52.7,-60,-30,'38°\nGROOVE'); D.text(700,600,'SECTION THROUGH AXIS',12); return D
def p_clevis(gap=20):
    a=T(-60).circle(12).extrude(35); b=a.union(T(-25).rect(50,40).extrude(25)).clean()
    c=b.union(R(-25).moveTo(-20,-25).lineTo(20,-25).lineTo(20,0).threePointArc((0,20),(-20,0)).close().extrude(50)).clean()
    d=c.cut(F(-30).rect(gap,1).extrude(0.001)) if 0 else c.cut(F(-30,(0,1)).rect(gap,38).extrude(60)); e=d.cut(R(-30).circle(8).extrude(60)); f=e.faces('<Y').edges().chamfer(2); return [a,c,d,e,f]
def d_clevis():
    s=p_clevis()[-1]; D=Draw(1000,640,4.6); f=D.view(s,'front',(230,220)); f.cl(0,-64,0,24); f.cl(-30,0,30,0); f.h(-25,25,-40,20); f.h(-10,10,-14,20); f.v(-25,-18,-36,-25,-10) if 0 else None
    f.v(-60,-25,-44,-12,-25); f.h(-12,12,44,-60,t='Ø#'); f.v(-18,0,46,25,25) ; f.v(-25,0,-70,-25); f.lead(11,-59,60,24,'2 x 45°')
    r=D.view(s,'right',(600,220)); r.cm(0,0,20); r.rad(0,0,20,50,46); r.dia(0,0,16,215,110); r.h(-20,20,201,-25)
    D.view(s,'iso',(860,440),hidden=False,k=2.6); return D
def p_pillow(bore=40):
    a=T().rect(140,50).extrude(16); b=a.union(F(-25).moveTo(-32,0).lineTo(32,0).lineTo(32,56).threePointArc((0,88),(-32,56)).close().extrude(50)).clean()
    c=b.cut(F(-26,(0,56)).circle(bore/2).extrude(60)); rib=F(-5).polyline([(-62,16),(-32,16),(-32,46)]).close().extrude(10); rib2=F(-5).polyline([(62,16),(32,16),(32,46)]).close().extrude(10)
    # ribs sit between the hole and the housing
    d=c.union(rib).clean(); e=d.union(rib2).clean(); return [a,b,c,d,e]
def p_pillow2(bore=40):
    S=p_pillow(bore); h=S[-1]
    pts=[(x,y) for x in(-55,55) for y in(-16,16)]; g=h.cut(T(-1).pushPoints(pts).circle(4.5).extrude(20)).cut(T(11).pushPoints(pts).circle(7.5).extrude(10)); return S+[g]
def d_pillow():
    s=p_pillow2()[-1]; D=Draw(1000,700,2.9); f=D.view(s,'front',(300,600)); f.h(-70,70,46); f.v(0,16,34,70); f.v(0,56,64,70,0); f.cm(0,56,20); f.dia(0,56,40,150,130); f.rad(0,56,32,40,46); f.h(-62,-32,-24,46,16) if 0 else None; f.v(16,46,-104,-32); f.h(-62,62,20,0) if 0 else None; f.h(32,62,-50,46,16)
    r=D.view(s,'right',(690,600)); r.h(-25,25,46); r.h(-5,5,-24,46) 
    t=D.view(s,'top',(300,190)); t.h(-55,55,-40,25,16); t.v(-16,16,-40,-70,-55); t.lead(55+7.5*.7,16+7.5*.7,40,-26,'4X Ø9 THRU\nCBORE Ø15 x 5 DEEP')
    for x in(-55,55):
        for y in(-16,16): t.cm(x,y,7.5)
    D.view(s,'iso',(850,330),hidden=False,k=1.7); return D
A2=110
def p_bell(L=80):
    ex,ey=60*math.cos(math.radians(A2)),60*math.sin(math.radians(A2))
    a=hull2(F(-5),0,0,22,L,0,14).extrude(10); b=a.union(hull2(F(-5),0,0,22,ex,ey,14).extrude(10)).clean()
    m=math.radians(A2/2); c=b.edges('|Z').edges(cq.selectors.NearestToPointSelector((28*math.cos(m),28*math.sin(m),0))).fillet(15)
    d=c
    for z,g in((5,1),(-5,-1)): d=d.union(F(z).circle(22).extrude(6*g)).union(F(z,(L,0)).circle(14).extrude(3*g)).union(F(z,(ex,ey)).circle(14).extrude(3*g))
    d=d.clean()
    e=d.cut(F(-20).circle(12).extrude(40)).cut(F(-20,(L,0)).circle(6).extrude(40)).cut(F(-20,(ex,ey)).circle(6).extrude(40)); return [a,b,c,d,e]
def d_bell():
    s=p_bell()[-1]; ex,ey=60*math.cos(math.radians(A2)),60*math.sin(math.radians(A2)); D=Draw(1000,640,3.9); f=D.view(s,'front',(200,390),hidden=False)
    f.cl(-28,0,102,0); f.cl(-8*math.cos(math.radians(A2)),-30,ex*1.35,ey*1.35) if 0 else f.cl(0,0,ex*1.4,ey*1.4); f.cl(0,-28,0,28); f.cm(80,0,14); f.cm(ex,ey,14); f.h(0,80,120,-22,-14); f.al((0,0),(ex,ey),-100,'#')
    f.ang(0,0,140,0,A2); f.dia(0,0,24,215,110); f.dia(0,0,44,-60,60); f.dia(80,0,12,-50,90,'2X '); f.dia(80,0,28,40,40,'2X '); mm=math.radians(A2/2)
    fc=[q for q in p_bell()[2].faces('%CYLINDER').vals() if abs(q._geomAdaptor().Cylinder().Radius()-15)<.01][0].Center(); f.lead(fc.x,fc.y,70,-60,'R15')
    r=D.view(s,'right',(700,390)); r.h(-5,5,-60,76); r.h(-8,8,-30,70.4); r.h(-11,11,40,-22); D.text(700,556,'ALL SYMMETRIC',12); D.text(700,572,'ABOUT MID-PLANE',12)
    D.view(s,'iso',(870,250),hidden=False,k=1.7); return D
def p_box(t=2.5):
    a=T().rect(120,80).extrude(40); b=a.edges('|Y').fillet(10); c=b.faces('<Y').edges().fillet(4); d=c.faces('>Y').shell(-t)
    pts=[(x,y) for x in(-46,46) for y in(-26,26)]; e=d.union(T(t).pushPoints(pts).circle(4).extrude(30-t)).clean(); f=e.cut(T(18).pushPoints(pts).circle(1.5).extrude(20))
    g=f.cut(F(30).pushPoints([(-24+12*i,20) for i in range(5)]).slot2D(20,4,90).extrude(20)); return [a,b,c,d,e,f,g]
def d_box():
    s=p_box()[-1]; D=Draw(1000,700,3.1); t=D.view(s,'top',(310,210),hidden=False); t.h(-60,60,-50,40); t.v(-40,40,-40,-60); t.h(-46,46,30,-40,-26); t.v(-26,26,30,60,46); t.rad(50,30,10,45,30,'4X ')
    for x in(-46,46):
        for y in(-26,26): t.cm(x,y,4)
    t.dia(-46,26,8,-50,60,'4X '); t.dia(46,-26,3,160,90,'4X ',' x 12 DEEP')
    f=D.view(s,'front',(310,590),hidden=False); f.v(0,40,-108,-60); f.h(-24,-12,30,10,t='4X #',tx=0) if 0 else None; f.v(10,30,-145.6,-24); f.v(0,10,-72,-60); f.h(-24,-12,-34,40,30); f.lead(24,30,40,-56,'5X SLOT 4 WIDE,\n20 OVERALL, 12 PITCH'); f.rad(56,4,4,-45,30,'',' BASE'); D.text(310,672,'SLOT ROW CENTERED ON WIDTH',12)
    half=s.cut(R(0).rect(400,400).extrude(200)); r=D.view(half,'right',(735,590),hidden=False); r.hatch(s,'x',0); r.lead(38.75,22,60,-30,'2.5 WALL'); r.h(-40,40,40); r.v(0,30,-60,-30) if 0 else None; D.text(735,672,'SECTION AT CENTER. BOSS TOPS 30 ABOVE BASE',12)
    D.view(s,'iso',(830,250),hidden=False,k=1.6); return D
def ramp(L=60,ang=45,t=12): 
    a=math.radians(ang); return a
def p_angle(ang=45):
    a=math.radians(ang); t=12; L=65; u=(math.cos(a),math.sin(a)); n=(-math.sin(a),math.cos(a))
    # outer(lower) line: (0,0)->(70,0)->along u for L ; inner offset by t
    P0,P1=(0,0),(70,0); P2=(70+L*u[0],L*u[1]); P3=(P2[0]+t*n[0],P2[1]+t*n[1]); k=t*math.tan(a/2); P4=(70-k,t); P5=(0,t)
    s1=F(-25).polyline([P0,P1,P2,P3,P4,P5]).close().extrude(50); c=L-25 # hole 25 from the tip
    C=(70+c*u[0]+t*n[0],c*u[1]+t*n[1]); pl=cq.Plane((C[0],C[1],0),(u[0],u[1],0),(n[0],n[1],0))
    s2=s1.union(cq.Workplane(pl).circle(17).extrude(8)).clean(); s3=s2.cut(cq.Workplane(pl).circle(10).extrude(50,both=True)); s4=s3.cut(T(-1).pushPoints([(20,-13),(20,13)]).circle(4.5).extrude(20)); return [s1,s2,s3,s4],P2,P3,C,u,n
def d_angle():
    S,P2,P3,C,u,n=p_angle(); s=S[-1]; D=Draw(1000,660,3.8); f=D.view(s,'front',(110,340)); f.h(0,70,46); f.v(0,12,-36,0); f.al((70,0),P2,88); f.ang(70,0,64,0,45,'45°',20); f.cl(70,0,105,0)
    B=(C[0]+8*n[0],C[1]+8*n[1]); f.al(P2,(P2[0]-25*u[0],P2[1]-25*u[1]),-34); Q=(C[0]+17*u[0],C[1]+17*u[1]); f.al((Q[0]-34*u[0],Q[1]-34*u[1]),(Q[0]-34*u[0]+8*n[0],Q[1]-34*u[1]+8*n[1]),-26,'#') if 0 else None
    f.lead(C[0]-17*u[0]+4*n[0],C[1]-17*u[1]+4*n[1],-60,-50,'BOSS Ø34\n8 HIGH'); f.lead(C[0]+8*n[0],C[1]+8*n[1],-50,-46,'Ø20 THRU'); e1=(B[0],B[1]); f.cl(C[0]+16*n[0],C[1]+16*n[1],C[0]-20*n[0],C[1]-20*n[1])
    t=D.view(s,'top',(110,570)) if 0 else None
    t=D.view(s,'bottom',(600,510),hidden=False,k=2.9); t.h(0,20,-50,25,13); t.v(-25,25,-40,0); t.v(-13,13,-16,0,20) if 0 else None; t.cm(20,13,4.5); t.cm(20,-13,4.5); t.v(-13,13,60,20) ; t.dia(20,-13,9,-70,62,'2X ',' THRU'); D.text(770,650,'VIEW FROM BELOW',12)
    D.view(s,'iso',(690,280),hidden=False,k=2.1); return D
def frust(b,t,h,y0): return T(y0).rect(*b).workplane(offset=h).rect(*t).loft(combine=True)
def p_hopper(H=90):
    a=T(6).rect(100,80).workplane(offset=H).rect(40,40).loft(combine=True); b=a.union(T(6+H).rect(40,40).extrude(20)).clean()
    c=b.faces('<Y or >Y').shell(-3); d=c.union(T(0).rect(130,110).rect(100,80).extrude(6)) 
    inner=c.faces('<Y').val(); w=[x.BoundingBox() for x in inner.innerWires()]
    d=c.union(T().rect(130,110).rect(w[0].xlen,w[0].zlen).extrude(6)).clean()
    e=d.cut(T(-1).rect(114,94,forConstruction=True).vertices().circle(4.5).extrude(8)); return [a,b,c,d,e],w[0]
def d_hopper():
    S,w=p_hopper(); s=S[-1]; D=Draw(1000,770,2.4); half=s.cut(F(0).rect(400,400).extrude(200)); f=D.view(half,'front',(260,690),hidden=False); f.hatch(s,'z',0); f.h(-50,50,-14,6) if 0 else None
    f.v(0,6,36,65); f.v(6,96,-36,-65,-20); f.v(96,116,-66,-20); f.h(-65,65,34); f.h(-20,20,-30,116); f.lead(38,34,70,-40,'3 WALL'); D.text(260,755,'FRONT SECTION',12)
    t=D.view(s,'top',(260,200),hidden=False); t.h(-57,57,-46,47); t.v(-47,47,-50,-57); t.v(-55,55,36,65); t.dia(57,47,9,35,46,'4X ',' THRU')
    for x in(-57,57):
        for y in(-47,47): t.cm(x,y,4.5)
    r=D.view(s,'right',(620,690)); r.h(-40,40,34,6); r.h(-20,20,-30,116); D.text(620,755,'LOFT BASE IS 100 x 80 OUTSIDE',12); D.text(620,738,'FLANGE OPENING FOLLOWS THE INNER EDGE',12) if 0 else None
    D.view(s,'iso',(800,300),hidden=False,k=1.7); return D
def p_handle(R1=25,dr=16):
    path=F().moveTo(-80,0).lineTo(-80,60-R1).radiusArc((-80+R1,60),R1).lineTo(80-R1,60).radiusArc((80,60-R1),R1).lineTo(80,0)
    a=T(0,(-80,0)).circle(dr/2).sweep(path); b=a.union(T(0).pushPoints([(-80,0),(80,0)]).circle(18).extrude(6)).clean()
    c=b.faces('<Y').workplane(centerOption='CenterOfMass') and b.cut(T(-1).pushPoints([(-80,0),(80,0)]).circle(3.4).extrude(21)); return [a,b,c],path
def d_handle():
    s=p_handle()[0][-1]; D=Draw(1000,650,3.2); f=D.view(s,'front',(390,340)); f.h(-80,80,46); f.v(0,60,-50,-98,-60) ; f.v(0,6,34,98); f.cl(-80,-4,-80,30); f.cl(80,-4,80,30); f.cl(-60,60,60,60); f.lead(55+25*.707,35+25*.707,60,-60,'2X R25\nCENTERLINE'); f.lead(0,68,30,-30,'Ø16 ROD')
    b=D.view(s,'bottom',(390,530)); b.dia(80,0,36,-20,46,'2X '); b.dia(80,0,6.8,35,86,'2X ',' x 20 DEEP') ; D.view(s,'iso',(860,480),hidden=False,k=1.5); return D
def p_mount(bore=38,t=12):
    a=T().rect(110,90).extrude(12); b=a.union(F(-45).moveTo(-55,0).lineTo(55,0).lineTo(55,90).lineTo(-55,90).close().extrude(12)).clean()
    c=b.edges('|Z').edges('>Y').fillet(12); g=R(-50).polyline([(33,12),(-17,12),(33,72)]).close().extrude(10); c2=c.union(g).union(g.mirror('YZ')).clean()
    d=c2.cut(F(-46,(0,52)).circle(bore/2).extrude(14)); e=d.cut(F(-46,(0,52)).polarArray(31,45,360,4).circle(3.5).extrude(14))
    f=e.cut(T(-1).pushPoints([(-25,-20),(25,-20)]).slot2D(25,9,90).extrude(14)); return [a,b,c,c2,d,e,f]
def d_mount():
    s=p_mount()[-1]; D=Draw(1000,785,3.0); f=D.view(s,'front',(240,705),hidden=False); f.h(-55,55,36); f.v(0,90,-40,-55); f.v(0,52,62,55,0); f.cm(0,52,19); f.circ(0,52,31,DIM,.9,'9 3 3 3'); f.dia(0,52,38,200,146); f.dia(31*.7071,52+31*.7071,7,60,96,'4X ',' THRU'); f.dia(0,52,62,100,60,'',' B.C.'); f.rad(43,78,12,30,40,'2X '); f.h(-50,-40,20,12) if 0 else None
    r=D.view(s,'right',(620,705)); r.h(-45,45,36); r.v(0,12,-40,-45); r.h(33,45,-24,90); r.v(12,72,-120,33); r.h(-17,33,-30,72,12) if 0 else r.h(-17,33,-112,12,72)
    t=D.view(s,'top',(240,215),hidden=False); t.h(-25,25,-44,-20); t.v(-45,-20,40,55,25); t.lead(29.5,-20,130,30,'2X SLOT 9 WIDE,\n16 CENTER TO CENTER'); t.h(40,50,-58,45) ; t.h(50,55,-26,45,tx=1)
    D.view(s,'iso',(840,250),hidden=False,k=1.7); return D
BUILD={'plate':(p_plate,d_plate),'lbracket':(p_lbr,d_lbr),'stepblock':(p_step,d_step),'shaft':(p_shaft,d_shaft),'flange':(p_flange,d_flange),'pulley':(p_pulley,d_pulley),'clevis':(p_clevis,d_clevis),'pillow':(p_pillow2,d_pillow),'bellcrank':(p_bell,d_bell),'enclosure':(p_box,d_box),'angled':(lambda **k:p_angle(**k)[0],d_angle),'hopper':(lambda **k:p_hopper(**k)[0],d_hopper),'handle':(lambda **k:p_handle(**k)[0],d_handle),'mount':(p_mount,d_mount)}
if __name__=='__main__':
    for k in sys.argv[1:] or BUILD:
        p,d=BUILD[k]; S=p(); print(k,[round(vol(s)) for s in S],[len(s.solids().vals()) for s in S],S[-1].val().isValid()); d().svg(k)
