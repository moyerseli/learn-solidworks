from lib import *
from parts import *
from OCP.BRepFilletAPI import BRepFilletAPI_MakeFillet
K=(.05,.05,.07); B=(.10,.35,.90); OR=(1,.33,.05)
def ring(w,close=True): # wire(s) of a workplane -> polylines
    return [[p for e in x.Edges() for p in ordered(e)] for x in w.ctx.pendingWires]
def wl(w):
    L=[]
    for x in w.wires().vals() if not w.ctx.pendingWires else w.ctx.pendingWires:
        for e in x.Edges(): L.append(edgepts(e))
    return L
def sk(w,c=K,wd=3.2): return [(l,c,wd) for l in wl(w)]
def plane(kind,off,u0,u1,v0,v1):
    f={'F':lambda u,v:(u,v,off),'T':lambda u,v:(u,off,-v),'R':lambda u,v:(off,v,-u)}[kind]; return [f(u0,v0),f(u1,v0),f(u1,v1),f(u0,v1)]
PB=(.25,.45,.85)
todo={}
def L(f): todo[f.__name__]=f; return f
def seq(pre,S,**k):
    for i,s in enumerate(S): render(f'{pre}{i+1}',[(s,dict(prev=S[i-1]) if i else {})],**k)
bb=lambda s:(lambda b:(b.xmin,b.xmax,b.ymin,b.ymax,b.zmin,b.zmax))(sh(s).BoundingBox())
@L
def orient():
    s=p_lbr()[-1]
    for v in('front','top','right','iso'): render('v_'+v,[s],view=v,size=(520,400))
@L
def planes():
    q=60; P=[(plane('F',0,-q,q,-q*.7,q*.7),(.85,.25,.2)),(plane('T',0,-q,q,-q*.7,q*.7),(.2,.6,.3)),(plane('R',0,-q*.7,q*.7,-q*.7,q*.7),PB)]
    render('planes',[],planes=P,lines=[([(0,0,0),(28,0,0)],(.85,.1,.1),5),([(0,0,0),(0,28,0)],(.1,.6,.2),5),([(0,0,0),(0,0,28)],(.1,.3,.9),5)],ref=(-62,62,-44,44,-44,44),
     labels=[((-55,30,0),'Front Plane',-30,-34),((40,0,38),'Top Plane',34,40),((0,38,-38),'Right Plane',60,-20),((0,0,0),'Origin',-120,70)])
@L
def think():
    S=p_plate(); r=bb(S[-1]); w=T(0).rect(120,80)
    render('think1',[],lines=sk(w),planes=[(plane('T',0,-72,72,-50,50),PB)],ref=r); render('think2',[(S[0],dict(allnew=1))],ref=r); render('think3',[(S[3],dict(prev=S[0]))],ref=r); render('think4',[S[3]],ref=r)
@L
def extrude():
    a=F(-20).polyline([(-40,0),(40,0),(40,15),(-10,15),(-10,60),(-40,60)]).close(); w=F(0).polyline([(-40,0),(40,0),(40,15),(-10,15),(-10,60),(-40,60)]).close()
    s=a.extrude(40); c=s.cut(R(-41,(0,40)).circle(10).extrude(40)); r=bb(s)
    render('ex1',[],lines=sk(w),planes=[(plane('F',0,-48,48,-8,68),PB)],ref=r,labels=[((-40,0,0),'Origin at this corner line',-20,60)] if 0 else [])
    render('ex2',[(s,dict(allnew=1))],lines=sk(w),ref=r,labels=[((40,8,20),'40 mm, Mid Plane',30,60)])
    k=R(-10,(0,40)).circle(10); render('ex3',[s],lines=sk(k,B),ref=r,labels=[((-10,40,0),'New sketch on this face',90,-50)])
    render('ex4',[(c,dict(prev=s))],ref=r)
@L
def endcond():
    st=T().rect(90,50).extrude(8).union(T(8).center(-35,0).rect(20,50).extrude(42)).union(T(8).center(35,0).rect(20,50).extrude(42)).clean(); r=(-45,45,-6,64,-25,25)
    f=lambda x0,x1:R(x0,(0,30)).circle(9).extrude(x1-x0)
    def go(n,x0,x1,t): b=f(x0,x1); render(n,[(st,dict(alpha=.35)),(b,dict(color=NEW))],ref=r,size=(560,400),labels=t)
    go('ec1',-25,0,[]); go('ec2',-25,25,[])
    go('ec3',-25,45,[]); go('ec4',-20,20,[])
