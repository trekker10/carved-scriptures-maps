{
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('cv');let E,level='land',idx=0,dirty=true,playing=null;const models={};
const DAY={sun:[-.55,.72,.42],sunC:[1.3,1.1,.82],sky:[.3,.31,.3],gnd:[.17,.12,.08],pt:[0,-99,0],ptC:[0,0,0],fog:hex('#2a3020'),bg:['#5e6b43','#1f2417']};
const LV={land:{light:{...DAY,sky:[.32,.35,.33],par:[1.7,.3,.0032,1],center:[0,0,0],radius:20},home:{t:[-.2,.4,.7],yaw:0,pitch:1.05,dist:51},min:5,max:88,b:[-12,32,-16,16]},city:{light:{...DAY,sky:[.32,.35,.33],par:[1.9,.32,.0032,1],center:[0,0,0],radius:15},home:{t:[-.4,.3,.6],yaw:0,pitch:.92,dist:30},min:4,max:62,b:[-15,15,-11,11]}};
const DUSK={...DAY,par:[1.9,.32,.004,1],sunC:[.72,.5,.36],sky:[.2,.19,.23],bg:['#8a4a34','#1c1c24'],fog:hex('#3d2a26')},GLOW={...DAY,sunC:[1.35,1.12,.72],bg:['#b98f5a','#3b4a5e'],par:[1.9,.32,.0032,1]};
const OLDW={t:[23.6,.4,2.3],yaw:0,pitch:.98,dist:27};// the camera over the old-world block
const cam={t:[0,0,0],yaw:0,pitch:.9,dist:30},goal={t:[0,0,0],yaw:0,pitch:.9,dist:30};
let aimed=[0,0,0],roamed=false;// where the last button aimed the camera, and whether a finger has moved it since
const setCam=(c,snap)=>{for(const k of['yaw','pitch','dist'])goal[k]=c[k]??goal[k];if(c.t){goal.t=[...c.t];aimed=[...c.t];roamed=false}if(snap||still){Object.assign(cam,{...goal,t:[...goal.t]})}dirty=true};
const S=()=>STORIES[idx],inScene=()=>level!=='land'&&level!=='city',inCity=()=>level==='city',here=s=>s.at==='zarahemla',D0=IX['great-destruction'];

/* ---- pieces that come and go ---- */
let pieces=[];
const SPOT=Object.fromEntries(Object.keys(PLACES).map(k=>[k,spot(k)])),where=s=>SPOT[s.at];
// the carved figure stands beside a town, not on its roofs
const STANDOFF={zarahemla:[-.35,1.62],bountiful:[0,1.05],nephi:[0,1.1],ammonihah:[0,.95],moroni:[-.1,1.05],desolation:[0,.9],judea:[0,.85],jershon:[0,.8],mormon:[-.75,.1],ishmael:[-.7,.1],cumorah:[0,.75],amnihu:[.2,.75],riplah:[.2,.75],shelem:[0,.85],tower:[0,.75],jerusalem:[0,.72],antionum:[-.55,.35],storm:[0,0],barges:[0,0],ripliancum:[-.6,.1],hagoth:[-1.0,-.1],landing:[-1.75,.3],record:[0,.6],pass:[0,.62],newyork:[.1,.75]};
const stand=s=>{if(inCity()&&CSPOT[s.id])return cityStand(s.id);const p=where(s),[dx,dz]=STANDOFF[s.at]||[0,.72],old=PLACES[s.at][0]==='l',x=p[0]+dx,z=p[2]+dz;return[x,(PLACES[s.at][0]==='b'?bonusY(x-BONUS[0],z-BONUS[1]):old?oldY(VX(x),VY(z)):yAt(x,z))+.02,z]};
const NIGHT='night-without-darkness';
function makePieces(){const mk=b=>E.mesh(b);for(const k in PIECES)pieces.push({lv:'land',mesh:mk(PIECES[k]()),s:PIECE_SIZE[k]||1.02,f:q=>(q.id==='title-of-liberty'?'liberty':q.at==='newyork'?'joseph':q.k)===k&&q.id!==NIGHT?stand(q):null,ry:k==='sail'?.2:.12});for(const p of[...pieces])if(['trek','teach','vision','stand','battle','liberty'].some(k=>p===pieces[Object.keys(PIECES).indexOf(k)]))pieces.push({...p,lv:'city',s:p.s*.7,f:q=>CSPOT[q.id]&&inCity()?p.f(q):null});{const m=mk(newStar());for(const lv of['land','city'])pieces.push({lv,mesh:m,s:lv==='city'?.9:.8,noShadow:true,f:q=>q.id===NIGHT?stand(q):null})}
 // what the years change: a city burns, others sink or are buried
 const fix=(b,f)=>pieces.push({lv:'land',mesh:mk(b),s:1,fix:1,f:q=>f(IX[q.id])?[0,0,0]:null});
 for(const id of['moroni','moronihah','ljer']){const b=new Build();townOf(id,b);fix(b,i=>i<D0)}
 fix(firePiece(),i=>i===D0);fix(moundPiece(),i=>i>=D0);fix(floodPiece('moroni',1.05,.72,.35),i=>i>=D0);fix(floodPiece('ljer',.62,.45),i=>i>=D0);
 pieces.forEach(p=>{p.k0=0;p.pos=null})}
// the marches of the battle you are on are carved when first needed
const marched={};let cityMade=0;function cityPieces(){if(cityMade)return;cityMade=1;for(const[f,on]of CITYFIX)pieces.push({lv:'city',mesh:E.mesh(f()),s:1,fix:1,k0:0,pos:null,noShadow:f===cityFire,f:q=>on(IX[q.id])?[0,0,0]:null});for(const id in CROUTES)for(const[P,c]of CROUTES[id])pieces.push({lv:'city',mesh:E.mesh(cityMarch(P,c)),s:1,fix:1,k0:0,pos:null,f:q=>q.id===id?[0,0,0]:null})}
function marches(){const id=S().id;if(!ROUTES[id]||marched[id])return;marched[id]=1;const R=ROUTES[id];for(let i=0;i<R.length;i+=2)pieces.push({lv:'land',mesh:E.mesh(marchPiece(R[i+1],R[i])),s:1,fix:1,k0:0,pos:null,f:q=>q.id===id?[0,0,0]:null})}
function stepPieces(dt){let moving=false;for(const p of pieces){if(p.lv!==level)continue;const g=p.f(S()),w=g?(p.k?+p.k(S())||1:1):0,r=still?1:1-Math.exp(-dt*6);
  if(g){if(!p.pos||p.k0<.02)p.pos=[...g];const d=Math.hypot(g[0]-p.pos[0],g[2]-p.pos[2]);if(d>.004||Math.abs(g[1]-p.pos[1])>.004){p.pos=V.mix(p.pos,g,r);moving=true}else p.pos=g;p.hop=still?0:Math.min(d*.22,1.1)}
  if(Math.abs(w-p.k0)>.003){p.k0+=(w-p.k0)*r;moving=true}else p.k0=w}return moving}
/* ---- battles in stages: every fighter walks to the place he holds in the next stage ---- */
const setStage=(snap)=>{const M=models[level];if(!M?.units)return;const cut=!!M.sets&&M.sets[view]!==M.sets[M.last??view];M.last=view;for(const u of M.units){let p=u.P[Math.min(view,u.P.length-1)];const gone=!p;p=p||u.pos||u.P.find(q=>q);u.was=snap||cut?gone:u.gone;u.gone=gone;if(!snap&&(cut||p[4])){u.now=null;u.pos=p[4]?[p[4][0],p[4][1],p[4][2]??p[2],p[3]]:p;if(p[4])u.was=gone}u.from=u.t<1&&u.now?u.now:u.pos||p;u.to=p;u.d=Math.hypot(p[0]-u.from[0],p[1]-u.from[1]);u.t=snap||still?1:-(u.w=(u.w??Math.random())*.35);u.pos=p}};
function stepUnits(dt){const M=models[level];if(!M?.units)return false;let mv=false;for(const u of M.units)if(u.t<1){u.t=Math.min(1,u.t+dt/(1.1+Math.min(u.d*.22,1.7)));mv=true}return mv}
function unitItems(M){return M.units.filter(u=>u.t>=1?!u.gone:!(u.gone&&u.was)).map(u=>{const t=clamp(u.t,0,1),k=t*t*(3-2*t),a=u.from,c=u.to,x=lerp(a[0],c[0],k),z=lerp(a[1],c[1],k),go=u.d>.3&&t>.02&&t<.95,ry=go?Math.atan2(c[0]-a[0],c[1]-a[1]):t<.5?a[2]:c[2],n=Math.max(2,Math.round(u.d*1.6)),hop=u.d>.3?Math.abs(Math.sin(k*n*Math.PI))*.13:0;
 u.now=[x,z,ry,t<.5?a[3]:c[3]];return{mesh:M.kinds[go&&M.kinds[u.walk]?u.walk:t<.5?a[3]:c[3]],m:M4.mul(M4.mul(M4.tr(x,M.gy(x,z,view)+hop,z),M4.ry(ry)),M4.sc((u.s||1)*(u.t<1&&u.gone!==u.was?Math.max(u.gone?1-t:t,.01):1)))}})}
const itemsFor=()=>{const L=models[level].filter(q=>(!q.only||q.only.includes(view))&&!q.hide?.includes(view)).map(q=>({mesh:q.mesh,m:q.at?M4.tr(...q.at):null,noShadow:q.noShadow}));for(const p of pieces)if(p.lv===level&&p.k0>.01&&p.pos){const s=p.s*p.k0;L.push({mesh:p.mesh,noShadow:p.noShadow,m:M4.mul(M4.mul(M4.tr(p.pos[0],p.pos[1]+(p.fix?0:(p.hop||0)),p.pos[2]),M4.ry(p.ry||0)),p.fix?M4.sc(1,p.k0,1):M4.sc(s))})}if(models[level].units)L.push(...unitItems(models[level]));return L};

/* ---- pins and place names ---- */
let pins=[];
const FAINT=new Set(['minon','sidom','aaron','zeezrom','omner','morianton','lehi','angola','jashon','shim','ablom','shemlon','ljer','gideon','melek','antiparah','moronihah','teancum','amulon','midian','middoni','anianti','siron','onidah','antipas']);
const SEAS=[['West sea',[GX(120),.6,GZ(800)]],['East sea',[GX(1085),.6,GZ(700)]],['Land northward',[GX(612),1.0,GZ(118)],'reg'],['Land of Zarahemla',[GX(838),.9,GZ(1022)],'reg'],['Narrow neck',[GX(800),.6,GZ(585)],'sm'],['River Sidon',[GX(618),.9,GZ(1055)],'sm'],['Narrow strip of wilderness',[GX(330),1.7,GZ(1262)],'sm'],['Land of Nephi',[GX(590),1.5,GZ(1562)],'reg'],['Red Sea',[OX(265),.6,OZ(520)]],['The great waters',[OX(760),.6,OZ(780)]],['Arabia',[OX(520),1.1,OZ(350)],'reg'],['Bonus: New York',[BONUS[0],.35,BONUS[1]+3.0]]];
const MAIN=['zarahemla','bountiful','nephi','cumorah'];
const icon=k=>`<svg viewBox="-18 -18 36 36" aria-hidden="true">${KINDS[k][1]}</svg>`,AT={};STORIES.forEach((s,i)=>(AT[s.at]??=[]).push(i));
// the story a place shows: the latest one that has happened there, or else the first to come
const shown=L=>L.filter(i=>i<=idx).at(-1)??L[0];
function makePins(){const box=$('pins');box.textContent='';box.className=inCity()?'city':'';pins=[];if(inScene())return;
 const lab=(n,p,c,o)=>{const e=document.createElement('div');e.className='town '+c;e.textContent=n;box.append(e);pins.push({e,p,town:1,...o})};
 if(inCity()){for(const[n,p,c]of CNAMES)lab(n,p,c,{area:c==='area',faint:c==='sm'});AT.zarahemla.forEach(i=>{const e=document.createElement('button');e.className='pin';e.innerHTML='<i></i><span></span>';e.onclick=ev=>nearPin(e,ev).tap();box.append(e);const p=cityStand(STORIES[i].id);pins.push({e,L:[i],i,p:[p[0],p[1]+.3,p[2]],tap:()=>{stop();if(narrow())small=false;go(i)}})});settlePins();return}
 for(const k of MAIN){lab(PLACES[k][3],V.add(SPOT[k],[0,.2,0]),'big',{});if(k==='zarahemla'){const q=pins.at(-1),e=document.createElement('button');e.className=q.e.className;e.textContent='Zarahemla';e.setAttribute('aria-label','Open the city of Zarahemla');e.onclick=()=>toCity();q.e.replaceWith(e);q.e=e}}SEAS.forEach(([n,p,c=''])=>lab(n,p,'area '+c,{area:1,reg:c==='reg'}));
 const O=Object.keys(PLACES).filter(k=>!MAIN.includes(k)&&k!=='newyork').sort((a,b)=>FAINT.has(a)-FAINT.has(b));for(const k of O)lab(PLACES[k][3],V.add(SPOT[k],[0,.15,0]),FAINT.has(k)?'sm':'',{faint:FAINT.has(k)});
 for(const k in AT){const L=AT[k],e=document.createElement('button');e.className='pin';e.innerHTML='<i></i><span></span>'+(L.length>1?`<b>${L.length}</b>`:'');e.onclick=ev=>nearPin(e,ev).tap();box.append(e);const p=SPOT[k];pins.push({e,L,i:L[0],p:[p[0],p[1]+.34,p[2]],flat:PLACES[k][0]==='b'||PLACES[k][0]==='l',tap:()=>{stop();if(narrow())small=false;const c=L.indexOf(idx);go(c<0?shown(L):L[(c+1)%L.length])}})}settlePins()}
// Every icon has one fixed spot on the map. Where stories crowd together the spots are set a little apart, once,
// and the icons are drawn to scale with the land, so they stay put while the map turns and zooms
const PINW=.84,PINGAP=.95;let pinK=1,sideFor=-1;
function settlePins(){const P=pins.filter(q=>q.L),G=inCity()?cityY:yAt;sideFor=-1;
 for(const q of P){q.o=[...q.p];q.x=q.p[0]+Math.cos(q.i*2.4)*.02;q.z=q.p[2]+Math.sin(q.i*2.4)*.02}
 for(let n=0;n<900;n++){let any=0;if(n<600)for(const q of P){q.x+=(q.o[0]-q.x)*.02;q.z+=(q.o[2]-q.z)*.02}
  for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){const A=P[a],B=P[b],dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz)||.001;if(d>=PINGAP)continue;any=1;const k=(PINGAP-d)/d*.5;A.x-=dx*k;A.z-=dz*k;B.x+=dx*k;B.z+=dz*k}if(!any&&n>=600)break}
 for(const q of P){const[x,y,z]=q.o;if(Math.hypot(q.x-x,q.z-z)>=.03)q.p=[q.x,q.flat?y:Math.max(y+G(q.x,q.z)-G(x,z),G(q.x,q.z)+.05),q.z];q.home=q.p}}
