// The city of Zarahemla, close up. The text names a few things in it; everything else, and where each one stands, is imagined.
// north is at the back, and the river runs along the east side, as on the big map
const CW=[9.6,7.7],GATES=[[-4.6,7.5],[9.4,3.6],[-4.6,-7.45]];
const wallP=a=>{const c=Math.cos(a),s=Math.sin(a),q=(Math.abs(c)**2.7+Math.abs(s)**2.7)**(-1/2.7);return[c*q*CW[0],s*q*CW[1]]};
const wallR=(x,z)=>(Math.abs(x/CW[0])**2.7+Math.abs(z/CW[1])**2.7)**(1/2.7);// 1 on the wall
const RIV=[[13.6,-13],[13.0,-9],[13.7,-5],[12.9,-1],[13.3,3],[12.6,7],[13.4,13]];
const HIGHWAY=[[-4.9,13],[-4.7,9.5],[-4.6,7.5],[-4.8,4.6],[-4.7,1.6],[-4.8,-1.6],[-4.6,-4.8],[-4.6,-7.5],[-5.6,-9.2],[-9.5,-9.7],[-13,-9.0],[-17,-9.8]],EASTW=[[-4.7,3.9],[0,4.1],[5,3.8],[9.4,3.6],[13.2,3.4],[17,2.6]],LANES=[[[-4.7,1.6],[-7,.6],[-9,.2]],[[3.4,3.9],[4.0,1.2],[4.0,-3.2],[1.5,-6.3]],[[-4.6,-4.8],[-1,-5.9],[1.5,-6.3],[7.6,-5.2]],[[2,4.0],[2.4,6.8]]];
const roadD=(x,z)=>Math.min(segDist(HIGHWAY,x,z),segDist(EASTW,x,z)),laneD=(x,z)=>Math.min(...LANES.map(L=>segDist(L,x,z)));
const COURT=[-3.4,3.2,-5.0,3.0],inBox=([a,c,d,e],x,z,g=0)=>x>a-g&&x<c+g&&z>d-g&&z<e+g;
const MARKET=[-8.0,-5.4,-4.9,-1.0],GARDEN=[-8.0,-5.35,1.4,4.4],KINGS=[4.9,8.1,-4.0,-.9],JUDGE=[4.9,7.9,.2,2.7],SOLID=[COURT,MARKET,GARDEN,KINGS,JUDGE];
function cityY(x,z){const w=wallR(x,z),d=segDist(RIV,x,z);let h=.3+(fbm(x*.32+5,z*.32)-.5)*.3*sstep(.95,1.25,w);h+=1.5*sstep(-11,-17,x)*fbm(x*.4,z*.4+7)*1.4+.9*sstep(-9.4,-12.5,z)*fbm(x*.35+2,z*.35)*(x<11?1:.3);
 if(roadD(x,z)<.9)h=lerp(.3,h,sstep(.4,.9,roadD(x,z)));if(inBox(COURT,x,z))h=.38;return lerp(.05+(noise(x*2,z*2)-.5)*.03,h,sstep(.72,1.25,d))}
function cityColor(x,z){const d=segDist(RIV,x,z),n=fbm(x*.8+3,z*.8);if(d<.86)return mixC('#4f8f96','#3a727f',clamp((.8-d)*1.1+(n-.5)*.6,0,1));let k=mixC('#66783f','#8f8a50',n*1.5-.3);const w=wallR(x,z);
 k=V.mix(k,mixC('#b8a071','#a68c5e',n),sstep(1.03,.96,w)*.86);const r=Math.min(roadD(x,z),laneD(x,z)+.16)+(noise(x*3,z*3)-.5)*.1;k=V.mix(k,hex('#dcc798'),1-sstep(.3,.52,r));if(inBox(COURT,x,z))k=mixC('#e2d3ac','#d3c193',noise(x*1.7,z*1.7));if(inBox(MARKET,x,z))k=mixC('#cdb27e','#bfa06a',n);if(inBox(GARDEN,x,z))k=mixC('#6b7f40','#7f8d48',n);
 if(d<1.3)k=V.mix(k,hex('#d2bd8a'),.7);const f=fieldAt(x,z);if(f)k=V.mix(k,hex(Math.sin((f[4]?x:z)*13)>0?'#7a5d3a':'#6f8040'),.8);return k}
