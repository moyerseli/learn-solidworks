import math, json, os
from OCP.BRepBuilderAPI import BRepBuilderAPI_Copy
import numpy as np, cadquery as cq, vtk
from vtk.util.numpy_support import numpy_to_vtk, numpy_to_vtkIdTypeArray, vtk_to_numpy
from PIL import Image, ImageDraw, ImageFont
from OCP.HLRBRep import HLRBRep_Algo, HLRBRep_HLRToShape
from OCP.HLRAlgo import HLRAlgo_Projector
from OCP.gp import gp_Ax2, gp_Pnt, gp_Dir
from OCP.BRepLib import BRepLib
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
# --- SOLIDWORKS-style planes: Y is up. off = offset along the plane normal
def F(o=0,c=(0,0)): return cq.Workplane(cq.Plane((c[0],c[1],o),(1,0,0),(0,0,1)))
def T(o=0,c=(0,0)): return cq.Workplane(cq.Plane((c[0],o,-c[1]),(1,0,0),(0,1,0)))
def R(o=0,c=(0,0)): return cq.Workplane(cq.Plane((o,c[1],-c[0]),(0,0,-1),(1,0,0)))
def sh(w): return w.val() if isinstance(w,cq.Workplane) and len(w.vals())==1 else (cq.Compound.makeCompound(w.vals()) if isinstance(w,cq.Workplane) else w)
def vol(w): return sum(s.Volume() for s in (w.solids().vals() if isinstance(w,cq.Workplane) else w.Solids()))
GREY=(.76,.78,.80); NEW=(1.0,.42,.10); BLUE=(.35,.6,.95); RED=(.88,.15,.12)
def newfaces(s,prev):
    """faces of s that do not lie on prev's boundary"""
    if prev is None: return set()
    P=cq.Compound.makeCompound(sh(prev).Faces()); out=set()
    for k,f in enumerate(sh(s).Faces()):
        v,t=f.tessellate(.3,.4); v=np.array([p.toTuple() for p in v]); t=np.array(t)
        if not len(t): continue
        A=np.linalg.norm(np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]),axis=1); o=np.argsort(-A)[:24]; c=v[t[o]].mean(1)
        d=np.array([(lambda q:P.distance(q)-(0 if f.geomType()=='PLANE' else f.distance(q)))(cq.Vertex.makeVertex(*p)) for p in c])
        if (A[o]*(d>.012)).sum()>.5*A[o].sum(): out.add(k)
    return out
def edgepts(e,tol=.15):
    if e.geomType()=='LINE': return [e.startPoint().toTuple(),e.endPoint().toTuple()]
    n=max(8,min(64,int(e.Length()/1.2))); return [e.positionAt(i/n).toTuple() for i in range(n+1)]
def poly(v,t,n=None):
    pd=vtk.vtkPolyData(); P=vtk.vtkPoints(); P.SetData(numpy_to_vtk(np.array(v,float),deep=1)); pd.SetPoints(P)
    t=np.array(t); c=vtk.vtkCellArray(); c.SetCells(len(t),numpy_to_vtkIdTypeArray(np.hstack([np.full((len(t),1),3),t]).astype(np.int64).ravel(),deep=1)); pd.SetPolys(c)
    return pd
def linespd(L):
    pd=vtk.vtkPolyData(); P=vtk.vtkPoints(); C=vtk.vtkCellArray()
    for l in L:
        C.InsertNextCell(len(l))
        for p in l: C.InsertCellPoint(P.InsertNextPoint(*p))
    pd.SetPoints(P); pd.SetLines(C); return pd
VIEWS={'iso':((1,.82,1),(0,1,0)),'front':((0,0,1),(0,1,0)),'top':((0,1,0),(0,0,-1)),'right':((1,0,0),(0,1,0)),
 'isoL':((-1,.82,1),(0,1,0)),'isoB':((1,.82,-1),(0,1,0)),'low':((1,-.7,1),(0,1,0)),'dim':((.55,.5,1),(0,1,0))}