// the carved figure keeps a clear space, so nothing covers a face: an icon behind it steps to one side, once for each story
function standClear(){if(sideFor===idx)return;sideFor=idx;const F=stand(S()),c=inCity()?.7:1;for(const q of pins)if(q.L){const[x,y,z]=q.home,dx=x-F[0],dz=z-F[2];q.p=S().k!=='destroy'&&Math.abs(dx)<1.05*c&&dz<.45*c&&dz>-1.7*c?[F[0]+(dx>.1?1:-1)*1.1*c,y,z]:q.home}}
// a tap goes to the icon nearest the finger
const nearPin=(e,ev)=>{let t=pins.find(q=>q.e===e);if(!ev?.clientX)return t;const r=$('pins').getBoundingClientRect();let m=1e9;for(const q of pins)if(q.L&&q.s&&q.e.style.display!=='none'){const d=Math.hypot(q.s[0]*r.width+r.x-ev.clientX,q.s[1]*r.height+r.y-ev.clientY);if(d<m)m=d,t=q}return t};
function spreadPins(w,h){pinK=clamp(h/(cam.dist*.64)*PINW/26,.5,1);$('pins').classList.toggle('far',pinK<.58);standClear();for(const q of pins)if(q.L)q.s=E.project(q.p)}
function placePins(){const w=cv.clientWidth,h=cv.clientHeight,put=[];spreadPins(w,h);// the carved figure keeps a clear space, so nothing covers a face
 const F=stand(S()),f0=E.project(F),f1=E.project([F[0],F[1]+(inCity()?1.4:1.95),F[2]]);let fb=null;if(f0&&f1&&S().k!=='destroy'){const H=(f0[1]-f1[1])*h;fb=[f0[0]*w,(f0[1]+f1[1])/2*h,H*.62,H];put.push(fb)}
 for(const q of pins)if(q.L&&q.s)put.push([q.s[0]*w,q.s[1]*h,26*pinK,24*pinK]);
 for(const q of pins){const s=q.L?q.s:E.project(q.p);let on=s&&s[0]>.01&&s[0]<.99&&s[1]>.02&&s[1]<.98;if(on&&s[1]*h<78&&s[0]*w<450&&!narrow())on=false;if(q.faint&&cam.dist>(narrow()?30:27))on=false;if(q.area&&cam.dist<13)on=false;let dy=q.area?0:21;
  if(on&&q.town){const x=s[0]*w,big=q.e.classList.contains('big'),W=q.e.textContent.length*(q.reg?(narrow()?13:18.5):big?(pinK<.58?8.5:11):7.4),free=y=>!put.some(b=>Math.abs(b[0]-x)<(b[2]+W)/2+2&&Math.abs(b[1]-y)<(b[3]+18)/2),y=s[1]*h;const c=(q.area?[0]:(big?[26,-36,38,-44,52]:[24,-26,38]).map(v=>v*(.35+.65*pinK))).find(d=>free(y+d));if(c==null&&(!big||(fb&&Math.abs(x-fb[0])<(fb[2]+W)/2&&Math.abs(y+24-fb[1])<fb[3]/2)))on=false;else{dy=c??24;put.push([x,y+dy,W,18])}}
  q.e.style.display=on?'':'none';if(!on)continue;q.e.style.transform=`translate(${(s[0]*w).toFixed(1)}px,${(s[1]*h+(q.town?dy:0)).toFixed(1)}px)`+(q.town?' translate(-50%,-50%)':'');if(q.L){const k=q.L.includes(idx)?Math.max(pinK,.75):pinK;q.e.style.transform+=` scale(${k.toFixed(2)})`;q.e.style.setProperty('--k',k.toFixed(2))}
  if(q.L){const i=shown(q.L),t=STORIES[i],now=q.L.includes(idx),st=[i,now,i>idx].join();q.e.style.zIndex=now?3:i<idx?2:1;if(q.st!==st){q.st=st;q.e.className='pin '+t.k+(i>idx?' later':'')+(now?' now':'');q.e.children[0].innerHTML=icon(t.k);q.e.children[1].textContent=t.t+(q.L.length>1?` (${q.L.length} stories here)`:'');q.e.setAttribute('aria-label',`${inCity()?'':PLACES[t.at][3]+': '}${t.t}, ${KINDS[t.k][0]}${q.L.length>1?`, ${q.L.length} stories here`:''}${i>idx?', later in the timeline':''}`)}}}}

