"""Original GD&T diagrams: left = callout on a drawing, right = the tolerance zone it creates."""
import math,os,re
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','draw','')
INK='#15171a';BL='#1f5fe0';OR='#ff4f00';PT='#dfe3e7';G='#5b6169'
SYM={ # 24 x 24 stroke paths
'str':'M2 12H22','flat':'M2 18L8 6H22L16 18Z','circ':'M12 4a8 8 0 1 0 .01 0Z','cyl':'M12 6.500a5.500 5.500 0 1 0 .01 0ZM2 21L8 3M16 21L22 3',
'par':'M5 21L12 3M12 21L19 3','perp':'M12 3V20M3 20H21','ang':'M21 19H3L19 5','pline':'M3 18A9 10 0 0 1 21 18','psurf':'M3 18A9 10 0 0 1 21 18Z',
'pos':'M12 5.500a6.500 6.500 0 1 0 .01 0ZM12 1V23M1 12H23','conc':'M12 3a9 9 0 1 0 .01 0ZM12 7.500a4.500 4.500 0 1 0 .01 0Z','sym':'M6 6H18M2 12H22M6 18H18','run':'M5 20L18 5M18 5l-7 3M18 5l-1.500 7.500','trun':'M2 20H12M2 20L11 6M11 6l-5 3M11 6l-.5 6M12 20L21 6M21 6l-5 3M21 6l-.5 6'}
class S:
    def __init__(s,w=660,h=220): s.w,s.h,s.o=w,h,[]
    def a(s,t): s.o.append(t); return s
    def ln(s,p,c=INK,w=1.8,d=None,f='none',z=False,op=1): return s.a('<path d="M'+'L'.join('%.1f %.1f'%tuple(q) for q in p)+('Z' if z else '')+f'" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" opacity="{op}"'+(f' stroke-dasharray="{d}"' if d else '')+'/>')
    def p(s,d,c=INK,w=1.8,f='none',da=None,op=1): return s.a(f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" opacity="{op}"'+(f' stroke-dasharray="{da}"' if da else '')+'/>')
    def ci(s,x,y,r,c=INK,w=1.8,f='none',d=None): return s.a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{d}"' if d else '')+'/>')
    def el(s,x,y,a,b,c=INK,w=1.8,f='none',d=None): return s.a(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{d}"' if d else '')+'/>')
    def t(s,x,y,t,sz=15,an='middle',c=INK,w=400): return s.a(f'<text x="{x}" y="{y}" font-size="{sz}" text-anchor="{an}" fill="{c}" font-weight="{w}">{t}</text>')
    def ar(s,x,y,a,c=INK):
        q=lambda b:(x+9*math.cos(b),y+9*math.sin(b)); return s.ln([(x,y),q(a+math.pi-.3),q(a+math.pi+.3)],c,.8,f=c,z=True)
    def lead(s,x0,y0,x1,y1): s.ln([(x0,y0),(x1,y1)],INK,1.3); return s.ar(x1,y1,math.atan2(y1-y0,x1-x0))
    def frame(s,x,y,sym,tol,dats=''):
        cells=[('@'+sym,30),(tol,16+9*len(tol.replace('*',''))+(20 if '*' in tol else 0))]+[(d,24) for d in dats]; X=x
        for v,w in cells:
            s.a(f'<rect x="{X}" y="{y}" width="{w}" height="28" fill="#fff" stroke="{INK}" stroke-width="1.5"/>')
            if v[0]=='@': s.a(f'<path transform="translate({X+3} {y+2})" d="{SYM[sym]}" fill="none" stroke="{INK}" stroke-width="1.8"/>')
            elif '*' in v: s.t(X+w/2-10,y+20,v.replace('*',''),16); s.ci(X+w-15,y+14,8.5,w=1.3); s.t(X+w-15,y+19,'M',12)
            else: s.t(X+w/2,y+20,v,16)
            X+=w
        return X
    def dat(s,x,y,l='A',d='down'):
        """datum triangle touching (x,y) with a box"""
        k={'down':(0,1),'up':(0,-1),'left':(-1,0),'right':(1,0)}[d]; n=(-k[1],k[0]); b=(x+k[0]*10,y+k[1]*10)
        s.ln([(x,y),(b[0]+n[0]*7,b[1]+n[1]*7),(b[0]-n[0]*7,b[1]-n[1]*7)],INK,1,f=INK,z=True); e=(x+k[0]*24,y+k[1]*24); s.ln([b,e],INK,1.3); c=(e[0]+k[0]*11,e[1]+k[1]*11); s.a(f'<rect x="{c[0]-11}" y="{c[1]-11}" width="22" height="22" fill="#fff" stroke="{INK}" stroke-width="1.5"/>'); return s.t(c[0],c[1]+5.5,l,15)
    def base(s,x0,x1,y,l='A'):
        s.ln([(x0,y),(x1,y)],INK,2.6); [s.ln([(x,y),(x-8,y+9)],G,1) for x in range(int(x0)+10,int(x1)+1,11)]; return s.t(x1+6,y+14,'Datum '+l,13.5,'start',G) if l else s
    def zone(s,x0,x1,y0,y1): s.a(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="{BL}" opacity=".16"/>'); s.ln([(x0,y0),(x1,y0)],BL,1.8); return s.ln([(x0,y1),(x1,y1)],BL,1.8)
    def save(s,n): open(OUT+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}" font-family="Arial,Helvetica,sans-serif"><rect width="100%" height="100%" fill="#fff"/>'+''.join(s.o)+'</svg>')
def wave(x0,x1,y,a,k=2.3,ph=.4,n=60): return [(x0+(x1-x0)*i/n,y+a*math.sin(ph+k*2*math.pi*i/n)*(.75+.25*math.cos(5*i/n))) for i in range(n+1)]
def rot(P,c,a): a=math.radians(a); return [(c[0]+(x-c[0])*math.cos(a)-(y-c[1])*math.sin(a),c[1]+(x-c[0])*math.sin(a)+(y-c[1])*math.cos(a)) for x,y in P]
def new(): s=S(); s.ln([(330,16),(330,204)],'#cfd2d6',1); return s
def shaft(s,x=60,y=100,w=150,h=56): s.ln([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],f='#fff',z=True); s.ln([(x-12,y+h/2),(x+w+12,y+h/2)],G,1,'12 4 3 4')
def size(s,x,y0,y1,t):  # vertical size dimension at x
    s.ln([(x,y0),(x,y1)],INK,1.1); s.ar(x,y0,-math.pi/2); s.ar(x,y1,math.pi/2); s.t(x+7,(y0+y1)/2+5,t,14,'start')
def fos(s,x,y0,y1,t,sym,tol,d='',fy=26):  # frame hung under a size dimension: controls the axis or mid-plane
    s.ln([(x,y0),(x,y1)],INK,1.1); s.ar(x,y0,-math.pi/2); s.ar(x,y1,math.pi/2); s.ln([(x,y0),(x,fy+28)],INK,1.1); s.t(x-22,fy-6,t,15,'start'); s.frame(x-22,fy,sym,tol,d)
Z={}
def z(f): Z[f.__name__]=f; return f
@z
def g_str_s():
    s=new(); shaft(s); X=s.frame(120,30,'str','0.05'); s.lead(128,58,110,100)
    s.ln([(380,80),(600,80),(600,160),(380,160)],'#9aa0a8',1.2,f=PT,z=True); s.zone(380,600,68,92); s.ln(wave(380,600,80,8),OR,3); s.t(490,190,'One line along the surface',16.5,c=G); return s
@z
def g_str_a():
    s=new(); shaft(s,x=80); s.ln([(60,100),(80,100)],G,1); s.ln([(60,156),(80,156)],G,1); fos(s,62,100,156,'Ø10 ±0.05','str','Ø0.05')
    top=[(380+220*i/30,72+22*math.sin(math.pi*i/30)) for i in range(31)]; bot=[(x,y+58) for x,y in top]; s.ln(top+bot[::-1],'#9aa0a8',1.4,f=PT,z=True); s.zone(370,610,100,126); s.el(610,113,5,13,BL); s.ln([(x,y+29) for x,y in top],OR,3); s.t(490,190,'Center line in a thin cylinder',16.5,c=G); return s
@z
def g_flat_s():
    s=new(); s.ln([(60,110),(220,110),(220,160),(60,160)],f='#fff',z=True); s.frame(120,36,'flat','0.05'); s.lead(128,64,112,110)
    f=lambda x,y,k:(385+x+k*46,110-k*34+y); pl=lambda y,c,o:s.ln([f(0,y,0),f(180,y,0),f(180,y,1),f(0,y,1)],c,1.6,f=c,z=True,op=o)
    s.ln([f(0,0,0),f(180,0,0),f(180,55,0),f(0,55,0)],'#9aa0a8',1.2,f=PT,z=True); s.ln([f(180,0,0),f(180,0,1),f(180,55,1),f(180,55,0)],'#9aa0a8',1.2,f='#c9ced4',z=True); pl(8,BL,.3); a=[f(180*i/30,5*math.sin(i/3.5),0) for i in range(31)]; b=[f(180*i/30,5*math.sin(i/3.5+1),1) for i in range(31)]; s.ln(a+b[::-1],OR,1.8,f='#ffb48f',z=True); pl(-9,BL,.28); s.t(490,196,'Surface between two planes',16.5,c=G); return s
@z
def g_flat_m():
    s=new(); s.ln([(90,100),(240,100),(240,150),(90,150)],f='#fff',z=True); s.ln([(60,100),(90,100)],G,1); s.ln([(60,150),(90,150)],G,1); fos(s,68,100,150,'10 ±0.05','flat','0.05')
    top=[(380+220*i/30,74+18*math.sin(math.pi*i/30)) for i in range(31)]; bot=[(x,y+54) for x,y in top]; s.ln(top+bot[::-1],'#9aa0a8',1.4,f=PT,z=True); s.zone(370,610,98,122); s.ln([(x,y+27) for x,y in top],OR,3); s.t(490,190,'The middle of the thickness',16.5,c=G); return s
@z
def g_circ():
    s=new(); s.ci(130,140,44); s.ln([(78,140),(182,140)],G,1,'12 4 3 4'); s.ln([(130,88),(130,192)],G,1,'12 4 3 4'); s.frame(170,34,'circ','0.05'); s.lead(178,62,160,107)
    s.ci(480,100,72,BL,1.8,'#dbe5fb'); s.ci(480,100,56,BL,1.8,'#fff'); P=[(480+(64+5*math.sin(5*a)+2*math.sin(2*a))*math.cos(a),100+(64+5*math.sin(5*a)+2*math.sin(2*a))*math.sin(a)) for a in [i*math.pi/60 for i in range(120)]]; s.ln(P,OR,3,z=True); s.t(480,196,'Each slice, between two circles',16.5,c=G); return s
def cylv(s,x0,x1,y,R,k=.32,c=INK,f=PT): s.p(f'M{x0} {y-R}H{x1}A{R*k} {R} 0 0 1 {x1} {y+R}H{x0}A{R*k} {R} 0 0 1 {x0} {y-R}Z',c,1.4,f); return s.el(x0,y,R*k,R,c,1.4,f)
@z
def g_cyl():
    s=new(); shaft(s); s.frame(120,30,'cyl','0.05'); s.lead(128,58,110,100)
    cylv(s,400,580,98,62,c=BL,f='#dbe5fb'); up=wave(400,580,46,4); lo=wave(400,580,150,4,ph=2); s.ln(up+[(580+17*math.sin(math.pi*i/16),98-52*math.cos(math.pi*i/16)) for i in range(1,16)]+lo[::-1],OR,2.6,f='#ffd3bd',z=True); s.el(400,98,17,52,OR,2.6,'#ffb48f'); cylv.__doc__; s.el(400,98,14,42,BL,1.6,'#fff'); s.t(490,192,'Surface between two cylinders',16.5,c=G); return s
@z
def g_par_s():
    s=new(); s.ln([(60,100),(220,100),(220,156),(60,156)],f='#fff',z=True); s.frame(110,30,'par','0.05','A'); s.lead(118,58,105,100); s.dat(190,156)
    s.ln([(380,80),(570,80),(570,160),(380,160)],'#9aa0a8',1.2,f=PT,z=True); s.zone(370,580,66,92); s.ln(wave(380,570,79,8),OR,3); s.base(365,585,160); return s
@z
def g_par_a():
    s=new(); s.ln([(50,96),(230,96),(230,160),(50,160)],f='#fff',z=True); s.ci(140,122,14); s.ln([(118,122),(162,122)],G,1,'9 3 3 3'); s.lead(196,62,151,112); s.t(180,24,'Ø10 ±0.05',15,'start'); s.frame(180,32,'par','0.05','A'); s.dat(70,160)
    s.ln([(380,70),(570,70),(570,160),(380,160)],'#9aa0a8',1.2,f=PT,z=True); s.ln([(380,92),(570,84)],G,1.2,'6 4'); s.ln([(380,132),(570,124)],G,1.2,'6 4'); s.zone(370,580,100,116); s.ln([(380,112),(570,104)],OR,3); s.base(365,585,160); s.t(475,58,'The hole’s axis',16.5,c=G); return s
@z
def g_perp_s():
    s=new(); s.ln([(70,80),(130,80),(200,160),(70,160)],f='#fff',z=True); s.frame(150,22,'perp','0.05','A'); s.ln([(150,36),(34,36),(34,110)],INK,1.3); s.lead(34,110,70,122); s.dat(170,160)
    s.ln([(410,40),(480,40),(560,160),(410,160)],'#9aa0a8',1.2,f=PT,z=True); s.a(f'<rect x="398" y="30" width="24" height="130" fill="{BL}" opacity=".16"/>'); [s.ln([(x,30),(x,160)],BL,1.8) for x in(398,422)]; s.ln([(410+7*math.sin(.4+i/6),40+i*2) for i in range(61)],OR,3); s.base(370,585,160); return s
@z
def g_perp_a():
    s=new(); s.ln([(60,110),(220,110),(220,160),(60,160)],f='#fff',z=True); [s.ln([(x,110),(x,160)],INK,1.2,'6 4') for x in(126,154)]; s.ln([(140,100),(140,168)],G,1,'9 3 3 3'); s.lead(176,72,154,110); s.t(168,30,'Ø10 ±0.05',15,'start'); s.frame(168,42,'perp','Ø0.05','A'); s.dat(80,160)
    s.ln([(390,80),(570,80),(570,160),(390,160)],'#9aa0a8',1.2,f=PT,z=True); s.ln([(455,80),(461,160)],G,1.3,'6 4'); s.ln([(497,80),(503,160)],G,1.3,'6 4'); s.a(f'<rect x="467" y="56" width="24" height="104" fill="{BL}" opacity=".16"/>'); [s.ln([(x,56),(x,160)],BL,1.8) for x in(467,491)]; s.el(479,56,12,4,BL,1.8,'#fff'); s.ln([(474,62),(482,160)],OR,3); s.base(365,585,160); s.t(505,62,'Axis inside a cylinder',14,'start',G); return s
@z
def g_ang_s():
    s=new(); s.ln([(60,160),(220,160),(220,76)],f='#fff',z=True); s.a('<path d="M100 160A40 40 0 0 0 95 141" fill="none" stroke="#15171a" stroke-width="1.2"/>'); s.a('<rect x="104" y="137" width="36" height="21" fill="#fff" stroke="#15171a" stroke-width="1.4"/>'); s.t(122,153,'28°',14); s.frame(60,40,'ang','0.05','A'); s.lead(110,68,140,117); s.dat(180,160)
    c=(400,160); s.ln([(400,160),(580,160),(580,64)],'#9aa0a8',1.2,f=PT,z=True); q=rot([(395,149),(610,149),(610,171),(395,171)],c,-28); s.ln(q,BL,0,f=BL,z=True,op=.16); s.ln(q[:2],BL); s.ln(q[2:],BL); s.ln(rot(wave(402,602,160,6),c,-28),OR,3); s.base(375,592,160,''); s.t(470,190,'Datum A',13.5,c=G); return s
@z
def g_ang_a():
    s=new(); s.ln([(50,106),(230,106),(230,162),(50,162)],f='#fff',z=True); a=60; k=1/math.tan(math.radians(a)); [s.ln([(x+56*k,106),(x,162)],INK,1.2,'6 4') for x in(96,128)]; s.ln([(108,168),(152,92)],G,1,'9 3 3 3'); s.a('<rect x="148" y="139" width="36" height="20" fill="#fff" stroke="#15171a" stroke-width="1.4"/>'); s.t(166,154,'60°',14); s.lead(190,68,163,104); s.t(182,28,'Ø10 ±0.05',15,'start'); s.frame(182,40,'ang','Ø0.05','A'); s.dat(70,162)
    c=(475,120); s.ln([(385,80),(570,80),(570,160),(385,160)],'#9aa0a8',1.2,f=PT,z=True); q=rot([(462,56),(488,56),(488,166),(462,166)],c,30); s.ln(q,BL,0,f=BL,z=True,op=.16); s.ln([q[0],q[3]],BL); s.ln([q[1],q[2]],BL); s.ln(rot([(470,60),(480,164)],c,30),OR,3); s.base(365,585,160); return s
def prof(cx,cy,r,w,o=0): return [(cx-w+0,cy+58)]+[(cx-w-o*0+ (w+w)*i/40*1.0,cy-(r+o)*math.sin(math.pi*i/40)-o*0) for i in range(41)]+[(cx+w,cy+58)]
def arcp(cx,cy,a,b,n=50): return [(cx-a*math.cos(math.pi*i/n),cy-b*math.sin(math.pi*i/n)) for i in range(n+1)]
@z
def g_pline():
    s=new(); s.ln([(60,160)]+arcp(140,126,80,46)+[(220,160)],f='#fff',z=True); s.frame(190,28,'pline','0.05','A'); s.lead(198,56,182,85); s.dat(80,160)
    s.ln([(390,160)]+arcp(480,120,90,66)+[(570,160)],'#9aa0a8',1.2,f=PT,z=True); s.ln(arcp(480,120,100,76)+arcp(480,120,80,56)[::-1],BL,0,f=BL,z=True,op=.16); s.ln(arcp(480,120,100,76),BL); s.ln(arcp(480,120,80,56),BL); s.ln([(480-(90+6*math.sin(i/3))*math.cos(math.pi*i/50),120-(66+6*math.sin(i/3))*math.sin(math.pi*i/50)) for i in range(51)],OR,3); s.base(365,595,160,''); s.t(480,192,'One slice of the shape at a time',16.5,c=G); return s
@z
def g_psurf():
    s=new(); s.ln([(60,160)]+arcp(140,126,80,46)+[(220,160)],f='#fff',z=True); s.frame(190,28,'psurf','0.05','A'); s.lead(198,56,182,85); s.dat(80,160)
    d=(46,-30); P=arcp(450,130,74,56); Q=[(x+d[0],y+d[1]) for x,y in P]; s.ln([(376,160)]+P+[(524,160)],'#9aa0a8',1.2,f=PT,z=True); s.ln([(524,160),(524,130),(570,100),(570,130)],'#9aa0a8',1.2,f='#c9ced4',z=True); A=arcp(450,130,84,66); B=[(x+d[0],y+d[1]) for x,y in A]; s.ln(P+Q[::-1],OR,1.8,f='#ffb48f',z=True); s.ln(A+B[::-1],BL,1.6,f=BL,z=True,op=.25); s.ln(A,BL); s.ln(B,BL); s.base(360,540,160,''); s.t(480,192,'The whole surface at once',16.5,c=G); return s
@z
def g_pos():
    s=new(); s.ln([(70,72),(230,72),(230,170),(70,170)],f='#fff',z=True); s.ci(140,124,15); s.ln([(118,124),(162,124)],G,1,'9 3 3 3'); s.ln([(140,102),(140,146)],G,1,'9 3 3 3'); s.lead(196,56,152,114); s.t(136,18,'Ø10 ±0.05',15,'start'); s.t(58,204,'A is the back face',13.5,'start',G); s.frame(136,26,'pos','Ø0.05*','ABC'); s.dat(70,150,'B','left'); s.dat(200,170,'C','down')
    s.ln([(370,30),(590,30),(590,180),(370,180)],'#9aa0a8',1.4,f=PT,z=True); s.ci(480,104,48,G,1.3,'#fff','6 4'); s.ci(480,104,22,BL,1.8,'#dbe5fb'); s.ln([(370,104),(480,104)],INK,1.1); s.ln([(480,180),(480,104)],INK,1.1)
    for x,y in((425,104),(480,152)): s.a(f'<rect x="{x-16}" y="{y-11}" width="32" height="22" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'); s.t(x,y+5,'40' if y==104 else '30',14)
    s.ci(490,94,4,OR,1,OR); s.t(500,88,'actual axis',13.5,'start'); s.t(480,204,'Axis close to its exact spot',16.5,c=G); return s
def stepshaft(s): s.ln([(50,88),(130,88),(130,160),(50,160)],f='#fff',z=True); s.ln([(130,100),(230,100),(230,148),(130,148)],f='#fff',z=True); s.ln([(38,124),(244,124)],G,1,'12 4 3 4')
def step3(s,R=30): s.ln([(370,70),(430,70),(430,158),(370,158)],'#9aa0a8',1.3,f=PT,z=True); s.ln([(430,114-R),(590,114-R),(590,114+R),(430,114+R)],'#9aa0a8',1.3,f='#eceff1',z=True)
@z
def g_conc():
    s=new(); stepshaft(s); s.dat(80,160); s.lead(186,62,186,100); s.t(170,24,'Ø10 ±0.05',15,'start'); s.frame(170,34,'conc','Ø0.05','A')
    step3(s); s.zone(430,596,104,124); s.ln([(360,114),(605,114)],INK,1.1,'12 4 3 4'); [s.ci(440+i*18,114+5*math.sin(i*1.7),3.2,OR,1,OR) for i in range(9)]; s.t(480,190,'Mid-points, around datum A',16.5,c=G); return s
@z
def g_sym():
    s=new(); s.ln([(60,84),(220,84),(220,170),(60,170),(60,140),(130,140),(130,112),(60,112)],f='#fff',z=True); s.ln([(40,112),(60,112)],G,1); s.ln([(40,140),(60,140)],G,1); s.ln([(46,112),(46,62)],INK,1.1); s.ar(46,112,-math.pi/2+math.pi); s.ar(46,140,-math.pi/2); s.ln([(46,140),(46,152)],INK,1.1); s.t(24,26,'10 ±0.05',15,'start'); s.frame(24,34,'sym','0.05','A'); s.ln([(220,84),(258,84)],G,1); s.ln([(220,170),(258,170)],G,1); s.ln([(250,84),(250,170)],INK,1.1); s.ar(250,84,-math.pi/2); s.ar(250,170,math.pi/2); s.dat(250,84,'A','up')
    s.ln([(380,44),(580,44),(580,166),(380,166),(380,132),(500,132),(500,78),(380,78)],'#9aa0a8',1.3,f=PT,z=True); s.zone(366,500,95,115); s.ln([(360,105),(600,105)],INK,1.1,'12 4 3 4'); [s.ci(386+i*18,105+5*math.sin(i*1.7),3.2,OR,1,OR) for i in range(7)]; s.t(480,192,'Mid-points, around datum A',16.5,c=G); return s
@z
def g_run():
    s=new(); stepshaft(s); s.dat(80,160); s.frame(170,34,'run','0.05','A'); s.lead(180,62,170,100)
    step3(s); s.ln([(356,114),(605,114)],INK,1.1,'12 4 3 4'); s.p('M612 98a9 18 0 1 1 -2 34',INK,1.4); s.ar(609,132,2.8); s.ln([(510,84),(510,144)],OR,3); s.ci(510,40,17,INK,1.6,'#fff'); s.ln([(510,40),(519,30)],OR,2); s.ln([(510,57),(510,84)],INK,2); s.a(f'<rect x="502" y="76" width="16" height="15" fill="{BL}" opacity=".25"/>'); s.t(536,36,'Needle moves',13.5,'start',G); s.t(536,52,'0.05 at most',13.5,'start',G); s.t(480,190,'One circle, as the part spins',16.5,c=G); return s
@z
def g_trun():
    s=new(); stepshaft(s); s.dat(80,160); s.frame(170,34,'trun','0.05','A'); s.lead(180,62,170,100)
    step3(s); s.ln([(356,114),(605,114)],INK,1.1,'12 4 3 4'); s.zone(430,590,77,91); s.ln(wave(430,590,84,4),OR,3); s.p('M612 98a9 18 0 1 1 -2 34',INK,1.4); s.ar(609,132,2.8); s.ci(480,36,16,INK,1.6,'#fff'); s.ln([(480,36),(488,27)],OR,2); s.ln([(480,52),(480,82)],INK,2); s.ln([(505,36),(560,36)],INK,1.4); s.ar(562,36,0); s.t(480,190,'The whole length, as the part spins',16.5,c=G); return s
def extras():
    s=S(760,250); y=70; cells=[('@pos',52),('Ø',40),('0.2',64),('M',52),('A',44),('B',44),('C',44)]; X=210; tx=['Which control','Round zone','Zone size','Modifier','First datum','Second','Third']; ps=[]
    s.t(210,52,'Ø10 ±0.05',19,'start'); s.lead(210,92,140,140); s.ci(110,160,34); s.ln([(66,160),(154,160)],G,1,'9 3 3 3'); s.ln([(110,116),(110,204)],G,1,'9 3 3 3')
    for i,(v,w) in enumerate(cells):
        s.a(f'<rect x="{X}" y="{y}" width="{w if i!=1 else w+1}" height="44" fill="#fff" stroke="{INK if i not in(1,2,3) else "none"}" stroke-width="1.8"/>'); c=X+w/2
        if v[0]=='@': s.a(f'<path transform="translate({c-15} {y+7}) scale(1.25)" d="{SYM["pos"]}" fill="none" stroke="{INK}" stroke-width="1.5"/>')
        elif v=='M': s.ci(c,y+22,14,w=1.6); s.t(c,y+28.5,'M',18)
        else: s.t(c,y+30,v,21)
        yy=[150,176,202,176,150,176,202][i]; s.ln([(c,y+50),(c,yy-16)],G,1); s.t(c-(20 if i==0 else 0),yy,tx[i],15); X+=w
    s.a(f'<rect x="262" y="{y}" width="156" height="44" fill="none" stroke="{INK}" stroke-width="1.8"/>'); s.save('gdt_frame')
    s=S(760,250); s.a(f'<rect x="60" y="66" width="270" height="80" fill="{BL}" opacity=".12"/>'); s.ln([(60,66),(330,66)],BL); s.ln([(60,146),(330,146)],BL); T=[(60+270*i/30,68+14*math.sin(math.pi*i/30)) for i in range(31)]; s.ln(T+[(x,y+62) for x,y in T][::-1],INK,1.6,f=PT,z=True); s.t(195,38,'Shaft Ø9.95 ±0.05',17,w=700); s.t(195,176,'Envelope: a perfect Ø10.00 tube',15,c=BL); s.t(195,200,'A smaller shaft has room to bend.',14,c=G); s.t(195,219,'At Ø10.00 it must be perfectly straight.',14,c=G)
    s.a(f'<rect x="440" y="50" width="260" height="112" fill="{PT}" stroke="{INK}" stroke-width="1.4"/>'); H=[(440+260*i/30,70+10*math.sin(math.pi*i/30)) for i in range(31)]; s.ln(H+[(x,y+62) for x,y in H][::-1],INK,1.4,f='#fff',z=True); s.a(f'<rect x="440" y="80" width="260" height="52" fill="{BL}" opacity=".16"/>'); s.ln([(440,80),(700,80)],BL); s.ln([(440,132),(700,132)],BL); s.t(570,38,'Hole Ø10.05 ±0.05',17,w=700); s.t(570,186,'A perfect Ø10.00 pin must pass through',15,c=BL); s.t(195,226,'',1); s.save('gdt_rule1')
    # PDM cycle
    s=S(760,330); bx=lambda x,y,w,h,t,u,f='#fff':(s.a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{f}" stroke="{INK}" stroke-width="2"/>'),s.t(x+w/2,y+h/2-4,t,19,w=700),s.t(x+w/2,y+h/2+20,u,15,c=G))
    bx(30,105,190,120,'Vault','The team’s master copy','#e9eaec'); bx(540,105,190,120,'Your computer','Your local copy','#e9eaec')
    def arrow(y,x0,x1,t,u,c=INK): s.ln([(x0,y),(x1,y)],c,3); s.ar(x1,y,0 if x1>x0 else math.pi,c); s.t(380,y-10,t,17,w=700); s.t(380,y+21,u,14.5,c=G)
    arrow(62,220,535,'1. Get Latest Version','Read-only copy of the newest files'); s.ln([(125,105),(125,62),(220,62)],INK,3); s.ln([(535,62),(635,62),(635,100)],INK,3); s.ar(635,103,math.pi/2)
    arrow(140,220,536,'2. Check Out','Yours to edit. Others can only look',OR); arrow(205,540,224,'4. Check In, with a comment','Saves a new version and unlocks it',OR)
    s.ln([(635,225),(635,285),(400,285)],INK,2,'6 5'); s.t(380,280,'3. Edit and save as usual',17,'end',w=700); s.t(380,302,'Nobody else sees this until you check in',14.5,'end',G); s.save('pdm')
    # options window
    s=S(760,400); R=lambda x,y,w,h,f='#fff',c='#8a9097',r=0:s.a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{c}" stroke-width="1.3"/>'); R(20,16,720,368,'#f3f4f5',INK,8); R(20,16,720,36,INK,INK,8); s.t(38,40,'Tools, Options, System Options',16,'start','#fff'); R(36,66,210,300)
    for i,t in enumerate(('Drawings','Sketch','Assemblies','External References','Default Templates','File Locations','FeatureManager','Hole Wizard/Toolbox')):
        on=i in(3,4,5,7); yy=92+i*33
        if on: s.a(f'<rect x="40" y="{yy-19}" width="202" height="27" rx="4" fill="#ffe0d1"/>')
        s.t(50,yy,t,15,'start',w=700 if on else 400)
    note=[(191,'1','Don’t prompt to save read-only referenced documents'),(224,'2','Pick your part, assembly and drawing templates'),(257,'3','Document Templates: add the team’s folder'),(323,'4','Point to the team’s toolbox folder')]
    for y,n,t in note: s.ln([(246,y-5),(276,y-5)],OR,2); s.ci(290,y-5,13,OR,1,OR); s.t(290,y,n,15,w=700); s.t(312,y,t,15.5,'start')
    s.t(276,92,'The four pages to set on a new install',17,'start',w=700); s.save('options')
if __name__=='__main__':
    for k,f in Z.items(): f().save(k)
    extras()
