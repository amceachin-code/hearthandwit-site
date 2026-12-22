"""Generates design/open-house/phone/a/: art, index.html and street.css (hand-written base.css plus keyframes).
Every moving part shares one law. A thing at distance z has scale s = 1/z. On a round planet its foot is at
y(s) = A*(s + sc*sc/s - 2*sc) below the crest, and its sideways place is X*s. Units: a 390 by 844 phone."""
import math,re,sys
R='/Users/andrewmceachin/projects/hearthandwit-site/.claude/worktrees/street-phone-pass/'
OUT=R+'design/open-house/phone/a/'; HERE=__file__.rsplit('/',1)[0]+'/'
SC=.2; A=258.; F=212.; ROAD=50; KERB=57
def fy(s,X=0): return A*(s+SC*SC/s-2*SC)+A*SC*SC*X*X*s/F/F
def crest(x): return 2*A*SC*(math.sqrt(1+x*x/F/F)-1)
def slope(x): return math.degrees(math.atan(2*A*SC*x/(F*F*math.sqrt(1+x*x/F/F))))
sm=lambda q:(lambda q:q*q*(3-2*q))(min(1,max(0,q)))
# ---- the walk: scroll in svh -> distance walked p, and the road's swing -----------------------------------------
W0,HOLD,WALK,WEND=80,20,76,64; D0,D,DEND=2.5,4.,2.5; PAN=110; TILT=17
stops=[W0+HOLD/2+i*(WALK+HOLD) for i in range(4)]; L=W0+4*HOLD+3*WALK+WEND
side=[-1,1,-1,1]                       # -1: the house is on the left, so the road swings right
def easer(a,b,n=400):
    v=[((k+.5)/n)**a*(1-(k+.5)/n)**b for k in range(n)];c=[0]
    for x in v:c.append(c[-1]+x)
    def g(q):
        q=min(1,max(0,q))*n;k=min(n-1,int(q));return (c[k]+(c[k+1]-c[k])*(q-k))/c[-1]
    return g
g0,g1,ge=easer(.25,1.1),easer(1.1,1.2),easer(1.,1.1)
def state(t):
    """(distance walked, road swing) at scroll t"""
    if t<=W0: return D0*g0(t/W0), -side[0]*PAN*sm((t-15)/(W0-20))
    t-=W0
    for i in range(4):
        if t<=HOLD: return D0+D*i,-side[i]*PAN
        t-=HOLD
        if i<3:
            if t<=WALK: q=t/WALK; return D0+D*(i+g1(q)), -side[i]*PAN*(1-2*sm((q-.06)/.8))
            t-=WALK
    q=t/WEND; return D0+D*3+DEND*ge(q/.8), -side[3]*PAN*(1-sm((q-.06)/.7))
T=[k*1. for k in range(int(L)+1)]
P=[state(t)[0] for t in T]
def when(p):
    """the scroll place where the walk has gone p"""
    for k in range(len(T)-1):
        if P[k]<=p<=P[k+1] and P[k+1]>P[k]: return T[k]+(p-P[k])/(P[k+1]-P[k])
    return 0. if p<=0 else L
def rdp(pts,eps):
    """drop the frames a straight line between two others already gives"""
    if len(pts)<3: return pts
    a,b=pts[0],pts[-1]; m,mi=0,0
    for i in range(1,len(pts)-1):
        q=(pts[i][0]-a[0])/((b[0]-a[0]) or 1); d=max(abs(a[1][j]+(b[1][j]-a[1][j])*q-pts[i][1][j]) for j in range(len(a[1])))
        if d>m: m,mi=d,i
    return pts if False else ([a,b] if m<=eps else rdp(pts[:mi+1],eps)[:-1]+rdp(pts[mi:],eps))
