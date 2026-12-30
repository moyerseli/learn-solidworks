from lib import *
from parts import *
import base64
BL='#1f5fe0'; RD='#d92a1c'; YL='#b8a400'; GN='#2f8a20'
def new(w=760,h=460,k=5): return Draw(w,h,k)
# ---- first sketch states
def states():
    P=[(0,0),(80,0),(80,50),(0,50)]
    def base(n,c,f):
        D=new(); v=D.view(None,'',(150,350)); f(D,v); v.origin(); D.svg(n)
    def a(D,v):
        v.ln([P[0],P[1]],INK,2.6); v.ln([P[0],P[3]],INK,2.6); v.ln([P[3],P[2],P[1]],BL,2.6); [v.dot(*p,BL) for p in P[1:]]; v.rel(0,0,'⊥'.replace('⊥','∠'),-16,16) if 0 else None; v.rel(40,0,'—',0,16); v.rel(40,50,'—',0,-16); v.rel(0,25,'|',-16,0); v.rel(80,25,'|',16,0); D.text(150,40,'Under defined. Blue lines and points can still be dragged.',17,'start',BL,700)
    def b(D,v):
        v.ln([P[0],P[1]],INK,2.6); v.ln([P[0],P[3]],INK,2.6); v.ln([P[3],P[2]],BL,2.6); v.ln([P[1],P[2]],INK,2.6); v.dot(80,0); v.dot(80,50,BL); v.dot(0,50,BL); v.h(0,80,46); D.text(150,40,'One dimension added. Width is locked, height is not.',17,'start',BL,700)
    def c(D,v):
        v.ln(P,INK,2.6,close=True); [v.dot(*p) for p in P[1:]]; v.h(0,80,46); v.v(0,50,50,80); D.text(150,40,'Fully defined. Everything is black.',17,'start',INK,700)
    def d(D,v):
        v.ln(P,'#d9b400',2.6,close=True); v.h(0,80,46); v.v(0,50,50,80); v.h(0,80,-34,50); n=len(D.o); D.o[-1]=D.o[-1].replace(INK,RD); D.text(150,40,'Over defined. The second 80 repeats what is known.',17,'start',RD,700)
    base('sk1',0,a); base('sk2',0,b); base('sk3',0,c); base('sk4',0,d)
# ---- relations: before / after
def rels():
    def pair(n,f,g):
        D=Draw(420,190,4); A=D.view(None,'',(30,160)); Bv=D.view(None,'',(240,160)); f(A); g(Bv); D.line(196,95,222,95,2,'#777'); D.arrow(226,95,0,'#777'); D.svg('rel_'+n)
    c=BL; k=INK
    pair('horizontal',lambda v:v.ln([(2,8),(34,20)],c),lambda v:(v.ln([(2,14),(36,14)],k),v.rel(19,14,'—',0,-16)))
    pair('vertical',lambda v:v.ln([(14,2),(22,34)],c),lambda v:(v.ln([(18,2),(18,35)],k),v.rel(18,18,'|',18,0)))
    pair('coincident',lambda v:(v.ln([(2,6),(36,6)],c),v.ln([(20,14),(30,32)],c),v.dot(20,14,c)),lambda v:(v.ln([(2,6),(36,6)],k),v.ln([(20,6),(30,28)],k),v.dot(20,6,k),v.rel(20,6,'×',-14,-14)))
    pair('midpoint',lambda v:(v.ln([(2,6),(36,6)],c),v.ln([(28,12),(28,32)],c)),lambda v:(v.ln([(2,6),(36,6)],k),v.ln([(19,6),(19,30)],k),v.dot(19,6,k),v.rel(19,6,'╱',-14,-14)))
    pair('parallel',lambda v:(v.ln([(2,4),(36,14)],c),v.ln([(2,28),(36,22)],c)),lambda v:(v.ln([(2,4),(36,14)],k),v.ln([(2,20),(36,30)],k),v.rel(19,9,'//',0,16),v.rel(19,25,'//',0,-16)))
    pair('perpendicular',lambda v:(v.ln([(2,4),(36,14)],c),v.ln([(14,8),(24,34)],c)),lambda v:(v.ln([(2,4),(36,14)],k),v.ln([(18,8.7),(11,32.5)],k),v.rel(18,8.7,'┴',16,-14)))
    pair('tangent',lambda v:(v.circ(18,14,11,c),v.ln([(2,31),(36,34)],c)),lambda v:(v.circ(18,14,11,k),v.ln([(2,25),(36,25)],k),v.rel(18,25,'○',16,-14)))
    pair('concentric',lambda v:(v.circ(14,18,13,c),v.circ(28,16,6,c)),lambda v:(v.circ(18,18,14,k),v.circ(18,18,6,k),v.rel(18,18,'◎')))
    pair('equal',lambda v:(v.circ(9,16,7,c),v.circ(28,16,9.5,c)),lambda v:(v.circ(9,16,8,k),v.circ(29,16,8,k),v.rel(9,16,'='),v.rel(29,16,'=')))
    pair('symmetric',lambda v:(v.cl(18,2,18,36),v.circ(7,16,5,c),v.circ(30,24,5,c)),lambda v:(v.cl(18,2,18,36),v.circ(7,18,5,k),v.circ(29,18,5,k),v.rel(18,18,'▯▯'[:1],0,0) if 0 else v.rel(18,30,'≡')))
    pair('collinear',lambda v:(v.ln([(2,10),(15,10)],c),v.ln([(20,18),(36,18)],c)),lambda v:(v.ln([(2,14),(15,14)],k),v.ln([(20,14),(36,14)],k),v.rel(17.5,14,'/',0,-16)))
    pair('pierce',lambda v:(v.ln([(4,6),(12,26),(24,33),(36,33)],c),v.circ(18,10,6,c)),lambda v:(v.ln([(4,6),(12,26),(24,33),(36,33)],k),v.circ(4,6,6,k),v.dot(4,6),v.rel(4,6,'⊕',22,-10)))
