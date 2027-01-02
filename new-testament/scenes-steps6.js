// The woman at the well, the triumphal entry, the Last Supper, Thomas and Pentecost, told in stages.

/* 1 "Give me to drink", 2 living water, 3 "I ... am he", 4 "Come, see a man" */
SCENES['woman-at-the-well']=()=>{const S=setWell(),{gy}=S,T=troupe(),W={robe:'#8a4a3a',mantle:'#c9973f',veil:'#c9b893',hair:'#3a281c',beard:false},
 // His legs hang over the outside of the well: two knees under the robe, the cloth falling from them, and His feet on the ground
 lap=b=>{for(const g of[-1,1]){b.tube([[g*.11,.15,.06],[g*.135,.17,.3],[g*.145,.15,.5],[g*.145,.02,.56],[g*.14,-.4,.54]],[.15,.145,.13,.12,.11],CHRIST.robe,{seg:10});b.ball(g*.13,-.55,.63,.06,.045,.13,SKIN,{seg:8,rows:5})}
  b.loft([{y:-.48,rx:.265,rz:.135,z:.53},{y:-.15,rx:.25,rz:.125,z:.53},{y:.08,rx:.235,rz:.11,z:.5},{y:.2,rx:.19,rz:.08,z:.44},{y:.235,rx:.1,rz:.04,z:.4}],CHRIST.robe,{seg:18,fold:.07,nf:6});b.loft([{y:.0,rx:.24,rz:.2,z:.26},{y:.2,rx:.2,rz:.19,z:.26},{y:.25,rx:.1,rz:.12,z:.26}],CHRIST.robe,{seg:14})};
 T.k('Jask',{...CHRIST,pose:'sit',R:[-.15,.36,.42],L:[.52,.84,.4],nod:.02,turn:.7},1.14,lap);T.k('Jgive',{...CHRIST,pose:'sit',R:[-.2,.72,.44],L:[.54,.74,.38],nod:0,turn:.7},1.14,lap);T.k('Jam',{...CHRIST,pose:'sit',R:[-.04,.6,.26],L:[.54,.8,.36],nod:0,turn:.7},1.14,lap);T.k('Jstand',{...CHRIST,nod:.04,R:[-.38,1.1,.4],L:[.4,1.12,.38]},1.16);
 T.k('Wcome',{...W,nod:.02,R:[-.24,1.72,.06],L:[.2,1.0,.32]},1.05,b=>jar(b,-.27,1.42,-.02,.85));T.k('Wwonder',{...W,nod:.06,R:[-.1,1.2,.3],L:[.34,1.12,.4]},1.05);T.k('Wknow',{...W,pose:'kneel',nod:-.22,R:[-.05,.86,.28],L:[.22,.8,.42]},1.05);T.k('Wtell',{...W,nod:0,R:[-.3,1.1,.3],L:[.58,1.42,.3]},1.05);
 const pot=new Build(),city=new Build();jar(pot,.95,.02,1.55,1.05);[[2.7,-.55,-.95,1],[3.4,-1.2,-.9,4],[2.5,-1.6,-.7,7],[4.1,-.5,-1.15,2],[3.2,.35,-1.35,9],[4.3,-1.9,-.9,5],[3.6,-2.5,-.7,8]].forEach(([x,z,f,i],k)=>person(city,x,gy(x,z),z,f,k%3===2?woman(i,{nod:.02,R:[-.06,1.26,.28],L:[.12,1.05,.32]}):man(i,{kid:k===3,s:k===3?.72:1.04,beard:k!==3,mantle:pick(CLOAK,i),nod:.02,R:k%2?[-.12,1.1,.32]:[-.32,1.35,.32],L:[.2,1.05,.32]})));
 const J=[-.74,.69,.7,.5],L=S.light,D=o=>({...L,...o}),a=(x,z,f,k,...m)=>[x,0,z,f,k,3,...m];
 const units=[{P:[[...J,'Jask',0],[...J,'Jgive',0],[...J,'Jam',0],a(-.35,1.25,1.05,'Jstand')]},{P:[a(1.55,1.05,-1.5,'Wcome',[4.3,0,-1.0,-1.2]),a(1.2,1.05,-1.55,'Wwonder'),a(.9,1.25,-1.75,'Wknow'),a(1.75,.75,-.9,'Wtell',[4.6,0,-1.6,-1.1])]}];
 return{parts:[{b:S.b},{b:pot,only:[1,2,3]},{b:city,only:[3]},{b:S.back,only:[3],pose:[0,0,0,1].map(q=>[q?.6:0,0,q?-.9:0,0,0,0,1])}],units,kinds:T.K,sets:[0,0,0,1],gy:(x,z)=>gy(x,z)+.02,
  lights:[L,L,D({pt:[-.2,2.6,1.8],ptC:[.8,.68,.45]}),D({sun:[-.5,.7,.55],sunC:[1.4,1.12,.75]})],light:L,cam:{t:[0,1.3,-.6],yaw:-10,pitch:.22,dist:17.5}}};