n=lambda v,d=2:(f'{v:.{d}f}'.rstrip('0').rstrip('.') or '0').replace('-0','0') if abs(v)<10**-d else f'{v:.{d}f}'.rstrip('0').rstrip('.') if d else str(round(v))
U=lambda v:f'var(--u)*{n(v)}'
SV=lambda y:n(y/8.44,3)+'svh'
css=[]; rules=[]
def frames(name,pts,fmt,eps,t0,t1,extra=''):
    k=rdp(pts,eps); css.append('@keyframes '+name+'{'+''.join(f'{n((t-t0)/(t1-t0)*100,2)}%{{{fmt(v)}{extra}}}' for t,v in k)+'}')
def rng(a,b): return f'contain {n(a/L*100,3)}% contain {n(b/L*100,3)}%'
def grid(a,b): return [a]+[t for t in T if a+.05<t<b-.05 and t%2==0]+[b]
def prop(sel,name,Z,sd,Xin,smax,exit0,span,z_far,rot=True,shold=None,height=0,last=False,grow=None,big=False):
    """One thing on the street. Z: its distance at the start. sd: side. Xin: its road-side edge at s=1."""
    a=when(max(0,Z-z_far)); b=L if last else when(Z-exit0+span); body=[];rise=[]
    for t in grid(a,b):
        z=Z-state(t)[0]; s=1/z; c=max(s,SC) ; X=Xin*s
        ex=0 if last or z>exit0 else min(1,(exit0-z)/span)**1.5
        y=fy(s,Xin) if s>=SC else crest(X)
        hid=(fy(s,Xin)-crest(X)) if s<SC else 0
        r=slope(X)*sd*max(0,min(1,(.6-s)/.4)) if rot else 0
        k=(grow(s) if grow else min(s/smax,1))*100; body.append((t,(sd*X,sd*ex*100,y,k,r*4,0))); rise.append((t,(hid/min(s/smax,1),)))
    frames(name,body,lambda v:f'transform:translate(calc({U(v[0])} + {n(v[1]*.55)}vw'+(f' + var(--bx)*{n((v[3]/100)**5,3)}),calc({SV(v[2])} + var(--by)*{n(v[3]/100,3)}))' if big else f'),{SV(v[2])})')+(f' rotate({n(v[4]/4)}deg)' if abs(v[4])>.05 else ' rotate(0deg)' if rot else '')+f' scale({n(v[3]/100,4)})',.7,a,b)
    rules.append(f'{sel}{{z-index:{round(900-Z*30)};animation:{name} linear,show linear;animation-range:{rng(a,b)}'+(';animation-fill-mode:forwards' if last else '')+'}')
    if any(v[0]>.3 for _,v in rise):
        e=max(t for t,v in rise if v[0]>.05); e=min(b,e+1); pts=[q for q in rise if q[0]<e]+[(e,(0,))]
        frames(name+'r',pts,lambda v:f'transform:translateY({SV(v[0])})',1.5,a,e)
        rules.append(f'{sel}>i{{animation:{name}r linear forwards;animation-range:{rng(a,e)}}}')
names=['plus','times','div','frac']; html=[]
HX,HS,RS=46,1.52,1.25
BS,BX=1.77,111                         # the board at its hold: its size, and its road-side edge (the kerb is at 101)
for i,nm in enumerate(names):
    Z=1+D0+D*i
    prop(f'.house--{nm}','h'+nm,Z,side[i],HX,HS,1.,.36,11.2,rot=False)
    # The board stands a little nearer than its house, beside Leo. While the two are far away the grass between them is thin,
    # so the board is kept as small as that strip allows: it grows out of the grass whole, and never covers the door.
    zs=1/BS
    def grow(s,zs=zs):
        sh=1/(1/s+1-zs); return max(0,min(s/BS,(fy(s)-fy(sh)-8)/182))
    prop(f'.spot--{nm}','b'+nm,Z-1+zs,side[i],BX/BS,BS,zs,.27,2.75,rot=False,grow=grow,big=True)
rows=[]
def tuft(Z,sd):
    k=f'r{len(rows)}'; rows.append(f'<div class="tuft {"left" if sd<0 else "right"} {k}"><i></i></div>')
    prop('.'+k,k,Z,sd,62,2.2,.5,.12,2.6,rot=False,grow=lambda s:min(s/2.2,1)*sm((2.6-1/s)/.5))
