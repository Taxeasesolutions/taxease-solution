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
