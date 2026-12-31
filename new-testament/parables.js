// More parables for the pop-up book, and a book of all the parables to choose from.
// Every spread n is filled through add (cut card on a hinge), flat (printed on the page) and rise (figures that lift from it).
function popBook(fill,light={},plain){const P=[{b:halfBook(1,plain)},{b:halfBook(-1,plain),half:1},{b:leaf(),page:1}],
 add=(sp,hinge,b)=>{if(typeof b==='function'){const q=new Build();b(q);b=q}P.push({b,sp,hinge})},flat=(sp,f)=>{const b=new Build();f(b);P.push({b,sp,flat:1})},rise=(sp,f)=>{const b=new Build();b.r=rng(sp*13+5);f(b);P.push({b,sp})};fill({add,flat,rise});
 return{parts:P,book:1,cam:{t:[0,.75,.1],yaw:0,pitch:.55,dist:17.5},R:6,light:sun({sun:[-.42,.78,.62],sunC:[1.35,1.12,.8],sky:[.28,.28,.29],gnd:[.16,.12,.09],pt:[0,3.2,2.4],ptC:[.75,.55,.32],par:[2.6,.2,.0005,6],bg:['#1b2015','#0b0d08'],fog:hex2('#0b0d08'),center:[0,.4,0],radius:8.5,...light})}}
