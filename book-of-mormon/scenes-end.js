// The last starred scenes: the angel and Alma, the buried weapons, the great destruction, Moroni alone.

/* ---- the angel appears to Alma the Younger ---- */
const angelRoad=()=>{const b=new Build(),R=9.0;sceneBase(b,R);const AX=-.6,AZ=-2.2,CR=[[-6.5,-1.2],[-3.6,.3],[-1.2,-.5],[1.4,.9],[3.3,.2],[6.2,2.1]],CR2=[[-1.2,-.5],[-.2,2.2],[-1.0,4.6],[.2,7.2]],cd=(x,z)=>Math.min(segDist(CR,x,z),segDist(CR2,x,z));
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1);return((fbm(x*.45+3,z*.45)-.5)*.6+.2+.9*sstep(-4.5,-8,z))*e-(1-sstep(.05,.3,cd(x,z)+(noise(x*3,z*3)-.5)*.12))*.45*e};
 b.disc(R,86,190,(x,z,r)=>{const c=cd(x,z)+(noise(x*3,z*3)-.5)*.12,p=Math.exp(-(((z-1.6-Math.sin(x*.5)*.6)/.85)**2));let k=mixC('#66783f','#958a58',fbm(x*1.1,z*1.1+2)*1.5-.35);k=V.mix(k,hex('#c4ab78'),p*.8);return[r>R-.05?-.22:gy(x,z),V.mix(k,hex('#33251a'),1-sstep(.1,.32,c))]});
 // the angel comes down in a cloud, with a voice like thunder
 const k=new Build();k.r=rng(6);const ay=2.0;for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt(i/30)*1.75;k.ball(AX+Math.cos(a)*q,ay-.25-(q*q)*.05+(k.r()-.5)*.25,AZ+Math.sin(a)*q*.75,.5+k.r()*.25,.32+k.r()*.12,.45+k.r()*.15,'#d5d2cb',{seg:9,rows:6,rough:.14})}for(const s of[-1,1])for(let i=0;i<7;i++){const u=i/6;k.ball(AX+s*(1.7+Math.sin(u*2.4)*.7),ay+.1+u*2.6,AZ-.75-u*.2,.52,.38,.42,'#bcbabb',{seg:9,rows:6,rough:.16})}
 
 person(k,AX,ay+.12,AZ+.1,.2,{robe:'#fbf6e8',mantle:'#f0e4c2',hair:'#5a4230',long:true,skin:'#b07f58',s:1.34,R:[-.5,1.3,.42],L:[.34,1.72,.2],nod:.18});for(let i=0;i<21;i++){const a=(i-10)*.2,q=.55,l=i%2?1.5:1.0;k.tube([[AX+Math.sin(a)*q,ay+1.8+Math.cos(a)*q,AZ-.35],[AX+Math.sin(a)*(q+l),ay+1.8+Math.cos(a)*(q+l),AZ-.45]],[.028,.006],'#dcae52',{seg:5,glow:.6})}
 // things dropped on the road
 b.at(1.0,gy(1,2.9),3.0,()=>{b.tube([[-.7,.05,0],[.7,.05,.2]],[.03,.026],'#7a5a38',{seg:5})},.4);basket(b,-1.6,gy(-1.6,3.3),3.4,.8);const r=rng(13);for(let i=0;i<34;i++){const a=r()*6.283,q=1.5+r()*6,x=Math.sin(a)*q,z=Math.cos(a)*q;if(Math.hypot(x,z)>R-.7)continue;if(cd(x,z)<.9&&cd(x,z)>.3)b.at(x,gy(x,z)-.03,z,()=>b.box(0,0,0,.3+r()*.3,.16+r()*.2,.25,'#8d7a56',{j:.12}),r()*6,1,(r()-.5)*.8,(r()-.5)*.8)}
 for(const[x,z,s,q,t]of[[-6.4,-3.6,1.15,5,.09],[5.4,-4.4,1.2,9,-.1],[7.3,-1.0,.95,12,-.13],[-7.6,.6,.9,3,.12],[2.6,-7.2,1.05,21,0]])b.at(x,gy(x,z)-.08,z,()=>broadTree(b,0,0,0,s,q,pick(['#4f6a3d','#5c7a45'],q)),0,1,0,t);palm(b,-3.4,gy(-3.4,-7),-6.9,4.5,4);palm(b,-5.4,gy(-5.4,-5.9),-5.8,4.0,8);
 b.at(6.0,gy(6,-6)-.05,-5.9,()=>{for(let i=0;i<7;i++)b.box(-1.2+i*.4,0,0,.38,.75,.25,i%2?'#dcc99b':'#d3bb8c');b.at(0,0,-.5,()=>pyr(b,.95,4));b.at(-.8,0,-.3,()=>pyr(b,.5,2))},-.6);
 for(let i=0;i<22;i++){const a=1.9+r()*2.5,q=R-.7-r()*1.6,x=Math.sin(a)*q,z=Math.cos(a)*q;bush(b,x,gy(x,z)-.06,z,.45+r()*.4,pick(['#54693a','#4c6038'],i))}grit(b,R,gy,6,100,(x,z)=>cd(x,z)<.5);
 return{b,k,gy,light:sun({sun:[.45,.8,.55],sunC:[.86,.76,.66],sky:[.22,.25,.31],gnd:[.13,.11,.09],pt:[-.5,3.4,-.6],ptC:[3.2,2.55,1.5],par:[2.5,.36,.005,6.6],bg:['#8f8f86','#33404a'],fog:hex2('#5a615e'),center:[0,1.5,0],radius:11})}};

