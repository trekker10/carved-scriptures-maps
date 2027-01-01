// The carved land. The 2D map's grid (x east, y south) is laid on the table at 48 grid steps to one unit.
const GX=x=>(x-590)/48,GZ=y=>(y-815)/48,UX=x=>x*48+590,UY=z=>z*48+815;
// the old world has a block of its own to the east: lon/lat x 31/33, at 60 steps to one unit
const OX=x=>(x-500)/60+23.6,OZ=y=>(y-425)/60+2,VX=x=>(x-23.6)*60+500,VY=z=>(z-2)*60+425;
const geo=a=>a.map(([o,l])=>[(o-30)*31,(36-l)*33]);
const AFRICA=geo([[30,31.4],[32.4,31.2],[32.5,29.9],[33.6,27.9],[35.5,24],[37.2,21],[37.3,19],[39.5,15.5],[43.1,12.5],[43.3,11.5],[45,10.5],[51,12],[51,2],[20,2],[20,31.4]]),
 ASIA=geo([[36,44],[35.9,35],[35.1,33],[34.3,31.3],[32.4,31.2],[32.5,29.9],[33.2,28.5],[34.2,27.8],[34.9,29.5],[34.8,28.1],[35.4,27.9],[37.2,25],[39.1,21.5],[41,18.5],[42.7,15.5],[43.3,12.7],[45,12.8],[48,14],[52,15.6],[54,17],[56.3,17.9],[57.8,19],[59.8,22.5],[58.6,23.6],[56.4,24.9],[56.3,26.2],[54,24.1],[51.6,24.2],[51.2,26],[50.2,26.6],[48.5,28.5],[48,30],[50,30],[51.5,27.9],[54.5,26.6],[57,27],[58.8,25.5],[72,25.1],[72,44]]);
const inPoly=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,c]=P[i],[d,e]=P[j];if((c>y)!==(e>y)&&x<(d-a)*(y-c)/(e-c)+a)k=!k}return k};
const segDist=(P,x,y,close)=>{let m=1e9;for(let i=close?0:1,j=close?P.length-1:0;i<P.length;j=i++){const[a,c]=P[j],dx=P[i][0]-a,dy=P[i][1]-c,t=clamp(((x-a)*dx+(y-c)*dy)/(dx*dx+dy*dy||1),0,1),q=(x-a-dx*t)**2+(y-c-dy*t)**2;if(q<m)m=q}return Math.sqrt(m)};
// distance to the shore, worked out once on a grid: above 0 on land, below 0 at sea
function shore(polys,x0,y0,x1,y1,st){const nx=Math.ceil((x1-x0)/st)+1,ny=Math.ceil((y1-y0)/st)+1,D=new Float32Array(nx*ny);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+i*st,y=y0+j*st;let m=-1e9;for(const P of polys){const d=segDist(P,x,y,true);m=Math.max(m,inPoly(P,x,y)?d:-d)}D[j*nx+i]=m}
 return(x,y)=>{const u=clamp((x-x0)/st,0,nx-1.001),v=clamp((y-y0)/st,0,ny-1.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*nx+i;return lerp(lerp(D[k],D[k+1],f),lerp(D[k+nx],D[k+nx+1],f),g)}}
// the land runs on past the board to the north and south, and to the east below the wilderness, so it doesn't read as an island
const LAND=(()=>{const K=COAST.filter(([x,y],i)=>i%3===0&&y>135&&y<1495&&!(x>800&&y>1326)),s=K.findIndex(([x],i)=>i&&x<500&&K[i-1][0]>800);
 return[[1085,-300],[1085,-10],[1062,45],[1078,95],...K.slice(0,s),[962,1344],[1004,1382],[1046,1378],[1082,1402],[1112,1392],[1150,1412],[1300,1405],[1300,1900],[95,1900],[95,1640],[118,1590],[92,1540],...K.slice(s),[372,100],[398,50],[380,-10],[380,-300]]})();
const SH=shore([LAND],20,20,1160,1620,9),SO=shore([AFRICA,ASIA],0,0,1000,860,12);

// north of Zarahemla the text doesn't say where the river goes; running it to the east sea, above Mulek, is a guess
const SIDON=[[622,1222],[600,1188],[588,1150],[598,1115],[612,1080],[600,1040],[616,1004],[624,970],[612,945],[601,907],[598,870],[612,834],[648,808],[698,798],[750,804],[798,794],[840,769],[878,739],[912,717],[941,701]],
 SPRINGS=[[[622,1222],[596,1238],[562,1246]],[[622,1222],[640,1240],[642,1264]]];