FT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
for p in ['/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf']:
    if os.path.exists(p): FT=p
def render(name,items,view='iso',size=(880,600),zoom=1.0,lines=[],planes=[],labels=[],ref=None,scalars=None):
    """items: list of (shape, dict(color, prev, alpha, new)); lines: (pts,color,width); planes: (4 corners,color); labels: (xyz, text, dx, dy)"""
    S=2; W,H=size[0]*S,size[1]*S
    ren=vtk.vtkRenderer(); ren.SetBackground(.86,.875,.89); ren.SetBackground2(.975,.98,.985); ren.GradientBackgroundOn()
    win=vtk.vtkRenderWindow(); win.SetOffScreenRendering(1); win.SetSize(W,H); win.SetMultiSamples(0); win.AddRenderer(ren)
    ren.SetUseDepthPeeling(1); win.SetAlphaBitPlanes(1); ren.SetMaximumNumberOfPeels(8)
    for it in items:
        s,o=it if isinstance(it,tuple) else (it,{}); s=sh(s); nf=newfaces(s,o['prev']) if o.get('prev') is not None else set()
        if o.get('allnew'): nf=set(range(len(s.Faces())))
        for k,f in enumerate(s.Faces()):
            v,t=f.tessellate(.08,.12)
            if not t: continue
            pd=poly([p.toTuple() for p in v],t)
            nm=vtk.vtkPolyDataNormals(); nm.SetInputData(pd); nm.SplittingOff(); nm.ConsistencyOff(); nm.Update()
            m=vtk.vtkPolyDataMapper(); m.SetInputData(nm.GetOutput()); m.ScalarVisibilityOff()
            m.SetResolveCoincidentTopologyToPolygonOffset(); m.SetRelativeCoincidentTopologyPolygonOffsetParameters(1.5,3)
            a=vtk.vtkActor(); a.SetMapper(m); p=a.GetProperty(); p.SetColor(*(NEW if k in nf else o.get('color',GREY)))
            p.SetAmbient(.32); p.SetDiffuse(.68); p.SetSpecular(.12); p.SetSpecularPower(20); p.SetOpacity(o.get('alpha',1)); ren.AddActor(a)
        L=[edgepts(e) for e in s.Edges() if e.geomType()!='OTHER' and e.Length()>1e-6]
        m=vtk.vtkPolyDataMapper(); m.SetInputData(linespd(L)); a=vtk.vtkActor(); a.SetMapper(m)
        a.GetProperty().SetColor(*o.get('edge',(.1,.1,.12))); a.GetProperty().SetLineWidth(1.6*S*.75); a.GetProperty().LightingOff(); a.GetProperty().SetOpacity(o.get('ealpha',1)); ren.AddActor(a)
    if scalars: 
        for a in scalars: ren.AddActor(a)
    for pts,col,w in lines:
        m=vtk.vtkPolyDataMapper(); m.SetInputData(linespd([pts])); m.SetResolveCoincidentTopologyToPolygonOffset(); m.SetRelativeCoincidentTopologyLineOffsetParameters(-3,-3)
        a=vtk.vtkActor(); a.SetMapper(m); a.GetProperty().SetColor(*col); a.GetProperty().SetLineWidth(w*S); a.GetProperty().LightingOff(); ren.AddActor(a)
    for c,col in planes:
        a=vtk.vtkActor(); m=vtk.vtkPolyDataMapper(); m.SetInputData(poly(c,[[0,1,2],[0,2,3]])); a.SetMapper(m); a.GetProperty().SetColor(*col); a.GetProperty().SetOpacity(.22); a.GetProperty().LightingOff(); ren.AddActor(a)
        m=vtk.vtkPolyDataMapper(); m.SetInputData(linespd([list(c)+[c[0]]])); a=vtk.vtkActor(); a.SetMapper(m); a.GetProperty().SetColor(*col); a.GetProperty().SetLineWidth(1.4*S); a.GetProperty().LightingOff(); ren.AddActor(a)
    ren.RemoveAllLights(); 
    for pos,i in (((-.35,.9,.8),.62),((.9,.25,.55),.38),((0,-.6,.6),.12)):
        l=vtk.vtkLight(); l.SetLightTypeToCameraLight(); l.SetPosition(*pos); l.SetFocalPoint(0,0,0); l.SetIntensity(i); ren.AddLight(l)
    cam=ren.GetActiveCamera(); d,up=VIEWS[view] if isinstance(view,str) else view
    cam.ParallelProjectionOn(); 
    b=np.array(ref if ref else ren.ComputeVisiblePropBounds()); c=(b[::2]+b[1::2])/2
    cam.SetFocalPoint(*c); cam.SetPosition(*(c+np.array(d)*1000)); cam.SetViewUp(*up); cam.OrthogonalizeViewUp()
    z=np.array(d)/np.linalg.norm(d); x=np.cross(up,z); x/=np.linalg.norm(x); y=np.cross(z,x)
    cor=np.array([[b[i],b[2+j],b[4+k]] for i in(0,1) for j in(0,1) for k in(0,1)])-c
    ex,ey=np.ptp(cor@x),np.ptp(cor@y); sc=max(ey/2,ex/2*H/W)*1.16/zoom; cam.SetParallelScale(sc); ren.ResetCameraClippingRange()
    win.Render(); g=vtk.vtkWindowToImageFilter(); g.SetInput(win); g.ReadFrontBufferOff(); g.Update(); im=g.GetOutput()
    a=vtk_to_numpy(im.GetPointData().GetScalars()).reshape(H,W,-1)[::-1,:,:3]
    I=Image.fromarray(a.copy()); D=ImageDraw.Draw(I); fn=ImageFont.truetype(FT,int(size[0]*S*.0262))
    def px(p): q=np.array(p)-c; return (W/2+q@x/sc*H/2, H/2-q@y/sc*H/2)
    for lb in labels:
        p,t,dx,dy=lb; X,Y=px(p); X2,Y2=X+dx*S,Y+dy*S; w=D.textlength(t,font=fn); h=22*S
        if dx or dy: D.line([(X,Y),(X2,Y2)],fill=(20,20,22),width=3); D.ellipse([X-5,Y-5,X+5,Y+5],fill=(20,20,22))
        x0=X2-(0 if dx>0 else w) if dx else X2-w/2; pad=7*S
        x0=min(max(x0,pad+4),W-w-pad-4)
        D.rounded_rectangle([x0-pad,Y2-h/2-pad*.8,x0+w+pad,Y2+h/2+pad*.8],8,fill=(255,255,255),outline=(20,20,22),width=2); D.text((x0,Y2),t,font=fn,fill=(15,15,18),anchor='lm')
    I=I.resize(size,Image.LANCZOS); 
    if name: I.save(OUT+'img/'+name+'.webp',quality=86,method=6)
    win.Finalize(); return I