/* 1 the colt, 2 Hosanna, 3 He weeps over the city */
SCENES['triumphal-entry']=()=>{const S=setEntry(),{gy}=S,T=troupe();
 const ride=(n,o)=>{const b=T.K[n]=new Build();donkey(b,0,0,0,0,1.02);b.loft([{y:.62,rx:.37,rz:.36},{y:.95,rx:.335,rz:.33},{y:1.2,rx:.22,rz:.27},{y:1.235,rx:.05}],'#a5683f',{seg:16,fold:.04,nf:9});for(const g of[-1,1]){b.tube([[g*.13,1.25,.05],[g*.34,1.13,.26],[g*.38,.72,.22],[g*.36,.5,.28]],[.15,.14,.13,.12],CHRIST.robe,{seg:9});b.ball(g*.36,.42,.34,.05,.045,.1,SKIN,{seg:7,rows:4})}person(b,0,1.14,-.04,0,{...CHRIST,pose:'sit',s:[1.02,1.02,.72],...o})};ride('Jride',{R:[-.3,.68,.5],L:[.12,.42,.5]});ride('Jweep',{tears:1,nod:.2,R:[-.06,.72,.3],L:[.12,.42,.5]});
 donkey(T.K.colt=new Build(),0,0,0,0,1.02);donkey(T.K.dam=new Build(),0,0,0,0,1.12,'#776654');
 T.k('Untie',man(4,{lean:.18,nod:.2,R:[-.16,1.0,.5],L:[.2,1.05,.5]}),1.05);T.k('Lead',man(4,{R:[-.2,.95,.3],L:[.3,.9,.35]}),1.05);T.k('Say',man(1,{hair:'#8a7c6a',nod:.02,R:[-.36,1.3,.4],L:[.2,1.05,.34]}),1.06);T.k('Own',man(9,{veil:'#a08a63',nod:.02,R:[-.3,1.12,.4],L:[.3,1.15,.36]}),1.04);T.k('Go',man(1,{hair:'#8a7c6a',...WALK}),1.06);
 // the place where two ways met
 const v=new Build();{const x=2.5,z=-2.0,y=gy(x,z)-.12;v.box(x,y,z,2.5,2.35,1.7,'#c4a878',{j:.02});v.box(x,y+2.35,z,2.7,.13,1.9,'#a98a62');for(let i=0;i<5;i++)v.box(x-1.0+i*.5,y+2.1,z+.9,.12,.13,.3,'#6e4527');v.box(x-.35,y,z+.86,.85,1.75,.06,'#5b3f28');for(const g of[-1,1])v.box(x-.35+g*.5,y,z+.88,.14,1.9,.12,'#7a5030');v.box(x-.35,y+1.8,z+.88,1.2,.14,.14,'#7a5030');v.box(x+.75,y+1.15,z+.86,.5,.55,.05,'#3f3024');jar(v,x+1.0,gy(x+1,z+1.2),z+1.2,.95);v.box(.1,gy(.1,-2.5)-.12,-2.5,1.8,1.9,1.5,'#b99c6c',{j:.02});v.box(.1,gy(.1,-2.5)+1.78,-2.5,1.95,.12,1.65,'#a08058');v.box(.1,gy(.1,-2.5)-.1,-1.74,.6,1.4,.05,'#4a3323');
  v.tube([[2.95,gy(2.95,-.75)-.1,-.75],[2.95,gy(2.95,-.75)+1.15,-.75]],[.06,.055],'#6e4527',{seg:7});v.tube([[2.95,gy(2.95,-.75)+.95,-.75],[2.6,gy(2.6,-.4)+1.0,-.35],[2.35,gy(2.35,.75)+1.3,.75]],[.016,.016,.016],'#c9ab74',{seg:5})}
 const L=S.light,D=o=>({...L,...o}),a=(x,z,f,k,...m)=>[x,0,z,f,k,3,...m],B=-Math.PI/2;
 const units=[{P:[a(3.2,.65,-1.3,'colt'),a(-.3,.5,B,'Jride',[3.4,0,.7,B]),a(-2.6,.45,B+.1,'Jweep')]},{P:[a(4.5,-.45,-1.0,'dam'),a(2.05,-.15,B-.1,'dam',[5.4,0,-.1,B]),a(-.2,-.2,B-.05,'dam')]},{P:[a(2.3,-.35,1.35,'Untie'),a(1.0,-.8,B+.2,'Lead',[4.4,0,-.8,B]),a(-1.2,-.95,B+.2,'Lead')]},{P:[a(1.35,.75,-.9,'Say'),null,null]},{P:[a(.55,.05,.95,'Own'),null,null]}];
 return{parts:[{b:S.b},{b:v,only:[0]},{b:S.crowd,only:[1,2]},{b:S.fol,only:[1,2],pose:[[0,0,0,0,0,0,1],[0,0,0,0,0,0,1],[-2.2,-.17,0,0,0,0,1]]}],units,kinds:T.K,sets:[0,1,1],gy,
  lights:[D({sun:[-.55,.6,.65],sunC:[1.2,.98,.7]}),L,D({sun:[-.6,.5,.6],sunC:[1.3,.95,.62],bg:['#d0ab82','#5f6260'],fog:hex2('#a3907a')})],light:L,cam:{t:[-.3,1.3,0],yaw:-18,pitch:.27,dist:17.5}}};

