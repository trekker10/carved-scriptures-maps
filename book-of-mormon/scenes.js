// Still-frame scenes. Each returns meshes, a light set and a default camera, under its story's id.
const SCENES={};
// a stepping line like woven cloth, along x, facing +z
const fret=(b,x,y,z,w,s,c)=>{const n=Math.round(w/(s*4));for(let i=0;i<n;i++){const X=x-w/2+(i+.5)*w/n;b.box(X-s,y,z,s,s,.02,c,{j:.04});b.box(X,y,z,s,s*2,.02,c,{j:.04});b.box(X+s,y,z,s,s*3,.02,c,{j:.04})}};
// great stepped temple: sloping foot, upright panel, and a stair up the front
function greatTemple(b){const W=7.0,D=4.5,n=4,H=.98,IN=1.12,dp=i=>D-i*.78;
 for(let i=0;i<n;i++){const w=W-i*IN,d=dp(i),y=i*H;b.box(0,y,0,w,.5,d,'#dccb9f',{taper:.955,j:.03});b.box(0,y+.48,0,w*.965,.42,d*.965,'#a4472f',{j:.03});b.box(0,y+.88,0,w*.985,.11,d*.985,'#efe3c4',{j:.03});
  const f=d*.4825+.012;for(let k=0;k<Math.round(w/.62);k++){const m=Math.round(w/.62),x=(k+.5)/m*w*.95-w*.475;if(Math.abs(x)<.98)continue;b.box(x,y+.555,f,.36,.27,.03,k%2?'#4f8673':'#e2c98a');b.box(x,y+.625,f+.012,.16,.13,.03,'#efe3c4')}}
 const T=n*H,z0=D/2+1.15,z1=dp(n-1)/2-.05,S=19;for(let i=0;i<S;i++){const z=lerp(z0,z1,i/(S-1));b.box(0,0,z-.09,1.5,T*(i+1)/S,.2,i%2?'#e6d8b2':'#d8c698',{j:.04})}
 for(const g of[-1,1]){for(let i=0;i<S;i++){const z=lerp(z0,z1,i/(S-1));b.box(g*.88,0,z-.09,.26,T*(i+1)/S+.13,.2,'#efe3c4',{j:.02})}b.cyl(g*.88,0,z0+.12,.17,.5,'#a4472f',{seg:9,taper:.8});b.ball(g*.88,.56,z0+.12,.12,.09,.12,'#efa23f',{seg:7,rows:4,glow:.9})}
 // the house on top, with three doorways and a pierced crest
 b.box(0,T,-.12,2.95,.14,1.42,'#efe3c4');b.box(0,T+.14,-.18,2.6,.95,1.05,'#ecdfbe',{j:.02});b.box(0,T+.14,-.18,2.62,.24,1.07,'#a4472f',{j:.03});for(const x of[-.82,0,.82]){b.box(x,T+.14,.33,.42,.68,.05,'#3b271a',{j:0});b.box(x,T+.82,.345,.54,.08,.07,'#7a5030')}
 b.box(0,T+1.09,-.18,2.86,.13,1.26,'#4f8673');b.box(0,T+1.22,-.18,2.6,.34,1.05,'#a4472f',{taper:.84});for(let i=0;i<7;i++)b.box(-1.05+i*.35,T+1.27,.32,.18,.17,.05,'#efe3c4');
 b.box(0,T+1.54,-.26,1.95,.16,.24,'#efe3c4');for(let i=0;i<6;i++)b.box(-.85+i*.34,T+1.7,-.26,.13,.38,.18,i%2?'#e2c98a':'#efe3c4');b.box(0,T+2.06,-.26,1.95,.14,.22,'#a4472f');b.box(0,T+2.2,-.26,1.15,.2,.18,'#efe3c4',{taper:.7})}
