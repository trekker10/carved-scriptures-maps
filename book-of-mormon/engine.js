// Small WebGL2 renderer for carved-wood models: vertex colours, one shadow light,
// one lantern/moon light, fog, procedural wood grain and chisel marks.
const M4={
 id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 tr:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],
 sc:(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 rx(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},
 ry(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},
 rz(a){const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
 pt:(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14],m[3]*x+m[7]*y+m[11]*z+m[15]],
 look(e,t,u=[0,1,0]){const z=V.norm(V.sub(e,t)),x=V.norm(V.cross(u,z)),y=V.cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,e),-V.dot(y,e),-V.dot(z,e),1]},
 persp(f,a,n,r){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]},
 ortho:(s,n,f)=>[1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]
};
const V={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 norm(a){const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)};
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
// repeatable random numbers, so the model is the same on every visit
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash2=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
 return(hash2(i,j)*(1-u)+hash2(i+1,j)*u)*(1-v)+(hash2(i,j+1)*(1-u)+hash2(i+1,j+1)*u)*v}
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+7,y*2.1)*.28+noise(x*4.3,y*4.3+3)*.17;

// Mesh builder. Everything is written in the current transform (at/push).
class Build{
 constructor(){this.p=[];this.c=[];this.i=[];this.m=M4.id();this.r=rng(7);this.n=0}
 at(x,y,z,f,ry=0,s=1,rx=0,rz=0){const k=this.m;let m=M4.mul(k,M4.tr(x,y,z));if(ry)m=M4.mul(m,M4.ry(ry));if(rx)m=M4.mul(m,M4.rx(rx));if(rz)m=M4.mul(m,M4.rz(rz));if(s!==1)m=M4.mul(m,Array.isArray(s)?M4.sc(...s):M4.sc(s));this.m=m;f(this);this.m=k;return this}
 v(x,y,z,col,sh=1,glow=0){const q=M4.pt(this.m,x,y,z);this.p.push(q[0],q[1],q[2]);this.c.push(Math.min(255,col[0]*sh*255),Math.min(255,col[1]*sh*255),Math.min(255,col[2]*sh*255),255-glow*255);return this.n++}
 col(c,j=.07){if(typeof c==='string')c=hex(c);const k=1+(this.r()-.5)*2*j;return c.map(v=>v*k)}
 // box standing on y, with darker foot; taper narrows the top
 box(x,y,z,w,h,d,c,{taper=1,glow=0,j=.07}={}){c=this.col(c,j);const a=w/2,b=d/2,t=taper,P=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-a*t,h,-b*t],[a*t,h,-b*t],[a*t,h,b*t],[-a*t,h,b*t]];
  const k=P.map((q,i)=>this.v(x+q[0],y+q[1],z+q[2],c,i<4&&!glow?.72:1,glow));
  for(const f of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7],[3,2,1,0]])this.i.push(k[f[0]],k[f[1]],k[f[2]],k[f[0]],k[f[2]],k[f[3]])}
 // stack of ellipses. ring: {y,x,z,rx,rz,c,sh}
 loft(R,c,{seg=12,fold=0,nf=5,t0=0,t1=Math.PI*2,cap=true,glow=0,ph=0,j=.05}={}){c=this.col(c,j);const full=t1-t0>6.28,n=full?seg:seg+1,b=this.n;
  R.forEach((r,ri)=>{const col=r.c?this.col(r.c,j):c;for(let s=0;s<n;s++){const a=t0+(t1-t0)*s/seg,f=1+(r.f??fold)*Math.cos(a*nf+ph+ri*.18);this.v((r.x||0)+Math.sin(a)*r.rx*f,r.y,(r.z||0)+Math.cos(a)*(r.rz??r.rx)*f,col,(r.sh??1)*(f<1?1-(1-f)*1.6:1),glow)}});
  for(let q=0;q<R.length-1;q++)for(let s=0;s<(full?n:n-1);s++){const u=b+q*n+s,w=b+q*n+(s+1)%n;this.i.push(u,w,w+n,u,w+n,u+n)}
  if(cap&&full)for(const e of[0,R.length-1]){const r=R[e],o=this.v(r.x||0,r.y,r.z||0,r.c?hex2(r.c):c,r.sh??1,glow);for(let s=0;s<n;s++)this.i.push(o,b+e*n+s,b+e*n+(s+1)%n)}}
 cyl(x,y,z,r,h,c,o={}){this.loft([{x,y,z,rx:r,sh:.75},{x,y:y+h,z,rx:r*(o.taper??1)}],c,o)}
 // tube along points, for arms, branches, ropes
 tube(P,R,c,{seg=7,glow=0,j=.05,knot=0}={}){c=this.col(c,j);const b=this.n;let u=[0,1,0];
  P.forEach((p,i)=>{const d=V.norm(V.sub(P[Math.min(i+1,P.length-1)],P[Math.max(i-1,0)]));if(Math.abs(V.dot(d,u))>.93)u=Math.abs(d[0])<.9?[1,0,0]:[0,0,1];const x=V.norm(V.cross(u,d)),y=V.cross(d,x);u=y;
   for(let s=0;s<seg;s++){const a=s/seg*6.2832,r=R[i]*(1+knot*(this.r()-.5)),q=V.add(p,V.add(V.mul(x,Math.cos(a)*r),V.mul(y,Math.sin(a)*r)));this.v(...q,c,1,glow)}});
  for(let i=0;i<P.length-1;i++)for(let s=0;s<seg;s++){const a=b+i*seg+s,e=b+i*seg+(s+1)%seg;this.i.push(a,e,e+seg,a,e+seg,a+seg)}
  for(const e of[0,P.length-1]){const o=this.v(...P[e],c,1,glow);for(let s=0;s<seg;s++)this.i.push(o,b+e*seg+s,b+e*seg+(s+1)%seg)}}
 ball(x,y,z,rx,ry,rz,c,{seg=9,rows=6,rough=0,glow=0,j=.05}={}){c=this.col(c,j);const b=this.n;
  for(let q=0;q<=rows;q++){const t=q/rows*Math.PI;for(let s=0;s<seg;s++){const a=s/seg*6.2832,k=1+rough*(this.r()-.5);this.v(x+Math.sin(t)*Math.sin(a)*rx*k,y+Math.cos(t)*ry*k,z+Math.sin(t)*Math.cos(a)*rz*k,c,glow?1:.78+.22*(1-q/rows),glow)}}
  for(let q=0;q<rows;q++)for(let s=0;s<seg;s++){const u=b+q*seg+s,w=b+q*seg+(s+1)%seg;this.i.push(u,w,w+seg,u,w+seg,u+seg)}}
 // a grid whose points slide onto the waterline, so shores run smooth instead of in steps. wet(x,z) tells water from land
 shore(P,nx,nz,wrap,f,wet,mask){const W=nx+(wrap?0:1),at=(i,j)=>j*W+(wrap?(i+W)%W:i),w=P.map(p=>wet(p[0],p[1])),s=w.map(q=>q?1:-1),Q=P.map(p=>p),dry=[],wat=[];
  for(let j=wrap?1:0;j<=nz;j++)for(let i=0;i<W;i++){const k=at(i,j),p=P[k],hit=[null,null];
   for(const[a,b,ax]of[[i-1,j,0],[i+1,j,0],[i,j-1,1],[i,j+1,1]]){if(b<0||b>nz||(!wrap&&(a<0||a>nx)))continue;const o=at(a,b);if(w[o]===w[k])continue;const q=P[o];let lo=0,hi=1;for(let n=0;n<9;n++){const m=(lo+hi)/2;wet(lerp(p[0],q[0],m),lerp(p[1],q[1],m))===w[k]?lo=m:hi=m}if(lo<=.505&&(!hit[ax]||lo<hit[ax][2]))hit[ax]=[lerp(p[0],q[0],lo),lerp(p[1],q[1],lo),lo]}
   const[a,b]=hit;if(!a&&!b)continue;let g=a||b;if(a&&b){const dx=b[0]-a[0],dz=b[1]-a[1],L=dx*dx+dz*dz;if(L>1e-9){const t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/L,0,1);g=[a[0]+dx*t,a[1]+dz*t]}}
   s[k]=0;Q[k]=g;const c=(p[0]-g[0])*.02,d=(p[1]-g[1])*.02,l=Math.hypot(c,d)||1,e=.012,u=[c/l*e,d/l*e],ins=[g[0]+u[0],g[1]+u[1]],out=[g[0]-u[0],g[1]-u[1]];dry[k]=w[k]?out:ins;wat[k]=w[k]?ins:out}
  const id=[],wd=[];Q.forEach((p,k)=>{if(s[k]){const h=f(p[0],p[1]);id[k]=wd[k]=this.v(p[0],h[0],p[1],h[1])}else{const h=f(...wat[k]),y=h[0];id[k]=this.v(p[0],y,p[1],f(...dry[k])[1]);wd[k]=this.v(p[0],y,p[1],h[1])}});
  const tri=(a,b,c)=>{const I=s[a]+s[b]+s[c]>0?wd:id;this.i.push(I[a],I[b],I[c])};
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(mask&&!mask(i,j))continue;const a=at(i,j),b=at(i+1,j),c=at(i,j+1),d=at(i+1,j+1);if(s[b]*s[c]<0||(s[a]===0&&s[d]===0&&s[b]*s[c]<=0)){tri(a,c,d);tri(a,d,b)}else{tri(a,c,b);tri(b,c,d)}}}
 // height field from f(x,z)->[y,colour]; mask leaves cells out
 field(x0,x1,z0,z1,nx,nz,f,mask,wet){if(wet){const P=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)P.push([x0+(x1-x0)*i/nx,z0+(z1-z0)*j/nz]);return this.shore(P,nx,nz,false,f,wet)}const id=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz,h=f(x,z);id.push(this.v(x,h[0],z,h[1]))}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(mask&&!mask(x0+(x1-x0)*(i+.5)/nx,z0+(z1-z0)*(j+.5)/nz))continue;const a=id[j*(nx+1)+i],b=a+1,c=a+nx+1,d=c+1;this.i.push(a,c,b,b,c,d)}}
 // round height field, for scene bases
 disc(R,nr,ns,f,wet){if(wet){const P=[];for(let q=0;q<=nr;q++)for(let s=0;s<ns;s++){const r=R*q/nr,a=s/ns*6.2832;P.push([Math.sin(a)*r,Math.cos(a)*r])}return this.shore(P,ns,nr,true,(x,z)=>f(x,z,Math.hypot(x,z)),wet)}const b=this.n;for(let q=0;q<=nr;q++)for(let s=0;s<ns;s++){const r=R*q/nr,a=s/ns*6.2832,x=Math.sin(a)*r,z=Math.cos(a)*r,h=f(x,z,r);this.v(x,h[0],z,h[1])}
  for(let q=0;q<nr;q++)for(let s=0;s<ns;s++){const u=b+q*ns+s,w=b+q*ns+(s+1)%ns;this.i.push(u,u+ns,w+ns,u,w+ns,w)}}
}
const hex2=c=>typeof c==='string'?hex(c):c;

