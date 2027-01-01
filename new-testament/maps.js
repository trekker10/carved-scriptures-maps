// The two map models: the Holy Land (1 unit = about 10 km) and Jerusalem (1 unit = 100 m).
const LX=l=>(l-35.35)*9.4,LZ=l=>-(l-32.45)*11.1,LL=(lon,lat)=>[LX(lon),LZ(lat)];
const tab=T=>v=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0])return lerp(T[i-1][1],T[i][1],(v-T[i-1][0])/(T[i][0]-T[i-1][0]));return T.at(-1)[1]};
const coast=tab([[31.1,34.12],[31.3,34.27],[31.52,34.44],[31.8,34.63],[32.05,34.75],[32.5,34.885],[32.78,34.95],[32.835,34.965],[32.85,35.05],[32.92,35.075],[33.1,35.1],[33.27,35.195],[33.56,35.37],[33.8,35.48]]),
 rift=tab([[31.1,35.42],[31.5,35.48],[31.8,35.545],[32.3,35.56],[32.7,35.58],[32.85,35.6],[33.05,35.615],[33.25,35.63],[33.5,35.72],[33.8,35.9]]),
 riftH=tab([[31.1,-380],[31.8,-390],[32.3,-300],[32.7,-215],[32.9,-205],[33.05,70],[33.25,150],[33.45,650],[33.8,900]]),
 ridge=tab([[31.1,35.02],[31.53,35.1],[31.78,35.22],[32.2,35.27],[32.45,35.3],[32.7,35.3],[32.98,35.4],[33.3,35.45],[33.8,35.7]]),
 ridgeH=tab([[31.1,700],[31.53,960],[31.78,810],[32.0,900],[32.2,840],[32.42,480],[32.53,110],[32.62,90],[32.71,420],[32.82,330],[32.98,1000],[33.15,700],[33.35,900],[33.6,1700],[33.8,1900]]),
 eastH=tab([[31.1,1050],[31.8,850],[32.1,980],[32.35,1000],[32.62,480],[32.8,420],[33.0,800],[33.2,950],[33.35,900],[33.5,800],[33.8,1100]]);
const bump=(lo,la,a,b,ra,rb,h)=>{const x=(lo-a)*.84,y=la-b;return h*Math.exp(-(x*x)/(ra*ra)-(y*y)/(rb*rb))};
const gal=(lo,la)=>{const y=(la-32.808)/.098;if(Math.abs(y)>=1)return-1;const w=.062*Math.sqrt(1-y*y)*(1+.28*y);return 1-Math.abs(lo-35.592-.006*y)/w};
// the Dead Sea as it was: a broad northern sea, the tongue of land from the east, and a shallow southern basin
const dsW=tab([[31.02,35.42],[31.07,35.385],[31.17,35.37],[31.3,35.385],[31.45,35.405],[31.6,35.445],[31.71,35.475],[31.765,35.52]]),dsE=tab([[31.02,35.44],[31.08,35.475],[31.17,35.48],[31.2,35.45],[31.24,35.425],[31.3,35.44],[31.335,35.52],[31.4,35.56],[31.6,35.575],[31.71,35.565],[31.765,35.535]]);
const dead=(lo,la)=>{if(la<31.02||la>31.765)return-1;const a=dsW(la),c=dsE(la);return 1-Math.abs(lo-(a+c)/2)/((c-a)/2)};
// the small lake in the Huleh Valley, north of Galilee
const HUL=[35.612,33.07],huleh=(lo,la)=>1-Math.hypot((lo-HUL[0])/(.03+.008*Math.sin(la*60)),(la-HUL[1])/.038);
// the streams and the valleys they run in: longitude, latitude, height in metres
const STREAMS=[['Yarmuk',[[36.12,32.74,480],[35.98,32.72,300],[35.85,32.745,110],[35.72,32.71,-90],[35.64,32.655,-200],[35.58,32.635,-232]]],['Jabbok',[[35.95,32.0,720],[36.07,32.12,540],[35.98,32.215,360],[35.84,32.195,140],[35.72,32.205,-70],[35.64,32.13,-250],[35.562,32.1,-300]]],['Arnon',[[36.08,31.36,720],[35.95,31.4,480],[35.85,31.475,200],[35.72,31.455,-90],[35.62,31.475,-310],[35.565,31.47,-388]]],['Kishon',[[35.36,32.6,80],[35.24,32.64,48],[35.14,32.7,26],[35.085,32.78,12],[35.062,32.842,3]]]];
const KM=.00092;// height scale, about nine times life
function landH(lo,la){const c=coast(la),j=rift(la),r=ridge(la),R=ridgeH(la),F=riftH(la),E=eastH(la);let h;
 if(lo<r)h=lerp(12,R,Math.pow(sstep(c+.02,r-.01,lo),1.25));else if(lo<j-.045)h=lerp(R,F,sstep(r+.02,j-.045,lo));else if(lo<j+.045)h=F;else h=lerp(F,E,sstep(j+.045,j+.3,lo));
 if(lo>j+.3)h=lerp(h,Math.max(680,h*.86),sstep(j+.3,j+.7,lo));
 h+=bump(lo,la,35.05,32.72,.06,.09,440)+bump(lo,la,35.39,32.687,.022,.022,430)+bump(lo,la,35.42,32.5,.05,.05,380)+bump(lo,la,35.262,32.165,.022,.02,260)+bump(lo,la,35.86,33.41,.13,.13,1900)+bump(lo,la,36.08,33.66,.16,.12,900)-bump(lo,la,36.3,33.5,.13,.11,130);
 const q=clamp((lo-c)*9,0,1)*clamp(Math.abs(lo-j)*9-.3,.05,1);const sl=lo>r&&lo<j-.045?sstep(0,.05,Math.min(lo-r,j-.045-lo)):0;h+=((noise(lo*11,la*11)-.5)*.7+(noise(lo*23+9,la*23)-.5)*.3)*q*(260+Math.abs(h)*.42)*(1-.45*sl);for(const[,P]of STREAMS){const[d,f]=segD(P,lo,la);if(d<.1)h=lerp(h,Math.min(h,f),Math.exp(-d*d/.0009))}return h}