const cutHills=(s,h,c,c2,k)=>b=>sheetIn(b,-4.7,4.7,crag(s,h,k),c,{c2});
const cutDisc=(b,x,y,r,c,glow=0,stem='#7a5030')=>{b.at(x,y,0,()=>b.cyl(0,-.03,0,r,.06,c,{seg:30,glow}),0,1,Math.PI/2);0};
const cutSun=(b,x,y,s=1)=>{cutDisc(b,x,y,.42*s,'#e0a53c');b.at(x,y,0,()=>{for(let i=0;i<12;i++){const a=i*.5236,q=s*(.75+.13*(i%2));b.tube([[Math.cos(a)*.52*s,Math.sin(a)*.52*s,0],[Math.cos(a)*q,Math.sin(a)*q,0]],[.04,.008],'#d39a35',{seg:4})}})};
const cutStars=(b,L)=>{for(const[x,y]of L){0;for(let i=0;i<2;i++)b.at(x,y,.03,()=>b.loft([{y:-.13,rx:.003},{y:0,rx:.03},{y:.13,rx:.003}],'#f3cf74',{seg:5,glow:.7}),0,1,0,i*1.57)}};
const furrows=(b,x0,x1,z0,z1,n,c='#7c5636')=>{for(let i=0;i<n;i++){const z=lerp(z0,z1,(i+.5)/n),d=(z1-z0)/n;b.loft([{y:0,rx:(x1-x0)/2,rz:d*.48},{y:.05,rx:(x1-x0)/2-.03,rz:d*.3},{y:.075,rx:(x1-x0)/2-.08,rz:d*.08}].map(q=>({...q,x:(x0+x1)/2,z})),c,{seg:26,j:.12})}};
const wheat=(b,x,z,h,c='#d3a23f',lean=0)=>{b.tube([[x,0,z],[x+lean*.4,h*.55,z],[x+lean,h,z]],[.014,.012,.01],'#b98f3c',{seg:4,j:.14});b.at(x+lean,h-.02,z,()=>b.loft([{y:0,rx:.012},{y:.07,rx:.038,rz:.03},{y:.17,rx:.03,rz:.025},{y:.27,rx:.004}],c,{seg:6,j:.16}),0,1,0,-lean*1.2);b.tube([[x,h*.35,z],[x+.09,h*.55,z+.03],[x+.17,h*.45,z+.04]],[.012,.014,.003],'#c2a04a',{seg:4})};
const sheaf=(b,x,z,s=1)=>b.at(x,0,z,()=>{b.loft([{y:0,rx:.24},{y:.35,rx:.12},{y:.62,rx:.2},{y:.85,rx:.3},{y:1.0,rx:.2}],'#cf9f45',{seg:18,fold:.14,nf:9,j:.12});b.loft([{y:.3,rx:.135},{y:.4,rx:.135}],'#8c5a2c',{seg:12});for(let i=0;i<14;i++){const a=i*2.4,q=.09+.012*i;b.at(Math.cos(a)*q,.88,Math.sin(a)*q,()=>b.loft([{y:0,rx:.02},{y:.09,rx:.04},{y:.24,rx:.004}],'#dcae4c',{seg:5,j:.14}),0,1,Math.sin(a)*.4,-Math.cos(a)*.4)}},0,s);
const sprout=(b,x,z,h,c='#6f8a3f',droop=0)=>{b.tube([[x,0,z],[x+droop*.3,h,z],[x+droop,h*(droop?.55:1.25),z+.02]],[.022,.02,.008],c,{seg:4});for(const g of[-1,1])b.tube([[x,h*.45,z],[x+g*h*.32,h*(droop?.4:.85),z],[x+g*h*.5,h*(droop?.08:.75),z+.03]],[.016,.026,.004],c,{seg:4})};
const crow=(b,x,y,z,ry,s=1,fly=0)=>b.at(x,y,z,()=>{const c='#2c2a2b';b.ball(0,.2,0,.1,.1,.19,c,{seg:8,rows:5});b.ball(0,fly?.26:.24,.2,.068,.066,.075,c,{seg:7,rows:4});b.tube([[0,fly?.26:.23,.25],[0,fly?.24:.13,.36]],[.026,.005],'#c08a3c',{seg:5});b.tube([[0,.2,-.13],[0,.2,-.38]],[.06,.035],c,{seg:5});if(fly)for(const g of[-1,1])b.tube([[g*.05,.24,.02],[g*.26,.44,.02],[g*.54,.5,-.1]],[.055,.085,.008],'#3a3738',{seg:4});else for(const g of[-1,1]){b.tube([[g*.04,.12,0],[g*.04,0,.03]],[.012,.01],'#8a6a3c',{seg:4});b.ball(g*.075,.21,-.03,.035,.07,.17,'#3a3738',{seg:6,rows:4})}},ry,s);
const hog=(b,x,y,z,ry,s=1,c='#b98570')=>b.at(x,y,z,()=>{b.ball(0,.44,-.02,.27,.27,.5,c,{seg:12,rows:8});b.ball(0,.47,.47,.18,.18,.19,c,{seg:9,rows:6});b.tube([[0,.43,.57],[0,.37,.76]],[.095,.082],'#c79680',{seg:9});for(const g of[-1,1]){b.tube([[g*.1,.61,.45],[g*.18,.66,.52],[g*.17,.54,.6]],[.05,.055,.01],'#a8745f',{seg:5});for(const e of[-1,1])b.tube([[g*.14,.28,e*.27],[g*.14,0,e*.27]],[.07,.048],'#a8745f',{seg:6})}b.tube([[0,.52,-.5],[.06,.6,-.58],[0,.64,-.55],[.02,.56,-.6]],[.022,.018,.015,.006],c,{seg:5});for(let i=0;i<7;i++)b.tube([[0,.69-.012*Math.abs(i-3),-.3+i*.1],[0,.76-.012*Math.abs(i-3),-.33+i*.1]],[.02,.004],'#7c5243',{seg:4})},ry,s);
const drachma=(b,x,y,z,s=1,rx=0,ry=0)=>b.at(x,y,z,()=>{b.cyl(0,0,0,.07,.018,'#cfd0c6',{seg:12});b.cyl(0,.016,0,.052,.006,'#eceade',{seg:12})},ry,s,rx);
const crook=(b,x,z,h=1.9)=>b.tube([[x,0,z],[x,h,z],[x+.09,h+.16,z],[x+.22,h+.13,z],[x+.23,h,z]],[.026,.024,.024,.022,.018],'#6e4527',{seg:6});
// a hand lamp, burning or gone out, and the little flask of oil the wise ones brought
const lampAt=(b,p,lit=1,s=1.25)=>b.at(...p,()=>{b.ball(0,.03,0,.1,.05,.075,'#a86a42',{seg:9,rows:5});b.tube([[.07,.035,0],[.15,.06,0]],[.03,.022],'#a86a42',{seg:6});if(lit){b.ball(.15,.15,0,.034,.09,.034,'#ffb545',{seg:7,rows:5,glow:1});b.ball(.15,.12,0,.018,.045,.02,'#fff0b0',{seg:6,rows:4,glow:1})}else b.tube([[.15,.07,0],[.16,.17,.01],[.13,.27,0]],[.012,.01,.003],'#6d6a62',{seg:4})},0,s);
const flask=(b,p,s=1)=>b.at(...p,()=>b.loft([{y:-.12,rx:.04},{y:-.05,rx:.085},{y:.04,rx:.07},{y:.1,rx:.03},{y:.17,rx:.045}],'#6d4a63',{seg:10}),0,s);
const inFront=(x,z,ry,s,p)=>[x+s*(p[0]*Math.cos(ry)+p[2]*Math.sin(ry)),s*p[1],z+s*(-p[0]*Math.sin(ry)+p[2]*Math.cos(ry))];
// a young woman with her lamp; wise ones carry oil too
const maiden=(b,i,x,z,ry,{lit=1,wise=1,s=1.0,R=[-.2,1.12,.4],...o}={})=>{const L=wise?[.24,.98,.3]:[.27,.88,.12];person(b,x,0,z,ry,{robe:pick(wise?['#e8dcc0','#cfd6d2','#e6cfae','#d8dcc0','#e9d6c8']:['#9a6a62','#8d7456','#7a6480','#8a5a4a','#75705a'],i),veil:pick(['#f0e6d0','#d8ccb0','#c9b893','#e3d3a6','#cdbfa6'],i+(wise?0:2)),hair:'#3a281c',beard:false,s,R,L,...o});const f=q=>inFront(x,z,ry,s,q);if(R)lampAt(b,f([R[0],R[1]+.04,R[2]+.03]),lit);if(wise)flask(b,f([L[0],L[1]+.02,L[2]+.06]),s)};
const SOWER={robe:'#a9774a',mantle:'#5f6b4c',hair:'#4b3626',veil:'#e0cfa4'},seedBag=(b,x,z,ry,s=1)=>b.at(x,0,z,()=>{b.tube([[-.17,1.36,.06],[.02,1.12,.2],[.26,.86,.14]],[.022,.022,.022],'#6e4527',{seg:5});b.loft([{y:.6,rx:.08,rz:.06},{y:.7,rx:.17,rz:.12},{y:.86,rx:.16,rz:.12},{y:.9,rx:.13,rz:.1},{y:.86,rx:.11,rz:.08}].map(q=>({...q,x:.27,z:.17})),'#c9ab74',{seg:12,fold:.05,nf:6})},ry,s);

