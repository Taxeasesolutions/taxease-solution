(async()=>{
if(window.loadTES52)await window.loadTES52();
const el=id=>document.getElementById(id+'51'),form=el('controls'),cards=Array.from(el('results').children);
const key='tes_research_ids_v1',controls=['type','org','year','section'],normalize=s=>s.toLowerCase().replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/\bu\s*\/\s*s\b|\bsections?\b|\bsec\b/g,' ').replace(/[()/.\-–•·,]+/g,' ').replace(/\s+/g,' ').trim();
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
function matches(r,tokens,cat,org,year,section){
 const d=r.dataset;
 if(cat&&d.type!==cat||org&&org!==d.org||year&&year!==d.year)return false;
 if(section&&!d.law.split(' · ').some(x=>x===section||x.startsWith(section+'(')))return false;
 const text=normalize(Array.from(r.children||[]).map(x=>x.textContent).join(' ')+' '+r.textContent+' '+d.law);
 return tokens.every(t=>text.includes(t))
}
function apply(){
 const query=normalize(el('term').value).split(' ').filter(Boolean),args=controls.map(k=>el(k).value);
 let n=0;
 cards.forEach(r=>{
 r.hidden=(el('saved').checked&&!saved.has(r.id))||!matches(r,query,...args);
 if(!r.hidden)n++;
 });
 el('count').textContent=n+' of '+cards.length+' records';
 el('empty').hidden=n!==0;el('export').disabled=!n;
}
cards.forEach(r=>{
 const b=r.querySelector('button.save51');
 function display(){const flag=saved.has(r.id);b.setAttribute('aria-pressed',String(flag));b.textContent=flag?'Saved ✓':'Save'}
 display();b.onclick=()=>{if(saved.has(r.id))saved.delete(r.id);else saved.add(r.id);
 try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{alert('Browser storage is unavailable. Saved items will only last until this page closes.')}
 display();apply()}
});
form.onsubmit=e=>{e.preventDefault();apply()};
form.onreset=()=>{history.replaceState(null,'',location.pathname);setTimeout(apply,0)};
form.oninput=form.onchange=apply;
const params=new URLSearchParams(location.search);
controls.forEach(k=>el(k).value=params.get(k)||'');
function reveal(){const r=document.getElementById(location.hash.slice(1));if(r&&cards.includes(r)&&r.hidden){controls.forEach(k=>el(k).value='');el('term').value='';el('saved').checked=false;apply();r.scrollIntoView()}}
window.addEventListener('hashchange',reveal);apply();reveal();
el('export').onclick=()=>{
 const rows=[['Collection','Authority','Year','Title','Reference','Provisions','Note','Source','Record']];
 for(const r of cards.filter(x=>!x.hidden)){
 const d=r.dataset,txt=s=>r.querySelector(s).textContent;
 rows.push([d.type,d.org,d.year,txt('h2'),txt('.citation'),d.law,txt('p'),r.querySelector('a[target]').href,'https://www.taxeasesolution.com.pk/research.html#'+r.id]);
 }
 const quote=x=>'"'+x.replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';
 const csv=rows.map(row=>row.map(quote).join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='Tax_Ease_Research.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
};
})();