/* ---- card and timeline ---- */
let small=false,view=0,kids=false;try{kids=localStorage.getItem('bommap-kids')==='1'}catch(e){}
// words of scripture are set apart, and the reference after them is kept small
const verse=t=>t.replace(/“([^“”]+)”([^“”()]{0,30}?) \(((?:[13] )?[A-Z][A-Za-z— ]+ \d+:[\d–]+)\)/g,'<q>“$1”</q>$2 <small>($3)</small>');
// the telling, with its switch between the full story and the one for kids
const told=s=>{const t=TOLD[s.id];return t[+kids].split(/\n\s*\n/).map(p=>`<p>${verse(esc(p))}</p>`).join('')},telling=s=>`<div class="seg" role="group" aria-label="Story version"><button id="full" data-k="0" aria-pressed="${!kids}">Full story</button><button id="kids" data-k="1" aria-pressed="${kids}">For kids</button></div><div id="told" class="${kids?'kids':''}">${told(s)}</div>`;
// the box is either open or away; the button row under it (nav.js) always stays. Scenes and maps each remember their own choice
let slim=false,nav=null;try{small=localStorage.getItem('bommap-small')==='1';slim=localStorage.getItem('bommap-slim')==='1'}catch(e){}
const away=()=>inScene()?slim:small,stow=v=>{if(inScene())slim=v;else small=v;try{localStorage.setItem('bommap-small',small?'1':'0');localStorage.setItem('bommap-slim',slim?'1':'0')}catch(e){}fold()};
function fold(){const b=$('fold');$('card').classList.toggle('gone',away());b.setAttribute('aria-label','Hide the box');b.title='Hide the box';b.innerHTML=nav.hideWord;dirty=true;nav.sync()}
const URL0='https://www.churchofjesuschrist.org/study/scriptures/';
const link=s=>`<p class="n">Read: ${s.l.map(l=>`<a href="${URL0+l[1]}?lang=eng">${esc(l[0])}</a>`).join(', ')}</p>`,SURE={s:'Where it sits: ',i:'Inferred: ',g:'Best guess: '};
function card(keep){const s=S(),c=$('card');if(!keep)view=0;let h=`<header><h2>${esc(s.t)}</h2><button id="fold" data-go="fold"></button></header><p class="m">${esc(s.p)}, ${esc(s.d)}<br>${esc(s.ref)}</p>`;
 if(inScene()&&s.stages)h+=`<div id="stg" aria-live="polite"></div><div class="row stgs" id="views">${s.stages.map((q,i)=>`<button data-v="${i}" aria-label="Stage ${i+1}: ${esc(q.t)}">${i+1}</button>`).join('')}</div>${telling(s)}`+(s.n?`<p class="n">${esc(s.n)}</p>`:'')+link(s)+`<button data-go="back">Return to the map</button>`;
 else if(inScene())h+=`<blockquote>${esc(s.q)}<cite>${esc(s.qr)}</cite></blockquote><div class="row" id="views">${s.v.map((v,i)=>`<button data-v="${i}" aria-pressed="${!i}">${esc(v[0])}</button>`).join('')}</div><div id="who" aria-live="polite"></div>${telling(s)}`+(s.n?`<p class="n">${esc(s.n)}</p>`:'')+link(s)+`<button data-go="back">Return to the map</button>`;
 else{const cp=inCity()&&CSPOT[s.id],p=cp?[0,0,0,0,cp[2],cp[3]]:PLACES[s.at],more=AT[s.at].filter(i=>i!==idx);h+=`<p class="kind ${s.k}">${icon(s.k)}${esc(KINDS[s.k][0])}</p><p>${esc(s.x)}</p>`+(s.scene?'<button class="go" data-go="scene">Step into the scene</button>':'')+(!inCity()&&here(s)?`<button data-go="city"${s.scene?'':' class="go"'}>Open the city of Zarahemla</button>`:'')+`<p class="n">${SURE[p[4]]}${esc(p[5])}</p>`+(cp?(CROUTES[s.id]?`<p class="n">${idx===RETAKE?'Blue marks the way Moroni and Pahoran’s army came in':'Red marks the Lamanites’ way through the city'}. The path is approximate.</p>`:''):ROUTES[s.id]?'<p class="n">Red marks the attackers’ march and blue the Nephites’. The paths are approximate.</p>':'')+link(s)+(more.length?`<div id="more"><p class="n">${cp?'Also in Zarahemla':'Also here'}</p>${more.map(i=>`<button data-i="${i}" class="${STORIES[i].k}">${icon(STORIES[i].k)}<span>${esc(STORIES[i].t)}</span></button>`).join('')}</div>`:'')+(s.scene?'':'<p class="todo">This scene is still to be carved.</p>')+(cp?'<button data-go="land">Back to the promised land</button>':'')}
 c.innerHTML=h;c.classList.toggle('staged',inScene()&&!!s.stages);c.scrollTop=0;if(inScene()&&s.stages)stageCard();fold();marks()}
