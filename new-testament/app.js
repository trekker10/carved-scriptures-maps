{
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('cv');let E,level='land',idx=0,dirty=true,playing=null;const models={};
const DAY={sun:[-.55,.72,.42],sunC:[1.3,1.1,.82],sky:[.3,.31,.3],gnd:[.17,.12,.08],pt:[0,-99,0],ptC:[0,0,0],fog:hex('#2a3020'),bg:['#5e6b43','#1f2417']};
const LV={land:{light:{...DAY,par:[1.7,.3,.0035,1],center:[0,0,0],radius:20},home:{t:[-.3,.4,-1.3],yaw:0,pitch:1.02,dist:45},min:5,max:48,b:[-19,16,-14,15.5]},
 city:{light:{...DAY,par:[2.2,.26,.003,1],center:[-1,1,.5],radius:21},home:{t:[-.5,1.6,.3],yaw:24,pitch:.72,dist:29},min:4,max:44,b:[-14,12,-12,13]}};
const cam={t:[0,0,0],yaw:0,pitch:.9,dist:30},goal={t:[0,0,0],yaw:0,pitch:.9,dist:30};
let aimed=[0,0,0],roamed=false;// where the last button aimed the camera, and whether a finger has moved it since
const setCam=(c,snap)=>{for(const k of['yaw','pitch','dist'])goal[k]=c[k]??goal[k];if(c.t){goal.t=[...c.t];aimed=[...c.t];roamed=false}if(snap||still){Object.assign(cam,{...goal,t:[...goal.t]})}dirty=true};
const S=()=>STORIES[idx],inScene=()=>level!=='land'&&level!=='city',shelf=()=>level==='parables';// shelf: the book of all the parables

/* ---- pieces that come and go ---- */
let pieces=[];
function where(s,lv){if(lv==='city'){if(!s.city)return null;const[x,z]=s.city;return[x,cityY(x,z),z]}if(s.xyz)return[...s.xyz];const[x,z]=LL(...s.at);return[x,landY(...s.at)+(s.at===JER?.12:0),z]}
// on the wide map the figures stand beside a town, not on its roofs
const stand=(s,lv)=>{const p=where(s,lv);if(!p||lv!=='land'||s.sea||s.xyz)return p;const[dx,dz]=s.at===JER?[-1.45,.05]:TOWNS.some(t=>Math.hypot((t[1]-s.at[0])*9.4,(t[2]-s.at[1])*11.1)<.3)?[0,.62]:[0,0];return dx||dz?[p[0]+dx,landY((p[0]+dx)/9.4+35.35,32.45-(p[2]+dz)/11.1)+.02,p[2]+dz]:p}
function makePieces(){const mk=b=>E.mesh(b),J=mk(piece(CHRIST)),Ri=mk(piece(CHRISTW)),T=mk(piece([{robe:'#7f6a45',mantle:'#4f5b48'},{robe:'#8b5a3c',mantle:'#a08a63'},{robe:'#5f6a72',veil:'#8a6f4b'}],3)),P=mk(piece({robe:'#7f6a45',mantle:'#4f5b48',hair:'#8a7c6a'})),A=mk(piece({robe:'#6e3f33',mantle:'#5a6168',hair:'#33241a'})),Y=mk(piece({robe:'#efe3c8',mantle:'#a34a38',hair:'#5a3a22',beard:false})),Ma=mk(piece(MARY)),Jo=mk(piece(JOSEPH)),st=mk(starPiece()),bb=new Build();
 bb.at(0,.1,0,()=>boat(bb,{mast:false}),0,.3);const B=mk(bb);
 for(const[lv,s]of[['land',1.15],['city',.66]]){const off=(dx,dz)=>q=>{const p=stand(q,lv);return p&&[p[0]+dx*s,p[1],p[2]+dz*s]};
  pieces.push({lv,mesh:J,s,f:q=>q.jesus&&q.id!=='twelve'&&q.e!==5&&!q.risen?(p=>p&&[p[0],p[1]+(q.sea&&q.id==='storm'?.16:0)+(q.id==='ascension'&&lv==='city'?.75:0),p[2]])(stand(q,lv)):null,k:q=>q.jesus,ry:.25},
  {lv,mesh:Ri,s,f:q=>q.jesus&&(q.e===5||q.risen)?(p=>p&&[p[0],p[1]+(q.sea&&q.id==='storm'?.16:0)+(q.id==='ascension'&&lv==='city'?.75:0),p[2]])(stand(q,lv)):null,k:q=>q.jesus,ry:.25},
  {lv,mesh:Y,s:s*.72,f:q=>q.id==='twelve'?stand(q,lv):null,ry:.25},{lv,mesh:Ma,s:s*.92,f:q=>q.e===0?off(q.id==='annunciation'?0:-.62,.1)(q):null,ry:.3},{lv,mesh:Jo,s:s*.95,f:q=>q.e===0&&q.id!=='annunciation'?off(.62,.1)(q):null,ry:-.3},
  {lv,mesh:T,s:s*.86,f:q=>q.twelve?off(.95,.25)(q):null,ry:-.2},{lv,mesh:P,s:s*.9,f:q=>q.peter?off(q.jesus?.8:0,q.jesus?.2:0)(q):null,ry:-.3},{lv,mesh:A,s:s*.95,f:q=>q.paul?off(.1,0)(q):null,ry:.3})}
 pieces.push({lv:'land',mesh:st,s:1,f:q=>q.star?stand(q,'land'):null},{lv:'land',mesh:B,s:.8,f:q=>q.id==='storm'?stand(q,'land'):q.sea||q.id==='fishermen'||q.id==='feed-my-sheep'?[LX(35.6),landY(35.6,32.8),LZ(32.765)]:null,k:q=>q.id==='storm'?1:.5,ry:.6},
 {lv:'city',mesh:mk(buildCrosses()),s:1,f:q=>q.crosses?[-4.6,cityY(-4.6,-6.9)+.24,-6.85]:null});
 const stone=new Build();stone.at(0,.17,0,()=>stone.cyl(0,-.03,0,.17,.06,'#cbb894',{seg:16}),0,1,Math.PI/2);const sy=cityY(-5.75,-7.5);pieces.push({lv:'city',mesh:mk(stone),s:1.1,f:q=>q.tomb?[-5.75,sy,-7.53]:[-5.4,sy,-7.5]});
 // buildings that change with the years
 pieces.push({lv:'city',mesh:mk(buildTemple()),s:1,fix:1,f:q=>IX[q.id]<IX['temple-destroyed']?[0,0,0]:null},{lv:'city',mesh:mk(buildRuin()),s:1,fix:1,f:q=>IX[q.id]>=IX['temple-destroyed']?[0,0,0]:null},{lv:'city',mesh:mk(buildWall3()),s:1,fix:1,f:q=>IX[q.id]>=IX['north-wall']?[0,0,0]:null});
 pieces.forEach(p=>{p.k0=0;p.pos=null})}
function stepPieces(dt){let moving=false;for(const p of pieces){if(p.lv!==level)continue;const g=p.f(S()),w=g?(p.k?+p.k(S())||1:1):0,r=still?1:1-Math.exp(-dt*6);
  if(g){if(!p.pos||p.k0<.02)p.pos=[...g];const d=Math.hypot(g[0]-p.pos[0],g[2]-p.pos[2]);if(d>.004||Math.abs(g[1]-p.pos[1])>.004){p.pos=V.mix(p.pos,g,r);moving=true}else p.pos=g;p.hop=still?0:Math.min(d*.22,1.1)}
  if(Math.abs(w-p.k0)>.003){p.k0+=(w-p.k0)*r;moving=true}else p.k0=w}return moving}
/* ---- the pop-up book: open, turn, rise ---- */
const bk={open:0,t:1,from:-1,to:0},ez=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},spring=v=>{v=clamp(v,0,1);return 1+2.1*Math.pow(v-1,3)+1.1*Math.pow(v-1,2)};
function turnTo(v){if(!S().book)return;if(v===view){setCam({...sceneCam(models[level].cam),yaw:[-5,5,-4,4,-3][v%5]});return}view=v;bk.from=bk.to;bk.to=v;bk.t=still?1:0;card(true);$('card').querySelector('.go').focus({preventScroll:true});setCam({...sceneCam(models[level].cam),yaw:[-5,5,-4,4,-3][v%5]});dirty=true}
function stepBook(dt){if(!models[level]?.book)return false;if(still){const m=bk.open<1||bk.t<1;bk.open=bk.t=1;return m}if(bk.open<1){bk.open=Math.min(1,bk.open+dt/1.3);return true}if(bk.t<1){bk.t=Math.min(1,bk.t+dt/1.9);return true}return false}
function bookItems(M){const L=[],[jx,jz]=LL(...(S().at||JER)),up=i=>i===bk.to?(bk.open<1?0:bk.t>=1?1:spring((bk.t-.58)/.42)):i===bk.from?1-ez(bk.t/.3):0;
 L.push({mesh:models.land[0].mesh,m:M4.tr(-jx,-12.5,-jz-1),dim:.2,noShadow:true});
 for(const q of M){if(q.half){L.push({mesh:q.mesh,m:M4.rz(-Math.PI*(1-ez(bk.open)))});continue}if(q.page){if(bk.from>=0&&bk.t>.24&&bk.t<.72){const a=Math.PI*ez((bk.t-.24)/.48);L.push({mesh:q.mesh,m:M4.rz(bk.to>bk.from?a:Math.PI-a)})}continue}if(q.sp==null){L.push({mesh:q.mesh});continue}
  const k=up(q.sp);if(k<=.004)continue;if(q.flat){if(k>.02)L.push({mesh:q.mesh,noShadow:true});continue}L.push({mesh:q.mesh,m:q.hinge!=null?M4.mul(M4.tr(0,.01,q.hinge),M4.rx(-Math.PI/2*(1-k))):M4.mul(M4.tr(0,.01,0),M4.sc(1,k,1))})}return L}