SCENES.sower=()=>popBook(({add,flat,rise})=>{
 // 1. by the way side
 add(0,-3.05,cutHills(5,2.3,'#8c9a5a','#a5b070'));add(0,-2.95,b=>cutSun(b,3.3,3.0,.9));add(0,-2.25,cutHills(12,1.35,'#b9a45c','#cdb974'));flat(0,b=>road(b,.72,1.0,'#d8bd88'));
 rise(0,b=>{furrows(b,-4.4,4.4,-1.75,.05,6);const r=b.r;person(b,-1.7,0,-.1,1.15,{...SOWER,s:1.2,lean:.12,nod:.12,R:[-.5,1.12,.5],L:[.27,.92,.24]});seedBag(b,-1.7,-.1,1.15,1.2);
  for(let i=0;i<46;i++){const t=r(),x=lerp(-1.05,2.9,Math.pow(t,.8)),z=.1+r()*.95+t*.1;b.ball(x,.05+(1-t)*(1-t)*1.0*(r()*.5+.5)*(x<.4?1:0),z,.028,.022,.036,'#e3bd62',{seg:5,rows:3})}
  for(const[x,z,a,s]of[[.75,.75,-1.3,1.15],[1.45,.95,2.4,1.05],[2.1,.6,-.7,1.2],[2.75,.95,-1.9,1],[-.1,1.1,1.4,.95]])crow(b,x,0,z,a,s);
  for(const[x,y,z,a]of[[1.7,2.05,-.5,-1.2],[2.7,1.5,-.2,-1.9],[.9,1.55,-.9,-.6]]){0;crow(b,x,y,z,a,1.15,1)}
  for(const[x,z,s,k]of[[-4.0,.9,.28,3],[3.9,.5,.34,5]])rock(b,x,s*.25,z,s,s*.75,s*.7,k,'#a89468');for(let i=0;i<9;i++)sprout(b,-4.1+i*.13,1.2+.12*(i%2),.16,'#7d8a45')});
 // 2. stony places
 add(1,-3.05,cutHills(21,2.7,'#b98f5c','#cda470'));add(1,-2.95,b=>cutSun(b,-.6,3.25,1.3));add(1,-2.2,cutHills(27,1.6,'#a07a50','#b88f62',1.4));
 rise(1,b=>{const r=b.r;for(let i=0;i<30;i++){const x=-4.3+r()*8.6,z=-1.7+r()*3.0,s=.16+r()*.34*(z<-.4?1.3:.8);if(Math.abs(x-1.65)<.75&&z>-1&&z<.8)continue;rock(b,x,s*.2,z,s*1.1,s*.7,s,i+3,pick(['#b3a084','#9c8a70','#c2ae8e'],i))}
  for(let i=0;i<24;i++){const x=-4.0+r()*7.8,z=-.9+r()*2.1;if(Math.abs(x-1.65)<.55)continue;const dry=i%3;sprout(b,x,z,.3+r()*.16,dry?'#b08f45':'#7f9442',dry?(r()>.5?.2:-.2):0)}
  person(b,1.65,0,-.1,-.7,{...SOWER,pose:'kneel',s:1.24,lean:.3,nod:.35,R:[-.16,.48,.62],L:[.16,.52,.62]});const[X,,Z]=inFront(1.65,-.1,-.7,1.24,[0,0,.72]);sprout(b,X,Z,.5,'#b08f45',.24);jar(b,2.55,.01,.65,.6)});
 // 3. among thorns
 add(2,-3.05,cutHills(33,2.2,'#6f7a55','#88906a'));add(2,-2.2,cutHills(39,1.3,'#8d8455','#a3996a'));
 rise(2,b=>{const r=b.r;for(const[x,z,h,g]of[[-3.6,-1.1,2.3,1],[-2.2,-1.5,2.0,1],[-.9,-1.2,2.5,1],[.6,-1.5,2.1,-1],[2.1,-1.2,2.5,-1],[3.6,-1.4,2.2,-1],[-3.0,.4,1.3,1],[-1.2,.35,1.45,1],[3.3,.35,1.35,-1]])for(let k=0;k<4;k++){const a=(k-1.5)*.42*g,w=(.7+k*.16)*g*(k%2?1:-.7),P=[[x,0,z],[x+w*.25,h*.5,z+a*.3],[x+w*.7,h*(.92-.08*k),z+a*.6],[x+w*1.25,h*(.74-.1*k),z+a*.9]];b.tube(P,[.065,.052,.036,.01],k%2?'#6b5a38':'#77683f',{seg:5,knot:.2});for(let i=0;i<7;i++){const t=(i+.6)/7.4*2.95,q=Math.min(2,Math.floor(t)),p=V.mix(P[q],P[q+1],t-q),d=i%2?1:-1;b.tube([p,[p[0]+d*.05,p[1]+.13,p[2]+.05]],[.018,.002],'#b8a878',{seg:4});if(i%3===1)b.ball(p[0]-d*.05,p[1]-.02,p[2]+.05,.09,.035,.06,'#7d8a50',{seg:6,rows:3})}}
  for(let i=0;i<16;i++)wheat(b,-3.7+i*.44+(r()-.5)*.2,-.35+(r()-.5)*1.0,.55+r()*.3,'#a9a46a',(i%2?1:-1)*.2);
  person(b,1.55,0,.25,-1.0,{...SOWER,s:1.2,lean:.12,nod:.2,R:[-.42,1.2,.45],L:[.3,1.0,.45]});
  // the deceitfulness of riches
  b.box(-1.95,0,1.05,.62,.3,.4,'#7a4a2c');b.at(-1.95,.3,.86,()=>b.box(0,0,.17,.64,.08,.4,'#8a5635'),0,1,-.95);for(let i=0;i<17;i++)drachma(b,-2.17+(i%6)*.09,.29+.02*(i%3),.97+.07*Math.floor(i/6),.9,.3,i);for(let i=0;i<8;i++)b.cyl(-1.5+i*.12,.01,1.25+.1*(i%3),.055,.016,'#dba63e',{seg:9})});
 // 4. good ground
 add(3,-3.05,cutHills(45,2.1,'#7f9a55','#98b06c'));add(3,-2.95,b=>cutSun(b,2.9,3.05,1.05));add(3,-2.2,cutHills(51,1.25,'#c4a24c','#d8b862'));
 rise(3,b=>{const r=b.r;furrows(b,-4.4,4.4,-1.85,-.1,5,'#6d4a2e');for(let j=0;j<5;j++)for(let i=0;i<34;i++)wheat(b,-4.25+i*.257+(r()-.5)*.1,-1.68+j*.35+(r()-.5)*.09,.95+r()*.3-j*.09,j%2?'#dcae4c':'#cf9f3f',(r()-.4)*.16);
  person(b,-.75,0,.55,.35,{...SOWER,s:1.22,nod:-.1,R:[-.38,1.62,.2],L:[.38,1.62,.2]});person(b,1.2,0,.55,-.4,woman(1,{s:1.12,nod:.1,R:[-.2,1.0,.3],L:[.2,1.0,.3]}));b.at(...inFront(1.2,.55,-.4,1.12,[0,.92,.33]),()=>basket(b,0,0,0,.72));
  person(b,.35,0,.95,.3,{robe:'#c98d4a',hair:'#5a3a22',beard:false,s:.74,nod:-.12,R:[-.3,1.5,.2],L:[.24,1.0,.25]});sheaf(b,-2.3,.75,.95);sheaf(b,-3.0,1.05,.85);sheaf(b,-3.45,.5,.95);sheaf(b,2.55,.7,.95);sheaf(b,3.3,.95,.85);basket(b,2.05,0,1.2,1.05);jar(b,-1.6,.01,1.15,.65)})});