// fields of maize outside the wall
const FIELDS=[[-15.2,-10.9,-6.4,-2.4,0],[-15.0,-10.9,-1.4,2.4,1],[-15.0,-10.7,3.4,7.0,0],[-1.6,4.0,9.0,11.6,1],[5.2,10.2,9.0,11.4,0]],fieldAt=(x,z)=>FIELDS.find(f=>inBox(f,x,z));
const flatRoof=(b,w,d,h,n,roof)=>{b.box(0,-.1,0,w,.34,d,'#d8c698',{taper:.97});b.box(0,.24,0,w*.98,.06,d*.98,REDP);b.box(0,.02,d*.5,w*.34,.16,.34,'#cdb888');b.box(0,.02,d*.5-.05,w*.34,.27,.2,'#dac99c');b.box(0,.3,-d*.12,w*.82,h,d*.5,'#efe3c4');for(let i=0;i<n;i++)b.box((i/(n-1)-.5)*w*.78,.3,d*.27,.1,h,.1,'#e6d6ae');for(let i=0;i<n-1;i++)b.box(((i+.5)/(n-1)-.5)*w*.78,.3,d*.135,w*.09,h*.72,.03,'#4d3323');b.box(0,.3+h,-.0,w*.94,.09,d*.72,roof,{taper:.95});b.box(0,.39+h,0,w*.86,.11,d*.62,PLASTERW,{taper:.95});b.box(0,.5+h,-d*.1,w*.4,.2,.07,roof)};
const smallTree=(b,x,z,s,k)=>{const y=cityY(x,z);b.tube([[x,y-.05,z],[x+.04,y+.5*s,z]],[.06*s,.045*s],'#6d5238',{seg:5});const c=pick(['#5c7a45','#4f6a3d','#6f8746'],k);b.ball(x,y+.75*s,z,.36*s,.26*s,.34*s,c,{seg:8,rows:6,rough:.16});b.ball(x+.18*s,y+.95*s,z-.05,.24*s,.18*s,.22*s,c,{seg:7,rows:5,rough:.16})};
function buildCity(){const b=new Build(),r=rng(17);b.field(-17,17,-12.5,12.5,340,250,(x,z)=>[cityY(x,z),cityColor(x,z)],null,(x,z)=>segDist(RIV,x,z)<.86);tray(b,-17,17,-12.5,12.5,cityY,120,90);
 // the temple and its court
 b.at(0,.34,-3.1,()=>greatTemple(b),0,.6);b.at(-2.65,.36,-.4,()=>pyr(b,.72,2,JADE),1.57);b.at(2.5,.36,-.4,()=>pyr(b,.72,2,JADE),-1.57);for(const x of[-1.0,1.0]){b.box(x,.38,1.0,.16,.62,.12,'#cdbf9c',{taper:.8});b.cyl(x,.38,1.5,.12,.14,'#b98a58',{seg:10})}
 const C=[[-3.4,-5,3.2,-5],[3.2,-5,3.2,3],[-3.4,-5,-3.4,3],[-3.4,3,-.8,3],[.7,3,3.2,3]];for(const[a,c,d,e]of C){const L=Math.hypot(d-a,e-c);b.at((a+d)/2,.24,(c+e)/2,()=>{b.box(0,0,0,L+.14,.36,.14,PLASTERW);b.box(0,.36,0,L+.18,.05,.18,REDP)},Math.atan2(-(e-c),d-a))}
 // the king's house, and the hall of the judgment-seat
 b.at(6.5,.3,-2.45,()=>flatRoof(b,2.7,1.7,.62,7,REDP),-1.57);b.at(7.4,.3,-4.0,()=>flatRoof(b,1.1,.9,.45,4,REDP),-1.57);b.at(6.4,.3,1.45,()=>flatRoof(b,2.1,1.5,.58,5,JADE),-1.57);
 // the chief market
 const cl=['#a4472f','#c9a45a','#4f7f78','#efe3c4','#b9694a','#7c5564'];for(let i=0;i<4;i++)for(let j=0;j<3;j++){if(j===2&&i===1)continue;const x=-7.6+j*.85,z=-4.4+i*.95;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.tube([[x+a*.27,.25,z+c*.25],[x+a*.27,.75+(c<0?.1:0),z+c*.25]],[.018,.016],'#7a5a38',{seg:4});b.box(x,.78,z,.66,.035,.6,cl[(i*3+j)%6],{taper:.96});b.box(x,.3,z-.05,.46,.14,.28,'#94703f');for(let k=0;k<3;k++)b.ball(x-.14+k*.14,.47,z-.05,.05,.04,.05,pick(['#c98a35','#8c3f32','#73864a','#d8c49a'],i+j+k),{seg:6,rows:4})}
 for(const[x,z]of[[-5.7,-4.5],[-5.65,-1.3],[-7.9,-1.2]])basket(b,x,.3,z,.42);
 // Nephi's garden, beside the highway, with its gate opening on it
 for(const[a,c,d,e]of[[-8,1.4,-5.35,1.4],[-8,4.4,-5.35,4.4],[-8,1.4,-8,4.4],[-5.35,1.4,-5.35,2.5],[-5.35,3.2,-5.35,4.4]]){const L=Math.hypot(d-a,e-c);b.at((a+d)/2,.22,(c+e)/2,()=>b.box(0,0,0,L+.1,.3,.1,'#cbb78a'),Math.atan2(-(e-c),d-a))}for(const z of[2.45,3.25])b.box(-5.35,.22,z,.14,.52,.14,PLASTERW);b.box(-5.35,.74,2.85,.16,.07,1.0,'#7a5a38');
 for(let i=0;i<12;i++){const x=-7.7+(i%4)*.62,z=i<4?1.75:i<8?4.1:3.4;if(i>=8&&i>9)continue;if(i%3===1)datePalmS(b,x,cityY(x,z),z,.95);else smallTree(b,x,z,.62,i)}for(let i=0;i<16;i++)bush(b,-7.7+r()*2.1,.28,1.7+r()*2.5,.1+r()*.08,pick(['#a4572f','#73864a','#c98a35'],i));
 // homes
 const put=[];for(let t=0;t<9000&&put.length<150;t++){const x=(r()-.5)*19,z=(r()-.5)*15.4,w=wallR(x,z);if(w>.905||SOLID.some(q=>inBox(q,x,z,.42))||roadD(x,z)<.72||laneD(x,z)<.55||put.some(p=>Math.hypot(p[0]-x,p[1]-z)<.83))continue;put.push([x,z]);const m=Math.min(roadD(x,z),laneD(x,z)),a=Math.floor(r()*4)*1.5708+(r()-.5)*.35;hut(b,x,.3,z,.62+r()*.2,a);if(r()<.2&&m>.8)smallTree(b,x+.42,z+.36,.5,put.length)}
 for(let i=0;i<9;i++){const a=i*.7+.4,x=Math.cos(a)*11.0,z=Math.sin(a)*9.3;if(roadD(x,z)<.8||segDist(RIV,x,z)<1.6||fieldAt(x,z))continue;hut(b,x,cityY(x,z),z,.7,a)}
 // maize
 for(const f of FIELDS)for(let x=f[0]+.2;x<f[1];x+=.3)for(let z=f[2]+.2;z<f[3];z+=.3){if(r()<.1)continue;const y=cityY(x,z)-.03,h=.24+r()*.12;b.loft([{y,x,z,rx:.02},{y:y+h*.55,x,z,rx:.07,rz:.05},{y:y+h,x:x+.02,z,rx:.008}],pick(['#7d8f43','#8f9a4c','#a39a4f'],Math.floor(r()*3)),{seg:4})}
 // the ford and landing at the waters of Sidon, with canoes
 for(let i=0;i<7;i++)b.ball(12.5+i*.26,.07,3.45+Math.sin(i*2)*.08,.13,.07,.12,'#a99a7c',{seg:7,rows:4,rough:.2});for(const[x,z,a]of[[12.25,-3.4,.4],[12.2,-2.5,-.2],[12.1,.8,.3]])b.at(x,.12,z,()=>boat(b,{mast:false}),1.57+a,.11);
 // people about the streets
 const G=[[-4.7,8.9],[-4.4,6.3],[-5.0,5.4],[-4.6,2.9],[-4.9,.4],[-4.5,-.9],[-6.0,-2.0],[-6.4,-3.0],[-7.2,-3.0],[-5.9,-3.6],[-5.2,-3.0],[-4.6,-6.2],[-1.4,3.9],[1.0,4.2],[2.8,4.0],[6.0,3.8],[7.7,3.7],[10.6,3.5],[-1.6,1.9],[.2,1.7],[1.8,2.2],[-.6,.9],[4.1,1.0],[4.0,-1.8],[2.9,-6.0],[-2.4,-5.8],[-7.0,.7],[11.9,-3.0],[11.8,.4],[-9.5,-9.7],[-12.6,1.0],[1.0,10.2]];G.forEach(([x,z],i)=>{for(let k=0;k<1+i%3;k++){const X=x+(k?(r()-.5)*.7:0),Z=z+(k?(r()-.5)*.6:0);nephite(b,X,cityY(X,Z),Z,r()*6.283,nephiteFolk(r,{s:.21}))}});
 // trees round about
 for(let i=0,n=0;i<4000&&n<330;i++){const x=(r()-.5)*33.4,z=(r()-.5)*24.4,d=segDist(RIV,x,z);if(wallR(x,z)<1.13||d<1.25||roadD(x,z)<.8||fieldAt(x,z)||FIELDS.some(f=>inBox(f,x,z,.25))||Math.hypot(x+9.6,z+9.2)<1.5)continue;if(noise(x*.4,z*.4)<.42&&d>2.2)continue;n++;if(r()<.16)datePalmS(b,x,cityY(x,z),z,1.0+r()*.5);else if(r()<.55)smallTree(b,x,z,.7+r()*.6,n);else bush(b,x,cityY(x,z)-.03,z,.2+r()*.22,pick(['#54693a','#647a42','#4c6038'],n))}
 return b}