@L
def revolve():
    pts=[(8,0),(30,0),(30,8),(16,14),(16,38),(24,44),(24,52),(8,52)]
    g=lambda a:F().polyline(pts).close().revolve(a,(0,0,0),(0,1,0))
    full=g(360); r=bb(full); w=F().polyline(pts).close()
    render('rv1',[],lines=sk(w)+[([(0,-8,0),(0,60,0)],B,2)],planes=[(plane('F',0,-36,36,-8,60),PB)],ref=r,labels=[((0,56,0),'Centerline = axis',-60,-20),((22,52,0),'Half profile only',80,-10)])
    render('rv2',[(g(250),dict(allnew=1))],ref=r,labels=[((25,8,-6),'Part-way through',70,50)] if 0 else []); render('rv3',[full],ref=r)
    c=full.cut(F().polyline([(12,20),(17,20),(17,32),(12,32)]).close().revolve(360,(0,0,0),(0,1,0))); render('rv4',[(c,dict(prev=full))],ref=r)
    D=Draw(760,520,7); v=D.view(None,'',(300,440)); v.ln(pts,close=True,fill='#eaf0fb'); v.cl(0,-3,0,56); v.origin(); v.h(-30,30,44,0,t='Ø#'); v.h(-8,8,-24,52,t='Ø#'); v.h(-24,24,-52,52,t='Ø#'); v.h(-16,16,-1,26,t='Ø#') if 0 else None; v.v(0,52,74,30,24); v.v(0,8,34,30); v.v(44,52,30,24); v.lead(16,26,50,0,'R16 (Ø32)'); D.svg('rv_sketch')
@L
def fillet():
    b=T().rect(80,50).extrude(30); r=bb(b)
    c=b.edges('|Y').fillet(10); render('fl1',[(c,dict(prev=b))],ref=r); c2=c.faces('>Y').edges().fillet(4); render('fl2',[(c2,dict(prev=c))],ref=r)
    c3=b.faces('>Y').edges().chamfer(5); render('fl3',[(c3,dict(prev=b))],ref=r)
    m=BRepFilletAPI_MakeFillet(b.val().wrapped); e=b.edges('>Y and >Z').val(); m.Add(2,16,e.wrapped); v=cq.Workplane(obj=cq.Shape.cast(m.Shape())); render('fl4',[(v,dict(prev=b))],ref=r,labels=[((-40,30,25),'one end small',-10,-70),((40,30,25),'other end large',40,-60)])
    t=T().rect(80,24).extrude(40); f=t.edges('>Y and |X').fillet(11.99); render('fl5',[(f,dict(prev=t))])
@L
def holes():
    b=T().rect(150,40).extrude(30); xs=[-58,-29,0,29,58]
    h=b; h=h.cut(T(-1).center(-58,0).circle(5).extrude(40)); h=h.cut(T(-1).center(-29,0).circle(5).extrude(40)).cut(T(20).center(-29,0).circle(9).extrude(20))
    cone=lambda x,R1,R2,y,hh:cq.Workplane(cq.Plane((x,y,0),(1,0,0),(0,1,0))).circle(R1).workplane(offset=hh).circle(R2).loft(); h=h.cut(T(-1).center(0,0).circle(5).extrude(40)).cut(cone(0,5,10.5,24.5,5.5))
    h=h.cut(T(8).center(29,0).circle(4.25).extrude(30)).cut(cone(29,.01,4.25,5.5,2.5)); h=h.cut(T(-1).center(58,0).circle(5.2).extrude(40)).cut(T(-1).center(58,0).circle(8).extrude(9))
    s=h.cut(T(-1).center(0,-30).rect(200,60).extrude(40)); render('hw1',[(s,dict(prev=b))],view='dim',size=(980,520),labels=[((x,30,0),t,0,-dy) for x,t,dy in zip(xs,['Simple','Counterbore','Countersink','Tapped (blind)','Cbore from below'],[60,125,60,160,60])])
    p=T().rect(90,60).extrude(14); k=T(14).rect(64,34); render('hw2',[p],lines=[([(x-3,14,z),(x+3,14,z)],B,4) for x in(-32,32) for z in(-17,17)]+[([(x,14,z-3),(x,14,z+3)],B,4) for x in(-32,32) for z in(-17,17)]+[(l,B,1.4) for l in wl(k)],labels=[((32,14,17),'Hole centers are sketch points',10,-140)])
    q=p.cut(T(-1).rect(64,34,forConstruction=True).vertices().circle(4.5).extrude(20)).cut(T(6).rect(64,34,forConstruction=True).vertices().circle(7.5).extrude(20)); render('hw3',[(q,dict(prev=p))])