function stageCard(){const s=S(),q=s.stages[view],last=view===s.stages.length-1;$('stg').innerHTML=`<p class="kind ${s.k}">${icon(s.k)}Stage ${view+1} of ${s.stages.length}</p><h3>${esc(q.t)}</h3><p>${verse(esc(q.x))}</p><p class="n">${esc(q.r)}</p><button class="go" data-go="stage">${last?'Watch it again':'Next stage'}<span class="of"> (${view+1} of ${s.stages.length})</span></button>`;document.querySelectorAll('#views button').forEach((b,i)=>b.setAttribute('aria-pressed',i===view));nav.sync()}
const stageCam=c=>({...c,dist:c.dist*(narrow()?1.5:tall()?1.25:1)});
function stageTo(v){view=v;stageCard();setStage();const c=S().stages[v].c;setCam(stageCam(c));$('card').querySelector('.go').focus({preventScroll:true});$('card').scrollTop=0;dirty=true}
const tabs=()=>{const e=goal.t[0]>13&&!inCity(),o=e&&goal.t[2]>-6.5;$('b-city').setAttribute('aria-pressed',inCity());$('b-land').setAttribute('aria-pressed',level==='land'&&!e);$('b-old').setAttribute('aria-pressed',!inScene()&&o)};
function marks(){const s=S();
 $('now').firstElementChild.textContent=s.t;$('now').lastElementChild.innerHTML=esc(s.d)+'<em>'+esc(s.ref)+'</em>';$('t').value=idx;$('t').setAttribute('aria-valuetext',s.t+', '+s.d+', '+s.ref);
 [...$('eras').children].forEach((e,i)=>e.setAttribute('aria-current',i===s.e));$('prev').disabled=!idx;$('next').disabled=idx===STORIES.length-1;tabs()}
