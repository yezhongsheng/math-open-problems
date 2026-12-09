/* ===== Agent 工作台 ===== */
const AGENT_PROMPT='Read '+SITE_BASE+'agent.txt and follow it.';

function prizeTxt(v){if(!v)return '';return LANG==='en'?'$1,000,000':v}
function copyText(t){
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>toast(TR('已复制')),()=>toast(TR('复制失败，请手动选择')))}
  else toast(TR('浏览器不支持自动复制'));
}
function dlFile(text,name,mime){
  const b=new Blob([text],{type:mime||'text/plain;charset=utf-8'});
  const u=URL.createObjectURL(b),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),2000);
}
function makeBrief(p){
  const lp=loc(p);
  const papers=papersOf(p),code=codeOfProblem(p),steps=lp.steps||[];
  const bar='='.repeat(72),L=[];
  L.push(bar);L.push('BRIEF: '+lp.zh+'  /  '+lp.en);L.push(bar);
  L.push('id:            '+p.id);
  L.push('field:         '+(LANG==='en'?catName(lp.cat):lp.cat+'  /  '+catName(lp.cat)));
  if(lp.src)L.push('source:        '+(LANG==='en'?srcName(lp.src):lp.src+'  /  '+srcName(lp.src)));
  L.push('status:        '+(LANG==='en'?(ENX.st[p.status]||p.status):(ST_LABEL[p.status]||p.status)+'  /  '+(ENX.st[p.status]||p.status)));
  L.push('difficulty:    level '+(LEVELS[p.id]||50)+'/100  (heuristic, see api/levels.json)');
  if(p.prize)L.push('prize:         '+prizeTxt(p.prize));
  L.push('proposed:      '+(p.year||'ancient')+(lp.by?' by '+lp.by:''));
  L.push('brief url:     '+SITE_BASE+'problems/'+p.id+'.txt');
  L.push('json url:      '+SITE_BASE+'api/problems/'+p.id+'.json');
  L.push('');
  const ENP=(ENX.probs&&ENX.probs[p.id])||{};
  const bi=(k)=>{
    const z=p[k]||'',e=ENP[k]||lp[k]||'';
    if(!z&&!e)return [];
    if(z&&e&&z!==e)return ['[ZH] '+z,'','[EN] '+e,''];
    return [(e||z),''];
  };
  L.push('-- 1. STATEMENT --------------------------------------------');L.push.apply(L,bi('sum'));L.push('');
  L.push('-- 2. WHY IT MATTERS ---------------------------------------');L.push.apply(L,bi('why'));L.push('');
  L.push('-- 3. KEY IDEA ---------------------------------------------');L.push.apply(L,bi('idea'));L.push('');
  L.push('-- 4. FORMAL VERIFICATION STATUS --------------------------');L.push.apply(L,bi('formal'));L.push('');
  if(lp.trap){L.push('-- 5. COMMON MISSTATEMENTS AND PITFALLS -----------------');L.push.apply(L,bi('trap'));L.push('');}
  if(steps.length){
    L.push('-- 6. REDUCTION STEPS -------------------------------------');
    steps.forEach((x,i)=>{L.push('  ['+(x[2]==='done'?'x':x[2]==='partial'?'~':' ')+'] '+(i+1)+'. '+x[0]);L.push('      '+x[1]);});
    L.push('');
  }
  L.push('-- 7. HISTORICAL PROGRESS ---------------------------------');
  (p.prog||[]).forEach(x=>L.push('  - '+x));
  if((ENP.prog||[]).length){L.push('');L.push('  (EN)');(ENP.prog||[]).forEach(x=>L.push('  - '+x));}
  L.push('');
  L.push('-- 8. LATEST PROGRESS --------------------------------------');
  (p.recent||[]).forEach(x=>L.push('  - '+x));
  if((ENP.recent||[]).length){L.push('');L.push('  (EN)');(ENP.recent||[]).forEach(x=>L.push('  - '+x));}
  L.push('');
  L.push('-- 9. CLASSICAL REFERENCES ----------------------------------');
  const refs=lp.refs||[];
  if(refs.length)refs.forEach(r=>L.push('  * '+r[0]+' — '+r[1]+(r[2]?'  ·  '+r[2]:'')));
  else L.push('  * No classical reference is recorded here; use the tracker links below.');
  L.push('');
  L.push('-- 10. CHECK THESE FIRST ------------------------------------');
  papers.forEach(x=>L.push('  * '+x.t+(x.d?' — '+x.d:'')+'\n    '+(x.u||(x.cite?'(cited in '+x.cite+')':''))));
  L.push('  * https://www.erdosproblems.com/');
  L.push('  * https://www.unsolvedmath.com/');
  L.push('  * https://github.com/'+REPO+'/issues');
  L.push('');
  if(code.length){
    L.push('-- 11. CODE -------------------------------------------------');
    code.forEach(x=>L.push('  * '+x.t+'\n    '+x.u+(x.d?'\n    '+x.d:'')));
    L.push('');
  }
  L.push('-- 12. HOW TO CONTRIBUTE ------------------------------------');
  L.push('  1. Check for existing work:');
  L.push('     gh api --method GET search/issues -f "q=repo:'+REPO+' is:pr \\"'+p.id+'\\""');
  L.push('  2. Open an issue: https://github.com/'+REPO+'/issues/new');
  L.push('     Title: [投稿] '+lp.zh+' / '+lp.en);
  L.push('  3. Or submit code directly:');
  L.push('     PUT /repos/'+REPO+'/contents/submissions/'+p.id+'-<name>');
  L.push('  4. A maintainer labels the issue; '+(LANG==='en'?'"Accepted"':'已收录')+' means accepted.');
  L.push('  Never claim a prize through this site — claim it from the original');
  L.push('  offerer, under their own rules.');
  L.push('');
  return L.join('\n');
}
function renderAgent(){
  if(!$('agentPrompt'))return;
  const pr=$('agentPrompt'),sel=$('briefPick');
  if(!pr||!sel)return;
  pr.textContent=AGENT_PROMPT;
  const cur=sel.value;
  sel.innerHTML=PROBLEMS.map(p=>'<option value="'+p.id+'">'+esc(p.zh)+' / '+esc(p.en)+'</option>').join('');
  if(cur)sel.value=cur;
  const p=PROBLEMS.find(x=>x.id===sel.value)||PROBLEMS[0];
  $('briefOut').value=makeBrief(p);
  $('briefLink').href='https://github.com/'+REPO+'/blob/main/problems/'+p.id+'.txt';
}
function renderPrizes(){
  if(!$('prizeList'))return;
  const box=$('prizeList');if(!box)return;
  box.innerHTML=MILLENNIUM.map(m0=>{
    const m=locMill(m0);
    const p=PROBLEMS.find(x=>x.id===m.id);
    const amt=prizeTxt((p&&p.prize)||'100 万美元');
    const solved=(m.st==='solved');
    return '<div class="prize"><span>'+m.n+' · '+esc(m.t)+' <span class="lvbadge">'+esc(m.sl)+'</span></span><span class="amt" style="'+(solved?'opacity:.45;text-decoration:line-through':'')+'">'+esc(amt)+'</span></div>';
  }).join('')+
  '<p class="fine">'+(LANG==='en'
    ?'Seven problems, one million dollars each. The Poincaré conjecture is solved (Perelman declined the prize); the remaining six million are still unclaimed.'
    :'七题各一百万美元。庞加莱猜想已解决（Perelman 拒绝领奖），其余六百万美元尚未发放。')+'</p>';
}
function renderSrcBars(){
  if(!$('srcBars'))return;
  const box=$('srcBars');if(!box)return;
  const g={};
  PROBLEMS.forEach(p=>{const k=p.src||'—';if(!g[k])g[k]={n:0,adv:0};g[k].n++;if(p.status==='claimed'||p.status==='indep'||p.status==='solved')g[k].adv++;});
  const keys=Object.keys(g).sort((a,b)=>g[b].n-g[a].n||g[b].adv-g[a].adv);
  box.innerHTML=keys.map(k=>{
    const d=g[k],pct=Math.round(d.adv/d.n*100);
    return '<div class="sb"><div class="top"><b>'+esc(srcName(k))+'</b><span class="lvbadge">'+d.adv+' / '+d.n+' '+esc(TR('已出现证明声明'))+'</span></div><div class="bar"><i style="width:'+pct+'%"></i></div></div>';
  }).join('');
}
function renderTiers(){
  if(!$('tierList'))return;
  const box=$('tierList');if(!box)return;
  box.innerHTML=TIERS.map(x=>'<div class="tier n'+x.n+'"><h4>'+x.n+'. '+esc(LANG==='en'?x.en:x.t)+'</h4><p>'+esc(LANG==='en'?x.de:x.d)+'</p></div>').join('');
}
function renderKbds(){
  if(!$('kbdList'))return;
  const box=$('kbdList');if(!box)return;
  box.innerHTML=KBDS.map(x=>'<li><kbd>'+x[0]+'</kbd><span>'+esc(LANG==='en'?x[2]:x[1])+'</span></li>').join('');
}
function renderLevels(){
  if(!$('lvList'))return;
  const box=$('lvList');if(!box)return;
  const arr=PROBLEMS.map(p=>({id:p.id,en:p.en,zh:p.zh,lv:LEVELS[p.id]||50})).sort((a,b)=>b.lv-a.lv).slice(0,8);
  box.innerHTML=arr.map(x=>'<div class="lvrow"><span class="nm">'+esc(LANG==='en'?x.en:x.zh)+'</span><span class="bar"><i style="width:'+x.lv+'%"></i></span><span class="vv">'+x.lv+'</span></div>').join('');
}