/* ---- stories in stages: people walk to their next places while the sea, the ship and the light change around them ---- */
const poseM=q=>M4.mul(M4.mul(M4.mul(M4.mul(M4.tr(q[0],q[1],q[2]),M4.ry(q[3])),M4.rx(q[4])),M4.rz(q[5])),M4.sc(q[6],q[6]*(q[7]??1),q[6])),mixV=(a,b,k)=>b.map((v,i)=>lerp(a[i]??v,v,k)),
 mixL=(a,b,k)=>{const o={};for(const n in b)o[n]=n==='bg'?b.bg.map((c,i)=>'#'+V.mix(hex(a.bg[i]),hex(c),k).map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join('')):Array.isArray(b[n])?mixV(a[n],b[n],k):lerp(a[n],b[n],k);return o};
function setStage(snap){const M=models[level];if(!M?.units)return;const quick=snap||still,walkIn=snap==='cut'&&!still;for(const q of M)if(q.pose){q.to=q.pose[view];q.from=quick||!q.now?q.to:q.now}M.lt=M.lights[view];M.lf=quick||!M.ln?M.lt:M.ln;let any=0;
 for(const u of M.units){const p=u.P[view],st=p?.[6]&&(walkIn||!quick&&!u.now)?[...p[6],p[4],p[5]]:0;if(st)any=1;u.path=p?.[7]&&(st||!quick&&u.now&&(M.at??0)===view-1)?p[7]:[];u.to=p;u.from=st||(quick?p:u.now||p)}M.at=view;M.k=quick&&!any?1:0;M.span=Math.max(2.4,...M.units.map(u=>u.to&&u.from?1.2+Math.hypot(u.to[0]-u.from[0],u.to[2]-u.from[2])*.42:0));moveStage()}
// where someone stands now: on the sea and in the ship the height comes from the water and the deck
const placed=(M,p)=>{if(p[5]===1)return[p[0],p[1]+M.water[1]+M.water[7]*M.sea(p[0],p[2]),p[2],p[3]];if(p[5]===2){const q=M4.pt(M.deck,p[0],p[1],p[2]);return[q[0],q[1],q[2],p[3]+M.find(o=>o.id==='ship').now[3]]}if(p[5]===3)return[p[0],p[1]+M.gy(p[0],p[2],view),p[2],p[3]];return p};
const turnTo2=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
function moveStage(){const M=models[level],k=M.k*M.k*(3-2*M.k);for(const q of M)if(q.pose)q.now=mixV(q.from,q.to,k);if(M.sea){M.water=M.find(q=>q.id==='sea').now;M.deck=poseM(M.find(q=>q.id==='ship').now)}M.ln=mixL(M.lf,M.lt,k);
 for(const u of M.units){if(!u.to||!u.from){u.now=u.to&&(M.k>=1||M.k>.45)?[...placed(M,u.to),u.to[4],0]:null;continue}if(u.to[5]===3||u.from[5]===3||!M.sea){// on land they walk the path they are given, facing the way they go
   const a=placed(M,u.from),b=placed(M,u.to),W=[[a[0],a[2]],...u.path,[b[0],b[2]]],D=W.slice(1).map((w,i)=>Math.hypot(w[0]-W[i][0],w[1]-W[i][1])),L=D.reduce((x,y)=>x+y,0);let s=L*k,i=0;while(i<D.length-1&&s>D[i])s-=D[i++];const t=D[i]?clamp(s/D[i],0,1):1,x=lerp(W[i][0],W[i+1][0],t),z=lerp(W[i][1],W[i+1][1],t),dir=Math.atan2(W[i+1][0]-W[i][0],W[i+1][1]-W[i][1]),go=L>.7,ry=!go?turnTo2(a[3],b[3],k):M.k<.2?turnTo2(a[3],dir,M.k/.2):M.k>.8?turnTo2(dir,b[3],(M.k-.8)/.2):dir,G=M.gy&&u.to[5]===3;
   u.now=M.k>=1?[...b.slice(0,4),u.to[4],0]:[x,(G?M.gy(x,z,view)+lerp(a[1]-M.gy(a[0],a[2],view),u.to[1],k):lerp(a[1],b[1],k))+(go?Math.abs(Math.sin(k*Math.max(2,Math.round(L*1.7))*Math.PI))*.04:0),z,ry,(go&&M.kinds[u.walk]&&M.k>.06&&M.k<.94)?u.walk:k<.5?u.from[4]:u.to[4],0];continue}
  const a=placed(M,u.from),b=placed(M,u.to),d=Math.hypot(b[0]-a[0],b[2]-a[2]),step=u.from[5]!==u.to[5]&&d>.5?Math.sin(k*Math.PI)*.9:d>.3?Math.abs(Math.sin(k*Math.max(2,Math.round(d*1.8))*Math.PI))*.035:0,turn=Math.atan2(Math.sin(b[3]-a[3]),Math.cos(b[3]-a[3]));
  u.now=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)+step,lerp(a[2],b[2],k),a[3]+turn*k,k<.5?u.from[4]:u.to[4],0]}}