const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec4 c;uniform mat4 VP,M,S;uniform vec2 off;out vec3 w,l;out vec4 k,s;
void main(){vec4 q=M*vec4(p,1.);w=q.xyz;l=p;k=c;s=S*q;gl_Position=VP*q;gl_Position.xy+=off*gl_Position.w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 w,l;in vec4 k,s;out vec4 o;
uniform sampler2DShadow sh;uniform vec3 eye,sun,sunC,sky,gnd,pt,ptC,fog;uniform float dim;uniform vec4 par;// grain, chisel, fog density, point radius
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
 vec3 N=normalize(cross(dFdx(w),dFdy(w))),E=normalize(eye-w);if(dot(N,E)<0.)N=-N;
 vec3 a=k.rgb*k.rgb;float gl=1.-k.a;
 vec3 g=l*par.x;float dist=length(eye-w),fade=clamp(1.6-fwidth(g.x)*2.2-fwidth(g.z)*2.2,0.,1.);
 vec3 cp=floor(g*vec3(1.6,1.1,1.6)+n(g*1.3)*1.7);
 vec3 t=vec3(h(cp),h(cp+7.),h(cp+13.))-.5;if(gl<.5)N=normalize(N+t*par.y*fade);
 float rg=n(g*vec3(2.,.35,2.)+3.)*5.+g.x*1.3+g.z*.9,gr=.5+.5*sin(rg*6.2832);
 float fine=n(g*vec3(17.,1.6,17.));
 a*=mix(1.,.80+.17*gr+.20*fine,mix(.35,1.,fade));
 vec3 q=s.xyz/s.w*.5+.5;float L=1.,nl=dot(N,sun);
 if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){L=0.;float b=.0016+.0025*(1.-clamp(nl,0.,1.));for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)L+=texture(sh,vec3(q.xy+vec2(i,j)*1.1/2048.,q.z-b));L/=9.;}
 vec3 c=a*(sunC*max(nl,0.)*L+mix(gnd,sky,N.y*.5+.5));
 vec3 d=pt-w;float r=length(d);float f=max(1.-r/par.w,0.);c+=a*ptC*f*f*(.25+.75*max(dot(N,d/r),0.));
 float sp=pow(max(dot(N,normalize(sun+E)),0.),28.);c+=sunC*sp*.05*L;
 c=mix(c,a*3.2,step(.5,gl));
 c=mix(c,fog,(1.-exp(-pow(dist*par.z,2.)))*(1.-.6*step(.5,gl)));
 c=mix(c,dot(c,vec3(.3,.59,.11))*vec3(1.13,1.,.8),.3*step(gl,.5));
 c*=dim;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);o=vec4(pow(c,vec3(.4545)),1.);
}`;
const BV=`#version 300 es
out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(u*2.-1.,.9999,1.);}`;
const BF=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform vec3 a,b;uniform vec2 c;
void main(){float d=length((u-c)*vec2(1.,.85));vec3 k=mix(a,b,smoothstep(0.,.95,d));k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)*.012;o=vec4(k,1.);}`;