# ---- sketch tools: before / after
def tools():
    def pair(n,f,g):
        D=Draw(560,230,4); A=D.view(None,'',(30,195)); Bv=D.view(None,'',(320,195)); f(A); g(Bv); D.line(262,115,292,115,2,'#777'); D.arrow(297,115,0,'#777'); D.svg('tool_'+n)
    k=INK;O='#ff4f00'
    def cr(v): v.ln([(2,14),(48,14)],k); v.ln([(2,32),(48,32)],k); v.ln([(16,4),(16,42)],k); v.ln([(34,4),(34,42)],k)
    pair('trim',lambda v:(cr(v),v.ln([(3,40),(9,33),(18,41),(30,36),(42,39),(40,22),(44,9),(24,5),(9,8),(4,22)],O,1.6,'4 4')),lambda v:v.ln([(16,14),(34,14),(34,32),(16,32)],k,close=True))
    pair('offset',lambda v:v.ln([(8,8),(40,8),(40,24),(26,36),(8,36)],k,close=True),lambda v:(v.ln([(8,8),(40,8),(40,24),(26,36),(8,36)],k,close=True),v.ln([(4,4),(44,4),(44,25.9),(27.5,40),(4,40)],O,close=True)))
    pair('mirror',lambda v:(v.cl(25,2,25,44),v.ln([(25,8),(10,8),(6,20),(12,36),(25,36)],k)),lambda v:(v.cl(25,2,25,44),v.ln([(25,8),(10,8),(6,20),(12,36),(25,36)],k),v.ln([(25,8),(40,8),(44,20),(38,36),(25,36)],O)))
    pair('fillet',lambda v:v.ln([(6,38),(6,8),(44,8)],k),lambda v:(v.ln([(6,38),(6,20)],k),v.ln([(18,8),(44,8)],k),v.arc(18,20,12,180,270,O),v.rad(18,20,12,225,30,inside=True)))
    pair('slot',lambda v:(v.dot(12,22),v.dot(38,22),v.cl(12,22,38,22)),lambda v:(v.arc(12,22,9,90,270,O),v.arc(38,22,9,-90,90,O),v.ln([(12,31),(38,31)],O),v.ln([(12,13),(38,13)],O),v.cl(4,22,46,22)))
    pair('pattern',lambda v:(v.circ(25,22,16,DIM,1,'6 4'),v.circ(41,22,4,k)),lambda v:(v.circ(25,22,16,DIM,1,'6 4'),v.circ(41,22,4,k),[v.circ(25+16*math.cos(math.radians(60*i)),22+16*math.sin(math.radians(60*i)),4,O) for i in range(1,6)]))
    pair('convert',lambda v:(v.ln([(8,8),(44,8),(44,28),(8,28)],'#9aa0a8',1.4,close=True,fill='#dfe3e7'),v.circ(26,18,6,'#9aa0a8',1.4,fill='#fff')),lambda v:(v.ln([(8,8),(44,8),(44,28),(8,28)],O,close=True,fill='#dfe3e7'),v.circ(26,18,6,O,fill='#fff')))
    pair('construction',lambda v:(v.ln([(6,6),(44,38)],k),v.ln([(6,6),(44,6),(44,38),(6,38)],k,close=True)),lambda v:(v.ln([(6,6),(44,38)],DIM,1.4,'12 4 3 4'),v.ln([(6,6),(44,6),(44,38),(6,38)],k,close=True)))
