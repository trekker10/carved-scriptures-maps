// Final-week scenes: entry, temple, supper, cross, burial, empty tomb.
const ROBES=['#7f6a45','#6d5138','#8b5a3c','#5f6a72','#93805a','#58624a','#a0764a','#6b6156','#84704f','#7a4a38','#8f8566','#566069'],CLOAK=['#4f5b48','#a08a63','#5a4534','#8a6f4b','#51606a','#9a7f55','#b0966a','#6a4a34'],HAIR=['#4b3626','#3a281c','#7a6a58','#5a4230','#2e2119'];
const pick=(a,i)=>a[((i%a.length)+a.length)%a.length];
const man=(i,o={})=>({robe:pick(ROBES,i*5+1),mantle:i%3?pick(CLOAK,i*3+1):undefined,hair:pick(HAIR,i),...o}),woman=(i,o={})=>({robe:pick(['#7c5b63','#6a7280','#8d7456','#7a4f42','#6f7657'],i),veil:pick(['#b9a37c','#8a6b5a','#56687a','#c9b893'],i),hair:'#3a281c',beard:false,...o});
const CHRISTW={robe:'#f3ead6',mantle:'#e2d2ae',hair:'#4b3020',long:true};
const groundDisc=(b,R,f,c)=>b.disc(R,46,110,(x,z,r)=>[r>R-.05?-.22:f(x,z),c(x,z)]);
function frond(b,p,d,L,c='#7c8a4a'){d=V.norm(d);const s=V.norm(V.cross(d,[.13,1,.21])),P=t=>[p[0]+d[0]*L*t,p[1]+d[1]*L*t-.28*L*t*t,p[2]+d[2]*L*t];b.tube([P(0),P(.5),P(1)],[.022,.018,.006],'#8d8a52',{seg:4});
 for(let i=2;i<9;i++){const t=i/9,l=L*.34*Math.sin(t*2.6+.25),q=P(t);for(const g of[-1,1]){const e=[q[0]+s[0]*l*g+d[0]*l*.7,q[1]+s[1]*l*g+d[1]*l*.7-.05,q[2]+s[2]*l*g+d[2]*l*.7];b.tube([q,V.mix(q,e,.5),e],[.012,.024,.003],c,{seg:4,j:.12})}}}
function palm(b,x,y,z,h,seed){const r=rng(seed),lx=(r()-.5)*.7,P=[];for(let i=0;i<=7;i++)P.push([x+lx*(i/7)**2,y+h*i/7,z]);b.tube(P,P.map((_,i)=>.2-.011*i),'#80664a',{seg:9,knot:.35});for(let i=0;i<13;i++){const a=i*.4833+r()*.2;frond(b,P[7],[Math.cos(a),.55-(i%3)*.32,Math.sin(a)],1.5+r()*.3,'#6d7c45')}}
function donkey(b,x,y,z,ry,s=1,c='#8a7a68'){b.at(x,y,z,()=>{b.tube([[0,.92,-.62],[0,.95,-.45],[0,.9,0],[0,.93,.42],[0,1.02,.6]],[.14,.27,.29,.25,.17],c,{seg:11});b.tube([[0,1.0,.5],[0,1.25,.78],[0,1.42,.9]],[.19,.135,.11],c,{seg:9});b.tube([[0,1.47,.86],[0,1.4,1.05],[0,1.22,1.3]],[.12,.115,.07],c,{seg:9});b.ball(0,1.21,1.31,.075,.065,.07,'#c9bca4',{seg:7,rows:4});
  for(const g of[-1,1]){b.tube([[g*.06,1.52,.85],[g*.12,1.7,.82],[g*.14,1.86,.84]],[.035,.045,.008],c,{seg:5});b.tube([[g*.14,.85,.42],[g*.14,.45,.46+g*.09],[g*.14,.03,.42+g*.14]],[.1,.055,.05],c,{seg:6});b.tube([[g*.14,.85,-.45],[g*.15,.47,-.5-g*.06],[g*.14,.03,-.46-g*.14]],[.13,.06,.05],c,{seg:6})}
  b.tube([[0,1.0,-.66],[0,.75,-.82],[0,.5,-.8]],[.03,.025,.045],'#5b4c3f',{seg:5});b.tube([[0,1.5,.8],[0,1.3,.64],[0,1.18,.4]],[.05,.05,.03],'#5b4c3f',{seg:5})},ry,s)}