SCENES.lost=()=>popBook(({add,flat,rise})=>{
 const SHEP={robe:'#8a6a48',mantle:'#54705f',veil:'#e0cfa4',hair:'#3a281c'},SON={robe:'#8c7a5e',hair:'#4b3020',beard:false},FATHER={robe:'#6a3a4a',mantle:'#c49a48',veil:'#efe3c8',hair:'#d8d0c0'};
 // 1. the lost sheep
 add(0,-3.05,cutHills(61,2.9,'#7d7f86','#9798a0'));add(0,-2.2,cutHills(66,1.7,'#a08a5c','#b7a172'));add(0,-1.2,b=>sheetIn(b,2.2,4.7,x=>1.5*sstep(2.2,3.2,x)*(.8+.4*noise(x*2,9)),'#87734c',{c2:'#a08b62',n:30}));flat(0,b=>road(b,.35,.8,'#cdb585'));
 rise(0,b=>{const r=b.r;person(b,.95,0,.2,-.45,{...SHEP,s:1.28,nod:-.04,R:[-.17,1.24,.22],L:[.17,1.24,.22]});
  // carried on his shoulders, rejoicing
  b.at(.95,0,.2,()=>{b.tube([[-.36,1.4,-.07],[-.18,1.5,-.13],[0,1.5,-.15],[.2,1.5,-.13],[.36,1.44,-.06]],[.09,.15,.155,.15,.1],'#ece2cc',{seg:10,knot:.14});b.tube([[.36,1.46,-.05],[.46,1.56,.05],[.47,1.5,.2]],[.09,.085,.045],'#cdbd9e',{seg:7});for(const g of[-1,1])b.tube([[.42+g*.03,1.59,.03],[.42+g*.12,1.57,.0]],[.026,.008],'#cdbd9e',{seg:4});for(const g of[-1,1])for(const k of[0,.05])b.tube([[g*.27,1.42,-.02],[g*.2,1.3,.14],[g*(.15-k),1.17,.24]],[.045,.032,.024],'#a8977a',{seg:5})},-.45,1.28);
  crook(b,1.85,.35,2.0);
  for(let i=0;i<17;i++){const x=-4.0+r()*2.7,z=-1.55+r()*2.5;sheep(b,x,0,z,.9+r()*1.3,.85+r()*.25)}person(b,-1.25,0,-.55,1.2,man(4,{s:1.12,R:[-.4,1.6,.35],L:[.25,1.0,.25]}));thorn(b,3.0,.75,.9);thorn(b,2.4,-.75,.7);for(const[x,z,s,k]of[[3.8,.1,.55,3],[2.6,1.1,.24,7],[-3.9,1.2,.25,9]])rock(b,x,s*.25,z,s,s*.75,s*.7,k,'#a08c66')});
 // 2. the lost piece of silver
 add(1,-2.7,b=>{sheetIn(b,-4.2,4.2,()=>3.1,'#c9a878',{c2:'#d9bd90',n:60});for(let i=0;i<10;i++)b.box(-3.7+i*.82,2.88,.05,.16,.2,.1,'#6e4527');b.box(2.5,1.45,.03,.75,.95,.05,'#33465c');b.box(2.5,1.4,.07,.95,.1,.14,'#6e4527');for(const[x,y]of[[2.32,2.1],[2.68,1.9],[2.5,1.7]])b.ball(x,y,.07,.022,.022,.02,'#f3cf74',{seg:5,rows:3,glow:.8});b.box(-1.9,1.75,.1,2.0,.07,.26,'#7a5030');for(let i=0;i<5;i++)jar(b,-2.65+i*.37,1.82,.14,.38+.1*(i%2),pick(['#a86a42','#8a5a72','#b98d57'],i));b.box(-3.6,0,.04,.85,1.95,.06,'#6b4529')});
 flat(1,b=>{for(let i=0;i<9;i++)for(let k=0;k<4;k++)b.box(-3.9+i*.975,.0,-1.9+k*.86,.93,.014,.82,(i+k)%2?'#c4ab7c':'#b99f70',{j:.1})});
 rise(1,b=>{person(b,-.55,0,.05,.55,woman(1,{pose:'kneel',s:1.35,lean:.22,nod:.06,robe:'#56718a',veil:'#ece0c4',R:[-.36,1.12,.42],L:[.3,.98,.52]}));const f=q=>inFront(-.55,.05,.55,1.35,q);lampAt(b,f([-.36,1.15,.42]),1,1.6);const c=f([.3,1.08,.56]);drachma(b,c[0],c[1],c[2],2.0,1.35,.3);for(let i=0;i<8;i++){const a=i*.785;b.tube([[c[0]+Math.cos(a)*.22,c[1]+.02+Math.sin(a)*.22,c[2]+.04],[c[0]+Math.cos(a)*.34,c[1]+.02+Math.sin(a)*.34,c[2]+.04]],[.011,.003],'#f3cf74',{seg:4,glow:.8})}
  b.box(-2.7,.62,-.35,1.35,.08,.75,'#8a5a35');for(const x of[-3.25,-2.15])for(const z of[-.62,-.08])b.box(x,0,z,.09,.63,.09,'#6e4527');for(let i=0;i<9;i++)drachma(b,-3.12+(i%5)*.2,.7,-.45+.22*Math.floor(i/5),1.2);
  b.tube([[1.0,.02,-.75],[1.35,1.75,-1.0]],[.03,.026],'#8a6238',{seg:6});b.at(1.0,0,-.75,()=>b.loft([{y:0,rx:.24,rz:.1},{y:.3,rx:.1,rz:.07},{y:.42,rx:.045}],'#c9a552',{seg:14,fold:.12,nf:7}),0,1,0,-.18);b.box(-1.55,0,.95,.5,.34,.42,'#93603a');
  person(b,2.35,0,-.2,-1.0,woman(3,{s:1.18,R:[-.22,1.35,.36],L:[.22,1.35,.36],nod:.04}));person(b,3.15,0,.3,-1.15,woman(2,{s:1.15,R:[-.32,1.55,.3],L:[.2,1.0,.3]}));person(b,3.45,0,-.85,-1.0,woman(0,{s:1.12}));jar(b,-3.8,.01,.75,.9);basket(b,2.2,0,1.05,.85)});
 // 3. the far country
 add(2,-3.05,cutHills(71,2.0,'#9a7a5a','#b0906c'));add(2,-2.95,b=>{for(let i=0;i<9;i++){const h=1.9+.55*hash2(i,4),x=1.5+i*.33;b.box(x,0,0,.32,h,.07,pick(['#b98d6a','#a97a5e','#c79c78'],i));b.box(x,h*.8,.04,.07,.14,.03,'#f0b85a',{glow:.6})}});add(2,-2.15,cutHills(77,1.05,'#8a7348','#a08a5c'));
 rise(2,b=>{const r=b.r;person(b,-.55,0,.25,.35,{...SON,pose:'sit',s:1.36,lean:.32,nod:.42,R:[-.13,.72,.3],L:[.22,.5,.52]});rock(b,-.55,.12,-.12,.6,.34,.42,4,'#94815f');
  for(const[x,z,a,s,c]of[[1.35,.45,-1.35,1.2,'#b98570'],[2.55,.85,-2.2,1.05,'#a87562'],[2.75,-.45,-.9,1.2,'#c0907a'],[-2.3,.75,1.25,1.1,'#b07c68'],[-2.9,-.45,.8,1.0,'#8d6455']])hog(b,x,0,z,a,s,c);for(const[x,z]of[[3.55,.35],[3.7,.75]])hog(b,x,0,z,-1.6,.6,'#c99a84');
  b.box(.5,0,.95,1.15,.2,.42,'#7a5030');b.box(.5,.17,.95,1.0,.05,.3,'#4e3420');for(let i=0;i<13;i++)b.at(.08+(i%7)*.14,.24,.87+.13*(i%2),()=>b.tube([[-.11,0,0],[0,.03,.02],[.11,0,0]],[.012,.03,.01],'#5a3520',{seg:5}),i);
  b.tube([[-3.6,0,-1.0],[-3.5,.9,-1.0],[-3.7,1.7,-1.0],[-3.5,2.5,-1.0]],[.17,.13,.09,.04],'#6b5238',{seg:7,knot:.3});for(const[y,x,z]of[[1.1,-2.6,-.8],[1.5,-4.4,-1.1],[1.9,-2.9,-1.1],[2.1,-4.2,-.9]])b.tube([[-3.6,y,-1],[(x-3.6)/2,y+.3,(z-1)/2],[x,y+.65,z]],[.07,.045,.01],'#6b5238',{seg:5,knot:.3});
  for(let i=0;i<5;i++){b.box(1.0+i*.72,0,-1.35,.09,.75,.09,'#6e4527');if(i<4)for(const y of[.28,.56])b.box(1.36+i*.72,y,-1.35,.74,.06,.05,'#8a5a35')}});
 // 4. his father ran
 add(3,-3.05,cutHills(81,2.2,'#7f9a5a','#99b070'));add(3,-2.95,b=>cutSun(b,-3.2,2.95,.95));add(3,-2.1,b=>{sheetIn(b,1.3,4.4,x=>x>2.1&&x<3.7?2.75:2.15,'#d0b083',{c2:'#dfc59c',n:90});b.box(2.9,0,.03,.75,1.5,.05,'#5a3a24');for(const x of[1.75,4.05])b.box(x,1.1,.03,.36,.5,.05,'#4a3424');for(let i=0;i<4;i++)b.box(2.3+i*.4,2.7,.03,.2,.18,.07,'#b98d57')});flat(3,b=>road(b,.45,1.35,'#dcc291'));
 rise(3,b=>{person(b,-.28,0,.35,1.45,{...SON,s:1.2,lean:.1,nod:.35,R:[-.1,1.18,.42],L:[.16,1.15,.42]});person(b,.42,0,.35,-1.5,{...FATHER,s:1.28,lean:.16,nod:.16,R:[-.2,1.18,.5],L:[.2,1.26,.48]});
  person(b,2.0,0,.15,-1.2,man(2,{s:1.12,R:[-.28,1.05,.36],L:[.28,1.05,.36]}));{const q=inFront(2.0,.15,-1.2,1.12,[0,1.0,.42]);b.at(...q,()=>{b.loft([{y:-.65,rx:.3,rz:.05},{y:-.2,rx:.31,rz:.07},{y:.08,rx:.32,rz:.09},{y:.12,rx:.27,rz:.05}],'#8c3027',{seg:16,fold:.08,nf:9});b.box(0,.02,.02,.6,.05,.17,'#d9a441')},-1.2)}
  person(b,3.0,0,.55,-1.3,man(7,{s:1.08,beard:false,R:[-.16,1.02,.38],L:[.16,1.02,.38]}));{const q=inFront(3.0,.55,-1.3,1.08,[0,1.0,.42]);b.at(...q,()=>{b.box(0,0,0,.4,.04,.26,'#8a5a35');for(const g of[-1,1])b.ball(g*.09,.07,0,.06,.045,.11,'#6e4527',{seg:7,rows:4})},-1.3)}
  oliveTree(b,-3.4,0,-.9,.82,6);oliveTree(b,3.95,0,-1.0,.6,9);b.tube([[-1.35,.03,.95],[-.5,.03,1.15]],[.026,.02],'#6e4527',{seg:5});for(const[x,z,s,k]of[[-2.3,1.1,.24,3],[-4.1,.6,.35,5]])rock(b,x,s*.25,z,s,s*.75,s*.7,k,'#a89468')});
 // 5. the elder brother
 add(4,-3.05,cutHills(91,2.1,'#4f6072','#64788a'));add(4,-2.95,b=>{cutDisc(b,-3.4,3.1,.33,'#f4ecd2',.6,'#4a3a2e');cutStars(b,[[-2.4,2.9],[-4.1,2.6],[-1.6,3.2]])});add(4,-1.75,b=>{sheetIn(b,.2,4.4,()=>2.75,'#c9a878',{c2:'#d8bd92',n:60});for(let i=0;i<9;i++)b.box(.45+i*.46,2.72,.03,.24,.2,.07,'#b98d57');b.box(2.75,.0,.03,2.7,2.05,.05,'#e9a84c',{glow:.42});for(const x of[1.4,4.1])b.box(x,0,.08,.13,2.15,.14,'#6e4527');b.box(2.75,2.05,.08,2.85,.14,.16,'#6e4527');for(let i=0;i<4;i++){b.tube([[1.75+i*.66,2.05,.14],[1.75+i*.66,1.82,.14]],[.01,.01],'#4a3a2e',{seg:4});b.ball(1.75+i*.66,1.77,.14,.06,.07,.06,'#ffca66',{seg:7,rows:4,glow:1})}});
 rise(4,b=>{b.box(2.75,0,-.75,2.2,.62,.55,'#8a5a35');b.box(2.75,.62,-.75,2.3,.05,.62,'#efe3c8');for(let i=0;i<5;i++)i%2?basket(b,1.95+i*.4,.66,-.72,.42):b.ball(1.95+i*.4,.74,-.7,.15,.1,.12,'#b8753c',{seg:8,rows:5});
  person(b,2.75,0,-1.25,0,{robe:'#8c3027',mantle:'#d9b45c',hair:'#4b3020',beard:false,s:1.16,R:[-.3,1.1,.3],L:[.3,1.1,.3]});person(b,1.95,0,-1.25,.3,man(3,{s:1.1,R:[-.35,1.6,.2]}));person(b,3.6,0,-1.25,-.4,woman(3,{s:1.08,L:[.32,1.55,.2]}));person(b,3.75,0,.35,-1.1,man(9,{s:1.05,R:[.08,1.2,.3],L:[-.12,1.05,.3]}));b.at(...inFront(3.75,.35,-1.1,1.05,[0,1.13,.34]),()=>b.tube([[-.28,0,0],[.28,.05,.05]],[.02,.026],'#b98d57',{seg:6}),-1.1);
  person(b,-2.05,0,.35,-.75,{robe:'#6d6a4a',mantle:'#4a4a42',hair:'#3a281c',s:1.22,nod:.2,turn:.35,R:[.12,1.08,.24],L:[-.12,1.0,.24]});person(b,-.6,0,.4,-1.45,{...FATHER,s:1.22,lean:.08,R:[-.28,1.1,.52],L:[.24,1.28,.48]});b.tube([[-3.2,0,.35],[-2.95,1.95,.05]],[.03,.026],'#8a6238',{seg:6});b.box(-3.22,0,.38,.3,.26,.06,'#6d6a62');sheaf(b,-3.75,-.35,.85);sheaf(b,-3.9,.6,.75)})},{pt:[2.7,2.6,1.8]});

