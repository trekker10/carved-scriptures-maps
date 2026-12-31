// Battles told in stages. units: each fighter's place [x, z, facing, kind] in every stage; the app walks him from one to the next.
// The Zerahemnah battle looks south from the north side: east is to the left, west to the right.
SCENES['moroni-defeats-zerahemnah']=()=>{const b=new Build(),R=9.6;sceneBase(b,R);const HX=-4.7,HZ=-3.3,rx=z=>1.5+Math.sin(z*.55+.4)*.55;
 const edge=(x,z)=>clamp((R-Math.hypot(x,z))*.9,0,1),gy=(x,z)=>{const e=Math.hypot((x-HX)/1.25,z-HZ),h=2.7*Math.exp(-e*e/5.2),d=Math.abs(x-rx(z)),n=(fbm(x*.5+11,z*.5)-.5)*.5,west=.42*sstep(3.9,5.2,x)*(1-sstep(6.4,8.6,x)*.5);return(h+n+west+.12)*edge(x,z)*sstep(.75,1.9,d)-.34*(1-sstep(.7,1.35,d))};
 const col=(x,z)=>{const h=gy(x,z),d=Math.abs(x-rx(z));let k=mixC('#66783f','#99905a',fbm(x*1.1,z*1.1+3)*1.5-.35);k=V.mix(k,hex('#a58d5c'),clamp((h-1.5)*.5,0,.5));return V.mix(k,hex('#c4ab78'),(1-sstep(1.1,1.75,d+(noise(x*2,z*2)-.5)*.5))*.9)};
 b.disc(R,60,130,(x,z,r)=>[r>R-.05?-.22:gy(x,z),col(x,z)]);
 const w=new Build(),n0=w.n,N=60;for(let i=0;i<=N;i++){const z=lerp(-R+.18,R-.18,i/N);for(let k=0;k<=6;k++){const u=k/6*2-1,x=rx(z)+u*1.25;if(Math.hypot(x,z)>R-.1){const q=(R-.1)/Math.hypot(x,z);w.v(x*q,-.1,z*q,hex('#4a858b'));continue}w.v(x,-.09+Math.sin(z*5+k*1.7)*.02,z,mixC('#3f7480','#79aca8',noise(x*2.2,z*1.1)*1.1-.1))}}for(let i=0;i<N;i++)for(let k=0;k<6;k++){const a=n0+i*7+k;w.i.push(a,a+7,a+8,a,a+8,a+1)}
 const r=rng(17);
 for(const[x,z,s,k]of[[-6.9,-5.1,1.0,5],[-2.7,-6.9,1.05,9],[4.6,-6.6,1.15,12],[7.6,-3.9,1.05,3],[8.2,2.9,.8,21],[-8.3,-.9,.8,8]])broadTree(b,x,gy(x,z)-.06,z,s,k,pick(['#54733f','#5c7a45','#647f42'],k));
 palm(b,3.6,gy(3.6,-7.8),-7.8,4.2,4);palm(b,-.6,gy(-.6,-8.3),-8.2,4.6,6);palm(b,6.3,gy(6.3,-5.6),-5.6,3.9,15);
 // thickets that hid the armies
 for(const[cx,cz,n,sx,sz]of[[5.2,-2.8,7,.4,.9],[6.9,4.7,6,.6,.5],[-6.7,.1,8,.7,.7],[-2.3,-4.4,7,.8,.6]])for(let i=0;i<n;i++){const x=cx+(r()-.5)*2*sx,z=cz+(r()-.5)*2*sz;bush(b,x,gy(x,z)-.06,z,.55+r()*.4,pick(['#54693a','#647a42','#4c6038'],i))}
 for(let i=0;i<26;i++){const z=lerp(-7.8,8.2,r()),g=r()<.5?-1:1,x=rx(z)+g*(1.05+r()*.5);if(Math.hypot(x,z)>R-.6)continue;if(r()<.45)rock(b,x,gy(x,z)-.03,z,.16+r()*.16,.12,.15,i+2,'#9a8c70');else for(let k=0;k<5;k++)b.tube([[x,gy(x,z)-.05,z],[x+(r()-.5)*.25,gy(x,z)+.4+r()*.25,z+(r()-.5)*.25]],[.025,.005],'#7d8a48',{seg:4})}
 rock(b,HX+.3,gy(HX,HZ)-.12,HZ,.5,.42,.42,4,'#9a8c70');rock(b,HX-.5,gy(HX-.5,HZ+.4)-.1,HZ+.4,.34,.26,.3,6,'#a3967a');grit(b,R,gy,6,120,(x,z)=>Math.abs(x-rx(z))<1.4);
 // weapons given up
 const heap=new Build();heap.r=rng(5);heap.at(4.85,gy(4.85,3.15),3.15,()=>{for(let i=0;i<15;i++){const a=heap.r()*6.283,q=heap.r()*.4;blade(heap,[Math.cos(a)*q,.04+i*.016,Math.sin(a)*q],[Math.cos(a*2.3),.06,Math.sin(a*2.3)],.7,'#cfc4a4')}});
 // fighters
 const kinds={},mk=(k,f)=>{const q=new Build();q.r=rng(k.length*7+k.charCodeAt(0)+k.charCodeAt(1)*3);f(q);kinds[k]=q};
 for(const a of['march','fight','guard','crouch','yield'])for(let v=0;v<3;v++){if(a!=='yield')mk('N'+v+a,q=>warrior(q,'N',a,v));mk('L'+v+a,q=>warrior(q,'L',a,v))}
 for(const a of['march','fight','guard','crouch','yield']){if(a!=='yield'){mk('Mor'+a,q=>captainMoroni(q,a));mk('Leh'+a,q=>warrior(q,'N',a,1,{mantle:'#d8c49a',feathers:3,fc:['#efe3c4'],plate:'#d39a35',s:1.06}))}mk('Zer'+a,q=>warrior(q,'L',a,0,{robe:'#5a3a30',mantle:'#a4472f',band:'#d39a35',collar:'#b9694a',hair:'#2e2119',s:1.08}))}
 const E=Math.PI/2,W=-E,U=[],J=()=>(r()-.5)*.32,put=(k,P,s)=>U.push({P:P.map(p=>[p[0],p[1],p[2],k+p[3]]),walk:k+'march',s});
 // the Lamanites
 for(let i=0;i<16;i++){const c=i%8,q=i>>3,v=i%3,back=c<4,go=i%5===4;
  put('L'+v,[[-5.7+c*.72+J(),2.5+q*1.05+J(),E,'march'],[-3.9+c*.52+J(),1.7+q*1.25+J(),W+J(),back?'fight':'guard'],
   [c<3?rx(1)+(c-1)*.5:3.0+(c-3)*.33+J(),-.8+q*2.3+(c%4)*.62+J(),c<3?W:E,i%4?'fight':'guard'],[2.95+(c%3)*.52+J()*.6,-1.0+q*2.35+Math.floor(c/3)*.62+J()*.6,(c+q)%2?E:W,'guard'],
   go?[2.6+q*.55+i*.03,-5.1-q*1.0-(i%3)*.3,Math.PI,'march']:[2.95+(c%3)*.56,-1.0+q*2.35+Math.floor(c/3)*.66,E+J(),'yield']],.97+r()*.07)}
 put('Zer',[[.0,3.0,E,'march'],[-1.0,2.3,W,'guard'],[3.95,1.1,E,'fight'],[4.3,2.35,E,'guard'],[4.3,2.4,E,'yield']]);
 // Lehi's men, from south and east of the hill
 const L1=[[-7.7,.2],[-7.3,-.7],[-7.0,.9],[-6.6,.2],[-7.9,-1.6],[-2.6,-5.3],[-1.9,-4.7],[-2.0,-5.6],[-1.3,-5.1],[-3.2,-5.6],[-6.3,-.5],[-1.5,-4.1]];
 L1.forEach(([x,z],i)=>{const a=i/11,ph=lerp(-.95,.95,a),v=i%3;put('N'+v,[[x,z,E*.6,'crouch'],[-4.75-Math.cos(ph)*.7+J()*.4,2.35+Math.sin(ph)*2.3,E-ph*.5,i%3?'fight':'guard'],[-.25+J()*.5-(i%2)*.55,-1.9+i*.5,E,i%3?'guard':'fight'],[-.2+J()*.3-(i%2)*.5,-1.9+i*.5,E,'guard'],[-.2+J()*.3-(i%2)*.5,-1.9+i*.5,E,'march']])});
 put('Leh',[[-6.0,.7,E,'crouch'],[-5.0,3.1,E,'fight'],[.1,1.2,E,'fight'],[.2,1.2,E,'guard'],[.2,1.2,E,'march']]);
 // Moroni's men, hidden in the valley west of the river
 for(let i=0;i<12;i++){const v=i%3,z=-2.2+i*.52,ph=lerp(-1.45,.36,i/11);put('N'+v,[[6.2+(i%2)*.85+J()*.5,z+J()*.4,W,'crouch'],[6.0+(i%2)*.8,z,W,'crouch'],[5.35+(i%2)*.75+J()*.4,-1.5+i*.45,W,i%3?'fight':'guard'],[4.0+Math.cos(ph)*(2.0+(i%2)*.55),1.0+Math.sin(ph)*2.9,W-ph*.8,'guard'],[4.1+Math.cos(ph)*(2.05+(i%2)*.55),1.0+Math.sin(ph)*2.95,W-ph*.8,'march']])}
 put('Mor',[[5.95,.75,W,'crouch'],[5.75,.75,W,'guard'],[4.95,1.05,W,'fight'],[5.5,2.35,W,'guard'],[5.45,2.4,W,'march']]);
 return{parts:[{b},{b:w,noShadow:true},{b:heap,only:[4]}],units:U,kinds,gy:(x,z)=>Math.max(gy(x,z),-.3),cam:{t:[-.3,.8,.2],yaw:-6,pitch:.42,dist:22.5},light:sun({sun:[.5,.8,.62],sunC:[1.3,1.06,.74],sky:[.31,.34,.33],gnd:[.17,.14,.09],par:[2.5,.34,.004,3],bg:['#d9c58c','#56704f'],fog:hex2('#87906a'),center:[0,1,0],radius:11.5})}};

