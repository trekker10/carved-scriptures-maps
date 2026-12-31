// The two battles for Zarahemla, both at one gate of the city. The wall runs across the middle: the city is behind it, open ground in front.
const SGZ=-1.2;
const siegeKinds=()=>{const kinds={};return[kinds,(k,f)=>{const q=new Build();q.r=rng(k.length*7+k.charCodeAt(0)+k.charCodeAt(1)*3);f(q);kinds[k]=q}]};
const siegeGround=(R,s)=>(x,z)=>{const e=clamp((R-Math.hypot(x,z))*.9,0,1);return((fbm(x*.45+s,z*.45)-.5)*.42*sstep(.9,2.4,Math.abs(x))*sstep(-.6,1.4,z)+.14)*e};
const siegeDisc=(b,R,gy,s,city)=>b.disc(R,64,140,(x,z,r)=>{const n=fbm(x*1.1,z*1.1+s),road=1-sstep(.95,1.7,Math.abs(x+Math.sin(z*.6)*.12)+(noise(x*2,z*2)-.5)*.4);let k=mixC('#66783f','#99905a',n*1.5-.35);if(city&&z<SGZ+.35)k=mixC('#c2aa7a','#ab9263',n);k=V.mix(k,hex('#d3bd8c'),road*.85);return[r>R-.05?-.22:gy(x,z),k]});
// one stretch of the city wall, with its gate
function siegeWall(b,R){const L=Math.sqrt(R*R-SGZ*SGZ)-.35;for(const g of[-1,1]){const n=9,w=(L-1.75)/n;for(let i=0;i<n;i++){const x=g*(1.75+w*(i+.5));b.box(x,-.05,SGZ,w+.03,2.05,.66,i%2?'#dccba0':'#d3c094',{taper:.985,j:.05});b.box(x,2.0,SGZ,w+.03,.13,.72,REDP);b.box(x,2.13,SGZ+.26,w*.6,.3,.16,'#e6d6ae')}b.box(g*1.5,-.05,SGZ,.72,2.75,1.0,PLASTERW,{taper:.93});b.box(g*1.5,2.7,SGZ,.82,.16,1.05,REDP);b.box(g*1.5,2.86,SGZ,.5,.22,.6,PLASTERW,{taper:.8});b.box(g*1.5,1.5,SGZ+.5,.3,.3,.05,JADE);
  b.at(g*1.2,0,SGZ-.5,()=>{for(let i=0;i<5;i++)b.tube([[0,.1,-i*.22],[0,2.0,-i*.22]],[.1,.09],i%2?'#7a5a38':'#8a6840',{seg:6});for(const h of[.6,1.5])b.box(-g*.09,h,-.44,.06,.1,1.05,'#5c432c')},g*.35)}}
const siegeHeap=(x,y,z)=>{const h=new Build();h.r=rng(5);h.at(x,y,z,()=>{for(let i=0;i<16;i++){const a=h.r()*6.283,q=h.r()*.42;blade(h,[Math.cos(a)*q,.04+i*.016,Math.sin(a)*q],[Math.cos(a*2.3),.06,Math.sin(a*2.3)],.7,'#cfc4a4')}});return h};
const standardAt=(b,x,z,y0=0)=>{b.tube([[x,y0,z],[x,2.75,z]],[.028,.022],'#6d4a2e',{seg:5});b.box(x+.36,1.98,z,.68,.58,.03,'#efe3c4');for(const y of[2.1,2.24,2.38])b.box(x+.36,y,z+.018,.5,.035,.006,'#6b3a22')};

