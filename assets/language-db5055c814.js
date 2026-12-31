(function(){
if(window.__ufeI18n)return;window.__ufeI18n=1;
var D=window.__UFE_DICT||{},R=window.__UFE_RULES||[];
var LS='ufeLang',IDX={fr:0,ar:1};
function get(){try{return localStorage.getItem(LS)||'en'}catch(e){return 'en'}}
var lang=get();if(!IDX.hasOwnProperty(lang))lang='en';
var ORIG=new WeakMap(),LAST=new WeakMap(),AORIG=new WeakMap();
var MISS=window.__ufeMissing=new Set();
var SKIP=/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE)$/;
var ATTRS=['placeholder','aria-label','title'];
function norm(s){return s.replace(/\s+/g,' ').trim()}
function look(k){
  var e=D[k];if(e&&e[IDX[lang]]!=null)return e[IDX[lang]];
  for(var i=0;i<R.length;i++){var m=k.match(R[i][0]);if(m){var v=R[i][IDX[lang]+1];if(v)return typeof v==='function'?v(m):v.replace(/\$(\d)/g,function(a,b){var p=m[b]||'';return look(p)||p})}}
  return null}
window.__ufeLook=function(s){return lang==='en'?null:look(norm(s))};
var PH=window.__UFE_PH||{},PHR=window.__UFE_PHR||[];
function origOf(t){var o=ORIG.get(t);return o===undefined?t.nodeValue:o}
function phTry(n){var el=n.parentNode;
  for(var d=0;d<3&&el&&el.nodeType===1;d++,el=el.parentNode){
    if(el.textContent.length>400)return false;
    var all=[],fs=[],tw=document.createTreeWalker(el,4,null),t;
    while(t=tw.nextNode()){all.push(t);if(/\S/.test(origOf(t)))fs.push(t)}
    if(fs.length<2)continue;
    var key=norm(all.map(origOf).join('')),v=PH[key],arr=v?v[lang]:null;
    if(!arr){for(var i=0;i<PHR.length;i++){if(PHR[i][0].test(key)){arr=PHR[i][1](fs.map(function(x){return norm(origOf(x))}),lang,function(x){return look(x)||x});break}}}
    if(arr&&arr.length===fs.length){for(var j=0;j<fs.length;j++){var f=fs[j],o=origOf(f);if(ORIG.get(f)===undefined)ORIG.set(f,o);
      var out=o.match(/^\s*/)[0]+arr[j]+o.match(/\s*$/)[0];if(f.nodeValue!==out){LAST.set(f,out);f.nodeValue=out}}return true}
  }return false}
function tr(s){var k=norm(s);if(!k)return null;if(!/[A-Za-z]/.test(k)){return lang==='ar'&&/[?,]/.test(s)?s.replace(/\?/g,'\u061F').replace(/,/g,'\u060C'):null}var v=look(k);if(v!=null&&lang==='ar')v=v.replace(/\?/g,'\u061F');
  if(v==null){MISS.add(k);return null}
  return s.match(/^\s*/)[0]+v+s.match(/\s*$/)[0]}
function skipEl(el){for(var e=el;e&&e.nodeType===1;e=e.parentNode||e.host){if(SKIP.test(e.nodeName))return true;if(e.classList&&(e.classList.contains('lmenu')||e.classList.contains('lbtn')||e.hasAttribute('data-noi18n')))return true}return false}
function doText(n){var p=n.parentNode;if(!p||skipEl(p))return;
  var cur=n.nodeValue,o=ORIG.get(n);
  if(o===undefined||(cur!==o&&cur!==LAST.get(n))){o=cur;ORIG.set(n,o)}
  if(lang!=='en'&&phTry(n))return;
  var out=lang==='en'?o:(tr(o)||o);
  if(cur!==out){LAST.set(n,out);n.nodeValue=out}}
function doAttrs(el){if(skipEl(el))return;var m=AORIG.get(el);if(!m){m={};AORIG.set(el,m)}
  for(var i=0;i<ATTRS.length;i++){var a=ATTRS[i];if(!el.hasAttribute(a))continue;var cur=el.getAttribute(a);
    var rec=m[a];if(!rec||(cur!==rec.o&&cur!==rec.l)){rec=m[a]={o:cur,l:null}}
    var out=lang==='en'?rec.o:(tr(rec.o)||rec.o);if(cur!==out){rec.l=out;el.setAttribute(a,out)}}}
var roots=[];
function walk(root){
  var tw=document.createTreeWalker(root,5,null),n;
  if(root.nodeType===1)doAttrs(root);
  while(n=tw.nextNode()){if(n.nodeType===3)doText(n);else{doAttrs(n);if(n.shadowRoot)watch(n.shadowRoot)}}}
function onMut(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
  if(m.type==='characterData')doText(m.target);
  else if(m.type==='attributes')doAttrs(m.target);
  else for(var j=0;j<m.addedNodes.length;j++){var a=m.addedNodes[j];if(a.nodeType===3)doText(a);else if(a.nodeType===1)walk(a)}}}