/* 1 the washing of feet, 2 "Lord, is it I?", 3 the sacrament, 4 "love one another" */
SCENES['last-supper']=()=>{const S=setSupper(),T=troupe(),JU={robe:'#4d4a42',mantle:'#6a5a3c',hair:'#2e2119'},SIT={...CHRIST,pose:'sit'};
 T.k('Jwash',{robe:CHRIST.robe,hair:CHRIST.hair,long:true,pose:'kneel',lean:.34,nod:.22,R:[-.14,.5,.72],L:[.16,.52,.7]},1.2,b=>{b.loft([{y:.4,rx:.24,rz:.24},{y:.56,rx:.225,rz:.2}],'#f7f0de',{seg:16,cap:false});b.loft([{y:.05,x:.16,z:.28,rx:.13,rz:.03},{y:.5,x:.14,z:.24,rx:.1,rz:.03}],'#f3ead6',{seg:8,fold:.12,nf:4});b.tube([[-.18,.5,.74],[0,.47,.8],[.18,.5,.72]],[.03,.045,.03],'#f7f0de',{seg:6})});
 T.k('Jtell',{...SIT,nod:.14,R:[-.05,.66,.26],L:[.24,.5,.42]},1.26);T.k('Jbread',{...SIT,R:[-.1,.6,.4],L:[.1,.6,.4],nod:.12},1.26,b=>{for(const g of[-1,1])b.ball(g*.08,.65,.44,.085,.05,.075,'#d3a566',{seg:8,rows:5,rough:.12})});T.k('Jlove',{...CHRIST,nod:.1,R:[-.44,1.12,.36],L:[.44,1.12,.36]},1.2);
 T.k('Pfeet',{...SIMON,pose:'sit',nod:.06,R:[-.24,.62,.44],L:[.28,.72,.4]},1.1,b=>{for(const g of[-1,1]){b.tube([[g*.1,.2,.44],[g*.1,-.1,.58]],[.055,.045],SKIN,{seg:7});b.ball(g*.1,-.14,.66,.045,.04,.1,SKIN,{seg:7,rows:4})}});T.k('Psad',{...SIMON,pose:'sit',nod:-.02,turn:-.6,R:[-.05,.66,.26],L:[.3,.78,.38]},1.1);T.k('Psit',{...SIMON,pose:'sit',turn:-.4,R:[-.1,.62,.3],L:[.16,.62,.3]},1.1);T.k('Pgo',{...SIMON,...WALK},1.06);
 T.k('Dsit',{...JU,pose:'sit',turn:-.15,nod:.3,R:[-.12,.36,.34],L:[.1,.36,.34]},1.1);T.k('Dgo',{...JU,lean:.12,nod:.22,turn:-.2,R:[-.1,1.0,.3],L:[.28,.95,.24]},1.1,b=>b.ball(-.08,.95,.36,.1,.12,.09,'#7a5a38',{seg:8,rows:5,rough:.12}));
 const wash=new Build();wash.at(.52,.03,2.55,()=>{wash.loft([{y:0,rx:.3},{y:.18,rx:.46},{y:.22,rx:.46},{y:.17,rx:.4}],'#a3713f',{seg:20,cap:false});wash.cyl(0,.12,0,.39,.015,'#6fa9ae',{seg:18})});wash.box(1.35,.03,2.55,.75,.42,.75,'#7a5030');wash.box(1.35,.45,2.55,.78,.05,.78,'#6a5a3c');
 // the way out into the night
 const L=S.light,D=o=>({...L,...o}),J=[0,.15,-1.68,0],PS=[.95,.12,-1.72,-.2];
 const units=[{walk:'Jlove',P:[[-.3,.03,2.45,1.45,'Jwash',0],[...J,'Jtell',0,undefined,[[-1.2,2.2],[-5.0,3.0],[-5.0,-1.6]]],[...J,'Jbread',0],[0,.15,-1.72,0,'Jlove',0]]},{walk:'Pgo',P:[[1.35,.5,2.55,-1.45,'Pfeet',0],[...PS,'Psad',0],[...PS,'Psit',0],[...PS,'Psit',0]]},{walk:'Dgo',P:[[4.0,.12,2.0,-Math.PI/2,'Dsit',0],[2.05,.03,2.95,.75,'Dgo',0,undefined,[[4.6,2.9]]],null,null]}];
 return{parts:[{b:S.b},{b:wash,only:[0]},{b:S.basin,only:[1,2,3]},{b:S.loaf,only:[0,1,3]},{b:S.bag,only:[0]},{b:S.calm,only:[0,2,3]},{b:S.sad,only:[1]}],units,kinds:T.K,sets:[0,1,1,1],gy:()=>.03,
  lights:[D({pt:[.3,2.2,2.6],ptC:[2.2,1.55,.85]}),D({ptC:[1.8,1.2,.62]}),D({ptC:[2.5,1.8,1.0]}),D({ptC:[2.7,2.0,1.15]})],light:L,cam:{t:[0,1.25,-.6],yaw:0,pitch:.27,dist:15.5}}};

