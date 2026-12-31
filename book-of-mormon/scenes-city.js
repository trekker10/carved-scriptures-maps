// The last three Zarahemla stories: two peoples meet, Nephi on his garden tower, and the night that stayed light.

/* ---- Mosiah finds the people of Zarahemla ---- */
SCENES['mosiah-finds-the-people-of-zarahemla']=()=>{const b=new Build(),R=9.4;sceneBase(b,R);
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1);return((fbm(x*.42+21,z*.42)-.5)*.6*sstep(1.4,4,Math.hypot(x,z))+.16+1.5*sstep(-5.2,-9,x)*(.5+noise(z*.5,2)))*e},rd=(x,z)=>Math.abs(z-.6-Math.sin(x*.4)*.7);
 b.disc(R,72,150,(x,z,r)=>{let k=mixC('#66783f','#99905a',fbm(x*1.1,z*1.1+12)*1.5-.35);k=V.mix(k,hex('#d0ba88'),(1-sstep(.8,1.9,rd(x,z)+(noise(x*2,z*2)-.5)*.6))*.85);return[r>R-.05?-.22:gy(x,z),k]});const r=rng(52);
 // Mosiah, with the plates of brass
 const MOS={robe:'#e0cfa2',mantle:'#8c3f32',band:'#c9a24a',collar:'#c9a24a',hair:'#8a7c6a',beard:true,long:true,skin:SKINS[0]};nephite(b,-1.05,gy(-1.05,.5),.5,Math.PI/2-.2,{...MOS,s:1.16,R:[-.09,1.06,.46],L:[.09,1.06,.46],nod:.04});b.at(-1.05,gy(-1.05,.5),.5,()=>{plateStack(b,0,1.1,.48)},Math.PI/2-.2,1.16);
 // Zarahemla, glad to see them
 nephite(b,1.0,gy(1.0,.35),.35,-Math.PI/2+.15,{robe:'#3f6f5f',mantle:'#c9a45a',band:JADE,collar:JADE,hair:'#33241a',beard:true,feathers:7,fc:['#4f8673','#c9a45a','#3f6f5f'],skin:SKINS[2],s:1.16,R:[-.5,1.4,.34],L:[.5,1.32,.34],nod:.02});
 // his people, in greens and blues with jade, coming out of their village
 const GR=['#3f6f5f','#4f8673','#476488','#6d8a5a','#3f6670','#7d9a7a'],used=[[-1.05,.5],[1,.35]],free=(x,z,d)=>!used.some(p=>Math.hypot(p[0]-x,p[1]-z)<d);
 for(let k=0,n=0;k<900&&n<30;k++){const x=2.0+r()*4.6,z=-3.6+r()*7.6;if(Math.hypot(x,z)>R-1||!free(x,z,.76)||Math.hypot(x-3.2,z-3.4)<1.3)continue;used.push([x,z]);n++;const w=r()<.45,kid=r()<.2,m=r(),ry=Math.atan2(-1-x,.5-z)+(r()-.5)*.4;nephite(b,x,gy(x,z),z,ry,{robe:GR[n%6],mantle:!kid&&m<.35?GR[(n+3)%6]:undefined,band:JADE,collar:kid?undefined:'#c9a24a',feathers:!kid&&!w&&m>.6?2:0,hair:'#2e2119',long:w,beard:!w&&!kid&&m<.5,skin:SKINS[(n*5)%6],s:kid?.64:1+r()*.07,nod:-.04,R:m>.7?[-.32,1.74,.2]:m>.4?[-.4,1.3,.34]:[-.1,1.1,.32],L:m>.8?[.32,1.7,.2]:[.12,1.08,.32]})}
 // Mosiah's people, dusty from the wilderness, with all they own
 const TN=['#a08a63','#c9a45a','#b9694a','#8d7456','#d8c49a','#8c4a34'];for(let k=0,n=0;k<900&&n<30;k++){const x=-2.0-r()*5.6,z=-2.4+r()*6.2;if(Math.hypot(x,z)>R-1||!free(x,z,.8)||rd(x,z)>2.6)continue;used.push([x,z]);n++;const w=r()<.45,kid=r()<.22,pk=!kid&&n%3===0,st=!kid&&!pk&&n%3===1,ry=Math.PI/2+(r()-.5)*.5;nephite(b,x,gy(x,z),z,ry,{robe:TN[n%6],mantle:!pk&&!kid&&r()<.4?TN[(n+2)%6]:undefined,veil:w&&!pk&&n%2?'#d8ccb0':undefined,band:'#a4472f',hair:'#2e2119',long:w,beard:!w&&!kid&&r()<.6,skin:SKINS[(n*3+1)%6],s:kid?.64:1+r()*.06,lean:x<-4?.08:0,R:pk?[-.24,1.42,-.06]:st?[-.32,1.15,.3]:[-.12,1.1,.3],L:pk?[.24,1.42,-.06]:[.18,1.05,.28]});b.at(x,gy(x,z),z,()=>{if(pk){b.ball(0,1.18,-.32,.27,.34,.24,TN[(n+1)%6],{seg:9,rows:6,rough:.1});b.tube([[-.2,1.42,-.06],[0,1.5,-.24],[.2,1.42,-.06]],[.022,.022,.022],'#5c432c',{seg:4})}if(st)b.tube([[-.32,0,.34],[-.32,1.7,.3]],[.026,.022],'#7a5a38',{seg:5})},ry)}
 for(const[x,z]of[[-4.6,3.9],[-5.4,3.4],[-3.8,4.3]])sheep(b,x,gy(x,z),z,1.3+x*.1);b.at(-2.6,gy(-2.6,3.6),3.7,()=>{b.ball(0,.2,0,.42,.25,.32,'#b9694a',{seg:9,rows:6,rough:.12});b.ball(.5,.16,.15,.3,.2,.26,'#c9a45a',{seg:9,rows:6,rough:.12});jar(b,-.6,0,.1,.7)});
 // the large stone with writing on it, which Mosiah later read
 b.at(3.2,gy(3.2,3.4)-.08,3.4,()=>{b.box(0,0,0,1.15,1.75,.4,'#9c9484',{taper:.86,j:.05});b.box(0,-.05,0,1.45,.2,.7,'#857d6e');const q=rng(9);for(let i=0;i<7;i++)for(let j=0;j<5;j++){if(q()<.12)continue;const w=.07+q()*.05;b.box(-.34+j*.17,.35+i*.18,.2,w,.09,.03,'#5c5548',{j:.03});if(q()<.5)b.box(-.34+j*.17,.385+i*.18,.212,w*.4,.03,.02,'#a49b8a',{j:0})}},-.35);
 // Zarahemla's village behind its fence
 for(let i=0;i<46;i++){const a=.62+i/45*1.55,x=Math.sin(a)*8.3,z=-Math.cos(a)*8.3+3.0;if(Math.abs(z-.6)<.9||z>4)continue;b.tube([[x,gy(x,z)-.15,z],[x,gy(x,z)+1.35+(i%3)*.08,z],[x,gy(x,z)+1.55+(i%3)*.08,z]],[.1,.09,.012],i%2?'#7a5a38':'#8a6840',{seg:5})}
 for(const[x,z,s,a]of[[4.4,-5.6,1.5,-.3],[2.3,-6.6,1.4,.1],[6.3,-4.6,1.35,-.8],[7.5,-2.4,1.2,-1.2]])hut(b,x,gy(x,z),z,s,a);b.at(.2,gy(.2,-6.6)-.05,-6.7,()=>pyr(b,1.7,3,JADE),.12);
 for(const[x,z,s,k]of[[-7.4,-3.2,1.1,5],[-4.8,-5.6,1.2,9],[-2.3,-7.6,1.1,12],[-8.0,2.2,.9,3]])broadTree(b,x,gy(x,z)-.06,z,s,k,pick(['#54733f','#5c7a45','#4f6a3d'],k));palm(b,-3.4,gy(-3.4,-6.2),-6.2,4.6,4);palm(b,5.2,gy(5.2,-7),-6.8,4.4,8);palm(b,-6.6,gy(-6.6,-1.9),-1.9,4.2,15);for(let i=0;i<16;i++){const a=3.5+r()*1.7,q=R-.9-r()*1.4,x=Math.sin(a)*q,z=Math.cos(a)*q;if(rd(x,z)>1.5)bush(b,x,gy(x,z)-.06,z,.5+r()*.4,pick(['#54693a','#4c6038'],i))}grit(b,R,gy,6,90,(x,z)=>rd(x,z)<1.2);
 return{parts:[{b}],cam:{t:[0,1.2,0],yaw:-4,pitch:.31,dist:18.6},light:sun({sun:[-.5,.74,.6],sunC:[1.42,1.12,.74],sky:[.3,.33,.34],gnd:[.17,.14,.09],par:[2.5,.34,.004,3],bg:['#e6c68c','#6b8272'],fog:hex2('#98936c'),center:[0,1.2,0],radius:11.6})}};