function watch(root){if(roots.indexOf(root)>=0){walk(root);return}roots.push(root);walk(root);
  new MutationObserver(onMut).observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS})}
var T0=null;
function setDoc(){var h=document.documentElement;h.setAttribute('lang',lang==='en'?'en':lang);
  if(lang==='ar'){h.setAttribute('dir','rtl');h.classList.add('ufe-ar')}else{h.removeAttribute('dir');h.classList.remove('ufe-ar')}
  h.classList.toggle('ufe-fr',lang==='fr');
  if(T0===null)T0=document.title;var t=lang==='en'?T0:(tr(T0)||T0);if(document.title!==t)document.title=t;
  if(lang==='ar'&&!document.getElementById('ufeArFont')){var l=document.createElement('link');l.id='ufeArFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap';document.head.appendChild(l)}}
function applyAll(){setDoc();try{placeOpen()}catch(e){}for(var i=0;i<roots.length;i++)walk(roots[i])}
function setLang(c){if(!IDX.hasOwnProperty(c))c='en';var prev=lang;lang=c;try{localStorage.setItem(LS,c)}catch(e){}
  if(window.__navok&&prev!=='en'&&prev!==c){try{(window.top||window).location.reload()}catch(e){location.reload()}return}
  applyAll();
  try{if(window.parent&&window.parent!==window)window.parent.postMessage({ufeLang:c},'*')}catch(e){}}
window.ufeSetLang=setLang;window.ufeLangNow=function(){return lang};
var st=document.createElement('style');
st.textContent="html.ufe-ar body,html.ufe-ar body *:not(svg):not(path){font-family:'Cairo','Noto Kufi Arabic','Geeza Pro','Segoe UI',Tahoma,sans-serif!important;letter-spacing:0!important}html.ufe-ar body em,html.ufe-ar body i{font-style:normal!important}html.ufe-ar .aimg{right:auto!important;left:0!important}html.ufe-ar .aimg:before{background:linear-gradient(270deg,var(--navy) 0,rgba(0,0,145,.35) 22%,transparent 50%)!important}html.ufe-ar .aimg .aflag{left:auto!important;right:0!important}html.ufe-fresh .phero,html.ufe-fresh .phero *,html.ufe-fresh main.pg *{transition-property:opacity,transform,clip-path,translate!important}html.ufe-ar .mainnav,html.ufe-ar .dd,html.ufe-ar .fly{direction:rtl!important}html.ufe-ar .dd a,html.ufe-ar .dd .has{padding:15px 25px 15px 15px!important;text-align:right}html.ufe-ar .dd{left:auto!important;right:0!important;text-align:right}html.ufe-ar .fly{left:auto!important;right:100%!important}html.ufe-ar .dd .chev{transform:scaleX(-1)!important}.ufe-open{display:flex;align-items:center;gap:8px;margin:8px 0 4px;padding:6px 12px 6px 10px;border-radius:999px;font:600 13px/1.2 Inter,sans-serif;background:rgba(120,120,140,.14);color:inherit;width:max-content;max-width:100%}.ufe-open em{font-style:normal}.ufe-open i{width:9px;height:9px;border-radius:50%;background:#9aa0b4;flex:none}.ufe-open.on{background:rgba(22,163,74,.14);color:#15803d}.dk .ufe-open.on,.ufe-open.on:where(.hook *,.ftr *,footer *){color:#4ade80}.ufe-open.on i{background:#16a34a;box-shadow:0 0 0 0 rgba(22,163,74,.6);animation:ufePulse 1.8s ease-out infinite}@keyframes ufePulse{to{box-shadow:0 0 0 9px rgba(22,163,74,0)}}@media (prefers-reduced-motion:reduce){.ufe-open.on i{animation:none}}html.ufe-ar [role=tablist],html.ufe-ar .adseg,html.ufe-ar .seg{direction:ltr}";
document.head.appendChild(st);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.lmenu button');if(!b)return;
  var i=[].indexOf.call(b.parentNode.querySelectorAll('button'),b);var c=['en','fr','ar'][i]||'en';setTimeout(function(){setLang(c)},0)},true);