/* ---- the Anti-Nephi-Lehies bury their weapons ---- */
const buryGround=M=>{const b=new Build(),R=9.1;sceneBase(b,R);const PX=0,PZ=.3,pd=(x,z)=>Math.hypot((x-PX)/1.35,z-PZ)+(noise(x*1.4+4,z*1.4)-.5)*.3;
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1),d=pd(x,z);return((fbm(x*.45+9,z*.45)-.5)*.45*sstep(2.6,5,d)+.2+(M?.22:0)*Math.exp(-(((d-1.75)/.32)**2))+1.1*sstep(-4.6,-8,z))*e-(M?1.15:0)*(1-sstep(1.0,1.6,d))};
 b.disc(R,84,170,(x,z,r)=>{const d=pd(x,z);let k=mixC('#6d7c40','#a0935a',fbm(x*1.1,z*1.1+4)*1.5-.35);k=V.mix(k,hex('#b99a68'),(1-sstep(2.6,4.4,d+(noise(x*2,z*2)-.5)))*(M?.75:.45));k=V.mix(k,hex('#7d5b3a'),(M?1:0)*(1-sstep(1.7,2.15,d)));return[r>R-.05?-.22:gy(x,z),V.mix(k,hex('#4a3322'),(M?1:0)*(1-sstep(.9,1.4,d)))]});
 const r=rng(33);// swords, bows, axes and spears lying in the pit
 const w=new Build(),h=new Build();
 for(let i=0;i<64;i++){const a=r()*6.283,q=Math.sqrt(r())*1.05,x=PX+Math.cos(a)*q*1.35,z=PZ+Math.sin(a)*q,y=gy(PX,PZ)+.05+i*.006;w.at(x,y,z,()=>{const m=i%5;if(m<3)blade(w,[-.3,.03,0],[1,.06,0],.75,'#cfc4a4');else if(m===3){w.tube([[-.7,.03,0],[.7,.08,0]],[.026,.022],'#6d4a2e',{seg:5});w.loft([{y:0,x:.78,rx:.06,rz:.05},{y:.12,x:.86,rx:.004}],'#d8d0ba',{seg:5})}else w.at(0,.05,0,()=>bowAt(w,[0,0,0],1.0),0,1,0,Math.PI/2)},r()*6.283)}
 // the king, Anti-Nephi-Lehi, with his own sword
 b.box(0,gy(0,-1.9)-.1,-2.35,1.7,.3,1.2,'#b99a68',{taper:.9});const KY=gy(0,-1.9)+.2;
 // heaps of earth ready to cover them, with digging sticks
 for(const[x,z,s]of[[-2.9,-1.7,.75],[2.9,-1.6,.8]]){h.ball(x,gy(x,z),z,s,s*.55,s*.75,'#7d5b3a',{seg:11,rows:6,rough:.16});h.tube([[x+.2,gy(x,z)+.2,z+.3],[x+.5,gy(x,z)+1.7,z+.45]],[.03,.026],'#7a5a38',{seg:5})}
 for(const[x,z,s,a]of[[-6.6,-3.3,1.6,.8],[-7.5,-.6,1.4,1.3],[6.9,-2.9,1.6,-.8],[7.6,-.3,1.35,-1.3],[-4.4,-5.4,1.5,.4]])hut(b,x,gy(x,z),z,s,a);b.at(3.0,gy(3,-6.4)-.1,-6.5,()=>pyr(b,1.9,3,'#c98f5a'),-.2);
 for(const[x,z,s,k]of[[-6.0,-5.9,1.1,5],[6.2,-5.4,1.15,9],[-1.6,-7.8,1.05,12]])broadTree(b,x,gy(x,z)-.06,z,s,k,pick(['#5c7a45','#647f42'],k));palm(b,.7,gy(.7,-7.9),-7.9,4.6,4);palm(b,-8.0,gy(-8,1.6),1.5,3.8,8);palm(b,8.2,gy(8.2,1.8),1.7,3.7,15);grit(b,R,gy,6,70,(x,z)=>pd(x,z)<5);
 return{b,w,h,gy,KY,light:sun({sun:[-.55,.66,.58],sunC:[1.45,1.1,.7],sky:[.3,.33,.35],gnd:[.17,.14,.09],par:[2.5,.34,.004,3],bg:['#ecc58e','#6f8a7c'],fog:hex2('#a39b78'),center:[0,1.2,0],radius:11})}};

