// Carved people, trees and boats, shared by the maps and the scenes. People face +z and are about 1.7 tall.
const SKIN='#b98a62',WOOD='#9a6b42',DARKWOOD='#5f3f28';
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sstep=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const POSE={
 stand:{sh:1.36,R:[[0,.27,.21,0],[.1,.265,.2,0],[.45,.225,.165,0],[.85,.185,.135,0],[1.1,.21,.14,0],[1.3,.215,.125,0],[1.4,.15,.095,0],[1.45,.065,.06,0]]},
 kneel:{sh:.95,R:[[0,.27,.43,-.2],[.12,.265,.4,-.19],[.26,.235,.3,-.1],[.42,.2,.17,0],[.66,.185,.14,0],[.86,.215,.14,0],[.97,.155,.1,0],[1.03,.065,.06,0]]},
 sit:{sh:.72,R:[[0,.27,.46,.24],[.12,.27,.45,.23],[.24,.24,.34,.12],[.34,.2,.18,-.02],[.5,.19,.14,-.05],[.66,.21,.135,-.05],[.74,.155,.1,-.05],[.8,.065,.06,-.05]]},
 // up on a seat, with robeLap for the legs
 seat:{sh:.72,R:[[0,.25,.25,.07],[.12,.25,.25,.07],[.24,.225,.22,.04],[.34,.2,.17,-.02],[.5,.19,.14,-.05],[.66,.21,.135,-.05],[.74,.155,.1,-.05],[.8,.065,.06,-.05]]},
 // on a chair: the feet are at y 0 and the seat is at .5
 chair:{sh:1.05,R:[[0,.23,.16,.42],[.4,.225,.17,.36],[.5,.23,.36,.15],[.62,.215,.29,.1],[.74,.19,.145,-.05],[.98,.215,.135,-.05],[1.08,.155,.1,-.05],[1.14,.065,.06,-.05]]}
};
/* o: pose, robe, mantle, hair, beard, veil (cloth on head), long (long hair), L/R (hand positions), lean, side, nod, turn, tilt */
function person(b,x,y,z,ry,o={}){
 if(o.kid&&o.s<.8){const p=o.pose||'stand';child(b,x,y,z,ry,{pose:p==='stand'?p:'kneel',h:1.72*(o.s||.62),robe:o.robe,hair:o.hair,long:o.long||!!o.veil,nod:(o.nod||0)*.6,turn:o.turn,lean:(o.lean||0)*.6,skin:o.skin,band:o.band,...(o.band?{sash:o.band}:{}),R:kidHand(o.R,p)||[-.17,.2,.14],L:kidHand(o.L,p)||[.17,.18,.14]});return}
 const K=o.skin||SKIN,P=POSE[o.pose||'stand'],lean=o.lean||0,side=o.side||0,h0=P.R[2][0],dz=q=>lean*Math.max(0,q-h0),dx=q=>side*Math.max(0,q-h0);
 b.at(x,y,z,()=>{
  const ring=(k,g=0)=>k.map(r=>({y:r[0],rx:r[1]+g,rz:r[2]+g,x:dx(r[0]),z:r[3]+dz(r[0])}));
  const R=ring(P.R);R.forEach((r,i)=>{r.f=[.13,.12,.08,.03,.02,0,0,0][i];r.sh=i<1?.7:1});
  if(o.bare){for(const g of[-1,1])if(o.legs)for(const L of o.legs(g))b.tube(L,[.088,.07,.05,.04].slice(0,L.length),K,{seg:8});else b.tube([[g*.085,.9,0],[g*.1,.5,.09],[g*.035,.09,.02],[g*.035,0,.07]],[.088,.068,.045,.035],K,{seg:8});
   b.loft([[.82,.15,.115],[.98,.145,.105],[1.12,.165,.115],[1.28,.2,.115],[1.38,.15,.09],[1.45,.06,.055]].map(r=>({y:r[0],rx:r[1],rz:r[2]})),K,{seg:14});b.loft([{y:.62,rx:.185,rz:.15},{y:.8,rx:.18,rz:.145},{y:.97,rx:.162,rz:.125}],o.cloth||'#e6dabd',{seg:18,fold:.05,nf:7})}
  else b.loft(R,o.robe||'#a48a66',{seg:22,nf:7});
  if(o.bare);else if(o.mantle){const m=ring(P.R.slice(1,7),.028);m.forEach((r,i)=>r.f=[.1,.08,.05,.02,0,0][i]);
   b.loft(m,o.mantle,{seg:16,nf:6,t0:.95,t1:5.1,cap:false});
   // fold carried over the shoulder and across the chest
   const s=P.sh,w=P.R[4];b.tube([[-.19+dx(s),s+.02,-.02+dz(s)],[-.1+dx(s),s-.05,.13+dz(s)],[.06+dx(w[0]),lerp(w[0],s,.35),w[2]+.04+dz(w[0])+w[3]],[.2+dx(w[0]),w[0]-.06,.09+dz(w[0])+w[3]]],[.05,.06,.062,.05],o.mantle,{seg:6})}
  else{const w=P.R[3];b.loft([{y:w[0]-.02,x:dx(w[0]),z:w[3]+dz(w[0]),rx:w[1]+.012,rz:w[2]+.012},{y:w[0]+.045,x:dx(w[0]),z:w[3]+dz(w[0]),rx:w[1]+.012,rz:w[2]+.012}],'#5c432c',{seg:14})}
  const s=P.sh-.05,zz=P.R[5][3]+dz(s);
  for(const[k,sg]of[['R',-1],['L',1]]){const H=o[k]||[sg*.25,s-.5,.1+zz],S=[sg*.185+dx(s),s,zz],mid=V.mix(S,H,.5),d=Math.hypot(...V.sub(H,S)),bend=Math.max(0,.29-d*.5);
   const E=[mid[0]+sg*(.05+bend*.5),mid[1]-.03-bend*.9,mid[2]-.04-bend*.2],W=V.mix(E,H,.8);
   b.tube([S,V.mix(S,E,.5),E,W],o.bare?[.062,.052,.045,.033]:[.075,.072,.07,.082],o.bare?K:o.sleeve||o.robe||'#a48a66',{seg:8});b.ball(...H,.042,.047,.05,K,{seg:7,rows:4})}
  const top=P.R[7],hy=top[0]+.135;
  b.at(dx(hy),hy,top[3]+dz(hy)+.015,()=>{const hair=o.hair||'#4a3323';
   b.tube([[0,-.17,-.02],[0,-.05,0]],[.052,.05],K);
   b.loft([{y:-.135,rx:.03,rz:.035,z:.045},{y:-.095,rx:.066,rz:.072,z:.022},{y:-.02,rx:.086,rz:.096},{y:.05,rx:.09,rz:.1},{y:.11,rx:.07,rz:.078},{y:.14,rx:.03,rz:.035}],K,{seg:12});
   b.loft([{y:-.045,x:0,z:.1,rx:.019,rz:.026},{y:.03,x:0,z:.092,rx:.009,rz:.012}],K,{seg:5});// nose
   if(o.beard!==false)b.loft([{y:-.2,rx:.02,rz:.02,z:.062},{y:-.15,rx:.058,rz:.05,z:.05},{y:-.085,rx:.08,rz:.078,z:.028},{y:-.05,rx:.083,rz:.068,z:.02}],hair,{seg:10});
   if(o.veil){b.loft([{y:-.36,rx:.17,rz:.12,z:-.06},{y:-.18,rx:.135,rz:.125,z:-.025},{y:0,rx:.112,rz:.122},{y:.09,rx:.105,rz:.114},{y:.15,rx:.06,rz:.07},{y:.165,rx:.01}],o.veil,{seg:12,t0:.85,t1:5.43,cap:false});
    b.loft([{y:.055,rx:.108,rz:.118},{y:.1,rx:.1,rz:.11},{y:.155,rx:.055,rz:.065},{y:.168,rx:.008}],o.veil,{seg:12})}
   else{b.loft([{y:.05,rx:.099,rz:.108},{y:.1,rx:.09,rz:.098},{y:.15,rx:.052,rz:.058},{y:.166,rx:.01}],hair,{seg:12,fold:.03,nf:6});
    if(!o.shaved)b.loft([...(o.long?[{y:-.24,rx:.105,rz:.08,z:-.035},{y:-.15,rx:.112,rz:.1,z:-.02}]:[]),{y:-.09,rx:.098,rz:.1,z:-.012},{y:0,rx:.102,rz:.11},{y:.07,rx:.1,rz:.108}],hair,{seg:14,t0:1.05,t1:5.23,cap:false,fold:.03,nf:9})}
   if(o.tears)for(const[x,y,q]of[[-.043,-.01,.78],[.045,-.028,.86]])b.loft([{y:y-.02*q,rx:.006},{y:y-.012*q,rx:.0125*q},{y:y-.002,rx:.01*q},{y:y+.02*q,rx:.002}].map(k=>({...k,x,z:.089})),'#a9dcf2',{seg:8,glow:.3});
   if(o.band&&!o.plainBand)b.loft([{y:.035,rx:.107,rz:.116},{y:.055,rx:.113,rz:.122},{y:.095,rx:.109,rz:.118},{y:.11,rx:.1,rz:.108}],o.band,{seg:16});
  },o.turn||0,1,o.nod||0,o.tilt||0);
  if(o.pose==='sit'&&o.knees)b.ball(0,.24,.42,.2,.25,.16,o.robe,{seg:10,rows:6});
 },ry,o.s||1,o.rx||0,o.rz||0)}