const gateD=(x,z)=>Math.min(...GATES.map(g=>Math.hypot(g[0]-x,g[1]-z)));
const gatePosts=(b,stone)=>GATES.forEach(([x,z],i)=>b.at(x,.22,z,()=>{const h=stone?1.15:.85,c=stone?PLASTERW:'#7a5a38',w=stone?.44:.16;for(const s of[-1,1]){b.box(s*.72,0,0,w,h,w*1.1,c,{taper:.92});if(stone)b.box(s*.72,h,0,.48,.08,.5,REDP)}if(!stone||i===0)b.box(0,h+(stone?.08:-.08),0,1.9,.12,stone?.36:.14,stone?'#7a5a38':'#6d4a2e')},i===1?1.57:0));
// a fence of timbers in the early stories, and a wall after the great war begins
function palisade(){const b=new Build(),N=560;for(let i=0;i<N;i++){const[x,z]=wallP(i/N*6.2832);if(gateD(x,z)<.72)continue;b.box(x,cityY(x,z)-.1,z,.075,.68+(i%2)*.08,.075,'#7a5a38',{taper:.6,j:.12})}gatePosts(b,0);return b}
const SAMX=[1.6,7.62];
function stoneWall(){const b=new Build(),N=150;for(let i=0;i<N;i++){const p=wallP(i/N*6.2832),q=wallP((i+1)/N*6.2832),x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(gateD(x,z)<.86)continue;b.at(x,.16,z,()=>{b.box(0,0,0,L+.05,.8,.46,i%2?'#dccba0':'#d3c094',{taper:.99,j:.05});b.box(0,.8,0,L+.05,.06,.5,REDP);for(const s of[-1,1])b.box(0,.86,s*.19,L+.04,s>0===(Math.abs(z)>0)?.16:.1,.08,'#e6d6ae')},Math.atan2(-(q[1]-p[1]),q[0]-p[0]))}
 for(const a of[.62,2.55,3.75,5.6,0,3.1416,4.95]){const[x,z]=wallP(a);b.box(x,.14,z,.85,1.02,.85,'#d8c698',{taper:.92});b.box(x,1.16,z,.84,.08,.84,REDP)}b.box(SAMX[0],.14,SAMX[1],1.0,.9,.72,'#d8c698',{taper:.95});b.box(SAMX[0],1.04,SAMX[1],1.0,.06,.74,'#cdb888');gatePosts(b,1);return b}