const LAKES=[[660,215,46,18],[925,192,40,16],[985,226,28,12],[880,292,34,13],[560,334,26,10],[662,1470,27,15],[351,1368,24,13]];
// above 0 in a lake, falling away from its edge; the edges wander a little so no lake is a plain oval
const inLake=([a,c,r,q],x,y)=>{const u=(x-a)/r,v=(y-c)/q;return 1-Math.hypot(u,v)/(1+.1*Math.sin(Math.atan2(v,u)*3+a)+.05*Math.sin(Math.atan2(v,u)*5+c))};
const lakeAt=(x,y)=>{let m=-9;for(const L of LAKES)m=Math.max(m,inLake(L,x,y));return m};
const PEAKS=[[815,228,26,.62],[610,362,24,.6],[846,1160,20,.42],[282,1412,24,.55],[690,945,22,.42],[660,1172,24,.5],[385,215,30,.6],[400,170,28,.5],[640,150,26,.55],[690,170,30,.75],[740,150,26,.5],[350,470,34,.55],[500,480,26,.35],[262,1010,34,.75],[290,1055,30,.6],[300,965,34,.8],[340,882,28,.55],[272,900,28,.6],[600,1430,30,.7],[250,1330,30,.6],[930,1390,34,.7],[430,1500,30,.5],[720,1510,34,.5],[300,1582,34,.6],[560,1592,36,.7],[860,1580,34,.6],[1062,1478,34,.7],[1100,1562,32,.6],[985,1545,30,.5],[600,52,32,.6],[880,48,30,.55]];
const riverD=(x,y)=>segDist(SIDON,x,y);
const SEA=.5;
function landRaw(x,y){const d=SH(x,y);let h=.1+.32*sstep(0,70,d)+.18*sstep(60,220,d);const n=fbm(x*.021,y*.021),q=clamp(d/40,0,1);
 h+=(n-.45)*.8*q;
 // the land of Nephi stands high, behind a narrow strip of wilderness that runs from sea to sea
 h+=.62*sstep(1292,1345,y+(n-.5)*40)*clamp(d/45,0,1);
 const w=Math.exp(-(((y-1280-Math.sin(x*.012)*12)/30)**2));h+=w*q*(.45+1.1*noise(x*.032,y*.045));
 for(const[a,c,r,k]of PEAKS){const e=Math.hypot(x-a,y-c)/r;if(e<2.4)h+=k*Math.exp(-e*e*1.3)}
 const r=riverD(x,y);if(r<60)h=lerp(Math.min(h,.3),h,sstep(6,60,r));return Math.max(h,.09)}
const flat={};// towns stand on level ground
function landH(x,y){let h=landRaw(x,y);for(const k in flat){const[a,c,r,v]=flat[k],e=Math.hypot(x-a,y-c);if(e<r*1.7)h=lerp(v,h,sstep(r,r*1.7,e))}return h}
for(const[k,r]of Object.entries({zarahemla:52,bountiful:36,nephi:38,ammonihah:26,moroni:28,desolation:26,judea:24,moron:26,antionum:22,jershon:24,mulek:18,gid:18,manti:18,cumeni:18,nephihah:20,noah:18,shilom:20,refuge:0,gather:24,helam:20,shem:18,boaz:18,jordan:18,joshua:16})){const p=PLACES[k];if(p&&r)flat[k]=[p[1],p[2],r,landRaw(p[1],p[2])]}
function landY(x,y){const d=SH(x,y);if(d<0)return SEA-.05+(noise(x*.05,y*.05)-.5)*.05;const h=landH(x,y),Y=SEA-.05+(lerp(terr(h,.115),h,.93)+.05)*sstep(-1,11,d);
 // each lake lies level, and the ground comes down to it in an easy bank
 for(let i=0;i<LAKES.length;i++){const e=-inLake(LAKES[i],x,y);if(e<1.3)return e<=0?lakeY[i]:lerp(lakeY[i],Y,sstep(-.1,1.3,e))}return Y}
const lakeY=LAKES.map(([a,c,r,q])=>{let s=0,m=9;for(let i=0;i<16;i++){const h=landH(a+Math.cos(i*.393)*r*1.2,c+Math.sin(i*.393)*q*1.2);s+=h/16;m=Math.min(m,h)}return SEA+lerp(m,s,.3)-.03});
const yAt=(X,Z)=>landY(UX(X),UY(Z));
function landColor(x,y){const d=SH(x,y),n=fbm(x*.03+4,y*.03);if(d<0)return mixC('#4d8288','#2d5866',clamp(-d/60+(n-.5)*.7,0,1));if(lakeAt(x,y)>0)return hex('#4a858b');
 const h=landH(x,y);let k=mixC('#66783f','#8a8a4e',n*1.5-.3);
 k=V.mix(k,hex('#b39a62'),clamp((560-y)/170,0,1)*clamp(1.5-Math.abs(y-470)/150,0,1)*.65);// Desolation: a dry, open land
 k=V.mix(k,hex('#b3a468'),clamp((575-y)/110,0,1)*(.3+.16*n));// the land northward is a little paler and drier all over (Helaman 3:5-10)
 k=V.mix(k,hex('#55693c'),clamp((y-1290)/80,0,.6));k=V.mix(k,hex('#8b7450'),clamp((h-1.05)/.7,0,.75));k=V.mix(k,hex('#d2bd8a'),sstep(13,2,d)*.85);k=V.mix(k,hex('#c2b07c'),sstep(.45,.05,-lakeAt(x,y))*.6);
 return V.mul(k,.965+.05*fbm(x*.05+7,y*.05))}
function oldH(x,y){const d=SO(x,y);if(d<0)return-1;const n=fbm(x*.017+3,y*.017);const red=segDist([[165,240],[300,440],[400,600],[440,720]],x,y);const q=sstep(4,46,d);return .05+.3*q+n*.42*q+.55*Math.exp(-((red/38)**2))*(.5+n)*q}
const oldY=(x,y)=>{const h=oldH(x,y);return h<0?SEA-.05+(noise(x*.05,y*.05)-.5)*.05:SEA-.05+(lerp(terr(h,.115),h,.93)+.05)*sstep(-1,11,SO(x,y))};
function oldColor(x,y){const h=oldH(x,y),n=fbm(x*.03,y*.03+9);if(h<0)return mixC('#4d8288','#2d5866',clamp(-SO(x,y)/70+(n-.5)*.7,0,1));let k=mixC('#c9a86e','#a98a58',n*1.5-.3);if(x<230&&y<170)k=V.mix(k,hex('#8a8a50'),.6);k=V.mix(k,hex('#6f8048'),.85*Math.exp(-(((x-725)/62)**2)-(((y-610)/44)**2)));return V.mul(k,.965+.05*fbm(x*.05+7,y*.05))}