/* A child, carved as a child and not as a small grown-up: a big round head, a short body and short limbs.
   Stands .96 tall at h 1. Sitting, y is the seat. o: robe, sash, hair, long, pose (stand, sit, kneel), R/L (hands), nod, turn, tilt, lean */
function child(b,x,y,z,ry,o={}){const K=o.skin||SKIN,rb=o.robe||'#c9a46a',hr=o.hair||'#4a3020',p=o.pose||'stand',Y=p==='stand'?.2:p==='kneel'?.0:-.03;
 b.at(x,y,z,()=>{
  if(p==='stand')for(const g of[-1,1]){b.tube([[g*.065,.3,0],[g*.07,.16,.005],[g*.07,.05,0]],[.06,.05,.042],K,{seg:8});b.ball(g*.075,.032,.035,.045,.036,.08,K,{seg:8,rows:5})}
  else if(p==='sit')for(const g of[-1,1]){b.tube([[g*.06,.06,.04],[g*.085,.075,.17],[g*.09,.05,.235]],[.085,.08,.068],rb,{seg:8});b.tube([[g*.09,.05,.225],[g*.09,-.07,.25],[g*.085,-.15,.245]],[.05,.046,.038],K,{seg:8});b.ball(g*.088,-.18,.285,.042,.034,.07,K,{seg:8,rows:5})}
  else{b.ball(0,.06,-.13,.155,.085,.2,rb,{seg:12,rows:6});for(const g of[-1,1])b.ball(g*.07,.04,-.33,.042,.036,.075,K,{seg:8,rows:5})}
  b.at(0,Y,0,()=>{b.loft([{y:0,rx:p==='stand'?.175:.165,rz:p==='stand'?.155:.15,f:.06},{y:.1,rx:.168,rz:.148,f:.04},{y:.22,rx:.15,rz:.132},{y:.33,rx:.135,rz:.11},{y:.4,rx:.1,rz:.085},{y:.43,rx:.05,rz:.05}],rb,{seg:16,nf:7});
   b.loft([{y:.165,rx:.166,rz:.147},{y:.2,rx:.163,rz:.143}],o.sash||'#7a5234',{seg:14});
   for(const[k,g]of[['R',-1],['L',1]]){const H=o[k]||[g*.19,.1,.1],S=[g*.115,.345,0],E=V.add(V.mix(S,H,.5),[g*.035,-.03,-.02]);b.tube([S,E,V.mix(E,H,.72)],[.058,.058,.056],rb,{seg:8});b.ball(...H,.037,.038,.04,K,{seg:8,rows:5})}
   b.at(0,.545,.015,()=>{b.ball(0,0,0,.126,.14,.13,K,{seg:14,rows:9,j:.02});for(const g of[-1,1])b.ball(g*.13,-.01,.0,.018,.03,.022,K,{seg:7,rows:5,j:0});b.ball(0,-.022,.132,.016,.016,.016,K,{seg:7,rows:5,j:0});
    b.loft([{y:.035,rx:.136,rz:.139,z:-.008},{y:.085,rx:.126,rz:.13,z:-.008},{y:.13,rx:.088,rz:.092,z:-.01},{y:.157,rx:.03,rz:.03,z:-.01}],hr,{seg:14,fold:.05,nf:7});
    b.loft([...(o.long?[{y:-.2,rx:.12,rz:.09,z:-.04}]:[]),{y:-.095,rx:.112,rz:.112,z:-.03},{y:-.03,rx:.133,rz:.134,z:-.014},{y:.05,rx:.136,rz:.139,z:-.008}],hr,{seg:16,t0:1.5,t1:4.78,cap:false,fold:.04,nf:9});
    b.loft([{y:.052,rx:.122,rz:.139,z:.0},{y:.09,rx:.122,rz:.136,z:-.002}],hr,{seg:14,fold:.07,nf:9});
    if(o.band)b.loft([{y:.035,rx:.143,rz:.147,z:-.006},{y:.075,rx:.14,rz:.144,z:-.006}],o.band,{seg:16,cap:false});
   },o.turn||0,1,o.nod||0,o.tilt||0)},0,1,o.lean||0)},ry,o.h||1)}