def row(kind,Z,sd):
    k=f'r{len(rows)}'; rows.append(f'<div class="row row--{kind} {"left" if sd<0 else "right"} {k}"><i></i></div>')
    prop('.'+k,k,Z,sd,64,RS,1.25,.42,6.4,rot=False)
row('lamp',1+D0-1.35,1); tuft(1+D0-1.7,-1)
for i in range(4):
    Z=1+D0+D*i; sd=side[i]
    row('homes' if i%2==0 else 'homes2',Z+1.45,sd)
    if i<3:
        row('trees',Z+2.7,sd); row('lamp',Z+2.1,-sd)
        if i!=1: tuft(Z+2.2,sd if i%2 else -sd)
tuft(1+D0+3*D+1.7,-1)
prop('.gate','gate',1+D0+3*D+DEND+.62,0,0,1/1.62,0,1,9.,rot=False,last=True)
# dashes: four elements, each used again and again
DP=1.45; LEN=.45; zfar,znear=4.7,.4
for j in range(3):
    pts=[]
    k=j
    while True:
        Z=.8+k*DP; k+=3
        a,b=when(max(0,Z-zfar)),when(Z-znear)
        if Z-zfar>P[-1]: break
        if Z-znear<0: continue
        for t in grid(a,b):
            z=Z-state(t)[0]; s=1/z; top=fy(1/min(5,z+LEN/2)); bot=fy(1/max(.33,z-LEN/2))
            pts.append((t,(bot,min(s/2.5,1.2)*100,max(0,bot-top)/2,1)))
    out=pts
    # split where the element is used again, so the jump back to the crest is a cut
    parts=[[]]; 
    for q in out:
        if parts[-1] and q[1][0]<parts[-1][-1][1][0]-150: parts.append([])
        parts[-1].append(q)
    ks=''
    for w,part in enumerate(parts):
        for t,v in [(q[0]+(.02 if w and q is part[0] else 0),q[1]) for q in rdp(part,.8)]: ks+=f'{n(t/L*100,3)}%{{transform:translate(-50%,{SV(v[0])}) scale({n(v[1]/100,3)},{n(v[2]/100,3)})}}'
        ks+=''
    css.append(f'@keyframes d{j}{{{ks}}}'); rules.append(f'.dash--{j}{{animation:d{j} linear both;animation-range:{rng(0,L)}}}')
# the road's swing, the hill's settling, the far hills
frames('swing',[(t,(state(t)[1],)) for t in T],lambda v:f'transform:translateX(calc({U(v[0])}))',.4,0,L)
frames('settle',[(t,(TILT*8.44*(1-sm(t/58)),)) for t in range(0,59,2)],lambda v:f'transform:translateY({SV(v[0])})',.5,0,58)
frames('far',[(t,(state(t)[1]*.3,TILT*8.44*(1-sm(t/58)))) for t in T],lambda v:f'transform:translate(calc({U(v[0])}),{SV(v[1])})',.6,0,L)
# Leo: walks at the walk's speed, looks at each house, then trots ahead to the gate
TR,LZ=62,3.3                          # his last run: how long it takes, and how far off it ends (the gate is at 1.62)
def leo_z(t):
    q=(t-(L-TR))/(TR-1); return .54+(LZ-.54)*sm(q)
LEO0=fy(1/.54)
frames('trot',[(t,(fy(1/leo_z(t))-LEO0,.54/leo_z(t)*100)) for t in T if t>=L-TR],lambda v:f'transform:translateY(calc({SV(v[0])} + var(--lift)*{n(v[0]/(fy(1/LZ)-LEO0),3)})) scale({n(v[1]/100,3)})',.3,L-TR,L)
seq=[];last=None
for t in [k*.25 for k in range(int(L*4)+1)]:
    p=state(t)[0]+max(0,leo_z(t)-.54)*2.2; fr=int(p/.075)%4; row_=0
    for i in range(4):
        z=1+D0+D*i-state(t)[0]
        if .8<z<2.1: row_=1 if side[i]<0 else 2
    if state(t)[0]==state(min(L,t+.5))[0] and leo_z(t) in(.54,LZ): fr=0
    if (fr,row_)!=last: seq.append((t,fr,row_)); last=(fr,row_)