/* 1 "Peace be unto you", 2 "I will not believe", 3 "My Lord and my God" */
SCENES.thomas=()=>{const S=setThomas(),{J,H}=S,T=troupe(),TH={robe:'#6d5138',mantle:'#51606a',hair:'#2e2119'},pr=(a,c)=>b=>prints(b,a,c);
 T.k('Jpeace',{...CHRISTW,nod:.12,R:[-.42,1.28,.4],L:[.42,1.28,.4]},1.26,pr([-.42,1.28,.4],[.42,1.28,.4]));T.k('Jshow',{...CHRISTW,nod:.2,R:H[0],L:H[1]},1.26,pr(...H));
 T.k('Tdoubt',{...TH,nod:.0,turn:-.15,R:[-.02,1.12,.3],L:[.04,1.02,.33]},1.16);T.k('Tkneel',{...TH,pose:'kneel',nod:-.34,lean:.08,R:[-.16,1.05,.42],L:[.2,.98,.42]},1.16);
 const DI=[SIMON,{beard:false,robe:'#8b5a3c',mantle:'#b0966a',hair:'#5a3a22'}],group=(L,f)=>{const b=new Build();L.forEach(([x,z,ry,p],i)=>person(b,x,.03,z,ry,man(i+1,{s:1.08,pose:p?'kneel':'stand',...(DI[i]||{}),...f(i,p)})));return b};
 const glad=group([[-2.2,-2.3,.7],[-1.75,-.1,2.0],[-2.7,-1.1,1.3],[-1.2,.95,2.7,1],[1.2,-2.3,-.7],[1.7,-1.2,-1.25],[2.4,-2.0,-1.0],[1.2,.75,-2.3,1],[2.2,-.2,-1.7],[.1,-3.0,0]],(i,p)=>({nod:p?-.2:-.04,R:p?[-.09,.9,.33]:i%3===0?[-.34,1.6,.3]:i%3===1?[-.32,1.35,.38]:[-.07,1.24,.28],L:p?[.09,.9,.33]:i%3===0?[.34,1.55,.3]:[.18,1.15,.34]}));
 const told=group([[-1.35,-.75,1.25],[-.95,.45,1.75],[-2.1,-.1,1.4],[-1.9,-1.5,1.1],[-.7,-1.8,.65],[-2.8,-.9,1.3],[-3.0,.6,1.6,1],[2.9,-1.7,-1.0],[3.3,-.6,-1.35],[.3,-2.9,.1]],(i,p)=>({nod:0,R:i===0?[-.36,1.4,.44]:i===1?[-.2,1.15,.5]:p?[-.12,.7,.36]:[-.1,1.14,.32],L:i===0?[.4,1.3,.42]:i===2?[.3,1.4,.38]:p?[.14,.7,.36]:[.2,1.08,.34]}));
 const L=S.light,D=o=>({...L,...o}),j=[J[0],.05,J[1]];
 return{parts:[{b:S.b},{b:S.glow,only:[0,2]},{b:glad,only:[0]},{b:told,only:[1]},{b:S.ten,only:[2]}],units:[{P:[[...j,.1,'Jpeace',0],null,[...j,.3,'Jshow',0]]},{P:[null,[.75,.03,-.15,-1.45,'Tdoubt',0,[3.4,.03,1.6,-2.0]],[.55,.03,.35,-2.4,'Tkneel',0]]}],kinds:T.K,sets:[0,1,2],gy:()=>.03,
  lights:[D({ptC:[2.4,1.85,1.1]}),D({sun:[.4,.75,.65],sunC:[.95,.76,.54],sky:[.21,.2,.21],pt:[0,2.4,.6],ptC:[1.0,.72,.42],bg:['#6a5a4a','#26221f'],fog:hex2('#3a3029')}),L],light:L,cam:{t:[0,1.35,-.9],yaw:-4,pitch:.24,dist:15}}};