// the lap of someone sitting up on a seat, for pose 'sit': two knees under the robe, the cloth falling from them, and the feet .58 below the seat
function robeLap(b,c){for(const g of[-1,1]){b.tube([[g*.11,.15,.06],[g*.135,.17,.3],[g*.145,.15,.5],[g*.145,.02,.56],[g*.14,-.4,.54]],[.15,.145,.13,.12,.11],c,{seg:10});b.ball(g*.13,-.55,.63,.06,.045,.13,SKIN,{seg:8,rows:5})}
 b.loft([{y:-.48,rx:.265,rz:.135,z:.53},{y:-.15,rx:.25,rz:.125,z:.53},{y:.08,rx:.235,rz:.11,z:.5},{y:.2,rx:.19,rz:.08,z:.44},{y:.235,rx:.1,rz:.04,z:.4}],c,{seg:18,fold:.07,nf:6});b.loft([{y:.0,rx:.24,rz:.2,z:.26},{y:.2,rx:.2,rz:.19,z:.26},{y:.25,rx:.1,rz:.12,z:.26}],c,{seg:14});
 b.loft([{y:-.2,rx:.15,rz:.09,z:.5},{y:.08,rx:.16,rz:.1,z:.5},{y:.2,rx:.16,rz:.13,z:.44},{y:.26,rx:.13,rz:.15,z:.36}],c,{seg:14})}