css.append('@keyframes step{'+''.join(f'{n(t/L*100,3)}%{{transform:translate({n(-25*f)}%,{n(-100/3*r,3)}%)}}' for t,f,r in seq)+f'100%{{transform:translate({-25*seq[-1][1]}%,{n(-100/3*seq[-1][2],3)}%)}}}}')
rules+= [f'.pan{{animation:swing linear both;animation-range:{rng(0,L)}}}',f'.tilt{{animation:settle linear both;animation-range:{rng(0,58)}}}',
 f'.far{{animation:far linear both;animation-range:{rng(0,L)}}}',f'.leo{{animation:trot linear both;animation-range:{rng(L-TR,L)}}}',f'.leo>i{{animation:step step-end both;animation-range:{rng(0,L)}}}']
stopcss=''.join(f'#{ {"plus":"plus","times":"times","div":"division","frac":"fractions"}[nm]}{{top:{n(stops[i])}svh}}' for i,nm in enumerate(names))
css.insert(0,'@keyframes show{from,to{opacity:1}}')
# ---- art ---------------------------------------------------------------------------------------------------------
def inner(path):
    s=open(R+path).read(); return re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
AR='art/math-hound/'; PH='design/open-house/phone/art/'
lot={k:inner(p) for k,p in dict(a=AR+'street-lot-a.svg',c=AR+'street-lot-c.svg',b=PH+'street-lot-b.svg',tree=AR+'tree.svg',lamp=AR+'street-lamp.svg',bush=AR+'bush.svg',flowers=AR+'flowers.svg',fence=AR+'fence.svg').items()}
box={'a':(0,0,170),'b':(0,0,170),'c':(0,0,170),'tree':(-36,0,0),'lamp':(0,0,110),'bush':(0,0,64),'flowers':(0,0,34),'fence':(-5,0,0)}
RH=250; RW=760
def sag(X): return A*SC*SC*X*X/F/F
RSAG=sag(RW)+4
def put(kind,X,k):
    """stand a drawing with its left edge X from the road's middle, its foot on the round ground"""
    x0,_,foot=box[kind]; w={'a':200,'b':200,'c':200,'tree':72,'lamp':24,'bush':128,'flowers':98,'fence':98}[kind]
    return f'<g transform="translate({X-64-x0*k:.1f} {RH+sag(X+w*k/2)-foot*k:.1f}) scale({k})">{lot[kind]}</g>'
