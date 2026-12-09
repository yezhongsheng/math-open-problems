/* ===== 渲染器 ===== */
function renderCats(){
  if(!$('cats'))return;

  $('cats').innerHTML=CATS.map(c=>`<button class="chip${c===curCat?' on':''}" data-c="${c}">${esc(catName(c))}</button>`).join('');
  $('cats').querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{curCat=b.dataset.c;renderCats();render();}));
}
function curList(){
  const q=curQ.trim().toLowerCase();
  let list=PROBLEMS.map(loc);
  if(curCat!=='全部')list=list.filter(p=>p.cat===curCat);
  if(curStatus)list=list.filter(p=>p.status===curStatus);
  if(curSrc)list=list.filter(p=>(p.src||'')===curSrc);
  if(q)list=list.filter(p=>(p.zh+p.en+(p.by||'')+(p.sum||'')+p.cat+(p.year||'')+(p.why||'')+(p.idea||'')+(p.src||'')).toLowerCase().includes(q));
  const LV=p=>LEVELS[p.id]||50;
  const SORTER={
    default:()=>0,
    year:(a,b)=>(a.year||9999)-(b.year||9999),
    hard:(a,b)=>LV(b)-LV(a),
    easy:(a,b)=>LV(a)-LV(b),
    recent:(a,b)=>String((b.recent&&b.recent[0])||'').slice(0,10).localeCompare(String((a.recent&&a.recent[0])||'').slice(0,10)),
    prize:(a,b)=>((b.prize?1:0)-(a.prize?1:0))||LV(b)-LV(a),
    alpha:(a,b)=>a.en.localeCompare(b.en)
  };
  return list.sort(SORTER[curSort]||SORTER.default);
}
function render(){
  if(!$('grid'))return;

  const list=curList();
  const cnt=$('resCount');
  if(cnt)cnt.textContent=list.length+' / '+PROBLEMS.length;
  if(!list.length){$('grid').innerHTML='<div class="empty">'+TR('没有匹配的问题，换个关键词试试。')+'</div>';return}
  $('grid').innerHTML=list.map(p0=>{
    const p=loc(p0);
    const dots=Array.from({length:5},(_,i)=>`<i class="${i<p.lv?'f':''}"></i>`).join('');
    const nc=codeOfProblem(p0).length;
    const np=(p0.papers||[]).filter(x=>x[2]&&x[2]!=='—').length;
    const lv=LEVELS[p0.id]||50;
    return `<article class="card reveal" data-id="${p0.id}" id="p-${p0.id}">
      <div class="card-top"><span class="tag">${esc(catName(p.cat))}</span><span class="st ${ST_CLS[p.status]}">${esc(stName(p.status))}</span></div>
      <h3>${esc(LANG==='en'?p.en:p.zh)}</h3>
      <div class="en">${esc(LANG==='en'?p.zh:p.en)}</div>
      <p>${esc(p.sum)}</p>
      <div class="meta"><span>${p0.year?p0.year+(LANG==='en'?' ':' 年'):(LANG==='en'?'Ancient':'古代')}${p.by?' · '+esc(p.by):''}</span><span class="dots" title="${TR('难度')} ${p0.lv}/5">${dots}</span></div>
      <div class="meta"><span class="lvbadge">${TR('等级')} <b>${lv}</b>/100</span>${p0.src?`<span class="lvbadge">${esc(srcName(p0.src))}</span>`:''}</div>
      ${nc||np?`<div class="code-badge">⌘ ${nc}${TR('个相关代码库')}${np?' · '+np+TR('篇文献'):''}</div>`:''}
    </article>`;
  }).join('');
  $('grid').querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>openModal(c.dataset.id)));
  observe();
}
const _q=$('q');if(_q)_q.addEventListener('input',e=>{curQ=e.target.value;render()});