// where a grown figure's hand would be, on a child
function kidHand(H,p){return H&&[H[0]*.85,clamp((H[1]-(p==='sit'?.67:p==='kneel'?.9:1.31))*.42+.345,.08,.62),H[2]*.62]}
// a halter on a donkey, and the rope from it to the hand that leads. U is where the donkey stands [x,z,turn], H the walker's [x,z,turn,size], hand his hand
function halter(b,U,H,hand){b.at(0,0,0,()=>{const c='#8a5f35',N=[0,1.31,1.175],P=(a,q)=>[Math.cos(a)*q,N[1]+Math.sin(a)*q*.81,N[2]+Math.sin(a)*q*.58];b.tube(Array.from({length:13},(_,i)=>P(i/12*6.283,.116)),Array(13).fill(.016),c,{seg:5});for(const g of[-1,1])b.tube([[g*.116,N[1],N[2]],[g*.128,1.44,1.02],[g*.118,1.56,.88],[0,1.605,.845]],[.014,.014,.014,.014],c,{seg:5})},0,1.02);
 if(!H){b.tube([[0,1.235,1.14],[.1,1.02,1.0],[.2,.98,.78],[.19,1.12,.55],[.12,1.2,.37]],[.017,.017,.017,.017,.017],'#c9ab74',{seg:6});return}const[hx,hy,hz]=hand.map(v=>v*H[3]),wx=H[0]+hx*Math.cos(H[2])+hz*Math.sin(H[2])-U[0],wz=H[1]-hx*Math.sin(H[2])+hz*Math.cos(H[2])-U[1],e=[wx*Math.cos(U[2])-wz*Math.sin(U[2]),hy,wx*Math.sin(U[2])+wz*Math.cos(U[2])],s=[0,1.235,1.14],m=V.mix(s,e,.5);
 b.tube([s,V.add(V.mix(s,e,.25),[0,-.1,0]),V.add(m,[0,-.14,0]),V.add(V.mix(s,e,.75),[0,-.08,0]),e,V.add(e,[0,-.16,.02]),V.add(e,[.02,-.34,.0])],[.017,.017,.017,.017,.02,.016,.014],'#c9ab74',{seg:6})}