SCENES.virgins=()=>popBook(({add,flat,rise})=>{const N={sky:['#2f3f58','#455a78']};
 const night=(sp,s)=>{add(sp,-3.05,cutHills(s,2.3,...N.sky));add(sp,-2.95,b=>{cutDisc(b,3.3,3.2,.36,'#f4ecd2',.6,'#4a3a2e');cutStars(b,[[2.2,3.25],[-3.6,3.1],[-2.2,3.4],[-.6,3.0],[1.0,3.35],[4.2,2.6]])});add(sp,-2.2,cutHills(s+6,1.3,'#4c5a50','#62715f'))};
 // 1. ten lamps
 night(0,101);flat(0,b=>road(b,.2,1.9,'#a08f72'));
 rise(0,b=>{for(let i=0;i<5;i++){maiden(b,i,-3.75+i*.72,i%2?.55:-.45,1.15+.1*(i%3),{s:1.08+.04*(i%2),nod:.05})}for(let i=0;i<5;i++)maiden(b,i,.75+i*.74,i%2?-.4:.6,1.1+.12*(i%3),{wise:0,s:1.08+.04*(i%2),nod:-.04});for(const[x,z,s,k]of[[-4.2,1.2,.2,3],[4.2,-1.1,.35,5]])rock(b,x,s*.25,z,s,s*.75,s*.7,k,'#7d7462')});
 // 2. the cry at midnight
 night(1,113);add(1,-1.95,b=>city(b,-3.1,.9,1.05));flat(1,b=>road(b,-.75,.9,'#a08f72'));
 rise(1,b=>{person(b,-.1,0,-.55,-.15,man(5,{s:1.2,nod:-.12,R:[-.62,1.62,.12],L:[.2,1.42,.22]}));b.tube([[-.1-.62*1.19,1.75,-.32],[-.1-.62*1.19,2.35,-.3]],[.03,.045],'#6e4527',{seg:6});b.ball(-.84,2.5,-.3,.09,.19,.09,'#ffb545',{seg:8,rows:6,glow:1});
  for(let i=0;i<5;i++){const x=-3.8+i*.72,z=i%2?.95:.25;maiden(b,i,x,z,.35,{s:1.05,...(i>2?{pose:'kneel',R:[-.18,.78,.5],L:[.2,.72,.48],nod:.25}:{nod:.18})})}
  for(let i=0;i<3;i++)maiden(b,i,1.0+i*1.0,.75-.35*(i%2),-1.2,{wise:0,lit:0,s:1.08,nod:.22,L:[.24,1.05,.42]});
  // two still asleep where they sat down
  maiden(b,3,2.4,-.75,-.5,{wise:0,lit:0,pose:'sit',s:1.1,nod:.5,R:[-.14,.5,.5],L:[.16,.42,.42],tilt:.15});maiden(b,4,3.6,-.45,-.7,{wise:0,lit:0,pose:'sit',s:1.1,nod:.55,R:[-.14,.5,.5],L:[.16,.42,.42],tilt:-.15});
  // the bridegroom's company, still far off
  for(let i=0;i<5;i++){const x=.9+i*.3,z=-1.6;person(b,x,0,z,-.4,{...(i===2?{robe:'#f3ead6',mantle:'#d9a441'}:man(i+2)),s:.46});if(i!==2){b.tube([[x-.1,.5,z+.05],[x-.1,.85,z+.05]],[.012,.014],'#6e4527',{seg:4});b.ball(x-.1,.91,z+.05,.03,.07,.03,'#ffb545',{seg:6,rows:4,glow:1})}}});
 // 3. the door was shut
 add(2,-3.05,cutHills(125,2.2,...N.sky));add(2,-2.95,b=>{cutDisc(b,-3.6,3.2,.34,'#f4ecd2',.6,'#4a3a2e');cutStars(b,[[-2.6,3.0],[-1.5,3.3],[-4.3,2.5]])});
 add(2,-2.1,b=>{sheetIn(b,.35,4.5,()=>3.0,'#d9ad62',{c2:'#ecc67c',n:60});for(let i=0;i<9;i++)b.box(.6+i*.46,2.97,.03,.24,.2,.07,'#b98d57');for(let i=0;i<6;i++)b.tube([[.6+i*.65,2.65,.08],[.92+i*.65,2.4,.12],[1.25+i*.65,2.65,.08]],[.035,.06,.035],i%2?'#8c3027':'#6d7f42',{seg:6});for(let i=0;i<5;i++){b.tube([[.95+i*.75,2.6,.16],[.95+i*.75,2.14,.16]],[.01,.01],'#4a3a2e',{seg:4});b.ball(.95+i*.75,2.08,.16,.07,.085,.07,'#ffca66',{seg:7,rows:4,glow:1})}});
 flat(2,b=>{for(let i=0;i<5;i++)for(let k=0;k<4;k++)b.box(.85+i*.82,0,-1.6+k*.8,.79,.014,.77,(i+k)%2?'#c79a5a':'#d8b070',{j:.08})});
 rise(2,b=>{// the wall between, with its door shut fast
  for(const[z,d]of[[-1.62,.75],[.78,.95]])b.box(.28,0,z,.24,2.75,d,'#b99463');b.box(.28,2.05,-.48,.24,.7,1.6,'#b99463');b.box(.28,2.75,-.42,.32,.12,3.4,'#d8bd92');b.box(.2,0,-.48,.12,2.05,1.55,'#5a3a24');for(let i=0;i<5;i++)b.box(.13,.03,-1.12+i*.32,.03,1.98,.28,'#7a4e2e',{j:.12});for(const y of[.45,1.5])b.box(.1,y,-.48,.03,.11,1.45,'#3a2a1f');b.ball(.08,1.0,.08,.03,.09,.07,'#c99a45',{seg:8,rows:5});
  maiden(b,0,-.62,-.5,1.5,{wise:0,lit:0,s:1.15,R:[-.12,1.42,.46],L:[.18,1.3,.5],nod:-.05});[[-1.45,.35,1.35],[-1.75,-.75,1.45],[-2.75,.15,1.3],[-3.45,-.65,1.2]].forEach(([x,z,a],i)=>maiden(b,i+1,x,z,a,{wise:0,lit:0,s:1.1,nod:i>1?.25:.02,L:i?[.2,.95,.3]:[.24,1.4,.4]}));
  person(b,2.35,0,-.65,-.15,{robe:'#f7efdc',mantle:'#d9a441',hair:'#4b3020',s:1.3,R:[-.45,1.12,.36],L:[.45,1.12,.36]});b.at(2.35,1.3*1.62,-.65,()=>{for(let i=0;i<12;i++)b.ball(Math.cos(i*.524)*.14,.0,Math.sin(i*.524)*.15,.035,.03,.035,i%3?'#6d7f42':'#e8c04c',{seg:5,rows:3})});
  [[1.15,.35,.8],[1.5,-1.15,.9],[3.25,-1.15,-.7],[3.45,.1,-1.2],[4.05,-.6,-1.1]].forEach(([x,z,a],i)=>maiden(b,i,x,z,a,{s:1.08}));b.box(2.65,0,.75,1.4,.42,.5,'#8a5a35');b.box(2.65,.42,.75,1.5,.04,.56,'#f3ead6');for(let i=0;i<4;i++)i%2?jar(b,2.1+i*.36,.46,.75,.42,'#c99a45'):basket(b,2.1+i*.36,.46,.75,.5)})},{sunC:[.78,.8,.95],sky:[.24,.27,.36],pt:[2.3,2.3,1.5],ptC:[1.1,.75,.36]});