/* ---- buildings: early Mesoamerican in feeling, imagined rather than copied from any one place ---- */

// small stepped temple, front toward +z
function pyr(b,s=1,n=3,roof=REDP){b.at(0,0,0,()=>{for(let i=0;i<n;i++){const w=1.5-i*.36;b.box(0,i*.24,0,w,.18,w*.86,i%2?'#d8c698':PLASTERW,{taper:.94});b.box(0,i*.24+.17,0,w*.96,.075,w*.83,i%2?'#d1bd8c':REDP)}
 const t=n*.24,f=.645;b.box(0,0,f*.72,.36,t*.55,.5,'#cdb888');b.box(0,0,f*.5,.34,t,.34,'#dac99c');const w=1.5-(n-1)*.36;b.box(0,t,-.03,w*.68,.3,w*.5,'#efe3c4');b.box(0,t,w*.25-.03,.13,.22,.03,'#4d3323');b.box(0,t+.3,-.03,w*.78,.1,w*.6,roof,{taper:.8});b.box(0,t+.4,-.05,w*.5,.2,.07,PLASTERW)},0,s)}
// house of poles and plaster with a steep thatched roof
const hut=(b,x,y,z,s,ry)=>b.at(x,y,z,()=>{b.box(0,-.2,0,1,.28,.72,'#b79c70');b.box(0,.08,0,.86,.42,.58,'#d2bd90');b.box(0,.08,.295,.2,.32,.02,'#4d3323');b.box(0,.48,0,1.08,.5,.84,THATCH,{taper:.22,j:.14});b.box(0,.96,0,.3,.05,.1,'#7d6236')},ry,s);
const stakes=(b,P,h,gap=()=>0,c='#7a5a38')=>{for(let i=0;i<P.length;i++){const[a,z]=P[i],[e,f]=P[(i+1)%P.length],L=Math.hypot(e-a,f-z),n=Math.max(1,Math.round(L/.085));for(let k=0;k<n;k++){const x=lerp(a,e,k/n),q=lerp(z,f,k/n);if(gap(x,q))continue;const y=yAt(x,q);b.box(x,y-.08,q,.062,h+.08+(k%2)*.035,.062,c,{taper:.6,j:.12})}}};
const ringP=(cx,cz,rx,rz,n)=>Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*6.283)*rx,cz+Math.sin(i/n*6.283)*rz]);
const at=(id,f)=>{const p=PLACES[id];f(GX(p[1]),GZ(p[2]))};
function village(b,id,n,rad,{temple=0,seed=1,hs=.2,wall=0,dx=0,dz=0,tiers=3}={}){at(id,(X,Z)=>{const r=rng(seed*31+7);X+=dx;Z+=dz;if(temple)b.at(X,yAt(X,Z-.08)-.02,Z-.1,()=>pyr(b,temple,tiers));
 const put=[];for(let t=0;t<n*20&&put.length<n;t++){const a=r()*6.283,q=(temple?temple*.95:.08)+Math.sqrt(r())*(rad-(temple?temple*.95:.08)),x=X+Math.cos(a)*q,z=Z+Math.sin(a)*q*.9;if(temple&&Math.abs(x-X)<temple*.4&&z>Z)continue;if(put.some(p=>Math.hypot(p[0]-x,p[1]-z)<hs*1.12))continue;if(SH(UX(x),UY(z))<7||riverD(UX(x),UY(z))<9)continue;put.push([x,z]);hut(b,x,yAt(x,z),z,hs*(.85+r()*.3),Math.atan2(X-x,Z-z)+(r()-.5)*.6)}
 if(wall)stakes(b,ringP(X,Z,rad+.14,rad*.92+.14,20),wall,(x,z)=>z>Z&&Math.abs(x-X)<.13)})}
function rampTower(b,x,y,z,h=.6){for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.tube([[x+a*.13,y-.05,z+c*.13],[x+a*.09,y+h,z+c*.09]],[.022,.018],'#7a5a38',{seg:5});b.box(x,y+h,z,.28,.04,.28,'#94703f')}
const tents=(b,X,Z,n,rad,seed,c=['#d9c79c','#b9694a','#c9a45a','#8c9a74'])=>{const r=rng(seed);for(let i=0;i<n;i++){const a=i/n*6.283+r()*.4,q=i?rad*(.6+r()*.4):0,x=X+Math.cos(a)*q,z=Z+Math.sin(a)*q;b.at(x,yAt(x,z)-.02,z,()=>b.box(0,0,0,.26,.24,.3,c[i%c.length],{taper:.08}),r()*6)}};
function townOf(id,b){// towns that can be lost are carved apart, so they can come and go
 if(id==='moroni'){village(b,'moroni',9,.52,{temple:.3,seed:9,wall:.17,tiers:2,hs:.17});at('moroni',(X,Z)=>rampTower(b,X-.55,yAt(X-.55,Z+.45),Z+.45,.42))}
 if(id==='moronihah')village(b,'moronihah',8,.42,{temple:.28,seed:12,tiers:2,hs:.17});
 if(id==='ljer')village(b,'ljer',8,.4,{temple:.28,seed:14,tiers:2,hs:.17})}
