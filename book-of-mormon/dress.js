const PLASTERW='#e8dab6',REDP='#a4472f',THATCH='#a98a4a',JADE='#4f8673';
// Nephite dress: a carved person with woven hems, a jade collar, a headband and, for a few, feathers.
// extra options: band (headband and hem colour), collar, feathers (number), fc (feather colours), plain (none of these)
function nephite(b,x,y,z,ry,o={}){person(b,x,y,z,ry,o);if(o.plain||isKid(o))return;const P=POSE[o.pose||'stand'],lean=o.lean||0,side=o.side||0,h0=P.R[2][0],dz=q=>lean*Math.max(0,q-h0),dx=q=>side*Math.max(0,q-h0);
 b.at(x,y,z,()=>{const rg=(h,g,k=0)=>{let i=1;while(i<P.R.length-1&&P.R[i][0]<h)i++;const a=P.R[i-1],c=P.R[i],t=clamp((h-a[0])/(c[0]-a[0]),0,1);return{y:h,rx:lerp(a[1],c[1],t)+g,rz:lerp(a[2],c[2],t)+g,x:dx(h),z:lerp(a[3],c[3],t)+dz(h),f:k}};
  if(o.band){const u=P.R[1][0];b.loft([rg(u-.03,.012,.12),rg(u+.045,.012,.115)],o.band,{seg:22,nf:7,cap:false,j:.03})}
  if(o.collar){const t=P.R[5][0];b.loft([rg(t-.035,.03),rg(t+.035,.028),rg(t+.085,.02)],o.collar,{seg:18,fold:.03,nf:9,cap:false})}
  const top=P.R[7],hy=top[0]+.135;if(o.veil)return;
  b.at(dx(hy),hy,top[3]+dz(hy)+.015,()=>{if(o.band)b.loft([{y:.045,rx:.107,rz:.116},{y:.088,rx:.104,rz:.113}],o.band,{seg:14,cap:false,j:.03});
   const n=o.feathers||0,C=o.fc||['#4f8673','#c9a24a','#a4472f'];for(let i=0;i<n;i++){const a=n>1?(i/(n-1)-.5)*(n>4?1.9:.8):0,l=(n>2?.34:.24)*(1-.22*Math.abs(a));b.tube([[Math.sin(a)*.07,.06+Math.cos(a)*.03,-.06],[Math.sin(a)*(.1+l*.55),.09+Math.cos(a)*l*.6,-.1],[Math.sin(a)*(.12+l),.09+Math.cos(a)*l,-.14]],[.016,.034,.006],C[i%C.length],{seg:5})}
  },o.turn||0,1,o.nod||0,o.tilt||0)},ry,o.s||1,o.rx||0,o.rz||0)}
const COTTON=['#e2d4b2','#b9694a','#3f6670','#c9a45a','#7c5564','#d8c49a','#8c4a34','#6d7a4a','#e8dcc0','#4f7f78'],TRIM=['#a4472f','#4f8673','#c9a24a','#3f5a72','#efe3c4'];
// someone from the crowd, chosen by the seeded random numbers
// everyone, on every side, is carved from this one range of woods
const SKINS=['#b98a62','#a9784f','#9c6b45','#c0936a','#8f6140','#b07f58'];
const nephiteFolk=(r,o={})=>{const w=r()<.48,k=r()<.22,c=Math.floor(r()*10);return{robe:COTTON[c],mantle:!k&&r()<.42?COTTON[(c+3+Math.floor(r()*5))%10]:undefined,band:TRIM[Math.floor(r()*5)],collar:!k&&r()<.4?pick([JADE,'#c9a24a','#b9694a'],Math.floor(r()*3)):undefined,hair:pick(['#2e2119','#33241a','#3a281c','#5a4a3a'],Math.floor(r()*4)),beard:!w&&!k&&r()<.55,long:w||r()<.25,s:k?.6+r()*.1:.96+r()*.09,skin:SKINS[Math.floor(r()*6)],...o}};


/* ---- warriors, told apart by dress and gear. N: padded tunic, breastplate, head-shield and shield (Alma 43:19).
   L: a skin about the loins, shaven heads, red shoulder cloth, no armour (Alma 3:5; 43:20). act: march, fight, guard, crouch, yield ---- */
