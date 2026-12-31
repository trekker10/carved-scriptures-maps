// More still-frame scenes. Recurring people keep one outfit.
const ALMA={robe:'#4f7f78',mantle:'#d8c49a',band:'#c9a24a',collar:'#c9a24a',hair:'#33241a',beard:false,skin:'#a9784f'},NEPHI3={robe:'#476488',mantle:'#c09a4e',band:'#efe3c4',collar:JADE,hair:'#3a281c',skin:'#b98a62'};
const spearAt=(b,x,y,z,h=2.5)=>{b.tube([[x,y,z],[x,y+h,z]],[.024,.02],'#6d4a2e',{seg:5});b.loft([{y:y+h-.04,x,z,rx:.05,rz:.018},{y:y+h+.28,x,z,rx:.004}],'#d8d0ba',{seg:5})};
const brazier=(b,x,y,z,s=1)=>{b.cyl(x,y,z,.2*s,.62*s,'#cdb888',{seg:9,taper:.7});b.loft([{y:y+.6*s,x,z,rx:.14*s},{y:y+.8*s,x,z,rx:.29*s},{y:y+.8*s,x,z,rx:.22*s}],'#a4472f',{seg:12});for(let i=0;i<6;i++){const a=i*1.05;b.loft([{y:y+.76*s,x:x+Math.cos(a)*.1*s,z:z+Math.sin(a)*.1*s,rx:.05*s},{y:y+.88*s,x:x+Math.cos(a)*.1*s,z:z+Math.sin(a)*.1*s,rx:.075*s},{y:y+(1.15+(i%3)*.09)*s,x:x+Math.cos(a)*.04*s,z:z+Math.sin(a)*.04*s,rx:.005}],i%2?'#efa23f':'#ffca66',{seg:6,glow:.9})}};