@L
def pattern():
    a=T().circle(50).circle(18).extrude(12); b=a.cut(T(-1).center(36,0).circle(5).extrude(20)); c=a.cut(T(-1).polarArray(36,0,360,8).circle(5).extrude(20)); seq('pc',[a,b,c])
    p=T().rect(110,60).extrude(6); q=p.cut(T(-1).center(-42,-18).slot2D(14,6).extrude(10)); z=p.cut(T(-1).pushPoints([(-42+21*i,-18+12*j) for i in range(5) for j in range(4)]).slot2D(14,6).extrude(10)); render('pl1',[(q,dict(prev=p))]); render('pl2',[(z,dict(prev=q))],labels=[((-42,6,18),'seed',-40,70),((0,6,30),'Direction 1: 5 x 21 mm',20,90),((55,6,0),'Direction 2: 4 x 12 mm',30,70)])
    h=T().rect(100,50).extrude(8); m=h.union(T(8).center(30,0).rect(12,30).extrude(30)).clean().cut(R(20,(0,26)).circle(6).extrude(30)); n=m.union(m.mirror('YZ')).clean().cut(R(-60,(0,26)).circle(6).extrude(120))
    render('pm1',[(m,dict(prev=h))],planes=[(plane('R',0,-34,34,-4,44),PB)],labels=[((0,44,-34),'Mirror plane: Right Plane',20,-24)]); render('pm2',[(n,dict(prev=m))])
@L
def shell():
    a=T().rect(100,70).extrude(35); b=T().rect(100,70).extrude(35,taper=5); c=b.edges(cq.selectors.BoxSelector((-60,1,-60),(60,34,60))).fillet(9).faces('<Y').edges().fillet(4) if 0 else b.edges('not(#Y)').fillet(9)
    c=c.faces('>Y').edges().fillet(4); d=c.faces('<Y').shell(-2.5); V=('low'); 
    render('sl1',[a],view='low'); render('sl2',[(b,dict(prev=a))],view='low',labels=[((50,15,30),'5° draft on the walls',10,110)] if 0 else []); render('sl3',[(c,dict(prev=b))],view='low'); render('sl4',[(d,dict(prev=c))],view='low')
    inn=T(0).rect(100,70).extrude(33,taper=5); rb=T(12).pushPoints([(-20,0),(20,0)]).rect(2,90).extrude(30).union(T(12).rect(120,2).extrude(30)); e=d.union(rb.intersect(c)).clean(); render('sl5',[(e,dict(prev=d))],view='low')
@L
def refgeo():
    b=T().rect(90,60).extrude(12); r=(-45,60,0,70,-30,30)
    render('rg1',[b],planes=[(plane('T',45,-50,50,-35,35),PB)],ref=r,labels=[((-50,45,0),'Offset plane, 33 mm above the face',30,-60)])
    a=math.radians(35); u=(-math.cos(a),math.sin(a)); O=(30,12); q=lambda t,z:(O[0]+t*u[0],O[1]+t*u[1],z); render('rg2',[b],planes=[([q(-6,30),q(66,30),q(66,-30),q(-6,-30)],PB)],lines=[([(30,12,-30),(30,12,30)],OR,4)],ref=r,labels=[((30,12,30),'1. this line',40,80),(q(50,30),'2. 35° from the top face',-30,-60)])
    blk=F(-15).polyline([(30,12),(-15,12),(-15,12+45*math.tan(a))]).close().extrude(30); m=b.union(blk).clean(); n=m.union(cq.Workplane(cq.Plane((O[0]+30*u[0],O[1]+30*u[1],0),(-u[0],-u[1],0),(u[1],-u[0],0))).circle(10).extrude(20)).clean(); render('rg3',[(n,dict(prev=b))],ref=r,labels=[((18,44,0),'Square to the angled plane',50,-40)])
