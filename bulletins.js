function validate52(x){
 const keys=['authority','date','reference','status','title','provisions','summary','action','source'];
 if(!x||keys.some(k=>typeof x[k]!=='string'||!x[k].trim()||x[k].length>3000))throw Error('Complete every field. Maximum 3,000 characters per field.');
 const a=Object.fromEntries(keys.map(k=>[k,x[k].trim()]));
 if(!['Draft','Final','Correction','Circular','Notice'].includes(a.status))throw Error('Choose the status shown in the official text.');
 if(!/^20\d\d-\d\d-\d\d$/.test(a.date)||isNaN(Date.parse(a.date))||new Date(a.date).toISOString().slice(0,10)!==a.date)throw Error('Use a real date in YYYY-MM-DD format.');
 const u=new URL(a.source);
 if(u.protocol!=='https:'||u.username||u.password||!/(^|\.)(gov\.pk|gos\.pk|ebra\.com\.pk|secp\.gov\.pk|punjab\.gov\.pk|kp\.gov\.pk)$/i.test(u.hostname))throw Error('Use an HTTPS source on a supported government or BRA domain. Check the host before approving.');
 if(a.title.length>180||a.reference.length>140||a.authority.length>60||a.provisions.length>180)throw Error('Shorten the title, reference, authority or provisions.');
 return a
}
function id52(a){return [a.authority,a.reference,a.date,a.status].join('-').toLowerCase().replace(/[^a-z0-9]+/g,'-')}
function archive52(obj){
 if(obj?.version!==1||!Array.isArray(obj.items))throw Error('Select the current bulletins.json archive.');
 const list=obj.items.map(validate52);if(new Set(list.map(id52)).size!==list.length)throw Error('Duplicate instrument found. Check the reference and date.');return list
}
window.loadTES52=async function(){
 const target=document.getElementById('results51'),recent=document.getElementById('recent52');
 const node=(tag,cls,txt)=>{const x=document.createElement(tag);x.className=cls;x.textContent=txt||'';return x};
 try{
 const response=await fetch('bulletins.json',{cache:'no-store',signal:AbortSignal.timeout(6000)});
 if(!response.ok)throw Error('Missing feed');
 const rows=archive52(await response.json()).sort((a,b)=>b.date.localeCompare(a.date));
 const frag=document.createDocumentFragment();
 for(const a of rows){
 const id='update-'+id52(a);
 if(recent){
 const link=node('a','card');link.href='research.html#'+id;link.append(node('small','',a.authority+' · '+a.status+' · '+a.date),node('h3','',a.title),node('p','',a.summary),node('span','','Read update →'));frag.append(link);continue
 }
 const r=node('article','');r.id=id;Object.assign(r.dataset,{type:'Updates',year:a.date.slice(0,4),org:a.authority,law:a.provisions});
 const cap=node('div','cap');cap.append(node('small','',a.authority+' · Updates'),node('span','state',a.status));
 const tools=node('div','tools51'),source=node('a','','Official text ↗'),save=node('button','save51','Save'),anchor=node('a','','#');
 source.href=a.source;source.target='_blank';source.rel='noopener noreferrer';save.type='button';save.setAttribute('aria-label','Save: '+a.title);anchor.href='#'+id;anchor.setAttribute('aria-label','Link to this update');tools.append(source,save,anchor);
 const para=node('p','',a.summary+'\n\n'+a.action);para.style.whiteSpace='pre-line';
 r.append(cap,node('h2','',a.title),node('div','citation',a.reference+' · '+a.date),para,node('div','laws',a.provisions),tools);frag.append(r);
 for(const [key,v] of [['org',a.authority],['year',r.dataset.year],...a.provisions.split(' · ').map(s=>['section',s])]){
 const field=document.getElementById(key+'51');if(!Array.from(field.options).some(o=>o.value===v))field.add(new Option(v,v))
 }
 }
 (recent||target).prepend(frag);
 if(location.hash.startsWith('#update-'))document.getElementById(location.hash.slice(1))?.scrollIntoView();
 }catch(e){const message=document.getElementById('notice52')||recent;if(message)message.textContent='Additional updates could not load. The core collection is available below.'}
};
if(document.getElementById('recent52'))window.loadTES52();