/* ---- Moroni and Pahoran retake Zarahemla ---- */
SCENES['moroni-and-pahoran-retake-zarahemla']=()=>{const b=new Build(),R=9.8;sceneBase(b,R);const g0=siegeGround(R,3),PI=Math.PI,E=PI/2;siegeDisc(b,R,g0,3,1);siegeWall(b,R);
 // the hall of the judgment-seat, up a flight of steps, straight in from the gate
 const TOP=1.5,gy=(x,z)=>z<-4.9&&Math.abs(x)<2.5?TOP:z<-3.6&&Math.abs(x)<1.3?lerp(g0(x,z),TOP,clamp((-3.6-z)/1.3,0,1)):g0(x,z);
 for(let i=0;i<3;i++){b.box(0,i*.5,-6.45,5.6-i*.3,.38,3.5-i*.2,i%2?'#d8c698':PLASTERW,{taper:.97});b.box(0,i*.5+.37,-6.45,5.5-i*.3,.13,3.42-i*.2,REDP)}for(let i=0;i<7;i++)b.box(0,0,-3.75-i*.19,2.4,.2+i*.215,.24,i%2?'#dac99c':'#cdb888');
 b.box(0,TOP,-7.3,4.0,1.75,1.1,'#efe3c4');for(let i=0;i<6;i++)if(i!==2&&i!==3)b.box((i-2.5)*.76,TOP,-6.2,.26,1.75,.26,'#e6d6ae');b.box(0,TOP,-6.74,1.3,1.4,.06,'#4d3323');b.box(0,TOP+1.75,-6.85,4.5,.24,2.0,JADE,{taper:.97});b.box(0,TOP+1.99,-6.85,4.1,.32,1.7,PLASTERW,{taper:.95});b.box(0,TOP+2.31,-7.1,2.2,.5,.14,JADE);
 // the seat itself
 b.box(0,TOP,-5.75,.74,.42,.55,'#7a5a38');b.box(0,TOP+.42,-5.98,.74,.75,.12,'#8a6240');b.box(0,TOP+1.17,-5.98,.84,.1,.16,'#d39a35');
 const r=rng(23);for(const[x,z,s,a]of[[-4.3,-3.1,1.35,.5],[-6.6,-2.9,1.3,1.0],[-5.2,-5.2,1.4,.9],[-3.9,-7.4,1.2,.4],[4.4,-3.2,1.35,-.5],[6.7,-3.0,1.3,-1.0],[5.2,-5.4,1.4,-.9],[3.9,-7.6,1.2,-.4]])hut(b,x,g0(x,z),z,s,a);
 for(const[x,z,s,k]of[[-8.2,1.0,.95,5],[8.3,.9,.95,9],[-7.4,-4.6,.85,12],[7.5,-4.5,.85,3]])broadTree(b,x,g0(x,z)-.06,z,s,k,pick(['#54733f','#5c7a45'],k));palm(b,-6.7,g0(-6.7,-5.9),-5.9,4.4,4);palm(b,6.6,g0(6.6,-6.1),-6.1,4.1,8);for(let i=0;i<16;i++){const a=(i<8?1:-1)*(1.15+r()*.75),q=R-.8-r()*.8,x=Math.sin(a)*q,z=Math.cos(a)*q;if(z>SGZ+.8)bush(b,x,g0(x,z)-.06,z,.4+r()*.3,pick(['#54693a','#647a42'],i))}grit(b,R,g0,6,90,(x,z)=>Math.abs(x)<1.8||z<0);
 const[kinds,mk]=siegeKinds(),KM=v=>({robe:['#5f4468','#6d4f70','#54405f'][v],shield:'#5f4468',plate:'#8f877c',helm:'#8f877c',crest:'#5f4468',band:'#2e2119'});
 for(const a of['march','fight','guard','yield'])for(let v=0;v<3;v++){if(a!=='yield')mk('N'+v+a,q=>warrior(q,'N',a,v));mk('K'+v+a,q=>warrior(q,'N',a,v,KM(v)))}
 for(const a of['march','fight','guard']){mk('Mor'+a,q=>captainMoroni(q,a));mk('Pac'+a,q=>warrior(q,'N',a,1,{robe:'#4a2f52',mantle:'#c9a45a',feathers:6,fc:['#5f4468','#d39a35'],plate:'#a8874a',shield:'#5f4468',s:1.08}))}
 const PA={robe:'#e2cf9f',mantle:'#4f8673',band:'#d39a35',collar:JADE,feathers:3,fc:['#4f8673','#efe3c4'],hair:'#5a4a3a',beard:true,skin:SKINS[1],s:1.06};mk('Pahmarch',q=>nephite(q,0,0,0,0,{...PA,lean:.06,R:[-.26,.98,.2],L:[.26,.95,.1]}));mk('Pahguard',q=>nephite(q,0,0,0,0,{...PA,R:[-.4,1.3,.3],L:[.24,1.0,.3]}));mk('Pahseat',q=>nephite(q,0,.42,0,0,{...PA,pose:'sit',R:[-.26,.6,.36],L:[.26,.6,.36]}));
 for(const a of['march','guard'])mk('Std'+a,q=>{nephite(q,0,0,0,0,{robe:'#4f7f78',band:'#efe3c4',hair:'#2e2119',skin:SKINS[3],beard:false,R:[-.28,1.15,.3],L:[-.12,1.4,.32]});standardAt(q,-.26,.34)});
 const U=[],J=()=>(r()-.5)*.26,put=(k,P,s,walk)=>U.push({P:P.map(p=>p&&[p[0],p[1],p[2],k+p[3]]),walk:walk||k+'march',s});
 // freemen: the first eight came with Moroni, the rest are Pahoran's
 for(let i=0;i<24;i++){const v=i%3,m=i<8,c=i%8,q=i>>3,s0=m?[-3.6-(i%4)*.85+J(),2.6+(i>>2)*1.0+J(),E,'march']:[2.4+((i-8)%6)*.85+J(),2.2+Math.floor((i-8)/6)*.95+J(),-E,'march'];
  const g=c<4?-1:1,x1=g*(.95+(g<0?3-c:c-4)*.86),a=lerp(-1.35,1.35,i/23),back=q>0,row=i>>1,sd=i%2?1:-1;
  const line=[3.9,3.1,2.3,1.5,.7,-2.3,-3.1];
  put('N'+v,[s0,[x1+J()*.6,2.7+q*.92+J()*.5,PI,'march'],[x1*1.0+J()*.7,q===0?.95+J()*.5:1.85+(q-1)*.85+J()*.5,PI,q===0||i%4===0?'fight':'guard'],
   [Math.sin(a)*4.6+J()*.5,-.35+Math.cos(a)*3.55+J()*.4,PI+a,'guard'],
   row<7?[sd*1.42,line[row],-sd*E,'guard']:[-7.2+(i-14)*.62,i%2?3.9:1.25,i%2?PI:0,'guard']],.97+r()*.07)}
 put('Mor',[[-1.0,3.3,E,'march'],[.0,1.75,PI,'march'],[.1,.75,PI,'fight'],[.5,2.45,PI,'guard'],[-1.75,-3.55,.45,'guard']]);
 put('Pah',[[.75,3.3,-E,'guard'],[-1.05,2.0,PI,'march'],[-1.5,2.5,PI,'guard'],[-.55,2.5,PI,'guard'],[0,-5.52,0,'seat']]);
 put('Std',[[-.35,4.5,.5,'guard'],[1.05,2.0,PI,'march'],[1.3,1.75,PI,'guard'],[1.6,2.65,PI,'guard'],[1.95,-3.55,-.3,'guard']]);
 // Pachus and the men who had driven Pahoran out
 for(let i=0;i<15;i++){const v=i%3,c=i%5,q=Math.floor(i/5),gx=(c-2)*.42;put('K'+v,[[gx+J()*.3,-1.5-q*.75,0,'guard'],[(c-2)*.72+J()*.5,.45-q*.72,0,'guard'],[(i%8-3.5)*.92+J()*.6,i<8?.12+J()*.4:-.62+J()*.2,0,i<8&&i%4!==3?'fight':'guard'],[(c-2)*.72+J()*.4,-.3+q*.72+J()*.3,J(),'yield'],[-6.9+c*.7+J()*.3,2.0+q*.6+J()*.2,E*.9,'yield']],.97+r()*.07)}
 put('Pac',[[0,-.55,0,'guard'],[0,.95,0,'guard'],[-.25,-.15,0,'fight'],null,null]);
 return{parts:[{b},{b:siegeHeap(2.55,g0(2.55,1.2),1.15),only:[3,4]}],units:U,kinds,gy,cam:{t:[0,1.0,.2],yaw:-20,pitch:.4,dist:22},light:sun({sun:[-.5,.78,.62],sunC:[1.34,1.08,.74],sky:[.31,.34,.34],gnd:[.17,.14,.09],par:[2.5,.34,.004,3],bg:['#dcc894','#5f7a6a'],fog:hex2('#8f966f'),center:[0,1,0],radius:11.8})}};