@L
def sweep():
    path=F().moveTo(-60,0).lineTo(-60,30).radiusArc((-40,50),20).lineTo(20,50).radiusArc((40,30),-20) if 0 else F().moveTo(-60,0).lineTo(-60,30).radiusArc((-40,50),20).lineTo(30,50).radiusArc((50,30),20).lineTo(50,10); path=path.wire()
    pr=T(0,(-60,0)).circle(9); s=T(0,(-60,0)).circle(9).sweep(path); r=bb(s); pl=[(edgepts(e),B,4) for e in path.val().Edges()] if hasattr(path.val(),'Edges') else []
    pl=[(edgepts(e),B,4) for e in path.val().Edges()]
    render('sw1',[],lines=pl+sk(pr),planes=[(plane('T',0,-78,-42,-18,18),PB)],ref=r,labels=[((-60,0,9),'Profile, on a plane square to the path',40,50),((0,50,0),'Path',30,-50)]); render('sw2',[(s,dict(allnew=1))],ref=r)
    h=T(0,(-60,0)).circle(9).circle(6.5).sweep(path); render('sw3',[(h,dict(prev=s))],view='low',ref=r)
    hx=cq.Wire.makeHelix(10,50,18); cl=cq.Workplane(obj=cq.Workplane('XY')) if 0 else None; sp=cq.Workplane('XZ',origin=(18,0,0)).circle(2.6).sweep(cq.Workplane(obj=hx),isFrenet=True).rotate((0,0,0),(1,0,0),-90); render('sw4',[(sp,dict(allnew=1))])
@L
def loft():
    a=T(0).rect(70,70); b=T(70).circle(22); s=T(0).rect(70,70).workplane(offset=70).circle(22).loft(); r=bb(s)
    render('lf1',[],lines=sk(T(0).rect(70,70))+sk(T(70).circle(22)),planes=[(plane('T',0,-45,45,-45,45),PB),(plane('T',70,-45,45,-45,45),PB)],ref=(-45,45,0,70,-45,45),labels=[((35,0,35),'Profile 1: square',40,40),((22,70,0),'Profile 2: circle on an offset plane',10,-80)])
    render('lf2',[(s,dict(allnew=1))],ref=(-45,45,0,70,-45,45)); i=T(-.01).rect(65,65).workplane(offset=70.02).circle(19.5).loft(); render('lf3',[(s.cut(i),dict(prev=s))],ref=(-45,45,0,70,-45,45))
@L
def config():
    S=[]; x=0
    for d,l,n in((20,30,4),(30,45,6),(40,60,6)):
        s=T(0,(x,0)).circle(d*1.5).extrude(8).union(T(8,(x,0)).circle(d*.8).extrude(l-8)).cut(T(-1,(x,0)).circle(d/2).extrude(90)).cut(T(-1,(x,0)).polarArray(d*1.15,0,360,n).circle(d*.13).extrude(12)).clean(); S.append((x,l,d,s)); x+=d*1.5+75
    render('cf1',[s for *_,s in S],size=(980,480),labels=[((x,l,0),t,0,-46) for (x,l,d,s),t in zip(S,['DN20','DN30','DN40'])])
def tube(p,q,w=40,t=4,ext=0,cut=None):
    p,q=np.array(p,float),np.array(q,float); d=(q-p); L=np.linalg.norm(d); d/=L; x=(1,0,0) if abs(d[0])<.9 else (0,0,1); return cq.Workplane(cq.Plane(tuple(p-d*ext),x,tuple(d))).rect(w,w).rect(w-2*t,w-2*t).extrude(L+2*ext)
