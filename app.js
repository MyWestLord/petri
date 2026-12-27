{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('fc-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('fc-'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const SCI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="12" r="4"/><path d="M11 12h10M17 12v4M21 12v3"/></svg>';
const WHITE=['ynab'];const NB={morningstar:'#F5190E',udemy:'#A435F0','3commas':'#049D80'};
const logo=k=>{if(k[0]=='='){const z=k.length>4?8.5:k.length>3?10:12;return `<svg viewBox="0 0 26 24" aria-hidden="true"><rect width="26" height="24" rx="6" fill="currentColor" opacity=".22"/><text x="50%" y="16.5" text-anchor="middle" font-family="Bri" font-weight="800" font-size="${z}" fill="currentColor">${k.slice(1)}</text></svg>`}const l=LOGOS[k];return `<svg viewBox="${l.vb}" aria-hidden="true"${WHITE.includes(k)?' style="filter:brightness(0) invert(1)"':''}>${l.body}</svg>`};
const IDS=['charts','practise','crypto','build','news','safe'];
const ITEMS=SECT.flatMap((s,g)=>s[2].map(c=>({name:c[0],logo:c[1],a:c[2],b:c[3],get:c[4],free:c[5],screen:c[6],lc:c[7],group:s[0],g,...GUIDES[c[0]]})));
ITEMS.forEach((x,i)=>x.i=i);
const ALL=ITEMS.length+MORE.reduce((s,m)=>s+m[1].length,0),ME=SITE.x||'';

// ---- the X link gate ----
const parse=u=>{const m=String(u).trim().match(/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:(i)\/(?:web\/)?|([A-Za-z0-9_]{1,15})\/)status(?:es)?\/(\d{5,25})(?:[/?#]|$)/i);return m&&{user:(m[2]||'').toLowerCase(),id:m[3]}};
const OUR=parse(SITE.postUrl||'');let open=!SITE.gate||store.get('in3',false),next=null;
const label=()=>$$('[data-gate]').forEach(b=>b.innerHTML=SCI+(open?'Browse all':'Insert link'));
const show=d=>{if(!d.open)d.showModal()};
function gated(fn){if(open)return fn();next=fn;$('#err').textContent='';show($('#gate'));$(fol?'#url':'#fo').focus()}
$('#n').textContent=ALL;
// Step 1: the visitor has to go to X with the Follow button and come back. A plain web page cannot see who follows whom.
const mine=ME.toLowerCase(),AWAY=4000;let fol=store.get('fol3',false),went=store.get('went',0),left=went>0;
const foll=m=>{const f=$('#fo');f.textContent=fol?'✓ @'+ME:went?'Follow @'+ME+' again':'Follow @'+ME;f.classList.toggle('ok',fol);$('#s2').classList.toggle('off',!fol);$('#url').disabled=!fol;$('#go').disabled=!fol;if(m!=null)$('#err').textContent=m};
$('#fo').href='https://x.com/intent/follow?screen_name='+encodeURIComponent(ME);
$('#fo').addEventListener('click',()=>{if(!fol){went=Date.now();left=false;store.set('went',went)}});
const back=()=>{if(fol||!went||!left||document.hidden)return;left=false;if(Date.now()-went>=AWAY){fol=true;store.set('fol3',true);foll('');if($('#gate').open)$('#url').focus()}else foll('Too quick. Tap Follow on X, then come back.')};
document.addEventListener('visibilitychange',()=>{if(document.hidden)left=true;else back()});addEventListener('pagehide',()=>left=true);addEventListener('blur',()=>left=true);addEventListener('focus',back);addEventListener('pageshow',back);
foll();back();
$('#me').href='https://x.com/'+encodeURIComponent(ME);$('#me').textContent='@'+ME+' on X';
$('#hint').innerHTML=`No link? <a href="${esc(OUR?SITE.postUrl:'https://x.com/'+ME)}" target="_blank" rel="noopener">${OUR?'Open our post':'Open @'+esc(ME)}</a>, tap share on ${OUR?'it':'any post'} and copy the link.`;
$('#gate form').addEventListener('submit',e=>{e.preventDefault();const p=parse($('#url').value),err=m=>$('#err').textContent=m;
 if(!fol)return err(`Follow @${ME} first.`);
 if(!$('#url').value.trim())return err('Paste the link first.');
 if(!p)return err('That is not a link to an X post. It has /status/ in it.');
 if(p.user!==mine&&!(OUR&&p.id===OUR.id))return err(`That is not a post by @${ME}.`);
 open=true;store.set('in3',true);label();$('#gate').close();toast(`All ${ALL} are open`);const f=next;next=null;(f||jump)()});
// nobody gets past the first screen without both steps
if(!open)history.scrollRestoration='manual';
addEventListener('scroll',()=>{if(open||$('#gate').open)return;const s=$('#stage');if(scrollY>Math.max(120,s.offsetTop+s.offsetHeight-innerHeight*.35))gated(()=>{})},{passive:true});
$('#gate').addEventListener('close',()=>{if(!open)scrollTo({top:0,behavior:'instant'})});
const jump=()=>$('#find').scrollIntoView();
$$('[data-gate]').forEach(b=>b.addEventListener('click',()=>gated(jump)));label();
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()}));
let tt;function toast(m){const t=$('#toast');t.textContent=m;try{t.hidePopover();t.showPopover()}catch{}requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
async function copy(t,m){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;(document.querySelector('dialog[open]')||document.body).append(a);a.select();document.execCommand('copy');a.remove()}toast(m)}

// ---- banner ----
const WV=(i,hi)=>{const w=(d,o,k)=>`<path d="${d}" fill="url(#w${i}${k})" opacity="${o}"/>`;return `<svg aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 220 530" preserveAspectRatio="none"><defs><linearGradient id="w${i}a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${hi}" stop-opacity=".95"/><stop offset=".55" stop-color="${hi}" stop-opacity=".12"/><stop offset="1" stop-color="${hi}" stop-opacity="0"/></linearGradient><linearGradient id="w${i}b" x1="1" y1="0" x2="0" y2="1"><stop stop-color="${hi}" stop-opacity=".8"/><stop offset=".7" stop-color="${hi}" stop-opacity="0"/></linearGradient></defs>${w('M-10 150Q90 170 230 40V-10H-10Z',.75,'b')}${w('M-10 210Q110 200 230 90V130Q120 215 -10 262Z',.8,'a')}${w('M-10 262Q100 232 230 160V176Q110 262 -10 330Z',.4,'b')}${w('M-10 400Q80 330 230 340V380Q100 370 -10 470Z',.85,'a')}${w('M-10 470Q90 380 230 392V540H-10Z',.55,'a')}${w('M40 540Q110 440 230 430V540Z',.7,'b')}</svg>`};
$('#panels').innerHTML=PANELS.map(([k,c,a,b,d],i)=>{const it=ITEMS.find(x=>x.logo===k);return `<button class="pn" data-i="${it.i}" aria-label="${esc(it.name)}" style="--i:${i};--y:${i%2?-170:170}px;color:${c};--g:linear-gradient(165deg,${a},${d})">${WV(i,b)}${logo(k).replace(/ style="[^"]*"/,'')}</button>`}).join('');

// ---- cards ----
$('#chips').innerHTML=SECT.map((s,i)=>`<a href="#${IDS[i]}">${s[0]}</a>`).join('');
$('#list').innerHTML=SECT.map((s,g)=>`<section class="sc" id="${IDS[g]}"><h3 class="d">${s[0]}<small>${s[1]}</small></h3><div class="g">${ITEMS.filter(x=>x.g===g).map(x=>`<article class="c" data-c="${x.i}"><button class="open" data-i="${x.i}" aria-label="${esc(x.name+'. '+x.get)}"><span class="k" style="--a:${x.a};--b:${x.b};--r:${x.i%2?-2:2}deg" aria-hidden="true"><span class="nm d"><small>Instead of</small>${x.name}</span><span class="fd"></span><span class="sn" style="color:${x.lc||x.a};--n:${NB[x.logo]||'#fff'}">${logo(x.logo).replace(/ style="[^"]*"/,'')}</span><div class="ph">${x.screen()}</div></span><strong>${x.get}</strong><em>${x.free}</em></button></article>`).join('')}</div></section>`).join('');
const fit=()=>{const w=$('.c:not([hidden])')?.clientWidth;if(w)$('#list').style.setProperty('--s',(w/201).toFixed(4))};new ResizeObserver(fit).observe($('#list'));fit();
document.addEventListener('click',e=>{const o=e.target.closest('[data-i]'),l=e.target.closest('[data-l]');if(o)gated(()=>sheet(ITEMS[o.dataset.i]));else if(l&&!open){e.preventDefault();gated(()=>window.open(l.href,'_blank','noopener'))}});
function sheet(x){const s=$('#sheet');s.querySelector('.in').innerHTML=`<div class="hd" style="--a:${x.a};--b:${x.b}"><button class="x" data-x aria-label="Close">✕</button><div class="ic">${logo(x.logo)}</div><h2 class="d">${x.name}</h2><p>${x.get}. ${esc(x.free)}</p></div><div class="bd"><ol>${x.s.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><div class="note"><b>The catch.</b> ${esc(x.c)}</div><a class="btn dark wide" href="${x.u}" target="_blank" rel="noopener">Open ${esc(x.o)}</a></div>`;show(s);s.scrollTop=0}

// ---- kits, links, notes ----
$('.kg').innerHTML=KITS.map(([t,bg,c,l])=>`<article style="background:${bg};color:${c}"><h3 class="d">${t}</h3>${l.map(n=>{const x=ITEMS.find(x=>x.name===n);return `<button data-i="${x.i}"><b>${esc(x.o)}</b><span>${x.get}</span></button>`}).join('')}</article>`).join('');
$('.mg').innerHTML=MORE.map(([t,l])=>`<div><h3 class="d">${t}</h3>${l.map(([n,d,u])=>`<a data-l href="${u}" target="_blank" rel="noopener"><b>${n}</b><span>${d}</span></a>`).join('')}</div>`).join('');
const li=l=>l.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('');$('#rules').innerHTML=li(RULES);$('#flags').innerHTML=li(FLAGS);
$('#words dl').innerHTML=WORDS.map(([a,b])=>`<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('');

// ---- risk ----
const nf=(n,d=2)=>n.toLocaleString('en-US',{maximumFractionDigits:d});
function risk(){const [A,r,b,x]=[1,2,3,4].map(i=>parseFloat($('#r'+i).value)),k=+$('#r5').value,ok=A>0&&r>0&&r<=100;$('#rn').textContent=k+(k>1?' trades':' trade');
 if(!ok||!(b>0)||!(x>=0)||b===x){$('#ro').textContent='–';$('#rt').textContent=b===x&&b>0?'The exit has to differ from the buy price.':'Fill in all four numbers. Risk goes up to 100%.'}
 else{const m=A*r/100,q=m/Math.abs(b-x),cost=q*b,big=cost>A;$('#ro').textContent=nf(big?A/b:q,4);$('#rt').textContent=big?`units. The full size for your risk is ${nf(q,4)}, but that costs ${nf(cost)}, more than you have.`:`units. They cost ${nf(cost)}, and you lose about ${nf(m)} if you are wrong.`}
 $('#rb').innerHTML=ok?[r,...(r===10?[1]:[10])].map(p=>{const l=A*(1-p/100)**k,y=l>0?(A/l-1)*100:Infinity;return `<div class="bar"><span>Risk ${nf(p)}%</span><i style="--w:${(l/A*100).toFixed(1)}%"></i><b>${nf(l,0)} left</b><em>${y===Infinity?'Nothing to win back with':'Needs +'+nf(y,y<100?1:0)+'% to recover'}</em></div>`}).join(''):''}
['r1','r2','r3','r4','r5'].forEach(i=>$('#'+i).addEventListener('input',risk));risk();

// ---- search and groups ----
$('#q').addEventListener('input',e=>{const w=e.target.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;$$('.c').forEach(c=>{const x=ITEMS[c.dataset.c],t=[x.name,x.get,x.free,x.o,x.group,...x.s].join(' ').toLowerCase();c.hidden=!w.every(k=>t.includes(k));n+=!c.hidden});$$('.sc').forEach(s=>s.hidden=!s.querySelector('.c:not([hidden])'));let m=0;$$('#mg a').forEach(a=>{const t=a.textContent.toLowerCase()+' '+a.parentNode.firstChild.textContent.toLowerCase();a.hidden=!w.every(k=>t.includes(k));m+=!a.hidden});$$('#mg>div').forEach(d=>d.hidden=!d.querySelector('a:not([hidden])'));$('#more').hidden=!m;n+=m;$('#none').hidden=n>0;$('#none').textContent=`Nothing for “${e.target.value}” yet.`;fit()});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#chips a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -70%'});$$('.sc').forEach(s=>spy.observe(s));
$('#copy').addEventListener('click',()=>copy($('#prompt').textContent,'Prompt copied'));
$('#share').addEventListener('click',()=>{const u=/^https?:/.test(location.protocol)&&!/claude/.test(location.host)?location.origin:'';const a=document.createElement('a');a.href='https://x.com/intent/post?text='+encodeURIComponent(`${ALL} free trading tools on one site, $0`+(u?'\n'+u:''))+(ME?'&via='+encodeURIComponent(ME):'');a.target='_blank';a.rel='noopener';a.click()});

// ---- things you can throw ----
{const {Engine,Bodies,Body,Composite,Constraint,Vertices,Sleeping}=Matter,world=$('#world'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LIST=['tradingview','bull','bloom','up','coingecko','screen','3commas','bear','morningstar','btc','signals','glass','matlab','down','excel','udemy','gold','prop','bell'],SIZE={bull:122,bear:104,up:120,down:112,btc:88,gold:104,screen:112,glass:118,bell:98},GO={bloom:'Bloomberg Terminal',prop:'Prop firm challenge',signals:'Paid signal group'};
let E,bs=[],raf=0,last=0,seen=true,W=0,H=0,grab=null;
function build(){bs.forEach(b=>b.el.remove());bs=[];cancelAnimationFrame(raf);raf=0;W=world.clientWidth;H=world.clientHeight;const small=W<700,k=small?.66:1,list=small?LIST.filter((_,i)=>i%2==0||i==1):LIST;E=Engine.create({enableSleeping:true,positionIterations:10,velocityIterations:8});E.gravity.scale=.0013;const o={isStatic:true,friction:.8};
 Composite.add(E.world,[Bodies.rectangle(W/2,H+100,W*3,200,o),Bodies.rectangle(-50,0,100,H*6,o),Bodies.rectangle(W+50,0,100,H*6,o)]);
 list.forEach((n,i)=>{const h=HULL[n],z=(SIZE[n]||90)*k,v=h.v.map(p=>({x:p[0]*z,y:p[1]*z})),c=Vertices.centre(v),x=z+(((i*.618)%1)*(W-2*z)),el=new Image;el.src=`spr/${n}.webp`;el.alt='';el.draggable=false;el.style.width=h.w*z+'px';el.style.transformOrigin=`${c.x}px ${c.y}px`;world.append(el);const b=Bodies.fromVertices(x,-80,[v],{restitution:.28,friction:.55,frictionAir:.006});Body.setPosition(b,{x,y:-90-(still?0:0)});Body.setAngle(b,((i*.7)%1.3)-.6);const it={el,b,c,n,at:still?0:500+i*260,live:false};el.style.visibility='hidden';el.addEventListener('pointerdown',e=>take(e,it));bs.push(it)});
 t=0;if(still){bs.forEach(add);for(let i=0;i<900;i++)Engine.update(E,1000/60);draw()}else wake()}
let t=0;const add=i=>{i.live=true;i.el.style.visibility='';Composite.add(E.world,i.b)};
const draw=()=>bs.forEach(i=>{if(i.live)i.el.style.transform=`translate(${i.b.position.x-i.c.x}px,${i.b.position.y-i.c.y}px) rotate(${i.b.angle}rad)`});
function loop(now){const d=Math.min(32,now-last||16);last=now;t+=d;bs.forEach(i=>{if(!i.live&&t>=i.at)add(i)});Engine.update(E,d/2);Engine.update(E,d/2);bs.forEach(i=>{if(i.b.position.y>H+60||i.b.position.x<-60||i.b.position.x>W+60){Body.setPosition(i.b,{x:W/2,y:-60});Body.setVelocity(i.b,{x:0,y:0})}});draw();raf=seen&&(grab||bs.some(i=>!i.live||!i.b.isSleeping))?requestAnimationFrame(loop):0}
function wake(){if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(loop)}}
function take(e,it){if(e.button)return;e.preventDefault();const r=()=>world.getBoundingClientRect(),q=ev=>({x:ev.clientX-r().left,y:Math.min(H-8,ev.clientY-r().top)});const p0=q(e);bs.forEach(i=>Sleeping.set(i.b,false));grab=Constraint.create({pointA:p0,bodyB:it.b,pointB:{x:p0.x-it.b.position.x,y:p0.y-it.b.position.y},length:0,stiffness:.14,damping:.1});Composite.add(E.world,grab);it.el.setPointerCapture(e.pointerId);let far=0;
 const mv=ev=>{const p=q(ev);far=Math.max(far,Math.hypot(p.x-p0.x,p.y-p0.y));grab.pointA=p},up=ev=>{it.el.removeEventListener('pointermove',mv);it.el.removeEventListener('pointerup',up);it.el.removeEventListener('pointercancel',up);Composite.remove(E.world,grab);grab=null;const x=ITEMS.find(x=>x.logo===it.n||x.name===GO[it.n]);if(far<6&&x&&ev.type==='pointerup')gated(()=>sheet(x))};it.el.addEventListener('pointermove',mv);it.el.addEventListener('pointerup',up);it.el.addEventListener('pointercancel',up);wake()}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen&&bs.length&&!still)wake()}).observe($('#stage'));
let rt;new ResizeObserver(()=>{if(Math.abs(world.clientWidth-W)>4){clearTimeout(rt);rt=setTimeout(build,W?250:0)}}).observe(world)}
}