/* ---- the book of all the parables ---- */
// id and spread to open, name, verses, and where its small pop-up stands on the page
const PARABLES=[
 {id:'sower',v:0,t:'The sower',r:'Matthew 13',x:-3.45,z:-1.35},{id:'samaritan',v:0,t:'The good Samaritan',r:'Luke 10',x:-1.55,z:0.35},{id:'lost',v:0,t:'The lost sheep',r:'Luke 15',x:-3.45,z:1.95},
 {id:'lost',v:1,t:'The lost coin',r:'Luke 15',x:3.45,z:-1.35},{id:'lost',v:2,t:'The prodigal son',r:'Luke 15',x:1.55,z:0.35},{id:'virgins',v:0,t:'The ten virgins',r:'Matthew 25',x:3.45,z:1.95}];
SCENES.parables=()=>{const at=i=>[PARABLES[i].x,PARABLES[i].z];const s=popBook(({add,flat,rise})=>{
 add(0,-3.05,cutHills(131,2.0,'#7f9258','#9aac6e'));add(0,-2.95,b=>cutSun(b,0,2.75,1.05));add(0,-2.45,cutHills(137,1.05,'#c2a45e','#d4b973'));
 flat(0,b=>{for(const p of PARABLES){b.cyl(p.x,.0,p.z,1.0,.012,'#8c3027',{seg:36});b.cyl(p.x,.008,p.z,.96,.012,'#e2cd98',{seg:36})}});
 rise(0,b=>{const put=(i,f)=>b.at(at(i)[0],.02,at(i)[1],()=>f(b),0,1.02);
  put(0,b=>{furrows(b,-.85,.85,-.5,.55,4);person(b,-.2,0,0,.7,{...SOWER,s:1,lean:.1,R:[-.45,1.12,.5],L:[.27,.92,.24]});seedBag(b,-.2,0,.7);for(let i=0;i<10;i++)b.ball(.2+(i%4)*.13,.1+.09*(i%5),.35+.06*(i%3),.026,.02,.03,'#e3bd62',{seg:5,rows:3});for(let i=0;i<8;i++)wheat(b,-.75+i*.2,-.45,.7+.08*(i%3));crow(b,.6,.05,.4,-1.2,.8)});
  put(1,b=>{donkey(b,.1,0,-.1,.9,.88,'#8a7a68');person(b,.1,.42,-.12,.9,{bare:1,hair:'#4b3626',pose:'sit',s:.85,lean:.2,nod:.4,R:[-.1,.6,.3],L:[.1,.6,.3]});person(b,-.55,0,.35,.9,{...SAM,s:1,nod:.05,R:[-.2,1.0,.3],L:[.32,1.15,.25]})});
  put(2,b=>{person(b,.05,0,-.1,0,{robe:'#8a6a48',mantle:'#54705f',veil:'#e0cfa4',hair:'#3a281c',s:1.05,R:[-.17,1.24,.22],L:[.17,1.24,.22]});b.at(.05,0,-.1,()=>{b.tube([[-.36,1.4,-.07],[-.18,1.5,-.13],[0,1.5,-.15],[.2,1.5,-.13],[.36,1.44,-.06]],[.09,.15,.155,.15,.1],'#ece2cc',{seg:10,knot:.14});b.tube([[.36,1.46,-.05],[.46,1.56,.05],[.47,1.5,.2]],[.09,.085,.045],'#cdbd9e',{seg:7})},0,1.05);sheep(b,-.6,0,.2,.6,.8);sheep(b,.62,0,.25,-.5,.75)});
  put(3,b=>{person(b,0,0,-.05,.1,woman(1,{pose:'kneel',s:1.2,robe:'#56718a',veil:'#ece0c4',lean:.12,R:[-.36,1.05,.4],L:[.32,.98,.45]}));lampAt(b,inFront(0,-.05,.1,1.2,[-.36,1.08,.4]),1,1.3);const c=inFront(0,-.05,.1,1.2,[.32,1.08,.48]);drachma(b,c[0],c[1],c[2],1.9,1.35);jar(b,-.65,0,-.35,.75)});
  put(4,b=>{person(b,-.28,0,.05,1.45,{robe:'#8c7a5e',hair:'#4b3020',beard:false,s:1,lean:.1,nod:.35,R:[-.1,1.18,.42],L:[.16,1.15,.42]});person(b,.3,0,.05,-1.5,{robe:'#6a3a4a',mantle:'#c49a48',veil:'#efe3c8',hair:'#d8d0c0',s:1.07,lean:.16,nod:.16,R:[-.2,1.18,.5],L:[.2,1.26,.48]})});
  put(5,b=>{maiden(b,0,-.45,.05,.2,{});maiden(b,1,.1,-.25,0,{});maiden(b,2,.6,.1,-.2,{wise:0,lit:0,nod:.15})})})},{},1);
 s.cam={t:[0,.35,.2],yaw:0,pitch:.86,dist:16.5};return s};