const terr=(y,s)=>{const q=y/s,f=Math.floor(q);return(f+sstep(.55,.95,q-f))*s};
const G0=.55;// table height of sea level
function landY(lo,la){if(lo<coast(la))return G0-.05;if(dead(lo,la)>0)return G0-430*KM;if(gal(lo,la)>0)return G0-225*KM;if(huleh(lo,la)>0)return G0+70*KM;const h=Math.max(landH(lo,la),-400),sl=Math.max(Math.abs(landH(lo+.012,la)-h),Math.abs(landH(lo,la+.01)-h));return G0+lerp(terr(h,105),h,.5+.5*sstep(18,48,sl))*KM+.02}
const mixC=(a,b,t)=>V.mix(hex2(a),hex2(b),clamp(t,0,1));
function landColor(lo,la,h){const c=coast(la);if(lo<c)return mixC('#3e6f7c','#2d5866',clamp((c-lo)*3+noise(lo*20,la*20)*.4-.2,0,1));if(dead(lo,la)>0)return hex('#4c8186');if(gal(lo,la)>0)return hex('#3f7480');if(huleh(lo,la)>0)return hex('#467c86');
 const e=clamp((lo-ridge(la)-.03)*7,0,1)*clamp((32.35-la)*3.2,0,1),south=clamp((31.5-la)*2.6,0,1),far=clamp((lo-rift(la)-.42)*3,0,1),dry=clamp(Math.max(e,south*.85,far)+(fbm(lo*9,la*9)-.5)*.5,0,1);
 let k=mixC('#8a8a50','#d0a874',dry);k=V.mix(k,hex('#a88a5a'),clamp((h-500)/1200,0,.55));k=V.mix(k,hex('#eee6d6'),sstep(1750,2150,h));const s=Math.floor(h/105);return V.mul(k,.965+.07*(((s%2)+2)%2))}