def mesh(name,states):
    """states: list of (label, shape, prev). Writes compact JSON for the browser viewer."""
    out=[]
    for lab,s,prev in states:
        s=sh(s); nf=newfaces(s,prev) if prev is not None else set(); pos=[];nor=[];new=[];ed=[]
        for k,f in enumerate(s.Faces()):
            v,t=cq.Shape.cast(BRepBuilderAPI_Copy(f.wrapped,True,False).Shape()).tessellate(.12,.25)
            if not t: continue
            v=np.array([p.toTuple() for p in v]); t=np.array(t)
            fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); vn=np.zeros_like(v)
            for i in range(3): np.add.at(vn,t[:,i],fn)
            vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9)
            b=len(pos); pos+=v.tolist(); nor+=vn.tolist(); new.append([k in nf,(t+b).ravel().tolist()])
        for e in s.Edges():
            if e.Length()>1e-6: ed.append([round(q,2) for p in edgepts(e) for q in p])
        tri=[[],[]]
        for n,t in new: tri[1 if n else 0]+=t
        out.append(dict(l=lab,p=[round(q,2) for p in pos for q in p],n=[round(q,2) for p in nor for q in p],t=tri[0],h=tri[1],e=ed))
    json.dump(out,open(OUT+'mesh/'+name+'.json','w'),separators=(',',':'))