function buildTowns(b){
 village(b,'zarahemla',34,1.12,{seed:3,hs:.19,wall:.15,dz:-.02});at('zarahemla',(X,Z)=>{b.at(X,yAt(X,Z),Z,()=>{b.box(0,-.05,.05,.95,.09,1.0,'#d9c899');b.at(0,.03,-.32,()=>pyr(b,.62,4));b.at(-.48,.02,.18,()=>pyr(b,.26,2,JADE),1.57);b.at(.48,.02,.18,()=>pyr(b,.26,2,JADE),-1.57)})});
 village(b,'bountiful',15,.72,{temple:.52,seed:4,tiers:4});village(b,'nephi',17,.76,{temple:.54,seed:5,tiers:4});
 village(b,'ammonihah',12,.55,{temple:.34,seed:6,wall:.16,hs:.17});village(b,'desolation',10,.5,{temple:.3,seed:7,wall:.17,hs:.17,tiers:2});village(b,'moron',10,.5,{temple:.44,seed:8,tiers:4,hs:.16});
 village(b,'judea',9,.45,{temple:.24,seed:10,wall:.16,hs:.17,tiers:2});village(b,'jershon',11,.5,{seed:11,hs:.2});
 [['noah',6,.34,1],['manti',7,.36,0],['cumeni',7,.36,1],['nephihah',7,.38,1],['mulek',7,.36,1],['gid',7,.36,1],['shilom',7,.38,0],['shem',6,.34,1],['boaz',6,.34,0],['jordan',6,.34,1],['joshua',5,.3,0]].forEach(([k,n,r,w],i)=>village(b,k,n,r,{temple:.22,seed:20+i,wall:w&&.14,hs:.16,tiers:2}));
 ['gideon','melek','minon','sidom','aaron','antiparah','zeezrom','omner','morianton','lehi','angola','jashon','ablom','teancum','shemlon','amulon','midian','middoni','anianti','siron'].forEach((k,i)=>village(b,k,5,.27,{seed:40+i,hs:.17}));
 // each of these places has a landmark of its own
 village(b,'antionum',7,.42,{seed:60,hs:.17,dx:.1,dz:.06});at('antionum',(X,Z)=>{const y=yAt(X-.05,Z-.2);b.box(X-.05,y-.03,Z-.2,.34,.3,.34,PLASTERW,{taper:.7});b.box(X-.05,y+.27,Z-.2,.13,.42,.13,'#d8c698');b.box(X-.05,y+.69,Z-.2,.2,.05,.2,REDP)});
 at('gather',(X,Z)=>{tents(b,X,Z,11,.45,3);stakes(b,ringP(X,Z,.62,.56,20),.17,(x,z)=>z>Z&&Math.abs(x-X)<.12)});at('beach',(X,Z)=>tents(b,X-.1,Z+.15,6,.34,5,['#8c3f32','#6d5138']));at('landing',(X,Z)=>tents(b,X,Z,5,.3,6));at('helam',(X,Z)=>{village(b,'helam',6,.36,{seed:63,hs:.18})});
 at('pass',(X,Z)=>{const L=[];for(let i=0;i<=7;i++)L.push([X-.85+i*.24,Z+.16+Math.sin(i)*.03]);for(let i=0;i<7;i++){const[a,c]=L[i],[e,f]=L[i+1];for(let k=0;k<3;k++){const x=lerp(a,e,k/3),z=lerp(c,f,k/3);if(Math.abs(x-X)<.12||SH(UX(x),UY(z))<2)continue;b.box(x,yAt(x,z)-.06,z,.062,.24,.062,'#7a5a38',{taper:.6})}}});
 at('hagoth',(X,Z)=>{const x=X-.3,z=Z-.18;b.at(x,SEA-.02,z,()=>boat(b,{mast:true}),1.2,.085);b.at(X+.12,yAt(X+.12,Z+.12)+.02,Z+.12,()=>{boat(b,{mast:false});for(const q of[-2,0,2])b.box(0,-.4,q,2.6,.4,.3,'#7a5a38')},.5,.07);hut(b,X+.42,yAt(X+.42,Z-.08),Z-.08,.2,-.5)});
 at('record',(X,Z)=>{b.ball(X,yAt(X,Z)+.02,Z-.1,.4,.26,.32,'#7b8a48',{seg:11,rows:6,rough:.15});b.box(X+.1,yAt(X,Z)+.2,Z+.08,.16,.09,.13,'#b9ae96')});
 at('weapons',(X,Z)=>{const y=yAt(X,Z);b.ball(X,y,Z,.34,.1,.26,'#7d5f3e',{seg:12,rows:5,rough:.2});for(let i=0;i<6;i++){const a=i*1.05;b.tube([[X+Math.cos(a)*.2,y+.02,Z+Math.sin(a)*.15],[X+Math.cos(a)*.34,y+.2,Z+Math.sin(a)*.26]],[.014,.012],'#6d4a2e',{seg:4})}});
}
const sampleP=(P,n)=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);return Array.from({length:n+1},(_,k)=>{const s=L.at(-1)*k/n;let i=1;while(i<P.length-1&&L[i]<s)i++;const t=(s-L[i-1])/(L[i]-L[i-1]),g=j=>P[clamp(j,0,P.length-1)];return[0,1].map(q=>cr(g(i-2)[q],g(i-1)[q],g(i)[q],g(i+1)[q],t))})};
function river(b,P,w){const Q=sampleP(P,P.length*14),n=Q.length;const E=Q.map((p,i)=>{const a=Q[Math.max(i-1,0)],c=Q[Math.min(i+1,n-1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l,ny=(c[0]-a[0])/l;let y=-9;for(const s of[-9,-4,0,4,9])y=Math.max(y,landY(p[0]+nx*s,p[1]+ny*s));return[p,nx,ny,y+.03]});
 for(let i=0;i<n-1;i++){const k=E.slice(i,i+2).flatMap(([p,nx,ny,y])=>[-1,1].map(s=>b.v(GX(p[0]+nx*w*s),y,GZ(p[1]+ny*w*s),V.mix(hex('#4f8f96'),hex('#4d8288'),sstep(12,-1,SH(p[0],p[1]))))));b.i.push(k[0],k[1],k[3],k[0],k[3],k[2])}}
function tray(b,x0,x1,z0,z1,Y,nx,nz){const side=P=>{const n=b.n;P.forEach(([x,z])=>{b.v(x,Y(x,z),z,hex('#7d5636'));b.v(x,-.35,z,hex('#5e3e27'))});for(let i=0;i<P.length-1;i++){const k=n+i*2;b.i.push(k,k+1,k+3,k,k+3,k+2)}},ln=(a,c,n)=>Array.from({length:n+1},(_,i)=>[lerp(a[0],c[0],i/n),lerp(a[1],c[1],i/n)]);
 side(ln([x0,z0],[x1,z0],nx));side(ln([x0,z1],[x1,z1],nx));side(ln([x0,z0],[x0,z1],nz));side(ln([x1,z0],[x1,z1],nz));const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;b.box(cx,-.6,cz,w+1.5,.3,d+1.5,'#6d4a2e');b.box(cx,-.85,cz,w+2.1,.27,d+2.1,'#57391f')}
// a round board of its own for the bonus story in New York, above the old world
const BONUS=[19.2,-10.4],bonusY=(x,z)=>.45+Math.max(0,fbm(x*.9+4,z*.9)-.45)*.4+1.05*Math.exp(-(((x-.7)/1.0)**2)-(((z+1.25)/.8)**2));
function bonusBoard(b){b.at(BONUS[0],0,BONUS[1],()=>{b.loft([{y:-.98,rx:3.35,sh:.7},{y:-.72,rx:3.4},{y:-.62,rx:3.2},{y:-.35,rx:3.1},{y:-.3,rx:2.95},{y:.4,rx:2.95}],'#6d4a2e',{seg:56,j:.02});b.disc(2.95,34,80,(x,z,r)=>[r>2.9?.4:lerp(.42,bonusY(x,z),sstep(2.9,2.3,Math.hypot(x,z))),V.mix(mixC('#6d8048','#a99a62',fbm(x*1.4,z*1.4)*1.5-.35),hex('#b59a55'),x<-.2&&x>-2&&z>.35&&z<1.55?.6:0)]);
 const Y=bonusY,q=rng(23),lf=['#b5652f','#c98a35','#a4472f','#7f8a45','#c2752f'];
 // the log house
 b.at(-1.35,Y(-1.35,-.65),-.65,()=>{for(let i=0;i<5;i++)b.box(0,i*.1-.04,0,.86-(i%2)*.04,.1,.6-(i%2)*.04,i%2?'#8a6240':'#7a5232');b.box(.1,.02,.3,.15,.3,.03,'#3b271a');b.box(-.24,.18,.3,.14,.13,.03,'#e2b458');for(const g of[-1,1])b.at(0,.44,g*.17,()=>b.box(0,0,0,1.0,.05,.46,'#6b5a48'),0,1,g*.62);b.box(-.5,-.04,0,.16,.86,.24,'#9a8f82')},.3);
 // a rail fence round the field
 const F=[[-2.0,.3],[-1.4,.36],[-.8,.28],[-.2,.36],[-.15,.95],[-.2,1.55],[-.8,1.62],[-1.4,1.56],[-1.95,1.5]];for(let i=0;i<F.length-1;i++){const[a,c]=F[i],[d,e]=F[i+1];b.box(a,Y(a,c)-.05,c,.05,.27,.05,'#7a5a38');for(const h of[.08,.17])b.tube([[a,Y(a,c)+h,c],[d,Y(d,e)+h,e]],[.018,.018],'#9a7a52',{seg:4})}for(let i=0;i<9;i++){const x=-1.75+(i%3)*.6,z=.66+Math.floor(i/3)*.34;b.loft([{y:Y(x,z)-.02,x,z,rx:.09},{y:Y(x,z)+.14,x,z,rx:.045},{y:Y(x,z)+.22,x,z,rx:.08}],'#d0b060',{seg:7})}
 // the hill, with the stone box near the top
 rock(b,.55,Y(.55,-.75)+.02,-.75,.13,.06,.1,4,'#9a9486');
 for(let i=0;i<150;i++){const a=q()*6.283,d=.5+Math.sqrt(q())*2.15,x=Math.sin(a)*d,z=Math.cos(a)*d;if((x<.25&&x>-2.2&&z>-.1)||Math.hypot(x+1.35,z+.65)<.8||Math.hypot(x-.75,z-.2)<.85||(x>.1&&x<1.0&&z>-1.1&&z<-.2)||q()<.42)continue;bush(b,x,Y(x,z)-.02,z,.2+q()*.15,pick(lf,i))}})}
function buildLand(){const b=new Build(),r=b.r;bonusBoard(b);
 {const x0=GX(48),x1=GX(1132),z0=GZ(28),z1=GZ(1606);b.field(x0,x1,z0,z1,270,390,(x,z)=>[yAt(x,z),landColor(UX(x),UY(z))],null,(x,z)=>SH(UX(x),UY(z))<0||lakeAt(UX(x),UY(z))>0);tray(b,x0,x1,z0,z1,yAt,120,160)}
 river(b,SIDON,5.5);SPRINGS.forEach(p=>river(b,p,3.2));
 buildTowns(b);
 const near=(x,y)=>Object.values(PLACES).some(p=>p[0]==='m'&&Math.hypot(p[1]-x,p[2]-y)<(p[3]==='Zarahemla'?66:p[3]==='Bountiful'||p[3]==='City of Nephi'?46:32));
 for(let i=0;i<6000;i++){const x=lerp(110,1124,r()),y=lerp(38,1596,r()),d=SH(x,y);if(d<9||lakeAt(x,y)>-.35||near(x,y))continue;if(riverD(x,y)<11)continue;const h=landH(x,y);if(h>1.75)continue;const n=noise(x*.022,y*.022),dry=clamp((570-y)/150,0,1)*clamp(1.5-Math.abs(y-470)/150,0,1);if(n<.4+dry*.35||r()>.62-dry*.5-clamp((575-y)/110,0,1)*(1-dry)*.24+(y>1290?.15:0))continue;
  const X=GX(x),Z=GZ(y),Y=landY(x,y)-.02;if(r()<.1)datePalmS(b,X,Y,Z,.32+r()*.16);else bush(b,X,Y,Z,.17+r()*.15,pick(['#54693a','#647a42','#4c6038','#73864a'],Math.floor(r()*4)))}
 {const x0=OX(0),x1=OX(1000),z0=OZ(0),z1=OZ(850),Y=(x,z)=>oldY(VX(x),VY(z));b.field(x0,x1,z0,z1,280,240,(x,z)=>[Y(x,z),oldColor(VX(x),VY(z))],null,(x,z)=>oldH(VX(x),VY(z))<0);tray(b,x0,x1,z0,z1,Y,90,80);
  const o=(id,f)=>{const p=PLACES[id];b.at(OX(p[1]),oldY(p[1],p[2]),OZ(p[2]),()=>f())};
  o('jerusalem',()=>{b.box(0,-.05,0,.8,.12,.7,'#c4a876');const q=rng(4);for(let i=0;i<16;i++)b.box((q()-.5)*.62,.06,(q()-.5)*.5,.12,.1+q()*.09,.12,pick(['#dcc69a','#cfb485','#e3d1a8'],i));b.box(.16,.06,-.1,.2,.32,.16,'#fbf4e2');b.box(.16,.38,-.1,.22,.03,.18,'#d39a35');for(const[x,z,w,d]of[[0,-.36,.84,.05],[0,.36,.84,.05],[-.4,0,.05,.74],[.4,0,.05,.74]])b.box(x,0,z,w,.2,d,'#c4a673')});
  const tn=(n,c)=>{for(let i=0;i<n;i++)b.at(Math.cos(i*2.1)*.24*(i?1:0),-.02,Math.sin(i*2.1)*.2*(i?1:0),()=>b.box(0,0,0,.26,.24,.3,c,{taper:.08}),i)};o('lemuel',()=>tn(4,'#6d5138'));o('bow',()=>tn(3,'#6d5138'));o('nahom',()=>{for(let i=0;i<5;i++)b.ball((i-2)*.14,.02,(i%2)*.12,.09,.07,.08,'#b39a78',{seg:7,rows:4,rough:.3})});
  o('oldbountiful',()=>{b.at(-.02,.04,.1,()=>{boat(b,{mast:true})},.7,.08);const q=rng(7);for(let i=0;i<16;i++){const x=(q()-.5)*1.5,z=-.25-q()*.6;b.at(0,0,0,()=>datePalmS(b,x,-.03,z,.3+q()*.14))}});
  o('tower',()=>{for(let i=0;i<6;i++)b.cyl(0,i*.17,0,.42-i*.06,.17,i%2?'#b98a58':'#c99c66',{seg:14,taper:.95});b.at(.05,1.02,0,()=>b.box(0,0,0,.09,.09,.12,'#a87a4a'),.4)});
  o('shelem',()=>{b.ball(0,-.1,0,.6,1.0,.52,'#a08a62',{seg:10,rows:7,rough:.2});for(let i=0;i<8;i++)b.ball(.06+Math.cos(i)*.1,.92,Math.sin(i)*.09,.022,.022,.022,'#fff3c8',{seg:6,rows:4,glow:.9,j:0})});
  // the sweep of Lehi's road, marked with small pegs
  const RD=[[161,150],[165,255],[230,400],[345,515],[453,663],[590,618],[725,632]];sampleP(RD,46).forEach(([x,y])=>{if(oldH(x,y)>0)b.ball(OX(x),oldY(x,y)+.03,OZ(y),.045,.045,.045,'#8c3027',{seg:6,rows:4})})}
 return b}
const datePalmS=(b,x,y,z,h)=>{b.tube([[x,y-.03,z],[x+h*.08,y+h,z]],[h*.07,h*.045],'#80664a',{seg:5});for(let k=0;k<7;k++){const a=k*.9,q=h*.46;b.tube([[x+h*.08,y+h,z],[x+h*.08+Math.cos(a)*q*.6,y+h*1.12,z+Math.sin(a)*q*.6],[x+h*.08+Math.cos(a)*q,y+h*.86,z+Math.sin(a)*q]],[h*.03,h*.06,h*.01],'#6d8045',{seg:4})}};
// where a story's place stands on the table
const spot=id=>{const p=PLACES[id];return p[0]==='b'?[BONUS[0]+p[1],bonusY(p[1],p[2]),BONUS[1]+p[2]]:p[0]==='m'?[GX(p[1]),landY(p[1],p[2]),GZ(p[2])]:[OX(p[1]),oldY(p[1],p[2]),OZ(p[2])]};
// the Jaredite places, which the text leaves open, share the old-world block
Object.assign(PLACES.tower,{0:'l',1:446,2:118});Object.assign(PLACES.shelem,{0:'l',1:925,2:290});Object.assign(PLACES.barges,{0:'l',1:935,2:590});

/* ---- carved pieces that move over the map ---- */
const base=(b,w=.34)=>{b.cyl(0,0,0,w,.07,'#6d4a2e',{seg:18});b.cyl(0,.07,0,w*.88,.03,'#8a6240',{seg:18})};
const group=(L,w)=>{const b=new Build();base(b,w);L.forEach(([x,z,ry,o])=>nephite(b,x,.1,z,ry,o));return b};
const GUARD={robe:'#7d5a3a',band:'#a4472f',hair:'#2e2119',beard:false},CAPT={robe:'#cdb98a',mantle:'#8c3f32',band:'#4f8673',collar:JADE,hair:'#33241a'};
const PIECES={
 teach:()=>group([[0,0,0,{robe:'#e2d4b2',mantle:'#4f7f78',band:'#a4472f',collar:JADE,R:[-.42,1.72,.22],L:[.24,1.02,.3]}]],.34),
 record:()=>{const b=group([[0,0,0,{robe:'#b99a68',mantle:'#5a4534',collar:JADE,R:[-.12,1.02,.32],L:[.14,1.02,.32],nod:.25}]],.34);b.box(0,1.08,.36,.3,.04,.22,'#d39a35');return b},
 vision:()=>{const b=group([[-.2,.1,.9,{robe:'#8b5a3c',mantle:'#a08a63',pose:'kneel',lean:.25,R:[-.05,.85,.5],L:[.05,.85,.5],nod:-.25}],[.24,-.06,-.5,{robe:'#f8f2e4',mantle:'#eadfc4',plain:1,R:[-.3,1.2,.3],L:[.3,1.2,.3],s:1.1}]],.48);for(let i=0;i<9;i++){const a=(i-4)*.3;b.tube([[.24+Math.sin(a)*.34,1.5+Math.cos(a)*.34,-.3],[.24+Math.sin(a)*.72,1.5+Math.cos(a)*.72,-.34]],[.025,.006],'#dcae52',{seg:5,glow:.5})}return b},
 savior:()=>{const b=new Build();base(b);person(b,0,.1,0,0,{...CHRISTW,s:1.08,R:[-.5,1.15,.3],L:[.5,1.15,.3]});for(let i=0;i<9;i++){const a=(i-4)*.33;b.tube([[Math.sin(a)*.36,1.62+Math.cos(a)*.36,-.2],[Math.sin(a)*.8,1.62+Math.cos(a)*.8,-.24]],[.025,.006],'#dcae52',{seg:5,glow:.5})}return b},
 baptism:()=>{const b=group([[-.2,0,1.2,{robe:'#e2d4b2',mantle:'#4f7f78',collar:JADE,R:[-.1,1.6,.25],L:[.1,1.0,.4]}],[.22,.04,-1.3,{robe:'#f0e6cf',R:[-.05,1.15,.25],L:[.05,1.15,.25]}]],.46);b.cyl(0,.1,0,.42,.1,'#4f8f96',{seg:18});return b},
 trek:()=>group([[-.25,.06,.15,{robe:'#6d5138',mantle:'#a08a63',R:[-.3,1.1,.3]}],[.08,-.05,.05,{robe:'#5f6a72',veil:'#d8ccb0',beard:false}],[.34,.12,-.1,{robe:'#a98443',beard:false,s:.66}]],.48),
 sail:()=>{const b=new Build();b.at(0,.1,0,()=>{boat(b,{mast:true});const n=b.n;for(let i=0;i<=6;i++)for(let k=0;k<=5;k++)b.v(lerp(-1.5,1.5,i/6),4.6-k*.62,.5+Math.sin(i/6*3.14)*.6*Math.sin(k/5*2.6+.3),hex(i===3?'#a4472f':'#e0cfa4'));for(let i=0;i<6;i++)for(let k=0;k<5;k++){const c=n+i*6+k;b.i.push(c,c+1,c+7,c,c+7,c+6)}},.7,.3);return b},
 build:()=>{const b=group([[-.24,0,.7,{robe:'#8b5a3c',band:'#e0cfa4',R:[-.1,1.35,.4],L:[.15,1.1,.4]}],[.26,.05,-.6,{robe:'#b99a68',band:'#a4472f',R:[-.2,1.0,.35],L:[.2,1.0,.35]}]],.5);b.box(.02,.1,.02,.24,.5,.24,PLASTERW);return b},
 captive:()=>{const b=group([[-.2,0,.2,{robe:'#8d7456',R:[-.05,.95,.26],L:[.05,.95,.26],nod:.25}],[.2,.03,-.2,{robe:'#6d5138',R:[-.05,.95,.26],L:[.05,.95,.26],nod:.25,beard:false,long:1}]],.44);for(let i=0;i<9;i++){const a=(i-4)*.36;b.tube([[Math.sin(a)*.42,.1,-Math.cos(a)*.42],[Math.sin(a)*.42,1.5,-Math.cos(a)*.42]],[.022,.018],'#6d4a2e',{seg:5})}return b},
 stand:()=>{const b=group([[0,0,0,{...CAPT,R:[-.34,1.35,.2],L:[.3,1.0,.25]}]],.34);b.tube([[-.34,.1,.2],[-.34,2.5,.2]],[.025,.02],'#6d4a2e',{seg:5});b.box(-.02,1.98,.2,.62,.44,.025,'#efe3c4');for(const y of[2.08,2.2,2.32])b.box(-.02,y,.216,.44,.03,.004,'#6b3a22');return b},
 battle:()=>{const b=new Build();base(b,.54);const A=(x,z,ry,o)=>soldier(b,x,.1,z,ry,{shield:'hand',sword:.6,R:[-.26,1.66,.24],L:[.2,1.08,.4],swing:[.1,1,.1],crestN:3,skin:SKINS[1],step:.1,...o});A(-.3,0,1.35,{metal:'#c9963f',cloth:'#3f6f78',face:'#3f6f78',sash:'#6d3a2a',cape:'#efe4c8',beard:true});A(.3,0,-1.35,{metal:'#6b4a36',cloth:'#8c3f32',face:'#a4472f',crest:['#a4472f','#2e2119'],skin:SKINS[3]});return b},
 liberty:()=>{const b=new Build();base(b);soldier(b,0,.1,0,0,{...MORONI,s:1.06,shield:'back',sword:.7,R:[-.4,1.62,.24],swing:[-.35,1,.1],L:[.36,1.3,.28],crestL:.28});b.tube([[.39,.1,.3],[.39,2.75,.3]],[.025,.02],'#6d4a2e',{seg:5});b.box(.75,2.2,.3,.68,.5,.025,'#efe3c4');for(const y of[2.32,2.44,2.56])b.box(.75,y,.316,.5,.03,.004,'#6b3a22');return b}};
PIECES.joseph=()=>{const b=new Build();base(b);b.at(0,.1,0,()=>{settler(b,{...JOSEPHS,R:[-.09,1.06,.42],L:[.09,1.06,.42],nod:.12});plateStack(b,0,1.1,.44,{gold:1})});return b};
const PIECE_SIZE={sail:.95};
// an army's march, laid over the land like a painted rod with a point
function marchPiece(d,side){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const L=p.getTotalLength(),n=Math.max(4,Math.round(L/9)),Q=Array.from({length:n+1},(_,i)=>{const q=p.getPointAtLength(L*i/n);return[GX(q.x),landY(q.x,q.y)+.17,GZ(q.y)]});for(let k=0;k<3;k++)for(let i=1;i<n;i++)Q[i][1]=Math.max(Q[i][1],(Q[i-1][1]+Q[i+1][1])/2);
 const b=new Build(),c=side==='L'?'#b03a28':'#2f6a9a';b.tube(Q.slice(0,-1),Q.slice(0,-1).map(()=>.06),c,{seg:7,j:0});const a=Q[n-2],e=Q[n],v=V.norm(V.sub(e,a));b.tube([V.sub(e,V.mul(v,.3)),V.add(e,V.mul(v,.06))],[.17,.008],c,{seg:9,j:0});return b}
function firePiece(){const b=new Build(),p=PLACES.zarahemla,r=rng(3);for(let i=0;i<34;i++){const a=r()*6.283,q=Math.sqrt(r())*.95,x=GX(p[1])+Math.cos(a)*q,z=GZ(p[2])+Math.sin(a)*q*.9,y=yAt(x,z)+.1+r()*.12,s=.6+r();b.loft([{y,x,z,rx:.05*s},{y:y+.12*s,x,z,rx:.075*s},{y:y+.42*s,x:x+.03,z,rx:.005}],r()>.4?'#efa23f':'#d8622c',{seg:6,glow:.85})}return b}
function moundPiece(){const b=new Build(),p=PLACES.moronihah;b.at(GX(p[1]),landY(p[1],p[2])-.15,GZ(p[2]),()=>{b.ball(0,0,0,.85,1.5,.75,'#83704e',{seg:11,rows:9,rough:.22});b.ball(.45,0,.25,.5,.7,.45,'#7a6a48',{seg:9,rows:6,rough:.25});b.ball(-.5,0,.1,.45,.6,.4,'#8a7654',{seg:9,rows:6,rough:.25})});return b}
function floodPiece(id,rx,rz,dx=0){const b=new Build(),p=PLACES[id],y=Math.max(...[[0,0],[1,0],[-1,0],[0,1],[0,-1]].map(([a,c])=>{const x=p[1]+a*rx*30,z=p[2]+c*rz*30;return SH(x,z)<0?0:landY(x,z)}))+.05;b.loft([{y:SEA-.1,x:GX(p[1])+dx,z:GZ(p[2]),rx,rz},{y,x:GX(p[1])+dx,z:GZ(p[2]),rx:rx*.98,rz:rz*.98}],'#4a858b',{seg:30,fold:.06,nf:5});return b}