const TOWNS=[['Nazareth',35.30,32.70,5],['Bethlehem',35.20,31.645,6],['Sychar',35.28,32.215,4],['Capernaum',35.572,32.893,5],['Bethsaida',35.64,32.92,4],['Tiberias',35.53,32.785,6],['Caesarea Philippi',35.694,33.25,5],['Damascus',36.29,33.51,14],['Caesarea',34.915,32.5,10],['Joppa',34.77,32.05,6],['Jericho',35.45,31.86,6],['Bethany',35.362,31.765,3],['Hebron',35.10,31.53,5],['Tyre',35.215,33.27,6],['Cana',35.335,32.815,3],['Samaria',35.19,32.275,5],['Magdala',35.5,32.838,3],['Nain',35.35,32.625,3],['Chorazin',35.53,32.95,3],['Sidon',35.395,33.56,5],['Gadara',35.69,32.645,4],['Ptolemais',35.1,32.925,5],['Gaza',34.475,31.5,5],['Azotus',34.67,31.77,4],['Emmaus',35.085,31.84,3]];
function house(b,x,y,z,w,h,d,r){const c=['#cdb185','#c2a378','#d8bf94','#b89868'][r()*4|0];b.box(x,y-.25*h,z,w,h*1.25,d,c);if(r()>.5)b.box(x+w*.12,y+h,z-d*.1,w*.5,h*.35,d*.5,c)}
function buildLand(){const b=new Build(),x0=LX(34.25),x1=LX(36.45),z0=LZ(33.72),z1=LZ(30.95),A=(x,z)=>[x/9.4+35.35,32.45-z/11.1];
 b.field(x0,x1,z0,z1,300,425,(x,z)=>{const[lo,la]=A(x,z);return[landY(lo,la),landColor(lo,la,landH(lo,la))]},null,(x,z)=>{const[lo,la]=A(x,z);return lo<coast(la)||dead(lo,la)>0||gal(lo,la)>0||huleh(lo,la)>0});
 // sides of the block follow the relief
 const side=(P)=>{const n=b.n;P.forEach(([x,z])=>{const y=landY(...A(x,z));b.v(x,y,z,hex('#7d5636'));b.v(x,-.35,z,hex('#5e3e27'))});for(let i=0;i<P.length-1;i++){const k=n+i*2;b.i.push(k,k+1,k+3,k,k+3,k+2)}};
 const ln=(a,c,n)=>Array.from({length:n+1},(_,i)=>[lerp(a[0],c[0],i/n),lerp(a[1],c[1],i/n)]);side(ln([x0,z0],[x1,z0],230));side(ln([x0,z1],[x1,z1],230));side(ln([x0,z0],[x0,z1],320));side(ln([x1,z0],[x1,z1],320));
 const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;b.box(cx,-.6,cz,w+1.5,.3,d+1.5,'#6d4a2e');b.box(cx,-.85,cz,w+2.1,.27,d+2.1,'#57391f');
 // Jordan
 const riv=(la0,la1,wd)=>{const n=90,s=b.n;for(let i=0;i<=n;i++){const la=lerp(la0,la1,i/n),lo=rift(la)+Math.sin(la*95)*.007+Math.sin(la*41)*.006,[x,z]=LL(lo,la);let y=-9;for(const q of[-.02,0,.02])y=Math.max(y,landY(lo+q,la));for(const g of[-1,1])b.v(x+g*wd,y+.025,z,hex('#4f8b92'))}for(let i=0;i<n;i++){const k=s+i*2;b.i.push(k,k+1,k+3,k,k+3,k+2)}};riv(31.76,32.712,.05);riv(32.9,33.24,.035);
 for(const[,P]of STREAMS){const R=cityCurve(P,.007),n=b.n;R.forEach((p,i)=>{const a=R[Math.max(0,i-1)],e=R[Math.min(R.length-1,i+1)],[x,z]=LL(p[0],p[1]),dx=(e[0]-a[0])*9.4,dz=-(e[1]-a[1])*11.1,L=Math.hypot(dx,dz)||1,nx=dz/L,nz=-dx/L,wd=lerp(.02,.036,i/R.length);let y=-9;for(const g of[-1,0,1])for(const t of[a,p,e])y=Math.max(y,landY(t[0]+nx*g*.007,t[1]-nz*g*.006));for(const g of[1,-1])b.v(x+nx*wd*g,y+.022,z+nz*wd*g,hex('#4f8b92'))});for(let i=0;i<R.length-1;i++){const k=n+i*2;b.i.push(k,k+1,k+3,k,k+3,k+2)}}
 const r=b.r;buildTowns(b);const nearTown=(lo,la)=>[...TOWNS,['',35.225,31.775]].some(t=>Math.hypot((lo-t[1])*9.4,(la-t[2])*11.1)<(t[0]&&t[0]!=='Damascus'?.5:1.15));
 for(let i=0;i<900;i++){const lo=lerp(34.4,36.35,r()),la=lerp(31.4,33.68,r()),h=landH(lo,la);if(lo<coast(la)+.04||gal(lo,la)>-.3||dead(lo,la)>-.4||huleh(lo,la)>-.5||STREAMS.some(q=>segD(q[1],lo,la)[0]<.012)||h>1500||h<-150||nearTown(lo,la))continue;
  const wet=clamp((la-31.9)*1.3,.05,1)*(lo<rift(la)?1:.5);if(noise(lo*11,la*11)<.62-.22*wet||r()>wet)continue;const[x,z]=LL(lo,la);bush(b,x,landY(lo,la)-.02,z,.16+r()*.1,r()>.4?'#66713f':'#525f38')}
 // the Americas, on a block of their own
 sideBlocks(b);b.at(-15.6,0,2,()=>{b.loft([{y:-.98,rx:3.35,sh:.7},{y:-.72,rx:3.4},{y:-.62,rx:3.2},{y:-.35,rx:3.1},{y:-.3,rx:2.95},{y:.4,rx:2.95}],'#6d4a2e',{seg:56,j:.02});b.disc(2.95,20,60,(x,z,r)=>[r>2.9?.4:.45+Math.max(0,fbm(x*.9+4,z*.9)-.45)*.55*sstep(.8,2,Math.hypot(x,z-1)),mixC('#6d8048','#a99a62',fbm(x*1.4,z*1.4)*1.5-.35)]);
  b.at(0,.42,-1.25,()=>smallTemple(b),0,.29);const q=rng(5);for(let i=0;i<70;i++){const a=q()*6.283,d=1.3+q()*1.5,x=Math.sin(a)*d,z=Math.cos(a)*d;if((Math.abs(x)<1.25&&z<0&&z>-2.1)||Math.hypot(x,z-1)<1)continue;bush(b,x,.44,z,.26+q()*.2,q()>.4?'#567040':'#6d8a4a')}});
 return b}