# ---------------------------------------------------------------- 2D drafting
PROJ={'front':((0,0,1),(1,0,0)),'top':((0,1,0),(1,0,0)),'right':((1,0,0),(0,0,-1)),'left':((-1,0,0),(0,0,1)),'bottom':((0,-1,0),(1,0,0)),'back':((0,0,-1),(-1,0,0)),'iso':((1,.82,1),(1,0,-1))}
def hlr(s,d,xd):
    s=sh(s); h=HLRBRep_Algo(); h.Add(s.wrapped); h.Projector(HLRAlgo_Projector(gp_Ax2(gp_Pnt(0,0,0),gp_Dir(*d),gp_Dir(*xd)))); h.Update(); h.Hide(); q=HLRBRep_HLRToShape(h)
    def g(fn):
        r=[]
        for f in fn:
            c=f()
            if c is None or c.IsNull(): continue
            BRepLib.BuildCurves3d_s(c)
            for e in cq.Shape.cast(c).Edges():
                try: r.append([(p[0],p[1]) for p in edgepts(e)])
                except Exception: pass
        return r
    return g([q.VCompound,q.OutLineVCompound]),g([q.HCompound,q.OutLineHCompound]),g([q.Rg1LineVCompound])
def fmt(v): 
    s=f'{v:.2f}'.rstrip('0').rstrip('.'); return s
INK='#15171a'; DIM='#3a3f46'
class Draw:
    def __init__(s,w,h,scale,bg='#fff',fs=15): s.w,s.h,s.k,s.o,s.bg,s.fs=w,h,scale,[],bg,fs
    def view(s,shape,d,at,hidden=True,smooth=False,k=None,label=None):
        v=View(s,at,k or s.k)
        if shape is not None:
            dd,xd=PROJ[d]; V,Hh,G=hlr(shape,dd,xd)
            if hidden: v.paths(Hh,.9,INK,'5 3',.75)
            if smooth or d=='iso': v.paths(G,.6,'#888')
            v.paths(V,1.9,INK)
        if label: s.text(at[0],label[0],label[1])
        return v
    def text(s,x,y,t,size=None,anchor='middle',fill=INK,weight=400,bg=False):
        size=size or s.fs; t2=str(t).replace('&','&amp;').replace('<','&lt;')
        if bg:
            w=len(str(t))*size*.56+6; x0=x-w/2 if anchor=='middle' else x-3 if anchor=='start' else x-w+3
            s.o.append(f'<rect x="{x0:.1f}" y="{y-size*.92:.1f}" width="{w:.1f}" height="{size*1.18:.1f}" fill="{s.bg}"/>')
        s.o.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" font-weight="{weight}">{t2}</text>')
    def line(s,x1,y1,x2,y2,w=1,c=DIM,dash=None): s.o.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
    def arrow(s,x,y,a,c=DIM):
        q=lambda r,b:(x+r*math.cos(b),y+r*math.sin(b)); p1,p2=q(9,a+math.pi-.17),q(9,a+math.pi+.17)
        s.o.append(f'<path d="M{x:.1f} {y:.1f}L{p1[0]:.1f} {p1[1]:.1f}L{p2[0]:.1f} {p2[1]:.1f}Z" fill="{c}"/>')
    def svg(s,name,alt=''):
        t=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}" font-family="Arial,Helvetica,sans-serif"><rect width="100%" height="100%" fill="{s.bg}"/>'+''.join(s.o)+'</svg>'
        open(OUT+'draw/'+name+'.svg','w').write(t)