// the two thousand and sixty sons of Helaman begin here as two thousand. Looks west, so north is to the right.
SCENES['helamans-stripling-warriors']=()=>{const b=new Build(),R=9.8;sceneBase(b,R);const FX=-6.1,FZ=-3.4,E=Math.PI/2,W=-E;
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1),far=sstep(-3.2,-7.5,z)*(1-sstep(2.6,1.2,Math.hypot(x-FX,z-FZ)));return((fbm(x*.42+5,z*.42)-.5)*.62+far*1.5*(.4+noise(x*.55,3))+.12)*e*(sstep(1.9,3.0,Math.hypot(x-FX,z-FZ))*.88+.12)};
 b.disc(R,60,130,(x,z,r)=>{const h=gy(x,z),p=Math.exp(-(((z-2.3-Math.sin(x*.4)*.5)/.75)**2));let k=mixC('#66783f','#99905a',fbm(x*1.1,z*1.1+9)*1.5-.35);k=V.mix(k,hex('#c4ab78'),clamp(p*.75+(1-sstep(1.6,2.5,Math.hypot(x-FX,z-FZ)))*.8,0,.9));return[r>R-.05?-.22:h,V.mix(k,hex('#8b7a52'),clamp((h-.9)*.5,0,.5))]});
 const r=rng(29);
 // the stronghold of Antiparah
 b.at(FX,gy(FX,FZ),FZ,()=>{for(let i=0;i<64;i++){const a=i/64*6.283,x=Math.sin(a)*2.0,z=Math.cos(a)*1.75;if(Math.abs(a-1.05)<.2)continue;b.tube([[x,-.15,z],[x,1.25+(i%3)*.07,z],[x,1.45+(i%3)*.07,z]],[.095,.085,.012],i%2?'#7a5a38':'#8a6840',{seg:5,j:.1})}
  b.at(-.25,0,-.35,()=>pyr(b,1.35,3));for(const[x,z,a]of[[.9,-.5,-.6],[-1.2,.75,.9],[.35,.95,.2]])hut(b,x,.05,z,.72,a);for(const[x,z]of[[1.55,1.35],[1.98,.3]]){for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.tube([[x+p*.24,-.1,z+q*.24],[x+p*.17,1.75,z+q*.17]],[.05,.04],'#7a5a38',{seg:5});b.box(x,1.72,z,.55,.07,.55,'#94703f');b.box(x,2.25,z,.72,.3,.72,THATCH,{taper:.2})}});
 for(const[x,z,s,k]of[[-8.2,1.4,.95,5],[-3.0,-6.9,1.05,9],[1.4,-7.7,1.1,12],[5.0,-6.4,1.1,3],[8.3,-3.0,1.0,21],[7.2,-5.2,.95,8],[8.8,1.4,.8,31]])broadTree(b,x,gy(x,z)-.06,z,s,k,pick(['#54733f','#5c7a45','#647f42'],k));
 palm(b,3.2,gy(3.2,-7.4),-7.4,4.4,4);palm(b,-.8,gy(-.8,-8.2),-8.2,4.6,6);palm(b,6.4,gy(6.4,-7),-6.9,4.0,15);
 for(let i=0;i<34;i++){const a=2.0+r()*2.4,q=R-.7-r()*2.2,x=Math.sin(a)*q,z=Math.cos(a)*q;if(Math.hypot(x-FX,z-FZ)<2.7)continue;bush(b,x,gy(x,z)-.06,z,.5+r()*.5,pick(['#54693a','#647a42','#4c6038'],i))}for(const[x,z]of[[-6.6,1.7],[-6.3,2.5],[-6.9,.9]])bush(b,x,gy(x,z)-.06,z,.85,'#54693a');
 grit(b,R,gy,6,130,(x,z)=>Math.hypot(x-FX,z-FZ)<2.4);
 const heap=new Build();heap.r=rng(8);heap.at(1.55,gy(1.55,3.1),3.1,()=>{for(let i=0;i<15;i++){const a=heap.r()*6.283,q=heap.r()*.4;blade(heap,[Math.cos(a)*q,.04+i*.016,Math.sin(a)*q],[Math.cos(a*2.3),.06,Math.sin(a*2.3)],.7,'#cfc4a4')}});
 const kinds={},mk=(k,f)=>{const q=new Build();q.r=rng(k.length*7+k.charCodeAt(0)+k.charCodeAt(1)*3);f(q);kinds[k]=q},Y=v=>({robe:['#efe4c8','#e2d4b2','#e8dcc0'][v],band:'#6d8a4a',hair:['#2e2119','#33241a','#3a281c'][v],beard:false,light:1,shield:'#6d8a4a'});
 for(const a of['march','fight','guard','crouch','yield'])for(let v=0;v<3;v++){if(a!=='yield')mk('N'+v+a,q=>warrior(q,'N',a,v));if(a!=='crouch')mk('L'+v+a,q=>lamanite(q,a,v));if(a!=='crouch'&&a!=='yield')mk('Y'+v+a,q=>warrior(q,'N',a,v,Y(v)))}
 for(let v=0;v<3;v++){mk('Y'+v+'pack',q=>{const s=SKINS[v*2];nephite(q,0,0,0,0,{...Y(v),skin:s,lean:.1,R:[-.24,1.42,-.06],L:[.26,.95,.24]});q.ball(-.12,1.42,-.24,.2,.24,.19,'#c98f5a',{seg:9,rows:6,rough:.08});q.tube([[-.24,1.45,.0],[-.12,1.62,-.2]],[.03,.03],'#7a5a38',{seg:5})});mk('Y'+v+'hear',q=>nephite(q,0,0,0,0,{...Y(v),skin:SKINS[v*2],R:v?[-.12,1.12,.28]:[-.28,1.62,.24],L:[.14,1.08,.3],nod:-.06}));mk('Y'+v+'pray',q=>nephite(q,0,0,0,0,{...Y(v),skin:SKINS[v*2],pose:'kneel',R:[-.05,.82,.34],L:[.05,.82,.34],nod:.2}))}
 const HEL={robe:'#4f7f78',mantle:'#d8c49a',feathers:3,fc:['#efe3c4','#c9a24a'],plate:'#d39a35',beard:true,s:1.1};for(const a of['march','fight','guard'])mk('Hel'+a,q=>warrior(q,'N',a,1,HEL));mk('Helask',q=>{soldier(q,0,0,0,0,{metal:HEL.plate,cloth:HEL.robe,cape:HEL.mantle,crest:HEL.fc,sash:'#6d3a2a',skin:SKINS[2],s:1.1,shield:'back',R:[-.46,1.42,.32],L:[.44,1.22,.36]})});
 for(const a of['march','fight','crouch'])mk('Ant'+a,q=>warrior(q,'N',a,0,{mantle:'#476488',feathers:5,fc:['#476488','#efe3c4'],plate:'#d39a35',s:1.08}));
 const U=[],J=()=>(r()-.5)*.3,P=(...a)=>a;
 // the young men
 for(let i=0;i<20;i++){const v=i%3,c=i%7,q=Math.floor(i/7),a=lerp(-1.25,1.25,(i%10)/9),k='Y'+v,ring=1.75+(i>9)*.78,ph=lerp(-1.1,1.1,(i%10)/9);
  U.push({walk:k+'march',s:.86+r()*.06,P:[P(-4.3+c*.72+J()*.5,2.6+q*.62+J()*.4,E,k+(i%2?'pack':'march')),P(2.6+c*.68+J()*.5,1.0+q*.7+J()*.4,E,k+(i%4===1?'pack':'march')),P(5.0+Math.cos(a+Math.PI)*ring,1.3+Math.sin(a+Math.PI)*ring*.95,E+a*.8,k+'hear'),P(2.35+Math.cos(ph)*(.75+(i>9)*.8)+J()*.4,1.5+Math.sin(ph)*2.5,W-ph*.45,k+((i%3)?'fight':'guard')),P(3.7+(i%5)*.66,-.3+Math.floor(i/5)*.78,.15,k+(i%6===2?'pray':'hear'))]})}
 U.push({walk:'Helmarch',P:[P(.95,2.95,E,'Helmarch'),P(7.55,1.5,E,'Helmarch'),P(5.15,1.3,W,'Helask'),P(2.15,1.7,W,'Helfight'),P(5.0,3.75,Math.PI-.1,'Helask')]});
 // the Lamanites of Antiparah
 for(let i=0;i<16;i++){const v=i%3,k='L'+v,c=i%8,q=i>>3,half=i%2,g=lerp(-2.0,2.0,c/7);
  U.push({walk:k+'march',s:.97+r()*.07,P:[P(-4.35+(c%4)*.5+J(),-2.35+Math.floor(c/4)*.55+q*.0-(q?1.15:0)+J(),.75,k+'guard'),P(-2.6+c*.5+J(),.7+q*.95+J(),E,k+'march'),P(-1.6+q*.75+J()*.5,1.3+g+J()*.5,W,k+(i%3?'fight':'guard')),P(half?.55+q*.35+J()*.4:-1.35-q*.3+J()*.4,1.4+g*.95+J()*.4,half?E:W,k+(i%4?'fight':'guard')),P(-.9+(c%4)*.62+J()*.4,.35+Math.floor(c/4)*.72+q*1.4+J()*.3,E,k+'yield')]})}
 // Antipus and his army, who come up behind
 for(let i=0;i<13;i++){const v=i%3,k='N'+v,g=lerp(-2.4,2.4,i/12);U.push({walk:k+'march',P:[P(-8.4+(i%4)*.55+J()*.4,2.2+Math.floor(i/4)*.75+J()*.4,E,k+'crouch'),P(-7.8+(i%5)*.6+J()*.4,1.2+Math.floor(i/5)*.85+J()*.3,E,k+'march'),P(-2.75-(i%2)*.6+J()*.3,1.3+g,E,k+(i%3?'fight':'guard')),P(-2.65-(i%2)*.6+J()*.3,1.4+g,E,k+(i%3?'fight':'guard')),P(-2.3-(i%2)*.55,1.4+g*1.05,E,k+'guard')]})}
 U.push({walk:'Antmarch',P:[P(-6.3,3.5,E,'Antcrouch'),P(-4.5,1.9,E,'Antmarch'),P(-2.35,1.35,E,'Antfight'),null,null]});
 return{parts:[{b},{b:heap,only:[4]}],units:U,kinds,gy,cam:{t:[-.4,.8,.1],yaw:4,pitch:.42,dist:23},light:sun({sun:[-.5,.78,.6],sunC:[1.34,1.08,.74],sky:[.31,.34,.34],gnd:[.17,.14,.09],par:[2.5,.34,.004,3],bg:['#e2c792','#5d7658'],fog:hex2('#8d926c'),center:[0,1,0],radius:11.6})}};