function dove(b,x,y,z,ry,s=1,up=.5){b.at(x,y,z,()=>{b.ball(0,0,0,.07,.065,.14,'#efe8d8',{seg:7,rows:5});b.ball(0,.06,.13,.045,.045,.05,'#efe8d8',{seg:6,rows:4});b.loft([{y:0,rx:.05,rz:.012},{y:.16,rx:.075,rz:.008}],'#ddd4c0',{seg:6});for(const g of[-1,1])b.tube([[g*.04,.03,.03],[g*.2,.03+up*.2,.02],[g*.38,.03+up*.5,-.08]],[.05,.075,.008],'#f5efe2',{seg:4})},ry,s,0,0)}
function soldier(b,x,y,z,ry,o={}){const p=POSE[o.pose||'stand'],s=p.sh,zz=p.R[5][3];person(b,x,y,z,ry,{robe:'#8a3a2c',hair:'#3a281c',beard:false,...o});b.at(x,y,z,()=>{b.loft(p.R.slice(3,7).map(r=>({y:r[0],rx:r[1]+.03,rz:r[2]+.03,z:r[3]})),'#a98a52',{seg:12});b.ball(0,p.R[7][0]+.2,p.R[7][3],.125,.115,.135,'#b0924f',{seg:11,rows:6});b.loft([{y:p.R[7][0]+.27,rx:.02,rz:.12,z:zz},{y:p.R[7][0]+.42,rx:.025,rz:.17,z:zz}],'#9a3527',{seg:8});if(o.spear){const h=o.R;b.tube([[h[0],-.02,h[2]],[h[0],2.55,h[2]]],[.022,.02],'#6d4a2e',{seg:5});b.loft([{y:2.5,x:h[0],z:h[2],rx:.045,rz:.015},{y:2.8,x:h[0],z:h[2],rx:.004}],'#b9b4a6',{seg:6})}},ry,o.s||1)}
// city on a curved ledge at the back of a scene. a=0 is straight behind
function skyline(b,R,a0,a1,{hill=.9,seed=21,temple,wall='#b89c6c',lit=0}={}){const r=rng(seed),N=40,n=b.n,H=a=>hill*(.9+.18*Math.sin(a*5+1)),at=(a,q,y,f)=>b.at(Math.sin(a)*q,y,-Math.cos(a)*q,f,-a);
 for(let i=0;i<=N;i++){const a=lerp(a0,a1,i/N),e=sstep(0,.12,Math.min(i,N-i)/N),h=H(a)*e;for(const[q,y,c]of[[R-1.9,-.3,'#8a7a50'],[R-1.5,h*.6,'#97835a'],[R-.95,h,'#a18a5f'],[R-.3,h,'#8f7a54'],[R-.25,-.4,'#6b5238']])b.v(Math.sin(a)*q,y,-Math.cos(a)*q,hex(c))}
 for(let i=0;i<N;i++)for(let k=0;k<4;k++){const c=n+i*5+k;b.i.push(c,c+5,c+6,c,c+6,c+1)}
 const m=Math.round((a1-a0)*(R-.9)/.52),p=(a1-a0)*.07;for(let i=0;i<=m;i++){const a=lerp(a0+p,a1-p,i/m);at(a,R-.9,H(a)-.4,()=>{b.box(0,0,0,.55,.95,.15,wall);if(i%5===2){b.box(0,0,0,.4,1.25,.34,wall);b.box(0,1.25,0,.46,.06,.4,'#cbb081')}})}
 for(let i=0;i<m*2.2;i++){const a=lerp(a0+p*1.3,a1-p*1.3,r());if(temple!=null&&Math.abs(a-temple)<.17)continue;const w=.62+r()*.55;at(a,R-.62+r()*.2,H(a)-.2,()=>{b.box(0,0,0,.32+r()*.16,w,.28,'#c2a878');if(r()<lit)b.box(0,w*.66,.145,.06,.09,.02,'#d98e3a',{glow:.75})})}
 if(temple!=null)at(temple,R-.62,H(temple)-.1,()=>{b.box(0,0,0,2.4,.9,.45,'#cfb685');for(let i=0;i<10;i++)b.cyl(-1.08+i*.24,.9,.16,.035,.3,'#efe4ca',{seg:6});b.box(0,1.2,.05,2.4,.07,.4,'#a9653f');b.box(0,.9,-.1,.8,1.5,.25,'#f2e9d4');b.box(0,2.4,-.1,.86,.07,.3,'#d39a35');b.box(0,1.15,.04,.3,.8,.03,'#d39a35')})}
const grit=(b,R,y,seed,n,skip=()=>0)=>{const r=rng(seed);for(let i=0;i<n;i++){const a=r()*6.283,q=Math.sqrt(r())*(R-.6),x=Math.sin(a)*q,z=Math.cos(a)*q;if(skip(x,z))continue;if(r()>.45)for(let k=0;k<4;k++)b.tube([[x,y(x,z)-.03,z],[x+(r()-.5)*.2,y(x,z)+.12+r()*.12,z+(r()-.5)*.2]],[.025,.004],'#7d8148',{seg:4});else b.ball(x,y(x,z),z,.06+r()*.09,.05+r()*.05,.07+r()*.07,'#9b8b6e',{seg:6,rows:4,rough:.3})}};
const sun=(o={})=>({sun:[-.5,.75,.55],sunC:[1.35,1.15,.85],sky:[.3,.32,.32],gnd:[.17,.13,.09],pt:[0,-99,0],ptC:[0,0,0],fog:hex2('#6c6a4c'),bg:['#a9a477','#4b4c33'],par:[2.5,.4,.004,5],center:[0,1.2,0],radius:11,...o});