/* ---- Abinadi before King Noah ---- */
const noahsCourt=()=>{const b=new Build(),R=8.4;sceneBase(b,R);b.disc(R,8,72,(x,z,r)=>[r>R-.05?-.22:-.03,hex('#8d6f4b')]);
 for(let i=-11;i<=11;i++)for(let k=-11;k<=11;k++){const x=i*.78,z=k*.78;if(Math.hypot(Math.abs(x)+.39,Math.abs(z)+.39)<R)b.box(x,-.05,z,.75,.08,.75,(i+k)%2?'#c9b183':'#b3966a',{j:.07})}
 // painted back wall in three leaves, following the round base
 for(const[x,z,w,ry]of[[0,-6.35,7.0,0],[-5.35,-4.35,4.7,.86],[5.35,-4.35,4.7,-.86]])b.at(x,0,z,()=>{b.box(0,0,0,w,4.3,.32,'#dcc99b',{j:.02});b.box(0,0,.03,w,.9,.32,'#8c3f32',{j:.03});b.box(0,.9,.04,w,.12,.32,'#e2c98a');b.box(0,3.35,.04,w,.55,.32,'#3f6670');fret(b,0,3.47,.215,w*.94,.09,'#e2c98a');b.box(0,4.25,0,w+.2,.2,.5,'#7a5030');for(let i=0;i<Math.round(w/1.15);i++){const q=(i+.5)*w/Math.round(w/1.15)-w/2;b.box(q,1.35,.19,.62,1.5,.03,i%2?'#c98f5a':'#b9694a');b.box(q,1.6,.21,.3,.95,.03,'#efe3c4');b.box(q,1.9,.225,.14,.35,.03,'#4f8673')}},ry);
 // carved posts of fine wood with gold bands
 for(const[x,z]of[[-3.35,-5.7],[3.35,-5.7],[-6.9,-2.0],[6.9,-2.0]]){b.box(x,-.03,z,.75,.3,.75,'#cdb888');b.box(x,.27,z,.42,4.0,.42,'#7a4d2c',{taper:.9});for(const y of[.6,1.9,3.2,4.0])b.box(x,y,z,.5,.14,.5,'#d39a35');b.box(x,4.25,z,.8,.22,.8,'#7a4d2c')}
 // the throne of King Noah
 b.at(-3.3,0,-2.35,()=>{b.box(0,-.03,.1,3.1,.28,2.7,'#cdb888');b.box(0,.25,0,2.5,.26,2.1,'#a4472f');b.box(0,.51,-.1,1.9,.24,1.6,'#e6d8b2');b.box(0,.75,-.25,1.15,.42,.95,'#7a4d2c');b.box(0,1.17,-.25,1.2,.09,1.0,'#d39a35');b.box(0,.75,-.78,1.35,2.35,.16,'#7a4d2c',{taper:.86});b.box(0,1.35,-.69,.9,1.2,.05,'#a4472f');for(let i=0;i<7;i++){const a=(i-3)*.36;b.tube([[Math.sin(a)*.3,2.95,-.78],[Math.sin(a)*.8,2.95+Math.cos(a)*.75,-.8]],[.07,.02],i%2?'#d39a35':'#4f8673',{seg:5})}for(const g of[-1,1]){b.box(g*.62,1.2,-.2,.16,.42,.95,'#d39a35');b.ball(g*.62,1.68,.28,.12,.12,.12,'#d39a35',{seg:8,rows:6})}
  b.tube([[-.46,1.25,.55],[-.46,2.6,.5]],[.03,.03],'#7a4d2c',{seg:5})},.92);
 // the priests in their high seats, behind a breastwork trimmed with gold
 b.at(2.65,0,-3.55,()=>{b.box(0,-.03,-.35,5.0,.75,1.7,'#b99a68');b.box(0,.72,.42,5.0,.62,.16,'#7a4d2c');b.box(0,1.34,.42,5.1,.09,.24,'#d39a35');for(let i=0;i<8;i++)b.box(-2.17+i*.62,.84,.51,.34,.34,.03,i%2?'#d39a35':'#4f8673');b.box(0,.72,-.75,4.9,.36,.6,'#7a4d2c');b.box(0,1.08,-1.08,4.9,1.25,.12,'#7a4d2c');b.box(0,2.3,-1.08,5.0,.1,.18,'#d39a35');
  [0,1,2,3,4,5].forEach(i=>nephite(b,-2.0+i*.78,.74,-.62,-.32+((i*7)%5-2)*.07,{robe:['#a4472f','#7c5564','#8c4a34','#6a4a5a','#a4472f','#7c5564'][i],mantle:['#d39a35','#c9a45a'][i%2],band:'#d39a35',collar:'#d39a35',hair:pick(['#2e2119','#4a3a2c','#8a7c6a'],i),beard:i%3!==1,skin:SKINS[i%6],pose:'sit',feathers:2,s:1.05,nod:[.05,-.1,0,.1,-.05,.05][i],turn:i===2?.5:i===3?-.5:-.15,R:i%2?[-.1,.68,.55]:[-.16,.5,.44],L:[.16,.5,.44]}))},-.3);
 brazier(b,-.75,.02,-4.4,1.15);brazier(b,-6.0,.02,.6,1);brazier(b,5.9,.02,.7,1);
 const M=(x,z,ry,c,t)=>b.at(x,.035,z,()=>{b.box(0,0,0,1.5,.03,3.6,c);for(const g of[-1,1])b.box(0,.012,g*1.68,1.5,.03,.16,t)},ry);M(-1.25,-.55,1.15,'#a4472f','#e2c98a');jar(b,-5.0,.03,-3.0,1.1,'#d39a35');jar(b,-5.55,.03,-2.5,.8,'#a86a42');basket(b,-4.6,.03,2.2,1.1);b.ball(-4.0,.13,2.45,.14,.12,.14,'#c98a3a',{seg:8,rows:5});
 return{b,light:sun({sun:[.5,.72,.68],sunC:[.78,.58,.38],sky:[.19,.17,.17],gnd:[.13,.09,.06],pt:[.4,2.5,2.0],ptC:[2.5,1.85,1.05],par:[2.5,.2,.004,6.4],bg:['#5c4330','#1b120d'],fog:hex2('#2c1f16'),center:[0,1.6,0],radius:10.5})}};