function benjaminsTower(){const b=new Build();for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.tube([[-1.35+a*.26,.34,.75+c*.26],[-1.35+a*.2,1.4,.75+c*.2]],[.035,.03],'#7a5a38',{seg:5});b.box(-1.35,1.4,.75,.6,.05,.6,'#94703f');b.tube([[-1.35,.36,1.45],[-1.35,1.42,1.02]],[.03,.03],'#7a5a38',{seg:4});
 // every family's tent, with its door toward the temple
 const r=rng(8),c=['#d9c79c','#b9694a','#c9a45a','#8c9a74','#e2d4b2'];for(let i=0;i<46;i++){const x=-3.0+(i%10)*.62+(r()-.5)*.1,z=1.5+Math.floor(i/10)*.52;if(z>2.8){const k=i%20,X=-3.9+k*.42,Z=4.75+(k%2)*.5;if(roadD(X,Z)<.6||laneD(X,Z)<.4)continue;b.at(X,.28,Z,()=>b.box(0,0,0,.3,.28,.34,c[i%5],{taper:.08}));continue}if(Math.abs(x+1.35)<.4&&z<1.8)continue;b.at(x,.36,z,()=>b.box(0,0,0,.3,.28,.34,c[i%5],{taper:.08}))}return b}
function gardenTower(){const b=new Build();b.box(-6.6,.2,2.75,.85,.5,.85,PLASTERW,{taper:.92});b.box(-6.6,.7,2.75,.84,.05,.84,REDP);b.box(-6.6,.75,2.75,.6,.52,.6,'#e6d6ae',{taper:.94});b.box(-6.6,1.27,2.75,.74,.06,.74,'#94703f');for(let i=0;i<6;i++)b.box(-6.05,.2,3.3-i*.13,.22,.12+i*.1,.13,'#cdb888');return b}
function cityFire(){const b=new Build(),r=rng(31);const F=(x,y,z,s)=>{for(let i=0;i<3;i++){const a=i*2.1+x;b.loft([{y,x:x+Math.cos(a)*.09*s,z:z+Math.sin(a)*.09*s,rx:.07*s},{y:y+.2*s,x:x+Math.cos(a)*.1*s,z:z+Math.sin(a)*.1*s,rx:.12*s},{y:y+(.7+r()*.4)*s,x:x+.06*s,z,rx:.006}],i===0?'#efa23f':i===1?'#ffca66':'#d8622c',{seg:6,glow:.88})}};for(let i=0,n=0;i<900&&n<95;i++){const x=(r()-.5)*18.4,z=(r()-.5)*14.6;if(wallR(x,z)>.92||inBox(COURT,x,z)||roadD(x,z)<.5)continue;n++;F(x,.55+r()*.3,z,.8+r()*.9)}F(0,2.7,-3.2,1.9);F(-1.1,1.5,-2.2,1.2);F(1.2,1.4,-2.4,1.3);F(6.5,1.1,-2.4,1.5);F(6.4,1.1,1.4,1.4);
 for(const[x,z,s]of[[-6.5,-5.2,1],[-1.0,-6.6,1.15],[5.4,-5.4,1.1],[8.4,-1.0,.8],[-8.6,.6,.8]]){for(let i=0;i<8;i++){const u=i/7*2-1;b.ball(x+u*1.6*s,4.7*s+(.4-Math.abs(u)*.35)*s*(.5+r()*.8),z+(r()-.5)*.5,.6*s*(1-.3*Math.abs(u)),.38*s,.45*s,pick(['#4a4d55','#3d4048','#575a62'],i),{seg:9,rows:6,rough:.12})}}return b}