const blade=(b,h,d,l=.72,c='#d8d0ba')=>{d=V.norm(d);b.tube([V.add(h,V.mul(d,-.13)),h],[.024,.024],'#5f3f28',{seg:5});b.tube([V.add(h,V.mul(d,.02)),V.add(h,V.mul(d,l*.75)),V.add(h,V.mul(d,l))],[.034,.045,.006],c,{seg:4})};
const bowAt=(b,h,s=1)=>{const P=[];for(let i=0;i<=8;i++){const a=(i/8-.5)*2.1;P.push([h[0],h[1]+Math.sin(a)*.62*s,h[2]+(Math.cos(a)-.75)*.34*s])}b.tube(P,P.map((_,i)=>.012+.012*Math.sin(i/8*3.14)),'#7a5030',{seg:5});b.tube([P[0],P[8]],[.006,.006],'#e8dcc0',{seg:3})};
const roundShield=(b,h,c,c2,r=.29)=>b.at(h[0],h[1],h[2]+.07,()=>{b.cyl(0,-.02,0,r,.05,c,{seg:14});b.cyl(0,.03,0,r*.55,.015,c2,{seg:4});b.cyl(0,.045,0,r*.2,.02,'#d39a35',{seg:8})},0,1,Math.PI/2);
const HANDS={march:[[-.27,.95,.16],[.26,.98,.26]],fight:[[-.3,1.72,.2],[.2,1.1,.42]],guard:[[-.3,1.02,.32],[.12,1.12,.42]],crouch:[[-.26,.5,.32],[.16,.66,.4]],yield:[[-.2,.62,.38],[.2,.62,.38]]};
const SWING={march:[0,-.35,1],fight:[.25,1,.35],guard:[.1,.75,.7],crouch:[0,.35,1]};
function warrior(b,side,act,v=0,o={}){const low=act==='crouch'||act==='yield',H=HANDS[act],lean={fight:.16,march:.08,crouch:.2,yield:.1}[act]||0,skin=o.skin||SKINS[(v*2+(side==='L'?1:0))%6];
 if(side==='N'&&!o.light){const T=o.robe||['#3f6f78','#4f7f78','#476488'][v%3],give=act==='yield';return soldier(b,0,0,0,0,{metal:o.plate||'#b98a45',cloth:T,face:o.shield||T,cape:o.mantle,sash:o.sash||'#6d3a2a',crest:o.fc||[o.crest||T,'#efe3c4'],crestN:o.feathers||3,helm:o.helm,skin,hair:o.hair||'#2e2119',beard:o.beard??v%2===1,s:o.s,low,shield:give||o.bow?0:'hand',bow:o.bow&&!give&&act!=='crouch',sword:give||o.bow?0:o.sword||.76,R:H[0],L:H[1],swing:SWING[act],step:act==='march'||act==='fight'?.12:.05,rx:lean*.75,nod:give?.22:.04})}
 if(side==='N'){const T=['#3f6f78','#4f7f78','#476488'][v%3],Q={robe:T,band:'#efe3c4',hair:'#2e2119',skin,beard:v%2===1,pose:low?'kneel':'stand',lean,R:H[0],L:H[1],nod:act==='yield'?.1:.04,...o};nephite(b,0,0,0,0,Q);
  const P=POSE[Q.pose],dz=q=>lean*Math.max(0,q-P.R[2][0]);if(!o.light)b.loft(P.R.slice(3,7).map(r=>({y:r[0],rx:r[1]+.034,rz:r[2]+.034,z:r[3]+dz(r[0])})),o.plate||'#c9a45a',{seg:12});
  if(!o.feathers&&!o.light){const t=P.R[7];b.ball(0,t[0]+.215,t[3]+dz(t[0])+.01,.122,.115,.132,o.helm||'#c9a45a',{seg:10,rows:6});b.loft([{y:t[0]+.3,z:t[3]+dz(t[0]),rx:.02,rz:.1},{y:t[0]+.42,z:t[3]+dz(t[0])-.02,rx:.012,rz:.12}],o.crest||T,{seg:6})}
  if(act!=='yield'){roundShield(b,H[1],o.shield||T,'#efe3c4',o.light?.24:.29);blade(b,H[0],SWING[act],o.sword||.72)}}
 else{const Y=low?-.42:0,up=h=>[h[0],h[1]-Y,h[2]],bow=v%3===2&&!o.robe,c=['#a4472f','#8c3f32','#b9694a'][v%3],hh=H.map(up);
  if(o.robe)nephite(b,0,0,0,0,{skin,pose:low?'kneel':'stand',lean,R:H[0],L:H[1],beard:true,...o});
  else b.at(0,Y,0,()=>{person(b,0,0,0,0,{bare:1,skin,cloth:['#7a3a2a','#c9a45a','#5f4028'][v%3],hair:'#6a4a34',shaved:1,beard:false,R:hh[0],L:hh[1],nod:act==='yield'?.32:.03,legs:low?g=>[[[g*.09,.88,0],[g*.13,.5,.2],[g*.12,.49,-.22]]]:act==='guard'?undefined:g=>[[[g*.085,.9,0],[g*.1,.5,g*.13+.06],[g*.1,.05,g*.24-.02],[g*.1,.03,g*.24+.1]]]});b.tube([[-.2,1.36,-.03],[-.1,1.31,.13],[.08,1.08,.14],[.18,.93,.05]],[.06,.075,.075,.05],c,{seg:5});b.loft([{y:.97,rx:.185,rz:.145},{y:.78,rx:.2,rz:.165},{y:.6,rx:.215,rz:.185}],['#7a3a2a','#c9a45a','#5f4028'][v%3],{seg:16,fold:.07,nf:7,cap:false});b.loft([{y:1.3,rx:.2,rz:.125},{y:1.4,rx:.155,rz:.1},{y:1.45,rx:.09,rz:.075}],'#d8c49a',{seg:14,fold:.05,nf:9,cap:false});b.loft([{y:.93,rx:.178,rz:.14},{y:1.0,rx:.175,rz:.138}],c,{seg:14,cap:false})});
  if(act==='yield')blade(b,[-.1,.05,.62],[1,.02,.15],.72);else if(bow&&act!=='crouch'){bowAt(b,H[1],.9)}else blade(b,H[0],SWING[act],.78,'#cfc4a4')}}