def svg(name,w,h,b,vb=None): open(OUT+name,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb or f"0 0 {w} {h}"}" preserveAspectRatio="none">{b}</svg>\n')
sh=lambda X,w:f'<ellipse cx="{X-64+w/2:.1f}" cy="{RH+sag(X+w/2)-1:.1f}" rx="{w/2:.1f}" ry="5" fill="#17202b" opacity=".14"/>'
svg('row-homes.svg',RW,round(RH+RSAG),put('tree',255,1.75)+sh(80,190)+put('a',66,1.25)+put('tree',560,1.8)+sh(410,170)+put('c',400,1.1)+put('bush',640,.7)+put('tree',700,1.6))
svg('row-homes2.svg',RW,round(RH+RSAG),put('tree',250,1.7)+sh(80,190)+put('b',66,1.25)+put('tree',400,1.6)+sh(480,180)+put('a',470,1.15)+put('bush',700,.8))
svg('row-trees.svg',RW,round(RH+RSAG),put('tree',205,1.65)+sh(90,130)+put('tree',90,1.95)+put('bush',66,.62)+put('flowers',215,.6)+put('fence',330,.9)+put('fence',418,.9)+put('tree',470,2.0)+put('bush',590,.8)+put('tree',690,1.7))
svg('row-lamp.svg',RW,round(RH+RSAG),put('flowers',72,.6)+put('bush',112,.72)+put('lamp',222,1.55)+put('fence',285,.8)+put('tree',420,1.7)+put('bush',500,.8)+put('tree',620,1.9))
# the bush and flowers at a house's foot: one drawing for all four houses, 270 by 342 like the house's own box
svg('yard.svg',270,342,f'<g transform="translate(0 {342-64*.57:.1f}) scale(.57)">{lot["bush"]}</g><g transform="translate(205 {342-34*.66:.1f}) scale(.66)">{lot["flowers"]}</g>')
blade=lambda x,y,k:f'<path transform="translate({x} {y}) scale({k})" d="M-9 0L-13-13-5-5 0-19 5-5 13-13 9 0Z" fill="#5fa657"/>'
svg('tuft.svg',130,44,blade(16,43,1)+blade(104,42,.8)+f'<g transform="translate(30 15) scale(.8)">{lot["flowers"]}</g>'+blade(66,44,.7))
# the ground: grass over the crest, two mown stripes, kerbs and road, all from the same law
GX,GY=1400,720
sil=' '.join(f'{x} {crest(x):.1f}' for x in range(-GX,GX+1,20))
ss=[SC*1.06**k for k in range(60) if SC*1.06**k<3.6]
def band(x0,x1): return 'M'+' '.join(f'{x0*s:.1f} {fy(s,x0):.1f}' for s in ss)+' L'+' '.join(f'{x1*s:.1f} {fy(s,x1):.1f}' for s in reversed(ss))+'Z'
g=f'<path d="M{sil} {GX} {GY} {-GX} {GY}Z" fill="#9fd196"/>'
for x0,x1 in((57,150),(290,470),(700,1000)):
    for sg in(-1,1): g+=f'<path d="{band(sg*x0,sg*x1)}" fill="#abd9a2"/>'
g+=f'<path d="{band(-KERB,KERB)}" fill="#f4efe4"/><path d="{band(-ROAD,ROAD)}" fill="#8e959f"/><path d="M{sil}" fill="none" stroke="#5fa657" stroke-width="2.5"/>'
svg('ground.svg',2*GX,GY,g,f'{-GX} -2 {2*GX} {GY}')
# the far country: haze-green hills and clouds, one picture that shifts a little as the road swings
hl=inner(AR+'hills.svg'); cloud=inner(AR+'cloud.svg')
def hill(y0,amp,ph,c,wl): return f'<path d="M0 900V{y0} '+' '.join(f'L{x} {y0-amp*math.sin(x/wl+ph)-amp*.5*math.sin(x/wl*2.3+ph*2):.1f}' for x in range(0,2801,20))+f' V900Z" fill="{c}"/>'
b=hill(500,26,.6,'#cde8c6',118)+hill(528,20,2.2,'#b8dfae',95)
for x,k in((1240,.34),(1262,.26),(1330,.3),(1545,.32),(1566,.24),(1090,.3),(1710,.3),(930,.34),(1880,.28),(700,.3),(2100,.34),(480,.3),(2300,.3)): b+=f'<g transform="translate({x} {528-20*math.sin(x/95+2.2)-10*math.sin(x/95*2.3+4.4)+4:.1f}) scale({k})" opacity=".55">{lot["tree"]}</g>'
for x,y,k in((1290,215,.95),(1475,275,1.2),(1330,370,.62),(1540,150,.7),(1080,300,1.1),(1700,240,1.0),(860,220,1.2),(1950,300,1.1),(620,280,1.),(2180,220,1.2)): b+=f'<g transform="translate({x} {y}) scale({k})">{cloud}</g>'
svg('far.svg',2800,900,b)
# the park gate and its trees: 1500 wide, foot at 330 in the middle, falling away with the ground
tr=lambda x,k,c='#2f8a4c':f'<g transform="translate({x} {330+sag(abs(x)-0) if abs(x)<800 else 420:.1f}) scale({k})"><rect x="-7" y="-50" width="14" height="50" fill="#8b5e3c"/><circle cy="-76" r="36" fill="{c}"/><circle cx="-12" cy="-86" r="14" fill="#fff" opacity=".13"/></g>'
b=''
for x,k,c in((150,2.3,'#27794a'),(270,2.6,'#27794a'),(400,2.4,'#27794a'),(525,2.5,'#27794a'),(205,1.7,'#2f8a4c'),(335,1.8,'#2f8a4c'),(465,1.7,'#2f8a4c'),(612,1.7,'#2f8a4c')): b+=tr(-x,k,c)+tr(x+8,k*.97,c)
for x,k in((100,.7),(300,.7),(430,.7),(565,.7),(655,.55)):
    for sg in(-1,1): b+=f'<g transform="translate({sg*x-64*k:.1f} {330+sag(x)-62*k:.1f}) scale({k})">{lot["bush"]}</g>'
