(()=>{
const get=id=>document.getElementById(id),out=get('auditOutput'),save=get('auditSave'),data=get('auditInput');
let csv='';
function clear(){out.textContent='';csv='';save.disabled=true}
data.oninput=clear;
get('auditRun').onclick=()=>{
clear();
const lines=data.value.trim().split(/\r?\n/);
if(!data.value.trim()||lines.length>2000){out.textContent='Paste 1 to 2,000 data rows without a heading.';return}
let mismatch=0, totals=[0,0,0],result=['Row,Expected,Withheld,Deposited,Reported,Expected less withheld,Withheld less deposited,Deposited less reported,Status'];
const fmt=x=>(x/100).toFixed(2);
for(let i=0;i<lines.length;i++){
 const row=lines[i].split('\t').map(x=>x.trim());
 if(row.length!==4||!row.every(x=>/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(x)&&Number(x.replaceAll(',',''))<=1e10)){out.textContent='Check row '+(i+1)+': four non-negative numbers required, up to 10 billion each. Use 0 instead of blanks.';return}
 const v=row.map(x=>Math.round(Number(x.replaceAll(',',''))*100)),g=v.slice(0,3).map((x,j)=>x-v[j+1]);g.forEach((x,j)=>totals[j]+=x);
 const review=g.some(x=>x!==0);if(review)mismatch++;
 result.push([i+1,...v.map(fmt),...g.map(fmt),review?'Review':'Matched'].join(','));
}
csv=result.join('\r\n');save.disabled=false;out.textContent=lines.length+' rows · '+mismatch+' need review. Net differences (PKR):\nExpected less withheld: '+fmt(totals[0])+'\nWithheld less deposited: '+fmt(totals[1])+'\nDeposited less reported: '+fmt(totals[2])+'\nReview flagged rows even if differences cancel out.'
};
get('auditClear').onclick=()=>{data.value='';clear()};
save.onclick=()=>{if(!csv)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='Tax_Ease_Reconciliation.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
})();