// ---------- Jerusalem ----------
const segD=(P,x,z)=>{let best=1e9,f=0;for(let i=0;i<P.length-1;i++){const[a,c]=[P[i],P[i+1]],dx=c[0]-a[0],dz=c[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1),d=Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<best){best=d;f=lerp(a[2],c[2],t)}}return[best,f]};
const KID=[[3.2,-14,715],[3.1,-5,692],[2.9,0,668],[2.35,3.5,645],[1.5,8,618],[1.5,11,600],[4.5,14.5,560]],HIN=[[-11.6,-3,760],[-10.2,2,742],[-9.8,7,705],[-7,11,650],[-1.6,11.9,612],[1.5,11.6,600]],TYR=[[-3.2,-4.5,747],[-2.6,0,731],[-2.1,4,692],[-1.4,7,655],[-.5,9.3,625],[.9,11,603]],OLI=[[8.4,-14,815],[8.6,-6,822],[9,0,808],[9,6,795],[7,13,735]],WES=[[-5,-13,790],[-7,-4,776],[-6.4,3,772],[-5.8,7.5,768]];
const CK=.0125;
function cityM(x,z){const[ow,of]=segD(WES,x,z),[od,oh]=segD(OLI,x,z);let h=735+(of-735)*Math.exp(-ow*ow/18);h=Math.max(h-clamp((x-1)*16,0,90),640+(oh-640)*Math.exp(-od*od/16));if(z>9)h-=(z-9)*9;
 for(const[P,w]of[[KID,1.75],[HIN,1.5],[TYR,1.0]]){const[d,f]=segD(P,x,z);h=lerp(h,Math.min(f,h),Math.exp(-d*d/(w*w)))}
 return h+(fbm(x*.9+40,z*.9)-.5)*13}
const inTM=(x,z,g=0)=>x>-1.5-g&&x<1.5+g&&z>-2.45-g&&z<2.45+g;
const TMY=(745-600)*CK+.1,cityY=(x,z)=>inTM(x,z)?TMY:.35+terr((cityM(x,z)-600)*CK,.085);
// The outline follows the Church's Bible map 12, measured from the temple: the city in Jesus' day, and the later north wall (W3)
const W1=[[-1.5,1.0],[-3.4,1.2],[-5.2,1.35],[-7.6,1.3],[-8.05,3.5],[-8.1,6.4],[-7.8,8.5],[-6.6,9.3],[-4.6,9.7],[-2,10.2],[-.1,10.35],[.55,9.6],[1.0,8.6],[1.05,6.8],[1.2,4.6],[1.5,2.45]],W2=[[-7.6,1.3],[-7.5,.45],[-5,.3],[-5.1,-2.6],[-5.3,-3.6],[-4.3,-4.7],[-2.5,-5.1],[-1.4,-4.2],[-1.5,-3.3]],W3=[[-7.6,1.3],[-8.9,.75],[-10.5,-.1],[-11.4,-2.2],[-14.1,-4.6],[-12.9,-7.1],[-8,-9.4],[-3.3,-11.5],[-.2,-11.1],[.1,-8.2],[1.2,-6.2],[1.6,-3.6],[1.5,-2.45]],
 W4=[[-3.1,1.25],[-2.7,3.9],[-3.7,5.7],[-3.75,7.6],[-5.4,7.65],[-5.5,8.35],[-6.5,8.3],[-7.1,8.95]],W5=[[-.6,2.7],[-.65,5.2],[-1.0,6.6],[-.65,8],[.2,8.75],[.95,8.7]];// the inner walls of the upper and lower city
// the roads, with the places they lead to
const cityCurve=(P,gap=.09)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],c=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.ceil(Math.hypot(d[0]-c[0],d[1]-c[1])/gap));for(let k=0;k<n;k++){const t=k/n,q=j=>.5*(2*c[j]+(d[j]-a[j])*t+(2*a[j]-5*c[j]+4*d[j]-e[j])*t*t+(3*c[j]-a[j]-3*d[j]+e[j])*t*t*t);o.push([q(0),q(1)])}}o.push(P.at(-1));return o};
const CITYROADS=[[[-6.9,-12.5],[-7.1,-11.6],[-7.6,-10],[-7.35,-8.2],[-6.9,-6.6],[-6.2,-5],[-5.35,-3.5],[-4.7,-2.9],[-4,-2.2]],
 [[-7.1,-11.6],[-5.7,-10.2],[-4.4,-8.9],[-3.5,-7.6],[-2.9,-6.3],[-1.6,-5.1],[-.55,-4.3],[-.28,-3.5],[-.28,-2.56]],
 [[-.28,-3.3],[1.2,-3.3],[2.3,-3.25],[2.85,-2.6],[3.75,-2.5]],[[9.6,-12.5],[8,-9.9],[6.2,-7.5],[5.2,-4.7],[3.95,-2.9],[3.6,-1.3],[4.3,.4],[4.5,3.6],[5.3,5.2],[7.4,6.6],[10.2,7.3],[13,8.4]],
 [[1.62,-1],[2.2,-.9],[2.8,-1.2],[3.6,-1.1]],[[-1.85,-.6],[-1.85,1.1],[-1.8,2.9],[-2.0,5],[-1.9,6.8],[-1.45,8.6],[-1.15,9.5],[-.75,10.4],[-.55,11.2],[-.35,12.1],[.3,13.5]],
 [[-15,-3.1],[-12.6,-2.1],[-9.7,-.75],[-7.9,-.55],[-7.1,-.9],[-6.7,-2.2],[-6.1,-3.3],[-5.4,-3.9]],[[-7.9,-.55],[-8.3,.4],[-8.5,1.6],[-9.4,3],[-10.8,5.2],[-11.3,8],[-10.4,11],[-10.7,13.5]]].map(P=>cityCurve(P));