function stepStage(dt){const M=models[level];if(!M?.units||M.k>=1)return false;M.k=Math.min(1,M.k+dt/M.span);moveStage();return true}
const itemsFor=()=>{if(models[level].book)return bookItems(models[level]);if(models[level].units){const M=models[level];return[...M.filter(q=>(!q.late||M.k>=q.late)&&(!q.only||q.only.includes(view))&&!q.hide?.includes(view)).map(q=>({mesh:q.mesh,m:q.now?poseM(q.now):q.at?M4.tr(...q.at):null,noShadow:q.noShadow})),...M.units.filter(u=>u.now).map(u=>({mesh:M.kinds[u.now[4]],m:M4.mul(M4.tr(u.now[0],u.now[1],u.now[2]),M4.ry(u.now[3]))}))]}const L=models[level].filter(q=>(!q.only||q.only.includes(view))&&!q.hide?.includes(view)).map(q=>({mesh:q.mesh,m:q.at?M4.tr(...q.at):null,noShadow:q.noShadow}));for(const p of pieces)if(p.lv===level&&p.k0>.01&&p.pos){const s=p.s*p.k0;L.push({mesh:p.mesh,m:M4.mul(M4.mul(M4.tr(p.pos[0],p.pos[1]+(p.fix?0:(p.hop||0)),p.pos[2]),M4.ry(p.ry||0)),p.fix?M4.sc(1,p.k0,1):M4.sc(s))})}return L};

/* ---- pins and place names ---- */
let pins=[];
const LOW=new Set(['Bethlehem','Bethany']);// names set below the village, clear of Jerusalem
const MINOR=new Set(['Samaria','Bethsaida','Cana','Magdala','Nain','Chorazin','Sidon','Gadara','Ptolemais','Gaza','Azotus','Emmaus']);
const TN={land:[['Jerusalem',[LX(35.222),landY(35.222,31.775)+.3,LZ(31.835)],'city'],...TOWNS.filter(t=>!MINOR.has(t[0])).map(t=>[t[0],[LX(t[1]),landY(t[1],t[2])+(LOW.has(t[0])?0:.3),LZ(t[2])+(LOW.has(t[0])?.3:-.12)]]),['The Great Sea',[LX(34.55),.6,LZ(32.7)]],['Sea of Galilee',[LX(35.6),.45,LZ(32.76)]],['Dead Sea',[LX(35.49),.3,LZ(31.45)]],['The Americas',[-15.6,1.9,.8]],['Rome',medAt(12.6,42.6,1.0)],['Philippi',medAt(24.3,41.9,.85)],['Lystra',medAt(32.4,38.2,.85)],['Patmos',medAt(26.55,35.75,.5)],['Across the Great Sea',[MED[0],.3,MED[1]+4.35]],['The Sacred Grove',[15.4,.3,3.95]],['Mount Hermon',[LX(35.86),3.1,LZ(33.41)]],
 // the lands, in wide faint letters
 ...[['Galilee',35.27,33.05],['Samaria',35.27,32.38],['Judea',34.94,31.64],['Idumea',34.93,31.33],['Perea',35.9,31.9],['Decapolis',35.97,32.47],['Phoenicia',35.43,33.42]].map(([n,a,c])=>[n,[LX(a),landY(a,c)+.08,LZ(c)],,0,1]),
 ...[...MINOR].map(n=>{const t=TOWNS.find(t=>t[0]===n);return[n,[LX(t[1]),landY(t[1],t[2])+.3,LZ(t[2])-.1],,n==='Sidon'||n==='Gaza'||n==='Ptolemais'?40:23]}),
 ...[['Mount Tabor',35.39,32.687,.12],['Mount Carmel',35.03,32.7,.1],['Mount Gerizim',35.262,32.15,-.1],['Wilderness of Judea',35.35,31.5,.05],['Bethabara',35.57,31.85,.1],['Huleh Valley',35.612,33.06,.05],['Yarmuk River',35.86,32.745,.03],['Jabbok River',35.9,32.2,.03],['Arnon River',35.86,31.47,.03],['Kishon River',35.17,32.68,.03],['Jordan River',35.56,32.36,.03]].map(([n,a,c,u])=>[n,[LX(a),landY(a,c)+u,LZ(c)],,23])],
 city:[['The temple',[0,3.5,-.15]],['Antonia fortress',[-1.15,3.3,-3]],['Mount of Olives',[9,3.5,-3]],['Kidron valley',[2.8,1.1,4.6]],['Upper city',[-5.2,3,4.4]],['Golgotha',[-4.3,2.9,-7.1]],['City of David',[.3,1.8,5.6]],['Herod’s palace',[-7,3.4,2.4]],['Hinnom valley',[-7.2,1.3,11.2]],['Gethsemane',[4.35,1.9,-2.1]],['Lower city',[-2.7,1.9,6.9]],
 ...[['Garden Tomb',-6.5,-7.5,.2],['Pool of Bethesda',.65,-5,.3],['Pool of Siloam',-.35,9.35,.1],['House of Caiaphas',-5.5,6.3,.4],['Upper room',-6.9,7.6,.4],['Solomon’s porch',1.4,-1.5,.3],['Gate Beautiful',.95,-.15,.5],['Fish gate',-5.35,-3.5,.5],['Water gate',.75,9.3,.3],['Pinnacle of the temple',1.5,2.4,.5],['Hasmonean palace',-3.75,2.25,.5],['Bridge',-2.2,1.5,.8],['Steps to the temple',.8,3.1,.1],['Gihon spring',1.72,5.5,.1],['En-rogel spring',.25,11.75,.1],['Pool of Israel',.72,-2.83,.1],['Tower’s pool',-6.15,.85,.1],['Serpent’s pool',-9.85,6.4,.1],['Bethphage',10.85,1.5,.3]].map(([n,x,z,u])=>[n,[x,cityY(x,z)+u,z],,21]),
 ...[['Road to Samaria',-7.4,-10.6],['Road to Emmaus and Joppa',-12.4,-2.1],['Road to Bethlehem and Hebron',-10.5,12.2],['Road to Bethany and Jericho',9.6,7.2],['Road to the Dead Sea',.1,12.9]].map(([n,x,z])=>[n,[x,cityY(x,z)+.05,z],,40])]};