/* ---- the Waters of Mormon ---- */
const watersOfMormon=()=>{const b=new Build(),R=9.0;sceneBase(b,R);const PX=.3,PZ=.5,pd=(x,z)=>Math.hypot((x-PX)/1.22,z-PZ)+(noise(x*.8+5,z*.8)-.5)*.55;
 const gy=(x,z)=>{const d=pd(x,z),e=clamp((R-Math.hypot(x,z))*.9,0,1);return lerp(-.72,((fbm(x*.5+17,z*.5)-.5)*.5+.22+.75*sstep(-2.8,-6.5,z))*e,sstep(2.5,3.7,d))};
 b.disc(R,60,130,(x,z,r)=>{const d=pd(x,z);return[r>R-.05?-.22:gy(x,z),V.mix(mixC('#5f7a3f','#8a8a50',fbm(x*1.2,z*1.2)*1.5-.35),hex(d<3.05?'#7d7452':'#c4ab78'),(1-sstep(3.1,4.0,d+(noise(x*2,z*2)-.5)*.5))*.85)]});
 const w=new Build();w.disc(4.55,34,90,(x,z)=>{const q=Math.hypot(x+PX*0,z);const rp=Math.sin(Math.hypot(x+.35,z+.1)*7)*.02*Math.exp(-q*.35);return[rp,mixC('#3b7480','#8cbcb4',.35+rp*9+(noise(x*1.6,z*2.6)-.5)*.8)]});
 // the fountain of pure water
 b.at(-3.4,gy(-3.4,-3.6),-3.7,()=>{for(const[x,y,z,s,k]of[[0,.3,-.3,.95,3],[.8,.15,-.1,.65,5],[-.85,.2,-.1,.7,8],[.25,.95,-.55,.6,11],[-.4,.75,-.55,.55,13]])rock(b,x,y,z,s,s*.72,s*.75,k,'#978c74')});
 for(let i=0;i<3;i++)w.tube([[-3.75+i*.16,gy(-3.4,-3.6)+1.0,-3.75],[-3.35+i*.14,gy(-3.4,-3.6)+.75,-3.15],[-2.95+i*.12,.1,-2.55],[-2.7+i*.1,-.02,-2.2]].map(p=>[p[0]-PX,p[1],p[2]-PZ]),[.07,.1,.11,.13],'#b9dcd4',{seg:6});
 const r=rng(52),put=[];
 // the thicket of small trees
 for(const[x,z,s,k]of[[-6.7,-2.6,1.0,4],[6.6,-2.6,1.05,7],[3.0,-6.7,1.15,13],[-1.0,-7.3,1.1,19],[7.6,1.4,.8,23],[-7.7,1.0,.75,29]])broadTree(b,x,gy(x,z)-.06,z,s,k,pick(['#54733f','#5c7a45','#647f42'],k));palm(b,5.0,gy(5,-5.3),-5.5,4.4,5);palm(b,-4.4,gy(-4.4,-6.2),-6.3,4.7,9);
 for(let i=0;i<44;i++){const a=1.75+r()*2.8,q=R-.6-r()*1.5,x=Math.sin(a)*q,z=Math.cos(a)*q;if(put.some(p=>Math.hypot(p[0]-x,p[1]-z)<.7))continue;bush(b,x,gy(x,z)-.06,z,.55+r()*.5,pick(['#54693a','#647a42','#4c6038','#73864a'],i))}
 for(let i=0;i<60;i++){const a=r()*6.283,x=PX+Math.sin(a)*3.75*1.2,z=PZ+Math.cos(a)*3.7,c=i%6===0;if(pd(x,z)<2.95||(z>2.6&&i%3))continue;for(let k=0;k<4;k++)b.tube([[x,gy(x,z)-.06,z],[x+(r()-.5)*.2,gy(x,z)+.45+r()*.3,z+(r()-.5)*.2]],[.024,.006],'#6d8045',{seg:4});if(c)b.ball(x,gy(x,z)+.62,z,.07,.06,.07,pick(['#e8dcc0','#c9693f','#d9b24a'],i),{seg:6,rows:4})}
 grit(b,R,gy,9,80,(x,z)=>pd(x,z)<4);
 return{b,w,gy,pd,PX,PZ,light:sun({sun:[-.62,.62,.5],sunC:[1.42,1.08,.66],sky:[.31,.35,.36],gnd:[.16,.14,.1],par:[2.5,.34,.005,3],bg:['#f0d09a','#6f8f7c'],fog:hex2('#a9ab86'),center:[0,1.2,0],radius:11})}};