const cityRoadD=(x,z)=>{let m=1e9;for(const R of CITYROADS)for(let i=0;i<R.length;i+=2){const d=Math.hypot(x-R[i][0],z-R[i][1]);if(d<m)m=d}return m};
const cityLineD=(P,x,z)=>segD(P,x,z)[0];
const inPoly=(P,x,z)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,c]=P[i],[d,e]=P[j];if((c>z)!==(e>z)&&x<(d-a)*(z-c)/(e-c)+a)k=!k}return k};
const cityBounds=[-15,13,-12.5,13.5];
function wall(b,P,h=.3,skip){for(let i=0;i<P.length-1;i++){const[a,c]=[P[i],P[i+1]],L=Math.hypot(c[0]-a[0],c[1]-a[1]),n=Math.max(1,Math.round(L/.42)),ry=Math.atan2(c[0]-a[0],c[1]-a[1]);
  for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(a[0],c[0],t),z=lerp(a[1],c[1],t),y=cityY(x,z);if(cityRoadD(x,z)<.2)continue;b.at(x,y-.35,z,()=>b.box(0,0,0,.13,h+.35,L/n+.03,'#c4a673'),ry);if(k%4===0)b.at(x,y-.35,z,()=>{b.box(0,0,0,.27,h+.5,.27,'#b99a68');b.box(0,h+.5,0,.31,.05,.31,'#c9ad7c')},ry)}}}
function houses(b,P,n,seed,avoid){const r=rng(seed),X=P.map(p=>p[0]),Z=P.map(p=>p[1]),used=new Set();for(let i=0;i<n;i++){const gx=Math.round(lerp(Math.min(...X),Math.max(...X),r())/.27),gz=Math.round(lerp(Math.min(...Z),Math.max(...Z),r())/.27),k=gx+','+gz;if(used.has(k))continue;used.add(k);const x=gx*.27+(r()-.5)*.05,z=gz*.27+(r()-.5)*.05;if(!inPoly(P,x,z)||inTM(x,z,.22)||avoid(x,z))continue;
  let near=false;for(const[wx,wz]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])if(!inPoly(P,x+wx,z+wz))near=true;if(near)continue;const w=.17+r()*.09;b.at(x,cityY(x,z),z,()=>house(b,0,0,0,w,.1+r()*.12,.17+r()*.09,r),(r()-.5)*.3)}}
const cols=(b,a,c,n,y,h,rr,col)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;b.cyl(lerp(a[0],c[0],t),y,lerp(a[1],c[1],t),rr,h,col,{seg:6,taper:.88,cap:false})}};
const pools=(x,z)=>(Math.abs(x-.65)<.75&&z>-5.2&&z<-2.5)||(Math.abs(x+.35)<.62&&Math.abs(z-9.35)<.56)||(x<-6.1&&z>1.2&&z<4.4)||Math.hypot(x+6.6,z-7.45)<.42||Math.hypot(x+5.75,z-6.55)<.5||(Math.abs(x+6.15)<.45&&z>.2&&z<1.35)||Math.hypot(x+3.75,z-2.25)<.62||(x>-2.95&&x<-1.4&&Math.abs(z-1.5)<.28)||(x>.05&&z>2.3&&z<3.25)||cityRoadD(x,z)<.23||cityLineD(W4,x,z)<.19||cityLineD(W5,x,z)<.19||(Math.hypot(x+1.95,z+3)<.3),
 cityKeep=(x,z)=>Math.hypot(x+5.2,z+7.4)<1.75||pools(x,z);