/* ---- Coriantumr captures Zarahemla ---- */
SCENES['coriantumr-captures-zarahemla']=()=>{const b=new Build(),R=9.8;sceneBase(b,R);const gy=siegeGround(R,8),PI=Math.PI,E=PI/2;siegeDisc(b,R,gy,8,1);siegeWall(b,R);const r=rng(41);
 b.at(-4.9,gy(-4.9,-6.2),-6.1,()=>pyr(b,2.1,4),.35);for(const[x,z,s,a]of[[-3.0,-3.1,1.3,.5],[-5.4,-2.9,1.3,.9],[-7.4,-3.7,1.2,1.2],[-1.9,-7.6,1.25,.2],[7.6,-3.2,1.2,-1.2]])hut(b,x,gy(x,z),z,s,a);
 b.at(1.6,0,-8.2,()=>hut(b,0,.1,0,1.2,-.1));for(const[x,z,s,k]of[[-8.4,.8,.95,5],[8.4,.7,.95,9]])broadTree(b,x,gy(x,z)-.06,z,s,k,'#5c7a45');palm(b,-7.2,gy(-7.2,-5.4),-5.4,4.4,4);palm(b,7.7,gy(7.7,-4.9),-4.9,3.9,8);basket(b,-1.7,gy(-1.7,-2.6),-2.6,.9);basket(b,1.9,gy(1.9,-6.6),-6.7,.8);grit(b,R,gy,6,90,(x,z)=>Math.abs(x)<1.8||z<0);
 // open country on the way to Bountiful
 const f=new Build();sceneBase(f,R);f.disc(R,64,140,(x,z,r)=>{const p=Math.exp(-(((z-.6-Math.sin(x*.4)*.5)/.8)**2));let k=mixC('#66783f','#99905a',fbm(x*1.1,z*1.1+5)*1.5-.35);return[r>R-.05?-.22:gy(x,z),V.mix(k,hex('#c4ab78'),p*.75)]});
 for(const[x,z,s,k]of[[-7.4,-4.6,1.1,5],[-4.4,-7.2,1.15,9],[-.8,-8.1,1.05,12],[3.2,-7.5,1.15,3],[6.6,-5.6,1.1,21],[8.6,-1.6,.9,8]])broadTree(f,x,gy(x,z)-.06,z,s,k,pick(['#54733f','#5c7a45','#647f42'],k));palm(f,1.3,gy(1.3,-7.6),-7.6,4.4,4);palm(f,-6.2,gy(-6.2,-6.4),-6.4,4.2,6);for(let i=0;i<22;i++){const a=2.0+r()*2.4,q=R-.7-r()*1.4,x=Math.sin(a)*q,z=Math.cos(a)*q;bush(f,x,gy(x,z)-.06,z,.5+r()*.4,pick(['#54693a','#647a42','#4c6038'],i))}grit(f,R,gy,6,120,(x,z)=>Math.abs(z-.6)<1);
 // this Lamanite army has armour of its own (Helaman 1:14), dark, with red
 const[kinds,mk]=siegeKinds(),CM=v=>({robe:['#8c3f32','#7a3a2a','#9a4a34'][v],shield:'#a4472f',plate:'#5a4332',helm:'#6b4f3a',crest:'#a4472f',band:'#d8c49a'});
 for(const a of['march','fight','guard','yield'])for(let v=0;v<3;v++){if(a!=='yield')mk('N'+v+a,q=>warrior(q,'N',a,v));mk('C'+v+a,q=>warrior(q,'N',a,v,CM(v)))}
 for(const a of['march','fight','guard']){mk('Cor'+a,q=>warrior(q,'N',a,1,{robe:'#4d2a22',mantle:'#a4472f',feathers:6,fc:['#a4472f','#2e2119','#d39a35'],plate:'#7a4a2a',shield:'#a4472f',s:1.24}));mk('Leh'+a,q=>warrior(q,'N',a,1,{mantle:'#d8c49a',feathers:3,fc:['#efe3c4'],plate:'#d39a35',s:1.06}));mk('Mrh'+a,q=>warrior(q,'N',a,2,{robe:'#efe4c8',mantle:'#3f6f78',feathers:5,fc:['#efe3c4','#3f6f78'],plate:'#d39a35',s:1.08}))}
 const PN={robe:'#e2cf9f',mantle:'#4f8673',band:'#d39a35',collar:JADE,feathers:3,fc:['#4f8673','#efe3c4'],hair:'#33241a',beard:true,skin:SKINS[3],s:1.04};mk('Panstand',q=>nephite(q,0,0,0,0,{...PN,R:[-.24,1.0,.28],L:[.24,1.0,.28]}));mk('Panmarch',q=>nephite(q,0,0,0,0,{...PN,lean:.16,R:[-.3,1.1,.3],L:[.3,1.0,-.1]}));mk('Panwall',q=>nephite(q,0,0,0,0,{...PN,lean:-.08,R:[-.36,1.35,.34],L:[.34,1.2,.36]}));
 for(let v=0;v<5;v++){const o=nephiteFolk(r,v===4?{s:.64}:{s:1});mk('T'+v+'stand',q=>nephite(q,0,0,0,0,{...o,R:[-.2,1.0,.28],L:[.2,.98,.26]}));mk('T'+v+'march',q=>nephite(q,0,0,0,0,{...o,lean:.18,R:[-.3,1.2,.32],L:[.28,1.0,-.12]}))}
 const U=[],J=()=>(r()-.5)*.26,put=(k,P,s)=>U.push({P:P.map(p=>p&&[p[0],p[1],p[2],k+p[3]]),walk:k+'march',s});
 for(let i=0;i<22;i++){const v=i%3,c=i%4,q=i>>2,inn=i<11;
  const s2=i<5?[1.5+(i%2)*.75,-3.0-i*.72,1.0,'guard']:i<8?[6.4+(i-5)*.35,-2.9-(i-5)*.95,-1.2,'guard']:i<16?[-1.0+(i%4)*.62,-2.6-Math.floor((i-8)/4)*.95-(i%2)*.2,PI,'guard']:[(i-18.5)*.62,.3+(i%2)*.7,PI,'guard'];
  const a=i/22*6.283,qq=.55+(i%3)*.62;
  put('C'+v,[[(c-1.5)*.72+J()*.6,3.2+q*.95+J()*.4,PI,'march'],inn?[(i%4-1.5)*.62+J()*.4,-2.2-Math.floor(i/4)*1.0+J()*.3,PI,i%3?'march':'fight']:[(i%4-1.5)*.62+J()*.3,.2+Math.floor((i-11)/4)*1.0,PI,'march'],s2,
   [-4.6+(i%6)*.86+J(),-1.35+Math.floor(i/6)*1.15+J(),i%6<2?-E:E,i%6===5||i%6===0||i%4===1?'fight':'march'],[Math.sin(a)*qq*1.5-.4,.4+Math.cos(a)*qq,a+J(),'yield']],.97+r()*.07)}
 put('Cor',[[0,2.3,PI,'march'],[.1,-3.4,PI*.8,'fight'],[4.35,-4.35,0,'guard'],[1.0,.6,E,'fight'],null]);
 // the watch at the gate
 for(let i=0;i<4;i++)put('N'+(i%3),[[[-.95,-.3,.35,1.05][i],i%2?-.15:-.75,0,'guard'],null,null,null,null]);
 // the people of the city
 [[-1.3,-3.0],[-.6,-4.3],[.9,-3.2],[1.4,-4.9],[2.6,-3.6],[-1.9,-5.4],[3.6,-5.0],[.2,-5.9],[5.0,-3.6],[5.6,-5.2]].forEach(([x,z],i)=>put('T'+(i%5),[[x,z,r()*6.283,'stand'],[x<1?-2.0-(i%3)*.45:4.2+(i%3)*.8,-6.1+(i%4)*.4,x<1?-2.4:2.3,'march'],null,null,null]));
 put('Pan',[[2.0,-2.6,-.6,'stand'],[3.4,-3.5,.7,'march'],[4.3,-1.98,PI,'wall'],null,null]);
 // Lehi gets ahead of them, and Moronihah comes up behind
 for(let i=0;i<11;i++){const v=i%3,ph=lerp(-1.4,1.4,i/10);put('N'+v,[null,null,null,[1.95+(i%2)*.8+J()*.4,-2.6+i*.6,-E,i%2?'guard':'fight'],[-.4+Math.cos(ph)*(4.0+(i%2)*.5),.4+Math.sin(ph)*3.5,-E-ph,'guard']])}
 for(let i=0;i<12;i++){const v=(i+1)%3,ph=lerp(-1.45,1.45,i/11);put('N'+v,[null,null,null,[-6.1-(i%2)*.8+J()*.4,-2.7+i*.56,E,i%2?'march':'fight'],[-.4-Math.cos(ph)*(4.0+(i%2)*.5),.4+Math.sin(ph)*3.5,E+ph,'guard']])}
 put('Leh',[null,null,null,[1.9,.95,-E,'fight'],[3.0,1.0,-E,'guard']]);put('Mrh',[null,null,null,[-5.4,.4,E,'march'],[-3.7,1.4,E,'guard']]);
 return{parts:[{b,only:[0,1,2]},{b:f,only:[3,4]},{b:siegeHeap(1.9,gy(1.9,2.6),2.4),only:[4]}],units:U,kinds,gy,cam:{t:[0,1.0,.4],yaw:-22,pitch:.4,dist:22},light:sun({sun:[.55,.72,.6],sunC:[1.3,1.0,.68],sky:[.3,.32,.33],gnd:[.17,.13,.09],par:[2.5,.34,.004,3],bg:['#d9b98a','#5f6a5a'],fog:hex2('#8f8763'),center:[0,1,0],radius:11.8})}};