/* ---- Nephi prays on his garden tower ---- */
const gardenOfNephi=()=>{const b=new Build(),R=9.4;sceneBase(b,R);const TX=-2.6,TZ=-1.7,WZ=1.05,GX0=.2;
 const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1),road=Math.abs(z-3.0)<1.6?0:1;return((fbm(x*.5+31,z*.5)-.5)*.22*road+.14)*e},gar=(x,z)=>x>-6.6&&x<2.6&&z<WZ&&z>-5.4;
 b.disc(R,72,150,(x,z,r)=>{let k=mixC('#c2aa7a','#ab9263',fbm(x*1.1,z*1.1+7));if(gar(x,z))k=mixC('#5f7a3e','#7f8d48',fbm(x*1.3,z*1.3)*1.4-.2);k=V.mix(k,hex('#dcc798'),(1-sstep(1.1,1.8,Math.abs(z-3.0)+(noise(x*2,z*2)-.5)*.4))*.9);if(gar(x,z)&&segDist([[GX0,WZ],[-.6,-.2],[TX+.4,TZ+1.2]],x,z)<.42)k=hex('#d3bd8c');return[r>R-.05?-.22:gy(x,z),k]});const r=rng(63);
 // the tower
 const H=2.5;b.box(TX,-.05,TZ,2.7,.95,2.7,PLASTERW,{taper:.95});b.box(TX,.9,TZ,2.66,.13,2.66,REDP);b.box(TX,1.03,TZ,2.0,1.2,2.0,'#e6d6ae',{taper:.95});b.box(TX,2.22,TZ,2.15,.12,2.15,REDP);b.box(TX,2.34,TZ,1.95,.16,1.95,PLASTERW);for(const g of[-1,1])b.box(TX+g*.9,H,TZ,.16,.26,1.9,'#efe3c4');b.box(TX,H,TZ-.9,1.9,.26,.16,'#efe3c4');for(let i=0;i<10;i++)b.box(TX,-.05,TZ+2.45-i*.17,1.0,.2+i*.25,.2,i%2?'#dac99c':'#cdb888');for(const g of[-1,1])b.box(TX+g*.68,.25,TZ+1.37,.3,.3,.04,JADE);
 // Nephi, risen from his prayers, with his arms out to the people
 b.at(TX+.1,H,TZ-.35,()=>b.box(0,0,0,.9,.05,.6,'#a4472f'));
 // the garden wall and its gate on the highway
 const wall=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0);b.at((x0+x1)/2,.02,(z0+z1)/2,()=>{b.box(0,0,0,L,.78,.26,'#d3c094');b.box(0,.78,0,L+.04,.09,.32,REDP)},Math.atan2(-(z1-z0),x1-x0))};wall(-6.6,WZ,GX0-.7,WZ);wall(GX0+.7,WZ,2.6,WZ);wall(-6.6,WZ,-6.6,-5.0);wall(2.6,WZ,2.6,-5.4);wall(-6.4,-5.4,2.6,-5.4);
 for(const g of[-1,1]){b.box(GX0+g*.72,0,WZ,.4,1.75,.42,PLASTERW,{taper:.94});b.box(GX0+g*.72,1.75,WZ,.48,.1,.5,REDP)}b.box(GX0,1.85,WZ,2.2,.16,.34,'#7a5a38');b.at(GX0-.55,0,WZ-.2,()=>b.box(0,.1,-.4,.07,1.35,.85,'#8a6840'),.5);
 for(const[x,z,s,k]of[[-5.6,-.4,.55,3],[-5.4,-3.6,.6,9],[-.4,-3.9,.6,12],[-4.3,-4.4,.5,5]])broadTree(b,x,gy(x,z)-.04,z,s,k,pick(['#5c7a45','#6f8746'],k));palm(b,-4.6,gy(-4.6,-4.7),-4.7,3.6,4);palm(b,-1.5,gy(-1.5,-4.9),-4.9,3.9,8);for(let i=0;i<34;i++){const x=-6.2+r()*8.4,z=-5.0+r()*5.6;if(Math.hypot(x-TX,z-TZ)<2.0||segDist([[GX0,WZ],[-.6,-.2],[TX+.4,TZ+1.2]],x,z)<.6||(Math.abs(x-TX)<.8&&z>TZ))continue;const c=pick(['#a4572f','#73864a','#c98a35','#7c5564','#5c7a45'],i);b.ball(x,gy(x,z)+.13,z,.2+r()*.1,.17,.19,c,{seg:7,rows:5,rough:.25})}jar(b,-.55,.12,WZ-.45,.8);jar(b,1.35,.12,WZ-.5,.7,'#b9694a');
 b.at(6.7,.05,-2.9,()=>flatRoof(b,3.4,2.3,1.35,6,JADE),-.35);for(const[x,z,s,a]of[[-8.0,-2.4,1.3,1.2],[-7.8,.4,1.2,1.3],[4.4,-6.2,1.35,-.2],[7.6,.3,.95,-1.3]])hut(b,x,gy(x,z),z,s,a);b.at(-3.6,-.05,-7.4,()=>greatTemple(b),.2,.42);
 // awnings show the way to the chief market
 for(const[x,z,c]of[[-7.4,4.2,'#a4472f'],[-6.6,5.3,'#4f7f78']]){for(const[a,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.tube([[x+a*.45,0,z+q*.4],[x+a*.45,1.75,z+q*.4]],[.035,.03],'#7a5a38',{seg:5});b.box(x,1.75,z,1.1,.05,1.0,c,{taper:.96});b.box(x,.1,z,.8,.5,.5,'#94703f');for(let i=0;i<4;i++)b.ball(x-.27+i*.18,.66,z,.08,.07,.08,pick(['#c98a35','#8c3f32','#73864a'],i),{seg:6,rows:4})}
 return{b,gy,TX,TZ,H,WZ,GX0,light:sun({sun:[.55,.68,.6],sunC:[1.42,1.06,.68],sky:[.3,.32,.34],gnd:[.17,.13,.09],par:[2.5,.34,.004,3],bg:['#eac08a','#6a7a78'],fog:hex2('#a08e6c'),center:[0,1.5,0],radius:11.6})}};

/* ---- the night without darkness ---- */
const waitingSquare=()=>{const b=new Build(),R=9.4;sceneBase(b,R);const gy=(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1);return((fbm(x*.5+41,z*.5)-.5)*.3+.15)*e};
 b.disc(R,64,140,(x,z,r)=>{const n=fbm(x*1.1,z*1.1+15);let k=mixC('#c9b382','#b39a69',n);k=V.mix(k,mixC('#7a8448','#99905a',n),sstep(4.6,6.4,Math.hypot(x,z)+(noise(x*1.5,z*1.5)-.5)*1.5)*.85);return[r>R-.05?-.22:gy(x,z),k]});const r=rng(77);
 // Nephi has prayed all day; now he lifts up his head
 b.box(-1.5,-.05,-.7,2.1,.36,1.8,'#d8c698',{taper:.96});b.box(-1.5,.31,-.7,2.0,.09,1.7,REDP);
 // the city, with every lamp unneeded
 b.at(1.6,-.05,-6.6,()=>greatTemple(b),-.1,.56);for(const[x,z,s,a]of[[-3.0,-6.4,1.5,.3],[-5.4,-5.0,1.45,.6],[-7.3,-2.6,1.3,1.1],[5.2,-5.2,1.45,-.5],[7.0,-3.4,1.3,-.9],[7.9,-.6,1.15,-1.3]])hut(b,x,gy(x,z),z,s,a);broadTree(b,-7.9,gy(-7.9,.4),.4,.85,5,'#5c7a45');broadTree(b,7.7,gy(7.7,3.2),3.2,.8,9,'#647f42');palm(b,-1.2,gy(-1.2,-7.8),-7.8,4.4,4);palm(b,6.4,gy(6.4,-6.0),-5.9,4.0,8);grit(b,R,gy,6,70,(x,z)=>Math.hypot(x,z)<4.6);
 // the new star, and the sun gone below the edge of the land
 const st=new Build(),SX=-.6,SY=6.5,SZ=-6.4;st.ball(SX,SY,SZ,.32,.32,.32,'#fff6da',{seg:14,rows:10,glow:1,j:0});for(let i=0;i<16;i++){const a=i*.3927,l=i%4===0?1.75:i%2?.75:1.1;st.tube([[SX+Math.cos(a)*.34,SY+Math.sin(a)*.34,SZ],[SX+Math.cos(a)*l,SY+Math.sin(a)*l,SZ]],[.07,.006],i%2?'#e8c260':'#ffe9a8',{seg:5,glow:.95})}
 const sn=new Build();sn.at(-9.0,-.35,-5.6,()=>{sn.cyl(0,0,0,1.25,.12,'#d8622c',{seg:26,glow:.75});sn.cyl(0,.1,0,1.0,.06,'#efa23f',{seg:26,glow:.85})},.95,1,Math.PI/2);
 return{b,st,sn,gy,SX,SY,SZ,light:sun({sun:[-.15,.92,.42],sunC:[1.34,1.24,1.0],sky:[.4,.43,.5],gnd:[.2,.18,.14],pt:[SX,SY,SZ+1],ptC:[2.6,2.2,1.4],par:[2.5,.34,.004,7],bg:['#b9cbd6','#3a4c78'],fog:hex2('#8798a8'),center:[0,1.6,0],radius:11.6})}};
