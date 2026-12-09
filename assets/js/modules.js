/* ===== 公共模块：层次、快捷键、奖金、等级、筛选 ===== */
const TIERS=[
 {n:1,t:'作者宣布',en:'Author announcement',d:'有人说他证明了。这是一句声明，没有更多。',de:'A person states a result. That is all — a statement, nothing more.'},
 {n:2,t:'机器核验',en:'Machine verification',d:'内核接受了一份形式化证明。但这只说明形式化陈述成立，不说明它忠实表达了论文里的数学命题。',de:'A kernel accepts a formalised proof. It shows the formalised statement holds — not that it faithfully expresses the mathematics of the paper.'},
 {n:3,t:'人类理解',en:'Human understanding',d:'有数学家能从头读懂并复现论证。这一步至今没有自动判据。',de:'A mathematician can read the argument from the start and reproduce it. There is no automatic criterion for this step.'},
 {n:4,t:'克雷认定',en:'Official recognition',d:'发表于合格出版物、发表后至少两年、获全球数学共同体普遍接受。截至 2026 年 12 月只有一道题达标。',de:'Published in a qualifying venue, at least two years later, and generally accepted by the global mathematical community. As of December 2026 exactly one problem qualifies.'}
];
const KBDS=[['/','聚焦搜索','Focus search'],['l','中 / EN 切换','Toggle language'],['t','明暗主题','Toggle theme'],['Esc','关闭弹窗','Close dialog'],['?','快捷键说明','Shortcut help']];
function initFilters(){
  const ss=$('fStatus'),fs=$('fSrc');
  if(ss){
    ss.innerHTML='<option value="">'+esc(TR('全部'))+'</option>'+Object.keys(ST_LABEL).map(k=>'<option value="'+k+'">'+esc(stName(k))+'</option>').join('');
    ss.value=curStatus;
  }
  if(fs){
    const srcs=[];PROBLEMS.forEach(p=>{if(p.src&&srcs.indexOf(p.src)<0)srcs.push(p.src);});
    fs.innerHTML='<option value="">'+esc(TR('全部'))+'</option>'+srcs.map(x=>'<option value="'+esc(x)+'">'+esc(srcName(x))+'</option>').join('');
    fs.value=curSrc;
  }
  const so=$('fSort');if(so)so.value=curSort;
}
function exportMarkdown(){
  const list=curList();
  const L=[];
  L.push('# '+(LANG==='en'?'Open Problems in Mathematics':'未解数学问题'));
  L.push('');
  L.push((LANG==='en'?'Filtered':'筛选结果')+' '+list.length+' / '+PROBLEMS.length);
  L.push('');
  list.forEach(p0=>{
    const p=loc(p0);
    L.push('## '+(LANG==='en'?p.en+' / '+p.zh:p.zh+' / '+p.en));
    L.push('`'+p.id+'` · '+catName(p.cat)+(p.src?' · '+srcName(p.src):'')+' · '+stName(p.status)+' · level '+(LEVELS[p.id]||50)+'/100');
    L.push('');
    L.push('**'+(LANG==='en'?'Statement':'问题')+'**: '+p.sum);
    L.push('');
    if(p.idea)L.push('**'+(LANG==='en'?'Key idea':'简要思想')+'**: '+p.idea+'\n');
    if(p.formal)L.push('**'+(LANG==='en'?'Formal verification':'形式化验证细节')+'**: '+p.formal+'\n');
    if(p.trap)L.push('> **'+(LANG==='en'?'Pitfall':'常见误述')+'**: '+p.trap+'\n');
    papersOf(p).forEach(x=>{if(x.u)L.push('- ['+x.t+']('+x.u+')'+(x.d?' — '+x.d:''));else if(x.cite)L.push('- '+x.t+(x.d?' — '+x.d:'')+' ('+x.cite+')');});
    L.push('');
  });
  dlFile(L.join('\n'),'open-problems.md','text/markdown;charset=utf-8');
  toast(TR('已复制'));
}
function exportJSON(){
  const list=curList();
  const data={generated:new Date().toISOString().slice(0,10),language:LANG,count:list.length,problems:list.map(p0=>{
    const p=loc(p0);
    return {
    id:p.id,zh:p.zh,en:p.en,field:p.cat,field_en:catName(p.cat),source:p.src||null,source_en:p.src?srcName(p.src):null,status:p.status,status_en:stName(p.status),
    level:LEVELS[p.id]||50,prize:p.prize||null,year:p.year||null,proposed_by:p.by||null,
    statement:p.sum,key_idea:p.idea||'',formal:p.formal||'',pitfall:p.trap||'',
    reduction_steps:(p.steps||[]).map(x=>({title:x[0],detail:x[1],state:x[2]})),
    papers:papersOf(p).map(x=>({title:x.t,note:x.d,url:x.u||null,citation:x.cite||null})),
    code:codeOfProblem(p0).map(x=>({title:x.t,url:x.u,note:x.d||''})),
    brief:SITE_BASE+'problems/'+p.id+'.txt',
    json:SITE_BASE+'api/problems/'+p.id+'.json'
  };})};
  dlFile(JSON.stringify(data,null,1),'open-problems.json','application/json');
  toast(TR('已复制'));
}
function applyLang(){
  document.documentElement.lang=LANG==='en'?'en':'zh-CN';
  document.title=LANG==='en'?'Open Problems in Mathematics · Status Tracking 2026':'未解数学问题 · 2026 进展追踪';
  document.querySelectorAll('[data-t]').forEach(el=>{const v=TR(el.dataset.t);if(el.textContent!==v)el.textContent=v;});
  document.querySelectorAll('[data-tn]').forEach(el=>{
    if(LANG!=='en'){const t=TR(el.dataset.t);if(el.textContent!==t)el.textContent=t;return;}
    const v=(ENX.nav&&ENX.nav[el.dataset.tn])||TR(el.dataset.t);
    if(el.textContent!==v)el.textContent=v;
  });
  document.querySelectorAll('[data-tp]').forEach(el=>{el.placeholder=TR(el.dataset.tp);});
  const lb=$('lang');if(lb)lb.textContent=LANG==='en'?'中文':'EN';
  try{localStorage.setItem('op-lang',LANG)}catch(e){}
  ['initFilters','renderCats','render','renderNow','renderBoard','renderFields','renderRes',
   'renderFormSelects','renderCodeIndex','renderAgent','renderPrizes','renderLevels',
   'renderSrcBars','renderTiers','renderKbds','renderBounties','renderPoints',
   'renderPointRules','renderSponsor','renderSponsorContact','renderFieldProgress','renderSources'].forEach(function(n){try{
     if(typeof window[n]==='function')window[n]()}catch(e){}});
  try{loadLive()}catch(e){}
  try{loadQueue()}catch(e){}
  try{loadCodeIndex()}catch(e){}
}
function toggleLang(){LANG=LANG==='zh'?'en':'zh';applyLang()}
