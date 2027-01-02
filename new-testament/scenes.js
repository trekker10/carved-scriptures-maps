// Still-frame scenes. Each returns meshes, a light set and a default camera. Add new ones to SCENES under the story id.
function sceneBase(b,R){b.loft([{y:-.95,rx:R+.55,sh:.7},{y:-.72,rx:R+.6},{y:-.62,rx:R+.45},{y:-.5,rx:R+.3},{y:-.32,rx:R+.3},{y:-.26,rx:R+.18},{y:-.2,rx:R+.02},{y:-.9,rx:R-.02}],'#6a4529',{seg:72,j:.02})}
function rock(b,x,y,z,w,h,d,s=1,c='#8d8270'){b.r=rng(s*97);b.ball(x,y,z,w,h,d,c,{seg:9,rows:6,rough:.3})}

function gethsemane(){const b=new Build(),band=new Build(),zz=new Build(),R=8.6;sceneBase(b,R);
 const gy=(x,z)=>(fbm(x*.5+9,z*.5)-.5)*.5*clamp((R-Math.hypot(x,z))*.6,0,1)+.35*sstep(1,7,x)-.25*sstep(-1,-6,z);
 b.disc(R,46,110,(x,z,r)=>{const n=fbm(x*1.3,z*1.3+5),path=Math.exp(-Math.pow(z-2.7-Math.sin(x*.6)*.5,2)*1.1);return[r>R-.05?-.22:gy(x,z),V.mix(mixC('#6f7048','#94805a',n*1.3-.2),hex('#b59a6c'),path*.8)]});
 // the city across the Kidron, carved as a stage behind the garden
 const cy=.75;b.at(0,0,0,()=>{
  const hill=(x)=>1.0+.35*Math.sin(x*.5+1.2);const n=b.n,N=44;for(let i=0;i<=N;i++){const a=lerp(-.93,.93,i/N),x=Math.sin(a)*(R-.35),z=-Math.cos(a)*(R-.35),x2=Math.sin(a)*(R-1.75),z2=-Math.cos(a)*(R-1.75),h=hill(x);b.v(x2,-.35,z2,hex('#6a6248'));b.v(x2*1.05,h*.55,z2*1.05,hex('#81714f'));b.v(x*.98,h,z*.98,hex('#8b7a55'));b.v(x,-.25,z,hex('#5f4a33'))}
  for(let i=0;i<N;i++)for(let k=0;k<3;k++){const a=n+i*4+k;b.i.push(a,a+4,a+5,a,a+5,a+1)}
  const r=rng(21);for(let i=0;i<30;i++){const a=lerp(-.86,.86,i/29),q=R-.78,x=Math.sin(a)*q,z=-Math.cos(a)*q,h=hill(x);b.at(x,h-.35,z,()=>{b.box(0,0,0,.52,.8,.14,'#a8956f');if(i%5===2){b.box(0,0,0,.36,1.08,.3,'#9e8a64');b.box(0,1.08,0,.4,.06,.34,'#ad9872')}},-a)}
  for(let i=0;i<60;i++){const a=lerp(-.82,.82,r()),q=R-.42+r()*.12,x=Math.sin(a)*q,z=-Math.cos(a)*q;if(Math.abs(x+1.4)<1.35)continue;const h=hill(x),H=.55+r()*.45;b.at(x,h-.2,z,()=>{b.box(0,0,0,.3+r()*.15,H,.25,'#a48f69');if(r()>.62)b.box(0,H*.62,.13,.06,.09,.02,'#d98e3a',{glow:.75})},-a)}
  b.at(-1.4,hill(-1.4)-.1,-R+.62,()=>{b.box(0,0,0,2.3,.75,.4,'#b3a07a');for(let i=0;i<9;i++)b.cyl(-1.0+i*.25,.75,.13,.035,.3,'#cfc3a2',{seg:6});b.box(0,1.05,.05,2.3,.07,.35,'#94613f');b.box(0,.75,-.1,.78,1.45,.24,'#ddd3b8');b.box(0,2.2,-.1,.84,.07,.28,'#c08c38');b.box(0,1.0,.04,.3,.75,.04,'#b98230');for(const g of[-.3,.3])b.box(g,.8,.04,.07,1.25,.05,'#cbb98c')},.16)});
 // torches of the band that is coming
 for(const[x,z,h]of[[3.35,-6.55,.35],[3.75,-6.4,.3],[4.2,-6.15,.32]]){band.tube([[x,h-.3,z],[x,h+.42,z]],[.02,.025],'#4a3323',{seg:5});band.ball(x,h+.5,z,.05,.09,.05,'#ef9a3c',{seg:6,rows:4,glow:.9});person(band,x-.13,h-.4,z,.3,{robe:'#5a4a3b',veil:'#4a3d31',s:.42,R:[.3,1.2,.1]})}
 oliveTree(b,-3.5,gy(-3.5,-.9)-.05,-.9,1.45,5);oliveTree(b,3.9,gy(3.9,-1.7)-.05,-1.7,1.5,12);oliveTree(b,-5.9,gy(-5.9,2.3)-.05,2.3,1.1,31);oliveTree(b,6.2,gy(6.2,1.6)-.05,1.6,1.12,8);oliveTree(b,.9,gy(.9,-4.3)-.05,-4.3,1.05,17);
 // the Savior at the rock
 const jx=-1.75,jz=1.15,jy=gy(jx,jz);rock(b,jx+.85,jy+.12,jz+.62,.62,.5,.46,3);rock(b,jx+1.3,jy,jz+.2,.4,.3,.35,4);rock(b,jx+.2,jy-.02,jz+1.25,.24,.16,.22,6);

 // Peter against the tree, James lying down, John slumped by the wall
 {const y=gy(3.05,-.72);person(zz,3.1,y,-.75,.15,{pose:'sit',robe:'#7f6a45',mantle:'#4f5b48',hair:'#7a6a58',nod:.55,tilt:.25,knees:1,R:[-.16,.36,.42],L:[.14,.38,.42]});
  person(zz,4.75,gy(4.75,-.4),-.5,-.35,{pose:'sit',robe:'#8b5a3c',mantle:'#a08a63',hair:'#3d2a1d',beard:false,nod:.4,tilt:-.45,side:.18,knees:1,R:[-.2,.35,.4],L:[.24,.2,.35]});
  zz.at(5.5,gy(4.6,1.0)+.2,1.1,()=>person(zz,0,0,0,0,{robe:'#5f6a72',mantle:'#8a6f4b',hair:'#4b3626',R:[-.05,1.5,.2],L:[.12,.95,.24],nod:.2,turn:.5}),1.45,1,-Math.PI/2+.02);zz.ball(3.85,gy(3.85,1.0)+.08,1.0,.22,.12,.18,'#8a6f4b',{seg:8,rows:5})}
 // olive press, for which Gethsemane is named
 b.at(-4.5,gy(-4.5,4.0),4.0,()=>{b.cyl(0,-.1,0,.72,.42,'#8f8672',{seg:20});b.cyl(0,.32,0,.6,.03,'#6e6553',{seg:20});b.at(.18,.72,0,()=>b.cyl(0,-.1,0,.4,.2,'#9a917d',{seg:18}),0,1,0,Math.PI/2);b.tube([[-.75,.74,0],[1.25,.74,0]],[.05,.05],DARKWOOD,{seg:6});b.tube([[0,.3,0],[0,1.05,0]],[.06,.06],DARKWOOD,{seg:6})},.5);
 const r=rng(3);for(let i=0;i<12;i++){const a=2.1+i*.13,x=Math.sin(a)*(R-.75),z=-Math.cos(a)*(R-.75);for(let k=0;k<3;k++)b.at(x,gy(x,z)-.08+k*.19,z,()=>b.box((k%2)*.12-.06,0,0,.78,.2,.36,'#8b8069',{j:.12}),-a+Math.PI)}
 for(let i=0;i<150;i++){const a=r()*6.283,q=Math.sqrt(r())*(R-.7),x=Math.sin(a)*q,z=Math.cos(a)*q;if(z<-5||Math.hypot(x-jx,z-jz)<1.1||Math.hypot(x-3.2,z)<1.7)continue;const y=gy(x,z);if(r()>.5)for(let k=0;k<4;k++)b.tube([[x,y-.03,z],[x+(r()-.5)*.2,y+.14+r()*.12,z+(r()-.5)*.2]],[.025,.004],'#737b48',{seg:4});else b.ball(x,y,z,.06+r()*.09,.05+r()*.05,.07+r()*.07,'#8f836c',{seg:6,rows:4,rough:.3})}
 const m=new Build();m.ball(0,0,0,.75,.75,.75,'#f4ecd2',{seg:26,rows:16,glow:1,j:0});
 return{gy,band,zz,parts:[{b},{b:m,at:[-3.2,6.6,-13],noShadow:true}],cam:{t:[0,1.35,-.4],yaw:12,pitch:.2,dist:17.5},R,
  light:{sun:[-.62,.72,.42],sunC:[.62,.78,1.1],sky:[.13,.18,.3],gnd:[.07,.065,.085],pt:[-1.9,2.5,2.6],ptC:[2.0,1.5,.92],fog:hex2('#0f1c2a'),bg:['#29455a','#0c1621'],par:[2.6,.42,.008,4.6],center:[0,1,0],radius:10.5}}}