/* 1 the wind and the tongues of fire, 2 every man in his own language, 3 baptized */
SCENES.pentecost=()=>{const S=setPentecost(),{HX,Y}=S,T=troupe(),P=[HX-.2,Y,-3.0],Q=[HX-.2,Y,-1.95];
 T.k('Pfill',{...PETER,nod:-.2,R:[-.34,1.7,.28],L:[.34,1.65,.28]},1.12,b=>flame(b,0,1.77,-.02,1.12));T.k('Pteach',{...PETER,nod:.12,R:[-.4,1.6,.36],L:[.36,1.2,.44]},1.12,b=>flame(b,0,1.77,-.02,1.0));T.k('Pbid',{...PETER,nod:.1,R:[-.3,1.12,.4],L:[.5,1.3,.4]},1.12);
 const L=S.light,D=o=>({...L,...o});
 return{parts:[{b:S.b},{b:S.fire,only:[0,1]},{b:S.rush,only:[0],noShadow:true},{b:S.crowd,only:[1,2]},{b:S.after,only:[2]}],units:[{P:[[...P,0,'Pfill',0],[...Q,.1,'Pteach',0],[...Q,.5,'Pbid',0]]}],kinds:T.K,lights:[D({ptC:[2.3,1.6,.8]}),L,L],light:L,cam:{t:[.3,1.75,-1.1],yaw:-5,pitch:.21,dist:19}}};
