// Browsing is free. The first action asks for a follow on X and a link to a post.
// A plain web page cannot see who follows whom, so step 1 checks that the visitor went to X and came back.
const store={get(k,d){try{const v=localStorage.getItem(KEY+k);return v===null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch{}}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SUP=Object.keys(I18N);let LANG=store.get('lang',null)||SUP.find(l=>(navigator.language||'en').toLowerCase().startsWith(l))||'en';if(!SUP.includes(LANG))LANG='en';
const T=(k,v={})=>{let s=(I18N[LANG][k]??I18N.en[k]??k);for(const n in v)s=s.replaceAll('{'+n+'}',v[n]);return s};
const ME=(SITE.x||'').replace(/^@/,''),parse=u=>{const m=/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,20})(?:\/web)?\/status(?:es)?\/(\d{5,25})/i.exec((u||'').trim());return m?{user:m[1].toLowerCase(),id:m[2]}:null},OUR=parse(SITE.postUrl);
let open_=SITE.gate===false||!ME||store.get('in',false),next_=null,fol=store.get('fol',false),went=store.get('went',0),left=went>0;
const show=d=>{if(!d.open)d.showModal()};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function paintGate(m){const f=$('#fo');f.textContent=(fol?'✓ @'+ME:T(went?'again':'follow',{x:'@'+ME}));f.classList.toggle('ok',fol);$('#s2').classList.toggle('off',!fol);$('#url').disabled=$('#go').disabled=!fol;if(m!=null)$('#err').textContent=m;
 if(OUR){$('#s2 p').textContent=T('paste2');$('#hint').innerHTML=`<a class="btn k po" href="${esc(SITE.postUrl)}" target="_blank" rel="noopener">${esc(T('open2'))}</a><span>${esc(T('how2'))}</span>`;$('#s2').after($('#hint'))}else{$('#s2 p').textContent=T('paste',{x:'@'+ME});$('#hint').innerHTML=`${esc(T('nolink'))} <a href="${esc('https://x.com/'+ME)}" target="_blank" rel="noopener">${esc(T('openx',{x:'@'+ME}))}</a>`}
 $$('.enter').forEach(b=>{b.lastChild.textContent=open_?T('inside'):T('insert');b.classList.toggle('in',open_)})}
function gated(f){if(open_)return f();next_=f;$('#url').value='';paintGate('');show($('#gate'));$(fol?'#url':'#fo').focus()}
function initGate(){
 $('#fo').href='https://x.com/intent/follow?screen_name='+encodeURIComponent(ME);
 $('#fo').addEventListener('click',()=>{if(!fol){went=Date.now();left=false;store.set('went',went)}});
 const back=()=>{if(fol||!went||!left||document.hidden)return;left=false;if(Date.now()-went>=4000){fol=true;store.set('fol',true);paintGate('');if($('#gate').open)$('#url').focus()}else paintGate(T('quick'))};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)left=true;else back()});addEventListener('pagehide',()=>left=true);addEventListener('blur',()=>left=true);addEventListener('focus',back);addEventListener('pageshow',back);back();
 $('#gate form').addEventListener('submit',e=>{e.preventDefault();const p=parse($('#url').value),er=m=>$('#err').textContent=m;if(!fol)return;
  if(!p)return er(T('bad'));if(OUR?p.id!==OUR.id:p.user!==ME.toLowerCase())return er(T(OUR?'other2':'other',{x:'@'+ME}));
  open_=true;store.set('in',true);paintGate('');$('#gate').close();toast(T('welcome'));const f=next_;next_=null;f&&f()});
 $$('.enter').forEach(b=>b.addEventListener('click',()=>gated(()=>window.onEnter&&onEnter())));
 $$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()})});
 const L=$('#lang');L.innerHTML=SUP.map(l=>`<option value="${l}">${({en:'English',es:'Español',pt:'Português',fr:'Français',de:'Deutsch',ja:'日本語'})[l]}</option>`).join('');L.value=LANG;L.addEventListener('change',()=>{LANG=L.value;store.set('lang',LANG);applyLang()});
}
function applyLang(){document.documentElement.lang=LANG;$$('[data-t]').forEach(e=>e.textContent=T(e.dataset.t,window.VARS||{}));$$('[data-ph]').forEach(e=>{e.placeholder=T(e.dataset.ph);e.setAttribute('aria-label',T(e.dataset.ph))});$$('[data-al]').forEach(e=>e.setAttribute('aria-label',T(e.dataset.al)));paintGate();window.onLang&&onLang()}