const setEntry=()=>{const b=new Build(),fol=new Build(),crowd=new Build(),R=8.8;sceneBase(b,R);const road=(x,z)=>Math.exp(-Math.pow((z-.5-Math.sin(x*.35)*.35)/1.15,4)),gy=(x,z)=>(.075*x+.3*sstep(3,8,x)+(fbm(x*.5+3,z*.5)-.5)*.4*(1-road(x,z)))*clamp((R-Math.hypot(x,z))*.8,0,1)+.12;
 groundDisc(b,R,gy,(x,z)=>V.mix(mixC('#8d8a50','#b09661',fbm(x,z+4)*1.3-.2),hex('#c9ab78'),road(x,z)*.9));skyline(b,R,-1.35,.42,{hill:1.0,temple:-.42});
 // the gate at the end of the road
 b.at(-7.0,gy(-7,.4)-.15,.35,()=>{for(const g of[-1,1]){b.box(g*1.05,0,0,.8,2.7,.9,'#bfa270');b.box(g*1.05,2.7,0,.92,.1,1.02,'#d0b585');for(let i=0;i<3;i++)b.box(g*1.05-.32+i*.32,2.8,.38,.18,.2,.18,'#c8ac7b')}b.box(0,1.95,0,1.5,.65,.7,'#b99b69');b.tube([[-.66,1.6,0],[-.42,1.86,0],[0,1.97,0],[.42,1.86,0],[.66,1.6,0]],[.12,.12,.12,.12,.12],'#cdb181',{seg:6})},Math.PI/2);
 // disciples following
 for(let i=0;i<8;i++){const x=3.3+(i>>1)*.95+(i%2)*.2,z=(i%2?1.0:-.5)+Math.sin(i*2)*.25;person(fol,x,gy(x,z),z,-Math.PI/2+Math.sin(i*3)*.25,man(i+2,{nod:-.05,R:i%3?[-.24,.92,.2]:[-.35,1.75,.15],L:[.24,.95,.2]}))}
 // the crowd, with branches
 const r=rng(6);const C=[];for(let i=0;i<13;i++)C.push([-6+i*.68,-1.35-(i%2)*.75,.1]);for(let i=0;i<4;i++)C.push([-6.1+i*.82,2.65+(i%2)*.5,Math.PI]);C.push([1.9,2.9,Math.PI+.5],[2.9,2.6,Math.PI+.4]);
 C.forEach(([x,z,f],i)=>{const kid=i%5===3,w=i%3===1,s=kid?.64:.95+r()*.1,yy=gy(x,z),face=f+Math.atan2(-.3-x,f>1?-4:4)*(f>1?-.7:.7),up=i%4!==2,o=w?woman(i):man(i+1,kid?{beard:false,mantle:undefined}:{});person(crowd,x,yy,z,face,{...o,kid,s,R:up?[-.3,1.78,.22]:[-.12,1.1,.35],L:i%2?[.34,1.7,.2]:[.2,1.0,.3],nod:-.08});
  if(up)crowd.at(x,yy,z,()=>frond(crowd,kid?[-.43,1.25,.23]:[-.3,1.72,.22],[-.15,1,.35+r()*.3],1.05),face,s)});
 // kneeling to spread cloaks and branches on the road
 person(crowd,-2.6,gy(-2.6,-.55),-.6,.5,man(7,{pose:'kneel',lean:.45,nod:.1,R:[-.18,.3,.7],L:[.2,.3,.7]}));person(crowd,-3.6,gy(-3.6,1.7),1.75,Math.PI-.4,woman(2,{pose:'kneel',lean:.4,R:[-.18,.32,.68],L:[.2,.32,.68]}));
 for(const[x,z,c,a]of[[-2.2,.45,'#8c5a3a',.2],[-3.4,.75,'#58667a',-.3],[-4.6,.3,'#a08a4f',.3],[-1.6,1.1,'#7a4f5a',.8]]){const n=crowd.n,q=Math.cos(a),t=Math.sin(a);for(let i=0;i<=6;i++)for(let k=0;k<=4;k++){const u=(i/6-.5)*1.15,v=(k/4-.5)*.8,X=x+u*q-v*t,Z=z+u*t+v*q;crowd.v(X,gy(X,Z)+.035+.03*Math.sin(i*1.9+k),Z,hex(c),.9+.1*Math.sin(i*2.2))}for(let i=0;i<6;i++)for(let k=0;k<4;k++){const e=n+i*5+k;crowd.i.push(e,e+1,e+6,e,e+6,e+5)}}
 for(let i=0;i<15;i++){const x=-5.6+r()*5,z=-.2+r()*1.4;frond(crowd,[x,gy(x,z)+.09,z],[r()-.5,.12,r()-.5],.8)}
 palm(b,-4.9,gy(-4.9,-3.3),-3.3,4.1,3);palm(b,-1.1,gy(-1.1,-3.7),-3.7,4.6,9);oliveTree(b,4.6,gy(4.6,-3.4)-.05,-3.4,1.25,5);oliveTree(b,7.0,gy(7,-1.3)-.05,-1.5,1.05,12);oliveTree(b,5.9,gy(5.9,3.7)-.05,3.7,.95,31);grit(b,R,gy,4,110,(x,z)=>road(x,z)>.3||z<-4.5);
 return{b,fol,crowd,gy,light:sun({bg:['#b9b896','#5a6350']})}};