// family tent: woven cloth over a ridge pole, door toward +z
function familyTent(b,c,t,s=1){const w=.98,h=1.45,l=1.05;const n=b.n,N=6;for(const g of[-1,1])for(let i=0;i<=N;i++)for(let k=0;k<=8;k++){const u=k/8,v=i/N;b.v(g*(w*(1-u)+.02)+g*Math.sin(u*3.14)*-.07,h*u-.02,lerp(-l,l,v),hex([1,2,6].includes(k)?t:c),.9+.1*Math.sin(v*17+k))}
 for(let g=0;g<2;g++)for(let i=0;i<N;i++)for(let k=0;k<8;k++){const a=n+g*(N+1)*9+i*9+k;b.i.push(a,a+1,a+10,a,a+10,a+9)}
 const q=b.n;[[-w*.93,0,-l+.05],[w*.93,0,-l+.05],[0,h*.96,-l+.05]].forEach(p=>b.v(...p,hex('#5b4230')));b.i.push(q,q+1,q+2);
 // door flaps tied back
 for(const g of[-1,1]){const m=b.n;[[g*w,0,l],[g*.52,0,l+.1],[g*.3,.62,l+.03],[0,h,l],[g*w*.5,h*.5,l]].forEach(p=>b.v(...p,hex(t)));b.i.push(m,m+1,m+4,m+1,m+2,m+4,m+2,m+3,m+4)}
 b.tube([[0,h,-l-.2],[0,h+.01,l+.25]],[.035,.03],'#7a5a38',{seg:6});for(const e of[-l-.05,l+.08])for(const g of[-1,1])b.tube([[g*(w+.03),-.05,e],[-g*.1,h+.16,e]],[.032,.024],'#7a5a38',{seg:6})}