$('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){kids=b.dataset.k==='1';try{localStorage.setItem('bommap-kids',kids?'1':'0')}catch(e){}document.querySelectorAll('.seg button').forEach(q=>q.setAttribute('aria-pressed',q===b));$('told').innerHTML=told(S());$('told').className=kids?'kids':''}else if(b.dataset.go==='fold'){stow(true);$('d-show').focus({preventScroll:true})}else if(b.dataset.go==='scene')enter(S().id);else if(b.dataset.go==='city')toCity();else if(b.dataset.go==='land')enter('land',true);else if(b.dataset.i){stop();go(+b.dataset.i)}else if(b.dataset.go==='back')enter(outer(),true);
 else if(b.dataset.go==='stage')stageTo((view+1)%S().stages.length);else if(b.dataset.v&&S().stages)stageTo(+b.dataset.v);else if(b.dataset.v){view=+b.dataset.v;const v=S().v[view],m=models[level].cam;document.querySelectorAll('#views button').forEach(q=>q.setAttribute('aria-pressed',q===b));setCam(v[1]?{t:v[1],yaw:v[2],pitch:v[3],dist:v[4]*(narrow()?1.45:tall()?1.2:1)}:sceneCam(m));who(b);nav.sync()}};
// the note about whoever or whatever you are looking at; the whole scene has none
function who(b){const n=view&&(NOTES[S().id]||[])[view-1],w=$('who'),c=$('card');w.innerHTML=n?`<div class="who"><b>${esc(n[0])}</b><p>${esc(n[1])}</p>${n[2]?`<cite>${esc(n[2])}</cite>`:''}</div>`:'';if(!n)return;
 const d=w.firstChild,B=b.getBoundingClientRect(),R=d.getBoundingClientRect();d.style.setProperty('--x',clamp(B.left+B.width/2-R.left,18,R.width-18)+'px');d.classList.toggle('far',R.top-B.bottom>24);
 const C=c.getBoundingClientRect(),head=c.querySelector('header').offsetHeight,over=R.bottom+10-C.bottom;if(over>0)c.scrollBy({top:Math.min(over,B.top-C.top-head-6),behavior:still?'auto':'smooth'})}