SCENES['temple-cleansing']=()=>{const b=new Build(),R=8.4;sceneBase(b,R);const r=rng(5);b.disc(R,6,90,(x,z,q)=>[q>R-.05?-.22:0,hex('#b99e72')]);
 for(let i=-10;i<=10;i++)for(let k=-10;k<=10;k++){const x=i*.8+(k&1)*.4,z=k*.8;if(Math.hypot(Math.abs(x)+.4,Math.abs(z)+.4)<R)b.box(x,-.06,z,.765,.09,.765,(i+k)%4?'#cdb78c':'#b99a6b',{j:.06})}
 // steps, columns and the house itself
 for(let i=0;i<4;i++)b.box(0,i*.17,-5.55-i*.17,6.6-i*.3,.19,2.6-i*.36,'#d9c69c');b.box(0,.65,-6.45,4.5,4.9,1.5,'#efe5cd');b.box(0,5.5,-6.45,4.8,.22,1.8,'#d39a35');for(let i=0;i<13;i++)b.loft([{y:5.7,x:-2.2+i*.367,z:-5.7,rx:.05},{y:6.0,x:-2.2+i*.367,z:-5.7,rx:.004}],'#d39a35',{seg:5});
 b.box(0,.66,-5.69,1.5,3.1,.06,'#d39a35');b.box(0,.7,-5.66,.03,3.0,.05,'#8f621f');for(let i=0;i<8;i++)b.box(i%2?.38:-.38,.85+(i>>1)*.72,-5.65,.55,.56,.05,'#c0852a');for(const x of[-1.75,-1.1,1.1,1.75]){b.cyl(x,.65,-5.55,.17,4.3,'#f4ecd8',{seg:12,taper:.86});b.box(x,4.95,-5.55,.44,.16,.44,'#d39a35');b.box(x,.65,-5.55,.42,.14,.42,'#e3d4ae')}b.box(0,5.1,-5.6,4.6,.36,.5,'#f0e6cf');
 for(const g of[-1,1]){for(let i=0;i<6;i++){const a=.62+i*.2,x=g*Math.sin(a)*(R-.75),z=-Math.cos(a)*(R-.75);b.cyl(x,0,z,.2,3.1,'#eee3ca',{seg:11,taper:.86});b.box(x,3.1,z,.46,.14,.46,'#e0cfa4');b.box(x,0,z,.48,.12,.48,'#e0cfa4')}for(let i=0;i<5;i++){const a=.72+i*.2;b.at(g*Math.sin(a)*(R-.75),3.24,-Math.cos(a)*(R-.75),()=>{b.box(0,0,0,1.62,.3,.5,'#e6d9b9');b.box(0,.3,0,1.66,.12,.72,'#a9653f')},-g*a)}}
 // the Savior and the falling table
 person(b,-.35,.03,.2,.45,{...CHRIST,s:1.14,lean:.08,R:[-.78,1.52,.3],L:[.38,.98,.5],nod:.05});
 const table=(x,y,z,ry,rx,rz)=>b.at(x,y,z,()=>{b.box(0,.7,0,1.5,.08,.8,'#8a5a35');for(const i of[-1,1])for(const k of[-1,1])b.box(i*.62,0,k*.3,.09,.7,.09,'#6e4527')},ry,1,rx,rz);
 table(.62,.42,1.05,.45,.95,0);table(-2.7,.42,1.5,-.6,Math.PI/2+.05,0);table(2.9,.03,-1.5,-.35,0,0);
 const coin=(x,y,z)=>b.at(x,y,z,()=>b.cyl(0,0,0,.055,.018,'#dba63e',{seg:8}),0,1,r()*(y>.1?3:.2),r()*(y>.1?3:.2));for(let i=0;i<75;i++){const a=r()*6.28,q=Math.sqrt(r())*1.25;coin(1.35+Math.cos(a)*q,.045,2.15+Math.sin(a)*q*.8)}for(let i=0;i<22;i++)coin(.9+r()*.9,.2+r()*.75,1.5+r()*.6);for(let i=0;i<34;i++)coin(-2.9+r()*1.6,.045,1.9+r()*1.1);for(let i=0;i<12;i++)coin(2.5+r()*.8,.8,-1.7+r()*.4);
 b.ball(1.9,.12,1.6,.17,.14,.15,'#7a5a38',{seg:8,rows:5,rough:.15});b.cyl(-1.7,.04,2.6,.17,.28,'#a86a42',{seg:10,taper:.7});
 // moneychangers and sellers leaving
 [[2.1,.75,1.9,{lean:.3,R:[-.45,1.2,.35],L:[.3,1.25,.4]}],[2.6,2.4,.9,{pose:'kneel',lean:.4,R:[-.2,.25,.65],L:[.2,.25,.7]}],[3.7,.6,1.5,{lean:.24,R:[-.12,.95,.35],L:[.12,.95,.35]}],[4.7,1.7,1.35,{lean:.2,R:[-.4,1.35,.2],L:[.35,1.2,.3]}],[-3.4,.6,-1.9,{lean:.25,R:[-.3,1.3,.35],L:[.4,1.1,.3]}],[3.35,-2.2,-.4,{R:[-.25,1.35,.3],L:[.3,1.35,.3],nod:-.1}],[-4.7,1.8,-1.4,{lean:.2,R:[-.15,1,.35],L:[.15,1,.35]}]].forEach(([x,z,f,o],i)=>person(b,x,.03,z,f,man(i+3,{veil:i%2?pick(CLOAK,i+1):undefined,...o})));
 // cages opened, doves away
 for(const[x,z,a]of[[-2.0,-1.1,.3],[-2.75,-1.3,-.2],[2.6,-1.5,.2]]){const y=x>0?.8:.03;b.at(x,y,z,()=>{b.box(0,0,0,.62,.05,.46,'#8a5a35');b.box(0,.42,0,.62,.04,.46,'#8a5a35');for(let i=0;i<7;i++)for(const g of[-1,1])b.tube([[-.28+i*.093,.04,g*.21],[-.28+i*.093,.43,g*.21]],[.011,.011],'#b08152',{seg:4})},a)}
 [[-3.7,2.9,-1.6,.4],[-1.7,2.3,-1.5,1],[-2.5,2.9,-1.9,-.4],[-1.1,3.3,-2.3,.7],[-3.1,2.1,-1.0,-1],[1.9,2.7,-1.9,.3],[2.5,3.5,-2.6,-.5],[.3,4.0,-3.0,.2],[-2.3,3.9,-2.9,.9]].forEach(([x,y,z,a],i)=>dove(b,x,y,z,a,1.25,i%2?.75:-.15));dove(b,-2.3,.13,-.55,1,1.1,-.3);
 // those who came to be healed, and the children who sang
 person(b,-2.0,.03,-2.9,.55,man(6,{lean:.1,R:[-.32,.95,.25],L:[.2,1.25,.4],nod:-.1}));b.tube([[-2.14,.03,-2.5],[-2.14,1.3,-2.53]],[.03,.03],'#6d4a2e',{seg:5});person(b,-1.1,.03,-3.0,.25,{...woman(1),R:[-.2,1.05,.3],L:[.2,1.05,.3]});person(b,-.45,.03,-2.75,.05,man(8,{kid:1,s:.62,beard:false,mantle:undefined,R:[-.3,1.8,.15],L:[.3,1.8,.15]}));person(b,.2,.03,-3.0,-.05,woman(3,{kid:1,s:.68,R:[-.3,1.75,.15],L:[.2,1.1,.3]}));person(b,.95,.03,-2.9,-.3,man(9,{pose:'kneel',R:[-.1,.95,.35],L:[.1,.95,.35],nod:-.2}));
 return{parts:[{b}],cam:{t:[0,1.7,-.6],yaw:14,pitch:.2,dist:18},light:sun({sun:[-.6,.7,.6],bg:['#8fa3a0','#3a4a48'],fog:hex2('#5d6b66'),sunC:[1.15,1.0,.76]})}};