function makePins(){const box=$('pins');box.textContent='';pins=[];if(shelf())PARABLES.forEach(q=>{const e=document.createElement('button');e.className='town lab';e.textContent=q.t;e.onclick=()=>openBook(q);box.append(e);pins.push({e,p:[q.x,.05,q.z+.98],town:1,lab:1})});if(inScene())return;
 for(const[n,p,to,far,reg]of TN[level]){const e=document.createElement(to?'button':'div');e.className='town';e.textContent=n;if(far)e.className+=' sm';if(reg)e.className+=' reg';if(to){e.title='Open the map of Jerusalem';e.onclick=()=>enter(to)}box.append(e);pins.push({e,p,far,reg,town:1,low:LOW.has(n)})}
 STORIES.forEach((s,i)=>{if(level==='city'&&!s.city)return;if(level==='land'&&s.city)return;const e=document.createElement('button');e.className='pin'+(KIND_OF[s.id]?' s':'');e.innerHTML=`<i>${mark(KIND_OF[s.id])}</i><span></span>`;e.lastChild.textContent=s.t;e.setAttribute('aria-label',s.t);e.onclick=ev=>go(nearPin(i,ev));box.append(e);const p=where(s,level);pins.push({e,i,p:[p[0],p[1]+(level==='land'?.12:.04),p[2]]})});settlePins()}
// Every icon has one fixed spot on the map. Where stories crowd together the spots are set a little apart, once,
// and the icons are drawn to scale with the land, so they stay put while the map turns and zooms
const PINW=.64,PINGAP=.74;let pinK=1;
function settlePins(){const P=pins.filter(q=>q.i!=null),land=level==='land',gap=land?PINGAP:.95,G=land?landYat:cityY,on=(x,z)=>!land||(x>LX(34.3)&&x<LX(36.35));
 for(const q of P){q.o=[...q.p];q.x=q.p[0]+Math.cos(q.i*2.4)*.02;q.z=q.p[2]+Math.sin(q.i*2.4)*.02}
 for(let n=0;n<900;n++){let any=0;if(n<600)for(const q of P){q.x+=(q.o[0]-q.x)*.02;q.z+=(q.o[2]-q.z)*.02}
  for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){const A=P[a],B=P[b],dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz)||.001;if(d>=gap)continue;any=1;const k=(gap-d)/d*.5;A.x-=dx*k;A.z-=dz*k;B.x+=dx*k;B.z+=dz*k}if(!any&&n>=600)break}
 for(const q of P){const[x,y,z]=q.o;q.p=Math.hypot(q.x-x,q.z-z)<.03?q.o:[q.x,on(q.x,q.z)?Math.max(y+G(q.x,q.z)-G(x,z),G(q.x,q.z)+.05):y,q.z]}}
// a tap goes to the icon nearest the finger
const nearPin=(i,ev)=>{if(!ev?.clientX)return i;const r=$('pins').getBoundingClientRect();let m=1e9;for(const q of pins)if(q.i!=null&&q.s&&q.e.style.display!=='none'){const d=Math.hypot(q.s[0]*r.width+r.x-ev.clientX,q.s[1]*r.height+r.y-ev.clientY);if(d<m)m=d,i=q.i}return i};
function spreadPins(w,h){pinK=clamp(h/(cam.dist*.64)*PINW/26,.5,1);$('pins').classList.toggle('far',pinK<.58);for(const q of pins)if(q.i!=null)q.s=E.project(q.p)}
function placePins(){const w=cv.clientWidth,h=cv.clientHeight,put=[];spreadPins(w,h);for(const q of pins){const s=q.i!=null?q.s:E.project(q.p);let on=s&&s[0]>.01&&s[0]<.99&&s[1]>.02&&s[1]<.98;if(q.far&&cam.dist>q.far*(narrow()?.85:1))on=false;if(q.low&&q.e.textContent==='Bethany'&&cam.dist>20)on=false;if(on&&q.town){const x=s[0]*w,y=s[1]*h+(q.low?36:0),W=q.e.textContent.length*(q.reg?(narrow()?13:18):q.e.tagName==='BUTTON'&&!q.lab?11:7.5);if(put.some(b=>Math.abs(b[0]-x)<(b[2]+W)/2+4&&Math.abs(b[1]-y)<20))on=false;else put.push([x,y,W])}
  q.e.style.display=on?'':'none';if(on){q.e.style.transform=`translate(${(s[0]*w).toFixed(1)}px,${(s[1]*h).toFixed(1)}px)`+(q.town?(q.lab?' translate(-50%,-30%)':q.low?' translate(-50%,9px)':' translate(-50%,-170%)'):'');if(q.i!=null){const k=q.i===idx?Math.max(pinK,.75):pinK;q.e.style.transform+=` scale(${k.toFixed(2)})`;q.e.style.setProperty('--k',k.toFixed(2));q.e.style.zIndex=q.i===idx?3:q.i<idx?2:1;if(q.st!==(q.i>idx)){q.st=q.i>idx;q.e.classList.toggle('later',q.st);q.e.setAttribute('aria-label',STORIES[q.i].t+(q.st?', later in the timeline':''))}q.e.classList.toggle('now',q.i===idx)}}}}

/* ---- card and timeline ---- */
let small=false,view=0,kids=false;try{kids=localStorage.getItem('ntmap-kids')==='1'}catch(e){}
// words of scripture are set apart, and the reference after them is kept small
const verse=t=>t.replace(/“([^“”]+)”([^“”()]{0,30}?) \(((?:[1-3] )?[A-Z][A-Za-z— ]+ \d+:[\d–]+)\)/g,'<q>“$1”</q>$2 <small>($3)</small>');
// the telling, with its switch between the full story and the one for kids
const told=s=>{const t=TOLD[s.id];return(s.book?t[view]:t)[+kids].split(/\n\s*\n/).map(p=>`<p>${verse(esc(p))}</p>`).join('')},talk=s=>{const t=TALK[s.id]?.[+kids];return t&&(!s.book||view===s.v.length-1)?`<section class="talk"><h3>Talk about it</h3><ul><li>${esc(t[0])}</li><li>${esc(t[1])}</li></ul><p><b>Try this</b> ${esc(t[2])}</p></section>`:''},
 tag=s=>weeksOf(s.id).map((w,i,L)=>i?'':`<a class="cfm" href="${CFM_URL+WEEKS[w][0]}?lang=eng">Come, Follow Me: ${L.length>1&&L.at(-1)-w<L.length?weekDates(w).split('–')[0]+'–'+weekDates(L.at(-1)).split('–')[1]:L.map(weekDates).join(' and ')}</a>`).join(''),telling=s=>`<div class="seg" role="group" aria-label="Story version"><button id="full" data-k="0" aria-pressed="${!kids}">Full story</button><button id="kids" data-k="1" aria-pressed="${kids}">For kids</button></div><div id="told" class="${kids?'kids':''}">${told(s)}</div><div id="talk">${talk(s)}</div>`;
