// Towns on the Holy Land map. Each stands on a small carved mound and has a landmark of its own.
// Sizes are far larger than life so they can be read; 1 unit is about 10 km.
const STONE=['#dcc69a','#cfb485','#e3d1a8','#c4a876'],BASALT=['#8b8375','#7a7368','#9c9281','#a89a80'],PLASTER=['#efe3c8','#e3d3ae','#d9c69c','#f3ead6'];
function mound(b,x,z,rx,rz=rx,c='#b79c68'){let y=-9;for(let i=0;i<13;i++){const a=i*.5236,q=i<12?.85:0;y=Math.max(y,landYat(x+Math.cos(a)*rx*q,z+Math.sin(a)*rz*q))}y+=.03;b.loft([{y:y-1.1,x,z,rx:rx*1.5,rz:rz*1.5,sh:.8},{y:y-.09,x,z,rx:rx*1.14,rz:rz*1.14,sh:.92},{y,x,z,rx,rz}],c,{seg:30,fold:.03,nf:7,j:.02});return y}
const landYat=(x,z)=>landY(x/9.4+35.35,32.45-z/11.1);
// a packed quarter of houses; keep(x,z) leaves room for streets and landmarks
function quarter(b,rx,rz,n,pal,{s=.105,seed=5,keep=()=>true,dome=.12}={}){const r=rng(seed),P=[];for(let t=0;t<n*14&&P.length<n;t++){const a=r()*6.283,q=Math.sqrt(r()),x=Math.cos(a)*rx*q,z=Math.sin(a)*rz*q;if(!keep(x,z)||P.some(p=>Math.abs(p[0]-x)<s*1.12&&Math.abs(p[1]-z)<s*1.12))continue;P.push([x,z]);
 const c=pick(pal,Math.floor(r()*4)),h=s*(.75+r()*.75),w=s*(.85+r()*.3),d=s*(.85+r()*.3);b.at(x,0,z,()=>{b.box(0,-.05,0,w,h+.05,d,c);b.box(0,h,0,w*1.08,s*.09,d*1.08,'#b08a58',{j:.1});b.box(w*.12,0,d/2+.002,s*.22,s*.42,.008,'#4a3424');if(r()>.62)b.box(-w*.18,h+s*.08,-d*.1,w*.5,s*.4,d*.55,c);else if(r()<dome)b.ball(0,h+s*.06,0,w*.34,s*.28,w*.34,c,{seg:8,rows:5})},(r()-.5)*.35)}}
// town wall through points, with a tower at each corner and between
function rampart(b,P,h,c='#c9ad78',{w=.05,tw=.1,close=true,gap=()=>false}={}){const n=P.length;for(let i=0;i<(close?n:n-1);i++){const a=P[i],e=P[(i+1)%n],L=Math.hypot(e[0]-a[0],e[1]-a[1]),ry=Math.atan2(e[0]-a[0],e[1]-a[1]),m=Math.max(1,Math.round(L/.24));for(let k=0;k<m;k++){const t=(k+.5)/m,x=lerp(a[0],e[0],t),z=lerp(a[1],e[1],t);if(!gap(x,z))b.at(x,-.12,z,()=>{b.box(0,0,0,w,h+.12,L/m+.01,c);b.box(0,h+.12,0,w*1.3,.018,L/m+.01,'#dcc393')},ry)}b.at(a[0],-.12,a[1],()=>{b.box(0,0,0,tw,h*1.35+.12,tw,c);b.box(0,h*1.35+.12,0,tw*1.2,.025,tw*1.2,'#e0c999')},ry)}}
const ring=(rx,rz,n,o=0)=>Array.from({length:n},(_,i)=>[Math.cos(o+i/n*6.283)*rx,Math.sin(o+i/n*6.283)*rz]);
// a small columned temple facing +z
function shrine(b,x,z,ry,s,roof='#b8623f'){b.at(x,0,z,()=>{for(let i=0;i<3;i++)b.box(0,i*.05,0,.9-i*.07,.055,1.25-i*.07,'#e3d6b6');b.box(0,.15,-.08,.52,.46,.82,'#eadfc4');for(const g of[-1,1])for(let i=0;i<5;i++)b.cyl(g*.33,.15,-.48+i*.24,.036,.46,'#f7f0de',{seg:7});for(const g of[-.11,.11])b.cyl(g,.15,.48,.036,.46,'#f7f0de',{seg:7});b.box(0,.61,0,.8,.06,1.12,'#f3ead6');const n=b.n;for(const Z of[.56,-.56])for(const[X,Y]of[[-.42,.67],[.42,.67],[0,.9]])b.v(X,Y,Z,hex(roof),Z>0?1.1:.9);b.i.push(n,n+1,n+2,n+3,n+5,n+4,n,n+2,n+5,n,n+5,n+3,n+1,n+4,n+5,n+1,n+5,n+2)},ry,s)}
const datePalm=(b,x,z,h=.3,y=0)=>{b.tube([[x,y-.03,z],[x+h*.06,y+h,z]],[h*.07,h*.045],'#80664a',{seg:5});for(let k=0;k<7;k++){const a=k*.9,q=h*.42;b.tube([[x+h*.06,y+h,z],[x+h*.06+Math.cos(a)*q*.6,y+h*1.1,z+Math.sin(a)*q*.6],[x+h*.06+Math.cos(a)*q,y+h*.84,z+Math.sin(a)*q]],[h*.035,h*.06,h*.01],'#6d7f42',{seg:4,j:.12})}};
const skiff=(b,x,y,z,ry,s=.045)=>b.at(x,y,z,()=>{boat(b,{mast:false});b.tube([[0,.2,.3],[0,4.4,.3]],[.12,.08],'#7a5030',{seg:5});b.tube([[-1.5,4,.3],[1.5,4,.3]],[.09,.09],'#7a5030',{seg:4});b.box(0,2.1,.32,2.6,1.9,.06,'#e3d3a8')},ry,s);
const mole=(b,P,y,w=.07)=>{for(let i=0;i<P.length-1;i++){const[a,c]=[P[i],P[i+1]],L=Math.hypot(c[0]-a[0],c[1]-a[1]);b.at((a[0]+c[0])/2,y-.15,(a[1]+c[1])/2,()=>b.box(0,0,0,w,.2,L+w*.6,'#c9b283'),Math.atan2(c[0]-a[0],c[1]-a[1]))}};