const setSupper=()=>{const b=new Build(),basin=new Build(),loaf=new Build(),bag=new Build(),R=7.4;sceneBase(b,R);b.disc(R,4,90,(x,z,q)=>[q>R-.05?-.22:-.03,hex('#6b4a30')]);for(let i=-17;i<=17;i++){const x=i*.42,h=Math.sqrt(Math.max(0,(R-.1)**2-x*x));if(h>.4)b.box(x,-.06,0,.4,.09,h*2,'#8f6640',{j:.1})}
 // three plastered walls with windows onto the night
 const wall=(x,z,w,ry,wins)=>b.at(x,0,z,()=>{const xs=[-w/2,...wins.flatMap(q=>[q-.42,q+.42]),w/2];b.box(0,0,0,w,1.7,.3,'#bfa27a',{j:.03});b.box(0,3.1,0,w,.75,.3,'#bfa27a',{j:.03});for(let i=0;i<xs.length;i+=2)b.box((xs[i]+xs[i+1])/2,1.7,0,xs[i+1]-xs[i],1.4,.3,'#bfa27a',{j:.03});for(const q of wins){b.box(q,1.62,.05,1.0,.1,.45,'#7a5030');b.box(q,3.05,.05,1.0,.1,.38,'#7a5030');b.box(q,1.7,.02,.05,1.4,.06,'#7a5030');b.box(q,2.35,.02,.84,.05,.06,'#7a5030');b.box(q,1.7,-.2,.84,1.4,.02,'#0f2136',{glow:.6,j:0})}b.box(0,3.85,0,w+.1,.14,.45,'#6e4527')},ry);
 wall(0,-4.6,7.2,0,[-2.3,2.3]);wall(-4.95,-2.85,4.1,.79,[0]);wall(4.95,-2.85,4.1,-.79,[0]);for(let i=-3;i<=3;i++)b.box(i*1.1,3.6,-3.75,.2,.22,1.6,'#6e4527');
 b.box(0,.0,-4.4,1.9,3.0,.05,'#7c3b30',{j:0});for(let i=0;i<9;i++)b.tube([[-.88+i*.22,.02,-4.35],[-.88+i*.22,3.0,-4.35]],[.07,.05],'#8a4236',{seg:6});b.tube([[-1.1,3.02,-4.32],[1.1,3.02,-4.32]],[.04,.04],'#c79a4a',{seg:6});
 // low table on three sides
 const T='#93603a';b.box(0,.34,-.75,7.0,.09,1.05,T);for(const g of[-1,1]){b.box(g*2.98,.34,1.1,1.05,.09,2.7,T);for(const[x,z]of[[3.3,-1.1],[2.65,2.2],[3.3,2.2],[1.4,-1.1],[1.4,-.4]])b.box(g*x,.02,z,.13,.33,.13,'#6e4527')}b.box(0,.435,-.75,2.3,.015,1.1,'#e6d9ba',{j:.02});b.box(0,.2,-.19,2.3,.25,.015,'#e0d2b0',{j:.02});
 const plate=(x,z,k)=>{b.loft([{y:.435,x,z,rx:.09},{y:.47,x,z,rx:.17}],'#a86a42',{seg:12});if(k%3===0)b.ball(x,.5,z,.12,.05,.1,'#c99a5c',{seg:9,rows:5});else if(k%3===1)for(let i=0;i<4;i++)b.ball(x+Math.cos(i*1.6)*.07,.49,z+Math.sin(i*1.6)*.07,.03,.03,.03,'#5e6638',{seg:6,rows:4})},cup=(x,z,s=1,c='#a86a42')=>b.loft([{y:.435,rx:.06*s},{y:.435+.03*s,rx:.02*s},{y:.435+.1*s,rx:.022*s},{y:.435+.14*s,rx:.065*s},{y:.435+.25*s,rx:.075*s}].map(q=>({...q,x,z})),c,{seg:11}),lamp=(x,y,z)=>{b.ball(x,y+.035,z,.09,.04,.06,'#a86a42',{seg:9,rows:4});b.ball(x+.09,y+.1,z,.022,.05,.022,'#efa23f',{seg:6,rows:4,glow:.95})};
 [-3,-2.2,-1.4,1.4,2.2,3].forEach((x,i)=>{plate(x,-.98,i);cup(x+.27,-.75)});for(const g of[-1,1])[.3,1.15,2.0].forEach((z,i)=>{plate(g*3.15,z,i+g);cup(g*2.88,z+.25)});lamp(-1.75,.43,-.5);lamp(1.75,.43,-.5);lamp(-2.75,.43,1.6);lamp(2.75,.43,1.6);
 // bread and cup
 b.loft([{y:.44,x:-.05,z:-.62,rx:.14},{y:.475,x:-.05,z:-.62,rx:.25}],'#c9a262',{seg:14});loaf.ball(-.05,.5,-.62,.18,.05,.15,'#cf9f60',{seg:10,rows:5});cup(.42,-.62,1.35,'#d2a04a');
 // the Savior breaking the bread
 b.box(0,0,-1.62,.9,.16,.75,'#7c3b30');
 const seat=(x,z,f,o,q)=>{b.box(x-Math.sin(f)*.0,0,z,.72,.13,.66,pick(['#6a5a3c','#5a4534','#51606a'],Math.round(x*3+z*5+40)));if(q)person(q,x,.12,z,f,{pose:'sit',s:1.1,...o})};
 const w=[[-.95,.35,{beard:false,hair:'#5a3a22',tilt:.2,R:[-.15,.38,.42],L:[.12,.42,.42]}],[-1.85,.3,{R:[-.12,.7,.33],L:[.1,.4,.42]}],[-2.75,.4,{R:[-.2,.36,.45],L:[.2,.36,.45]}],[.95,-.4,{hair:'#8a7c6a',R:[-.1,.62,.3],L:[.16,.62,.3]}],[1.85,-.35,{R:[-.16,.38,.42],L:[.2,.75,.32]}],[2.75,-.4,{R:[-.2,.4,.42],L:[.18,.4,.45],nod:.15}]];
 const calm=new Build(),sad=new Build();w.forEach(([x,t,o],i)=>{const m=man(i*2+1,{turn:t,...o}),q=i===3?0:1;seat(x,-1.72,t*.5,m,q&&calm);if(q)person(sad,x,.12,-1.72,t*.5,{pose:'sit',s:1.1,...m,nod:-.02,turn:i<3?.75:-.75,R:i%2?[-.05,.66,.26]:[-.3,.78,.36],L:i%2?[.2,.5,.4]:[.06,.68,.26]})});for(const g of[-1,1])[.2,1.1,2.0].forEach((z,i)=>seat(g*4.0,z,-g*Math.PI/2,man(i+(g>0?4:9),{turn:g*(.45+i*.2),nod:i===1?.1:0,R:[-.16,.4+(i===1)*.25,.42],L:[.18,.4,.42],veil:i===1&&g<0?'#8a6f4b':undefined,...(g>0&&i===2?{robe:'#4d4a42',mantle:'#6a5a3c',hair:'#2e2119',turn:-.15,nod:.3,R:[-.12,.36,.34],L:[.1,.36,.34]}:{})}),g>0&&i===2?0:calm));for(const g of[-1,1])[.2,1.1,2.0].forEach((z,i)=>{if(g>0&&i===2)return;person(sad,g*4.0,.12,z,-g*Math.PI/2,{pose:'sit',s:1.1,...man(i+(g>0?4:9)),veil:i===1&&g<0?'#8a6f4b':undefined,turn:g*(.5+i*.16),nod:-.02,R:i%2?[-.3,.8,.36]:[-.05,.66,.26],L:i%2?[.06,.68,.26]:[.18,.45,.42]})});
 bag.ball(3.62,.49,2.0,.1,.11,.09,'#7a5a38',{seg:8,rows:5,rough:.12});// Judas's bag
 // basin, towel and pitcher, after the washing of feet
 basin.at(-.55,.03,2.6,()=>{basin.loft([{y:0,rx:.3},{y:.18,rx:.5},{y:.22,rx:.5},{y:.17,rx:.44}],'#a3713f',{seg:20,cap:false});basin.cyl(0,.12,0,.42,.015,'#4f8b92',{seg:18})});b.loft([{y:.03,rx:.14},{y:.2,rx:.23},{y:.42,rx:.19},{y:.55,rx:.09},{y:.66,rx:.12}].map(q=>({...q,x:.62,z:1.72})),'#a86a42',{seg:14});b.tube([[.72,.55,1.72],[.93,.48,1.72],[.83,.25,1.72]],[.03,.03,.03],'#a86a42',{seg:6});basin.box(-1.35,.03,2.5,.55,.09,.36,'#ece0c4');basin.box(-1.33,.12,2.52,.5,.05,.32,'#e2d4b2');
 // hanging lamp
 b.tube([[0,3.6,-3.0],[0,3.55,-1.2],[0,2.75,-1.0]],[.05,.05,.015],'#6e4527',{seg:5});b.ball(0,2.7,-1.0,.22,.07,.22,'#b98a3c',{seg:12,rows:5});for(let i=0;i<4;i++)b.ball(Math.cos(i*1.57)*.2,2.8,-1+Math.sin(i*1.57)*.2,.025,.06,.025,'#efa23f',{seg:6,rows:4,glow:.95});
 return{b,basin,loaf,bag,calm,sad,light:sun({sun:[.25,.8,.65],sunC:[.62,.46,.3],sky:[.13,.12,.13],gnd:[.1,.07,.05],pt:[0,2.3,-.2],ptC:[2.3,1.6,.85],par:[2.5,.15,.006,6.5],bg:['#3d3a35','#14161a'],fog:hex2('#1b1a1a'),radius:9.5})}};