// the box is either open or away; the button row under it (nav.js) always stays. Scenes and maps each remember their own choice
let slim=false,nav=null;try{small=localStorage.getItem('ntmap-small')==='1';slim=localStorage.getItem('ntmap-slim')==='1'}catch(e){}
const away=()=>inScene()?slim:small,stow=v=>{if(inScene())slim=v;else small=v;try{localStorage.setItem('ntmap-small',small?'1':'0');localStorage.setItem('ntmap-slim',slim?'1':'0')}catch(e){}fold()};
function fold(){const b=$('fold');$('card').classList.toggle('gone',away());b.setAttribute('aria-label','Hide the box');b.title='Hide the box';b.innerHTML=nav.hideWord;dirty=true;nav.sync()}
const URL0='https://www.churchofjesuschrist.org/study/scriptures/';
function openBook(q){idx=IX[q.id];try{localStorage.setItem('ntmap-id',q.id)}catch(e){}enter(q.id,false,q.v)}
function shelfCard(){const c=$('card');c.classList.remove('staged');c.innerHTML=`<header><h2>The parables</h2><button id="fold" data-go="fold"></button></header><p class="m">Stories Jesus told to teach the gospel</p><div id="shelf">${PARABLES.map((q,i)=>`<button data-p="${i}">${esc(q.t)}<small>${esc(q.r)}</small></button>`).join('')}</div><button data-go="back">Close the book</button>`;c.scrollTop=0;fold()}
// the week's reading, the stories that go with it, and the weeks on either side
let week=-1;
function weekCard(){const c=$('week'),w=WEEKS[week],now=week===thisWeek();c.innerHTML=`<header><h2>Come, Follow Me</h2><button data-x="1" aria-label="Close Come, Follow Me" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><p class="m">${now?'<b>This week</b>, ':''}<span>${weekDates(week)}</span><br>${esc(w[2])}</p><p class="wt">“${esc(w[1])}”</p>${w[4]?`<p>${esc(w[4])}</p>`:''}<div class="ws">${w[3].map(id=>`<button data-s="${id}">${esc(STORIES[IX[id]].t)}<small>${STORIES[IX[id]].book?'book':'scene'}</small></button>`).join('')}</div><a class="cfm" href="${CFM_URL+w[0]}?lang=eng">${now?'Open this week’s lesson':'Open the lesson'}</a><div class="pw"><button data-w="-1" ${week?'':'disabled'}>Earlier week</button><button data-w="1" ${week<WEEKS.length-1?'':'disabled'}>Later week</button></div>`;c.scrollTop=0}
function showWeek(i,back){week=i;const c=$('week'),on=week>=0;c.hidden=!on;$('b-week').setAttribute('aria-expanded',on);if(on)weekCard();if(back)(on?c.querySelector('[data-x]'):$('b-week')).focus({preventScroll:true})}
$('week').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)showWeek(-1,1);else if(b.dataset.s){stop();idx=IX[b.dataset.s];try{localStorage.setItem('ntmap-id',b.dataset.s)}catch(q){}showWeek(-1);enter(b.dataset.s)}else{const d=b.dataset.w;showWeek(clamp(week+ +d,0,WEEKS.length-1));const n=$('week').querySelector(`[data-w="${d}"]`);(n.disabled?$('week').querySelector('[data-x]'):n).focus({preventScroll:true})}};
$('week').onkeydown=e=>{if(e.key==='Escape')showWeek(-1,1)};
function card(keep){if(shelf()){shelfCard();return marks()}const s=S(),c=$('card');if(!keep)view=0;let h=`<header><h2>${esc(s.t)}</h2><button id="fold" data-go="fold"></button></header><p class="m">${esc(s.p)}, ${esc(s.d)}<br>${esc(s.ref)}</p>${tag(s)}`;
 if(inScene()&&s.book){const v=s.v[view],last=view===s.v.length-1;h+=`<blockquote>${esc(v[1])}<cite>${esc(v[2])}</cite></blockquote><button class="go" data-go="${last?'back':'page'}">${last?'Close the book':'Turn the page'}</button><div class="row" id="views">${s.v.map((q,i)=>`<button data-v="${i}" aria-pressed="${i===view}">${esc(q[0])}</button>`).join('')}</div>${telling(s)}`+(last&&s.end&&!kids?`<p class="n">${esc(s.end)}</p>`:'')+`<p class="n">Read: ${s.l.map(l=>`<a href="${(/^https:/.test(l[1])?"":URL0)+l[1]}?lang=eng">${esc(l[0])}</a>`).join(', ')}</p>`+(last?'':'<button data-go="back">Close the book</button>')+'<button data-go="shelf">All the parables</button>'}
 else if(inScene()&&s.stages){h+=`<div id="stg" aria-live="polite"></div><div class="row stgs" id="views">${s.stages.map((q,i)=>`<button data-v="${i}" aria-label="Stage ${i+1}: ${esc(q.t)}">${i+1}</button>`).join('')}</div>${telling(s)}`+(s.n?`<p class="n">${esc(s.n)}</p>`:'')+`<p class="n">Read: ${s.l.map(l=>`<a href="${(/^https:/.test(l[1])?'':URL0)+l[1]}?lang=eng">${esc(l[0])}</a>`).join(', ')}</p><button data-go="back">Return to the map</button>`}
 else if(inScene()){h+=`<blockquote>${esc(s.q)}<cite>${esc(s.qr)}</cite></blockquote><div class="row" id="views">${s.v.map((v,i)=>`<button data-v="${i}" aria-pressed="${!i}">${esc(v[0])}</button>`).join('')}</div><div id="who" aria-live="polite"></div>${telling(s)}`+(s.n?`<p class="n">${esc(s.n)}</p>`:'')+`<p class="n">Read: ${s.l.map(l=>`<a href="${(/^https:/.test(l[1])?"":URL0)+l[1]}?lang=eng">${esc(l[0])}</a>`).join(', ')}</p><button data-go="back">Return to the map</button>`}
 else{h+=`<p>${esc(s.x)}</p>`+(s.n?`<p class="n">${esc(s.n)}</p>`:'');if(s.scene)h+='<button class="go" data-go="scene">'+(s.book?'Open the book':'Step into the scene')+'</button>';
  if(s.city&&level==='land')h+=`<button data-go="city">See it in Jerusalem</button>`;if(!s.scene&&!s.event)h+=`<p class="todo">${s.book?'This book':'This scene'} is still to be carved.</p>`}
 c.classList.toggle('staged',inScene()&&!!s.stages);const at=keep==='stay'?c.scrollTop:0;c.innerHTML=h;c.scrollTop=at;if(inScene()&&s.stages)stageCard();fold();marks()}