@L
def weld():
    X,Z,H=300,200,360; c=[(-X,0,Z),(X,0,Z),(X,0,-Z),(-X,0,-Z)]; ln=[([c[i],c[(i+1)%4]],B,4) for i in range(4)]+[([p,(p[0],-H,p[2])],B,4) for p in c]; r=(-X-20,X+20,-H,20,-Z-20,Z+20)
    render('wd1',[],lines=ln,ref=r,labels=[((0,0,Z),'3D sketch: centerlines only',-20,-120)])
    def mit(i):
        p,q=c[i],c[(i+1)%4]; t=tube(p,q,ext=20); cen=((p[0]+q[0])/2,(p[2]+q[2])/2); 
        # mitre with diagonal half-spaces
        big=T(-30).polyline({0:[(-X-20,-Z-20),(X+20,-Z-20),(X-180,-Z+180),(-X+180,-Z+180)],1:[(X+20,-Z-20),(X+20,Z+20),(X-180,Z-180) if 0 else (X-180,Z-180),(X-180,-Z+180)],2:[(-X-20,Z+20),(X+20,Z+20),(X-180,Z-180),(-X+180,Z-180)],3:[(-X-20,-Z-20),(-X-20,Z+20),(-X+180,Z-180),(-X+180,-Z+180)]}[i]).close().extrude(60); return t.intersect(big)
    M=[mit(i) for i in range(4)]; G=[tube((p[0],-20,p[2]),(p[0],-H,p[2])) for p in c]
    render('wd2',[(m,dict(allnew=1)) for m in M],lines=ln[4:],ref=r); render('wd3',M+[(g,dict(allnew=1)) for g in G],ref=r)
    g=lambda s,z:F(z-3).polyline([(s*(X-20),-20),(s*(X-140),-20),(s*(X-20),-140)]).close().extrude(6); GG=[g(s,z) for s in(-1,1) for z in(-Z,Z)]; render('wd4',M+G+[(q,dict(allnew=1)) for q in GG],ref=r)
    # corner treatments
    A=tube((-150,0,0),(0,0,0),ext=20); C=tube((0,0,0),(0,0,150),ext=20)
    ma=T(-30).polyline([(-180,60),(20,20),(-180,-180)]) ; box=lambda P:T(-30).polyline(P).close().extrude(60)
    m1=A.intersect(box([(-200,20),(20,20),(-200,-200)])); m2=C.intersect(box([(20,20),(20,-200),(-200,-200)])); render('wc1',[m1,(m2,dict(color=(.62,.70,.80)))],size=(460,360),view='iso',ref=(-150,20,-20,20,-20,150))
    b1=A; b2=tube((0,0,20),(0,0,150),ext=0); render('wc2',[b1,(b2,dict(color=(.62,.70,.80)))],size=(460,360),ref=(-150,20,-20,20,-20,150))
@L
def sheet():
    t,R0=2,3; W=70; 
    def ang(w,h,W=W):
        o=F(-W/2).moveTo(0,0).lineTo(w,0) 
        return None
    def chan(l,rr,base=80,h=35):
        x=base/2; P=F(-W/2); pts=[]
        s=T(0).rect(base-2*(R0+t),W).extrude(t)
        def leg(sg):
            b=F(-W/2).moveTo(x-R0-t,0).threePointArc((x-(R0+t)*(1-math.sin(math.radians(45))),(R0+t)*(1-math.cos(math.radians(45)))),(x,R0+t)).lineTo(x,h).lineTo(x-t,h).lineTo(x-t,R0+t).threePointArc((x-t-R0*(1-math.sin(math.radians(45))),t+R0*(1-math.cos(math.radians(45)))),(x-R0-t,t)).close().extrude(W); return b if sg>0 else b.mirror('YZ')
        if rr: s=s.union(leg(1)).clean()
        if l: s=s.union(leg(-1)).clean()
        return s
    a=T(0).rect(80,W).extrude(t); r=(-65,65,0,36,-W/2,W/2); render('sm1',[(a,dict(allnew=1))],ref=r); b=chan(0,1); render('sm2',[(b,dict(prev=chan(0,0)))],ref=r); c=chan(1,1); render('sm3',[(c,dict(prev=b))],ref=r)
    d=c.cut(T(-1).pushPoints([(-18,0),(18,0)]).slot2D(20,8,90).extrude(5)).cut(R(-50,(0,22)).pushPoints([(-20,0),(20,0)]).circle(4).extrude(100)); render('sm4',[(d,dict(prev=c))],ref=r)
    BA=math.pi/2*(R0+.44*t); fl=70+2*(35-5+BA); y=fl/2; f=T(0).rect(fl,W).extrude(t).cut(T(-1).pushPoints([(-18,0),(18,0)]).slot2D(20,8,90).extrude(5)); hx=35+BA+(22-5); f=f.cut(T(-1).pushPoints([(s*hx,q) for s in(-1,1) for q in(-20,20)]).circle(4).extrude(5)); xb=35+BA/2
    render('sm5',[f],lines=[([(s*xb,t,-W/2),(s*xb,t,W/2)],OR,2.5) for s in(-1,1)],labels=[((xb,t,10),'Bend line',40,60),((-xb,t,-20),'Bend line',-30,-70)])
