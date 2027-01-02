// The navigation both maps share. Styles are in nav.css, which says what each body class means.
//   #dock   the button row, always there: back, and the gold button that moves the story on
//   #card   the box of words, which Hide puts away (then the dock shows the title, and a tap brings the box back)
//   #bar    the timeline: a thin strip that opens into a panel
// app.js calls mapNav(api) once, then sync() whenever the story, stage or box changes.
function mapNav(A){
const $=i=>document.getElementById(i),body=document.body,N=A.stories.length,shelf=()=>!!A.shelf?.();
const ph=d=>`<svg class="ph" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,L=ph('M15 5l-7 7 7 7'),R=ph('M9 5l7 7-7 7'),U=ph('M5 15l7-7 7 7'),D=ph('M5 9l7 7 7-7');
const add=(to,tag,id,html='',label)=>{const e=document.createElement(tag);e.id=id;e.innerHTML=html;if(label)e.setAttribute('aria-label',label);to.append(e);return e};
const dock=add($('stage'),'div','dock'),show=add(dock,'button','d-show',U+'<span><b></b><small></small></span>'),back=add(dock,'button','d-prev',L),on=add(dock,'button','d-next',R,'Next story'),gold=add(dock,'button','d-go','<b></b> <span></span>');back.className=on.className='ar';$('veil').before(dock);
const bar=$('bar'),strip=add(bar,'button','strip','<span>Timeline</span><i aria-hidden="true">'+A.eras.map((e,i)=>`<u style="flex:${A.stories.filter(s=>s.e===i).length}"></u>`).join('')+'</i><b></b><span></span>'+U);strip.setAttribute('aria-expanded','false');
const shut=add(bar,'button','tl-shut','<span>Hide timeline</span>'+D,'Hide the timeline'),era=add(bar,'p','tl-era','<b></b><span></span>'),all=add(bar,'button','tl-all','All stories'),open=add(bar,'button','tl-open');
$('b-back').innerHTML=L+'Map';$('b-back').setAttribute('aria-label','Return to the map');$('prev').innerHTML=L+'<span></span>';$('next').innerHTML='<span></span>'+R;
// which arrangement fits this screen
let M={};const measureMode=()=>{const w=innerWidth,h=innerHeight,short=h<=520,sheet=!short&&(w<=760||(w<=1100&&h>w));return{sheet,side:!sheet,short,phone:sheet&&w<=760,over:sheet||short}};
const mode=()=>{const n=measureMode(),was=JSON.stringify(M);M=n;for(const k in n)body.classList.toggle(k,n[k]);return was!==JSON.stringify(n)};mode();
let tl=false,act=null;try{tl=!M.over&&localStorage.getItem(A.key+'-tl')==='1'}catch(e){}body.classList.toggle('tl',tl);
const timeline=v=>{tl=v;body.classList.toggle('tl',v);strip.setAttribute('aria-expanded',v);if(v&&M.over)A.closeWeek?.();if(!M.over)try{localStorage.setItem(A.key+'-tl',v?'1':'0')}catch(e){}measure();(v?shut:strip).focus({preventScroll:true})};
// how far to move the picture so the box does not cover the middle of it: [right, up], in parts of the half-screen
let lift=[0,0];const measure=()=>{const H=$('stage').clientHeight||1,W=$('stage').clientWidth||1,c=$('card'),wk=$('week');
 lift=M.over&&tl?[0,(bar.offsetHeight-48)/H*.92]:M.sheet?[0,Math.max(dock.offsetHeight+c.offsetHeight,M.phone&&wk?wk.offsetHeight:0)/H*.92]:[c.offsetWidth?Math.min((c.offsetWidth+16)/W,.42):0,.03];A.dirty()};
const ro=new ResizeObserver(measure);for(const e of[$('card'),dock,bar,$('stage'),$('week')])if(e)ro.observe(e);
const tap=e=>{if(!e)return;const r=e.parentNode;r.scrollLeft=e.offsetLeft-r.offsetLeft-60;e.click()},steps=()=>[...document.querySelectorAll('#views button')],nextStory=()=>{A.stop();A.openStory(A.idx()+1)};
function sync(){const i=A.idx(),s=A.stories[i],sc=A.inScene(),sh=shelf(),hid=A.hidden(),V=steps(),v=A.view(),last=v>=V.length-1,nx=A.stories[i+1],step=s.stages?'stage':s.book?'page':'view',name=show.querySelector('b'),count=show.querySelector('small');
 dock.classList.toggle('alone',hid);on.hidden=sc;back.hidden=sh;let b,t='',short;count.textContent='';
 if(sh){name.textContent='The parables';b='Open the first one';short='Open';act=()=>document.querySelector('#shelf button')?.click()}
 else if(sc){back.disabled=!v;back.setAttribute('aria-label','Previous '+step);name.textContent=s.stages?s.stages[v].t:v||s.book?s.v[v][0]:s.t;if(V.length>1)count.textContent=`${v+1} of ${V.length}`;
  if(!last){b='Next '+step;short='Next';t=`(${v+1} of ${V.length})`;act=()=>tap(V[v+1])}
  else if(nx){b='Next story';t=nx.t;act=nextStory}else{b='Back to the map';short='Map';act=()=>$('b-back').click()}}
 else{back.disabled=!i;on.disabled=!nx;back.setAttribute('aria-label','Previous story');name.textContent=s.t;
  if(s.scene){b=s.book?'Open the book':'Step inside';short='Open';act=()=>A.openStory(i)}else if(hid){b='Read';act=()=>A.hide(false)}else{b='Next story';act=()=>$('next').click()}}
 gold.firstChild.textContent=hid&&short||b;gold.lastElementChild.textContent=t;gold.classList.toggle('two',!hid&&sc&&!sh&&last&&!!nx);gold.setAttribute('aria-label',b+(t?' '+t:''));
 show.setAttribute('aria-label','Show the words: '+name.textContent+(count.textContent?', '+count.textContent:''));
 strip.children[2].textContent=M.phone?'':s.t;strip.children[3].textContent=s.d;[...strip.children[1].children].forEach((u,j)=>u.classList.toggle('on',j===s.e));
 era.firstChild.textContent=A.eras[s.e];era.lastChild.textContent=`Story ${i+1} of ${N}`;
 for(const[e,q,w]of[[$('prev'),A.stories[i-1],'Previous'],[$('next'),nx,'Next']]){e.querySelector('span').textContent=q?q.t:w+' story';e.setAttribute('aria-label',w+' story'+(q?': '+q.t:''))}
 open.textContent=sc&&!sh?'Back to story':s.scene?'Open story':'Read story';measure()}
gold.onclick=()=>act&&act();back.onclick=()=>A.inScene()?tap(steps()[A.view()-1]):$('prev').click();on.onclick=()=>$('next').click();
show.onclick=()=>{A.hide(false);$('fold').focus({preventScroll:true})};strip.onclick=()=>timeline(true);shut.onclick=()=>timeline(false);
all.onclick=()=>$('b-all').click();open.onclick=()=>{A.stop();const s=A.stories[A.idx()];timeline(false);if((!A.inScene()||shelf())&&s.scene)A.openStory(A.idx());else A.hide(false)};
bar.addEventListener('keydown',e=>{if(e.key==='Escape'&&tl)timeline(false)});
addEventListener('resize',()=>{const o=M.over;if(!mode())return;if(M.over&&!o)tl=false;body.classList.toggle('tl',tl);A.refold();A.refit()});
return{sync,get phone(){return M.phone},get sheet(){return M.sheet},get lift(){return lift},hideWord:'Hide '+D}}