function stageCard(){const s=S(),q=s.stages[view],last=view===s.stages.length-1,g=$('stg');g.className=kids?'kids':'';g.innerHTML=`<p class="kind">${mark(KIND_OF[s.id])}Stage ${view+1} of ${s.stages.length}</p><h3>${esc(q.t)}</h3><p class="sx">${verse(esc(kids?q.k:q.x))}</p><p class="n">${esc(q.r)}</p>${q.w?`<div class="who"><b>${esc(q.w[0])}</b><p>${verse(esc(q.w[kids?2:1]))}</p><cite>${esc(q.w[3])}</cite></div>`:''}<button class="go" data-go="stage">${last?'Watch it again':'Next stage'}<span class="of"> (${view+1} of ${s.stages.length})</span></button>`;document.querySelectorAll('#views button').forEach((b,i)=>b.setAttribute('aria-pressed',i===view));nav.sync()}
const stageCam=c=>({...c,dist:narrow()?Math.max(c.dist*1.9,16.5):tall()?Math.max(c.dist*1.35,13):c.dist*Math.max(1,cv.clientHeight/Math.max(cv.clientWidth-360,300))});
let cutting=0;
// a new place fades in; within one place the people simply walk on
async function stageTo(v){const M=models[level],s0=S(),id=++cutting,again=!v&&view===S().stages.length-1,cutTo=again||(M.sets&&M.sets[v]!==M.sets[view]);if(cutTo&&!still){$('veil').textContent='';$('veil').classList.remove('off');await pause(430);if(id!==cutting||M!==models[level]||S()!==s0)return}
 view=v;stageCard();setStage(cutTo&&'cut');const c=stageCam(S().stages[v].c);if(cutTo)setCam({...c,dist:c.dist*1.12,yaw:c.yaw-7},true);setCam(c);$('card').querySelector('.go').focus({preventScroll:true});$('card').scrollTop=0;dirty=true;if(cutTo)$('veil').classList.add('off')}
function marks(){const s=S();
 $('now').firstElementChild.textContent=s.t;$('now').lastElementChild.innerHTML=`${esc(s.d)}<em>${esc(s.ref)}</em>`;$('t').value=idx;$('t').setAttribute('aria-valuetext',s.t+', '+s.d+', '+s.ref);
 [...$('eras').children].forEach((e,i)=>e.setAttribute('aria-current',i===s.e));$('prev').disabled=!idx;$('next').disabled=idx===STORIES.length-1;$('b-land').setAttribute('aria-pressed',level==='land');$('b-city').setAttribute('aria-pressed',level==='city');$('b-book').setAttribute('aria-pressed',shelf());$('b-back').hidden=!inScene();$('top').classList.toggle('sc',inScene())}
$('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){kids=b.dataset.k==='1';try{localStorage.setItem('ntmap-kids',kids?'1':'0')}catch(e){}document.querySelectorAll('.seg button').forEach(q=>q.setAttribute('aria-pressed',q===b));if(S().book)card('stay'),$(kids?'kids':'full').focus({preventScroll:true});else{$('told').innerHTML=told(S());$('talk').innerHTML=talk(S());$('told').className=kids?'kids':'';if(S().stages)stageCard()}}else if(b.dataset.go==='fold'){stow(true);$('d-show').focus({preventScroll:true})}else if(b.dataset.go==='scene')enter(S().id);else if(b.dataset.go==='city')enter('city');else if(b.dataset.go==='page')turnTo(view+1);else if(b.dataset.go==='stage')stageTo((view+1)%S().stages.length);else if(b.dataset.go==='shelf')enter('parables');else if(b.dataset.p)openBook(PARABLES[b.dataset.p]);else if(b.dataset.go==='back')enter(S().city?'city':'land');
 else if(b.dataset.v&&S().book)turnTo(+b.dataset.v);else if(b.dataset.v&&S().stages)stageTo(+b.dataset.v);else if(b.dataset.v){view=+b.dataset.v;const v=S().v[view],m=models[level].cam;document.querySelectorAll('#views button').forEach(q=>q.setAttribute('aria-pressed',q===b));setCam(v[1]&&v[5]&&narrow()?{t:v[5][0],yaw:v[2],pitch:v[5][2]??v[3],dist:v[5][1]}:v[1]?{t:v[1],yaw:v[2],pitch:v[3],dist:v[4]}:sceneCam(m));who(b);nav.sync()}};
// the note about whoever or whatever you are looking at; the whole scene has none
function who(b){const n=view&&(NOTES[S().id]||[])[view-1],w=$('who'),c=$('card');w.innerHTML=n?`<div class="who"><b>${esc(n[0])}</b><p>${esc(n[1])}</p>${n[2]?`<cite>${esc(n[2])}</cite>`:''}</div>`:'';if(!n)return;
 const d=w.firstChild,B=b.getBoundingClientRect(),R=d.getBoundingClientRect();d.style.setProperty('--x',clamp(B.left+B.width/2-R.left,18,R.width-18)+'px');d.classList.toggle('far',R.top-B.bottom>24);
 const C=c.getBoundingClientRect(),head=c.querySelector('header').offsetHeight,over=R.bottom+10-C.bottom;if(over>0)c.scrollBy({top:Math.min(over,B.top-C.top-head-6),behavior:still?'auto':'smooth'})}
// narrow: a phone held upright. tall: an upright tablet, where the box lies along the bottom too
const narrow=()=>nav.phone,tall=()=>nav.sheet&&!nav.phone,sceneCam=m=>({...m,dist:m.dist*(narrow()?(m.wide?1.75:1.55):tall()?Math.max(1.15,.95*cv.clientHeight/cv.clientWidth):Math.max(1,1.35*cv.clientHeight/Math.max(cv.clientWidth-360,300)))});
function focus(){const s=S(),p=where(s,level);if(!p||inScene())return;const tight=level==='land'&&s.at&&s.at[1]>32.7&&s.at[1]<33;setCam({t:[p[0],p[1]+(level==='land'?.9:.5),p[2]],dist:(narrow()?1.4:1)*(level==='land'?(tight?10:15):s.id==='north-wall'?24:s.event?16:13),pitch:level==='land'?.8:.62})}
let q0;function go(i,o={}){if(week>=0&&narrow())showWeek(-1);i=clamp(i,0,STORIES.length-1);if(i===idx&&!o.force&&!inScene())return focus();idx=i;try{localStorage.setItem('ntmap-id',STORIES[i].id)}catch(e){}
 clearTimeout(q0);if(inScene())return enter(S().city?'city':'land',true);if(level==='city'&&!S().city){card();q0=setTimeout(()=>enter('land',true),220);return}card();focus();dirty=true}