/* ---- the great destruction: Zarahemla burns; then the three days of darkness ---- */
const brokenCity=()=>{const b=new Build(),R=9.3;sceneBase(b,R);const CR=[[-8.8,2.6],[-5.6,1.5],[-3.0,2.6],[-.6,1.2],[1.9,1.9],[4.2,.4],[6.4,1.0],[9,-.6]],C2=[[-.6,1.2],[-1.6,-1.0],[-.4,-3.0],[-1.0,-5.4]],C3=[[1.9,1.9],[2.8,4.4],[2.0,6.4],[3.0,8.8]],cd=(x,z)=>Math.min(segDist(CR,x,z),segDist(C2,x,z),segDist(C3,x,z))+(noise(x*3,z*3)-.5)*.14;
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1);return((fbm(x*.6+8,z*.6)-.5)*.35+.14+(z<1.4+Math.sin(x)*.3?.16:0))*e-(1-sstep(.12,.42,cd(x,z)))*.75*e};
 b.disc(R,92,200,(x,z,r)=>{const c=cd(x,z);let k=mixC('#a08a62','#77694b',fbm(x*1.2,z*1.2)*1.5-.3);return[r>R-.05?-.22:gy(x,z),V.mix(k,hex('#241a13'),1-sstep(.14,.42,c))]});
 const r=rng(71),fire=new Build();fire.r=rng(5);const FL=(x,y,z,s)=>{for(let i=0;i<5;i++){const a=i*1.26+x;fire.loft([{y,x:x+Math.cos(a)*.16*s,z:z+Math.sin(a)*.16*s,rx:.09*s},{y:y+.28*s,x:x+Math.cos(a)*.17*s,z:z+Math.sin(a)*.17*s,rx:.15*s},{y:y+(.85+fire.r()*.5)*s,x:x+Math.cos(a)*.05*s+.12*s,z:z+Math.sin(a)*.05*s,rx:.008}],i%3?'#efa23f':i%2?'#ffca66':'#d8622c',{seg:6,glow:.88})}};
 // the temple, split and burning
 b.at(-3.0,-.1,-4.9,()=>greatTemple(b),.18,.74);b.at(3.2,-.2,-4.6,()=>{b.at(0,0,0,()=>pyr(b,2.3,3),-.2,1,0,.11)});FL(-3.2,2.9,-4.9,1.5);FL(-2.0,1.5,-3.8,1.1);FL(-4.4,1.5,-4.0,1.1);FL(3.0,1.9,-4.3,1.25);FL(3.9,.7,-3.3,.9);
 // houses leaning, broken, on fire
 [[-6.6,-1.2,1.7,.9,.16,1],[-5.0,-.4,1.5,.5,-.22,0],[5.9,-1.7,1.7,-.8,-.18,1],[4.6,-.9,1.4,-.4,.3,0],[1.0,-2.1,1.45,.2,-.12,1],[-7.2,3.8,1.5,1.3,.1,0],[7.0,3.0,1.6,-1.2,-.14,1]].forEach(([x,z,s,a,t,f])=>{b.at(x,gy(x,z)-.05,z,()=>hut(b,0,0,0,s,a),0,1,t*.4,t);if(f){FL(x,gy(x,z)+s*.75,z,.95);FL(x+.4,gy(x,z)+s*.3,z+.4,.6)}});
 for(let i=0;i<150;i++){const x=(r()-.5)*15,z=-6+r()*9;if(Math.hypot(x,z)>R-.7||cd(x,z)<.35)continue;const s=.12+r()*.34;b.at(x,gy(x,z)-.04,z,()=>b.box(0,0,0,s*1.5,s*.8,s,pick(['#cdb888','#a4472f','#dfcfa2','#b99a68','#7a5a38'],i),{j:.12}),r()*6,1,(r()-.5)*.9,(r()-.5)*.9)}
 for(const[x,z,a]of[[-1.0,-.1,.6],[2.6,-.6,-.5],[-3.9,.2,1.4],[5.2,2.3,.3]])b.at(x,gy(x,z)+.12,z,()=>b.tube([[-1.1,0,0],[1.1,.35,.1]],[.11,.09],'#5f3f28',{seg:6,knot:.15}),a);
 // storm: dark cloud, lightning, and a whirlwind
 const st=new Build();st.r=rng(12);const cl=(x,y,z,s)=>{for(let i=0;i<10;i++){const u=i/9*2-1;st.ball(x+u*2.1*s,y+(.5-Math.abs(u)*.45)*s*(.5+st.r()*.9),z+(st.r()-.5)*.7*s,.78*s*(1-.3*Math.abs(u)),.5*s,.55*s,pick(['#4a4d55','#3d4048','#575a62'],i),{seg:10,rows:6,rough:.12})}};cl(-5.2,6.8,-4.6,1.25);cl(-.6,7.7,-5.6,1.35);cl(4.3,7.0,-4.8,1.25);cl(7.2,5.7,-1.9,.9);cl(-7.6,5.6,-1.6,.9);
 const bolt=new Build(),ZG=(P,w)=>bolt.tube(P,P.map((_,i)=>w*(1-i/P.length*.75)),'#ffe9a8',{seg:4,glow:.95,j:0});ZG([[-.8,7.2,-5.3],[-1.5,6.2,-5.1],[-.7,5.6,-5.0],[-1.7,4.4,-4.8],[-1.1,3.9,-4.7],[-2.2,2.9,-4.6]],.11);ZG([[4.6,6.6,-4.5],[5.3,5.6,-4.1],[4.7,5.1,-3.9],[5.7,3.8,-3.3],[5.2,3.4,-3.1],[5.9,1.8,-2.2]],.1);ZG([[-1.7,4.4,-4.8],[-3.0,3.9,-4.9],[-3.5,3.3,-4.9]],.055);
 const wh=new Build(),WX=6.6,WZ=-5.0;for(let j=0;j<4;j++){const P=[],Q=[];for(let i=0;i<=60;i++){const t=i/60,a=t*19+j*1.57,q=.14+t*t*1.35;P.push([WX+Math.cos(a)*q+Math.sin(t*4)*.35,t*5.6,WZ+Math.sin(a)*q*.8]);Q.push(.05+t*.07)}wh.tube(P,Q,j%2?'#5a5248':'#6e6455',{seg:5})}
 for(const[x,z,s,k,t]of[[-7.9,-3.5,1.0,5,.32],[7.9,-1.6,.9,9,-.4]])b.at(x,gy(x,z)-.1,z,()=>broadTree(b,0,0,0,s,k,'#4a5c38'),0,1,0,t);b.at(-6.2,gy(-6.2,5)+.2,5.2,()=>{b.tube([[-1.5,0,0],[0,.12,.1],[1.6,.3,0]],[.26,.2,.12],'#6d5238',{seg:8,knot:.2});for(let i=0;i<6;i++)b.tube([[-1.5,0,0],[-1.95,Math.sin(i)*.5,Math.cos(i)*.5]],[.09,.012],'#5c432c',{seg:4})},.5);
 const L=sun({sun:[-.4,.8,.6],sunC:[.74,.56,.44],sky:[.19,.19,.24],gnd:[.15,.09,.06],pt:[-.4,3.0,-1.9],ptC:[3.0,1.6,.65],par:[2.5,.38,.006,8.4],bg:['#8a4a34','#1c1c24'],fog:hex2('#3d2a26'),center:[0,1.8,0],radius:11.6}),DK={...L,sunC:[.12,.13,.17],sky:[.06,.065,.085],gnd:[.03,.028,.03],pt:[0,3.4,5.6],ptC:[.5,.44,.34],par:[2.5,.38,.02,6],bg:['#15161b','#050507'],fog:hex2('#0b0b0f')};
 return{b,fire,st,bolt,wh,gy,L,DK}};