/* ---- Samuel the Lamanite on the wall ---- */
const samuelsWall=()=>{const b=new Build(),R=9.0;sceneBase(b,R);const H=3.35,wz=x=>-3.1+x*x*.028,gy=(x,z)=>(fbm(x*.6+3,z*.6)-.5)*.16*clamp((R-Math.hypot(x,z))*.8,0,1);
 groundDisc(b,R,gy,(x,z)=>V.mix(mixC('#c9b07c','#a98c5c',fbm(x*1.2,z*1.2)*1.4-.3),hex('#6f8048'),z<wz(x)-.6?.8:clamp((Math.hypot(x,z)-7.2)*.5,0,.6)));
 // the city wall
 const n=15;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*1.1;if(Math.hypot(x,wz(x))>R-.45)continue;const z=wz(x),a=-Math.atan(x*.056),gate=i===11;b.at(x,-.06,z,()=>{if(gate){b.box(0,2.2,0,1.14,H-2.14,1.25,'#d8c698',{j:.03});b.box(0,2.05,.03,1.14,.2,1.3,'#7a5030');b.box(0,0,-.2,1.1,2.1,.16,'#5f3f28');for(let k=0;k<5;k++)b.box(-.42+k*.21,.02,-.1,.17,2.0,.08,'#7a5030')}else{b.box(0,0,0,1.14,H+.06,1.25,i%2?'#d8c698':'#dfcfa2',{taper:.95,j:.03});b.box(0,0,.02,1.14,.75,1.3,'#a4472f',{j:.04})}
   b.box(0,2.55,.02,1.14,.32,1.24,'#4f7f78',{j:.03});b.box(0,2.62,.645,.34,.17,.03,'#e2c98a');b.box(0,H,0,1.16,.12,1.32,'#efe3c4');if(Math.abs(x)>1.3){b.box(0,H+.12,.46,.62,.34,.3,'#dfcfa2');b.box(0,H+.46,.46,.32,.24,.3,'#dfcfa2')}},a)}
 for(const x of[3.74,5.06]){const z=wz(x);b.box(x,-.06,z,.5,H+.9,1.5,'#dfcfa2',{taper:.92});b.box(x,H+.84,z,.6,.16,1.5,'#a4472f')}
 // arrows and stones that miss him
 const aw=new Build(); const r=rng(23),ar=(p,d,rod=1)=>{d=V.norm(d);const e=V.add(p,V.mul(d,.62));aw.tube([p,e],[.014,.014],'#8a6840',{seg:4});aw.tube([e,V.add(e,V.mul(d,.1))],[.032,.003],'#d8d0ba',{seg:4});for(const g of[-1,1])aw.tube([p,V.add(p,[g*.05,.03,.1])],[.018,.004],'#efe3c4',{seg:4});};
 ar([-1.7,3.6,-.6],[.1,.5,-1]);ar([1.55,4.2,-1.0],[.35,.42,-1]);ar([.95,3.1,.1],[.3,.62,-1]);ar([-1.05,5.1,-1.6],[-.35,.1,-1]);ar([2.3,4.9,-1.9],[.5,-.05,-1]);for(const[x,y]of[[-1.3,2.2],[-.6,1.5],[.7,2.35],[1.35,1.75],[-2.2,2.9],[.2,2.95]])ar([x,y+.1,wz(x)+1.12],[0,.12,-1],0);
 for(const[x,y,z]of[[-.8,3.9,-1.2],[1.25,3.4,-.7]]){aw.ball(x,y,z,.1,.09,.1,'#9b8b6e',{seg:7,rows:5,rough:.25});}for(let i=0;i<22;i++){const x=(r()-.5)*5,z=wz(x)+.85+r()*.9;aw.ball(x,.03,z,.07+r()*.06,.06,.08,'#9b8b6e',{seg:6,rows:4,rough:.3})}
 // houses by the wall, and the country he came from beyond it
 for(const[x,z,s,a]of[[-6.9,-.6,1.6,.9],[-7.3,1.6,1.4,1.4],[7.2,2.2,1.5,-1.3]])hut(b,x,.1,z,s,a);for(const[x,z,s,k]of[[-4.6,-6.4,1.15,5],[4.7,-6.2,1.1,12],[-1.7,-7.7,1.0,3],[1.9,-7.5,1.05,17]])broadTree(b,x,-.08,z,s,k,'#54733f');palm(b,0,-.05,-7.0,5.3,6);palm(b,-6.6,-.05,-4.9,4.8,8);palm(b,6.7,-.05,-4.6,4.5,10);
 jar(b,-6.0,.05,.6,.9);jar(b,-6.3,.05,1.0,.65,'#8c4a34');basket(b,6.5,.05,3.4,1);grit(b,R,gy,8,70,(x,z)=>z<wz(x)+.8||Math.hypot(x,z-2)<4.5);
 return{b,aw,gy,wz,H,light:sun({sun:[-.55,.62,.6],sunC:[1.45,.98,.6],sky:[.29,.28,.33],gnd:[.17,.12,.09],par:[2.5,.34,.004,3],bg:['#ecae72','#5f5a70'],fog:hex2('#a08068'),center:[0,1.8,0],radius:11.2})}};