// a strip of worn paving that lies on the ground
function cityRoad(b,R,w,c,up){const n=b.n,C=hex(c),W=.17;R.forEach((p,i)=>{const a=R[Math.max(0,i-1)],e=R[Math.min(R.length-1,i+1)],L=Math.hypot(e[0]-a[0],e[1]-a[1])||1,nx=(e[1]-a[1])/L,nz=-(e[0]-a[0])/L;let y=-9;for(const q of[-1,0,1])for(const t of[a,p,e])y=Math.max(y,cityY(t[0]+nx*q*W,t[1]+nz*q*W));for(const g of[1,-1])b.v(p[0]+nx*w*g,y+up,p[1]+nz*w*g,C,.95+.1*noise(p[0]*4,p[1]*4))});for(let i=0;i<R.length-1;i++){const k=n+i*2;b.i.push(k,k+1,k+3,k,k+3,k+2)}}
const cityTop=(x,z,w,d)=>Math.max(...[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,c])=>cityY(x+a*w/2,z+c*d/2)));
function cityPool(b,x,z,w,d){const y=cityTop(x,z,w,d);b.box(x,y-.7,z,w+.2,.74,d+.2,'#cdb283');b.box(x,y+.045,z,w,.02,d,'#4f8b92');for(const g of[-1,1])b.box(x+g*(w/2+.06),y+.04,z,.1,.06,d+.22,'#e0cb9c'),b.box(x,y+.04,z+g*(d/2+.06),w+.22,.06,.1,'#e0cb9c')}
function citySpring(b,x,z){const y=cityY(x,z);for(let i=0;i<7;i++){const a=i*.9;b.ball(x+Math.cos(a)*.2,y,z+Math.sin(a)*.2,.1,.09,.09,i%2?'#b9a47c':'#a8926b',{seg:7,rows:4,rough:.2})}b.cyl(x,y-.02,z,.16,.07,'#4f8b92',{seg:14})}
function buildCity(){const b=new Build(),[x0,x1,z0,z1]=cityBounds;
 const colr=(x,z)=>{const m=cityM(x,z),st=Math.floor((m-600)*CK/.085),ol=clamp((x-2.6)*.6,0,1),n=fbm(x*.8,z*.8),inn=inPoly(W1,x,z);let k=mixC(inn?'#b99767':'#b4955f','#8e8a52',clamp(ol*.8+(n-.45)*1.1,0,.95));if(z>8.5)k=V.mix(k,hex('#c5a06b'),clamp((z-8.5)*.3,0,.7));return V.mul(k,.93+.12*(st&1))};
 b.field(x0,x1,z0,z1,250,250,(x,z)=>[inTM(x,z)?TMY-.3:cityY(x,z),colr(x,z)]);
 const side=P=>{const n=b.n;P.forEach(([x,z])=>{b.v(x,cityY(x,z),z,hex('#7d5636'));b.v(x,-.7,z,hex('#5e3e27'))});for(let i=0;i<P.length-1;i++){const k=n+i*2;b.i.push(k,k+1,k+3,k,k+3,k+2)}},ln=(a,c,n=250)=>Array.from({length:n+1},(_,i)=>[lerp(a[0],c[0],i/n),lerp(a[1],c[1],i/n)]);
 side(ln([x0,z0],[x1,z0]));side(ln([x0,z1],[x1,z1]));side(ln([x0,z0],[x0,z1]));side(ln([x1,z0],[x1,z1]));b.box((x0+x1)/2,-.95,.5,x1-x0+1.5,.3,z1-z0+1.5,'#6d4a2e');b.box((x0+x1)/2,-1.2,.5,x1-x0+2.1,.27,z1-z0+2.1,'#57391f');
 wall(b,W1);wall(b,W2.slice(0,-1),.27);wall(b,W4,.2);wall(b,W5,.17);houses(b,W1,2900,3,pools);houses(b,[...W2,[-1.5,1],[-3.4,1.2],[-5.2,1.35]],1500,5,pools);
 for(const R of CITYROADS)cityRoad(b,R,.15,'#8d7146',.01);for(const R of CITYROADS)cityRoad(b,R,.11,'#efe2bf',.026);
 // the pools and springs round the city
 cityPool(b,-6.15,.85,.5,.55);cityPool(b,-9.85,6.4,.75,1.4);cityPool(b,.72,-2.83,.95,.24);citySpring(b,1.72,5.5);citySpring(b,.25,11.75);
 // the Hasmonean palace, looking over to the temple
 {const x=-3.75,z=2.25,y=cityTop(x,z,.8,.6);b.box(x,y-.5,z,.95,.75,.72,'#d3b884');b.box(x,y+.25,z,1.0,.03,.77,'#a9653f');b.box(x-.22,y+.28,z,.34,.24,.5,'#e0cb9c');b.box(x-.22,y+.52,z,.38,.03,.54,'#a9653f');cols(b,[x+.06,z+.24],[x+.4,z+.24],4,y+.28,.14,.02,'#f0e4c6')}
 // the bridge from the upper city to the temple, on its arches
 {const z=1.5,D=TMY-.02;b.box(-2.2,D-.1,z,1.4,.1,.24,'#dcc597');for(const g of[-1,1])b.box(-2.2,D,z+g*.11,1.4,.06,.03,'#c4a977');for(const x of[-2.85,-2.3,-1.6]){const y=cityY(x,z);b.box(x,y-.2,z,.13,D-.1-y+.2,.22,'#cdb283')}}
 // the broad steps up to the south gates of the temple
 {const y=cityTop(.8,2.9,1.1,.5);for(let i=0;i<6;i++)b.box(.8,y-.5,3.05-i*.045-.12,1.2,.5+i*.05,.55-i*.09,i%2?'#e6d5ad':'#d8c396');for(const x of[.5,.7,.9])b.box(x,y+.22,2.49,.12,.2,.05,'#3c2b1e')}
 // Bethphage, a few houses over the brow of the Mount of Olives
 {const q=rng(23);for(const[x,z]of[[10.6,1.5],[10.95,1.35],[11.2,1.7],[10.8,1.9],[11.1,2.1],[10.45,1.95]])b.at(x,cityY(x,z),z,()=>house(b,0,0,0,.24,.17,.22,q),q()*.6)}
 // the house of Caiaphas, round its courtyard
 {const x=-5.75,z=6.55,y=cityTop(x,z,.6,.5);b.box(x,y-.4,z,.78,.44,.64,'#cfb37f');b.box(x,y+.04,z-.2,.74,.28,.2,'#e0cb9c');for(const g of[-1,1])b.box(x+g*.28,y+.04,z+.08,.17,.22,.42,'#d9c296');b.box(x,y+.32,z-.2,.79,.03,.24,'#a9653f')}
 // platform of the temple mount, with buttresses
 b.box(0,TMY-1.5,0,3.06,1.5,4.96,'#d2b98a',{j:.02});for(let i=0;i<17;i++)for(const g of[-1,1])b.box(g*1.54,TMY-1.45,-2.3+i*.2875,.05,1.4,.09,'#c4a977');for(let i=0;i<11;i++)for(const g of[-1,1])b.box(-1.4+i*.28,TMY-1.45,g*2.49,.09,1.4,.05,'#c4a977');
 // Herod's palace and its three towers
 {const y=cityY(-6.9,2.8);b.box(-6.9,y-.3,2.9,1.1,.55,2.4,'#ccb081');b.box(-6.9,y+.25,2.1,.8,.25,.5,'#dcc496');b.box(-6.9,y+.25,3.7,.8,.25,.5,'#dcc496');[[-7.35,1.45,.9],[-6.85,1.45,.72],[-6.4,1.45,.6]].forEach(([x,z,h])=>{b.box(x,y-.3,z,.32,h+.3,.32,'#d8c092');b.box(x,y+h,z,.2,.18,.2,'#d8c092')})}
 // pools of Bethesda and Siloam
 {const y=cityTop(.65,-4.35,1.2,1.5);b.at(0,0,-.45,()=>{b.box(.65,y-.4,-3.9,1.3,.44,1.6,'#cdb283');for(const z of[-4.3,-3.5])b.box(.65,y+.045,z,1.02,.02,.58,'#4f8b92',{glow:0});for(const z of[-4.66,-3.9,-3.14])cols(b,[.08,z],[1.22,z],7,y+.04,.2,.028,'#e2d0a8'),b.box(.65,y+.24,z,1.24,.045,.13,'#b06a42');for(const x of[.06,1.24])cols(b,[x,-4.5],[x,-3.3],6,y+.04,.2,.028,'#e2d0a8'),b.box(x,y+.24,-3.9,.13,.045,1.6,'#b06a42')})}
 cityPool(b,-.35,9.35,.72,.55);
 // house of the upper room
 {const x=-6.6,z=7.45,y=cityTop(x,z,.5,.4);b.box(x,y-.4,z,.5,.62,.4,'#d9c296');b.box(x,y+.22,z,.42,.2,.32,'#e4d0a6');b.box(x,y+.42,z,.46,.03,.36,'#b98d57')}
 // the garden and rock face north of the city
 {const y=cityY(-5.6,-7.7);b.ball(-5.8,y,-8.0,1.0,.62,.45,'#b89a70',{seg:14,rows:7,rough:.22});b.ball(-4.6,cityY(-4.6,-6.9)-.05,-6.9,.75,.32,.5,'#b89a70',{seg:12,rows:6,rough:.2});b.box(-5.75,y-.1,-7.62,.24,.4,.1,'#33241a',{j:0})}
 const r=rng(11);for(let i=0;i<1500;i++){const x=lerp(2.4,12.6,r()),z=lerp(-12,12,r());if(noise(x*.9,z*.9)<.36||Math.hypot(x-4.35,z+1.6)<.45||Math.hypot(x-9,z-.6)<.6||Math.hypot(x-6.1,z-.5)<.6||Math.hypot(x-10.85,z-1.75)<.75||cityRoadD(x,z)<.3)continue;if(segD(KID,x,z)[0]<.45||r()>.62)continue;bush(b,x,cityY(x,z)-.02,z,.2+r()*.13,r()>.35?'#6d7848':'#5b683f')}
 for(let i=0;i<300;i++){const x=lerp(-14.5,2,r()),z=lerp(-12,13,r());if(inPoly(W1,x,z)||pools(x,z)||cityRoadD(x,z)<.3||Math.hypot(x+9.85,z-6.4)<1||cityLineD(W3,x,z)<.3||Math.hypot(x-.25,z-11.75)<.4||inTM(x,z,.4)||(z>-5.4&&z<1.4&&x>-8.8&&x<2)||Math.hypot(x+4.9,z+6.8)<1)continue;bush(b,x,cityY(x,z)-.02,z,.18+r()*.12,'#6f7646')}
 {const y=cityY(4.35,-1.6);for(let i=0;i<10;i++){const a=i/10*6.283;b.box(4.35+Math.cos(a)*.55,y-.15,-1.6+Math.sin(a)*.55,.3,.22,.06,'#a98d62')}for(let i=0;i<6;i++){const a=i*1.05+.4;bush(b,4.35+Math.cos(a)*.36,cityY(4.35+Math.cos(a)*.36,-1.6+Math.sin(a)*.36),-1.6+Math.sin(a)*.36,.3,'#66713f')}}
 return b}