// Cumorah, told gently: those who fall are simply gone, and what is left on the ground is their gear.
SCENES['last-nephite-battle']=()=>{const b=new Build(),R=9.8;sceneBase(b,R);const HZ=-1.0,hd=(x,z)=>Math.hypot(x/1.12,z-HZ),pools=[[-6.6,3.4,1.5,.8],[6.4,4.2,1.7,.75],[7.3,-3.6,1.1,.8]],pl=(x,z)=>Math.max(...pools.map(([a,c,p,q])=>1-Math.hypot((x-a)/p,(z-c)/q)));
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1),d=hd(x,z),h=2.75*(1-sstep(.9,4.0,d+(noise(x*.8,z*.8)-.5)*.5));return((h+(fbm(x*.45+7,z*.45)-.5)*.45*sstep(1.3,3,d)+.14)*sstep(-.02,-.5,pl(x,z))-.25*sstep(-.1,.25,pl(x,z)))*e};
 b.disc(R,64,140,(x,z,r)=>{const h=gy(x,z);let k=mixC('#66743f','#928a58',fbm(x*1.1,z*1.1+5)*1.5-.35);k=V.mix(k,hex('#a89562'),clamp((h-1.3)*.45,0,.5));return[r>R-.05?-.22:h,V.mix(k,hex('#7f744f'),sstep(-.6,-.1,pl(x,z))*.8)]});
 const w=new Build();for(const[x,z,p,q]of pools)w.loft([{y:-.06,x,z,rx:p*.98,rz:q*.98},{y:-.05,x,z,rx:p*.96,rz:q*.96}],'#4a7f88',{seg:26,fold:.04,nf:5});
 const r=rng(47);for(const[x,z,s,k]of[[-7.6,-3.9,1.1,5],[-4.6,-7.4,1.05,9],[4.0,-7.6,1.15,12],[7.9,.4,.9,3],[-8.6,.6,.8,21],[.2,-8.5,1.0,31]])broadTree(b,x,gy(x,z)-.06,z,s,k,pick(['#5d6f45','#667a4a','#707f4c'],k));for(let i=0;i<22;i++){const a=r()*6.283,q=R-.8-r()*1.4,x=Math.sin(a)*q,z=Math.cos(a)*q;if(pl(x,z)>-.6||z>5.5&&Math.abs(x)<4)continue;bush(b,x,gy(x,z)-.06,z,.45+r()*.45,pick(['#5a6a3d','#667742'],i))}grit(b,R,gy,6,130,(x,z)=>pl(x,z)>-.4);
 // the opening in the hill where the records were laid up
 b.at(1.15,gy(1.15,1.25)-.15,1.22,()=>{b.box(0,0,0,1.0,.85,.5,'#8d8270',{taper:.85});b.box(0,.02,.2,.62,.62,.12,'#1f1712',{j:0});b.box(0,.62,.12,.95,.18,.45,'#9a8f7a')},.55);
 const rec=new Build();rec.at(1.6,gy(1.6,1.75),1.75,()=>{rec.box(0,-.05,0,.95,.28,.55,'#7a5a38');for(let s=0;s<3;s++)plateStack(rec,(s-1)*.29,.235,0,{n:6+s*2})},.55);
 const camp=new Build();camp.r=rng(5);const cl=[['#d8c49a','#3f6670'],['#e2cf9f','#4f8673'],['#c9a45a','#476488'],['#e6d8b2','#6d7a4a']];[-2.3,-1.65,-.98,-.42,.62,1.2,1.85,2.5].forEach((a,i)=>{const q=5.6+(i%2)*.55,x=Math.sin(a)*q,z=HZ+Math.cos(a)*q;if(pl(x,z)>-.35||Math.hypot(x,z)>R-1.3)return;const[c,t]=cl[i%4];camp.at(x,gy(x,z)-.02,z,()=>familyTent(camp,c,t),Math.atan2(-x,HZ-z),.72)});
 // what is left on the field
 const left=new Build();left.r=rng(77);for(let i=0;i<46;i++){const a=left.r()*6.283,q=3.0+left.r()*4.6,x=Math.sin(a)*q,z=HZ+Math.cos(a)*q;if(Math.hypot(x,z)>R-.8||pl(x,z)>-.3)continue;const y=gy(x,z);left.at(x,y,z,()=>{const k=i%5;if(k<2){left.at(0,.07,0,()=>{left.cyl(0,-.02,0,.29,.05,pick(['#3f6f78','#4f7f78','#476488'],i),{seg:14});left.cyl(0,.03,0,.16,.015,'#efe3c4',{seg:4});left.cyl(0,.045,0,.06,.02,'#d39a35',{seg:8})},0,1,.12+left.r()*.2)}else if(k===2)blade(left,[0,.42,0],[.12,-1,.1],.42);else if(k===3)left.ball(0,.09,0,.13,.12,.14,'#c9a45a',{seg:9,rows:5});else{left.tube([[0,-.05,0],[.16,1.55,.05]],[.028,.02],'#6d4a2e',{seg:5});left.box(.38,1.08,.05,.5,.36,.02,pick(['#476488','#4f7f78'],i),{taper:.7})}},left.r()*6.283)}
 const kinds={},mk=(k,f)=>{const q=new Build();q.r=rng(k.length*7+k.charCodeAt(0)+k.charCodeAt(1)*3);f(q);kinds[k]=q};
 for(const a of['march','fight','guard'])for(let v=0;v<3;v++){mk('N'+v+a,q=>warrior(q,'N',a,v));mk('L'+v+a,q=>lamanite(q,a,v))}for(let v=0;v<3;v++)mk('N'+v+'mourn',q=>nephite(q,0,0,0,0,{robe:['#3f6f78','#4f7f78','#476488'][v],band:'#efe3c4',hair:'#2e2119',skin:SKINS[v*2],beard:v===1,nod:.42,R:[-.1,1.0,.24],L:[.1,1.02,.24]}));
 const MM={robe:'#6a6f5a',mantle:'#c9a24a',feathers:3,fc:['#efe3c4','#c9a24a'],plate:'#d39a35',hair:'#cfc6b4',beard:true,s:1.12},MI={robe:'#4a5a8a',mantle:'#d8c49a',feathers:3,fc:['#476488','#efe3c4'],plate:'#d39a35',beard:false,s:1.08};
 for(const[n,o,v]of[['Mm',MM,1],['Mi',MI,0]]){for(const a of['march','fight','guard'])mk(n+a,q=>warrior(q,'N',a,v,o));mk(n+'plates',q=>{nephite(q,0,0,0,0,{...o,skin:SKINS[v*2],band:'#c9a24a',feathers:0,R:[-.09,1.08,.46],L:[.09,1.08,.46],nod:.12});if(n==='Mm')plateStack(q,0,1.12,.48,{gold:1})})}
 mk('Mmgrief',q=>{nephite(q,0,0,0,0,{...MM,skin:SKINS[2],band:'#c9a24a',feathers:0,pose:'kneel',R:[-.34,1.2,.34],L:[.3,.86,.44],nod:-.1});q.tube([[-.2,.94,.1],[-.02,.8,.17],[.18,.62,.12]],[.045,.05,.045],'#efe3c4',{seg:6})});
 mk('Mistand',q=>nephite(q,0,0,0,0,{...MI,skin:SKINS[0],band:'#c9a24a',feathers:0,R:[-.12,1.02,.26],L:[.36,1.12,.26],nod:.2}));
 for(let v=0;v<4;v++)mk('F'+v,q=>nephite(q,0,0,0,0,{robe:COTTON[v*2+1],mantle:v%2?COTTON[v+4]:undefined,band:TRIM[v],hair:'#33241a',beard:false,long:true,skin:SKINS[v+1],s:v===3?.64:1,R:[-.1,1.05,.28],L:[.14,1.1,.26],nod:.08}));
 const E=Math.PI/2,U=[],J=()=>(r()-.5)*.35,on=(a,q)=>[Math.sin(a)*q*1.08,HZ+Math.cos(a)*q];
 for(let i=0;i<24;i++){const v=i%3,k='N'+v,a=i/24*6.283+.13,[x1,z1]=on(a,4.15+(i%2)*.4),[x2,z2]=on(a,3.45+(i%3)*.22),[x3,z3]=on(a,2.95+(i%2)*.2),last=i%3===1,ta=lerp(-1.5,1.5,(i-1)/21),tp=[Math.sin(ta)*1.35,HZ+.15+Math.cos(ta)*.75];U.push({walk:k+'march',s:.95+r()*.07,P:[[x1+J(),z1+J(),a+(r()-.5)*2.4,k+'guard'],[x2,z2,a,k+'guard'],last||i%4===0?[x3,z3,a,k+'fight']:null,last?[tp[0],tp[1],ta*.6,k+'mourn']:null]})}
 for(let i=0;i<9;i++){const k='F'+i%4,a=-1.4+i*.36,[x,z]=on(a,4.75),[x2,z2]=on(a,1.7);U.push({walk:k,P:[[x+J(),z+J(),a+Math.PI+(r()-.5),k],[x2,z2,a,k],null,null]})}
 U.push({walk:'Mmmarch',P:[[.55,2.45,.75,'Mmplates'],[-.25,.9,0,'Mmguard'],[-.35,.75,0,'Mmfight'],[-.1,.05,0,'Mmgrief']]},{walk:'Mimarch',P:[[1.25,3.15,-2.4,'Miplates'],[.75,.85,.2,'Miguard'],[.8,.7,.3,'Mifight'],[.72,-.05,-.1,'Mistand']]});
 for(let i=0;i<34;i++){const v=i%3,k='L'+v,a=i/34*6.283,[x,z]=on(a,7.0+(i%2)*.75),[x2,z2]=on(a+J()*.1,4.05+(i%2)*.7+(i%5===0?.6:0));if(Math.hypot(x,z)>R-.35){const t=(R-.45)/Math.hypot(x,z);U.push({walk:k+'march',P:[null,[x*t,z*t,a+Math.PI,k+'march'],[x2,z2,a+Math.PI,k+(i%3?'fight':'guard')],null]});continue}U.push({walk:k+'march',P:[null,[x,z,a+Math.PI,k+'march'],[x2,z2,a+Math.PI,k+(i%3?'fight':'guard')],null]})}
 const L0=sun({sun:[-.6,.6,.55],sunC:[1.3,.95,.62],sky:[.28,.29,.34],gnd:[.16,.12,.09],pt:[1.4,2.0,2.8],ptC:[.8,.55,.3],par:[2.5,.34,.004,3],bg:['#e3a971','#5c5a6e'],fog:hex2('#96806c'),center:[0,1.2,0],radius:11.6});
 return{parts:[{b},{b:w,noShadow:true},{b:rec,only:[0]},{b:camp,only:[0,1]},{b:left,only:[3]}],units:U,kinds,gy:(x,z)=>Math.max(gy(x,z),-.05),cam:{t:[0,1.1,.1],yaw:-6,pitch:.4,dist:22.5},light:L0,
  lights:[L0,{...L0,sunC:[1.1,.76,.5],sky:[.25,.25,.31],bg:['#c98a63','#46455a'],fog:hex2('#7a6660')},{...L0,sunC:[.92,.6,.42],sky:[.22,.21,.27],bg:['#9a6550','#2e2b3a'],fog:hex2('#574a4a'),pt:[0,-99,0]},{...L0,sun:[.55,.6,.6],sunC:[.78,.82,.9],sky:[.25,.28,.33],bg:['#a9b0b4','#4a5563'],fog:hex2('#7f8a90'),pt:[0,-99,0]}]}};