function cross(b,x,y,z,ry,o){b.at(x,y,z,()=>{b.box(0,-.3,-.12,.2,4.5,.16,'#5f4128');b.box(0,3.0,-.1,2.05,.2,.17,'#694a2e');if(o.title){b.box(0,3.62,-.02,.66,.24,.04,'#cdb181');for(let i=0;i<3;i++)b.box(0,3.67+i*.06,.004,.5-i*.07,.018,.005,'#4a3323')}b.box(0,1.1,.02,.3,.09,.2,'#5f4128');person(b,0,1.16,.03,0,{bare:1,s:1.2,beard:true,R:[-.68,1.58,-.03],L:[.68,1.58,-.03],...o})},ry)}
const setCalvary=()=>{const b=new Build(),near=new Build(),lots=new Build(),R=8.6;sceneBase(b,R);const gy=(x,z)=>(1.25*Math.exp(-(x*x)/14-((z+1.4)**2)/6.5)+(fbm(x*.7+2,z*.7)-.5)*.45)*clamp((R-Math.hypot(x,z))*.7,0,1);
 groundDisc(b,R,gy,(x,z)=>mixC('#7d7350','#a18c68',fbm(x*1.1,z*1.1)*1.5-.25+gy(x,z)*.25));skyline(b,R,.12,1.35,{hill:.8,temple:.72,wall:'#8f7c5c'});
 for(const[x,z,s,k]of[[-1.2,-.1,.6,2],[1.4,-.2,.7,5],[-3.4,-2.2,.9,7],[3.5,-1.7,.75,9],[-.2,-3,.9,3],[-5.8,-2.6,1.3,11],[-6.4,.8,.7,13]])rock(b,x,gy(x,z)-.12,z,s,s*.55,s*.7,k,'#8c7c63');
 cross(b,-3.1,gy(-3.1,-1.9),-2.0,.38,{hair:'#2e2119',nod:-.05,turn:.6,s:1.12});cross(b,3.1,gy(3.1,-1.9),-2.0,-.38,{hair:'#5a4230',nod:.35,turn:.45,s:1.12});
 // Mary and John, the other women
 person(near,-1.0,gy(-1,.55),.6,Math.PI-.55,{robe:'#5a6f88',veil:'#d8ccb0',beard:false,hair:'#3a281c',nod:-.28,R:[-.08,1.12,.28],L:[.08,1.12,.28]});person(near,-1.55,gy(-1.55,.8),.75,Math.PI-.85,{robe:'#7a4a38',mantle:'#8a7c4f',beard:false,hair:'#5a3a22',nod:-.15,R:[-.24,.95,.2],L:[-.02,1.2,.42]});
 person(near,.45,gy(.45,-.4),-.35,Math.PI+.3,{robe:'#8a4a3a',veil:'#b98a5a',beard:false,hair:'#5a2f1c',pose:'kneel',lean:.25,nod:-.2,R:[-.12,.8,.42],L:[.12,.8,.42]});person(near,-2.35,gy(-2.35,1.0),1.05,Math.PI-1.0,woman(3,{nod:.3,R:[-.05,1.35,.22],L:[.06,1.35,.22]}));person(near,-2.75,gy(-2.75,1.7),1.7,Math.PI-1.0,woman(4,{nod:-.1,R:[-.1,1.05,.3],L:[.12,1.0,.3]}));
 // the centurion, and soldiers casting lots
 [[3.9,2.0,Math.PI+.6],[4.9,2.6,-1.4],[3.7,3.3,.7],[2.9,2.5,1.5]].forEach(([x,z,f],i)=>{if(i<3)soldier(lots,x,gy(x,z),z,f,{pose:'kneel',lean:.15,nod:.35,R:[-.2,.55,.42],L:[.2,.6,.38]});else soldier(lots,x,gy(x,z),z,f,{lean:.1,nod:.3,R:[-.2,.95,.25],L:[.2,.95,.25]})});
 {const x=4.0,z=2.6,y=gy(x,z);lots.loft([{y:y+.0,x,z,rx:.42,rz:.34},{y:y+.07,x,z,rx:.36,rz:.28},{y:y+.12,x,z,rx:.18,rz:.14}],'#a49170',{seg:12,fold:.09,nf:6});for(const[u,v]of[[-.3,.25],[-.18,.34],[-.36,.4]])lots.box(x+u,y+.04,z+v,.055,.055,.055,'#e6dcc2')}
 person(b,6.3,gy(6.3,.9),.9,-1.9,man(3,{veil:'#5a4534',nod:-.1}));person(b,6.9,gy(6.9,1.6),1.6,-1.9,man(5,{nod:-.1}));grit(b,R,gy,8,90,(x,z)=>z<-4||Math.hypot(x-4,z-2.6)<1.1);
 const k=new Build();k.r=rng(4);const cl=(x,y,z,s,c)=>{0;for(let i=0;i<10;i++){const u=i/9*2-1;k.ball(x+u*2.2*s,y+(.45-Math.abs(u)*.4)*s*(.5+k.r()*.8),z+(k.r()-.5)*.5*s,.75*s*(1-.35*Math.abs(u)),.42*s,.5*s,c,{seg:11,rows:7,rough:.1})}k.ball(x,y-.05*s,z,2.6*s,.2*s,.5*s,c,{seg:14,rows:5,rough:.08})};
 cl(-4.6,6.3,-5.6,1.2,'#4b474a');cl(4.4,6.7,-5.4,1.25,'#433f44');cl(1.55,7.6,-6.4,1.2,'#524d4e');cl(-7.0,5.0,-3.0,.75,'#4f4a4b');cl(7.0,5.4,-3.2,.8,'#4a464a');
 return{parts:[{b}],near,lots,k,gy,light:sun({sun:[-.7,.62,.62],sunC:[.95,.74,.52],sky:[.17,.17,.21],gnd:[.09,.075,.07],pt:[0,4.2,1.4],ptC:[.95,.8,.55],par:[2.5,.42,.008,4.8],bg:['#6e5548','#1c1a20'],fog:hex2('#2c2526'),center:[0,1.8,0]})}};