function buildTemple(){const b=new Build(),y=TMY,W='#f2e9d4',C='#e6d5ad',G='#d39a35';
 for(const x of[-1.4,1.4]){cols(b,[x,-2.3],[x,2.1],24,y,.26,.026,W);b.box(x,y+.26,-.1,.2,.05,4.6,'#a9653f')}cols(b,[-1.3,-2.36],[1.3,-2.36],15,y,.26,.026,W);b.box(0,y+.26,-2.36,2.9,.05,.18,'#a9653f');
 for(const z of[2.02,2.18,2.34])cols(b,[-1.38,z],[1.38,z],18,y,.36,.03,W);b.box(0,y+.36,2.18,2.95,.06,.52,'#a9653f');b.box(0,y+.42,2.18,2.8,.12,.2,'#c98a5a');
 b.box(.05,y,-.15,1.9,.05,1.35,C);const ww=(x,z,w,d,h=.2)=>b.box(x,y+.05,z,w,h,d,C);ww(.05,-.78,1.8,.06);ww(.05,.48,1.8,.06);ww(.95,-.15,.06,1.3);ww(-.85,-.15,.06,1.3);ww(.35,-.45,.06,.6,.26);ww(.35,.15,.06,.6,.26);
 for(const[x,z]of[[.95,-.3],[.95,0],[.35,-.28],[.35,-.02]])b.box(x,y+.05,z,.13,.34,.11,C);b.box(.95,y+.1,-.15,.08,.2,.18,G);b.box(.05,y+.05,-.15,.22,.12,.22,'#a58a62');
 b.box(-.4,y+.05,-.15,.66,.08,.62,W);b.box(-.22,y+.13,-.15,.16,.68,.66,W);b.box(-.52,y+.13,-.15,.5,.6,.4,W);b.box(-.132,y+.16,-.15,.02,.42,.2,G,{j:.02});b.box(-.13,y+.62,-.15,.02,.05,.5,G);
 for(let i=0;i<5;i++)b.box(-.138,y+.13,-.42+i*.135,.03,.48,.03,G);b.box(-.22,y+.81,-.15,.19,.035,.69,G);b.box(-.52,y+.73,-.15,.52,.03,.42,G);
 // Antonia fortress
 const a=TMY;b.box(-1.15,a-.6,-2.95,1.0,1.1,.75,'#c3a570');for(const[p,q,h]of[[-1.62,-3.3,.85],[-.68,-3.3,.85],[-1.62,-2.6,.85],[-.68,-2.6,1.05]])b.box(p,a-.6,q,.25,h+.6,.25,'#cdb07c'),b.box(p,a+h,q,.29,.05,.29,'#d8be8c');return b}