function syncMenu(){if(lang==='en')return;var tries=0;var h=document.documentElement;
  (function go(){var lb=document.querySelector('.lbtn');if(!lb){if(++tries<60)return setTimeout(go,100);return}
    h.classList.add('ufe-lsync');lb.click();var t2=0;
    (function pick(){var bs=document.querySelectorAll('.lmenu button');if(bs.length<3){if(++t2<30)return setTimeout(pick,50);h.classList.remove('ufe-lsync');return}
      var want={en:0,fr:1,ar:2}[lang];if(bs[want].getAttribute('aria-checked')!=='true')bs[want].click();else lb.click();
      setTimeout(function(){if(document.querySelector('.lmenu'))lb.click();h.classList.remove('ufe-lsync')},60)})()})()}
var st2=document.createElement('style');st2.textContent='html.ufe-lsync .lmenu{visibility:hidden!important}';document.head.appendChild(st2);

function ufeOpen(){try{var p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
 var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m=(+p.hour%24)*60+(+p.minute),wk=d>=0&&d<=4,open=wk&&m>=510&&m<1020;
 var T={en:['Open now · until 5 PM','Closed · opens Sun 8:30 AM','Closed · opens 8:30 AM','Campus office hours: Sun–Thu, 8:30 AM–5 PM'],fr:['Ouvert · jusqu\'à 17 h','Fermé · ouvre dim. 8 h 30','Fermé · ouvre à 8 h 30','Horaires du campus : dim.–jeu., 8 h 30–17 h'],ar:['مفتوح الآن · حتى 5 مساءً','مغلق · يفتح الأحد 8:30 صباحًا','مغلق · يفتح 8:30 صباحًا','مواعيد الحرم: الأحد–الخميس، 8:30 ص–5 م']}[lang]||[];
 var txt=open?T[0]:(wk&&m<510&&d!==5&&d!==6?T[2]:(d===4&&m>=1020||d===5||d===6?T[1]:(d<4&&m>=1020?T[2]:T[1])));return {open:open,txt:txt,title:T[3]}}catch(e){return null}}
function placeOpen(){var st=ufeOpen();if(!st)return;
 var tg=[].filter.call(document.querySelectorAll('h2,h3,h4,b,strong,.fh,small'),function(e){var o=e.firstChild&&ORIG.get(e.firstChild);var t=norm(o||e.textContent);return t==='Visit us'||t==='Address'});
 tg.forEach(function(e){var b=e.parentNode.querySelector(':scope > .ufe-open');if(!b){b=document.createElement('span');b.className='ufe-open';b.setAttribute('data-noi18n','');b.innerHTML='<i><\/i><em><\/em>';e.insertAdjacentElement('afterend',b)}
  b.classList.toggle('on',st.open);b.title=st.title;b.querySelector('em').textContent=st.txt})}
function start(){var H=document.documentElement;H.classList.add('ufe-fresh');setTimeout(function(){H.classList.remove('ufe-fresh')},1500);watch(document.body);setDoc();syncMenu();setTimeout(placeOpen,1200);setInterval(placeOpen,60000)}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