b+='<g stroke="#17202b" stroke-width="3" stroke-linejoin="round"><rect x="-82" y="150" width="15" height="180" fill="#a9784f"/><rect x="67" y="150" width="15" height="180" fill="#a9784f"/><path d="M-98 172V142Q0 92 98 142V172Q0 126-98 172Z" fill="#c99a6b"/></g>'
b+='<g fill="#17202b" transform="translate(0 135)"><ellipse cy="4" rx="8" ry="6.5"/><circle cx="-9" cy="-5" r="3.4"/><circle cx="-3.2" cy="-9.5" r="3.4"/><circle cx="3.2" cy="-9.5" r="3.4"/><circle cx="9" cy="-5" r="3.4"/></g>'
svg('gate.svg',1500,450,b,'-750 0 1500 450')
# Leo from behind, the same twelve drawings in a closer frame (104 by 112)
src=open(R+PH+'leo-back.svg').read(); gs=re.findall(r'^<g transform="translate\((\d+) (\d+)\)">.*$',src,re.M); ln=[l for l in src.split('\n') if l.startswith('<g transform="translate(')]
assert len(ln)==12
out=''.join(f'<ellipse cx="{q%4*104+50}" cy="{q//4*112+106}" rx="31" ry="5.5" fill="#5f6671"/>' for q in range(12))+'\n'
for q,l in enumerate(ln):
    c,r=q%4,q//4; out+=re.sub(r'^<g transform="translate\([\d.]+ [\d.]+\)"',f'<g transform="translate({c*104+50} {r*112+108})"',l)+'\n'
svg('leo-walk.svg',416,336,out)
# the underside of the bank of cloud that carries the opening words
cl='';x=-20;import random;random.seed(4);pr=[]
for w in (62,44,74,50,66,40,70,54): pr.append((x+w/2,w/2));x+=w-8
W=round(x-(-20)); 
for dx in(0,W,-W):
    cl+=''.join(f'<circle cx="{c+dx:.0f}" cy="{14-r*.12:.0f}" r="{r+5:.0f}" fill="#d3e8f5"/>' for c,r in pr)
for dx in(0,W,-W): cl+=''.join(f'<circle cx="{c+dx:.0f}" cy="{6-r*.12:.0f}" r="{r+4:.0f}" fill="#fff9f3"/>' for c,r in pr)
svg('bank.svg',W,56,cl)
# ---- files -------------------------------------------------------------------------------------------------------
base=open(HERE+'base.css').read(); tpl=open(HERE+'page.html').read()
base=base.replace('/*TRACK*/',n(L)).replace('/*STOPS*/',stopcss).replace('/*RULES*/','\n    '.join(rules)).replace('/*BANKW*/',str(W)).replace('/*RSAG*/',str(round(RSAG))).replace('/*ROWH*/',str(round(RH+RSAG)))
open(OUT+'street.css','w').write(base+'\n/* Made by a generator from one law of distance; see the note at the top. */\n'+'\n'.join(css)+'\n')
open(OUT+'index.html','w').write(tpl.replace('<!--ROWS-->','\n        '.join(rows)))
print('scroll svh',L,'stops',stops,'css KB',len(open(OUT+'street.css').read())//1024)