@L
def surface():
    f=lambda z,h:F(z).moveTo(-50,0).threePointArc((0,h),(50,6)); s=F(-40).moveTo(-50,0).threePointArc((0,16),(50,6)); w=[cq.Edge.makeThreePointArc((-50,0,z),(0,h,z),(50,6,z)) for z,h in((-40,14),(0,34),(40,20))]
    r=(-50,50,0,34,-40,40); render('sf1',[],lines=[(edgepts(e),B,4) for e in w],ref=r,labels=[((-50,0,40),'Three open curves on three planes',30,60)])
    sf=cq.Solid.makeLoft if 0 else None
    from OCP.BRepOffsetAPI import BRepOffsetAPI_ThruSections
    m=BRepOffsetAPI_ThruSections(False,False); [m.AddWire(cq.Wire.assembleEdges([e]).wrapped) for e in w]; m.Build(); S=cq.Shape.cast(m.Shape()); render('sf2',[(S,dict(allnew=1))],ref=r)
    from OCP.BRepOffset import BRepOffset_MakeOffset,BRepOffset_Skin
    from OCP.GeomAbs import GeomAbs_Arc
    o=BRepOffset_MakeOffset(); o.Initialize(S.Faces()[0].wrapped,3.0,1e-3,BRepOffset_Skin,False,False,GeomAbs_Arc,True); o.MakeOffsetShape(); th=cq.Shape.cast(o.Shape()); render('sf3',[th],ref=r)
def link(cc=80,r=16,t=18,hole=8): return hull2(R(-t/2),0,0,r,0,cc,r).extrude(t).cut(R(-t).pushPoints([(0,0),(0,cc)]).circle(hole).extrude(3*t))
def pin(L=54,d=16): return R(-25).circle(d/2).extrude(L).union(R(25+0).circle(0.01+12).extrude(5)) if 0 else R(-28).circle(d/2).extrude(53).union(R(25).circle(12).extrude(5)).clean()
CB=(.60,.69,.80); CP=(.86,.80,.62)
@L
def mates():
    c=p_clevis()[-1]; k=link(); p=pin(); r=(-30,80,-60,120,-25,25); mv=lambda s,x,y,z:s.translate((x,y,z))
    render('mt1',[c,(mv(k,0,55,0),dict(color=CB)),(mv(p,60,0,0),dict(color=CP))],ref=(-30,95,-60,150,-25,25),labels=[((-25,-10,0),'Clevis (fixed)',-20,60),((0,115,16),'Link',-60,-20),((90,0,0),'Pin',40,40)])
    render('mt2',[c,(mv(k,32,0,0),dict(color=CB))],ref=r,labels=[((32,0,16),'Concentric: still free to slide',10,90)])
    render('mt3',[c,(k,dict(color=CB))],ref=r,labels=[((10,-5,20),'Width: centered in the slot',60,60)]); render('mt4',[c,(k.rotate((0,0,0),(1,0,0),35),dict(color=CB)),(p,dict(color=CP))],ref=(-30,60,-60,80,-25,80),labels=[((30,0,0),'Pin head touching: Coincident',40,70)])
    e=[([(28,0,0),(75,0,0)],OR,2),([(0,20,0),(0,60,0)],OR,2)]; render('ax1',[c,(mv(k,0,75,0),dict(color=CB)),(mv(p,75,0,0),dict(color=CP))],lines=e,ref=(-30,110,-60,170,-25,25),labels=[((-25,-10,0),'1',-40,-30),((0,160,16),'2',-60,-10),((105,0,0),'3',40,-30)])
    big=R(-28).circle(9.2).extrude(56); iv=c.intersect(big); render('ax2',[(c,dict(alpha=.35)),(big,dict(color=CP,alpha=.35,ealpha=.3)),(iv,dict(color=RED,edge=(.5,0,0)))],labels=[((18,8,4),'Red volume = interference',60,-70)])