# ---- sketch drills
def face_area(w): return w.extrude(1).val().Volume()
def drills():
    A={}
    def s1(a=30):
        return [(0,0),(100,0),(100,a),(70,a),(70,60),(40,60),(20,80),(0,80)]
    D=Draw(900,620,5.4); v=D.view(None,'',(190,510)); p=s1(); v.ln(p,close=True,fill='#f1f4f8'); v.origin(); v.h(0,100,46); v.v(0,80,-44); v.v(0,30,44,100); v.v(0,60,90,100,70); v.h(0,20,-34,80); v.h(20,40,-34,80,60) ; v.h(70,100,-40,60,30); D.svg('d1')
    f=lambda a:face_area(F().polyline(s1(a)).close()); A['sketch1']=(f(30),f(40))
    s2=lambda d=30:vol(F().rect(110,64).extrude(1).edges('|Z').fillet(12).cut(F(-1,(-25,0)).circle(d/2).extrude(3)).cut(F(-1,(28,0)).slot2D(40,14,90).extrude(3)))
    D=Draw(900,560,5.6); v=D.view(None,'',(420,280)); ho=[(43,-32),(43,32)]
    v.ln([(-43,-32),(43,-32)]); v.ln([(-43,32),(43,32)]); v.ln([(-55,-20),(-55,20)]); v.ln([(55,-20),(55,20)]); [v.arc(sx*43,sy*20,12,a,a+90) for sx,sy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270))]; v.circ(-25,0,15); v.cm(-25,0,15); v.origin()
    v.arc(28,13,7,0,180); v.arc(28,-13,7,180,360); v.ln([(21,-13),(21,13)]); v.ln([(35,-13),(35,13)]); v.cm(28,13,7); v.cm(28,-13,7); v.h(-55,55,44,-32); v.v(-32,32,-44,-55); v.h(-25,0,-30,32,32); v.h(0,28,-30,32,32) ; v.v(-13,13,60,55,55); v.dia(-25,0,30,140,40) if 0 else v.lead(-25-15*.7,-15*.7,-20,40,'Ø30') ; v.rad(43,20,12,45,34,'4X '); v.lead(28-4.95,-13-4.95,-18,16,'14 WIDE SLOT') ; D.svg('d2'); A['sketch2']=(s2(),s2(36))
    s3=lambda c=70:vol(hull2(F(),0,0,20,c,0,12).extrude(1).cut(F(-1).circle(11).extrude(3)).cut(F(-1,(c,0)).circle(6).extrude(3)))
    D=Draw(900,480,6); v=D.view(None,'',(270,230)); pts=[q for e in hull2(F(),0,0,20,70,0,12).wire().val().Edges() for q in [edgepts(e)]]; [v.ln([(a,b) for a,b,_ in q]) for q in pts]; v.circ(0,0,11); v.circ(70,0,6); v.cl(-26,0,88,0); v.cm(0,0,20); v.cm(70,0,12); v.h(0,70,50,-20,-12); v.dia(0,0,22,215,110); v.dia(70,0,12,-45,76); v.rad(0,0,20,130,40); v.rad(70,0,12,50,40); v.origin(); D.text(450,30,'STRAIGHT EDGES TANGENT TO BOTH ARCS',12); D.svg('d3'); A['sketch3']=(s3(),s3(90))
    import cadquery as cq
    def s4(R1=35,r=14,h=30):
        P=[(R1*math.cos(math.radians(90+120*i)),R1*math.sin(math.radians(90+120*i))) for i in range(3)]; s=None
        for i in range(3):
            q=hull2(F(),*P[i],r+.0001*i*0,*P[(i+1)%3],r).extrude(1); s=q if s is None else s.union(q)
        s=s.union(F().polyline(P).close().extrude(1)).clean(); s=s.cut(F(-1).circle(h/2).extrude(3))
        for p in P: s=s.cut(F(-1,p).circle(6).extrude(3))
        return s,P
    # exact area of rounded triangle: triangle + 3 rectangles + circle
    ar=lambda R1,r,h:(math.sqrt(3)/4*(R1*math.sqrt(3))**2+3*R1*math.sqrt(3)*r+math.pi*r*r)-math.pi*h*h/4-3*math.pi*36
    s,P=s4(); print('d4 check',vol(s),ar(35,14,30))
    D=Draw(900,620,5.6); v=D.view(None,'',(430,340))
    for i in range(3):
        a=90+120*i; x,y=P[i]; v.arc(x,y,14,a-60,a+60); v.circ(x,y,6); v.cm(x,y,6); x2,y2=P[(i+1)%3]; b=math.radians(a+60); v.ln([(x+14*math.cos(b),y+14*math.sin(b)),(x2+14*math.cos(b),y2+14*math.sin(b))])
    v.circ(0,0,15); v.circ(0,0,35,DIM,.9,'9 3 3 3'); v.origin(); v.cm(0,0,15); v.rad(*P[0],14,40,50,'3X '); v.dia(*P[0],12,150,110,'3X '); v.dia(0,0,30,250,50); v.dia(0,0,70,20,90,'',' B.C.'); v.ang(0,0,125,90,-30,'120°',2) ; D.svg('d4'); A['sketch4']=(ar(35,14,30),ar(40,14,30))
    return A