/* ---- a soldier in full armour (Alma 46:13, 21): head-plate, breastplate, armour about the loins, bare legs with shin guards.
   o: metal, dark (straps and tunic), cloth, cape, crest (feather colours), crestN, sword, shield ('hand'|'back'|none), R, L, swing, low (kneeling) ---- */
function soldier(b,x,y,z,ry,o={}){const M=o.metal||'#c08f45',D=o.dark||'#4a3323',C=o.cloth||'#3f6f78',Y=o.low?-.42:0,up=h=>[h[0],h[1]-Y,h[2]],R=up(o.R||[-.28,1.0,.3]),L=up(o.L||[.28,1.0,.25]),K=o.skin||SKINS[0];
 b.at(x,y,z,()=>b.at(0,Y,0,()=>{const legs=o.low?g=>[[[g*.09,.88,0],[g*.13,.5,.2],[g*.12,.49,-.22]]]:g=>[[[g*.09,.9,0],[g*.13,.5,g*(o.step||.05)+.05],[g*.135,.07,g*(o.step||.05)*1.7],[g*.14,.03,g*(o.step||.05)*1.7+.11]]];
  person(b,0,0,0,0,{bare:1,skin:K,cloth:C,hair:o.hair||'#2e2119',shaved:o.shaved,beard:o.beard,long:o.long,R,L,nod:o.nod||0,legs});
  // tunic with short sleeves, then the breastplate
  b.loft([{y:.86,rx:.175,rz:.135},{y:1.12,rx:.19,rz:.135},{y:1.3,rx:.215,rz:.13},{y:1.4,rx:.155,rz:.1},{y:1.44,rx:.085,rz:.07}],C,{seg:16});
  b.loft([{y:.94,rx:.178,rz:.14},{y:1.04,rx:.18,rz:.148},{y:1.18,rx:.212,rz:.172,z:.008},{y:1.3,rx:.212,rz:.155,z:.004},{y:1.385,rx:.15,rz:.108}],M,{seg:14});b.loft([{y:1.33,rx:.198,rz:.15,z:.006},{y:1.375,rx:.165,rz:.125,z:.004},{y:1.42,rx:.108,rz:.088}],o.jewel||JADE,{seg:18,fold:.03,nf:9,cap:false});b.ball(0,1.27,.168,.04,.04,.018,D,{seg:8,rows:5,j:0});b.ball(0,1.27,.176,.026,.026,.018,o.jewel||JADE,{seg:8,rows:5,j:0});
  // armour about the loins: hanging plates under a wide belt
  for(let i=0;i<12;i++){const a=i/12*6.283;b.at(Math.sin(a)*.185,.6,Math.cos(a)*.155,()=>{b.box(0,0,0,.082,.32,.028,D,{taper:.9});b.box(0,.01,.016,.05,.07,.012,M,{j:.03});b.box(0,.16,.016,.05,.05,.012,M,{j:.03})},a,1,-.1)}
  b.loft([{y:.88,rx:.186,rz:.152},{y:.975,rx:.184,rz:.15}],o.sash||'#a4472f',{seg:16,cap:false});b.box(0,.885,.15,.09,.085,.03,M,{j:0});
  // shoulders, forearms and shins
  for(const[H,g]of[[R,-1],[L,1]]){const S=[g*.185,1.31,0],mid=V.mix(S,H,.5),d=Math.hypot(...V.sub(H,S)),k=Math.max(0,.29-d*.5),E=[mid[0]+g*(.05+k*.5),mid[1]-.03-k*.9,mid[2]-.04-k*.2];b.ball(g*.2,1.335,0,.1,.075,.105,M,{seg:9,rows:6});b.tube([S,V.mix(S,E,.55)],[.082,.08],C,{seg:8});b.tube([V.mix(E,H,.28),V.mix(E,H,.8)],[.056,.047],M,{seg:8});
   if(!o.low){const q=legs(g)[0];if(o.greaves)b.tube([V.mix(q[1],q[2],.06),V.mix(q[1],q[2],.8)].map(p=>[p[0],p[1],p[2]+.012]),[.078,.056],M,{seg:8});b.tube([q[2],[q[3][0],.03,q[3][2]+.02]],[.055,.045],D,{seg:7})}}
  if(o.cape)b.loft([[.34+(o.low?.3:0),.3,.27],[.7,.255,.22],[1.05,.235,.19],[1.3,.23,.165],[1.42,.16,.12]].map((r,i)=>({y:r[0],rx:r[1],rz:r[2],z:-.02,f:.1-i*.02})),o.cape,{seg:14,nf:7,t0:1.75,t1:4.53,cap:false});
  // head-plate, with cheek guards and a crest of feathers
  b.at(0,1.585,.015,()=>{if(o.helm===false){b.loft([{y:.04,rx:.107,rz:.116},{y:.085,rx:.104,rz:.113}],o.sash||'#a4472f',{seg:14,cap:false});return}const M=o.helm||o.metal||'#c08f45';b.ball(0,.06,-.005,.122,.118,.134,M,{seg:12,rows:7});b.loft([{y:.035,rx:.127,rz:.139},{y:.085,rx:.124,rz:.136}],D,{seg:14,cap:false});for(const g of[-1,1])b.box(g*.108,-.085,.035,.02,.14,.075,M,{taper:1.1});b.box(0,.05,.137,.05,.05,.02,o.jewel||JADE,{j:0});
   const n=o.crestN||5,F=o.crest||[C,'#efe3c4'];b.box(0,.165,-.01,.045,.05,.17,D,{taper:.8});for(let i=0;i<n;i++){const u=n>1?i/(n-1)-.5:0,l=(o.crestL||.2)*(1-.5*Math.abs(u));b.tube([[u*.05,.19,-.02],[u*.24,.2+l*.62,-.05-l*.1],[u*.42,.2+l,-.08-l*.35]],[.016,.036,.006],F[i%F.length],{seg:5})}},0,1,o.nod||0);
  if(o.sword)blade(b,R,o.swing||[0,1,.12],o.sword,'#dcd6c4');
  if(o.bow)bowAt(b,L,.9);
  const sh=(X,q,s)=>b.at(...X,()=>{b.cyl(0,-.02,0,s,.05,C,{seg:18});b.cyl(0,.025,0,s*.8,.015,M,{seg:18});b.cyl(0,.04,0,s*.66,.014,o.face||D,{seg:18});b.ball(0,.05,0,s*.24,.05,s*.24,M,{seg:9,rows:5})},0,1,q);
  if(o.shield==='hand')sh([L[0],L[1],L[2]+.07],Math.PI/2,.31);if(o.shield==='back')sh([.02,1.12,-.24],-Math.PI/2,.33)}),ry,o.s||1,o.rx||0)}
// Captain Moroni, the same in every scene
// later Lamanite armies: breastplates, shields and thick garments of skins (Alma 49:6)
const lamanite=(b,act,v)=>warrior(b,'N',act,v,{robe:['#8a6844','#7a5636','#947250'][v%3],plate:'#6b4a36',shield:'#a4472f',sash:['#a4472f','#8c3f32','#b9694a'][v%3],mantle:v%3===1?'#8c3f32':undefined,helm:false,skin:SKINS[(v*2+1)%6],hair:'#3a281c',beard:false,bow:v%3===2});
const MORONI={greaves:1,metal:'#d39a35',dark:'#43281c',cloth:'#efe4c8',cape:'#a4472f',sash:'#a4472f',crest:['#efe3c4','#4f8673','#efe3c4'],crestN:9,crestL:.36,beard:true,hair:'#2e2119',skin:SKINS[0],s:1.14};
const captainMoroni=(b,act)=>soldier(b,0,0,0,0,{...MORONI,shield:'hand',sword:.86,R:HANDS[act][0],L:HANDS[act][1],swing:SWING[act],low:act==='crouch',step:act==='march'||act==='fight'?.12:.05,rx:{fight:.12,march:.06}[act]||0});