@L
def mass():
    s=p_lbr()[-1]; c=s.val().Center(); c=c.toTuple(); render('ms1',[(s,dict(alpha=.45))],lines=[([c,tuple(np.add(c,d))],col,5) for d,col in(((22,0,0),(.85,.1,.1)),((0,22,0),(.1,.6,.2)),((0,0,22),(.1,.3,.9)))],labels=[(c,'Center of mass',110,40)]); print('lbr com',c)
@L
def sim():
    L0,b,h=200,20,10; s=F(-b/2).rect(L0,h).extrude(b).translate((L0/2,0,0)); r=(-15,215,-40,45,-20,20)
    ar=lambda x,z:cq.Workplane(cq.Plane((x,34,z),(1,0,0),(0,-1,0))).circle(1).extrude(20).union(cq.Workplane(cq.Plane((x,14,z),(1,0,0),(0,-1,0))).circle(3).workplane(offset=8.5).circle(.05).loft())
    render('fe1',[s,(R(-6).rect(40,40).extrude(6),dict(color=(.45,.68,.45)))]+[(ar(196,z),dict(color=(.75,.2,.6))) for z in(-7,0,7)],ref=r,size=(980,460),labels=[((-3,20,10),'Fixed Geometry on this face',20,-60),((196,34,7),'Force 100 N, straight down',-40,-40)])
    # beam-theory stress field on a displaced mesh
    P,E=100,69000; I=b*h**3/12; nx,ny,nz=80,8,10; V=[];Tr=[];Sv=[]
    def pt(x,y,z):
        d=-P*x*x*(3*L0-x)/(6*E*I); th=-P*x*(2*L0-x)/(2*E*I); sc=6/1.0; return (x-y*th*sc*.0,y+d*sc,z),abs(P*(L0-x)*y/I)
    def grid(f,n,m):
        o=len(V)
        for i in range(n+1):
            for j in range(m+1): a,q=pt(*f(i/n,j/m)); V.append(a); Sv.append(q)
        for i in range(n):
            for j in range(m): a=o+i*(m+1)+j; Tr.extend([[a,a+1,a+m+2],[a,a+m+2,a+m+1]])
    grid(lambda u,v:(u*L0,h/2,(v-.5)*b),nx,nz); grid(lambda u,v:(u*L0,-h/2,(v-.5)*b),nx,nz); grid(lambda u,v:(u*L0,(v-.5)*h,b/2),nx,ny); grid(lambda u,v:(u*L0,(v-.5)*h,-b/2),nx,ny); grid(lambda u,v:(L0,(u-.5)*h,(v-.5)*b),ny,nz)
    pd=poly(V,Tr); sc=numpy_to_vtk(np.array(Sv,float),deep=1); pd.GetPointData().SetScalars(sc); lut=vtk.vtkLookupTable(); lut.SetHueRange(.667,0); lut.SetNumberOfTableValues(12); lut.Build(); m=vtk.vtkPolyDataMapper(); m.SetInputData(pd); m.SetLookupTable(lut); m.SetScalarRange(0,max(Sv)); m.InterpolateScalarsBeforeMappingOn(); a=vtk.vtkActor(); a.SetMapper(m); a.GetProperty().LightingOff()
    render('fe2',[],scalars=[a],ref=(-5,205,-25,12,-12,12),size=(980,460),labels=[((4,4,10),f'Highest stress: {max(Sv):.0f} MPa',60,-40),((196,-18,10),f'Tip moves {P*L0**3/(3*E*I):.2f} mm (drawn 6x)',-90,40)]); print('sim',max(Sv),P*L0**3/(3*E*I))
if __name__=='__main__':
    import traceback
    for k in sys.argv[1:] or todo:
        try: todo[k]()
        except Exception: print('FAIL',k); traceback.print_exc()