function buildRuin(){const b=new Build(),r=rng(4);for(let i=0;i<330;i++){const x=(r()-.5)*2.7,z=(r()-.5)*4.6,s=.05+r()*.13;b.at(x,TMY-.02,z,()=>b.box(0,0,0,s*1.5,s,s,r()>.3?'#a08c6c':'#5c4a3a'),r()*6,1,(r()-.5)*.9,(r()-.5)*.9)}for(let i=0;i<9;i++)b.cyl(-1.3+r()*2.6,TMY,(r()-.5)*4.4,.035,.08+r()*.16,'#cbbd9d',{seg:6});b.box(-.45,TMY,-.15,.7,.12,.6,'#7d6a52');b.box(-1.15,TMY-.6,-2.95,.9,.75,.7,'#8f7a58');return b}
function buildWall3(){const b=new Build();wall(b,W3,.34);houses(b,[...W3,[-1.5,-2.5],...W2.slice(1,-1).reverse()],1250,9,cityKeep);return b}
function buildCrosses(){const b=new Build();[[-.24,0,.55],[0,-.04,.72],[.24,0,.55]].forEach(([x,z,h])=>{b.box(x,-.1,z,.045,h+.1,.045,'#4a2f1d');b.box(x,h*.72,z,h*.5,.045,.045,'#4a2f1d')});return b}
// playing-piece sized figures
function piece(o,n=1){const b=new Build();b.cyl(0,0,0,.34+.12*(n>1),.07,'#6d4a2e',{seg:18});b.cyl(0,.07,0,.3+.12*(n>1),.03,'#8a6240',{seg:18});if(n===1)person(b,0,.1,0,0,o);else o.forEach((q,i)=>person(b,(i-1)*.27,.1,i===1?.1:-.1,0,q));return b}
function starPiece(){const b=new Build();0;for(let i=0;i<4;i++)b.at(0,1.9,0,()=>b.loft([{y:-.36,rx:.004},{y:0,rx:.075,rz:.035},{y:.36,rx:.004}],'#f3cf74',{seg:6,glow:.6}),0,i%2?.6:1.1,0,i*Math.PI/4);return b}