const templeGathering=()=>{const b=new Build(),R=9.2;sceneBase(b,R);const TX=-2.75,TZ=-.9,PH=3.05;
 const gy=(x,z)=>(fbm(x*.5+31,z*.5)-.5)*.3*sstep(3.2,6,Math.hypot(x,z+.5))*clamp((R-Math.hypot(x,z))*.8,0,1);
 groundDisc(b,R,gy,(x,z)=>V.mix(mixC('#6f8048','#a18f5c',fbm(x*1.1,z*1.1+3)*1.4-.35),mixC('#d6c293','#c2a975',noise(x*2.3,z*2.3)),clamp(1.35-Math.hypot(x*.8,z+1.2)/4.6+(noise(x*1.7,z*1.7)-.5)*.35,0,.95)));
 b.at(.75,-.06,-5.55,()=>greatTemple(b));
 // the tower the king had built
 const tw=new Build();
 tw.at(TX,0,TZ,()=>{for(const[g,k]of[[-1,-1],[1,-1],[1,1],[-1,1]]){tw.tube([[g*1.0,-.1,k*.92],[g*.78,PH+(k<0?2.05:.72),k*.72]],[.085,.06],'#7a5a38',{seg:7,knot:.12});tw.cyl(g*1.0,-.05,k*.92,.16,.13,'#b9ae96',{seg:8})}
  const px=(g,y)=>g*lerp(1.0,.79,y/PH);for(const y of[.85,1.9])for(const k of[-1,1]){tw.tube([[px(-1,y)-.12,y,k*px(.92,y)],[px(1,y)+.12,y,k*px(.92,y)]],[.045,.04],'#94703f',{seg:6});tw.tube([[k*px(1,y),y+.08,-px(.92,y)-.1],[k*px(1,y),y+.08,px(.92,y)+.1]],[.045,.04],'#94703f',{seg:6})}
  for(const k of[-1,1])tw.tube([[k*-.95,.2,.9],[k*.82,1.9,.8]],[.035,.03],'#8a6840',{seg:6});for(const k of[-1,1])tw.tube([[1.0,.95,k*.86],[.84,1.9,-k*.78]],[.03,.03],'#8a6840',{seg:6});
  for(let i=0;i<9;i++)tw.box(-.92+i*.23,PH-.06,0,.215,.09,1.95,'#a47c4a',{j:.12});
  for(const k of[-1,1]){tw.tube([[k*.84,PH+.55,-.8],[k*.84,PH+.55,.8]],[.035,.035],'#94703f',{seg:6})}tw.tube([[-.88,PH+.55,.78],[.88,PH+.55,.78]],[.035,.035],'#94703f',{seg:6});
  // woven hanging on the front, and a cloth behind him
  tw.box(0,PH-.98,.96,1.5,1.0,.035,'#efe3c4',{j:.02});tw.box(0,PH-.98,.975,1.5,.13,.035,'#a4472f');tw.box(0,PH-.16,.975,1.5,.1,.035,'#a4472f');fret(tw,0,PH-.74,.985,1.36,.075,'#4f7f78');fret(tw,0,PH-.46,.985,1.36,.06,'#a4472f');for(let i=0;i<11;i++)tw.tube([[-.7+i*.14,PH-.98,.97],[-.7+i*.14,PH-1.13,.98]],[.018,.008],'#c9a24a',{seg:4});
  tw.box(0,PH+.35,-.76,1.5,1.55,.03,'#8c3f32',{j:.02});tw.box(0,PH+1.72,-.745,1.5,.12,.03,'#c9a24a');fret(tw,0,PH+1.42,-.74,1.36,.06,'#e2c98a');tw.tube([[-.95,PH+1.94,-.76],[.95,PH+1.94,-.76]],[.04,.04],'#7a5a38',{seg:6});
  // ladder
  for(const g of[-.2,.2])tw.tube([[1.75,-.05,g],[.92,PH+.35,g]],[.035,.03],'#7a5a38',{seg:5});for(let i=1;i<10;i++){const t=i/10;tw.tube([[lerp(1.75,.92,t),lerp(-.05,PH+.35,t),-.24],[lerp(1.75,.92,t),lerp(-.05,PH+.35,t),.24]],[.022,.022],'#94703f',{seg:5})}
  for(const[g,k]of[[-1,1],[1,1]])for(const y of[.85,1.9,PH])tw.ball(px(g,y),y+.02,k*px(.92,y),.1,.075,.1,'#cbb07a',{seg:7,rows:4});});
 // Mosiah beside the tower, with the things given into his care
 const it=new Build();
 it.at(-.35,0,.1,()=>{it.box(.62,-.03,.05,.95,.6,.55,'#cdb888',{taper:.92});it.box(.62,.57,.05,1.02,.08,.62,'#e6d8b2');plateStack(it,.4,.65,.05);it.ball(.86,.78,.02,.115,.115,.115,'#d9a23c',{seg:12,rows:8});it.cyl(.86,.645,.02,.07,.03,'#8a5a35',{seg:10});it.tube([[.42,.68,.27],[1.04,.68,.27]],[.022,.018],'#c9c2b0',{seg:5});it.tube([[.36,.68,.27],[.44,.68,.27]],[.032,.03],'#d9a23c',{seg:6});});
 // the scribes, writing his words to be sent out
 const sc=new Build();
 sc.at(2.75,gy(2.75,-.5),-.55,()=>{sc.box(0,0,0,2.1,.035,1.25,'#b9694a');for(const g of[-1,1])sc.box(g*.93,.012,0,.12,.035,1.27,'#e2c98a');sc.box(0,.03,.27,1.25,.2,.42,'#7a5a38');for(let i=0;i<4;i++)sc.box(-.42+i*.28,.235,.29,.22,.02,.28,'#efe3c4',{j:.03});for(let i=0;i<4;i++)for(let k=0;k<4;k++)sc.box(-.42+i*.28,.253,.2+k*.055,.14,.006,.014,'#5a3a26');jar(sc,.75,.03,.3,.32,'#3f3a34');
  nephite(sc,-.36,.03,-.22,.1,{robe:'#6d7a4a',band:'#efe3c4',hair:'#2e2119',pose:'sit',beard:false,nod:.5,R:[-.1,.34,.45],L:[.16,.32,.42]});nephite(sc,.36,.03,-.22,-.1,{robe:'#8c4a34',mantle:'#d8c49a',band:'#4f8673',hair:'#4a3a2c',pose:'sit',nod:.45,R:[-.08,.34,.45],L:[.16,.32,.42]})},-.2);
 // altar, and the firstlings of the flocks
 b.at(4.6,0,-2.75,()=>{b.box(0,-.05,0,1.15,.35,1.15,'#cdb888');b.box(0,.3,0,.85,.45,.85,'#e6d8b2',{taper:1.12});b.box(0,.75,0,1.05,.09,1.05,'#a4472f');for(let i=0;i<5;i++)b.tube([[-.3+i*.15,.88,-.3],[.3-i*.15,.9,.3]],[.04,.035],'#5f3f28',{seg:5});for(let i=0;i<7;i++){const a=i*.9;b.loft([{y:.9,x:Math.cos(a)*.16,z:Math.sin(a)*.16,rx:.05},{y:1.0,x:Math.cos(a)*.15,z:Math.sin(a)*.15,rx:.085},{y:1.28+(i%3)*.1,x:Math.cos(a)*.07,z:Math.sin(a)*.07,rx:.006}],i%2?'#efa23f':'#ffca66',{seg:6,glow:.9})}});
 sheep(b,5.65,gy(5.65,-1.6),-1.6,-2.2,.95);sheep(b,6.3,gy(6.3,-1.1),-1.15,-1.7,.8);nephite(b,6.1,gy(6.1,-2.1),-2.15,-1.4,{robe:'#e2d4b2',band:'#a4472f',hair:'#33241a',R:[-.2,.95,.3],L:[.2,1.0,.32]});
 // tents round about, each with its door toward the temple
 const r=rng(41),TT=[];const cl=[['#e2cf9f','#a4472f'],['#c98f5a','#efe3c4'],['#d8c49a','#3f6670'],['#b9694a','#e2c98a'],['#e6d8b2','#6d7a4a'],['#c9a45a','#8c3f32']];
 [-2.02,-1.62,-1.22,-.84,.8,1.16,1.5].forEach((a,i)=>{const q=i===0?7.2:7.45,x=Math.sin(a)*q,z=Math.cos(a)*q;TT.push([x,z]);const[c,t]=cl[i%6];b.at(x,gy(x,z),z,()=>familyTent(b,c,t),Math.atan2(.75-x,-5.2-z),.95)});
 // things a family would carry
 for(const[x,z,k]of[[-5.4,2.9,0],[-4.3,4.7,1],[4.6,3.0,2],[5.4,2.2,3],[-6.3,.6,1]]){const y=gy(x,z);if(k%2)jar(b,x,y,z,.7,'#a86a42'),jar(b,x+.3,y,z+.12,.5,'#8c4a34');else basket(b,x,y,z,.9),b.ball(x+.38,y+.1,z+.1,.13,.12,.13,'#c98a3a',{seg:9,rows:6}),b.ball(x+.52,y+.08,z-.08,.1,.09,.1,'#7b8a48',{seg:8,rows:5})}
 // jungle close behind
 broadTree(b,-6.0,gy(-6,-4.6)-.05,-4.7,1.35,5,'#54733f');broadTree(b,6.9,gy(6.9,-4.2)-.05,-4.3,1.25,12,'#5c7a45');broadTree(b,-7.9,gy(-7.9,-2.2)-.05,-2.1,.95,8,'#647f42');palm(b,-4.3,gy(-4.3,-6.4),-6.6,5.2,3);palm(b,5.6,gy(5.6,-6),-6.1,5.0,7);palm(b,8.1,gy(8.1,-1.8),-2.0,3.8,14);palm(b,-7.0,gy(-7,-3.6),-3.4,4.0,21);
 for(let i=0;i<34;i++){const a=2.15+r()*2.0,q=R-.55-r()*.5,x=Math.sin(a)*q,z=Math.cos(a)*q;if(Math.abs(x-.75)<3.7&&z>-8.2)continue;for(let k=0;k<5;k++){const e=k*1.257+i;b.tube([[x,gy(x,z)-.05,z],[x+Math.cos(e)*.28,gy(x,z)+.5,z+Math.sin(e)*.28],[x+Math.cos(e)*.62,gy(x,z)+.38,z+Math.sin(e)*.62]],[.03,.09,.01],i%2?'#5c7a45':'#6d8a4a',{seg:4})}}
 grit(b,R,gy,6,90,(x,z)=>Math.hypot(x,z+1)<4.4||TT.some(t=>Math.hypot(t[0]-x,t[1]-z)<1.3));
 return{b,tw,it,sc,gy,TX,TZ,PH,TT,light:sun({sun:[-.42,.78,.66],sunC:[1.28,1.02,.68],sky:[.3,.33,.34],gnd:[.18,.14,.09],pt:[4.6,1.5,-2.7],ptC:[1.6,.95,.4],par:[2.5,.34,.004,3],bg:['#e9cf9c','#5f7a5c'],fog:hex2('#93936a'),center:[0,1.8,0],radius:11.6})}};