function newStar(){const b=new Build();b.ball(0,2.75,0,.2,.2,.2,'#fff3c8',{seg:10,rows:8,glow:1,j:0});for(let i=0;i<12;i++){const a=i*.5236,l=i%3?.5:.92;b.tube([[Math.cos(a)*.22,2.75+Math.sin(a)*.22,0],[Math.cos(a)*l,2.75+Math.sin(a)*l,0]],[.045,.006],'#ffe9a8',{seg:5,glow:.9})}return b}
function cityMarch(P,c){const Q=sampleP(P,Math.max(12,P.length*8)).map(([x,z])=>[x,Math.max(cityY(x,z),.3)+.2,z]),n=Q.length-1,b=new Build();b.tube(Q.slice(0,-1),Q.slice(0,-1).map(()=>.075),c,{seg:7,j:0});const e=Q[n],v=V.norm(V.sub(e,Q[n-2]));b.tube([V.sub(e,V.mul(v,.4)),V.add(e,V.mul(v,.08))],[.21,.01],c,{seg:9,j:0});return b}
const CROUTES={'moroni-and-pahoran-retake-zarahemla':[[[[16.6,2.7],[13.2,3.4],[9.4,3.6],[5.4,3.8],[4.15,2.9],[4.2,1.6]],'#2f6a9a']],'coriantumr-captures-zarahemla':[[[[-4.9,12.2],[-4.6,7.5],[-4.8,3],[-4.7,-1.6],[-4.5,-4.7],[-1.2,-5.9],[1.3,-6.3]],'#b03a28']]};
const RETAKE=IX['moroni-and-pahoran-retake-zarahemla'];
// what the years change: [builder, when it stands]
const CITYFIX=[[palisade,i=>i<IX['title-of-liberty']],[stoneWall,i=>i>=IX['title-of-liberty']],[benjaminsTower,i=>i===IX.benjamin],[gardenTower,i=>i>=IX['nephi-prays-on-his-garden-tower']],[cityFire,i=>i===IX['great-destruction']]];
// where each story stands in the city: x, z, how sure, why
const CSPOT={
 'mosiah-finds-the-people-of-zarahemla':[-3.4,9.4,'i','Mosiah’s people came down from the land of Nephi, which is to the south, so they are shown arriving at the south gate (Omni 1:12–14).'],
 benjamin:[-.3,1.75,'s','King Benjamin had the people gather at the temple and built a tower so they could hear him (Mosiah 2:1–7). Where the temple stood in the city isn’t said.'],
 'angel-appears-to-alma-the-younger':[-9.6,-9.0,'g','The text doesn’t say where the angel stopped them, only that they were going about (Mosiah 27:10–11). A road outside the city is our guess.'],
 'title-of-liberty':[-4.0,1.2,'g','Moroni went out among the people waving the title of liberty (Alma 46:19). The place isn’t named, so he stands on the highway in the middle of the city.'],
 'moroni-and-pahoran-retake-zarahemla':[10.7,4.7,'i','Moroni and Pahoran joined their armies at Gideon, east of the river Sidon, and marched to Zarahemla from there (Alma 62:3–7).'],
 'coriantumr-captures-zarahemla':[2.2,-6.55,'g','Coriantumr came in past the guards at the entrance and chased the chief judge, Pacumeni, to the city wall (Helaman 1:20–21). Which entrance and which part of the wall are guesses.'],
 'nephi-prays-on-his-garden-tower':[-6.6,2.75,'s','The tower was in Nephi’s garden, by the highway that led to the chief market (Helaman 7:10).'],
 'samuel-the-lamanite-on-the-wall':[1.6,7.62,'g','Samuel was turned away from the city, so he climbed up on its wall to speak (Helaman 13:2–4). Which part of the wall isn’t said.'],
 'night-without-darkness':[2.7,5.6,'g','The whole land saw the sun go down with no darkness, so this could be anywhere (3 Nephi 1:15–19). A new star appeared too (3 Nephi 1:21).'],
 'great-destruction':[6.6,-5.9,'s','The whole city of Zarahemla caught fire (3 Nephi 8:8).']};
const cityStand=id=>{const[x,z]=CSPOT[id],y=id==='samuel-the-lamanite-on-the-wall'?1.1:id==='nephi-prays-on-his-garden-tower'?1.33:cityY(x,z);return[x,y+.01,z]};
// names on the city: text, place, class
const CNAMES=[['Temple',[0,2.6,-4.2],'big'],['Chief market',[-6.7,.7,-3.0],''],['Nephi’s garden',[-7.5,.5,3.9],''],['Judgment-seat',[6.4,1.1,1.5],''],['King’s house',[6.6,1.1,-2.5],''],['City wall',[8.9,1.0,6.2],''],['South gate',[-4.6,1.2,7.5],''],['East gate',[9.4,1.0,3.6],''],['Highway',[-4.7,.4,-.6],'sm'],['River Sidon',[13.3,.2,-6.2],'area'],['To Gideon',[15.6,.5,2.6],'area'],['To the land of Nephi',[-4.8,.4,11.4],'area'],['Waters of Sidon',[12.4,.3,-2.6],'']];