class View:
    def __init__(v,d,at,k): v.d,v.at,v.k=d,at,k
    def p(v,x,y): return v.at[0]+x*v.k, v.at[1]-y*v.k
    def paths(v,L,w,c,dash=None,op=1):
        if not L: return
        s=''.join('M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in (v.p(*q) for q in l)) for l in L)
        v.d.o.append(f'<path d="{s}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
    # sketch primitives
    def ln(v,pts,c=INK,w=2.2,dash=None,close=False,fill='none'):
        pts=list(pts)+([pts[0]] if close else []); s='M'+'L'.join('%.1f %.1f'%v.p(*q) for q in pts)
        v.d.o.append(f'<path d="{s}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
    def circ(v,x,y,r,c=INK,w=2.2,dash=None,fill='none'):
        X,Y=v.p(x,y); v.d.o.append(f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="{r*v.k:.1f}" fill="{fill}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
    def arc(v,x,y,r,a0,a1,c=INK,w=2.2,dash=None):
        n=max(8,int(abs(a1-a0)/4)); v.ln([(x+r*math.cos(math.radians(a0+(a1-a0)*i/n)),y+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)],c,w,dash)
    def dot(v,x,y,c=INK,r=3.2): X,Y=v.p(x,y); v.d.o.append(f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="{r}" fill="{c}"/>')
    def origin(v,x=0,y=0,c='#d2281e'):
        X,Y=v.p(x,y); d=v.d; d.line(X,Y,X+22,Y,1.8,c); d.line(X,Y,X,Y-22,1.8,c); d.arrow(X+27,Y,0,c); d.arrow(X,Y-27,-math.pi/2,c); v.dot(x,y,c,3)
    def rel(v,x,y,t,dx=0,dy=0):
        X,Y=v.p(x,y); X+=dx;Y+=dy; v.d.o.append(f'<rect x="{X-9:.1f}" y="{Y-9:.1f}" width="18" height="18" rx="3" fill="#dff3d8" stroke="#3c9a2b"/>')
        g={'◎':'<circle r="6"/><circle r="2.5"/>','⊕':'<path d="M-6 0H6M0 -6V6"/><circle r="3.5"/>','╱':'<path d="M-6 5L0 -4L6 5Z"/>','○':'<path d="M-6 -5L6 -5"/><circle cy="1" r="5"/>'}.get(t)
        if g: v.d.o.append(f'<g transform="translate({X:.1f} {Y:.1f})" fill="none" stroke="#1f6b12" stroke-width="1.7">{g}</g>')
        else: v.d.text(X,Y+5,t,14,fill='#1f6b12',weight=700)
    def cm(v,x,y,r):  # center mark
        X,Y=v.p(x,y); e=r*v.k+7
        v.d.line(X-e,Y,X+e,Y,.8,DIM,'9 3 3 3'); v.d.line(X,Y-e,X,Y+e,.8,DIM,'9 3 3 3')
    def cl(v,x1,y1,x2,y2): a,b=v.p(x1,y1),v.p(x2,y2); v.d.line(*a,*b,.9,DIM,'14 4 4 4')
    # dimensions: values are measured from the coordinates
    def h(v,x1,x2,off,y1=0,y2=None,t=None,tx=0):
        """horizontal dim between x1,x2; off = paper px offset from y1 level (negative = above)"""
        y2=y1 if y2 is None else y2; d=v.d; X1,Y1=v.p(x1,y1); X2,Y2=v.p(x2,y2)
        if X1>X2: X1,X2,Y1,Y2=X2,X1,Y2,Y1
        Yb=(min(Y1,Y2) if off<0 else max(Y1,Y2))+off; sg=1 if off>0 else -1
        d.line(X1,Y1+4*sg,X1,Yb+5*sg,.8); d.line(X2,Y2+4*sg,X2,Yb+5*sg,.8)
        t=t.replace('#',fmt(abs(x2-x1))) if t else fmt(abs(x2-x1)); w=len(t)*d.fs*.56+8
        if X2-X1>w+22: d.line(X1,Yb,X2,Yb,.9); d.arrow(X1,Yb,math.pi); d.arrow(X2,Yb,0); d.text((X1+X2)/2+tx,Yb+d.fs*.36,t,bg=True)
        else:
            d.line(X1-20,Yb,X1,Yb,.9); d.line(X2,Yb,X2+20,Yb,.9); d.arrow(X1,Yb,0); d.arrow(X2,Yb,math.pi)
            if tx: d.line(X2,Yb,X2+20,Yb,.9); d.text(X2+24 if tx>0 else X1-24,Yb+d.fs*.36,t,anchor='start' if tx>0 else 'end')
            elif X2-X1>w-6: d.text((X1+X2)/2,Yb+d.fs*.36,t)
            else: d.text(X2+24,Yb+d.fs*.36,t,anchor='start')
    def v(v,y1,y2,off,x1=0,x2=None,t=None,ty=0):
        x2=x1 if x2 is None else x2; d=v.d; X1,Y1=v.p(x1,y1); X2,Y2=v.p(x2,y2)
        if Y1>Y2: X1,X2,Y1,Y2=X2,X1,Y2,Y1
        Xb=(min(X1,X2) if off<0 else max(X1,X2))+off; sg=1 if off>0 else -1
        d.line(X1+4*sg,Y1,Xb+5*sg,Y1,.8); d.line(X2+4*sg,Y2,Xb+5*sg,Y2,.8)
        t=t.replace('#',fmt(abs(y2-y1))) if t else fmt(abs(y2-y1))
        if Y2-Y1>44: d.line(Xb,Y1,Xb,Y2,.9); d.arrow(Xb,Y1,-math.pi/2); d.arrow(Xb,Y2,math.pi/2); d.text(Xb,(Y1+Y2)/2+d.fs*.36+ty,t,bg=True)
        else:
            d.line(Xb,Y1-20,Xb,Y1,.9); d.line(Xb,Y2,Xb,Y2+20,.9); d.arrow(Xb,Y1,math.pi/2); d.arrow(Xb,Y2,-math.pi/2)
            if Y2-Y1>17 and not ty: d.text(Xb,(Y1+Y2)/2+d.fs*.36,t,bg=True)
            else: d.text(Xb,(Y1-25) if ty<=0 else Y2+34,t)
    def al(v,p,q,off,t=None):
        """aligned dim"""
        d=v.d; X1,Y1=v.p(*p); X2,Y2=v.p(*q); L=math.hypot(X2-X1,Y2-Y1); ux,uy=(X2-X1)/L,(Y2-Y1)/L; nx,ny=-uy,ux
        A=(X1+nx*off,Y1+ny*off); B=(X2+nx*off,Y2+ny*off); d.line(X1,Y1,*A,.8); d.line(X2,Y2,*B,.8); d.line(*A,*B,.9); a=math.atan2(uy,ux); d.arrow(*A,a+math.pi); d.arrow(*B,a)
        val=fmt(math.dist(p,q)); d.text((A[0]+B[0])/2,(A[1]+B[1])/2+d.fs*.36,t.replace('#',val) if t else val,bg=True)
    def lead(v,x,y,dx,dy,t,arrow=True):
        """leader from model point to paper offset, t may hold \\n"""
        d=v.d; X,Y=v.p(x,y); X2,Y2=X+dx,Y+dy; s=1 if dx>=0 else -1
        d.line(X,Y,X2,Y2,.9); d.line(X2,Y2,X2+10*s,Y2,.9)
        if arrow: d.arrow(X,Y,math.atan2(-dy,-dx))
        for i,l in enumerate(t.split('\n')): d.text(X2+14*s,Y2+d.fs*.36+i*d.fs*1.2,l,anchor='start' if s>0 else 'end',bg=True)
    def dia(v,x,y,D,ang,L,pre='',post=''):
        a=math.radians(ang); r=D/2; X,Y=x+r*math.cos(a),y+r*math.sin(a); v.lead(X,Y,L*math.cos(a),-L*math.sin(a),f'{pre}Ø{fmt(D)}{post}')
    def rad(v,x,y,r,ang,L,pre='',post='',inside=False):
        a=math.radians(ang); X,Y=x+r*math.cos(a),y+r*math.sin(a); g=-1 if inside else 1; v.lead(X,Y,g*L*math.cos(a),-g*L*math.sin(a),f'{pre}R{fmt(r)}{post}')
    def ang(v,x,y,r,a0,a1,t=None,lab=14):
        d=v.d; X,Y=v.p(x,y); n=24; P=[(X+r*math.cos(math.radians(a0+(a1-a0)*i/n)),Y-r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
        d.o.append('<path d="M'+'L'.join('%.1f %.1f'%q for q in P)+f'" fill="none" stroke="{DIM}" stroke-width=".9"/>')
        d.arrow(*P[0],math.atan2(P[0][1]-P[2][1],P[0][0]-P[2][0])); d.arrow(*P[-1],math.atan2(P[-1][1]-P[-3][1],P[-1][0]-P[-3][0]))
        m=math.radians((a0+a1)/2); d.text(X+(r+lab)*math.cos(m),Y-(r+lab)*math.sin(m)+5,t or fmt(abs(a1-a0))+'°',bg=True)
    def hatch(v,shape,axis,pos=0,gap=7):
        """hatched cut faces: axis 'z' (front section), 'x' (right section)"""
        s=sh(shape); b=s.BoundingBox(); L=2*max(b.xlen,b.ylen,b.zlen)+10
        fc=cq.Workplane(cq.Plane((0,0,pos),(1,0,0),(0,0,1)) if axis=='z' else cq.Plane((pos,0,0),(0,0,-1),(1,0,0)) if axis=='x' else cq.Plane((0,pos,0),(1,0,0),(0,1,0))).rect(4*L,4*L).extrude(.001,both=True)
        c=fc.intersect(cq.Workplane(obj=s)); f=[f for f in c.faces().vals() if f.Area()>1e-3 and f.geomType()=='PLANE' and abs({'z':f.normalAt().z,'x':f.normalAt().x,'y':f.normalAt().y}[axis])>.99 and ({'z':f.normalAt().z,'x':f.normalAt().x,'y':f.normalAt().y}[axis])>0]
        i=len(v.d.o); pr=(lambda p:(p[0],p[1])) if axis=='z' else (lambda p:(-p[2],p[1])) if axis=='x' else (lambda p:(p[0],-p[2]))
        for g in f:
            s=''
            for w in [g.outerWire()]+g.innerWires():
                pts=[]
                for e in cq.Wire.assembleEdges(w.Edges()).Edges() if False else w.Edges():
                    q=[pr(a) for a in edgepts(e)]
                    if pts and math.dist(pts[-1],q[0])>math.dist(pts[-1],q[-1]): q=q[::-1]
                    elif not pts: 
                        n=[pr(a) for a in edgepts(w.Edges()[1])] if len(w.Edges())>1 else None
                        if n and min(math.dist(q[0],n[0]),math.dist(q[0],n[-1]))<1e-3: q=q[::-1]
                    pts+=q
                s+='M'+'L'.join('%.1f %.1f'%v.p(*a) for a in pts)+'Z'
            v.d.o.append(f'<path d="{s}" fill="url(#h)" fill-rule="evenodd" stroke="{INK}" stroke-width="1.9"/>')
        if not any('id="h"' in q for q in v.d.o): v.d.o.insert(0,f'<defs><pattern id="h" width="{gap}" height="{gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="{gap}" stroke="#4b5057" stroke-width="1"/></pattern></defs>')