function jerusalemTown(b){const[x,z]=LL(35.222,31.775),y=mound(b,x,z,.92,.84,'#b3965f');b.at(x,y,z,()=>{
  // outline of the city, taken from the Jerusalem map and drawn in to fit
  const T=(p)=>[(p[0]+3.1)*.105,(p[1]-2.6)*.078],W=[...W1.map(T)],N=[[-5,1.35],[-4.7,-1.8],[-3.4,-3.7],[-1.5,-3.1]].map(T),tm=[T([0,0])[0]-.02,T([0,0])[1]+.02],inT=(X,Z)=>Math.abs(X-tm[0])<.245&&Math.abs(Z-tm[1])<.275;
  rampart(b,W,.13,'#cdb07a',{close:false,tw:.085,gap:(X,Z)=>inT(X,Z)});rampart(b,N,.12,'#c4a670',{close:false,tw:.08});
  quarter(b,.62,.62,190,STONE,{s:.066,seed:11,keep:(X,Z)=>(inPoly(W,X,Z)||inPoly([...N,T([-1.5,1])],X,Z))&&!inT(X,Z)&&!(X<-.36&&Z<.12&&Z>-.14)});
  // the temple on its great platform
  b.at(tm[0],0,tm[1],()=>{b.box(0,-.2,0,.42,.38,.5,'#d9c08c',{j:.02});b.box(0,.18,0,.44,.02,.52,'#ecdcb2');for(const g of[-1,1])for(let i=0;i<9;i++)b.cyl(g*.195,.2,-.215+i*.054,.0085,.055,'#f7f0de',{seg:5});for(const g of[-1,1]){b.box(g*.19,.255,0,.05,.014,.48,'#a9553a');b.box(0,.2,g*.225,.36,.07,.045,'#e6d5ab');b.box(0,.27,g*.225,.38,.014,.055,'#a9553a')}
   b.box(-.01,.2,0,.25,.05,.2,'#e6d5ab');b.box(-.035,.2,0,.1,.42,.17,'#fbf4e2',{j:.01});b.box(-.085,.2,0,.1,.34,.12,'#f5ecd6',{j:.01});b.box(.0175,.22,0,.008,.26,.06,'#e0a53c');b.box(-.035,.62,0,.115,.022,.185,'#e0a53c');b.box(-.09,.54,0,.11,.018,.135,'#e0a53c');for(let i=0;i<4;i++)b.box(-.035,.64,-.07+i*.046,.09,.02,.014,'#e8b850');b.box(.08,.25,0,.045,.03,.045,'#a58a62')});
  b.at(tm[0]-.15,0,tm[1]-.33,()=>{b.box(0,-.1,0,.17,.27,.12,'#c3a570');for(const g of[-1,1])for(const k of[-1,1])b.box(g*.08,-.1,k*.055,.045,.36+(g>0&&k>0)*.05,.045,'#d2b684')});
  // Herod's palace and towers on the west
  b.at(-.44,0,-.02,()=>{b.box(0,0,0,.12,.1,.2,'#dcc393');b.box(0,.1,0,.13,.015,.21,'#a9553a');for(let i=0;i<3;i++)b.box(-.03+i*.05,0,-.14,.045,.25-i*.035,.045,'#e3d1a8')})},0,1.38);
 // olive trees on the Mount of Olives, across the Kidron
 const r=rng(8),ox=x+1.02,oy=y-.2;b.ball(ox,oy,z,.17,.24,.6,'#9a9458',{seg:14,rows:9,rough:.08});for(let i=0;i<30;i++){const u=(r()-.5)*1.5,v=(r()-.5)*1.3,X=ox+u*.17,Z=z+v*.6,h=1-u*u-v*v;if(h>.12)bush(b,X,oy+.24*Math.sqrt(h)-.02,Z,.09+r()*.04,r()>.5?'#5f7040':'#6d7a45')}}

