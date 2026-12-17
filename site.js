const by=id=>document.getElementById(id), nodes=[...document.querySelectorAll('[data-u]')], saved=nodes.map(n=>n.innerHTML);
let ur=false;try{ur=localStorage.getItem('tes_guided_language')==='ur'}catch{}
function lang(){nodes.forEach((n,i)=>{if(ur){n.textContent=n.dataset.u;n.lang='ur';n.dir='rtl'}else{n.innerHTML=saved[i];n.removeAttribute('lang');n.removeAttribute('dir')}});if(by('q')){by('q').placeholder=ur?'تنخواہ، جائیداد یا دفعہ تلاش کریں':'Try “buy a house”, salary or 153(1)(b)';by('q').dir=ur?'rtl':'ltr'}by('lang').textContent=ur?'English':'اردو'}
by('lang').onclick=()=>{ur=!ur;try{localStorage.setItem('tes_guided_language',ur?'ur':'en')}catch{}lang()};lang();
function norm(s){return s.toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g,' ').trim()}
function lookup(q){
 let s=norm(q).replace(/^section /,'').replace(/^u s /,'');
 if(!s)return [];
 const intent=[
 [/\b(sell|bechna|bechni|bech|selling)\b|فروخت|بیچ/,'sale'],
 [/\b(property|plot|house|ghar|zameen|makan|makaan|flat|236k|236c)\b|جائیداد|مکان|گھر/,'property'],
 [/\b(filer|ntn|filing|return|returns)\b|فائلر|ریٹرن/,'filing'],
 [/\b(notice|audit|appeal)\b|نوٹس/,'notice'],
 [/\b(freelancer|freelance|freelancing|exports)\b|فری لانسر/,'freelance'],
 [/\b(salary|salaried|payroll|tankhwa|tankhwah)\b|تنخواہ/,'salary'],
 [/\b(car|vehicle|gaari|gari|231b)\b|گاڑی/,'vehicle'],
 [/\b(bank|munafa|profit on debt|151)\b|بینک/,'bank'],
 [/\b(gst|sales tax)\b|سیلز ٹیکس/,'gst'],
 [/\b(register|incorporation|secp|banani|registration)\b|رجسٹر/,'company'],
 [/\b(company|corporate)\b|کمپنی/,'companytax']
 ];
 const key=s.includes('sales tax')?'gst':s.includes('property sale')?'sale':intent.find(([r])=>r.test(s))?.[1];
 const targets={sale:'?side=sell',property:'#property-tax',filing:'filing.html',notice:'notices.html',freelance:'freelance.html',salary:'?tool=salary',bank:'?tool=bank',vehicle:'?tool=vehicle',gst:'?tool=gst',company:'incorporation.html',companytax:'?tool=company'};
 const year=s.match(/\b(202[567])\b/)?.[1], code=s.match(/^(\d{1,3}[a-z]*)(?: (\d+))?(?: ([a-z]))?(?= |$)/);
 const terms=s.split(' ').filter(w=>!['section','tax','the','of','a','i','to','is','hai','ka','ki','on'].includes(w));
 if(!terms.length)return catalog.filter(r=>r[3]==='Tool').slice(0,6);
 const matches=[];
 for(const r of catalog){
 const title=norm(r[0]),hay=norm([r[0],r[1],r[4]||''].join(' ')),rate=r[3]==='Rate card';
 const goal=targets[key]&&r[2].includes(targets[key])&&!(key==='property'&&r[2].includes('side=sell'));
 if(year&&rate&&!title.includes(year))continue;
 if(code&&rate&&!hay.includes(code[0]))continue;
 if(!goal&&!terms.every(w=>hay.includes(w)))continue;
 let score=(r[3]==='Research note'&&/faceless|uae|rental income|naseer|2276|245a|دبئی/.test(s)?350:0)+(goal?200:0)+(rate?(title.includes('2027')?40:10):50)+(title.includes(s)?12:0);
 if(code&&rate&&title.startsWith(code[1]+' '))score+=70;
 if(s==='236c'&&r[2].includes('side=sell'))score+=300;
 matches.push([score,r])
 }
 return matches.sort((a,b)=>b[0]-a[0]).map(x=>x[1])
}
if(by('search')){let cap=10;function run(){const q=by('q').value.trim(),box=by('hits');box.replaceChildren();if(!q)return;const rows=lookup(q);box.textContent=rows.length?(norm(q)==='tax'?'Popular calculators':rows.length+(ur?' نتائج':' results')):(ur?'دوسرا لفظ یا دفعہ آزمائیں۔':'No match. Try salary, property, filer or a section number.');for(const [title,desc,url,category] of rows.slice(0,cap)){const a=document.createElement('a');a.href=url;a.className='row';for(const [tag,str] of [['small',category],['strong',title],['p',desc]]){const n=document.createElement(tag);n.textContent=str;a.append(n)}box.append(a)}if(rows.length>cap){const b=document.createElement('button');b.textContent=ur?'مزید نتائج':'Show more';b.onclick=()=>{cap+=15;run()};box.append(b)}}
by('lang').addEventListener('click',run);by('q').oninput=()=>{cap=10;run()};by('search').onsubmit=e=>{e.preventDefault();run();by('hits').scrollIntoView()};by('q').value=new URLSearchParams(location.search).get('q')||'';run()}
if(by('librarySearch')){
let kind='';function filter(){let n=0;document.querySelectorAll('[data-kind]').forEach(x=>{x.hidden=!!((kind&&x.dataset.kind!==kind)||!norm(x.innerText||x.textContent).includes(norm(by('librarySearch').value)));if(!x.hidden)n++});by('matches').textContent=n+' matching sources'}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{kind=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()});by('librarySearch').oninput=filter;filter()}
if(by('reconcile')){by('reconcile').onsubmit=e=>{e.preventDefault();const v=[...e.target.querySelectorAll('input')].map(x=>Math.round(+x.value*100));const fmt=n=>'PKR '+(Math.abs(n)/100).toLocaleString('en-PK',{minimumFractionDigits:2});by('diff').textContent=['Expected vs withheld','Withheld vs deposited','Deposited vs statement'].map((s,i)=>s+': '+fmt(v[i]-v[i+1])+(v[i]===v[i+1]?' · matched':v[i]>v[i+1]?' · first amount higher':' · second amount higher')).join('\n')};by('reconcile').oninput=()=>by('diff').textContent=''}
if(by('review'))by('review').onsubmit=e=>{e.preventDefault();const items=[...e.target.querySelectorAll('select')].filter(s=>s.value==='check').map(s=>'• '+s.dataset.action);by('steps').textContent=items.length?items.join('\n'):'No open checks selected. This is not confirmation of compliance.'}