/* ---- Moroni, alone, seals up the record ---- */
SCENES['moroni-finishes-the-record']=()=>{const b=new Build(),R=8.8;sceneBase(b,R);const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1);return(.2+(fbm(x*.45+6,z*.45)-.5)*.5+2.5*sstep(2.2,-6.2,z)*(1-.35*Math.abs(x)/R))*e-(Math.abs(x-.75)<.7&&Math.abs(z-.15)<.54?.5:0)},lf=['#b5652f','#c98a35','#a4472f','#8a7a3a','#c2752f'];
 b.disc(R,120,230,(x,z,r)=>{let k=mixC('#6d6f3f','#9a7f4c',fbm(x*1.2,z*1.2+3)*1.5-.35);if(noise(x*5,z*5)>.62)k=V.mix(k,hex(pick(lf,Math.floor(noise(x*2,z*2)*9))),.55);return[r>R-.05?-.22:gy(x,z),k]});
 // the box of stones, set in the earth
 const BX=.75,BZ=.15,by=gy(BX,BZ)+.5;b.at(BX,by-.34,BZ,()=>{b.box(0,0,0,1.35,.1,1.0,'#7d776b');for(const g of[-1,1]){b.box(g*.68,0,0,.14,.62,1.1,'#97907f',{j:.06});b.box(0,0,g*.5,1.3,.62,.14,'#8d8675',{j:.06})}b.box(.1,.1,.02,.62,.05,.5,'#6a4a2e');for(const g of[-1,1])b.box(g*.3+.02,.1,0,.1,.07,.75,'#a39c8a');b.ball(-.38,.2,.12,.2,.07,.24,'#c9a45a',{seg:10,rows:5});},.16);
 b.at(BX+1.35,gy(BX+1.35,BZ+.2)+.06,BZ+.35,()=>b.at(0,.2,0,()=>b.ball(0,0,0,.85,.2,.68,'#8f8877',{seg:13,rows:7,rough:.1}),0,1,.1,-.24));
 // the plates of gold
 const px=BX-.45,pz=BZ-1.0,pa=.22,MO={robe:'#4a5a8a',mantle:'#d8c49a',band:'#c9a24a',hair:'#3a281c',beard:true,long:true,skin:SKINS[0]};nephite(b,px,gy(px,pz),pz,pa,{...MO,pose:'kneel',s:1.2,lean:.12,nod:.24,R:[-.09,.76,.46],L:[.09,.76,.46]});b.at(px,gy(px,pz),pz,()=>{plateStack(b,0,.8,.48,{gold:1})},pa,1.2);
 // what little he carries: a bedroll, a staff, his father's sword
 b.at(-1.6,gy(-1.6,1.9),1.9,()=>{b.tube([[-.45,.16,0],[.45,.16,0]],[.17,.17],'#8c4a34',{seg:9});for(const g of[-.22,.22])b.tube([[g,.0,.0],[g,.17,.19],[g,.34,0]],[.02,.02,.02],'#5c432c',{seg:4});blade(b,[-.6,.06,.42],[1,.02,.1],.95)},.4);b.tube([[-1.05,gy(-1,1.3),1.3],[-.75,gy(-1,1.3)+1.75,.85]],[.035,.03],'#7a5a38',{seg:5});
 b.at(-2.3,gy(-2.3,.7),.7,()=>{for(let i=0;i<8;i++){const a=i*.785;rock(b,Math.cos(a)*.42,.05,Math.sin(a)*.38,.14,.12,.13,i+2,'#8d8270')}for(let i=0;i<4;i++)b.tube([[Math.cos(i*1.6)*.3,.05,Math.sin(i*1.6)*.3],[-Math.cos(i*1.6)*.1,.22,0]],[.045,.035],'#4a3323',{seg:5});for(let i=0;i<5;i++){const a=i*1.26;b.loft([{y:.1,x:Math.cos(a)*.1,z:Math.sin(a)*.1,rx:.06},{y:.22,x:Math.cos(a)*.1,z:Math.sin(a)*.1,rx:.1},{y:.62+(i%2)*.14,x:.03,z:0,rx:.006}],i%2?'#efa23f':'#ffca66',{seg:6,glow:.92})}});
 const r=rng(44);for(const[x,z,s,k]of[[-5.8,-2.4,1.2,5],[-3.0,-5.6,1.25,9],[1.3,-6.6,1.2,12],[4.7,-4.6,1.2,3],[6.9,-1.1,1.0,21],[-7.4,1.2,.9,31],[7.2,2.5,.75,37]])broadTree(b,x,gy(x,z)-.08,z,s,k,pick(lf,k));for(const[x,z,h]of[[-4.6,-4.2,3.6],[3.0,-5.9,4.0],[6.1,-3.1,3.3],[-6.9,-.7,3.0]])b.tube([[x,gy(x,z)-.1,z],[x+.1,gy(x,z)+h*.6,z],[x+.3,gy(x,z)+h,z-.1]],[.16,.11,.02],'#6d5a44',{seg:7,knot:.2});
 for(let i=0;i<150;i++){const a=r()*6.283,q=Math.sqrt(r())*(R-.7),x=Math.sin(a)*q,z=Math.cos(a)*q;if(Math.hypot(x-BX,z-BZ)<.8)continue;b.at(x,gy(x,z)+.02,z,()=>b.box(0,0,0,.13,.012,.09,pick(lf,i),{j:.14}),r()*6,1,(r()-.5)*.7,(r()-.5)*.7)}for(const[x,z,s,k]of[[2.9,.9,.5,3],[-3.9,2.9,.6,6],[4.4,3.2,.55,9],[-.6,-2.2,.45,14]])rock(b,x,gy(x,z),z,s,s*.65,s*.8,k,'#8f8877');grit(b,R,gy,6,90,(x,z)=>Math.hypot(x-BX,z-BZ)<1.6);
 const m=new Build();m.ball(0,0,0,.72,.72,.72,'#f4ecd2',{seg:24,rows:14,glow:1,j:0});
 return{parts:[{b},{b:m,at:[4.3,8.4,-6.6],noShadow:true}],cam:{t:[0,1.55,-.4],yaw:10,pitch:.27,dist:16.5},light:sun({sun:[.45,.78,.6],sunC:[.6,.7,.96],sky:[.15,.19,.29],gnd:[.09,.075,.075],pt:[-1.4,1.9,1.7],ptC:[2.9,1.85,.95],par:[2.5,.36,.005,5.2],bg:['#3a5270','#121a28'],fog:hex2('#1a2434'),center:[0,1.4,0],radius:10.8})}};