function buildTowns(b){jerusalemTown(b);const T=Object.fromEntries(TOWNS.map(t=>[t[0],LL(t[1],t[2])])),town=(n,rx,rz,f,c)=>{const[x,z]=T[n],y=mound(b,x,z,rx,rz,c);b.at(x,y,z,()=>f(x,y,z))};
 town('Bethlehem',.3,.24,()=>{quarter(b,.27,.21,17,STONE,{seed:3,s:.092});for(let i=0;i<4;i++)sheep(b,.3+i*.06,0-.03,.17-(i%2)*.07,i,.085)});
 town('Bethany',.2,.17,()=>{quarter(b,.17,.14,8,STONE,{seed:7,s:.085});datePalm(b,.17,.1,.2)});
 town('Hebron',.36,.3,()=>{b.box(-.05,-.05,-.04,.3,.26,.19,'#d6bd88');for(let i=0;i<7;i++)for(const g of[-1,1])b.box(-.18+i*.043,.02,-.04+g*.098,.018,.17,.012,'#c4a870');b.box(-.05,.21,-.04,.32,.025,.21,'#e6d5ab');quarter(b,.33,.27,19,STONE,{seed:9,s:.088,keep:(x,z)=>Math.abs(x+.05)>.21||Math.abs(z+.04)>.16})});
 town('Jericho',.38,.32,()=>{b.at(-.12,0,-.08,()=>{b.box(0,0,0,.3,.13,.2,'#e6d5ab');b.box(0,.13,0,.32,.02,.22,'#a9553a');for(let i=0;i<6;i++)b.cyl(-.125+i*.05,0,.125,.011,.11,'#f7f0de',{seg:6});b.box(0,.11,.125,.29,.02,.04,'#f3ead6');b.box(.0,.006,.2,.2,.008,.09,'#4f8b92')});quarter(b,.33,.28,15,STONE,{seed:13,s:.085,keep:(x,z)=>x>.08||z>.2});const r=rng(4);for(let i=0;i<19;i++){const a=r()*6.283,q=.36+r()*.2,X=Math.cos(a)*q,Z=Math.sin(a)*q;const[x,z]=T.Jericho;datePalm(b,X,Z,.2+r()*.12,Math.min(0,landYat(x+X,z+Z)-0+0>9?0:0))}});
 town('Sychar',.25,.2,()=>{quarter(b,.22,.17,12,STONE,{seed:15,s:.088,keep:(x,z)=>x>-.17||z<.05});b.cyl(-.2,0,.13,.035,.04,'#b3a48a',{seg:10});b.cyl(-.2,.036,.13,.025,.008,'#2a221c',{seg:10})});
 town('Samaria',.32,.27,()=>{shrine(b,-.03,-.04,.3,.3);rampart(b,ring(.31,.26,9,.2),.07,'#cdb07a',{tw:.06,w:.035});quarter(b,.27,.22,15,STONE,{seed:17,s:.075,keep:(x,z)=>Math.hypot(x+.03,z+.04)>.2})});
 town('Nazareth',.28,.23,()=>{quarter(b,.25,.2,15,STONE,{seed:19,s:.086});bush(b,.27,0,.12,.12,'#6d7a45');bush(b,-.26,0,.1,.13,'#6d7a45')});
 town('Cana',.18,.15,()=>quarter(b,.16,.13,7,STONE,{seed:21,s:.082}));
 town('Capernaum',.33,.2,()=>{b.at(.02,0,-.03,()=>{b.box(0,0,0,.17,.15,.2,'#e9dcbd');for(let i=0;i<4;i++)b.cyl(-.066+i*.044,0,.115,.011,.14,'#f7f0de',{seg:6});b.box(0,.15,.01,.19,.02,.24,'#b8623f')});quarter(b,.3,.17,17,BASALT,{seed:23,s:.08,keep:(x,z)=>Math.abs(x-.02)>.14||Math.abs(z+.02)>.17})},'#a3925f');
 town('Bethsaida',.24,.17,()=>quarter(b,.21,.15,10,BASALT,{seed:25,s:.08}),'#a3925f');
 town('Tiberias',.27,.34,()=>{b.at(-.08,0,-.12,()=>{b.box(0,0,0,.2,.2,.18,'#e6d5ab');b.box(0,.2,0,.22,.025,.2,'#d39a35');for(const g of[-1,1])b.box(g*.09,0,.08,.05,.28,.05,'#dcc393')});rampart(b,[[.2,-.32],[-.24,-.28],[-.27,.2],[.12,.33]],.09,'#b9a27a',{close:false,tw:.065,w:.035});quarter(b,.23,.29,17,[...BASALT.slice(2),...PLASTER.slice(1,3)],{seed:27,s:.08,keep:(x,z)=>Math.hypot(x+.08,z+.12)>.18})});
 town('Caesarea Philippi',.33,.27,()=>{shrine(b,-.1,-.08,.2,.36);b.ball(-.1,.05,-.36,.32,.3,.13,'#b08a62',{seg:11,rows:7,rough:.2});b.ball(-.2,.08,-.25,.07,.09,.03,'#2a211b',{seg:8,rows:5,j:0});quarter(b,.3,.24,13,PLASTER,{seed:29,s:.082,keep:(x,z)=>x>.1||z>.17})},'#9a9458');
 town('Damascus',.66,.5,()=>{rampart(b,ring(.6,.42,14),.12,'#cdb07a',{tw:.09});shrine(b,-.16,-.14,Math.PI/2,.34);for(let i=0;i<15;i++)for(const g of[-1,1])b.cyl(-.5+i*.072,0,.08+g*.04,.0095,.09,'#f7f0de',{seg:5});for(const g of[-1,1])b.box(.0,.09,.08+g*.04,1.04,.014,.024,'#efe3c8');quarter(b,.54,.36,60,PLASTER,{seed:31,s:.08,keep:(x,z)=>Math.abs(z-.08)>.11&&Math.hypot(x+.16,z+.14)>.24});const[x,z]=T.Damascus,y=landYat(x,z),r=rng(6);for(let i=0;i<80;i++){const a=r()*6.283,q=.76+r()*.42,X=Math.cos(a)*q,Z=Math.sin(a)*q*.8;if(x+X>LX(36.42))continue;bush(b,X,landYat(x+X,z+Z)-mdY(x,z,.66,.5),Z,.13+r()*.07,r()>.4?'#5d7a3f':'#6f8a48')}});
 town('Caesarea',.42,.52,(x,y,z)=>{shrine(b,-.1,-.06,-Math.PI/2,.4);rampart(b,[[.02,-.5],[.36,-.36],[.4,.2],[.14,.5]],.1,'#cdb07a',{close:false,tw:.075,w:.04});
   for(let i=0;i<4;i++)b.at(-.12,0,.36,()=>b.loft([{y:i*.03,rx:.15-i*.0+i*.012},{y:.03+i*.03,rx:.15+i*.012},{y:.03+i*.03,rx:.13+i*.012},{y:i*.03,rx:.13+i*.012}],'#e6d5ab',{seg:14,t0:-.2,t1:3.4,cap:false}));quarter(b,.37,.46,34,PLASTER,{seed:33,s:.082,keep:(X,Z)=>Math.hypot(X+.1,Z+.06)>.25&&Math.hypot(X+.12,Z-.36)>.21&&X>-.24});
   // aqueduct from the north
   for(let i=0;i<9;i++){b.box(.06+i*.006,-.1,-.55-i*.085,.03,.2,.022,'#c9ad78')}b.box(.085,.1,-.9,.035,.025,.78,'#d9c08c')});
 {const[x,z]=T.Caesarea,s=G0-.05;mole(b,[[x-.3,z-.32],[x-.66,z-.28],[x-.76,z-.04],[x-.68,z+.1]],s);mole(b,[[x-.32,z+.26],[x-.58,z+.24]],s);b.box(x-.68,s,z+.1,.07,.3,.07,'#efe3c8');b.ball(x-.68,s+.34,z+.1,.03,.05,.03,'#efa23f',{seg:6,rows:4,glow:.9});skiff(b,x-.5,s-.01,z-.08,.6);skiff(b,x-.42,s-.01,z+.08,2.2);skiff(b,x-1.05,s-.01,z+.35,1.2,.055)}
 town('Joppa',.3,.3,()=>{quarter(b,.27,.27,20,PLASTER,{seed:35,s:.085});datePalm(b,.27,.14,.22)});{const[x,z]=T.Joppa,s=G0-.05;mole(b,[[x-.26,z+.2],[x-.46,z+.06],[x-.44,z-.12]],s,.05);skiff(b,x-.36,s-.01,z-.0,.4);skiff(b,x-.72,s-.01,z-.2,2)}
 town('Tyre',.36,.32,()=>{rampart(b,ring(.34,.3,11),.12,'#c4a670',{tw:.08,w:.04});shrine(b,.02,-.04,-1.2,.28);quarter(b,.29,.25,24,PLASTER,{seed:37,s:.078,keep:(x,z)=>Math.hypot(x-.02,z+.04)>.18})});{const[x,z]=T.Tyre,s=G0-.05;mole(b,[[x-.32,z-.22],[x-.56,z-.12],[x-.58,z+.06]],s,.05);skiff(b,x-.46,s-.01,z+.1,.9);skiff(b,x-.9,s-.01,z+.25,2.4,.055)}
 // smaller places named in the New Testament
 town('Magdala',.17,.13,()=>quarter(b,.15,.11,7,BASALT,{seed:41,s:.075}),'#a3925f');town('Chorazin',.17,.13,()=>quarter(b,.15,.11,7,BASALT,{seed:43,s:.075}),'#a3925f');
 town('Nain',.18,.14,()=>{quarter(b,.16,.12,7,STONE,{seed:45,s:.08});bush(b,.18,0,.06,.11,'#6d7a45')});town('Emmaus',.17,.14,()=>{quarter(b,.15,.12,7,STONE,{seed:47,s:.08});datePalm(b,-.17,.08,.18)});
 town('Gadara',.27,.22,()=>{shrine(b,-.06,-.04,Math.PI/2,.25);quarter(b,.24,.19,11,BASALT,{seed:49,s:.076,keep:(x,z)=>Math.hypot(x+.06,z+.04)>.17})});
 town('Sidon',.32,.27,()=>{rampart(b,ring(.3,.25,10),.1,'#c4a670',{tw:.07,w:.035});quarter(b,.26,.21,20,PLASTER,{seed:51,s:.078})});{const[x,z]=T.Sidon,s=G0-.05;mole(b,[[x-.34,z-.14],[x-.54,z-.06],[x-.54,z+.1]],s,.05);skiff(b,x-.44,s-.01,z+.12,.8)}
 town('Ptolemais',.28,.25,()=>{rampart(b,ring(.26,.23,9),.1,'#cdb07a',{tw:.07,w:.035});quarter(b,.22,.19,15,PLASTER,{seed:53,s:.078})});
 town('Gaza',.3,.26,()=>{rampart(b,ring(.28,.24,10),.1,'#cdb07a',{tw:.07,w:.035});quarter(b,.24,.2,17,STONE,{seed:55,s:.08});datePalm(b,.32,.12,.22);datePalm(b,.27,.24,.18)});
 town('Azotus',.25,.21,()=>{quarter(b,.22,.18,13,STONE,{seed:57,s:.08});datePalm(b,.24,.1,.19)});
 // fishing boats and a jetty on the Sea of Galilee
 const g=G0-225*KM;for(const[lo,la,a]of[[35.575,32.862,.4],[35.61,32.858,1.9],[35.558,32.80,2.6],[35.632,32.80,1.0]]){const[x,z]=LL(lo,la);skiff(b,x,g-.005,z,a,.04)}}
const mdY=(x,z,rx,rz)=>{let y=-9;for(let i=0;i<13;i++){const a=i*.5236,q=i<12?.85:0;y=Math.max(y,landYat(x+Math.cos(a)*rx*q,z+Math.sin(a)*rz*q))}return y+.03};