/* ---- moving between the maps and the scenes ---- */
let busy=0;
const pause=ms=>new Promise(r=>setTimeout(r,still?0:ms));
const recent=[];// keep only the last few scenes in memory
function build(l){if(SCENES[l]){const i=recent.indexOf(l);if(i>=0)recent.splice(i,1);recent.push(l);for(let n=0;recent.length>5&&n<recent.length;){const o=recent[n];if(o===level||o===l){n++;continue}recent.splice(n,1);models[o].forEach(q=>E.free(q.mesh));if(models[o].kinds)Object.values(models[o].kinds).forEach(q=>E.free(q));delete models[o]}}if(models[l])return;if(l==='land')models.land=[{mesh:E.mesh(buildLand())}];else if(l==='city')models.city=[{mesh:E.mesh(buildCity())}];else{const s=SCENES[l]();models[l]=s.parts.map(p=>({...p,mesh:E.mesh(p.b),b:null}));models[l].cam=s.book?{...s.cam,wide:1}:s.cam;models[l].light=s.light;if(s.units)Object.assign(models[l],{units:s.units,lights:s.lights,sea:s.sea,gy:s.gy,sets:s.sets,shake:s.shake,kinds:Object.fromEntries(Object.entries(s.kinds).map(([k,b])=>[k,E.mesh(b)]))});models[l].book=s.book;if(s.book)build('land')}}
async function enter(l,foc,v=0){const k=++busy;if(week>=0&&narrow())showWeek(-1);$('veil').textContent=models[l]?'':'Carving…';$('veil').classList.remove('off');goal.dist*=.72;dirty=true;await pause(470);if(k!==busy)return;await new Promise(r=>setTimeout(r,20));build(l);const from=level;level=l;
 const hash=inScene()||l==='city'?(l==='city'?'jerusalem':l):'';try{history.replaceState(null,'',hash?'#'+hash:location.pathname+location.search)}catch(e){}
 if(inScene()){if(models[l].book){Object.assign(bk,{open:still?1:0,t:still?1:.55,from:-1,to:v})}const c=sceneCam(models[l].cam);setCam({...c,dist:c.dist*1.25,yaw:c.yaw-16},true);setCam(c)}
 else{setCam(LV[l].home,true);if(foc||from!==l)focus()}
 view=v;cutting++;setStage(true);makePins();card(true);dirty=true;$('veil').classList.add('off')}
$('b-land').onclick=()=>{if(level==='land')setCam(LV.land.home);else enter('land')};$('b-city').onclick=()=>{if(level==='city')setCam(LV.city.home);else enter('city')};
$('b-week').onclick=()=>{stop();if(week>=0)return showWeek(-1);const n=thisWeek();showWeek(n<0?(new Date()<new Date(2027,0,1)?0:WEEKS.length-1):n,1)};
$('b-back').onclick=()=>{stop();enter(S().city?'city':'land')};
$('b-book').onclick=()=>{stop();if(!shelf())enter('parables')};
$('t').max=STORIES.length-1;$('t').oninput=e=>{stop();go(+e.target.value)};$('prev').onclick=()=>{stop();go(idx-1)};$('next').onclick=()=>{stop();go(idx+1)};
const stop=()=>{clearInterval(playing);playing=null;$('play').textContent='Play'};
$('play').onclick=()=>{if(playing)return stop();$('play').textContent='Pause';if(idx===STORIES.length-1)go(0);playing=setInterval(()=>{if(idx===STORIES.length-1)stop();else go(idx+1)},3200)};
$('eras').innerHTML=ERAS.map((e,i)=>`<button style="flex:${STORIES.filter(s=>s.e===i).length} 1 0" data-e="${i}" title="${e}" aria-label="${e}">${e}</button>`).join('');$('eras').onclick=e=>{const b=e.target.closest('button');if(b){stop();go(STORIES.findIndex(s=>s.e==b.dataset.e))}};
$('all').innerHTML=ERAS.map((e,i)=>`<section><h3>${e}</h3>${STORIES.map((s,j)=>s.e===i?`<button data-i="${j}"><i>${mark(KIND_OF[s.id])}</i>${esc(s.t)}${s.bonus||s.book?`<small>${s.bonus?'bonus scene':'pop-up book'}</small>`:''}</button>`:'').join('')}</section>`).join('');
$('key').innerHTML=Object.keys(KINDS).map(k=>`<li><i>${mark(k)}</i>${KINDS[k][0]}</li>`).join('');
$('b-all').onclick=()=>{stop();$('dlg').showModal()};$('b-close').onclick=()=>$('dlg').close();$('all').onclick=e=>{const b=e.target.closest('button');if(b){$('dlg').close();go(+b.dataset.i)}};

/* ---- hands on the model ---- */
const pt=new Map();let pinch=null,tap=null;
// inside a scene you can wander over the board, but not off its edge, and never under the ground
const groundAt=(x,z)=>{const g=models[level].gy;let h=0;if(g&&Math.hypot(x,z)<10)try{h=+g(x,z,view)||0}catch(e){}return clamp(h,0,5)};
const stray=()=>{const C=(models[level].light||{}).center||[0,0,0],R=Math.max(((models[level].light||{}).radius||11)*.7,Math.hypot(aimed[0]-C[0],aimed[2]-C[2])),x=goal.t[0]-C[0],z=goal.t[2]-C[2],d=Math.hypot(x,z);if(d>R){goal.t[0]=C[0]+x/d*R;goal.t[2]=C[2]+z/d*R}
 if(roamed){const y=aimed[1],far=clamp(Math.hypot(goal.t[0]-aimed[0],goal.t[2]-aimed[2])/5,0,1);goal.t[1]=Math.max(lerp(y,Math.min(y,1.3),far),far>.1?groundAt(goal.t[0],goal.t[2])+.5:0)}};