// narrow: a phone held upright. tall: an upright tablet, where the box lies along the bottom too
const narrow=()=>nav.phone,tall=()=>nav.sheet&&!nav.phone,sceneCam=m=>({...m,dist:m.dist*(narrow()?(m.wide?1.75:1.55):tall()?Math.max(1.15,.95*cv.clientHeight/cv.clientWidth):Math.max(1,1.35*cv.clientHeight/Math.max(cv.clientWidth-360,300)))});
function focus(){const p=stand(S());if(inScene())return;if(inCity()){setCam({t:[p[0]*.93,p[1]+.35,p[2]*.93],yaw:0,dist:(narrow()?1.35:1)*(CROUTES[S().id]||idx===D0?17:10.8),pitch:S().id==='benjamin'?.52:.7});return tabs()}const L=ROUTES[S().id];setCam({t:[p[0],p[1]+.7,p[2]-.3],yaw:0,dist:(narrow()?1.4:1)*(L?17:13.5),pitch:L?.92:.8});tabs()}
let q0;function go(i,o={}){i=clamp(i,0,STORIES.length-1);if(i===idx&&!o.force&&!inScene())return focus();idx=i;try{localStorage.setItem('bommap-id',STORIES[i].id)}catch(e){}
 clearTimeout(q0);if(inScene())return enter(outer(),true);if(inCity()&&!here(S()))return enter('land',true);marches();card();focus();dirty=true}

/* ---- moving between the maps and the scenes ---- */
let busy=0,cameFrom='land';
const outer=()=>cameFrom==='city'&&here(S())?'city':'land',toCity=()=>{stop();if(narrow())small=true;if(!here(S()))idx=shown(AT.zarahemla);enter('city')};
const pause=ms=>new Promise(r=>setTimeout(r,still?0:ms));
const recent=[];// keep only the last few scenes in memory
function build(l){if(SCENES[l]){const i=recent.indexOf(l);if(i>=0)recent.splice(i,1);recent.push(l);for(let n=0;recent.length>5&&n<recent.length;){const o=recent[n];if(o===level||o===l){n++;continue}recent.splice(n,1);models[o].forEach(q=>E.free(q.mesh));if(models[o].kinds)Object.values(models[o].kinds).forEach(q=>E.free(q));delete models[o]}}if(models[l])return;if(l==='land')models.land=[{mesh:E.mesh(buildLand())}];else if(l==='city'){models.city=[{mesh:E.mesh(buildCity())}];cityPieces()}else{const s=SCENES[l]();models[l]=s.parts.map(p=>({...p,mesh:E.mesh(p.b),b:null}));models[l].cam=s.cam;models[l].light=s.light;models[l].lights=s.lights;if(s.units){models[l].units=s.units;models[l].sets=s.sets;models[l].gy=s.gy;models[l].kinds=Object.fromEntries(Object.entries(s.kinds).map(([k,b])=>[k,E.mesh(b)]))}}}
async function enter(l,foc,v=0){const k=++busy;if(SCENES[l])idx=IX[l];if(l==='city'&&!here(S()))idx=shown(AT.zarahemla);$('veil').textContent=models[l]?'':'Carving…';$('veil').classList.remove('off');goal.dist*=.72;dirty=true;await pause(470);if(k!==busy)return;await new Promise(r=>setTimeout(r,20));build(l);const from=level;level=l;if(!inScene())cameFrom=l;
 const hash=inScene()||inCity()?l:'';try{history.replaceState(null,'',hash?'#'+hash:location.pathname+location.search)}catch(e){}
 if(inScene()){const c=sceneCam(models[l].cam);setCam({...c,dist:c.dist*1.25,yaw:c.yaw-16},true);setCam(c)}
 else{setCam(home(),true);if(inCity()){for(const p of pieces)if(p.lv==='city')p.k0=p.f(S())?1:0}marches();if(foc||(from!==l&&!inCity()))focus()}
 view=v;if(models[l].units){models[l].units.forEach(u=>{u.pos=null;u.t=1});setStage(true)}$('ttl').lastElementChild.hidden=inScene();$('b-back').hidden=!inScene();$('top').classList.toggle('sc',inScene());makePins();card(true);dirty=true;$('veil').classList.add('off')}