/* ---- Christ at the temple in Bountiful; carried over from the New Testament map and dressed for this one ---- */
const bountifulTemple=()=>{const b=new Build(),R=9.2;sceneBase(b,R);const gy=(x,z)=>(fbm(x*.5+21,z*.5)-.5)*.4*sstep(.8,3,Math.hypot(x,z))*clamp((R-Math.hypot(x,z))*.8,0,1);
 groundDisc(b,R,gy,(x,z)=>V.mix(mixC('#6f8048','#a18f5c',fbm(x*1.1,z*1.1+8)*1.4-.35),hex('#d2bd8c'),Math.exp(-(x*x+z*z)/3.2)*.8));b.at(.55,-.06,-5.75,()=>greatTemple(b),0,.96);
 // the Savior, newly come down, showing the marks in His hands
 const y0=gy(0,0);b.cyl(0,y0-.05,0,.95,.14,'#dccba2',{seg:22,taper:.93});
 // the land still shows the great destruction
 for(const[x,z,s,k]of[[-7.3,3.2,.7,3],[-6.6,4.5,.4,5],[7.2,3.6,.6,8],[6.6,-3.4,.6,11],[-5.4,-4.9,.55,13]])rock(b,x,gy(x,z)-.08,z,s,s*.6,s*.8,k,'#9a8c70');b.at(-7.2,gy(-7.2,1)+.22,.6,()=>{b.tube([[-.4,0,-1.4],[0,.05,0],[.2,.12,1.4]],[.24,.2,.13],'#7d6549',{seg:9,knot:.2});for(let i=0;i<6;i++)b.tube([[-.4,0,-1.4],[-.4+Math.cos(i)*.45,Math.sin(i)*.4,-1.75]],[.09,.015],'#6b5238',{seg:5})},.2);
 broadTree(b,-6.2,gy(-6.2,-4.2)-.05,-4.1,1.25,5,'#54733f');broadTree(b,7.0,gy(7,-3.2)-.05,-3.3,1.15,12);broadTree(b,-7.9,gy(-7.9,-1.3)-.05,-1.4,.9,8,'#647f42');palm(b,-4.6,gy(-4.6,-6.1),-6.3,4.9,3);palm(b,5.3,gy(5.3,-6),-6.0,4.9,7);palm(b,8.0,gy(8,.8),.6,3.5,14);
 grit(b,R,gy,6,110,(x,z)=>Math.hypot(x,z)<1.5||z<-3);
 // the heavens opened: gilt rays coming down through a ring of cloud
 const k=new Build();k.r=rng(9);const ry=new Build();const top=7.6,cz=-.9;for(let i=0;i<13;i++){const a=i/13*6.283,q=2.0+k.r()*.35;for(let j=0;j<3;j++)k.ball(Math.sin(a)*(q+j*.45),top+(k.r()-.4)*.5,cz+Math.cos(a)*(q*.62+j*.3),.68+k.r()*.25,.4+k.r()*.12,.5+k.r()*.15,'#e9dfc8',{seg:10,rows:6,rough:.1})}
 for(let i=0;i<20;i++){const a=i/20*6.283,q=1.25,e=.62+(i%2)*.55,yb=i%2?4.6:3.4;ry.tube([[Math.sin(a)*q,top+.15,cz+Math.cos(a)*q*.62],[Math.sin(a)*e,yb,-.35+Math.cos(a)*e*.55]],[.035,.01],'#dcae52',{seg:5,glow:.55})}k.ball(0,top+.25,cz,1.05,.09,.66,'#f6e2a6',{seg:20,rows:6,glow:.9,j:0});
 return{b,k,ry,gy,y0,light:sun({sun:[.42,.85,.5],sunC:[1.2,1.02,.74],sky:[.29,.32,.35],gnd:[.17,.14,.1],pt:[0,3.6,1.1],ptC:[2.0,1.65,1.0],par:[2.5,.36,.004,4.6],bg:['#c3cfc0','#4d6a6c'],fog:hex2('#7f928a'),center:[0,1.8,0],radius:11.8})}};