if(by('review'))by('review').onchange=()=>by('steps').textContent='';
if(document.body.dataset.home){
 const route=()=>{const key=location.hash.slice(1);if(['start','services','industries','about','contact','packages'].includes(key))location.replace('advisory.html#'+key);if(['property-tax','calculator-centre','tools','rate-directory','resources'].includes(key))location.replace('calculators.html#'+key)};
 route();window.addEventListener('hashchange',route);
}

;(()=>{
if(typeof window==='undefined'||!window.location||location.origin!=='https://www.taxeasesolution.com.pk'||window.tesMetrics)return;
const page=location.pathname==='/'?'index':location.pathname.slice(1).replace(/\.html$/,'');
if(!["fbr-digital-reporting-draft","fbr-cargo-declaration-draft","sindh-appeal-allocation","atl-u-undertaking","section-161-reconciliation","advisory", "businesses", "calculators", "faceless-appeals", "filing", "freelance", "incorporation", "index", "individuals", "insights", "monthly", "notices", "practice", "privacy", "pro", "professionals", "research", "review", "sales-tax", "search", "uae-rental-income"].includes(page))return;
window.tesMetrics=true;
const ID='G-D066HTW3ND', key='tes_analytics_v1', off='ga-disable-'+ID;
let active=false,choice='';
function read(){try{return localStorage.getItem(key)||''}catch{return ''}}
choice=read();
const bar=document.createElement('section');
bar.setAttribute('aria-label','Analytics preferences');
bar.style.cssText='position:fixed;bottom:12px;left:12px;width:min(408px,calc(100vw - 24px));box-sizing:border-box;background:white;color:#102d3c;padding:18px;border:1px solid #bfd4d0;border-radius:14px;box-shadow:0 6px 30px #03182430;z-index:99999;font:15px/1.45 system-ui;max-height:80vh;overflow:auto';
bar.innerHTML='<strong>Allow optional analytics?</strong><p style="margin:7px 0 14px;color:#344852;font:inherit">Google Analytics uses cookies to count page visits, calculator use and WhatsApp actions. We exclude tax amounts and message text. The site works either way. <a style="color:#006456;text-decoration:underline" href="/privacy.html#analytics">Privacy details</a></p>';
function button(label,fn){
 const btn=document.createElement('button');btn.type='button';btn.textContent=label;
 btn.style.cssText='background:#09594f;color:white;border:none;padding:11px 16px;border-radius:7px;margin:2px 8px 2px 0;font:600 14px system-ui;cursor:pointer';
 btn.onclick=fn;bar.append(btn)
}
button('Decline',()=>save('no'));button('Allow analytics',()=>save('yes'));
const settings=document.createElement('button');
settings.textContent='Analytics settings';settings.type='button';
settings.style.cssText='display:block;background:#103344;color:#fff;padding:12px 15px;border:0;border-radius:6px;margin:8px auto 24px;text-decoration:underline;font:14px system-ui;cursor:pointer';
settings.onclick=()=>{bar.style.display='block';bar.querySelector('button').focus()};
document.body.append(settings,bar);
const fields={page_location:location.origin+'/'+(page==='index'?'':page+'.html'),page_title:'Tax Ease Solution | '+page,page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false};
function tag(){window.dataLayer.push(arguments)}
function track(name,props={}){if(active)tag('event',name,{...fields,...props,send_to:ID})}
function enable(){
 if(active)return;
 active=true;window[off]=false;window.dataLayer=window.dataLayer||[];
 tag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 tag('js',new Date());tag('config',ID,{...fields,send_page_view:false,cookie_domain:'www.taxeasesolution.com.pk'});
 track('page_view');
 const s=document.createElement('script');s.async=true;s.referrerPolicy='no-referrer';s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
}
function save(v){
 try{localStorage.setItem(key,v)}catch{}
 bar.style.display='none';
 if(v==='yes'){enable();return}
 window[off]=true;
 for(const c of document.cookie.split(';')){
 const name=c.split('=')[0].trim();
 if(name==='_ga'||name==='_ga_D066HTW3ND')for(const domain of ['',';Domain=www.taxeasesolution.com.pk',';Domain=taxeasesolution.com.pk'])document.cookie=name+'=;Max-Age=0;Path=/'+domain;
 }
 if(active){active=false;location.reload()}
}
window.addEventListener('storage',e=>{if((e.key===key||e.key===null)&&active&&read()!=='yes'){window[off]=true;location.reload()}});
window.addEventListener('pageshow',e=>{if(e.persisted&&active&&read()!=='yes')location.reload()});
if(choice==='yes'||choice==='no')bar.style.display='none';
if(choice==='yes')enable();
document.addEventListener('click',e=>{
 if(e.target.closest('a[href^="https://wa.me/923170615550"]'))track('whatsapp_click')
},true);
document.addEventListener('submit',e=>{if(e.target.id==='contactForm')track('whatsapp_draft')},true);
const seen=new Set();
document.addEventListener('change',e=>{
 if(!active||page!=='calculators')return;
 const kind=new Map(Object.entries({propertyValue:'property',salary:'salary',businessIncome:'business',companyProfit:'company',companyTurnover:'company',autoValue:'withholding',vehicleValue:'vehicle',gstValue:'sales_tax',whtValue:'manual',taxLiability:'balance'})).get(e.target.id);
 if(kind&&!seen.has(kind)){seen.add(kind);track('calculator_use',{calculator_type:kind})}
},true);
})();