const home=o=>{const h=o?OLDW:LV[inCity()?'city':'land'].home;return{...h,dist:h.dist*(narrow()?inCity()?1.95:1.62:tall()?1.3:1)}},fly=o=>{stop();const f=()=>{if(narrow()){small=true;fold()}setCam(home(o));tabs()};if(level!=='land')enter('land').then(f);else f()};
$('b-back').onclick=()=>{stop();enter(outer(),true)};$('b-city').onclick=()=>{if(inCity()){stop();if(narrow()){small=true;fold()}setCam(home())}else toCity()};$('b-land').onclick=()=>fly(false);$('b-old').onclick=()=>fly(true);
$('t').max=STORIES.length-1;$('t').oninput=e=>{stop();go(+e.target.value)};$('prev').onclick=()=>{stop();go(idx-1)};$('next').onclick=()=>{stop();go(idx+1)};
const stop=()=>{clearInterval(playing);playing=null;$('play').textContent='Play'};
$('play').onclick=()=>{if(playing)return stop();$('play').textContent='Pause';if(idx===STORIES.length-1)go(0);playing=setInterval(()=>{if(idx===STORIES.length-1)stop();else go(idx+1)},3200)};
$('eras').innerHTML=ERAS.map((e,i)=>`<button style="flex:${STORIES.filter(s=>s.e===i).length} 1 0${e==='Bonus'?';min-width:50px':''}" data-e="${i}" title="${e}" aria-label="${e}">${e}</button>`).join('');$('eras').onclick=e=>{const b=e.target.closest('button');if(b){stop();go(STORIES.findIndex(s=>s.e==b.dataset.e))}};
$('all').innerHTML=ERAS.map((e,i)=>`<section><h3>${e}</h3>${STORIES.map((s,j)=>s.e===i?`<button data-i="${j}" class="${s.k}">${icon(s.k)}<span>${s.star?'★ ':''}${esc(s.t)}</span>${s.scene?'<small>scene ready</small>':''}</button>`:'').join('')}</section>`).join('');
$('b-all').onclick=()=>{stop();$('dlg').showModal()};$('b-close').onclick=()=>$('dlg').close();$('all').onclick=e=>{const b=e.target.closest('button');if(b){$('dlg').close();go(+b.dataset.i)}};

/* ---- hands on the model ---- */
const pt=new Map();let pinch=null,tap=null;
// inside a scene you can wander over the board, but not off its edge, and never under the ground
const groundAt=(x,z)=>{const g=models[level].gy;let h=0;if(g&&Math.hypot(x,z)<10)try{h=+g(x,z,view)||0}catch(e){}return clamp(h,0,5)};
const stray=()=>{const C=(models[level].light||{}).center||[0,0,0],R=Math.max(((models[level].light||{}).radius||11)*.7,Math.hypot(aimed[0]-C[0],aimed[2]-C[2])),x=goal.t[0]-C[0],z=goal.t[2]-C[2],d=Math.hypot(x,z);if(d>R){goal.t[0]=C[0]+x/d*R;goal.t[2]=C[2]+z/d*R}
 if(roamed){const y=aimed[1],far=clamp(Math.hypot(goal.t[0]-aimed[0],goal.t[2]-aimed[2])/5,0,1);goal.t[1]=Math.max(lerp(y,Math.min(y,1.3),far),far>.1?groundAt(goal.t[0],goal.t[2])+.5:0)}};