# ---- interface map, mouse, troubleshooting, GD&T, drawing sheet
def ui():
    D=Draw(1100,640,1,'#e3e6e9',14); o=D.o; R_=lambda x,y,w,h,f='#fff',s='#a9afb6',rx=0:o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" stroke="{s}" rx="{rx}"/>')
    from PIL import Image; import io
    im=Image.open(OUT+'img/v_iso.webp').convert('RGB'); b=io.BytesIO(); im.save(b,'JPEG',quality=88); R_(280,118,776,494,'#eef0f2'); o.append(f'<image x="280" y="118" width="776" height="494" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,{base64.b64encode(b.getvalue()).decode()}"/>')
    R_(0,0,1100,28,'#f7f8f9'); [D.text(x,19,t,13,'start') for x,t in zip((16,56,96,142,192,242,318),('File','Edit','View','Insert','Tools','Window','Help'))]; R_(860,5,190,18,'#fff'); D.text(868,19,'Search commands',12,'start','#777')
    R_(0,28,1100,64,'#fff'); 
    for i,(t,u) in enumerate((('Extruded','Boss/Base'),('Revolved','Boss/Base'),('Swept','Boss/Base'),('Extruded','Cut'),('Hole','Wizard'),('Linear','Pattern'),('Fillet',''),('Shell',''),('Reference','Geometry'))): x=60+i*112; o.append(f'<path d="M{x-12} {44}l12 -7 12 7v12l-12 7 -12 -7z" fill="{"#ff4f00" if i==0 else "#c9ced4"}" stroke="#555"/>'); D.text(x,76,t,11.5); D.text(x,88,u,11.5)
    R_(0,92,1100,26,'#eceff1'); [D.text(x,110,t,13,'start',INK if t=='Features' else '#555',700 if t=='Features' else 400) for x,t in ((16,'Features'),(96,'Sketch'),(160,'Sheet Metal'),(258,'Weldments'),(350,'Evaluate'))]
    R_(0,118,280,494,'#fff'); R_(0,118,280,30,'#eceff1'); [R_(10+i*36,122,30,22,'#fff' if i==0 else '#dfe3e7') for i in range(5)]
    for i,(ind,t) in enumerate(((0,'Bracket (Default)'),(1,'History'),(1,'Sensors'),(1,'Annotations'),(1,'Material <AISI 1020>'),(1,'Front Plane'),(1,'Top Plane'),(1,'Right Plane'),(1,'Origin'),(1,'Boss-Extrude1'),(2,'Sketch1'),(1,'Boss-Extrude2'),(1,'Cut-Extrude1'),(1,'Fillet1'))): y=172+i*24; o.append(f'<rect x="{16+ind*20}" y="{y-11}" width="12" height="12" rx="2" fill="{"#ff4f00" if "Ex" in t or "Fil" in t else "#b9c0c8"}"/>'); D.text(36+ind*20,y,t,13.5,'start')
    o.append('<rect x="8" y="494" width="262" height="4" fill="#2f6fe0"/>')
    R_(480,126,330,24,'#fff',rx=5); [o.append(f'<circle cx="{500+i*32}" cy="138" r="7" fill="#c9ced4" stroke="#555"/>') for i in range(10)]; R_(1056,118,44,494,'#f7f8f9'); [R_(1064,130+i*40,28,28,'#dfe3e7') for i in range(6)]
    R_(1000,126,22,22,'#dff3d8','#3c9a2b'); o.append('<path d="M1004 137l5 6 9-12" stroke="#2f8a20" stroke-width="2.5" fill="none"/>'); R_(1026,126,22,22,'#fbe0dd','#c33'); D.text(1037,143,'×',17,fill=RD)
    x,y=322,570; D.line(x,y,x+34,y+8,3,RD); D.line(x,y,x,y-36,3,GN); D.line(x,y,x-22,y+16,3,BL); D.text(x+44,y+14,'X',13); D.text(x,y-42,'Y',13); D.text(x-30,y+28,'Z',13)
    R_(0,612,1100,28,'#eceff1'); D.text(12,631,'Editing Part',13,'start'); D.text(1040,631,'MMGS',13)
    for n,(x,y) in enumerate(((590,60),(330,105),(258,300),(258,496),(900,300),(645,164),(1012,168),(372,540),(1078,398),(985,626)),1):
        o.append(f'<circle cx="{x}" cy="{y}" r="15" fill="#ff4f00" stroke="#fff" stroke-width="2"/>'); D.text(x,y+5.5,n,15,fill='#111',weight=700)
    # move marker 5 to the graphics area
    D.svg('ui')