const mask=$('mask'), modal=$('modal');
function scholar(a,t){return 'https://scholar.google.com/scholar?q='+encodeURIComponent(a+' '+t)}
/* 论文与代码：优先用问题自带的 papers / code，其次用全局表 */
function papersOf(p){
  return (p.papers||[]).map(x=>{
    const raw=(typeof x[2]==='string')?x[2]:'';
    const isUrl=/^https?:\/\//i.test(raw);
    return {t:enFix(x[0]),d:enFix(x[1]),u:isUrl?raw:'',cite:(!isUrl&&raw&&raw!=='—')?enFix(raw):''};
  });
}
function codeOfProblem(p){
  const own=(p.code||[]).map(x=>({t:enFix(x[0]),u:x[1],d:enFix(x[2])}));
  const glob=CODE_REPOS.filter(r=>r.pid===p.id).map(r=>({t:enFix(r.t),u:r.u,d:enFix(r.d)}));
  const seen=new Set();const out=[];
  own.concat(glob).concat((SUBMITTED||[]).filter(r=>!r.pid||r.pid===p.id||r.pid===p.zh)).forEach(r=>{
    if(!r.u||seen.has(r.u))return;seen.add(r.u);out.push(r);
  });
  return out;
}
function codeBlock2(p){
  const list=codeOfProblem(p);
  if(!list.length)return '';
  return `<h5>${TR('代码仓库')}</h5><ul class="code-list">${list.map(r=>
    `<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>${r.d?'<span>'+esc(r.d)+'</span>':''}</li>`).join('')}</ul>`;
}
function paperBlock(p){
  const list=papersOf(p);
  if(!list.length)return '';
  return `<h5>${TR('论文与文献地址')}</h5><ul class="code-list">${list.map(r=>
    `<li>${r.u
      ?`<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>`
      :`<b>${esc(r.t)}</b> <a class="sch" href="${scholar(r.t,r.d||'')}" target="_blank" rel="noopener">${TR('检索')}</a>`}
     ${r.d?`<span>${esc(r.d)}</span>`:''}${r.cite?`<span class="cite">${esc(r.cite)}</span>`:''}</li>`).join('')}</ul>`;
}
/* 代码索引总览：按问题分组，用问题自带的 code 字段 */
function renderCodeIndex(){
  if(!$('code-index'))return;

  const box=$('code-index');
  if(!box)return;
  const groups={};
  PROBLEMS.forEach(p=>{
    const own=codeOfProblem(p);
    if(own.length)groups[LANG==='en'?p.en:p.zh]={p:p,items:own};
  });
  const gen=CODE_REPOS.filter(r=>r.pid==='all').map(r=>({t:enFix(r.t),u:r.u,d:enFix(r.d)}));
  if(gen.length)groups[LANG==='en'?'General toolchain':'通用工具链']={p:null,items:gen};
  const keys=Object.keys(groups);
  if(!keys.length){box.innerHTML='<div class="q-empty">'+esc(TR('暂无代码索引。'))+'</div>';return}
  box.innerHTML=keys.map(k=>`<div class="ci reveal">
    <span class="prob">${esc(k)}</span>
    ${groups[k].items.map(r=>`<div><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>${r.d?`<p>${esc(r.d)}</p>`:''}<span class="url">${esc(r.u)}</span></div>`).join('')}
  </div>`).join('');
  observe();
}
function openModal(id){
  const p=PROBLEMS.find(x=>x.id===id);
  if(p){
    const lp=loc(p);
    const refs=(lp.refs||[]).map(r=>`<li class="ref">${esc(r[0])}, <i>${esc(r[1])}</i>${r[2]?', '+esc(r[2]):''} · <a href="${scholar(r[0],r[1])}" target="_blank" rel="noopener">${TR('检索')}</a></li>`).join('');
    modal.innerHTML=`<button class="x" aria-label="关闭">✕</button>
      <h3>${esc(LANG==='en'?lp.en:lp.zh)}</h3><div class="en">${esc(LANG==='en'?TR('原名：')+lp.zh:lp.en)}</div>
      <div class="kv">
        <span>${TR('提出：')} <b>${p.year?p.year+(LANG==='en'?' ':' 年'):(LANG==='en'?'Ancient':'古代')}</b></span>
        ${p.by?`<span>${TR('提出者：')} <b>${esc(lp.by||p.by)}</b></span>`:''}
        <span>${TR('领域：')} <b>${esc(catName(p.cat))}</b></span>
        ${p.src?`<span>${TR('来源：')} <b>${esc(srcName(p.src))}</b></span>`:''}
        <span>${TR('难度：')} <b>${p.lv} / 5</b></span>
        <span>${TR('等级：')} <b>${LEVELS[p.id]||50} / 100</b></span>
        ${p.prize?`<span>${TR('悬赏：')} <b>${esc(LANG==='en'?prizeTxt(p.prize):p.prize)}</b></span>`:''}
        <span>${TR('状态：')} <b>${esc(stName(p.status))}</b></span>
      </div>
      ${lp.note?`<div class="note">${esc(lp.note)}</div>`:''}
      ${lp.trap?`<h5>${TR('常见误述与陷阱')}</h5><div class="note warn">${esc(lp.trap)}</div>`:''}
      <h5>${TR('问题')}</h5><p>${esc(lp.sum)}</p>
      <h5>${TR('为什么重要')}</h5><p>${esc(lp.why)}</p>
      ${lp.idea?`<h5>${TR('简要思想')}</h5><p>${esc(lp.idea)}</p>`:''}
      ${lp.steps&&lp.steps.length?`<h5>${TR('拆解步骤')}</h5><ul class="code-list steps">${lp.steps.map(x=>`<li><b>${x[2]==='done'?'✓':x[2]==='partial'?'◐':'○'} ${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul>`:''}
      <h5>${TR('历史进展')}</h5><ul>${lp.prog.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      ${lp.recent&&lp.recent.length?`<h5>${TR('2026 年最新进展')}</h5><ul>${lp.recent.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      ${lp.formal?`<h5>${TR('形式化验证细节')}</h5><p>${esc(lp.formal)}</p>`:''}
      ${codeBlock2(lp)}
      ${paperBlock(lp)}
      ${refs?`<h5>${TR('参考文献')}</h5><ul>${refs}</ul>`:''}
      <h5>${TR('补充或纠错')}</h5><p>${LANG==='en'?'If you have new progress, a paper or formalised code for this problem, you can submit it for review on the <a href="#submit" id="mgo">submission page</a> after verifying your GitHub identity, or open an issue directly at':'如果你有该问题的新进展、论文或形式化代码，可在<a href="#submit" id="mgo">提交页</a>完成身份认证后提交审核，或直接到'} <a href="https://github.com/${REPO}/issues/new" target="_blank" rel="noopener">GitHub Issues</a>${LANG==='en'?'.': '。'}</p>`;
    const g=modal.querySelector('#mgo');
    if(g)g.addEventListener('click',()=>{const s=$('f-prob');if(s)s.value=lp.zh;closeModal()});
  } else {
    const m0=MILLENNIUM.find(x=>x.id===id);
    if(!m0)return;
    const m=locMill(m0);
    /* 千禧年题目在 PROBLEMS 中也有详细条目，挂上简要思想与形式化细节 */
    const p=PROBLEMS.find(x=>x.id===id);
    const q=p?loc(p):null;
    const extra=(q&&(q.idea||q.formal||q.papers||q.code))?
      `${q.trap?`<h5>${TR('常见误述与陷阱')}</h5><div class="note warn">${esc(q.trap)}</div>`:''}
       ${q.idea?`<h5>${TR('简要思想')}</h5><p>${esc(q.idea)}</p>`:''}
       ${q.formal?`<h5>${TR('形式化验证细节')}</h5><p>${esc(q.formal)}</p>`:''}
       ${codeBlock2(q)}${paperBlock(q)}`:'';
    modal.innerHTML=`<button class="x" aria-label="关闭">✕</button><h3>${esc(m.t)}</h3>
      <div class="kv"><span>${TR('千禧年大奖难题')} <b>#${m.n}</b></span><span>${TR('状态：')} <b>${m.sl}</b></span></div>
      <h5>${LANG==='en'?'Status in 2026':'2026 年状态'}</h5><p>${esc(m.d)}</p>${extra}`;
  }
  mask.classList.add('open');document.body.style.overflow='hidden';modal.scrollTop=0;
  modal.querySelector('.x').addEventListener('click',closeModal);
}
function closeModal(){mask.classList.remove('open');document.body.style.overflow=''}
mask.addEventListener('click',e=>{if(e.target===mask)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

function renderNow(){
  if(!$('nowlist'))return;

  const evs=(LANG==='en'&&ENX.events&&ENX.events.length)?ENX.events:EVENTS;
  const keep=$('nowfill');
  $('nowlist').innerHTML='';
  if(keep)$('nowlist').appendChild(keep);
  $('nowlist').insertAdjacentHTML('beforeend',evs.map(e=>`<div class="ev reveal${e.hot?' hot':''}"><div class="d">${e.d}</div><h4>${esc(e.t)}</h4><p>${esc(e.p)}</p><div class="src">${TR('来源：')} ${esc(e.s)}</div></div>`).join(''));
  observe();
}
function renderBoard(){
  if(!$('board'))return;

  $('board').innerHTML=MILLENNIUM.map(m0=>{const m=locMill(m0);return `<div class="mb reveal" data-id="${m.id}"><div class="n">${m.n}</div><h4>${esc(m.t)}</h4><p>${esc(m.d)}</p><span class="st ${m.st}">${esc(m.sl)}</span></div>`}).join('');
  $('board').querySelectorAll('.mb').forEach(m=>m.addEventListener('click',()=>openModal(m.dataset.id)));
  observe();
}
function renderFields(){
  if(!$('fields-list'))return;

  const arr=(LANG==='en'&&ENX.other&&ENX.other.length)?ENX.other:OTHER;
  $('fields-list').innerHTML=arr.map(f=>`<div class="field reveal"><h4>${esc(f.t)}</h4><div class="sub">${esc(f.s)}</div><ul>${f.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');
  observe();
}
function renderRes(){
  if(!$('res-list'))return;

  const arr=(LANG==='en'&&ENX.res&&ENX.res.length)?ENX.res:RES;
  $('res-list').innerHTML=arr.map(r=>`<a href="${r.u}" target="_blank" rel="noopener" class="reveal"><b>${esc(r.t)}</b><span class="num">${esc(r.n)}</span><span>${esc(r.d)}</span></a>`).join('');
  observe();
}
function renderFormSelects(){
  if(!$('f-prob'))return;

  const none=TR('（未指定）');
  const opt=`<option value="${esc(none)}">${esc(none)}</option>`+PROBLEMS.map(p=>`<option value="${esc(p.zh)}">${esc(LANG==='en'?p.en:p.zh)}</option>`).join('');
  $('f-prob').innerHTML=opt;
  if($('c-prob'))$('c-prob').innerHTML=opt;
}
renderNow();renderBoard();renderFields();renderRes();renderFormSelects();

function build(){
  const type=$('f-type').value, prob=$('f-prob').value, title=$('f-title').value.trim(),
        url=$('f-url').value.trim(), author=$('f-author').value.trim(),
        affil=$('f-affil').value.trim(), body=$('f-body').value.trim();
  const head=`**提交类型**：${type}\n**关联问题**：${prob}\n${author?'**作者 / 署名**：'+author+'\n':''}${affil?'**单位 / 联系**：'+affil+'\n':''}${url?'**链接**：'+url+'\n':''}`;
  return {title:`[投稿] ${title||'（未填标题）'}`, md:head+'\n---\n\n'+(body||'（未填写说明）')};
}