// the garden tomb, open or being closed. Door faces +z at x=DX
const DX=.6,DZ=-3.0;
function garden(b,R,{leaf,seed=3,flowers=0,rock:rc='#a48d6b',grass=['#7c8049','#9a8558']}){sceneBase(b,R);const cliff=(x,z)=>{const e=DZ-.25+Math.abs(x-DX)*.02+(noise(x*.8+3,2)-.5)*1.1*sstep(1.9,3,Math.abs(x-DX)),t=sstep(e,e-.75,z),cut=Math.abs(x-DX)<1.72&&z>-5.75?0:1;return t*cut*(3.5+.9*noise(x*.6,z*.7+9)-.06*x*x)};
 const g0=(x,z)=>((fbm(x*.5+5,z*.5)-.5)*.45*sstep(.8,2.4,Math.hypot(x-DX,z+1.8)))*clamp((R-Math.hypot(x,z))*.8,0,1),gy=(x,z)=>g0(x,z)+cliff(x,z)*clamp((R-Math.hypot(x,z))*3,0,1);
 b.disc(R,70,170,(x,z,r)=>{const c=cliff(x,z),p=Math.exp(-Math.pow((x-DX-Math.sin(z*.8)*.5)/.8,4))*(z>-3?1:0);return[r>R-.04?-.22:gy(x,z),c>.25?V.mul(mixC(rc,'#7f8450',sstep(2.9,3.6,c)*.8),.86+.28*noise(x*1.2,c*2.6)):V.mix(mixC(grass[0],grass[1],fbm(x*1.2,z*1.2+3)*1.4-.3),hex('#bda275'),p*.85)]});
 // hewn front and chamber
 const F='#c0a67e';b.box(DX-1.17,-.1,DZ,1.25,2.75,.5,F,{j:.02});b.box(DX+1.17,-.1,DZ,1.25,2.75,.5,F,{j:.02});b.box(DX,1.75,DZ,1.1,.9,.5,F,{j:.02});b.box(DX,1.72,DZ+.2,1.5,.17,.24,'#ccb48c');for(const g of[-1,1])b.box(DX+g*.62,0,DZ+.2,.16,1.74,.2,'#ccb48c');
 b.box(DX,-.04,DZ-1.45,2.5,.06,2.5,'#9c8360');b.box(DX,2.2,DZ-1.45,2.7,.2,2.6,'#8d7657');b.box(DX,0,DZ-2.6,2.6,2.3,.15,'#a78e6a');for(const g of[-1,1])b.box(DX+g*1.3,0,DZ-1.4,.15,2.3,2.5,'#a78e6a');b.box(DX+.05,0,DZ-2.05,2.2,.62,.8,'#b89d76');
 for(const[x,z,s,k]of[[DX-1.1,-3.8,1.0,3],[DX+.3,-3.9,1.15,5],[DX+1.3,-4.1,1.0,8],[DX,-5.0,1.3,12]])rock(b,x,2.75,z,s,.62,.8,k,rc);for(const[x,z,s,k]of[[-2.0,-2.9,.55,4],[3.0,-2.8,.6,6],[4.1,-2.3,.45,9]])rock(b,x,.1,z,s,s*.7,s*.7,k,rc);
 b.box(DX+.75,-.03,DZ+.62,4.0,.07,.18,'#a88e68');b.box(DX+.75,-.03,DZ+.3,4.0,.05,.1,'#a88e68');
 const T=[[-5.3,-1.0,1.25,5],[5.4,-.6,1.2,12],[-4.7,3.4,.95,31],[5.6,3.0,.9,8]];for(const[x,z,s,k]of T)oliveTree(b,x,gy(x,z)-.05,z,s,k,{leaf});
 const r=rng(seed);for(let i=0;i<22;i++){const a=r()*6.283,q=4.6+r()*2.8,x=Math.sin(a)*q,z=Math.cos(a)*q;if(z<-2)continue;bush(b,x,gy(x,z)-.03,z,.45+r()*.3,leaf||'#6c7848')}
 for(let i=0;i<flowers;i++){const a=r()*6.283,q=1.8+r()*5.2,x=Math.sin(a)*q,z=Math.cos(a)*q;if(z<-2.3||Math.abs(x-DX)<.85||Math.hypot(x+1,z-.6)<1)continue;const y=gy(x,z),h=.22+r()*.25,c=pick(['#b8432f','#efe6d2','#c9862f','#8a5a86'],i);b.tube([[x,y-.02,z],[x+.03,y+h,z]],[.013,.01],'#6d7c45',{seg:4});b.loft([{y:y+h-.02,x:x+.03,z,rx:.02},{y:y+h+.07,x:x+.03,z,rx:.075}],c,{seg:7,fold:.25,nf:3});b.tube([[x,y,z],[x+.1,y+.12,z+.05]],[.02,.004],'#6d7c45',{seg:4})}
 grit(b,R,gy,seed+4,110,(x,z)=>z<-2.4);return gy}