def mouse():
    D=Draw(760,380,1,'#ffffff',16); o=D.o
    o.append('<path d="M290 120c0-60 30-84 90-84s90 24 90 84v130c0 60-35 92-90 92s-90-32-90-92z" fill="#e6e9ec" stroke="#222" stroke-width="2.5"/><path d="M290 160h180M380 36v44M380 130v30" stroke="#222" stroke-width="2" fill="none"/><rect x="368" y="78" width="24" height="54" rx="12" fill="#ff4f00" stroke="#222" stroke-width="2"/>')
    def lb(x,y,X,Y,T,a): D.line(x,y,X,Y,1.4,'#222'); [D.text(X+(8 if a=='start' else -8),Y+5+i*22,t,16 if i==0 else 15,a,weight=700 if i==0 else 400,fill=INK if i==0 else '#444') for i,t in enumerate(T)]
    lb(330,95,236,70,['Left button','Select','Ctrl + click: add to selection'],'end'); lb(430,95,520,56,['Right button','Shortcut menu','Hold and drag: mouse gestures'],'start')
    lb(390,112,520,172,['Middle button (wheel)','Drag: rotate the model','Scroll: zoom','Ctrl + drag: pan','Shift + drag: smooth zoom','Double-click: zoom to fit'],'start'); D.svg('mouse')