class Engine{
 constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{antialias:true,powerPreference:'high-performance'});if(!g)throw Error('no webgl2');
  this.pr=this.prog(VS,FS);this.sp=this.prog(`#version 300 es
layout(location=0)in vec3 p;uniform mat4 S,M;void main(){gl_Position=S*M*vec4(p,1.);}`,`#version 300 es
precision lowp float;void main(){}`);this.bg=this.prog(BV,BF);this.va0=g.createVertexArray();
  this.tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.tx);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,2048,2048);
  for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,k,v);
  this.fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.tx,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null)}
 prog(v,f){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}
  g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return{p,u}}
 mesh(b){const g=this.g,a=g.createVertexArray(),q=[],nb=()=>{const o=g.createBuffer();q.push(o);return o};g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,nb());g.bufferData(g.ARRAY_BUFFER,new Float32Array(b.p),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);
  g.bindBuffer(g.ARRAY_BUFFER,nb());g.bufferData(g.ARRAY_BUFFER,new Uint8ClampedArray(b.c),g.STATIC_DRAW);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.UNSIGNED_BYTE,true,0,0);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,nb());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(b.i),g.STATIC_DRAW);g.bindVertexArray(null);return{a,q,n:b.i.length}}
 free(m){m.q.forEach(o=>this.g.deleteBuffer(o));this.g.deleteVertexArray(m.a)}
 // items: [{mesh, m}], L: light set, cam: {eye,target,fov,off}
 draw(items,L,cam){const g=this.g,cv=this.cv,dpr=Math.min(devicePixelRatio||1,2),W=Math.round(cv.clientWidth*dpr),H=Math.round(cv.clientHeight*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const sun=V.norm(L.sun),c=L.center,S=M4.mul(M4.ortho(L.radius,.1,L.radius*4),M4.look(V.add(c,V.mul(sun,L.radius*2)),c));
  g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);
  g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,2048,2048);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(this.sp.p);g.uniformMatrix4fv(this.sp.u.S,false,S);
  for(const q of items){if(q.noShadow)continue;g.uniformMatrix4fv(this.sp.u.M,false,q.m||M4.id());g.bindVertexArray(q.mesh.a);g.drawElements(g.TRIANGLES,q.mesh.n,g.UNSIGNED_INT,0)}
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  g.depthMask(false);g.useProgram(this.bg.p);g.uniform3fv(this.bg.u.a,hex(L.bg[0]));g.uniform3fv(this.bg.u.b,hex(L.bg[1]));g.uniform2f(this.bg.u.c,.5+cam.off[0]/2,.55+cam.off[1]/2);g.bindVertexArray(this.va0);g.drawArrays(g.TRIANGLES,0,3);g.depthMask(true);
  const P=M4.persp(cam.fov,W/H,cam.near||.1,cam.far||200),VP=this.VP=M4.mul(P,M4.look(cam.eye,cam.target));this.off=cam.off;
  const u=this.pr.u;g.useProgram(this.pr.p);g.uniformMatrix4fv(u.VP,false,VP);g.uniformMatrix4fv(u.S,false,S);g.uniform2fv(u.off,cam.off);g.uniform3fv(u.eye,cam.eye);g.uniform3fv(u.sun,sun);
  for(const k of['sunC','sky','gnd','pt','ptC','fog'])g.uniform3fv(u[k],L[k]);g.uniform4fv(u.par,L.par);
  for(const q of items){g.uniform1f(u.dim,q.dim??1);g.uniformMatrix4fv(u.M,false,q.m||M4.id());g.bindVertexArray(q.mesh.a);g.drawElements(g.TRIANGLES,q.mesh.n,g.UNSIGNED_INT,0)}}
 project(p){const q=M4.pt(this.VP,...p);if(q[3]<=0)return null;return[(q[0]/q[3]+this.off[0])*.5+.5,.5-(q[1]/q[3]+this.off[1])*.5]}
}