function setStorm(){const b=new Build(),wv=new Build(),sp=new Build(),sh=new Build(),torn=new Build(),crew=new Build(),R=8.8;sceneBase(b,R);
 // the ship lies turned by half a radian; these measure the water from the ship itself
 const lc=(x,z)=>[x*Math.cos(.5)-z*Math.sin(.5),x*Math.sin(.5)+z*Math.cos(.5)],hw=t=>1.18*Math.pow(Math.max(0,1-Math.pow(Math.abs(t),2.6)),.62)+.03;
 // how far the water at height h must give way for a hull riding at y0
 const press=(x,z,h,y0)=>{const[lx,lz]=lc(x,z),t=Math.abs(lz/4),k=.1+.62*Math.pow(t,2.6)+y0-.12;return Math.max(0,h-k)*(1-sstep(.66,.92,Math.abs(lx)/hw(Math.min(t,1))))*(1-sstep(.9,.98,t))};
 const sea=(x,z)=>{const q=clamp((R-Math.hypot(x,z))*1.2,0,1);let h=0;for(const[a,f,k,p]of[[.8,.62,.35,1.1],[.42,1.05,-.8,2.3],[.2,1.9,1.4,.4]]){const s=Math.sin((x*Math.cos(k)+z*Math.sin(k))*f*1.25+p+noise(x*.35,z*.35)*2.2);h+=a*(Math.pow((s+1)/2,2.1)*2-.72)}
  const[lx,lz]=lc(x,z);h=lerp(.3+.5*Math.pow(Math.min(1.1,Math.abs(lz/4)),2.6)+clamp(h,-.5,.6)*.14,h,sstep(1.05,1.8,Math.hypot(lx/1.5,lz/4.5)));
  return h*q*.92+.25};
 // the ship's outer side, as it leans in each stage of the storm: under it the sea gives way, and along it the water meets the planks
 const LEAN=[[-.12,-.075,.13],[-.1,.07,-.11],[-.12,-.06,.09]].map(([y,rx,rz])=>M4.mul(M4.mul(M4.mul(M4.tr(0,y,0),M4.ry(.5)),M4.rx(rx)),M4.rz(rz))),skin=(lx,lz)=>{const t=Math.abs(lz/4),a=Math.abs(lx)/hw(Math.min(t,1));if(t>=1||a>=1)return 9;const A=[0,.32,.76,.97,1],H=[0,.03,.25,.62,1];let i=1;while(a>A[i])i++;const k=.1+.62*Math.pow(t,2.6),g=1.02+.62*Math.pow(t,2.4);return lerp(k,g,lerp(H[i-1],H[i],(a-A[i-1])/(A[i]-A[i-1])))},
  hull=(x,z)=>{const[lx,lz]=lc(x,z);if(Math.abs(lx)>1.5||Math.abs(lz)>4.4)return 9;let m=9;for(const M of LEAN){let y=.5,w=9;for(let n=0;n<4;n++){const X=x-M[12],Y=y-M[13],Z=z-M[14],u=M[0]*X+M[1]*Y+M[2]*Z,v=M[8]*X+M[9]*Y+M[10]*Z,s=skin(u,v);if(s>8){w=9;break}w=y=M[1]*u+M[5]*s+M[9]*v+M[13]}m=Math.min(m,w)}return m},under=(x,z)=>sea(x,z)*1.08-hull(x,z);
 wv.disc(R,84,210,(x,z,r)=>{const u=under(x,z),h=sea(x,z)-(u>0&&[[.055,0],[-.055,0],[0,.055],[0,-.055]].every(([p,q])=>under(x+p,z+q)>0)?u+.6:0),[lx,lz]=lc(x,z),d=Math.hypot(lx/1.4,lz/4.2),fo=clamp(sstep(1.0,1.5,h+(noise(x*3,z*3)-.5)*.75)+(1-sstep(.98,1.16,d+(noise(x*3,z*3)-.5)*.3))*.42,0,1);return[r>R-.05?-.22:h,V.mix(mixC('#1f4650','#4b8488',(h+.35)*.72),hex('#dfe4d4'),fo*.9)]},(x,z)=>under(x,z)>0);
 // curling crests
 const r=rng(8);for(const[a,q,s,t]of[[2.05,5.6,1.25,.4],[4.35,5.7,1.15,-.5],[5.3,6.6,.85,.2],[1.05,6.6,.95,.1],[3.3,6.9,.8,0]]){const x=Math.sin(a)*q,z=Math.cos(a)*q;wv.at(x,sea(x,z)-.55,z,()=>{const n=wv.n,N=18,K=9;for(let i=0;i<=N;i++){const u=i/N*2-1,w=Math.pow(1-u*u,.7);for(let k=0;k<=K;k++){const v=k/K,an=v*3.5,rr=1.0*w;const zz=-.9*(1-v)*w+Math.sin(an)*rr*.42*v+.35*v,yy=.15+Math.min(v*1.7,1)*1.25*w+Math.cos(an)*-.22*w*v;wv.v(u*2.1,yy,zz,V.mix(mixC('#24505a','#5b9493',v),hex('#eef0e2'),sstep(.62,.95,v+(r()-.5)*.25)))}}
   for(let i=0;i<N;i++)for(let k=0;k<K;k++){const c=n+i*(K+1)+k;wv.i.push(c,c+1,c+K+2,c,c+K+2,c+K+1)}for(let i=0;i<16;i++)wv.ball((r()-.5)*3,1.05+r()*.5,.35+r()*.5,.05+r()*.05,.05+r()*.04,.05+r()*.05,'#eef0e2',{seg:6,rows:4})},a+Math.PI+t,s)}
 boat(sh);
 // boards underfoot, so no water shows inside
 {const n=sh.n,N=22,y=.5;for(let i=0;i<=N;i++){const t=(i/N*2-1)*.8,p=Math.pow(Math.abs(t),2.6),k=.1+.62*p,g=1.02+.62*Math.pow(Math.abs(t),2.4),h=clamp((y-k)/(g-k),0,1),a=h<.03?h/.03*.32:h<.25?lerp(.32,.76,(h-.03)/.22):lerp(.76,.97,(h-.25)/.37),w=Math.max(.02,a*(hw(t)-.06));for(const q of[-1,1])sh.v(q*w,y,t*4,hex(i%2?'#9a6c42':'#a8794c'))}for(let i=0;i<N;i++){const c=n+i*2;sh.i.push(c,c+2,c+3,c,c+3,c+1)}}
  // torn sail streaming from the leaning mast
  {const n=torn.n,N=12,K=9;for(let i=0;i<=N;i++)for(let k=0;k<=K;k++){const u=i/N,v=k/K,w=2.5*(1-.22*v);torn.v(lerp(-w*.55,w*.5,u)+v*.55,4.55-v*(2.0+.35*Math.sin(u*17)*(v>.9?1:0)),.45+Math.sin(u*Math.PI)*.75*Math.sin(v*2.3+.3)+Math.sin(u*9+v*4)*.06,hex(u>.45&&u<.55?'#b9a37c':'#d3bf95'),.88+.12*Math.cos(u*22))}for(let i=0;i<N;i++)for(let k=0;k<K;k++){if((i===8&&k>4)||(i===3&&k>6))continue;const c=n+i*(K+1)+k;torn.i.push(c,c+1,c+K+2,c,c+K+2,c+K+1)}
   torn.tube([[-1.5,4.45,.38],[0,4.62,.36],[1.45,4.72,.38]],[.05,.07,.045],'#7a5030',{seg:6});for(const g of[[-1.0,1.05,2.9],[1.0,1.05,2.9],[-1.12,1.05,-1.6],[1.12,1.05,-1.6]])sh.tube([[.03,4.5,.35],g],[.016,.016],'#c0a878',{seg:4});torn.tube([[.0,2.55,.5],[.55,1.8,.9],[.9,1.2,.6]],[.018,.018,.018],'#c0a878',{seg:4})}
  // the Savior stands in the stern, facing the storm

  const c=['#7f6a45','#6d5138','#8b5a3c','#5f6a72','#93805a','#58624a','#a0764a','#6b6156','#84704f','#7a4a38','#8f8566','#566069'],M=['#4f5b48','#a08a63',0,'#8a6f4b','#5a4534',0,'#51606a','#9a7f55',0,'#b0966a','#6a4a34',0];
  const D=[// x,z,face,pose,options
   [-.55,-1.75,Math.PI-.2,'kneel',{R:[-.2,1.05,.5],L:[.25,1.0,.5],nod:-.35}],[.6,-1.55,Math.PI+.25,'kneel',{R:[-.3,.6,.35],L:[.12,.95,.45],nod:-.3}],
   [-.72,-.55,-1.3,'stand',{lean:.22,R:[-.22,.85,.55],L:[.2,.85,.55],nod:.2}],[.78,-.45,1.35,'kneel',{lean:.2,R:[-.18,.7,.42],L:[.2,.7,.42],veil:'#a08a63'}],
   [.32,.18,-1.0,'stand',{lean:.12,R:[-.05,1.5,.33],L:[.08,1.15,.33],nod:-.25}],[-.5,.35,1.2,'stand',{lean:.12,R:[-.05,1.25,.4],L:[.1,.95,.4],veil:'#7f6a45'}],
   [-.75,1.25,-1.5,'kneel',{lean:.25,R:[-.2,.65,.45],L:[.2,.65,.45]}],[.72,1.2,2.6,'kneel',{R:[-.12,1.2,.18],L:[.14,1.18,.18],nod:.45,beard:false}],
   [0,1.75,Math.PI,'kneel',{R:[-.35,.55,.3],L:[.35,.55,.3],nod:-.2}],[-.5,2.35,.9,'kneel',{lean:.15,R:[-.2,.6,.4],L:[.22,.8,.4],veil:'#8f8566'}],
   [.5,2.5,-2.4,'kneel',{R:[-.1,.72,.35],L:[.1,.72,.35],nod:.4}],[0,3.05,.1,'kneel',{lean:.1,R:[-.32,.85,.3],L:[.32,.85,.3]}]];
  D.forEach(([x,z,f,p,o],i)=>person(crew,x*.76,.44+(p==='kneel'?.24:0)+Math.max(0,Math.abs(z)-2)*.16,z,f,{pose:p,robe:c[i],mantle:M[i]||undefined,hair:['#4b3626','#3a281c','#7a6a58','#5a4230'][i%4],...o,s:1.0}));
  sh.tube([[-1.05,1.15,-2.3],[-2.2,.3,-3.6],[-2.5,-.35,-4.0]],[.045,.045,.05],'#7a5030',{seg:6});sh.tube([[1.0,1.2,1.7],[2.5,.35,2.5]],[.045,.04],'#7a5030',{seg:6});
 // spray
 for(let i=0;i<70;i++){const a=r()*6.283,q=2.0+r()*1.2,X=Math.sin(a)*q*.85,Z=Math.cos(a)*q*1.8,x=X*Math.cos(.5)+Z*Math.sin(.5),z=-X*Math.sin(.5)+Z*Math.cos(.5);sp.ball(x,sea(x,z)+.25+r()*.9,z,.03+r()*.05,.03+r()*.05,.03+r()*.05,'#eef0e2',{seg:5,rows:3})}
 // carved clouds behind the boat
 const k=new Build();k.r=rng(14);const cl=(x,y,z,s,c)=>{0;for(let i=0;i<9;i++){const u=i/8*2-1;k.ball(x+u*1.9*s,y+(.5-Math.abs(u)*.45)*s*(.5+k.r()*.9),z+(k.r()-.5)*.5*s,.72*s*(1-.35*Math.abs(u)),.5*s,.5*s,c,{seg:11,rows:7,rough:.1})}k.ball(x,y-.05*s,z,2.3*s,.22*s,.5*s,c,{seg:14,rows:5,rough:.08})};
 cl(-4.7,5.9,-5.2,1.15,'#59676c');cl(4.6,6.3,-5.0,1.2,'#4d5b62');cl(.4,7.3,-6.6,.95,'#6b777a');cl(6.6,5.6,-7.0,.7,'#5f6c70');cl(-7.0,4.8,-2.2,.72,'#66726f');
 // gilt rays falling from the underside of the nearest cloud
 for(let i=-4;i<=4;i++){const x=-4.7+i*.3,o=i*.27,l=2.1+(i&1?0:.75);k.tube([[x,5.72,-5.2],[x+o*.62,5.72-l,-5.2-o*.78]],[.055,.012],'#d6a548',{seg:5,glow:.55})}
 return{press,wv,sp,sh,torn,crew,k,parts:[{b}],cam:{t:[0,2.6,-.2],yaw:48,pitch:.17,dist:22.5},R,
  light:{sun:[.55,.8,.62],sunC:[1.35,1.25,1.02],sky:[.32,.4,.43],gnd:[.14,.2,.21],pt:[-1.6,4.2,-1.2],ptC:[2.6,1.9,1.0],fog:hex2('#24383d'),bg:['#5d7a7c','#16262b'],par:[2.4,.38,.006,5.2],center:[0,2,0],radius:11}}}
const SCENES={};