def gdt():
    D=Draw(900,430,1,'#fff',16); o=D.o
    def fr(x,y,cells,ws):
        for t,w in zip(cells,ws): o.append(f'<rect x="{x}" y="{y}" width="{w}" height="38" fill="#fff" stroke="#111" stroke-width="1.8"/>'); D.text(x+w/2,y+25,t,18); x+=w
    # position symbol
    fr(70,60,['','Ø0.2','A','B','C'],[46,120,42,42,42]); o.append('<circle cx="93" cy="79" r="8" fill="none" stroke="#111" stroke-width="1.8"/><path d="M80 79h26M93 66v26" stroke="#111" stroke-width="1.8"/>')
    for x,X,Y,t in((93,93,160,'What: position'),(176,160,200,'How far off: a Ø0.2 mm zone'),(300,440,160,'From where: datums A, then B, then C')): D.line(x,100,x,Y-20,1.2); D.text(X,Y,t,15,'middle' if X>100 else 'middle')
    G=[('Flatness','M8 26L16 10H36L28 26Z'),('Perpendicular','M22 8V28M8 28H36'),('Parallel','M10 28L22 8M22 28L34 8'),('Circularity','c'),('Runout','M10 28L32 9M32 9l-10 2M32 9l-3 10'),('Profile','M8 26A14 14 0 0 1 36 26Z'),('Cylindricity','cy')]
    for i,(t,p) in enumerate(G):
        x=40+i*120; y=270; o.append(f'<rect x="{x+22}" y="{y}" width="46" height="38" fill="#fff" stroke="#111" stroke-width="1.8"/><g transform="translate({x+23} {y+1})" fill="none" stroke="#111" stroke-width="2">'+({'c':'<circle cx="22" cy="18" r="11"/>','cy':'<circle cx="22" cy="18" r="8"/><path d="M8 29L17 7M27 29L36 7"/>'}.get(p) or f'<path d="{p}"/>')+'</g>'); D.text(x+45,y+62,t,14)
    D.text(450,400,'A feature control frame reads left to right. Position is the one you will use most for bolt holes.',15); D.svg('gdt')
def sheetview():
    s=p_lbr()[-1]; D=Draw(1100,720,2.7); o=D.o; o.append('<rect x="14" y="14" width="1072" height="692" fill="none" stroke="#111" stroke-width="2"/>'); T_=lambda x,y,t:D.text(x,y,t,15,fill='#c23a00',weight=700)
    f=D.view(s,'front',(190,520)); f.h(-40,40,40); f.v(0,80,-40,-40); T_(190,600,'Front view'); t=D.view(s,'top',(190,170)); T_(190,70,'Projected view (top)'); r=D.view(s,'right',(430,520)); T_(430,600,'Projected view (right)'); 
    half=s.cut(F(0).rect(400,400).extrude(200)); q=D.view(half,'front',(700,520),hidden=False); q.hatch(s,'z',0); T_(700,600,'Section A-A'); x,_=t.p(-48,0); D.line(x-14,170,190+130,170,1.6,'#111','16 4 4 4'); D.text(x-22,160,'A',18,weight=700); D.text(330,160,'A',18,weight=700)
    D.view(s,'iso',(900,270),hidden=False,k=2.2); T_(900,400,'Isometric view'); 
    o.append('<circle cx="600" cy="140" r="86" fill="none" stroke="#111" stroke-width="1.2"/><clipPath id="c"><circle cx="600" cy="140" r="85"/></clipPath><g clip-path="url(#c)">'); z=D.view(s,'front',(600+28*7,140+12*7),hidden=False,k=7); o.append('</g>'); z.rad(-22,18,6,225,40,inside=True); T_(600,256,'Detail view B (scale 2.6:1)'); c=f.p(-28,12); o.append(f'<circle cx="{c[0]}" cy="{c[1]}" r="26" fill="none" stroke="#111" stroke-width="1.2"/>'); D.text(c[0]+32,c[1]-18,'B',18,weight=700)
    o.append('<g fill="#fff" stroke="#111" stroke-width="1.6"><rect x="760" y="626" width="326" height="80"/><path d="M760 666h326M920 626v80M1010 666v40"/></g>'); D.text(770,650,'L-bracket',16,'start',weight=700); D.text(930,650,'AISI 1020',14,'start'); D.text(770,690,'Drawn by',13,'start'); D.text(930,690,'Scale 1:1',13,'start'); D.text(1020,690,'Sheet 1',13,'start'); D.svg('sheet')
