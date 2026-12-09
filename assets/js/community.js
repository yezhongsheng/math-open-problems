/* ===== 社区：认证、投稿、审核队列、代码提交 ===== */
/* 该页没有投稿表单时，整个社区模块不激活 */
if($('f-go')){
(function(){

/* ---------- 身份认证 ---------- */
let TOKEN='', ME=null;
function setAuth(user){
  ME=user;
  const badge=$('auth-badge'), form=$('form'), box=$('auth-user');
  if(user){
    badge.textContent='已认证';badge.classList.add('ok');
    box.hidden=false;
    box.innerHTML=`<div class="auth-user"><img src="${esc(user.avatar_url)}" alt=""><div><b>${esc(user.name||user.login)}</b><span>@${esc(user.login)} · 账号创建于 ${esc((user.created_at||'').slice(0,10))} · 公开仓库 ${user.public_repos||0} 个</span></div></div>`;
    form.classList.remove('locked');
    $('auth-out').hidden=false;$('auth-go').hidden=true;$('auth-token').hidden=true;
  }else{
    TOKEN='';badge.textContent='未认证';badge.classList.remove('ok');
    box.hidden=true;box.innerHTML='';
    form.classList.add('locked');
    $('auth-out').hidden=true;$('auth-go').hidden=false;$('auth-token').hidden=false;
    $('auth-token').value='';
  }
}
$('auth-go').addEventListener('click',async()=>{
  const tk=$('auth-token').value.trim();
  if(!tk){toast('请先粘贴访问令牌');return}
  const btn=$('auth-go');btn.disabled=true;btn.textContent='验证中…';
  try{
    const r=await fetch('https://api.github.com/user',{headers:{Authorization:'Bearer '+tk,Accept:'application/vnd.github+json'}});
    if(r.status===401)throw new Error('令牌无效或已过期');
    if(r.status===403)throw new Error('令牌权限不足或触发限流');
    if(!r.ok)throw new Error('GitHub 返回 '+r.status);
    const u=await r.json();
    if(u.type!=='User')throw new Error('仅支持个人账号认证');
    TOKEN=tk;setAuth(u);toast('身份认证通过，表单已解锁');
  }catch(e){toast('认证失败：'+e.message)}
  finally{btn.disabled=false;btn.textContent='验证身份'}
});
$('auth-out').addEventListener('click',()=>{setAuth(null);toast('已退出认证')});
$('auth-token').addEventListener('keydown',e=>{if(e.key==='Enter')$('auth-go').click()});

/* ---------- 预览 / 复制 ---------- */
$('f-prev').addEventListener('click',()=>{const r=build(),o=$('f-out');o.textContent='# '+r.title+'\n\n'+r.md;o.classList.toggle('on')});
$('f-copy').addEventListener('click',()=>{const r=build();const txt='# '+r.title+'\n\n'+r.md;if(navigator.clipboard){navigator.clipboard.writeText(txt).then(()=>toast('已复制 Markdown'),()=>toast('复制失败，请手动选择'))}else toast('浏览器不支持自动复制')});

/* ---------- 提交审核 ---------- */
$('f-go').addEventListener('click',async()=>{
  if(!ME){toast('请先完成身份认证');return}
  const title=$('f-title').value.trim(), url=$('f-url').value.trim();
  if(!title){toast('请先填写标题');return}
  if(!url){toast('请至少填写一个论文或代码链接');return}
  if(!/^https?:\/\//i.test(url)){toast('链接需以 http:// 或 https:// 开头');return}
  if(!$('f-agree').checked){toast('请先勾选提交声明');return}
  const r=build(), btn=$('f-go');
  btn.disabled=true;btn.textContent='提交中…';
  try{
    const res=await fetch('https://api.github.com/repos/'+REPO+'/issues',{
      method:'POST',
      headers:{Authorization:'Bearer '+TOKEN,Accept:'application/vnd.github+json','Content-Type':'application/json'},
      body:JSON.stringify({title:r.title,body:r.md+`\n\n---\n_由 @${ME.login} 通过站内认证接口提交_`})
    });
    if(res.status===401)throw new Error('令牌已失效，请重新认证');
    if(res.status===403)throw new Error('令牌缺少 public_repo 权限，或该仓库限制了外部提交');
    if(res.status===404)throw new Error('仓库不可访问，请确认令牌权限');
    if(!res.ok)throw new Error('GitHub 返回 '+res.status);
    const iss=await res.json();
    toast('已提交，编号 #'+iss.number);
    ['f-title','f-url','f-author','f-affil','f-body'].forEach(id=>$(id).value='');
    $('f-agree').checked=false;$('f-out').classList.remove('on');
    loadQueue();
    window.open(iss.html_url,'_blank','noopener');
  }catch(e){toast('提交失败：'+e.message)}
  finally{btn.disabled=false;btn.textContent='提交审核'}
});

/* ---------- 不认证的降级路径 ---------- */
$('f-anon').addEventListener('click',()=>{
  if(!$('f-title').value.trim()){toast('请先填写标题');return}
  const r=build();
  window.open('https://github.com/'+REPO+'/issues/new?title='+encodeURIComponent(r.title)+'&body='+encodeURIComponent(r.md),'_blank','noopener');
});

/* ---------- 审核队列 ---------- */
/* 匿名访问 GitHub API 的限额是 60 次/小时/IP。整页只请求一次，
   结果缓存 5 分钟并在内存中共享给队列与实时动态两处。 */
function statusOf(iss){
  const names=(iss.labels||[]).map(l=>(l.name||'').toLowerCase());
  if(names.some(n=>/已收录|approved|accepted|通过/.test(n)))return[LANG==='en'?'Accepted':'已收录','ok'];
  if(names.some(n=>/拒绝|rejected|declined|关闭/.test(n))||iss.state==='closed')return[LANG==='en'?'Rejected':'未采纳','rej'];
  return[LANG==='en'?'Pending review':'待审核','pending'];
}
async function loadQueue(){
  const list=$('q-list'), cnt=$('q-count');
  try{
    const all=await fetchIssues(40);
    const subs=all.filter(i=>!i.pull_request&&/^\[投稿/.test(i.title||''));
    if(!subs.length){list.innerHTML='<div class="q-empty">'+esc(TR('暂无投稿记录。成为第一个提交者。'))+'</div>';cnt.textContent=LANG==='en'?'0 submissions':TR('0 条投稿');return}
    list.innerHTML=subs.map(i=>{
      const [txt,cls]=statusOf(i);
      const isCode=/^\[投稿-代码\]/.test(i.title||'');
      const title=i.title.replace(/^\[投稿(?:-代码)?\]\s*/,'');
      return `<a class="qi" href="${esc(i.html_url)}" target="_blank" rel="noopener"><span class="no">#${i.number}</span><span class="ti">${isCode?'<span class="mini-tag">'+(LANG==='en'?'code':'代码')+'</span>':''}${esc(title)}</span><span class="by">@${esc((i.user||{}).login||'')}</span><span class="dt">${esc((i.created_at||'').slice(0,10))}</span><span class="st-badge ${cls}">${txt}</span></a>`;
    }).join('');
    cnt.textContent=LANG==='en'?`${subs.length} submissions · public and traceable`:TR('条投稿 · 公开可追溯').replace(/^条/,subs.length+' 条');
  }catch(e){
    list.innerHTML='<div class="q-empty">'+(LANG==='en'?'Failed to load ('+esc(e.message)+'). This is usually anonymous rate limiting — please refresh shortly.':'读取失败（'+esc(e.message)+'）。可能是匿名访问限流，请稍后刷新。')+'</div>';
    cnt.textContent=LANG==='en'?'Failed to load':'读取失败';
  }
}
loadQueue();

/* ---------- 代码提交 ---------- */
function b64(s){
  const bytes=new TextEncoder().encode(s);
  let bin='';
  for(let i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);
  return btoa(bin);
}
function slug(s){
  return (s||'').trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g,'-').replace(/^-+|-+$/g,'').slice(0,48)||'code';
}
$('c-prob').innerHTML=`<option value="${esc(TR('（未指定）'))}">${esc(TR('（未指定）'))}</option>`+PROBLEMS.map(p=>`<option value="${esc(p.zh)}">${esc(LANG==='en'?p.en:p.zh)}</option>`).join('');
renderCodeIndex();

/* 读取仓库中已有的 submissions 目录（与 issue 列表同样缓存，避免重复消耗限额） */
let _codesPromise=null,_codesAt=0;
function fetchSubmitDir(){
  const now=Date.now();
  if(_codesPromise&&now-_codesAt<GH_CACHE_MS)return _codesPromise;
  _codesAt=now;
  _codesPromise=fetch('https://api.github.com/repos/'+REPO+'/contents/'+SUBMIT_DIR,{headers:{Accept:'application/vnd.github+json'}})
    .then(r=>{if(r.status===404)return {__404:true};if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
  return _codesPromise;
}
async function loadCodeIndex(){
  const list=$('c-list'), cnt=$('c-count');
  try{
    const r=await fetchSubmitDir();
    if(r.__404){
      SUBMITTED=[];
      list.innerHTML='<div class="q-empty">'+esc(LANG==='en'?'Nobody has submitted code yet. You could be the first.':'还没有人提交代码。你可以成为第一个。')+'</div>';
      cnt.textContent=LANG==='en'?'No submissions yet':'暂无提交';
      return;
    }
    const arr=r;
    let pidMap={};
    try{pidMap=JSON.parse(localStorage.getItem('mop-pid-map')||'{}')}catch(_){}
    SUBMITTED=arr.filter(f=>!/^readme\.md$/i.test(f.name)).map(f=>({
      t:f.name, u:f.html_url, pid:pidMap[f.name]||null,
      d:f.size+(LANG==='en'?' bytes':' 字节')+(pidMap[f.name]?' · '+(LANG==='en'?'linked: ':'关联：')+pidMap[f.name]:'')
    }));
    list.innerHTML=arr.length?SUBMITTED.map(s=>
      `<div class="qi"><span class="no">code</span><span class="ti"><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></span><span class="dt">${esc(s.d)}</span></div>`).join('')
      :'<div class="q-empty">'+esc(LANG==='en'?'Nobody has submitted code yet. You could be the first.':'还没有人提交代码。你可以成为第一个。')+'</div>';
    cnt.textContent=LANG==='en'?`${arr.length} files submitted to ${SUBMIT_DIR}/`:`${arr.length} 个文件已提交到仓库 ${SUBMIT_DIR}/`;
  }catch(e){
    list.innerHTML='<div class="q-empty">'+(LANG==='en'?'Failed to load ('+esc(e.message)+'). This is usually anonymous rate limiting — please refresh shortly.':'读取失败（'+esc(e.message)+'）。可能是匿名访问限流，请稍后刷新。')+'</div>';
    cnt.textContent=LANG==='en'?'Failed to load':'读取失败';
  }
}

$('c-link').addEventListener('click',()=>{
  const url=$('c-url').value.trim();
  if(!url){toast('请先填写代码仓库地址');return}
  if(!/^https?:\/\//i.test(url)){toast('地址需以 http:// 或 https:// 开头');return}
  const title=$('c-title').value.trim()||'代码实现';
  const desc=$('c-desc').value.trim();
  const prob=$('c-prob').value, lang=$('c-lang').value;
  const md=`**提交类型**：代码 / 实现\n**关联问题**：${prob}\n**语言 / 形式化系统**：${lang}\n**代码地址**：${url}\n**代码标题**：${title}\n\n---\n\n${desc||'（未填写说明）'}`;
  window.open('https://github.com/'+REPO+'/issues/new?title='+encodeURIComponent('[投稿-代码] '+title)+'&body='+encodeURIComponent(md),'_blank','noopener');
  toast('已打开 GitHub Issue 页面，请登录后提交');
});

$('c-go').addEventListener('click',async()=>{
  if(!ME){toast('请先在上方完成身份认证');return}
  const title=$('c-title').value.trim(), url=$('c-url').value.trim(), file=$('c-file').value;
  if(!title){toast('请填写代码标题');return}
  if(!file && !url){toast('请填写仓库地址或直接粘贴代码');return}
  if(url && !/^https?:\/\//i.test(url)){toast('地址需以 http:// 或 https:// 开头');return}
  if(!$('c-agree').checked){toast('请先勾选开源声明');return}
  const btn=$('c-go');btn.disabled=true;btn.textContent='提交中…';
  const prob=$('c-prob').value, lang=$('c-lang').value, desc=$('c-desc').value.trim();
  try{
    let fileUrl=null, fname=null;
    if(file){
      const ext={'Lean 4':'.lean','Python':'.py','Julia':'.jl','Coq / Rocq':'.v','Isabelle':'.thy','Haskell':'.hs','C++':'.cpp','Rust':'.rs'}[lang]||'.txt';
      fname=slug(title)+ext;
      const path=SUBMIT_DIR+'/'+fname;
      const body=`${file}\n\n/* ---- 提交信息 ----\n标题：${title}\n关联问题：${prob}\n语言：${lang}\n${url?'代码仓库：'+url+'\n':''}${desc?desc+'\n':''}提交者：@${ME.login}\n*/`;
      const r=await fetch('https://api.github.com/repos/'+REPO+'/contents/'+path,{
        method:'PUT',
        headers:{Authorization:'Bearer '+TOKEN,Accept:'application/vnd.github+json','Content-Type':'application/json'},
        body:JSON.stringify({message:'提交代码：'+title+'（@'+ME.login+'）',content:b64(body),branch:'main'})
      });
      if(r.status===401)throw new Error('令牌已失效，请重新认证');
      if(r.status===403)throw new Error('令牌缺少 public_repo 权限，无法写入仓库');
      if(r.status===422)throw new Error('该文件名已存在，请换一个标题');
      if(!r.ok)throw new Error('写入失败，GitHub 返回 '+r.status);
      const j=await r.json();
      fileUrl=(j.content&&j.content.html_url)||j.commit.html_url;
      try{
        const m=JSON.parse(localStorage.getItem('mop-pid-map')||'{}');
        m[fname]=prob;localStorage.setItem('mop-pid-map',JSON.stringify(m));
      }catch(_){}
    }
    const md=`**提交类型**：代码 / 实现\n**关联问题**：${prob}\n**语言 / 形式化系统**：${lang}\n${url?'**代码地址**：'+url+'\n':''}${fileUrl?'**已提交到本站仓库**：'+fileUrl+'\n':''}\n**代码标题**：${title}\n\n---\n\n${desc||'（未填写说明）'}`;
    const ir=await fetch('https://api.github.com/repos/'+REPO+'/issues',{
      method:'POST',
      headers:{Authorization:'Bearer '+TOKEN,Accept:'application/vnd.github+json','Content-Type':'application/json'},
      body:JSON.stringify({title:'[投稿-代码] '+title,body:md+`\n\n_由 @${ME.login} 通过站内认证接口提交_`})
    });
    if(ir.ok){const iss=await ir.json();toast('代码已提交，审核 Issue #'+iss.number);}
    else if(fileUrl){toast('代码文件已写入仓库，Issue 创建失败');}
    else throw new Error('提交失败，GitHub 返回 '+ir.status);
    ['c-title','c-url','c-desc','c-file'].forEach(id=>$(id).value='');
    $('c-agree').checked=false;
    loadCodeIndex();loadQueue();
  }catch(e){toast('提交失败：'+e.message)}
  finally{btn.disabled=false;btn.textContent='提交代码'}
});
loadCodeIndex();


})();
}