const CHRIST={robe:'#e9dcc0',mantle:'#8c3027',hair:'#4b3020',long:true};
function boxPerson(b,x,y,z,ry,o){person(b,x,y,z,ry,o)}

function oliveTree(b,x,y,z,s,seed,{leaf='#6f7a4c',n=9}={}){const r=rng(seed);b.at(x,y,z,()=>{
 const tw=r()*6;const T=[];for(let i=0;i<6;i++)T.push({y:i*.3,rx:[.62,.4,.31,.29,.33,.3][i],rz:[.52,.36,.33,.26,.3,.24][i],x:Math.sin(tw+i*.7)*.07*i,z:Math.cos(tw+i*.9)*.06*i,sh:i?1:.7});
 b.loft(T,'#7d6549',{seg:14,fold:.17,nf:4,ph:tw});const t=T[5];
 for(let i=0;i<n;i++){const a=i/n*6.283+r()*.6,q=.75+r()*.75,h=2.1+r()*1.05,e=[t.x+Math.cos(a)*q,h,t.z+Math.sin(a)*q];
  b.tube([[t.x,1.35,t.z],[t.x+Math.cos(a)*q*.35,1.75,t.z+Math.sin(a)*q*.35],e],[.17,.1,.05],'#7d6549',{seg:6,knot:.3});
  for(let k=0;k<3;k++)b.ball(e[0]+(r()-.5)*.7,e[1]+(r()-.2)*.5,e[2]+(r()-.5)*.7,.42+r()*.22,.27+r()*.14,.42+r()*.2,leaf,{seg:9,rows:5,rough:.34,j:.14})}
 },r()*6,s)}
const bush=(b,x,y,z,s,c)=>{b.cyl(x,y,z,s*.13,s*.5,'#6b5238',{seg:5});b.ball(x,y+s*.75,z,s*.5,s*.42,s*.5,c,{seg:7,rows:4,rough:.3,j:.15})};

// open fishing boat, bow toward +z, about 8 long
function boat(b,{mast=true}={}){const L=[];for(let i=0;i<=12;i++){const t=i/12*2-1,w=1.18*Math.pow(1-Math.pow(Math.abs(t),2.6),.62)+.03,k=.1+.62*Math.pow(Math.abs(t),2.6),g=1.02+.62*Math.pow(Math.abs(t),2.4);L.push({z:t*4,w,k,g})}
 const pts=(q,o)=>[[-1,1],[-.97,.62],[-.76,.25],[-.32,.03],[0,0],[.32,.03],[.76,.25],[.97,.62],[1,1]].map(([a,h])=>[a*Math.max(q.w-o,.01),lerp(q.k+o,q.g,h),q.z*(1-o*.05)]);
 for(const[o,c]of[[0,'#8a5a35'],[.09,'#a5764a']]){const rows=L.map(q=>pts(q,o)),col=[];
  for(let i=0;i<12;i++)for(let j=0;j<8;j++){const cc=b.col(c,.12);const A=[rows[i][j],rows[i][j+1],rows[i+1][j+1],rows[i+1][j]].map(p=>b.v(...p,cc,o&&(j>1&&j<6)?.7:1));b.i.push(A[0],A[1],A[2],A[0],A[2],A[3])}}
 for(const sg of[-1,1])b.tube(L.map(q=>[sg*(q.w-.03),q.g+.02,q.z]),L.map(()=>.075),'#6e4527',{seg:6});
 for(const e of[0,12])b.tube([[0,L[e].k-.05,L[e].z],[0,L[e].g+.35,L[e].z*1.04]],[.1,.08],'#6e4527',{seg:6});
 for(const z of[-2.2,-.9,.5,1.9]){const w=1.1*Math.pow(1-Math.pow(Math.abs(z/4),2.6),.62);b.box(0,.66,z,w*2,.08,.32,'#b08152')}
 b.box(0,.86,-3.05,1.2,.08,1.0,'#b08152');
 if(mast){b.tube([[0,.2,.35],[0,2.6,.35],[.05,5,.35]],[.11,.09,.06],'#7a5030',{seg:8})}
}
