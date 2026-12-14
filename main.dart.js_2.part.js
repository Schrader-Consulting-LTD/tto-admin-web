((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
nl(){var x=$.jW()
return new A.avX(x,x,x,x,x,x,x,x,x,x,x,x,x)},
avZ:function avZ(){},
avY:function avY(){},
aw_:function aw_(){},
aw0:function aw0(){},
aw1:function aw1(){},
aw2:function aw2(){},
aw4:function aw4(){},
aw3:function aw3(){},
aw5:function aw5(){},
aw6:function aw6(){},
aw8:function aw8(){},
aw7:function aw7(){},
aw9:function aw9(){},
avX:function avX(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.lg$=d
_.ayY$=e
_.ayZ$=f
_.az_$=g
_.az0$=h
_.az1$=i
_.az2$=j
_.az3$=k
_.az4$=l
_.az5$=m
_.az6$=n
_.az7$=o
_.az8$=p},
a7h:function a7h(){},
a7i:function a7i(){},
a7j:function a7j(){},
a7k:function a7k(){},
a7l:function a7l(){},
a7m:function a7m(){},
a7n:function a7n(){},
a7o:function a7o(){},
a7p:function a7p(){},
a7q:function a7q(){},
a7r:function a7r(){},
a7s:function a7s(){},
a7t:function a7t(){},
avQ(d){var x,w,v,u,t=null,s=J.aE(d),r=s.h(d,"id")
r=r==null?t:J.bg(r)
if(r==null)r=""
x=s.h(d,"name")
x=x==null?t:J.bg(x)
if(x==null)x=""
w=s.h(d,"address")
w=w==null?t:J.bg(w)
if(w==null)w=""
v=s.h(d,"contact_name")
v=v==null?t:J.bg(v)
if(v==null)v=""
u=s.h(d,"contact_phone")
u=u==null?t:J.bg(u)
if(u==null)u=""
return new A.db(r,x,w,v,u,B.aiO(s.h(d,"status")),B.MG(s.h(d,"created_at")),B.MG(s.h(d,"setup_completed_at")))},
db:function db(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aYl(d){var x,w,v=null,u=J.aE(d),t=y.f,s=t.b(u.h(d,"user"))?u.h(d,"user"):u.h(d,"teacher"),r=u.h(d,"password")
if(r==null)r=u.h(d,"temp_password")
r=r==null?v:J.bg(r)
if(r==null)r=""
x=u.h(d,"expires_at")
x=B.MG(x==null?u.h(d,"temp_password_expires_at"):x)
t=t.b(s)?B.yp(B.iE(s,y.N,y.z)):B.aAQ(v,v,v,"",v,"",v,v,C.hV,v,C.df)
w=B.aOf(u.h(d,"welcome_email_sent"))
u=B.aOf(u.h(d,"linked_existing"))
return new A.y1(r,x,t,w,u===!0)},
y1:function y1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
acU:function acU(){},
acV:function acV(){},
acP:function acP(){},
acQ:function acQ(){},
acW:function acW(){},
acX:function acX(){},
agD:function agD(){},
agE:function agE(){},
akx:function akx(){},
aky:function aky(){},
akK:function akK(){},
Se:function Se(){},
akJ:function akJ(){},
wp:function wp(){},
atp:function atp(){},
atq:function atq(){},
aAH:function aAH(){},
aAI:function aAI(){},
aAF:function aAF(){},
aAG:function aAG(){},
avT:function avT(){},
a77:function a77(){},
a78:function a78(){},
a79:function a79(){},
a7a:function a7a(){},
a7b:function a7b(){},
a7c:function a7c(){},
a7d:function a7d(){},
a7e:function a7e(){},
a7f:function a7f(){},
a7g:function a7g(){}}
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[21],A)
A.avZ.prototype={}
A.avY.prototype={}
A.aw_.prototype={}
A.aw0.prototype={}
A.aw1.prototype={}
A.aw2.prototype={}
A.aw4.prototype={}
A.aw3.prototype={}
A.aw5.prototype={}
A.aw6.prototype={}
A.aw8.prototype={}
A.aw7.prototype={}
A.aw9.prototype={}
A.avX.prototype={}
A.a7h.prototype={}
A.a7i.prototype={}
A.a7j.prototype={}
A.a7k.prototype={}
A.a7l.prototype={}
A.a7m.prototype={}
A.a7n.prototype={}
A.a7o.prototype={}
A.a7p.prototype={}
A.a7q.prototype={}
A.a7r.prototype={}
A.a7s.prototype={}
A.a7t.prototype={}
A.db.prototype={
XN(d){var x=this
return new A.db(x.a,x.b,x.c,x.d,x.e,d,x.r,x.w)}}
A.y1.prototype={}
A.acU.prototype={}
A.acV.prototype={
Af(d,e){return this.anD(0,e)},
anD(d,e){var x=0,w=B.q(y.R),v,u,t
var $async$Af=B.r(function(f,g){if(f===1)return B.n(g,w)
for(;;)switch(x){case 0:u=A
t=B
x=3
return B.j(A.nl().lg$.eL(B.al(["name",e.b,"address",e.c,"contact_name",e.d,"contact_phone",e.e],y.N,y.z),"/schools/add"),$async$Af)
case 3:v=u.avQ(t.eJ(g))
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$Af,w)}}
A.acP.prototype={}
A.acQ.prototype={
Ah(d,e,f){return this.anE(d,e,f)},
anE(d,e,f){var x=0,w=B.q(y.y),v,u,t,s,r
var $async$Ah=B.r(function(g,h){if(g===1)return B.n(h,w)
for(;;)switch(x){case 0:u=A.nl()
t=y.z
t=B.v(t,t)
t.m(0,"school_id",f)
t.m(0,"name",e)
t.m(0,"email",d)
s=A
r=B
x=3
return B.j(u.lg$.eL(t,"/schools/add-admin"),$async$Ah)
case 3:v=s.aYl(r.eJ(h))
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$Ah,w)}}
A.acW.prototype={}
A.acX.prototype={
xx(d,e){return this.a1H(d,e)},
a1H(d,e){var x=0,w=B.q(y.y),v,u,t,s,r
var $async$xx=B.r(function(f,g){if(f===1)return B.n(g,w)
for(;;)switch(x){case 0:u=A.nl()
t=y.z
t=B.v(t,t)
t.m(0,"user_id",e)
t.m(0,"school_id",d)
s=A
r=B
x=3
return B.j(u.lg$.eL(t,"/schools/admin-temp-password"),$async$xx)
case 3:v=s.aYl(r.eJ(g))
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$xx,w)}}
A.agD.prototype={}
A.agE.prototype={
Bf(d,e){return this.aqI(0,e)},
aqI(d,e){var x=0,w=B.q(y.v),v,u,t
var $async$Bf=B.r(function(f,g){if(f===1)return B.n(g,w)
for(;;)switch(x){case 0:u=y.z
t=B
x=3
return B.j(A.nl().lg$.eL(B.al(["school_id",e],u,u),"/schools/delete"),$async$Bf)
case 3:t.b0m(g)
v=!0
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$Bf,w)}}
A.akx.prototype={}
A.aky.prototype={
xy(d,e){return this.a1N(0,e)},
a1N(d,e){var x=0,w=B.q(y.o),v,u,t,s,r,q,p,o,n,m
var $async$xy=B.r(function(f,g){if(f===1)return B.n(g,w)
for(;;)switch(x){case 0:r=y.N
q=y.z
o=y.g
n=J
m=B
x=3
return B.j(A.nl().lg$.jr(0,"/schools/get-all",B.al(["include_deleted",e],r,q)),$async$xy)
case 3:p=o.a(n.aT(m.eJ(g),"schools"))
if(p==null)p=[]
u=B.b([],y.K)
for(t=J.aM(p),s=y.f;t.q();)u.push(A.avQ(B.iE(s.a(t.gM(t)),r,q)))
v=u
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$xy,w)}}
A.akK.prototype={}
A.Se.prototype={
tN(d){return this.a1Q(d)},
a1Q(d){var x=0,w=B.q(y.R),v,u,t,s,r,q,p
var $async$tN=B.r(function(e,f){if(e===1)return B.n(f,w)
for(;;)switch(x){case 0:u=y.N
t=y.z
p=B
x=3
return B.j(A.nl().lg$.jr(0,"/schools/get",B.al(["school_id",d],u,t)),$async$tN)
case 3:s=p.eJ(f)
r=J.aE(s)
q=y.f
v=A.avQ(q.b(r.h(s,"school"))?B.iE(q.a(r.h(s,"school")),u,t):s)
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$tN,w)}}
A.akJ.prototype={}
A.wp.prototype={
oo(d){return this.a1L(d)},
a1L(d){var x=0,w=B.q(y.L),v,u,t,s,r,q,p,o,n,m
var $async$oo=B.r(function(e,f){if(e===1)return B.n(f,w)
for(;;)switch(x){case 0:q=A.nl()
p=y.N
o=y.z
n=B.v(p,o)
n.m(0,"school_id",d)
m=B
x=3
return B.j(q.lg$.jr(0,"/schools/admins",n),$async$oo)
case 3:u=m.eJ(f)
q=J.aE(u)
n=y.j
t=n.b(q.h(u,"admins"))?n.a(q.h(u,"admins")):C.n4
q=B.b([],y.P)
for(n=J.aM(t),s=y.f;n.q();){r=n.gM(n)
if(s.b(r))q.push(B.yp(B.iE(r,p,o)))}v=q
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$oo,w)}}
A.atp.prototype={}
A.atq.prototype={
Ds(d,e){return this.axe(d,e)},
axe(d,e){var x=0,w=B.q(y.v),v,u,t,s,r,q
var $async$Ds=B.r(function(f,g){if(f===1)return B.n(g,w)
for(;;)switch(x){case 0:u=A.nl()
t=y.z
t=B.v(t,t)
t.m(0,"user_id",e)
t.m(0,"school_id",d)
s=B
r=J
q=B
x=3
return B.j(u.lg$.eL(t,"/schools/remove-admin"),$async$Ds)
case 3:u=s.aOf(r.aT(q.eJ(g),"account_deleted"))
v=u===!0
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$Ds,w)}}
A.aAH.prototype={}
A.aAI.prototype={
DO(d,e,f){return this.ay9(0,e,f)},
ay9(d,e,f){var x=0,w=B.q(y.R),v,u,t,s,r
var $async$DO=B.r(function(g,h){if(g===1)return B.n(h,w)
for(;;)switch(x){case 0:u=A.nl()
t=y.z
t=B.v(t,t)
t.m(0,"school_id",f)
t.T(0,e)
s=A
r=B
x=3
return B.j(u.lg$.eL(t,"/schools/update"),$async$DO)
case 3:v=s.avQ(r.eJ(h))
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$DO,w)}}
A.aAF.prototype={}
A.aAG.prototype={
DP(d,e,f,g){return this.aya(d,e,f,g)},
aya(d,e,f,g){var x=0,w=B.q(y.S),v,u,t,s,r,q,p,o,n
var $async$DP=B.r(function(h,i){if(h===1)return B.n(i,w)
for(;;)switch(x){case 0:u=A.nl()
t=y.z
s=B.v(t,t)
s.m(0,"user_id",g)
s.m(0,"school_id",f)
s.m(0,"name",e)
s.m(0,"email",d)
r=B
q=B
p=y.f
o=J
n=B
x=3
return B.j(u.lg$.eL(s,"/schools/update-admin"),$async$DP)
case 3:v=r.yp(q.iE(p.a(o.aT(n.eJ(i),"user")),y.N,t))
x=1
break
case 1:return B.o(v,w)}})
return B.p($async$DP,w)}}
A.avT.prototype={}
A.a77.prototype={}
A.a78.prototype={}
A.a79.prototype={}
A.a7a.prototype={}
A.a7b.prototype={}
A.a7c.prototype={}
A.a7d.prototype={}
A.a7e.prototype={}
A.a7f.prototype={}
A.a7g.prototype={}
var z=a.updateTypes([]);(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.A,[A.avZ,A.avY,A.aw_,A.aw0,A.aw1,A.aw2,A.aw4,A.aw3,A.aw5,A.aw6,A.aw8,A.aw7,A.aw9,A.a7h,A.db,A.y1,A.acU,A.acV,A.acP,A.acQ,A.acW,A.acX,A.agD,A.agE,A.akx,A.aky,A.akK,A.Se,A.akJ,A.wp,A.atp,A.atq,A.aAH,A.aAI,A.aAF,A.aAG,A.a77])
v(A.a7i,A.a7h)
v(A.a7j,A.a7i)
v(A.a7k,A.a7j)
v(A.a7l,A.a7k)
v(A.a7m,A.a7l)
v(A.a7n,A.a7m)
v(A.a7o,A.a7n)
v(A.a7p,A.a7o)
v(A.a7q,A.a7p)
v(A.a7r,A.a7q)
v(A.a7s,A.a7r)
v(A.a7t,A.a7s)
v(A.avX,A.a7t)
v(A.a78,A.a77)
v(A.a79,A.a78)
v(A.a7a,A.a79)
v(A.a7b,A.a7a)
v(A.a7c,A.a7b)
v(A.a7d,A.a7c)
v(A.a7e,A.a7d)
v(A.a7f,A.a7e)
v(A.a7g,A.a7f)
v(A.avT,A.a7g)
x(A.a7h,A.avZ)
x(A.a7i,A.aw8)
x(A.a7j,A.aw0)
x(A.a7k,A.aw4)
x(A.a7l,A.aw2)
x(A.a7m,A.aw5)
x(A.a7n,A.avY)
x(A.a7o,A.aw3)
x(A.a7p,A.aw1)
x(A.a7q,A.aw7)
x(A.a7r,A.aw6)
x(A.a7s,A.aw9)
x(A.a7t,A.aw_)
x(A.a77,A.akx)
x(A.a78,A.akK)
x(A.a79,A.acU)
x(A.a7a,A.aAH)
x(A.a7b,A.agD)
x(A.a7c,A.acP)
x(A.a7d,A.akJ)
x(A.a7e,A.acW)
x(A.a7f,A.aAF)
x(A.a7g,A.atp)})()
var y=(function rtii(){var x=B.T
return{K:x("w<db>"),P:x("w<ec>"),o:x("I<db>"),L:x("I<ec>"),j:x("I<@>"),f:x("aD<@,@>"),R:x("db"),N:x("l"),y:x("y1"),S:x("ec"),v:x("z"),z:x("@"),g:x("I<@>?")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bmt","j_",()=>new A.avT())})()};
(a=>{a["jwxnBq6EP7rOGBSoT5aYR8dFiHU="]=a.current})($__dart_deferred_initializers__);