const limits=()=>{const s=inScene();goal.pitch=clamp(goal.pitch,s?-.02:.28,s?1.1:1.45);goal.dist=clamp(goal.dist,s?3.2:LV[level].min,s?46:LV[level].max);if(!s){const b=LV[level].b;goal.t[0]=clamp(goal.t[0],b[0],b[1]);goal.t[2]=clamp(goal.t[2],b[2],b[3])}else stray();dirty=true};
const pan=(dx,dy)=>{roamed=true;const k=goal.dist*.8/cv.clientHeight,a=goal.yaw*Math.PI/180,f=dy*k/Math.max(Math.sin(goal.pitch),.4);goal.t[0]-=Math.cos(a)*dx*k+Math.sin(a)*f;goal.t[2]-=-Math.sin(a)*dx*k+Math.cos(a)*f};
const turn=(dx,dy)=>{goal.yaw-=dx*.35;goal.pitch+=dy*.005};
cv.oncontextmenu=e=>e.preventDefault();
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);pinch=null;tap=pt.size===1?[e.clientX,e.clientY]:null};
// one finger either moves you around the scene or turns you about its center
let roam=false;try{roam=localStorage.getItem('ntmap-look')==='free'}catch(e){}
const lookMarks=()=>document.querySelectorAll('#look button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.l==='1')===roam));lookMarks();
$('look').onclick=e=>{const b=e.target.closest('button');if(!b)return;roam=!roam;lookMarks();try{localStorage.setItem('ntmap-look',roam?'free':'pivot')}catch(q){}$('look').querySelector('[aria-pressed=true]').focus({preventScroll:true});$('look').classList.add('say');clearTimeout(said);said=setTimeout(()=>$('look').classList.remove('say'),1800)};let said;
cv.onpointermove=e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],dx=n[0]-o[0],dy=n[1]-o[1];pt.set(e.pointerId,n);
 if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),an=Math.atan2(a[1]-b[1],a[0]-b[0]);if(pinch){goal.dist*=pinch.d/Math.max(d,1);let q=an-pinch.a;if(q>Math.PI)q-=2*Math.PI;if(q<-Math.PI)q+=2*Math.PI;goal.yaw+=q*57.3;goal.pitch+=dy*.0022}pinch={d,a:an}}
 else if((inScene()&&!roam)!==(e.buttons===2||e.shiftKey||e.ctrlKey))turn(dx,dy);else pan(dx,dy);limits()};
cv.onpointerup=cv.onpointercancel=e=>{if(shelf()&&tap&&e.type==='pointerup'&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<8){const R=cv.getBoundingClientRect(),near=PARABLES.map(q=>{const s=E.project([q.x,.85,q.z]);return[s?Math.hypot(s[0]*R.width+R.left-e.clientX,s[1]*R.height+R.top-e.clientY):1e9,q]}).sort((a,b)=>a[0]-b[0])[0];if(near[0]<(narrow()?45:90))openBook(near[1])}pt.delete(e.pointerId);pinch=null};
// a finger that lands on an icon still counts: it can drag and pinch the map, and a plain tap still opens the story
const grab=$('pins');grab.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);pinch=null;tap=pt.size===1?[e.clientX,e.clientY]:null;if(pt.size>1)for(const i of pt.keys())try{cv.setPointerCapture(i)}catch(q){}});
grab.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;if(!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>8){tap=null;try{cv.setPointerCapture(e.pointerId)}catch(q){}}cv.onpointermove(e)});
for(const n of['pointerup','pointercancel'])grab.addEventListener(n,e=>{pt.delete(e.pointerId);pinch=null});
// small icons are easy to miss, so a tap beside one opens the nearest
cv.addEventListener('pointerup',e=>{if(inScene()||e.pointerType!=='touch'||!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>8)return;const R=cv.getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top;let m=24,b=null;for(const q of pins)if(q.i!=null&&q.s&&q.e.style.display!=='none'){const d=Math.hypot(q.s[0]*R.width-x,q.s[1]*R.height-y);if(d<m){m=d;b=q}}if(b)b.e.click()});
cv.addEventListener('wheel',e=>{e.preventDefault();goal.dist*=Math.exp(clamp(e.deltaY*(e.deltaMode?18:1),-120,120)*.0014);limits()},{passive:false});
cv.onkeydown=e=>{const k={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,30],ArrowDown:[0,-30]}[e.key];if(k)turn(...k);else if(e.key==='+'||e.key==='=')goal.dist*=.85;else if(e.key==='-')goal.dist*=1.18;else return;e.preventDefault();limits()};
addEventListener('resize',()=>dirty=true);addEventListener('hashchange',()=>route());

let last=0;const shift=[9,9];
function frame(t){requestAnimationFrame(frame);if(!models[level])return;const dt=Math.min((t-last)/1000,.05);last=t;let mv=stepPieces(dt);if(stepBook(dt))mv=true;if(stepStage(dt))mv=true;const r=still?1:1-Math.exp(-dt*4.2);
 for(const k of['yaw','pitch','dist']){const d=goal[k]-cam[k];if(Math.abs(d)>.0015*(k==='pitch'?.3:1)){cam[k]+=d*r;mv=true}}const d=Math.hypot(...V.sub(goal.t,cam.t));if(d>.002){cam.t=V.mix(cam.t,goal.t,r);mv=true}
 const so=nav.lift;for(const i of[0,1])if(Math.abs(so[i]-shift[i])>.0015){shift[i]=shift[i]===9?so[i]:shift[i]+(so[i]-shift[i])*r;mv=true}else shift[i]=so[i];
 if(!mv&&!dirty)return;dirty=false;paint()}
function paint(){const a=cam.yaw*Math.PI/180,c=Math.cos(cam.pitch),eye=V.add(cam.t,V.mul([Math.sin(a)*c,Math.sin(cam.pitch),Math.cos(a)*c],cam.dist)),w=cv.clientWidth,off=shift,M=models[level],q=M.shake===view&&M.units&&M.k<1&&!still?.09*(1-M.k):0,sh=q?[Math.sin(M.k*190)*q,Math.sin(M.k*150+1)*q*.7,0]:[0,0,0];
 if(roamed&&inScene())eye[1]=Math.max(eye[1],groundAt(eye[0],eye[2])+.35);
 E.draw(itemsFor(),inScene()?models[level].ln||models[level].light:LV[level].light,{eye:V.add(eye,sh),target:V.add(cam.t,sh),fov:.62,off,near:Math.max(cam.dist*.04,.15),far:cam.dist+70});placePins()}
function route(){const h=location.hash.slice(1);if(h==='parables')enter(h);else if(SCENES[h]){idx=IX[h];enter(h)}else if(h==='jerusalem'){if(!S().city)idx=IX['twelve'];enter('city')}else if(IX[h]!=null){idx=IX[h];enter(S().city?'city':'land')}else enter('land')}
nav=mapNav({key:'ntmap',stories:STORIES,eras:ERAS,idx:()=>idx,view:()=>view,inScene,shelf,closeWeek:()=>{if(week>=0)showWeek(-1)},hidden:away,hide:stow,refold:fold,refit:()=>{if(!inScene())return focus();const s=S();if(shelf()||!s.stages)view||setCam(sceneCam(models[level].cam));else setCam(stageCam(s.stages[view].c))},stop,dirty:()=>{dirty=true},
 openStory:i=>{const s=STORIES[i];if(!s)return;if(!s.scene)return go(i);idx=i;try{localStorage.setItem('ntmap-id',s.id)}catch(e){}enter(s.id)}});
window.ntmap={go,enter,get level(){return level},cam,goal,paint};
setTimeout(()=>{try{E=new Engine(cv)}catch(e){console.error(e);$('veil').textContent='This browser can’t show the 3D map. It needs WebGL 2.';return}
 try{const id=localStorage.getItem('ntmap-id'),old=localStorage.getItem('ntmap-i');idx=IX[id]??(old===null?IX.storm:clamp(+old+(+old>27)||0,0,STORIES.length-1))}catch(e){idx=IX.storm}
 makePieces();route();requestAnimationFrame(frame)},60);
}