def problems():
    # link + pin drawing, assembly
    from lessons import link,pin,tube
    k=link(); p=pin(); D=Draw(1000,560,3.6); f=D.view(k,'right',(150,430)); f.cl(0,-20,0,100); f.cm(0,0,8); f.cm(0,80,8); f.v(0,80,70,0,0); f.dia(0,80,16,140,56,'2X '); f.rad(0,80,16,40,40,'2X '); g=D.view(k,'front',(370,430)); g.h(-9,9,30,-16); D.text(230,535,'LINK (AISI 1020)',14,weight=700)
    q=D.view(p,'front',(660,250)); q.cl(-34,0,36,0); q.h(-28,25,56,-8); q.h(25,30,-40,12,tx=1); q.v(-8,8,-36,-28,t='Ø#'); q.v(-12,12,60,30,t='Ø#'); D.text(660,390,'PIN (AISI 1020)',14,weight=700); D.svg('asm_parts')
    X,Z,H=300,200,500; D=Draw(900,560,.62); v=D.view(None,'',(230,170)); c=[(-X,Z),(X,Z),(X,-Z),(-X,-Z)]; v.ln(c,BL,2.4,close=True); v.h(-X,X,-34,Z); v.v(-Z,Z,34,X); D.text(230,320,'TOP: FRAME SKETCH',13); w=D.view(None,'',(230,370)); w.ln([(-X,-250),(-X,0),(X,0),(X,-250)],BL,2.4); w.v(-250,0,40,X,t='500'); D.text(230,552,'FRONT: 4 LEGS DOWN',13)
    ax=lambda x,y,z:((x-z)*.707*.78+0,(y*.86-(x+z)*.36)); u=D.view(None,'',(680,190),k=.58)
    P=[(-X,0,Z),(X,0,Z),(X,0,-Z),(-X,0,-Z)]; u.ln([ax(*q) for q in P],BL,2.6,close=True); [u.ln([ax(*q),ax(q[0],-500,q[2])],BL,2.6) for q in P]; o=D.o; D.svg('frame')
    D=Draw(900,470,5); v=D.view(None,'',(330,340)); t,Ri=2,3; x=40
    out=[(-x,35),(-x,5)]+[(-35+5*math.cos(a),5+5*math.sin(a)) for a in np.linspace(math.pi,1.5*math.pi,12)]+[(35+5*math.cos(a),5+5*math.sin(a)) for a in np.linspace(1.5*math.pi,2*math.pi,12)]+[(x,35),(x-2,35),(x-2,5)]+[(35+3*math.cos(a),5+3*math.sin(a)) for a in np.linspace(0,-.5*math.pi,12)]+[(-35+3*math.cos(a),5+3*math.sin(a)) for a in np.linspace(1.5*math.pi,math.pi,12)]+[(-38,35)]
    v.ln(out,close=True,fill='#dfe3e7'); v.h(-40,40,50); v.v(0,35,-50,-40); v.h(38,40,-36,35,tx=1); v.lead(35-3+5.1-.0,2.9+.0,-90,-60,'2X R3 INSIDE') ; D.text(330,60,'2 mm sheet, K-factor 0.44, 70 mm deep',15); D.text(700,330,'Flat length = ?',18,weight=700); v2=D.view(None,'',(700,230),k=1.6); v2.ln([(-72,-3),(72,-3),(72,3),(-72,3)],close=True,fill='#dfe3e7'); v2.h(-72,72,-28,3,t='?'); D.svg('sheetmetal')
    D=Draw(900,420,3); v=D.view(None,'',(120,220)); v.ln([(0,-5),(200,-5),(200,5),(0,5)],close=True,fill='#dfe3e7'); [D.line(120,220-50+i*12,104,220-40+i*12,1.4,'#222') for i in range(9)]; D.line(120,166,120,274,3,'#222'); v.h(0,200,60,-5); D.line(720,130,720,196,3,'#c23a00'); D.arrow(720,204,math.pi/2,'#c23a00'); D.text(720,118,'150 N',16,weight=700,fill='#c23a00'); w=D.view(None,'',(820,220)); w.ln([(-10,-5),(10,-5),(10,5),(-10,5)],close=True,fill='#dfe3e7'); w.h(-10,10,60,-5); w.v(-5,5,-24,-10) ; D.svg('beam')
if __name__=='__main__':
    states(); rels(); tools(); print(drills()); ui(); mouse(); gdt(); sheetview(); problems()