const rollStone=(b,x)=>b.at(x,.88,DZ+.47,()=>{b.cyl(0,-.13,0,.9,.26,'#b59b74',{seg:26});b.cyl(0,.125,0,.3,.03,'#a0865f',{seg:16})},0,1,Math.PI/2);

const setBurial=()=>{const b=new Build(),R=8.2,gy=garden(b,R,{leaf:'#5f6c48'});
 // spices of Nicodemus
 for(const[x,z,s]of[[1.9,-.7,1],[2.25,-.45,.8]])b.loft([{y:0,rx:.13},{y:.2,rx:.21},{y:.42,rx:.17},{y:.52,rx:.08},{y:.6,rx:.1}].map(q=>({...q,y:gy(x,z)+q.y*s,rx:q.rx*s,x,z})),'#a86a42',{seg:12});b.box(1.55,gy(1.55,-.2),-.2,.5,.1,.35,'#e6dabd');
 // Mary Magdalene and the other Mary, sitting over against the sepulchre
 person(b,-2.5,gy(-2.5,1.3),1.3,2.45,{pose:'sit',robe:'#8a4a3a',veil:'#b98a5a',beard:false,hair:'#5a2f1c',knees:1,nod:.25,R:[-.1,.5,.42],L:[.12,.5,.42]});person(b,-3.25,gy(-3.25,.7),.65,2.2,{pose:'sit',robe:'#6a7280',veil:'#c9b893',beard:false,knees:1,nod:.4,tilt:-.2,R:[-.06,.72,.24],L:[.08,.72,.24]});
 return{b,gy,light:sun({sun:[-.82,.4,.5],sunC:[1.15,.72,.42],sky:[.2,.2,.27],gnd:[.12,.09,.08],pt:[DX,1.5,-3.6],ptC:[.9,.6,.3],par:[2.5,.42,.006,2.6],bg:['#b0765a','#3a2c38'],fog:hex2('#5a4040')})}};

const setTomb=()=>{const b=new Build(),R=8.2,gy=garden(b,R,{leaf:'#7d8a50',flowers:230,seed:9,grass:['#7f8a48','#a0935a']});rollStone(b,DX+2.15);
 // linen left on the bench, the napkin folded by itself
 b.loft([{y:.62,rx:.62,rz:.24},{y:.7,rx:.5,rz:.18},{y:.74,rx:.2,rz:.08}].map(q=>({...q,x:DX-.25,z:DZ-2.0})),'#f0e8d4',{seg:16,fold:.12,nf:7});b.box(DX+.72,.62,DZ-1.95,.28,.09,.24,'#f0e8d4');b.tube([[DX-.5,.68,DZ-1.7],[DX-.45,.35,DZ-1.6],[DX-.4,.1,DZ-1.5]],[.12,.09,.11],'#e8dec6',{seg:7});
 // the risen Lord and Mary
 // the crosses, small and far off
 b.at(-5.2,2.75,-4.6,()=>{rock(b,0,-.5,0,1.5,.75,.8,4,'#8f7c5f');[[-.55,.9],[0,1.2],[.55,.9]].forEach(([x,h])=>{b.box(x,-.1,0,.07,h+.1,.07,'#5f4128');b.box(x,h*.72,0,h*.52,.07,.07,'#5f4128')})});b.tube([[-5.2,-.3,-4.9],[-5.2,2.4,-4.7]],[1.0,.9],'#8f7c5f',{seg:9,knot:.25});
 for(let i=0;i<3;i++)dove(b,[1.9,3.2,-2.4][i],[3.55,3.9,4.1][i],[-3.2,-2.4,-2.2][i],i*1.3,1,i?.7:-.2);
 const m=new Build();for(let i=0;i<17;i++){const a=-1.45+i*.18;m.tube([[Math.sin(a)*1.5,Math.cos(a)*1.5,0],[Math.sin(a)*(2.3+(i%2)*.7),Math.cos(a)*(2.3+(i%2)*.7),0]],[.07,.012],'#d6a548',{seg:5,glow:.6})}m.ball(0,0,0,1.15,1.15,.2,'#efc566',{seg:28,rows:14,glow:.8,j:0});
 return{gy,sunrise:m,parts:[{b}],cam:{t:[-.2,1.25,-.8],yaw:-10,pitch:.18,dist:16},light:sun({sun:[.62,.55,.68],sunC:[1.5,1.12,.7],sky:[.32,.33,.36],gnd:[.2,.15,.1],pt:[DX,1.5,-4.1],ptC:[3.2,2.4,1.2],par:[2.5,.38,.004,3.0],bg:['#ecc58e','#6f8a8c'],fog:hex2('#c9a97c')})}};