const limits=()=>{const s=inScene();goal.pitch=clamp(goal.pitch,s?-.02:.28,s?1.1:1.45);goal.dist=clamp(goal.dist,s?3.2:LV[level].min,s?46:LV[level].max);if(!s){const b=LV[level].b;goal.t[0]=clamp(goal.t[0],b[0],b[1]);goal.t[2]=clamp(goal.t[2],b[2],b[3]);tabs()}else stray();dirty=true};
const pan=(dx,dy)=>{roamed=true;const k=goal.dist*.8/cv.clientHeight,a=goal.yaw*Math.PI/180,f=dy*k/Math.max(Math.sin(goal.pitch),.4);goal.t[0]-=Math.cos(a)*dx*k+Math.sin(a)*f;goal.t[2]-=-Math.sin(a)*dx*k+Math.cos(a)*f};
const turn=(dx,dy)=>{goal.yaw-=dx*.35;goal.pitch+=dy*.005};
cv.oncontextmenu=e=>e.preventDefault();
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);pinch=null;tap=pt.size===1?[e.clientX,e.clientY]:null};
// one finger either moves you around the scene or turns you about its center
let roam=false;try{roam=localStorage.getItem('bommap-look')==='free'}catch(e){}
const lookMarks=()=>document.querySelectorAll('#look button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.l==='1')===roam));lookMarks();
$('look').onclick=e=>{const b=e.target.closest('button');if(!b)return;roam=!roam;lookMarks();try{localStorage.setItem('bommap-look',roam?'free':'pivot')}catch(q){}$('look').querySelector('[aria-pressed=true]').focus({preventScroll:true});$('look').classList.add('say');clearTimeout(said);said=setTimeout(()=>$('look').classList.remove('say'),1800)};let said;
cv.onpointermove=e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],dx=n[0]-o[0],dy=n[1]-o[1];pt.set(e.pointerId,n);
 if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),an=Math.atan2(a[1]-b[1],a[0]-b[0]);if(pinch){goal.dist*=pinch.d/Math.max(d,1);let q=an-pinch.a;if(q>Math.PI)q-=2*Math.PI;if(q<-Math.PI)q+=2*Math.PI;goal.yaw+=q*57.3;goal.pitch+=dy*.0022}pinch={d,a:an}}
 else if((inScene()&&!roam)!==(e.buttons===2||e.shiftKey||e.ctrlKey))turn(dx,dy);else pan(dx,dy);limits()};
cv.onpointerup=cv.onpointercancel=e=>{pt.delete(e.pointerId);pinch=null};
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
function frame(t){requestAnimationFrame(frame);if(!models[level])return;const dt=Math.min((t-last)/1000,.05);last=t;let mv=stepPieces(dt);if(stepUnits(dt))mv=true;const r=still?1:1-Math.exp(-dt*4.2);
 for(const k of['yaw','pitch','dist']){const d=goal[k]-cam[k];if(Math.abs(d)>.0015*(k==='pitch'?.3:1)){cam[k]+=d*r;mv=true}}const d=Math.hypot(...V.sub(goal.t,cam.t));if(d>.002){cam.t=V.mix(cam.t,goal.t,r);mv=true}
 const so=nav.lift;for(const i of[0,1])if(Math.abs(so[i]-shift[i])>.0015){shift[i]=shift[i]===9?so[i]:shift[i]+(so[i]-shift[i])*r;mv=true}else shift[i]=so[i];
 if(!mv&&!dirty)return;dirty=false;paint()}
// on the map the shadows follow the camera, so they stay crisp over both blocks
const mapLight=()=>{const r=clamp(Math.ceil(cam.dist*.13)*4,8,22),q=r/8;return{...(inCity()?idx===D0?DUSK:S().id===NIGHT?GLOW:LV.city.light:LV.land.light),center:[Math.round(cam.t[0]/q)*q,0,Math.round(cam.t[2]/q)*q],radius:r}};
function paint(){const a=cam.yaw*Math.PI/180,c=Math.cos(cam.pitch),eye=V.add(cam.t,V.mul([Math.sin(a)*c,Math.sin(cam.pitch),Math.cos(a)*c],cam.dist)),w=cv.clientWidth,off=shift;
 if(roamed&&inScene())eye[1]=Math.max(eye[1],groundAt(eye[0],eye[2])+.35);
 E.draw(itemsFor(),inScene()?(models[level].lights?.[view]||models[level].light):mapLight(),{eye,target:cam.t,fov:.62,off,near:Math.max(cam.dist*.04,.15),far:cam.dist+70});placePins()}
function route(){const h=location.hash.slice(1);if(h==='city'){idx=here(S())?idx:shown(AT.zarahemla);enter('city')}else if(SCENES[h]){idx=IX[h];enter(h)}else if(IX[h]!=null){idx=IX[h];enter('land',true)}else enter('land')}
nav=mapNav({key:'bommap',stories:STORIES,eras:ERAS,idx:()=>idx,view:()=>view,inScene,hidden:away,hide:stow,refold:fold,refit:()=>{if(!inScene())return focus();const s=S();if(s.stages)setCam(stageCam(s.stages[view].c));else if(!view)setCam(sceneCam(models[level].cam))},stop,dirty:()=>{dirty=true},
 openStory:i=>{const s=STORIES[i];if(!s)return;if(!s.scene)return go(i);idx=i;try{localStorage.setItem('bommap-id',s.id)}catch(e){}enter(s.id)}});
window.bommap={go,enter,get level(){return level},cam,goal,paint};
setTimeout(()=>{try{E=new Engine(cv)}catch(e){console.error(e);$('veil').textContent='This browser can’t show the 3D map. It needs WebGL 2.';return}
 idx=IX.benjamin;try{idx=IX[localStorage.getItem('bommap-id')]??idx}catch(e){}
 makePieces();route();requestAnimationFrame(frame)},60);
}
